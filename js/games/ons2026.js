/* SPECIAL "ONS 2026": stellingen over het afgelopen jaar worden kaarten om te delen.
   Staat alleen op het beginscherm tot TOT. Daarna mag dit bestand met content.ons2026.nl.js weg. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const TOT = new Date(2027, 0, 16).getTime(); // tot en met 15 januari
  const RONDES = 8, W = 1080, H = 1920;
  const SLAB = '"Alfa Slab One", Georgia, serif', BLOCK = '"Archivo Black", Impact, sans-serif', BODY = 'Karla, sans-serif';
  let S;

  const tel = wat => { try { window.goatcounter.count({ path: 'ons-2026-' + wat, title: 'Ons 2026: ' + wat, event: true }); } catch (e) { } };
  const nl = n => Number(n).toLocaleString('nl-NL');
  const getal = (n, s) => s === '€' ? '€' + nl(n) : nl(n) + (s === 'x' ? 'x' : '');
  const nm = p => '<b>' + esc(p) + '<!----></b>';

  /* ---------- kaarten tekenen (1080x1920, storyformaat) ---------- */
  const KLEUR = [
    { bg: '#d42a5b', hi: '#e0406e', num: '#ffd400', tx: '#fff6df' },
    { bg: '#ffd400', hi: '#ffdf45', num: '#c8102e', tx: '#1a1a1a' },
    { bg: '#17402e', hi: '#22553f', num: '#ff8cc6', tx: '#f8f1de' },
    { bg: '#ff8cc6', hi: '#ff9fd0', num: '#17402e', tx: '#1a1a1a' },
    { bg: '#26327d', hi: '#34419a', num: '#ffd400', tx: '#f8f1de' },
    { bg: '#ff6b2c', hi: '#ff7f47', num: '#1a1a1a', tx: '#1a1a1a' },
    { bg: '#f3ead3', hi: '#e8dbb8', num: '#c8102e', tx: '#17402e' },
    { bg: '#4a1840', hi: '#602254', num: '#ff6b2c', tx: '#fff6df' }
  ];
  const VORM = [
    /* zonnestralen */
    c => { for (let i = 0; i < 18; i += 2) { c.beginPath(); c.moveTo(W / 2, 1000); c.arc(W / 2, 1000, 1500, i * Math.PI / 9, (i + 1) * Math.PI / 9); c.fill(); } },
    /* kringen van een glas */
    (c, k) => { c.lineWidth = 62; c.strokeStyle = k.hi; for (let r = 120; r < 1300; r += 135) { c.beginPath(); c.arc(W, H - 300, r, 0, 7); c.stroke(); } },
    /* blokken */
    c => { for (let y = 0; y < 16; y++) for (let x = 0; x < 9; x++) if ((x + y) % 2) c.fillRect(x * 120, y * 120, 120, 120); },
    /* stippen */
    c => { for (let y = 0; y < 13; y++) for (let x = 0; x < 8; x++) { c.beginPath(); c.arc(x * 160 + (y % 2 ? 80 : 0), y * 160, 40, 0, 7); c.fill(); } }
  ];
  function regels(c, txt, max) {
    const out = []; let l = '';
    for (const w of String(txt).split(' ')) { const t = l ? l + ' ' + w : w; if (l && c.measureText(t).width > max) { out.push(l); l = w; } else l = t; }
    if (l) out.push(l);
    return out;
  }
  /* grootste letter waarbij de tekst in het vak past */
  function pas(c, txt, font, max, groot, klein, maxRegels) {
    for (let s = groot; ; s -= 4) {
      c.font = s + 'px ' + font;
      const r = regels(c, txt, max);
      if (s <= klein || (r.length <= maxRegels && r.every(x => c.measureText(x).width <= max))) return { s, r };
    }
  }
  const zet = (c, b, font, x, y, lh) => { c.font = b.s + 'px ' + font; b.r.forEach((t, i) => c.fillText(t, x, y + b.s * .8 + i * b.s * lh)); return y + b.r.length * b.s * lh; };
  function basis(c, i) {
    const k = KLEUR[i % KLEUR.length];
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    c.fillStyle = k.bg; c.fillRect(0, 0, W, H);
    c.fillStyle = k.hi; VORM[i % VORM.length](c, k);
    c.textAlign = 'left'; c.fillStyle = k.tx;
    c.font = '46px ' + SLAB; c.fillText('Ons 2026', 80, 232);
    c.font = '700 40px ' + BODY; c.fillText('Maak die van jullie op', 80, 1668);
    c.font = '62px ' + SLAB; c.fillText(D.siteUrl(), 80, 1738);
    return k;
  }
  /* vak met de grap, iets scheef */
  function sticker(c, txt, y) {
    const b = pas(c, txt, BLOCK, 780, 52, 36, 4), h = b.r.length * b.s * 1.2 + 64;
    c.font = b.s + 'px ' + BLOCK;
    const w = Math.max(...b.r.map(x => c.measureText(x).width)) + 88;
    c.save(); c.translate(76, y); c.rotate(-.022);
    c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; zet(c, b, BLOCK, 44, 36, 1.2);
    c.restore();
  }
  /* k: { soort, ... }, deel: 0 tot 1, hoe ver het getal is opgeteld */
  function teken(c, k, deel) {
    if (k.soort === 'omslag') return omslag(c, k);
    if (k.soort === 'maat') return maat(c, k);
    if (k.soort === 'alles') return alles(c, k);
    const kl = basis(c, k.i), vul = t => t.split('{A}').join(k.p.replace(/ /g, '\u00a0')); // naam niet afbreken
    c.font = '700 58px ' + BODY; const voor = regels(c, vul(k.voor), 920);
    const wat = pas(c, vul(k.wat), SLAB, 920, 122, 60, 3);
    const vol = getal(k.n, k.s), achter = k.s === 'uur' ? 'uur' : k.s === 'sec' ? 'seconden' : '';
    const num = pas(c, vol, SLAB, 930, 400, 90, 1);
    const stk = pas(c, vul(k.grap), BLOCK, 780, 52, 36, 4), sh = stk.r.length * stk.s * 1.2 + 64;
    const hoog = voor.length * 70 + 14 + wat.r.length * wat.s * 1.06 + 40 + num.s * .86 + (achter ? 110 : 0) + 74 + sh;
    let y = Math.max(300, 300 + (1290 - hoog) / 2);
    c.fillStyle = kl.tx;
    c.font = '700 58px ' + BODY; voor.forEach((t, j) => c.fillText(t, 80, y + 48 + j * 70)); y += voor.length * 70 + 14;
    y = zet(c, wat, SLAB, 80, y, 1.06) + 40;
    c.fillStyle = kl.num; c.font = num.s + 'px ' + SLAB;
    c.fillText(deel >= 1 ? vol : getal(Math.round(k.n * deel), k.s), 72, y + num.s * .76); y += num.s * .86;
    if (achter) { c.font = '96px ' + SLAB; c.fillText(achter, 80, y + 72); y += 110; }
    if (deel >= 1) sticker(c, vul(k.grap), y + 74);
  }
  function omslag(c, k) {
    const kl = basis(c, 7);
    c.fillStyle = kl.tx; c.font = '700 58px ' + BODY; c.fillText('Het jaaroverzicht van', 80, 420);
    const namen = k.namen.length > 1 ? k.namen.slice(0, -1).join(', ') + ' en ' + k.namen[k.namen.length - 1] : k.namen[0];
    const b = pas(c, namen, SLAB, 920, 118, 44, 6);
    zet(c, b, SLAB, 80, 470, 1.1);
    c.fillStyle = kl.num; const j = pas(c, '2026', SLAB, 930, 400, 100, 1); c.font = j.s + 'px ' + SLAB; c.fillText('2026', 72, 1500);
  }
  function maat(c, k) {
    const kl = basis(c, 5);
    c.fillStyle = kl.tx; c.font = '96px ' + SLAB; c.fillText('Maat van', 80, 440); c.fillText('het jaar', 80, 546);
    const b = pas(c, k.p, BLOCK, 800, 230, 70, 1);
    c.font = b.s + 'px ' + BLOCK;
    const w = Math.min(960, c.measureText(k.p).width + 110), h = b.s * 1.25 + 40;
    c.save(); c.translate(60, 800); c.rotate(-.03);
    c.fillStyle = '#ff8cc6'; c.fillRect(18, 18, w, h);
    c.fillStyle = '#ffd400'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1a1a1a'; c.fillText(k.p, 52, h / 2 + b.s * .35);
    c.restore();
    sticker(c, k.aantal === 1 ? 'Eén kaart was genoeg. Knap gedaan.' : k.aantal + ' van de ' + k.van + ' kaarten. Het had niet gehoeven.', 1240);
  }
  function alles(c, k) {
    const kl = basis(c, 4);
    c.fillStyle = kl.tx; c.font = '104px ' + SLAB; c.fillText('Heel 2026', 80, 380);
    const rij = Math.min(142, 1130 / k.lijst.length);
    k.lijst.forEach((x, i) => {
      const y = 450 + i * rij;
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(80, y, 920, rij - 14);
      const g = getal(x.n, x.s) + (x.s === 'uur' ? ' uur' : x.s === 'sec' ? ' sec' : '');
      c.fillStyle = kl.num; const gb = pas(c, g, SLAB, 270, 62, 34, 1); c.textAlign = 'right'; c.font = gb.s + 'px ' + SLAB; c.fillText(g, 974, y + rij / 2 + 14);
      const gw = c.measureText(g).width; c.textAlign = 'left';
      c.fillStyle = '#ffd400'; const pb = pas(c, x.p, BLOCK, 800 - gw, 44, 24, 1); c.font = pb.s + 'px ' + BLOCK; c.fillText(x.p, 108, y + 54);
      c.fillStyle = kl.tx; let fs = 38; const t = x.kort || x.wat.split('{A}').join(x.p);
      do { c.font = '700 ' + fs-- + 'px ' + BODY; } while (c.measureText(t).width > 820 - gw && fs > 22);
      c.fillText(t, 108, y + 98);
    });
  }
  let letters;
  const laadLetters = () => letters = letters || Promise.all(['60px "Alfa Slab One"', '60px "Archivo Black"', '700 60px Karla'].map(f => document.fonts.load(f))).catch(() => { });

  /* zet kaart k in het canvas op het scherm; optellen = getal laten oplopen */
  let beurt = 0;
  async function toon(k, optellen) {
    const ik = ++beurt;
    await laadLetters();
    const cv = document.getElementById('onskaart');
    if (!cv || ik !== beurt) return;
    const c = cv.getContext('2d'), t0 = performance.now(), DUUR = 1500;
    if (!optellen || !k.n) return teken(c, k, 1);
    let tik = 0;
    const stap = nu => {
      if (ik !== beurt || !cv.isConnected) return;
      const f = Math.min(1, (nu - t0) / DUUR), e = 1 - Math.pow(1 - f, 3);
      teken(c, k, f >= 1 ? 1 : e * .999);
      if (nu - tik > 90 && f < 1) { tik = nu; D.sfx.tick(f > .7); }
      if (f < 1) return requestAnimationFrame(stap);
      D.sfx.win(); D.vibe([60, 40, 160]);
    };
    requestAnimationFrame(stap);
  }

  /* ---------- verloop ---------- */
  function maak(x, i, p, n) {
    const [, voor, wat, s, , grap, kort] = x.split('|');
    return { soort: 'kaart', i, p, n, s, voor, wat, grap, kort };
  }
  function vraag() {
    S.i = S.kaarten.length; S.x = S.zak().text; S.wie = null; S.groep = false;
    S.phase = S.solo ? 'wie' : 'vraag'; S.busy = false;
    D.sfx.flip(); D.redraw(); window.scrollTo(0, 0);
  }
  function kiesMaat(p) {
    S.wie = p; S.phase = 'getal';
    if (!S.solo) { D.drink(p, 2); D.sfx.bad(); D.vibe([60, 40, 120]); } else D.sfx.tap();
    D.redraw();
  }
  function kiesGetal(n) {
    S.kaarten.push(maak(S.x, S.i, S.wie, n));
    S.phase = 'kaart'; D.redraw(); toon(S.kaarten[S.i], true);
  }
  function verhaal(kaarten, namen) {
    const per = {}; kaarten.forEach(k => per[k.p] = (per[k.p] || 0) + 1);
    const meest = Math.max(...Object.values(per)), top = Object.keys(per).filter(p => per[p] === meest);
    /* bij gelijkspel wint wie de laatste kaart kreeg */
    const p = kaarten.map(k => k.p).reverse().find(x => top.includes(x));
    return [{ soort: 'omslag', namen }].concat(kaarten, { soort: 'maat', p, aantal: meest, van: kaarten.length }, { soort: 'alles', lijst: kaarten });
  }
  function einde(kaarten, namen, nieuw) {
    S.story = verhaal(kaarten, namen); S.pos = nieuw ? S.story.length - 2 : 0; S.phase = 'einde'; S.files = null; S.nieuw = nieuw;
    if (nieuw) { D.store.set('ons2026', { kaarten, namen }); D.sfx.win(); D.confetti(); tel('klaar'); }
    D.redraw(); window.scrollTo(0, 0); toon(S.story[S.pos]);
    bestanden(S.story).then(f => { S.files = f; });
  }
  /* plaatjes alvast klaarzetten: delen mag alleen direct na een tik */
  async function bestanden(story) {
    await laadLetters();
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d'), out = [];
    for (let i = 0; i < story.length; i++) {
      teken(c, story[i], 1);
      const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
      if (b) out.push(new File([b], 'ons-2026-' + String(i + 1).padStart(2, '0') + '.jpg', { type: 'image/jpeg' }));
    }
    return out;
  }
  const link = () => 'https://' + D.siteUrl() + '/#2026';
  const kanAlles = () => { try { return !!navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.jpg', { type: 'image/jpeg' }), new File(['x'], 'b.jpg', { type: 'image/jpeg' })] }); } catch (e) { return false; } };
  async function deel(files) {
    const text = 'Ons 2026. Maak die van jullie: ' + link();
    try { if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, text }); tel('gedeeld'); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    files.forEach(f => { const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); });
    tel('gedeeld'); D.toast('Plaatje opgeslagen');
  }

  const KAART = '<canvas class="onskaart" id="onskaart" width="' + W + '" height="' + H + '" role="img" aria-label="Kaart uit jullie jaaroverzicht"></canvas>';
  const stip = (n, op) => '<div class="onsprog">' + Array.from({ length: n }, (_, i) => '<i' + (i <= op ? ' class="a"' : '') + '></i>').join('') + '</div>';
  const stelling = klein => {
    const q = S.x.split('|')[0];
    return '<div class="coaster in ons mixc' + (klein ? ' klein' + (D.players.length > 5 ? ' laag' : '') : ' groot') + '" aria-live="polite"><span class="k">' + (S.i + 1) + ' van ' + RONDES + '</span><div class="q' + (q.length > 48 ? ' long' : '') + '">' + esc(q) + '</div></div>';
  };

  const screen = {
    help: D.uitleg('ons2026', 'Ons 2026'),
    leave() { beurt++; },
    html() {
      const bar = D.bar('Ons 2026', { help: S.phase !== 'einde' }), p = S.wie;
      if (S.phase === 'intro') {
        const n = D.players.length, oud = D.store.get('ons2026', null);
        return bar + '<main><div class="onskop"><b>Jullie jaar in 8 kaarten</b><span>Wie deed dit jaar het meest wat eigenlijk niet kon? Wijs aan, kies een getal en stuur de kaarten naar je maten.</span></div>' +
          D.matenHtml() + '<div class="sec"><span>Modus</span></div>' + D.modeSeg() +
          (oud ? '<button class="btn ghost sm" data-a="oud">Bekijk jullie vorige overzicht</button>' : '') + '</main>' +
          '<div class="foot"><button class="btn alt" data-a="solo"' + (n < 2 ? ' disabled' : '') + '>Ik maak<br>hem alleen</button><button class="btn" data-a="samen"' + (n < 3 ? ' disabled' : '') + '>' + (n < 3 ? 'Samen: vanaf<br>3 maten' : 'Samen wijzen<br>en drinken') + '</button></div>';
      }
      if (S.phase === 'vraag') {
        return bar + '<main class="mid">' + stelling() + '<div class="msg">Denk aan heel 2026. Meeste vingers drinkt 2.</div></main>' +
          '<div class="foot"><button class="btn ghost smal" data-a="skip">Andere<br>stelling</button><button class="btn hoog" data-a="wijs">3, 2, 1... wijzen!</button></div>';
      }
      if (S.phase === 'wie') {
        return bar + '<main class="mid">' + stelling(true) + '<div class="sec midden"><span>' + (S.solo ? 'Wie was het?' : 'Wie kreeg de meeste vingers?') + '</span></div><div class="chips stemnames">' +
          D.players.map(x => '<button class="chip plain" data-a="wie" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div></main>' +
          '<div class="foot">' + (S.solo ? '<button class="btn ghost" data-a="skip">Andere stelling</button>' : '<button class="btn ghost" data-a="wijs">Opnieuw wijzen</button><button class="btn alt" data-a="gelijk">Gelijkspel</button>') + '</div>';
      }
      if (S.phase === 'getal') {
        const [q, , , s, ns] = S.x.split('|'), eh = s === 'uur' ? ' uur' : s === 'sec' ? ' sec' : '';
        const kop = s === '€' ? 'Hoeveel was het?' : s === 'uur' || s === 'sec' ? 'Hoe lang was het?' : 'Hoe vaak was het?';
        return bar + '<main class="mid"><div class="turn">' + (S.solo ? 'Het werd' : S.groep ? 'De groep kiest voor' : 'Kies zelf je getal') + '<b>' + esc(p) + '</b></div><div class="note vraagje">' + esc(q) + '</div>' +
          (S.solo ? '' : '<div class="msg bad">' + (S.groep ? nm(p) + ' drinkt nog 1 voor het liegen.' : nm(p) + ' drinkt 2.') + '</div>') +
          '<div class="sec midden"><span>' + kop + '</span></div><div class="onsget">' + ns.split(',').map(n => '<button data-a="n" data-v="' + n + '">' + getal(n, s) + eh + '</button>').join('') + '<button class="zelf" data-a="zelf">Ander getal</button></div></main>' +
          '<div class="foot">' + (S.solo || S.groep ? '<button class="btn ghost" data-a="terug">Toch iemand anders</button>' : '<button class="btn alt" data-a="liegt">' + esc(p) + ' liegt, wij kiezen</button>') + '</div>';
      }
      if (S.phase === 'kaart') {
        return bar + '<main class="onsm">' + stip(RONDES, S.i) + KAART + '</main><div class="foot"><button class="btn hoog" data-a="next">' + (S.kaarten.length >= RONDES ? 'Naar jullie jaaroverzicht' : 'Volgende stelling') + '</button></div>';
      }
      const m = S.story[S.story.length - 2];
      return bar + '<main class="onsm">' + stip(S.story.length, S.pos) + '<div class="onsv">' + KAART + '<button class="l" data-a="vorige" aria-label="Vorige kaart"></button><button class="r" data-a="volgende" aria-label="Volgende kaart"></button></div>' +
        '<div class="note">' + (S.nieuw && !S.solo ? nm(m.p) + ' is maat van het jaar en deelt 5 uit. ' : '') + 'Tik links of rechts op de kaart om te bladeren.</div></main>' +
        '<div class="foot"><button class="btn ghost smal" data-a="again">Nog<br>een keer</button>' + (kanAlles() ? '<button class="btn alt" data-a="deel1">Deel deze</button><button class="btn gold" data-a="deel">Deel alles</button>' : '<button class="btn gold" data-a="deel1">Bewaar deze kaart</button>') + '</div>';
    },
    after() {
      if (S.phase === 'intro') D.matenForm();
      if (S.phase === 'kaart') toon(S.kaarten[S.i]);
      if (S.phase === 'einde') toon(S.story[S.pos]);
    },
    a: {
      del(v) { D.homeScreen.a.del(v); },
      mode(v) { return D.homeScreen.a.mode(v); },
      solo() { begin(true); },
      samen() { begin(false); },
      oud() { const o = D.store.get('ons2026', null); if (!o) return; D.sfx.tap(); S.solo = true; einde(o.kaarten, o.namen, false); },
      skip() { if (!S.busy) vraag(); },
      async wijs() {
        if (S.busy) return; S.busy = true;
        if (!await D.aftellen('Wijs!')) return;
        S.busy = false; S.phase = 'wie'; D.redraw();
      },
      wie(p) { if (!S.busy) kiesMaat(p); },
      gelijk() { if (!S.busy) D.gelijkspel(D.players, 'De app kiest wie op de kaart komt.', kiesMaat); },
      liegt() { S.groep = true; D.drink(S.wie, 1); D.sfx.bad(); D.vibe(120); D.redraw(); },
      terug() { if (!S.solo) D.drink(S.wie, -3); S.groep = false; S.wie = null; S.phase = 'wie'; D.sfx.tap(); D.redraw(); },
      n(v) { kiesGetal(+v); },
      zelf() {
        const sh = D.sheet('<h2>Ander getal</h2><form class="addrow" id="onsf"><input id="onsn" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="Bijvoorbeeld 69" aria-label="Getal"><button class="btn sm" type="submit">Oké</button></form>');
        const f = sh.el.querySelector('form'), i = sh.el.querySelector('input'); i.focus();
        f.addEventListener('submit', e => {
          e.preventDefault();
          const n = parseInt(i.value.replace(/\D/g, ''), 10);
          if (!(n >= 0)) return D.toast('Vul een getal in');
          sh.close(); kiesGetal(n);
        });
      },
      next() { if (S.kaarten.length >= RONDES) einde(S.kaarten, D.players.slice(), true); else vraag(); },
      vorige() { blader(-1); },
      volgende() { blader(1); },
      deel1() { if (!S.files) return D.toast('De kaarten worden nog gemaakt, tik zo nog eens'); D.sfx.tap(); deel([S.files[S.pos]]); },
      deel() { if (!S.files) return D.toast('De kaarten worden nog gemaakt, tik zo nog eens'); D.sfx.tap(); deel(S.files); },
      again() { S = { phase: 'intro' }; D.sfx.tap(); D.redraw(); window.scrollTo(0, 0); }
    }
  };
  function blader(d) {
    const n = S.pos + d;
    if (n < 0 || n >= S.story.length) return D.vibe(30);
    S.pos = n; D.sfx.flip();
    document.querySelectorAll('.onsprog i').forEach((x, i) => x.classList.toggle('a', i <= n));
    toon(S.story[n]);
  }
  function begin(solo) {
    if (D.players.length < (solo ? 2 : 3)) return D.toast('Voeg eerst meer maten toe');
    S = { solo, zak: D.bag(T.ons2026), kaarten: [] };
    tel(solo ? 'start-alleen' : 'start-samen');
    vraag();
  }

  D.special = {
    live: () => Date.now() < TOT,
    html() {
      const d = Math.floor((TOT - Date.now()) / 864e5);
      return '<button class="special" data-a="special"><span class="sj" aria-hidden="true">20<br>26</span><span class="st"><i>Special · ' + (d < 1 ? 'laatste dag' : 'nog ' + D.plural(d, 'dag', 'dagen')) + '</i><b>Ons 2026</b><small>Het jaaroverzicht van jullie groep</small></span></button>';
    },
    start() { S = { phase: 'intro' }; laadLetters(); D.startGame(screen, true); }
  };
})(window.DMM);
