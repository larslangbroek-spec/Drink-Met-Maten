/* Startscherm: spelers, modus, instellingen, spelkeuze */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;

  D.modeSeg = modeSeg;
  function modeSeg() {
    return '<div class="seg" role="group" aria-label="Modus">' + ['braaf', 'ondeugend', 'x'].map(m =>
      '<button data-a="mode" data-v="' + m + '" class="' + (m === 'x' ? 'x' : '') + '" aria-pressed="' + (D.settings.mode === m) + '">' +
      T.modes[m].name + '<small>' + T.modes[m].sub + '</small></button>').join('') + '</div>';
  }

  /* namen met invulveld, ook gebruikt door de special */
  function namen() {
    return '<div class="chips">' + D.players.map((p, i) => '<span class="chip">' + esc(p) +
        '<button data-a="del" data-v="' + i + '" aria-label="' + esc(p) + ' weghalen">×</button></span>').join('') + '</div>' +
      '<form class="addrow" id="addf" autocomplete="off"><input id="pname" maxlength="18" placeholder="' + (D.players.length ? 'Nog een maat' : 'Naam van een maat') +
      '" enterkeyhint="done" aria-label="Naam van een speler"><button class="btn sm" type="submit">Erbij</button></form>';
  }
  D.matenHtml = () => '<div class="sec"><span>Maten (' + D.players.length + ')</span></div>' + namen();
  D.matenForm = function () {
    const f = document.getElementById('addf');
    f.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('pname');
      let n = inp.value.replace(/\s+/g, ' ').trim();
      if (!n) return;
      let base = n, k = 2;
      while (D.players.some(p => p.toLowerCase() === n.toLowerCase())) n = base + ' ' + k++;
      D.players.push(n); D.saveAll(); D.sfx.tap();
      D.redraw();
      const i2 = document.getElementById('pname'); if (i2) i2.focus();
    });
  };

  /* spellen per categorie; een spel dat hier niet staat komt onder 'Overig' */
  const CATS = [
    { name: 'Kaarten en opdrachten', sub: 'Trek een kaart en doe wat er staat', ids: ['mix', 'chaos', 'stem', 'bom'] },
    { name: 'Quizzen', sub: 'Wie weet het, en wie doet alsof?', ids: ['weet', 'bluf', 'schat'] },
    { name: 'Bluffen en tactiek', sub: 'Liegen, verraden en slim spelen', ids: ['verrader', 'missies', 'deel', 'zee'] },
    { name: 'Gokken en inzetten', sub: 'Zet slokken in en hoop op geluk', ids: ['paarden', 'beurs'] },
    { name: 'Snel: wie drinkt?', sub: 'Eén tik en het lot beslist', ids: ['vingers', 'rad', 'beker'] }
  ];
  /* start vanuit het menu; 'nog een keer' binnen een spel telt niet mee */
  function startSpel(g) {
    D.tel('spel-' + g.id, 'Spel: ' + g.name, true);
    g.start();
  }
  function tile(g) {
    const few = D.players.length > 0 && D.players.length < g.min;
    return '<button class="tile' + (few ? ' few' : '') + '" data-a="play" data-v="' + g.id + '">' + D.art(g.art) +
      '<b>' + g.name + '</b><i>' + (few ? 'vanaf ' + g.min + (g.min === 1 ? ' maat' : ' maten') : g.tag) + '</i></button>';
  }
  function groups() {
    const seen = new Set(), gs = CATS.map((c, i) => ({ ...c, i, games: c.ids.map(id => D.games.find(g => g.id === id)).filter(Boolean) }));
    gs.forEach(c => c.games.forEach(g => seen.add(g.id)));
    const rest = D.games.filter(g => !seen.has(g.id));
    if (rest.length) gs.push({ name: 'Overig', sub: 'Nog meer spellen', i: gs.length, games: rest });
    return gs.filter(c => c.games.length);
  }
  /* beginscherm: één tegel per categorie, tik = scherm met die spellen */
  function cats() {
    return '<div class="cats">' + groups().map(c =>
      '<button class="cattile c' + (c.i % 5) + '" data-a="cat" data-v="' + c.i + '">' +
      '<span class="catart">' + c.games.slice(0, 3).map(g => D.art(g.art)).join('') + '</span>' +
      '<span class="cattx"><b>' + c.name + '</b><small>' + c.sub + '</small></span>' +
      '<span class="catn">' + c.games.length + '<small>' + (c.games.length === 1 ? 'spel' : 'spellen') + '</small></span></button>').join('') + '</div>';
  }
  function catScreen(i) {
    return {
      sub: true,
      html() {
        const c = groups().find(x => x.i === i);
        if (!c) return '<main></main>';
        return '<div class="bar"><button class="ib" data-a="back" aria-label="Terug">' + D.icon('back') + '</button><h1>' + c.name + '</h1></div>' +
          '<main><p class="catsub">' + c.sub + (D.players.length < 2 ? ' · nog ' + (D.players.length ? 'maar 1 maat' : 'geen maten') : ' · ' + D.players.length + ' maten') + '</p>' +
          '<div class="tiles">' + c.games.map(tile).join('') + '</div></main>' +
          '<div class="foot"><button class="btn ghost" data-a="back">Terug naar begin</button></div>';
      },
      a: {
        back() { D.sfx.tap(); D.home(); },
        play(id) {
          const g = D.games.find(x => x.id === id);
          if (!g) return;
          if (D.players.length < g.min) {
            D.toast('Voeg eerst minstens ' + g.min + ' maten toe');
            D.vibe(60);
            D.home();
            setTimeout(() => { const inp = document.getElementById('pname'); if (inp) { inp.focus(); inp.parentElement.classList.add('shake'); } }, 50);
            return;
          }
          D.sfx.tap();
          startSpel(g);
        }
      }
    };
  }

  /* melding: zet de site op je beginscherm (alleen op telefoon, niet als hij al als app draait) */
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (D.current() === D.homeScreen) D.redraw(); });
  window.addEventListener('appinstalled', () => { D.store.set('installHide', 1); if (D.current() === D.homeScreen) D.redraw(); });
  const ua = navigator.userAgent || '';
  const isIos = () => /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isAndroid = () => /Android/.test(ua);
  const isApp = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  D.installHtml = function () {
    if (isApp() || D.store.get('installHide', 0) || !(isIos() || isAndroid() || installEvt)) return '';
    return '<div class="install"><button class="ix" data-a="installhide" aria-label="Melding sluiten">' + D.icon('x') + '</button>' +
      '<b>Zet Wie Drinkt op je beginscherm</b><p>Dan opent hij als app, ook zonder internet.</p>' +
      (installEvt ? '<button class="btn sm gold" data-a="install">App installeren</button>' : '<button class="btn sm gold" data-a="installhow">Laat zien hoe</button>') + '</div>';
  };
  D.installSteps = function () {
    const ios = '<h3>iPhone</h3><ol><li>Open deze site in <b>Safari</b></li><li>Tik op de deelknop ' + D.icon('ios') + ' (vierkantje met pijl)</li><li>Kies <b>Zet op beginscherm</b></li><li>Tik op <b>Voeg toe</b></li></ol>';
    const and = '<h3>Android</h3><ol><li>Open deze site in <b>Chrome</b></li><li>Tik op het menu <b>⋮</b> rechtsboven</li><li>Kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b></li><li>Tik op <b>Installeren</b></li></ol>';
    D.sheet('<h2>Op je beginscherm</h2><div class="steps">' + (isIos() ? ios : isAndroid() ? and : ios + and) + '</div>' +
      '<button class="btn sm" data-s="close" style="width:100%">Klaar</button>');
  };

  D.homeScreen = {
    html() {
      return '<main>' +
        '<div class="hero"><div><h1 class="logo">Wie<em>drinkt</em></h1>' +
          '<button class="sharebtn" data-a="sharesite">' + D.icon('share') + 'Stuur naar je maten</button></div>' + D.art('viltje') + '</div>' +
        (D.special && D.special.live() ? D.special.html() : '') +
        '<div class="sec"><span>Maten (' + D.players.length + ')</span>' +
        (D.players.length ? '<span class="secb">' + (D.players.length > 1 ? '<button data-a="shuffle">Husselen</button>' : '') + '<button data-a="clear">Wissen</button></span>' : '') + '</div>' +
        namen() +
        '<div class="sec"><span>Modus</span><button data-a="extreme" class="xsw" aria-pressed="' + !!D.settings.extreme + '">Extreme x' + D.XF + ' <i class="tog" aria-hidden="true"></i></button></div>' + modeSeg() +
        '<button class="btn quick" data-a="quick">Gewoon beginnen<small>Start meteen met Maten Mix</small></button>' +
        '<div class="sec"><span>Of kies een spel</span><span class="secb">' +
        '<button data-a="random">Verras ons</button>' + (D.totalSips() ? '<button data-a="results">Uitslag</button>' : '') + '<button data-a="settings">Instellingen</button></span></div>' +
        cats() + D.installHtml() +
        '<p class="note">Drink met verstand. Alleen voor 18+. Water tussendoor telt ook als slok.</p>' +
        '<p class="note">Namen blijven op deze telefoon. We tellen bezoekers zonder cookies. <button class="notelink" data-a="privacy">Privacy</button></p>' +
        '</main>';
    },
    after() { D.matenForm(); },
    a: {
      del(v) { D.players.splice(+v, 1); D.saveAll(); D.sfx.tap(); D.redraw(); },
      async clear() {
        if (!await D.confirm('Iedereen wissen?', 'Alle namen en de slokkenteller gaan weg. Handig voor een nieuwe groep.', 'Wissen', 'Laat staan')) return;
        D.players = []; D.sips = {}; D.saveAll(); D.redraw();
      },
      special() { D.sfx.tap(); D.special.start(); },
      results() { D.sfx.tap(); D.openResults(); },
      cat(v) { D.sfx.tap(); D.openSub(catScreen(+v)); },
      installhide() { D.store.set('installHide', 1); D.sfx.tap(); D.redraw(); },
      installhow() { D.sfx.tap(); D.installSteps(); },
      async install() {
        if (!installEvt) return D.installSteps();
        installEvt.prompt();
        try { const r = await installEvt.userChoice; if (r && r.outcome === 'accepted') D.store.set('installHide', 1); } catch (e) { }
        installEvt = null; D.redraw();
      },
      quick() { this.play('mix'); },
      /* willekeurig spel dat past bij het aantal maten, niet hetzelfde als vorige keer */
      random() {
        const last = D.store.get('lastRandom', ''), ok = D.games.filter(g => g.min >= 2 && D.players.length >= g.min && g.id !== last);
        if (!ok.length) return this.play('mix');
        const g = ok[D.rnd(ok.length)];
        D.store.set('lastRandom', g.id);
        D.toast('Jullie spelen: ' + g.name);
        this.play(g.id);
      },
      async sharesite() {
        D.sfx.tap();
        const url = 'https://' + D.siteUrl() + '/', text = 'Drankspellen op één telefoon. Gratis, geen reclame:';
        try { if (navigator.share) { await navigator.share({ title: 'Wie Drinkt', text, url }); return; } }
        catch (e) { if (e && e.name === 'AbortError') return; }
        try { await navigator.clipboard.writeText(text + ' ' + url); D.toast('Link gekopieerd. Plak hem in de groepsapp'); }
        catch (e) { location.href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url); }
      },
      shuffle() { D.players = D.shuffle(D.players); D.saveAll(); D.sfx.flip(); D.redraw(); },
      async mode(v) {
        if (v === 'x' && D.settings.mode !== 'x') {
          const ok = await D.confirm('18+ aanzetten?', 'Pikante vragen en opdrachten. Alleen als iedereen 18+ is en er zin in heeft. Een opdracht weigeren mag altijd: dan drink je.', 'Iedereen is oké', 'Liever niet');
          if (!ok) return;
        }
        D.settings.mode = v; D.saveAll(); D.sfx.tap(); D.redraw();
      },
      async extreme() {
        if (!D.settings.extreme) {
          const ok = await D.confirm('Extreme modus?', 'Alle slokken in elk spel worden verdubbeld, tot hooguit ' + D.XMAX + ' per keer. Ken je grens: water mag altijd.', 'Kom maar op', 'Toch niet');
          if (!ok) return;
          D.sfx.boom(); D.vibe([120, 60, 120]);
        } else D.sfx.tap();
        D.settings.extreme = !D.settings.extreme; D.saveAll(); D.redraw();
      },
      play(id) {
        const g = D.games.find(x => x.id === id);
        if (!g) return;
        if (D.players.length < g.min) {
          D.toast('Voeg minstens ' + g.min + ' maten toe');
          D.vibe(60);
          const i = document.getElementById('pname'); if (i) { i.focus(); i.parentElement.classList.add('shake'); }
          return;
        }
        D.sfx.tap();
        startSpel(g);
      },
      privacy() {
        D.sfx.tap();
        D.sheet('<h2>Privacy</h2><div class="uitleg"><ul>' +
          '<li><b>Namen en slokken</b> staan alleen op deze telefoon. Wij krijgen ze niet. Een plaatje met namen gaat pas weg als jij het deelt.</li>' +
          '<li><b>Bezoekers tellen</b> doen we met GoatCounter, zonder cookies (kleine volgbestandjes). We zien hoeveel mensen er komen, welke spellen worden gestart en dingen als land en soort telefoon. Niet wie je bent.</li>' +
          '<li><b>Lettertypen</b> komen van Google. Google krijgt daarbij je IP-adres, het adres van je internetverbinding.</li>' +
          '<li><b>Alles weg?</b> Wis in je browser de gegevens van deze site.</li>' +
          '</ul></div><button class="btn sm" data-s="close" style="width:100%">Oké</button>');
      },
      settings() {
        const draw = () => '<h2>Instellingen</h2>' +
          '<div class="set"><span>Geluid</span><button class="tog" data-s="sound" aria-pressed="' + D.settings.sound + '" aria-label="Geluid"></button></div>' +
          '<div class="set"><span>Trillen</span><button class="tog" data-s="vibe" aria-pressed="' + D.settings.vibe + '" aria-label="Trillen"></button></div>' +
          '<div class="set"><span>Slokkenteller</span><button class="btn ghost sm" data-s="sips" style="width:auto">Bekijk</button></div>' +
          (isApp() ? '' : '<div class="set"><span>Op je beginscherm</span><button class="btn ghost sm" data-s="inst" style="width:auto">Hoe?</button></div>') +
          '<button class="btn sm" data-s="close" style="width:100%">Klaar</button>';
        D.sheet(draw(), (v, b, close, el) => {
          if (v === 'sound' || v === 'vibe') { D.settings[v] = !D.settings[v]; D.saveAll(); D.sfx.tap(); if (v === 'vibe') D.vibe(40); el.firstChild.innerHTML = draw(); }
          if (v === 'sips') { close(); D.openSips(); }
          if (v === 'inst') { close(); setTimeout(D.installSteps, 220); }
        });
      }
    }
  };

  /* gedeelde eindscherm-opbouw; extra = { a: eigen knoppen, after: na het tekenen } */
  D.endScreen = function (title, body, again, extra) {
    extra = extra || {};
    D.show({
      game: true,
      html() {
        return D.bar(title) + '<main>' + body + '<div class="sec"><span>Uitslag van de avond</span></div>' + D.awardsHtml() +
          (D.totalSips() ? '<button class="btn gold sm" data-a="share">Deel de uitslag</button>' : '') + '</main>' +
          '<div class="foot"><button class="btn ghost" data-a="home">Ander spel</button><button class="btn" data-a="again">Nog een keer</button></div>';
      },
      after: extra.after,
      a: Object.assign({ again, share() { D.shareResults(); } }, extra.a)
    });
  };

  /* modus-mix: welke lijsten tellen mee en hoe zwaar */
  D.modeLists = function (src) {
    const m = D.settings.mode;
    if (m === 'braaf') return [[src.braaf, 1]];
    if (m === 'ondeugend') return [[src.braaf, 1], [src.ondeugend, 1.4]];
    return [[src.braaf, .7], [src.ondeugend, 1], [src.x, 1.6]];
  };
  /* ---------- variatie: niet steeds hetzelfde ----------
     1. Teksten die je al hebt gehad (ook in eerdere spellen of avonden) komen pas terug als de hele lijst op is.
     2. Thema's zoals ex, telefoon of kleding komen niet vlak na elkaar. */
  const THEMES = [
    ['ex', /\bex(en)?\b|\bex-/i], ['app', /\bapp(je|jes|t|en)?\b|geappt|whatsapp|groepsapp|spraakbericht/i],
    ['tel', /telefoon|galerij|insta|snapchat|tiktok|zoekgeschiedenis|story|selfie|foto/i],
    ['kleding', /kledingstuk|shirt|broek|ondergoed|binnenstebuiten/i], ['shot', /shotje/i], ['sport', /push-ups|squats|plank/i],
    ['dans', /lapdance|dans|catwalk/i], ['zing', /zing|karaoke|liedje/i], ['roast', /roast/i], ['kus', /zoen|kus/i],
    ['date', /\bdate|tinder|versier|openingszin|flirt/i], ['geheim', /geheim|biecht|bodycount/i], ['imit', /imitatie|imiteer|doe .* na\b/i]
  ];
  const txtOf = t => Array.isArray(t) ? t.join(' ') : String(t);
  const hash = t => { const s = txtOf(t); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  let used;
  try { used = new Set(JSON.parse(localStorage.getItem('dmm.used') || '[]')); } catch (e) { used = new Set(); }
  const saveUsed = () => { try { localStorage.setItem('dmm.used', JSON.stringify([...used].slice(-3000))); } catch (e) { } };
  const recent = [];
  const themesOf = t => THEMES.filter(([, r]) => r.test(txtOf(t))).map(([k]) => k);
  D.markUsed = function (t) {
    used.delete(hash(t)); used.add(hash(t)); saveUsed();
    recent.push(themesOf(t)); if (recent.length > 6) recent.shift();
  };
  /* geschud, nog niet gehad eerst; is alles al geweest, dan begint de lijst opnieuw */
  D.freshOrder = function (list) {
    const sh = D.shuffle(list);
    const fresh = sh.filter(t => !used.has(hash(t)));
    if (!fresh.length) { list.forEach(t => used.delete(hash(t))); saveUsed(); return sh; }
    return fresh.concat(sh.filter(t => used.has(hash(t))));
  };
  /* kies op plek i, maar wissel met een latere tekst als het thema net al was */
  function pickAt(arr, i) {
    const block = new Set([].concat(...recent));
    if (block.size) {
      for (let j = i; j < Math.min(arr.length, i + 15); j++) {
        if (!themesOf(arr[j]).some(k => block.has(k))) { const t = arr[i]; arr[i] = arr[j]; arr[j] = t; break; }
      }
    }
    D.markUsed(arr[i]);
    return arr[i];
  }
  D.take = function (list, n) {
    const o = D.freshOrder(list), out = [];
    for (let i = 0; i < Math.min(n, o.length); i++) out.push(pickAt(o, i));
    return out;
  };
  /* trek uit gewogen lijsten zonder herhaling */
  D.bag = function (src) {
    const lists = D.modeLists(src).map(([l, w]) => ({ l: D.freshOrder(l), w, i: 0, src: l }));
    return function next() {
      const live = lists.filter(x => x.l.length);
      let tot = live.reduce((a, x) => a + x.w, 0), r = Math.random() * tot;
      let L = live[0];
      for (const x of live) { if (r < x.w) { L = x; break; } r -= x.w; }
      if (L.i >= L.l.length) { L.l = D.freshOrder(L.src); L.i = 0; }
      const text = pickAt(L.l, L.i++);
      return { text, level: L === lists[2] ? 'x' : L === lists[1] ? 'ondeugend' : 'braaf' };
    };
  };

  document.addEventListener('DOMContentLoaded', () => D.boot ? D.boot() : D.show(D.homeScreen));
})(window.DMM);
