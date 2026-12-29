/* Wie Drinkt - kern: opslag, spelers, geluid, schermen, slokkenteller.
   Spellen houden hun eigen toestand in één object (S) en veranderen die alleen via acties.
   Zo kan dezelfde toestand later over meerdere telefoons gedeeld worden. */
window.DMM = (function () {
  'use strict';
  const D = { games: [], T: window.DMM_TEXT || {} };

  /* ---------- opslag ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('dmm.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('dmm.' + k, JSON.stringify(v)); } catch (e) { } }
  };
  D.store = store;
  /* gebeurtenis tellen in GoatCounter; nooit namen van spelers meesturen.
     elke = true telt ook als dezelfde telefoon het vaker doet */
  D.tel = function (path, title, elke) {
    const stuur = () => { try { window.goatcounter.count({ path, title, event: true, no_session: !!elke }); } catch (e) { } };
    if (window.goatcounter && window.goatcounter.count) stuur();
    else if (document.readyState !== 'complete') window.addEventListener('load', stuur, { once: true });
  };
  D.players = store.get('players', []);
  D.settings = Object.assign({ mode: 'braaf', sound: true, vibe: true, extreme: false }, store.get('settings', {}));
  D.sips = store.get('sips', {});
  D.saveAll = () => { store.set('players', D.players); store.set('settings', D.settings); store.set('sips', D.sips); };

  /* ---------- hulpjes ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  Object.assign(D, { esc, rnd, pick, shuffle });
  D.$ = s => document.querySelector(s);
  D.sleep = ms => new Promise(r => setTimeout(r, ms));
  D.plural = (n, one, more) => n + ' ' + (n === 1 ? one : more);
  D.slok = n => D.plural(n, 'slok', 'slokken');
  /* Extreme modus: alle slokken x2, met een maximum per keer voor wie drinkt (uitdelen mag meer zijn). D.x(n) rekent om, D.xt(html) past teksten aan. */
  D.XF = 2;
  D.XMAX = 10;
  const dubbel = n => Math.sign(n) * Math.min(D.XMAX, Math.abs(n) * D.XF); // min: slokken terugdraaien
  D.x = n => D.settings.extreme ? dubbel(n) : n;
  /* hoogste inzet of pot: in Extreme zo hoog dat verdubbelen precies op het maximum uitkomt */
  D.inzetMax = n => D.settings.extreme ? Math.min(n, D.XMAX / D.XF) : n;
  const WN = { 'één': 1, 'een': 1, 'twee': 2, 'drie': 3, 'vier': 4, 'vijf': 5 };
  const NUM = '(<b>)?(\\d+)(</b>)?';
  const XRE = new RegExp(
    '((?:[Dd]rink(?:t|en)?|[Dd]e(?:elt?|len)|[Nn]eem(?:t)?|kost)(?:\\s+(?:er|je|jij|hij|ze|allebei|samen|zelf|nog|dan|<u>[^<]*</u>))*\\s+)' + NUM + '(?![\\d.,]\\d)' +
    '|' + NUM + '(\\s+(?:extra\\s+)?)(slok(?:je|jes|ken)?|drinkt|drinken)\\b' +
    '|\\b([Éé]én|[Ee]en|[Tt]wee|[Dd]rie|[Vv]ier|[Vv]ijf)\\s+(slok|slokken)\\b', 'g');
  D.xt = function (h) {
    if (!D.settings.extreme || typeof h !== 'string') return h;
    return h.replace(XRE, (m, pre, b1, n1, e1, b2, n2, e2, sp, w, wn, ws, pos) => {
      /* uitdelen: "deelt 8 uit" of "8 slokken uitdelen" */
      const uit = pre != null ? /^de/i.test(pre) : /^[^.!?<]*?\buit(delen)?\b/.test(h.slice(pos + m.length));
      const maal = n => uit ? n * D.XF : dubbel(n);
      if (pre != null) return pre + (b1 || '') + maal(+n1) + (e1 || '');
      if (n2 != null) {
        const v = maal(+n2);
        const word = /^slok/.test(w) ? (w === 'slok' ? 'slokken' : w === 'slokje' ? 'slokjes' : w) : w;
        return (b2 ? '<b>' + v + '</b>' : v) + sp + word;
      }
      return maal(WN[wn.toLowerCase()]) + ' slokken';
    });
  };
  /* getal dat niet meer verdubbeld mag worden (totalen) */
  D.slokVast = n => n + '<!---->' + (n === 1 ? ' slok' : ' slokken');

  /* eerlijk namen kiezen: wie lang niet gekozen is, heeft meer kans */
  const lastPicked = {};
  let pickTick = 0;
  D.who = function (k, exclude) {
    const pool = D.players.filter(p => !(exclude || []).includes(p));
    const out = [];
    for (let i = 0; i < k && pool.length; i++) {
      const w = pool.map(p => Math.pow(1 + pickTick - (lastPicked[p] || -5), 1.6));
      let r = Math.random() * w.reduce((a, b) => a + b, 0), j = 0;
      while (r > w[j] && j < w.length - 1) { r -= w[j]; j++; }
      out.push(pool[j]); pool.splice(j, 1);
    }
    pickTick++;
    out.forEach(p => lastPicked[p] = pickTick);
    return out;
  };

  /* ---------- geluid en trillen ---------- */
  let ac = null;
  function ctx() {
    if (!D.settings.sound) return null;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; }
  }
  function tone(f, dur, type, vol, at, slide) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + (at || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(vol || .18, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, vol, at, lp) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + (at || 0);
    const b = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
    const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = lp || 1200;
    s.buffer = b; g.gain.value = vol || .5; s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
  }
  D.sfx = {
    tap() { tone(520, .05, 'triangle', .08); },
    flip() { noise(.08, .25, 0, 3000); },
    good() { tone(660, .12, 'triangle', .15); tone(990, .2, 'triangle', .15, .1); },
    bad() { tone(220, .25, 'sawtooth', .1, 0, 140); },
    tick(hi) { tone(hi ? 1400 : 1000, .03, 'square', .06); },
    boom() { noise(1.2, .9, 0, 600); tone(90, .8, 'sine', .4, 0, 30); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .25, 'triangle', .14, i * .11)); },
    dice() { for (let i = 0; i < 6; i++) noise(.04, .3, i * .06, 2500); },
    gallop() { noise(.05, .3, 0, 900); noise(.05, .25, .09, 900); },
    go() { tone(880, .3, 'square', .12); }
  };
  D.vibe = p => { if (D.settings.vibe && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };

  /* scherm aan houden tijdens het spelen */
  let lock = null;
  D.wake = async on => {
    try {
      if (on && !lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => lock = null); }
      if (!on && lock) { lock.release(); lock = null; }
    } catch (e) { }
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && cur && cur.game) D.wake(true); });

  /* ---------- schermen ---------- */
  const app = document.getElementById('app');
  let cur = null;
  D.show = function (scr) {
    if (cur && cur.leave && cur !== scr) cur.leave();
    cur = scr;
    D.redraw();
    window.scrollTo(0, 0);
  };
  D.redraw = function () {
    if (!cur) return;
    app.innerHTML = D.xt(cur.html());
    if (cur.after) cur.after();
  };
  D.current = () => cur;
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b || !app.contains(b)) return;
    const name = b.dataset.a;
    if (name === 'home') { D.sfx.tap(); return D.home(); }
    if (name === 'sips') { D.sfx.tap(); return D.openSips(); }
    if (name === 'help' && cur && cur.help) { D.sfx.tap(); return D.sheet(cur.help); }
    if (cur && cur.a && cur.a[name]) cur.a[name](b.dataset.v, b, e);
  });

  /* terugknop van de telefoon: terug naar start. depth = hoeveel stappen we zelf in de geschiedenis hebben gezet */
  let depth = 0;
  const push = () => { try { history.pushState({ g: 1 }, ''); depth++; } catch (e) { } };
  window.addEventListener('popstate', () => {
    depth = Math.max(0, depth - 1);
    if (cur && (cur.game || cur.sub)) {
      if (depth) { try { history.go(-depth); } catch (e) { } depth = 0; }
      D.home(true);
    }
  });
  D.openSub = function (scr) {
    scr.sub = true;
    push();
    D.show(scr);
  };
  /* stil = niet meteen de uitleg tonen */
  D.startGame = function (scr, stil) {
    scr.game = true;
    push();
    D.wake(true);
    D.show(scr);
    if (!stil) D.firstHelp(scr);
  };
  /* de eerste keer meteen de uitleg tonen */
  D.firstHelp = function (scr) {
    const seen = store.get('seen', {}), id = (scr.help || '').slice(0, 40);
    if (scr.help && !seen[id]) { seen[id] = 1; store.set('seen', seen); setTimeout(() => D.sheet(scr.help), 250); }
  };
  D.home = function (fromPop) {
    if (!fromPop && depth) { try { history.go(-depth); } catch (e) { } depth = 0; }
    D.wake(false);
    document.querySelectorAll('[data-ov]').forEach(o => o.remove()); // schermvullende minigames (vingers, reactie) ook sluiten
    D.show(D.homeScreen);
  };

  /* ---------- stukjes HTML ---------- */
  const IC = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    ios: '<path d="M8 9H6v11h12V9h-2"/><path d="M12 3v11M8.5 6.5L12 3l3.5 3.5"/>',
    glass: '<path d="M6 4h12l-1.5 15a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z"/><path d="M6.6 9h10.8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 5M22 9l-5 5"/>'
  };
  D.icon = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>';
  D.totalSips = () => Object.values(D.sips).reduce((a, b) => a + b, 0);
  D.bar = function (title, opt) {
    opt = opt || {};
    return '<div class="bar"><button class="ib" data-a="' + (opt.back || 'home') + '" aria-label="Stoppen">' + D.icon(opt.back ? 'back' : 'x') + '</button>' +
      '<h1>' + esc(title) + (D.settings.extreme ? '<span class="xb">x' + D.XF + '</span>' : '') + '</h1>' +
      (opt.help ? '<button class="ib regels" data-a="help">Regels</button>' : '') +
      '<button class="ib" data-a="sips" aria-label="Slokkenteller">' + D.icon('glass') + '<span class="cnt" id="sipcnt">' + D.totalSips() + '</span></button></div>';
  };

  /* speelkaarten */
  D.SUITS = ['♥', '♦', '♣', '♠'];
  D.SUITNAME = { '♥': 'harten', '♦': 'ruiten', '♣': 'klaveren', '♠': 'schoppen' };
  D.RANK = { 11: 'B', 12: 'V', 13: 'H', 14: 'A' };
  D.RANKNAME = { 11: 'boer', 12: 'vrouw', 13: 'heer', 14: 'aas' };
  D.rankLabel = r => D.RANK[r] || String(r);
  D.cardName = c => (D.RANKNAME[c.r] ? D.RANKNAME[c.r] : c.r) + ' ' + D.SUITNAME[c.s];
  D.isRed = c => c.s === '♥' || c.s === '♦';
  D.deck = function (n) {
    const d = [];
    for (let k = 0; k < (n || 1); k++) for (const s of D.SUITS) for (let r = 2; r <= 14; r++) d.push({ r, s });
    return shuffle(d);
  };
  D.card = function (c, cls) {
    if (!c) return '<div class="pcard ghost ' + (cls || '') + '"></div>';
    if (c.back) return '<div class="pcard back ' + (cls || '') + '"></div>';
    const r = D.rankLabel(c.r);
    return '<div class="pcard ' + (D.isRed(c) ? 'red ' : '') + (cls || '') + '" aria-label="' + D.cardName(c) + '">' +
      '<span class="r">' + r + '<small>' + c.s + '</small></span><span class="s">' + c.s + '</span>' +
      '<span class="r r2">' + r + '<small>' + c.s + '</small></span></div>';
  };

  /* ---------- meldingen en vensters ---------- */
  D.toast = function (msg, ms) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = D.xt(msg);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms || 2200);
  };
  D.sheet = function (inner, onClick) {
    const s = document.createElement('div');
    s.className = 'sheet';
    s.innerHTML = '<div role="dialog" aria-modal="true">' + D.xt(inner) + '</div>';
    const close = () => { s.remove(); };
    s.addEventListener('click', e => {
      if (e.target === s) return close();
      const b = e.target.closest('[data-s]');
      if (!b) return;
      if (b.dataset.s === 'close') return close();
      if (onClick) onClick(b.dataset.s, b, close, s);
    });
    document.body.appendChild(s);
    return { el: s, close };
  };
  D.confirm = function (title, text, ok, cancel) {
    return new Promise(res => {
      D.sheet('<h2>' + esc(title) + '</h2><p>' + text + '</p><div class="row"><button class="btn ghost" data-s="no">' + esc(cancel || 'Annuleer') +
        '</button><button class="btn" data-s="yes">' + esc(ok || 'Ja') + '</button></div>',
        (v, b, close) => { close(); res(v === 'yes'); });
    });
  };
  D.confetti = function () {
    const c = document.createElement('div'); c.className = 'confetti';
    const col = ['#e8b04b', '#c8102e', '#f3ead3', '#ffd400', '#ff4fa3'];
    let h = '';
    for (let i = 0; i < 70; i++) h += '<i style="left:' + rnd(100) + '%;background:' + pick(col) + ';animation-delay:' + (Math.random() * .7).toFixed(2) + 's;animation-duration:' + (1.4 + Math.random()).toFixed(2) + 's"></i>';
    c.innerHTML = h; document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  };

  /* 3, 2, 1 en dan een woord, over het hele scherm. Geeft false als je intussen het spel verlaat. */
  D.aftellen = async function (woord) {
    const o = document.createElement('div');
    o.className = 'countdown'; o.dataset.ov = '1'; document.body.appendChild(o);
    for (const t of ['3', '2', '1']) {
      o.innerHTML = '<b>' + t + '</b>'; D.sfx.tick(); D.vibe(40);
      await D.sleep(750);
      if (!o.isConnected) return false; // D.home ruimt hem op
    }
    o.innerHTML = '<b class="go">' + esc(woord) + '</b>'; D.sfx.go(); D.vibe([80, 40, 80]);
    await D.sleep(woord === 'Wijs!' ? 1100 : 600);
    const nog = o.isConnected;
    o.remove();
    return nog;
  };
  /* gelijkspel bij wijzen: tik aan wie evenveel vingers kregen, de app kiest er één */
  D.gelijkspel = function (namen, zin, kies) {
    D.sheet('<h2>Gelijkspel</h2><p>Tik aan wie evenveel vingers kregen. ' + zin + '</p><div class="chips stemnames" style="margin-bottom:14px">' +
      namen.map(p => '<button class="chip plain" data-s="t" data-p="' + esc(p) + '" aria-pressed="false">' + esc(p) + '</button>').join('') +
      '</div><button class="btn sm" data-s="ok" style="width:100%">Kies voor ons</button>', (v, b, close, el) => {
      if (v === 't') { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); D.sfx.tap(); }
      if (v === 'ok') {
        const ps = [...el.querySelectorAll('[aria-pressed="true"]')].map(x => x.dataset.p);
        if (ps.length < 2) return D.toast('Tik minstens 2 namen aan');
        close(); kies(D.pick(ps));
      }
    });
  };
  /* klok: tik(over) bij elke seconde, klaar() als de tijd om is. Geeft een functie terug die de klok stopt. */
  D.klok = function (sec, tik, klaar) {
    const eind = Date.now() + sec * 1000;
    let vorig = sec;
    const t = setInterval(() => {
      const over = Math.max(0, Math.ceil((eind - Date.now()) / 1000));
      if (over === vorig) return;
      vorig = over;
      if (over && over <= 5) D.sfx.tick(over <= 3);
      tik(over);
      if (!over) { clearInterval(t); klaar(); }
    }, 100);
    return () => clearInterval(t);
  };
  /* balk die leegloopt; D.klokZet past hem aan zonder het scherm opnieuw te tekenen */
  D.klokHtml = (over, sec) => '<div class="klok' + (over <= 5 ? ' bijna' : '') + '" id="klok"><i style="width:' + over / sec * 100 + '%"></i><b>' + over + '</b></div>';
  D.klokZet = function (over, sec) {
    const k = document.getElementById('klok'); if (!k) return;
    k.classList.toggle('bijna', over <= 5);
    k.firstChild.style.width = Math.max(0, over - 1) / sec * 100 + '%';
    k.lastChild.textContent = over;
  };

  /* ---------- slokkenteller ---------- */
  D.drink = function (name, n, raw) {
    if (!name || !n) return;
    if (!raw) n = D.x(n);
    D.sips[name] = Math.max(0, (D.sips[name] || 0) + n);
    store.set('sips', D.sips);
    const c = document.getElementById('sipcnt');
    if (c) { c.textContent = D.totalSips(); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  };
  function sipsHtml() {
    const ps = D.players.slice().sort((a, b) => (D.sips[b] || 0) - (D.sips[a] || 0));
    const max = Math.max(1, ...ps.map(p => D.sips[p] || 0));
    return '<h2>Slokkenteller</h2><p>De app telt mee waar het kan. Deel je zelf slokken uit, tik ze hier bij.</p><div class="sips">' +
      (ps.length ? ps.map(p => '<div><div class="nm">' + esc(p) + '<div class="bar2" style="width:' + Math.round((D.sips[p] || 0) / max * 100) + '%"></div></div>' +
        '<button data-s="min" data-p="' + esc(p) + '" aria-label="Eén minder">−</button><span class="v">' + (D.sips[p] || 0) + '</span>' +
        '<button data-s="plus" data-p="' + esc(p) + '" aria-label="Eén erbij">+</button></div>').join('') : '<p>Voeg eerst spelers toe.</p>') +
      '</div><div class="row"><button class="btn ghost sm" data-s="reset">Op nul</button><button class="btn sm" data-s="close">Klaar</button></div>';
  }
  D.openSips = function () {
    const sh = D.sheet(sipsHtml(), async (v, b, close, el) => {
      if (v === 'plus' || v === 'min') { D.drink(b.dataset.p, v === 'plus' ? 1 : -1, true); D.sfx.tap(); el.firstChild.innerHTML = D.xt(sipsHtml()); }
      if (v === 'reset') { close(); if (await D.confirm('Teller op nul?', 'Alle slokken van deze avond worden gewist.', 'Op nul')) { D.sips = {}; store.set('sips', D.sips); D.redraw(); } }
    });
    return sh;
  };

  /* uitslag met prijzen */
  D.awardsHtml = function () {
    const ps = D.players.filter(p => D.sips[p] != null);
    if (!ps.length) return '';
    const sorted = ps.slice().sort((a, b) => (D.sips[b] || 0) - (D.sips[a] || 0));
    const top = sorted[0], low = sorted[sorted.length - 1];
    let h = '<div class="award">' + D.art('kroon') + '<div><b>Dorstigste maat: ' + esc(top) + '</b><span>' + D.slokVast(D.sips[top] || 0) + ' vanavond</span></div></div>';
    if (sorted.length > 1 && low !== top) h += '<div class="award">' + D.art('glas') + '<div><b>Waterdrinker: ' + esc(low) + '</b><span>' + D.slokVast(D.sips[low] || 0) + '. Verdacht weinig.</span></div></div>';
    return h;
  };

  D.art = function (k) { return (window.DMM_ART && window.DMM_ART[k]) || ''; };
  return D;
})();
