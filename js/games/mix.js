/* MATEN MIX: viltjes met opdrachten, regels, stemmen, ik-heb-nog-nooit en minigames */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const ROUND = 40;
  const KIND = { o: 'Opdracht', i: 'Iedereen', d: 'Duel', r: 'Nieuwe regel', t: 'Tegen de klok', g: 'Minigame', s: 'Wie van jullie...', n: 'Ik heb nog nooit' };
  const CLS = { r: 't-regel', g: 't-game', s: 't-stem', n: 't-nooit' };
  const GAMES = {
    duel: { k: 2, q: 'Sneltik-duel! {A} tegen {B}. Leg de telefoon tussen jullie in.', btn: 'Start duel' },
    reactie: { k: 2, q: 'Reactie-duel! {A} tegen {B}. Wie het snelst tikt als het scherm geel wordt.', btn: 'Start duel' },
    vinger: { k: 0, q: 'Vingerkiezer! Iedereen één vinger op het scherm. De app kiest een pechvogel.', btn: 'Start' }
  };

  function needs(t) { return (t.match(/\{[ABC]\}/g) || []).reduce((m, x) => Math.max(m, ' ABC'.indexOf(x[1])), 0); }
  function fill(t, names) { return esc(t).replace(/\{([ABC])\}/g, (_, l) => '<u>' + esc(names['ABC'.indexOf(l)]) + '</u>'); }

  let S;
  function newRound() {
    S = { i: 0, rules: [], card: null, mixBag: D.bag(T.mix), nooitBag: D.bag(T.nooit), meestBag: D.bag(T.meest), lastGame: -9, recent: [] };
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
      if (kind === 'r' && S.rules.length >= 2) continue;
      const k = gm ? GAMES[gm].k : needs(text);
      if (k > D.players.length) continue;
      const names = D.who(Math.max(k, 0));
      if (kind === 'g') S.lastGame = S.i;
      S.recent.push(text); if (S.recent.length > 60) S.recent.shift();
      return { kind, text, end, level, sec, gm, names };
    }
    return { kind: 'i', text: 'Proost! Iedereen 1 slok.', level: 'braaf', names: [] };
  }

  function draw() {
    // regels laten aflopen
    const gone = [];
    S.rules = S.rules.filter(r => { r.left--; if (r.left <= 0) { gone.push(r); return false; } return true; });
    S.card = makeCard();
    if (S.card.kind === 'r') S.rules.push({ text: S.card.text, end: S.card.end, names: S.card.names, left: 4 + D.rnd(4) });
    S.i++;
    D.redraw();
    D.sfx.flip();
    gone.forEach((r, i) => setTimeout(() => D.toast('Regel voorbij: ' + r.end.replace(/\{([ABC])\}/g, (_, l) => r.names['ABC'.indexOf(l)] || '')), 300 + i * 2300));
  }

  function cardHtml(c) {
    const kind = c.level === 'x' ? '18+ · ' + KIND[c.kind] : KIND[c.kind];
    let foot = '';
    if (c.kind === 's') foot = 'Tel af en wijs tegelijk. Meeste vingers drinkt 2.';
    if (c.kind === 'n') foot = 'Wel gedaan? Drink 1.';
    if (c.kind === 'r') foot = 'Geldt voor een paar beurten.';
    const q = fill(c.text, c.names);
    return '<div class="coaster in ' + (CLS[c.kind] || '') + (c.level === 'x' && !CLS[c.kind] ? ' t-heet' : '') + '" data-a="next" role="button" tabindex="0" aria-label="Volgende viltje">' +
      '<span class="k">' + kind + '</span><div class="q' + (c.text.length > 120 ? ' xl' : c.text.length > 78 ? ' long' : '') + '">' + q + '</div>' +
      (foot ? '<div class="n">' + foot + '</div>' : '') + '</div>';
  }

  const screen = {
    help: '<h2>Maten Mix</h2><div class="howto">' + T.how.mix + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const c = S.card;
      let act = '';
      if (c.kind === 't') act = '<button class="btn gold" data-a="timer">Start timer (' + c.sec + ' sec)</button>';
      if (c.kind === 'g') act = '<button class="btn gold" data-a="mini">' + GAMES[c.gm].btn + '</button>';
      return D.bar('Maten Mix', { help: true }) +
        '<main><div class="prog" aria-label="Voortgang"><i style="width:' + (S.i / ROUND * 100) + '%"></i></div>' +
        cardHtml(c) +
        (S.rules.filter(r => r.text !== c.text).length ? '<div class="rules">' + S.rules.filter(r => r.text !== c.text).map(r => '<div><b>Regel</b><span>' + fill(r.text.replace(/^Nieuwe regel: /, ''), r.names) + '</span></div>').join('') + '</div>' : '') +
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
