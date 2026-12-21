/* Startscherm: spelers, modus, instellingen, spelkeuze */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;

  function modeSeg() {
    return '<div class="seg" role="group" aria-label="Modus">' + ['braaf', 'ondeugend', 'x'].map(m =>
      '<button data-a="mode" data-v="' + m + '" class="' + (m === 'x' ? 'x' : '') + '" aria-pressed="' + (D.settings.mode === m) + '">' +
      T.modes[m].name + '<small>' + T.modes[m].sub + '</small></button>').join('') + '</div>';
  }

  /* spellen per categorie; een spel dat hier niet staat komt onder 'Overig' */
  const CATS = [
    { name: 'Kaarten en opdrachten', sub: 'Trek een kaart en doe wat er staat', ids: ['mix', 'chaos', 'stem', 'bom'] },
    { name: 'Bluffen en tactiek', sub: 'Liegen, verraden en slim spelen', ids: ['verrader', 'missies', 'deel', 'val'] },
    { name: 'Gokken en inzetten', sub: 'Zet slokken in en hoop op geluk', ids: ['paarden', 'schat', 'beurs'] },
    { name: 'Snel: wie drinkt?', sub: 'Eén tik en het lot beslist', ids: ['vingers', 'rad', 'beker'] }
  ];
  function tile(g) {
    const few = D.players.length > 0 && D.players.length < g.min;
    return '<button class="tile' + (few ? ' few' : '') + '" data-a="play" data-v="' + g.id + '">' + D.art(g.art) +
      '<b>' + g.name + '</b><i>' + (few ? 'vanaf ' + g.min + (g.min === 1 ? ' maat' : ' maten') : g.tag) + '</i></button>';
  }
  function cats() {
    const seen = new Set(), groups = CATS.map(c => ({ ...c, games: c.ids.map(id => D.games.find(g => g.id === id)).filter(Boolean) }));
    groups.forEach(c => c.games.forEach(g => seen.add(g.id)));
    const rest = D.games.filter(g => !seen.has(g.id));
    if (rest.length) groups.push({ name: 'Overig', sub: '', games: rest });
    return groups.filter(c => c.games.length).map(c =>
      '<section class="cat"><h3>' + c.name + '</h3>' + (c.sub ? '<p>' + c.sub + '</p>' : '') +
      '<div class="tiles">' + c.games.map(tile).join('') + '</div></section>').join('');
  }

  D.homeScreen = {
    html() {
      return '<main>' +
        '<div class="hero"><div><h1 class="logo">Drink<em>met maten</em></h1>' +
          '<button class="sharebtn" data-a="sharesite">' + D.icon('share') + 'Stuur naar je maten</button></div>' + D.art('viltje') + '</div>' +
        '<div class="sec"><span>Maten (' + D.players.length + ')</span>' +
        (D.players.length ? '<span class="secb">' + (D.players.length > 1 ? '<button data-a="shuffle">Husselen</button>' : '') + '<button data-a="clear">Wissen</button></span>' : '') + '</div>' +
        '<div class="chips">' + D.players.map((p, i) => '<span class="chip">' + esc(p) +
          '<button data-a="del" data-v="' + i + '" aria-label="' + esc(p) + ' weghalen">×</button></span>').join('') + '</div>' +
        '<form class="addrow" id="addf" autocomplete="off"><input id="pname" maxlength="18" placeholder="' + (D.players.length ? 'Nog een maat' : 'Naam van een maat') +
        '" enterkeyhint="done" aria-label="Naam van een speler"><button class="btn sm" type="submit">Erbij</button></form>' +
        '<div class="sec"><span>Modus</span><button data-a="extreme" class="xsw" aria-pressed="' + !!D.settings.extreme + '">Extreme x' + D.XF + ' <i class="tog" aria-hidden="true"></i></button></div>' + modeSeg() +
        '<button class="btn quick" data-a="quick">Gewoon beginnen<small>Start meteen met Maten Mix</small></button>' +
        '<div class="sec"><span>Of kies een spel</span><span class="secb">' +
        '<button data-a="random">Verras ons</button>' + (D.totalSips() ? '<button data-a="results">Uitslag</button>' : '') + '<button data-a="settings">Instellingen</button></span></div>' +
        cats() +
        '<p class="note">Drink met verstand. Alleen voor 18+. Water tussendoor telt ook als slok.</p>' +
        '</main>';
    },
    after() {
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
    },
    a: {
      del(v) { D.players.splice(+v, 1); D.saveAll(); D.sfx.tap(); D.redraw(); },
      async clear() {
        if (!await D.confirm('Iedereen wissen?', 'Alle namen en de slokkenteller gaan weg. Handig voor een nieuwe groep.', 'Wissen', 'Laat staan')) return;
        D.players = []; D.sips = {}; D.saveAll(); D.redraw();
      },
      results() { D.sfx.tap(); D.openResults(); },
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
        try { if (navigator.share) { await navigator.share({ title: 'Drink Met Maten', text, url }); return; } }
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
          const ok = await D.confirm('Extreme modus?', 'Alle slokken in elk spel worden verdubbeld. Ken je grens: water mag altijd.', 'Kom maar op', 'Toch niet');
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
        g.start();
      },
      settings() {
        const draw = () => '<h2>Instellingen</h2>' +
          '<div class="set"><span>Geluid</span><button class="tog" data-s="sound" aria-pressed="' + D.settings.sound + '" aria-label="Geluid"></button></div>' +
          '<div class="set"><span>Trillen</span><button class="tog" data-s="vibe" aria-pressed="' + D.settings.vibe + '" aria-label="Trillen"></button></div>' +
          '<div class="set"><span>Slokkenteller</span><button class="btn ghost sm" data-s="sips" style="width:auto">Bekijk</button></div>' +
          '<p style="margin-top:14px">Tip: zet deze site op je beginscherm. Dan opent hij als app, ook zonder internet.</p>' +
          '<button class="btn sm" data-s="close" style="width:100%">Klaar</button>';
        D.sheet(draw(), (v, b, close, el) => {
          if (v === 'sound' || v === 'vibe') { D.settings[v] = !D.settings[v]; D.saveAll(); D.sfx.tap(); if (v === 'vibe') D.vibe(40); el.firstChild.innerHTML = draw(); }
          if (v === 'sips') { close(); D.openSips(); }
        });
      }
    }
  };

  /* gedeelde eindscherm-opbouw */
  D.endScreen = function (title, body, again) {
    D.show({
      game: true,
      html() {
        return D.bar(title) + '<main>' + body + '<div class="sec"><span>Uitslag van de avond</span></div>' + D.awardsHtml() +
          (D.totalSips() ? '<button class="btn gold sm" data-a="share">Deel de uitslag</button>' : '') + '</main>' +
          '<div class="foot"><button class="btn ghost" data-a="home">Ander spel</button><button class="btn" data-a="again">Nog een keer</button></div>';
      },
      a: { again, share() { D.shareResults(); } }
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
