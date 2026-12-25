/* MATEN MIX: viltjes met opdrachten, regels, stemmen, ik-heb-nog-nooit en minigames */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const ROUND = 40;
  const DUUR = 6; // zoveel viltjes blijft een regel gelden
  const KIND = { o: 'Opdracht', i: 'Iedereen', d: 'Duel', r: 'Blijft gelden', t: 'Tegen de klok', g: 'Minigame', s: 'Wie van jullie', n: 'Ik heb nog nooit' };
  const KOP = { o: 'Aan zet', i: 'Geldt dit voor jou?', d: 'Tegen elkaar', t: 'Aan zet', g: 'Op het scherm', s: 'Tel af en wijs tegelijk iemand aan', n: 'Heb jij dit wel gedaan?' };
  const CLS = { r: 't-regel', g: 't-game', s: 't-stem', n: 't-nooit' };
  const GAMES = {
    duel: { k: 2, q: 'Sneltik-duel! {A} tegen {B}. Leg de telefoon tussen jullie in.', btn: 'Start duel' },
    reactie: { k: 2, q: 'Reactie-duel! {A} tegen {B}. Wie het snelst tikt als het scherm geel wordt.', btn: 'Start duel' },
    vinger: { k: 0, q: 'Vingerkiezer! Iedereen één vinger op het scherm. De app kiest een pechvogel. De pechvogel drinkt 2.', btn: 'Start' }
  };

  function needs(t) { return (t.match(/\{[ABC]\}/g) || []).reduce((m, x) => Math.max(m, ' ABC'.indexOf(x[1])), 0); }
  function fill(t, names) { return esc(t).replace(/\{([ABC])\}/g, (_, l) => '<u>' + esc(names['ABC'.indexOf(l)]) + '</u>'); }

  /* tekst in tweeën: wat moet je doen, en wat kost of oplevert het */
  const DRINK = /slok|\bdrink|\bdeelt?\b|\bkost \d|\ballebei \d/i;
  function splits(t) {
    const m = t.match(/^((?:[^.!?]|\.\d)*?),? (of drink \d|of \d+ slokken|(?:drinkt|deelt) \d)/);
    if (m && !/\bjij$/.test(m[1])) return [m[1], t.slice(m[0].length - m[2].length)];
    const z = t.split(/(?<=[.!?])\s+/);
    let i = z.findIndex((s, k) => k && DRINK.test(s));
    if (i < 1 || /^Maar /.test(z[i])) return [t, ''];
    if (i > 1 && z[i - 1].endsWith('?')) i--; // "Lukt het niet?" hoort bij de straf
    return [z.slice(0, i).join(' '), z.slice(i).join(' ')];
  }
  const hoofd = t => t.replace(/^(\{[ABC]\}|.)/, x => x.length > 1 ? x : x.toUpperCase());
  /* wie is er aan zet; die naam staat boven het viltje en hoeft er niet nog eens op */
  function wie(c) {
    const m = c.text.match(/^\{A\} (en|tegen) \{B\}(?:: |, )?/);
    if (m) return [c.names[0] + ' ' + m[1] + ' ' + c.names[1], /[:,] $/.test(m[0]) ? c.text.slice(m[0].length) : c.text];
    if (c.kind === 'g' && c.names.length > 1) return [c.names[0] + ' tegen ' + c.names[1], c.text];
    if (/^\{A\}/.test(c.text)) return [c.names[0], c.text.replace(/^\{A\}, /, '')];
    return ['Iedereen', c.text.replace(/^Nieuwe regel: /, '')];
  }

  let S;
  function newRound() {
    S = { i: 0, rules: [], klaar: [], card: null, mixBag: D.bag(T.mix), nooitBag: D.bag(T.nooit), meestBag: D.bag(T.meest), lastGame: -9, recent: [] };
    draw();
  }

  function makeCard() {
    for (let tries = 0; tries < 30; tries++) {
      const r = Math.random();
      let kind, text, end, level, sec = 0, gm = null;
      if (r < .16) { const x = S.nooitBag(); kind = 'n'; text = 'Ik heb nog nooit ' + x.text + '.'; level = x.level; }
      else if (r < .32) { const x = S.meestBag(); kind = 's'; text = 'Wie van jullie zou ' + x.text + '?'; level = x.level; }
      else {
        const x = S.mixBag(); level = x.level;
        const p = x.text.split('|'); kind = p[0]; text = p[1]; end = p[2];
        if (kind[0] === 't') { sec = +kind.slice(1) || 30; kind = 't'; }
        if (kind === 'g') { gm = text; text = GAMES[gm].q; }
      }
      if (S.recent.includes(text)) continue;
      if (kind === 'g' && (S.i - S.lastGame < 5 || S.i < 2)) continue;
      const k = gm ? GAMES[gm].k : needs(text);
      if (k > D.players.length) continue;
      const names = D.who(Math.max(k, 0));
      const regel = kind === 'r' || kind === 'o' ? D.blijft('mix', text, names) : null;
      if (kind === 'r' || regel) {
        // hooguit twee regels tegelijk, en nooit twee over hetzelfde
        if (!regel || S.rules.length >= 2 || S.rules.some(r => r.titel === regel.titel)) continue;
        kind = 'r';
        text = text.replace(/(tot je volgende beurt|de rest van (?:de|deze) (?:ronde|avond))/i, x => (x[0] === 'T' ? 'De' : 'de') + ' komende ' + DUUR + ' viltjes');
      }
      if (kind === 'g') S.lastGame = S.i;
      S.recent.push(text); if (S.recent.length > 60) S.recent.shift();
      return { kind, text, end, level, sec, gm, names, regel };
    }
    return { kind: 'i', text: 'Proost! Iedereen 1 slok.', level: 'braaf', names: [] };
  }

  function draw() {
    // regels laten aflopen; wat net voorbij is staat nog één viltje in het lijstje
    S.klaar = [];
    S.rules = S.rules.filter(r => { r.left--; if (r.left <= 0) { S.klaar.push(r.eind); return false; } return true; });
    const c = S.card = makeCard();
    if (c.regel) S.rules.push(Object.assign(c.regel, { left: DUUR + 1, eind: c.end ? c.end.replace(/\{([ABC])\}/g, (_, l) => c.names['ABC'.indexOf(l)] || '') : c.regel.titel + ' (' + c.regel.wie + ')' }));
    S.i++;
    D.redraw();
    D.sfx.flip();
  }

  /* regels van eerdere viltjes; de nieuwe staat al groot op het viltje zelf */
  const oud = () => S.rules.filter(r => r !== S.card.regel);

  function cardHtml(c) {
    const kind = (c.level === 'x' ? '18+ · ' : '') + KIND[c.kind];
    const [naam, tekst] = wie(c);
    let [doe, straf] = splits(tekst);
    if (c.kind === 's') straf = 'Meeste vingers drinkt 2.';
    if (c.kind === 'n') straf = 'Wel gedaan? Drink 1.';
    const kop = c.kind === 'r' ? 'Geldt de komende ' + DUUR + ' viltjes voor' : c.kind === 'i' && !/^Iedereen (die|met) /.test(c.text) ? 'Allemaal tegelijk' : KOP[c.kind];
    return '<div class="turn mixwie"><span>' + kop + '</span><b>' + esc(naam) + '</b></div>' +
      '<div class="coaster mixc in ' + (oud().length || S.klaar.length ? 'klein ' : '') + (CLS[c.kind] || '') + (c.level === 'x' && !CLS[c.kind] ? ' t-heet' : '') + '" data-a="next" role="button" tabindex="0" aria-label="Volgende viltje">' +
      '<span class="k">' + kind + '</span><div class="q' + (doe.length > 110 ? ' xl' : doe.length > 70 ? ' long' : '') + '">' + fill(hoofd(doe), c.names) + '</div></div>' +
      (straf ? '<div class="straf">' + fill(hoofd(straf), c.names) + '</div>' : '');
  }

  const screen = {
    help: D.uitleg('mix', 'Maten Mix'),
    html() {
      const c = S.card;
      let act = '';
      if (c.kind === 't') act = '<button class="btn gold" data-a="timer">Start timer (' + c.sec + ' sec)</button>';
      if (c.kind === 'g') act = '<button class="btn gold" data-a="mini">' + GAMES[c.gm].btn + '</button>';
      return D.bar('Maten Mix', { help: true }) +
        '<main><div class="prog" aria-label="Voortgang"><i style="width:' + (S.i / ROUND * 100) + '%"></i></div>' +
        cardHtml(c) +
        D.lijst(oud().map(r => Object.assign({ nog: 'nog ' + r.left }, r)), S.klaar) +
        '</main><div class="foot">' + (act || '') + '<button class="btn' + (act ? ' alt' : '') + '" data-a="next">' + (S.i >= ROUND ? 'Uitslag' : 'Volgende') + '</button></div>';
    },
    a: {
      next() {
        if (S.i >= ROUND) return end();
        draw();
      },
      timer() { D.mini.timer(S.card.sec, 'Tegen de klok'); },
      mini() {
        const c = S.card;
        if (c.gm === 'vinger') D.mini.vinger(2);
        else D.mini[c.gm](c.names[0], c.names[1]);
      }
    }
  };

  function end() {
    D.sfx.win(); D.confetti();
    D.endScreen('Maten Mix', '<div class="msg good"><b>40 viltjes verder.</b><br>Nog een ronde? De app onthoudt welke viltjes al geweest zijn.</div>',
      () => { const keep = S.recent; newRound(); S.recent = keep; D.startGame(screen); });
  }

  D.games.push({
    id: 'mix', name: 'Maten Mix', art: 'mix', min: 2, tag: '2+ maten',
    desc: 'Opdrachten, regels, stemmen en minigames. Met jullie namen erin.',
    start() { newRound(); D.startGame(screen); }
  });
})(window.DMM);
