/* MEXEN: dobbelen met twee stenen; laagste worp drinkt, Mex verdubbelt */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  let S;

  const value = (a, b) => { const hi = Math.max(a, b), lo = Math.min(a, b); if (hi === 2 && lo === 1) return 10000; if (a === b) return a * 100; return hi * 10 + lo; };
  const label = v => v === 10000 ? 'Mex!' : String(v);

  function die(n, roll) {
    let h = '';
    for (let i = 0; i < 9; i++) h += '<i' + (PIPS[n] && PIPS[n].includes(i) ? ' style="visibility:visible"' : '') + '></i>';
    return '<div class="die' + (n === 1 ? ' red' : '') + (roll ? ' roll' : '') + '" aria-label="' + n + '">' + h + '</div>';
  }

  function newGame() { S = { starter: 0, round: 0 }; newRound(); }
  function newRound() {
    const n = D.players.length;
    S.round++;
    S.order = D.players.map((_, i) => D.players[(S.starter + i) % n]);
    S.k = 0; S.max = 3; S.mex = 0; S.scores = {}; S.d = null; S.used = 0; S.rolled = false; S.note = ''; S.phase = 'play';
  }
  const cur = () => S.order[S.k];

  function roll() {
    if (S.used >= S.max) return;
    const a = 1 + D.rnd(6), b = 1 + D.rnd(6);
    S.d = [a, b]; S.rolled = true;
    D.sfx.dice(); D.vibe(30);
    const hi = Math.max(a, b), lo = Math.min(a, b);
    if (hi === 3 && lo === 1) {
      S.note = '31! ' + esc(cur()) + ' deelt <b>1 slok</b> uit en gooit gratis opnieuw.';
      D.redraw(); return;
    }
    S.used++;
    const v = value(a, b);
    S.note = v === 10000 ? '<b>Mex!</b> De straf voor de verliezer verdubbelt.' : (a === b ? 'Dubbel! Dat is ' + v + '.' : '');
    if (v === 10000) { S.mex++; D.sfx.win(); D.vibe([80, 40, 80]); }
    S.scores[cur()] = v;
    D.redraw();
  }

  function stand() {
    if (!S.used) return;
    if (S.k === 0) S.max = S.used;
    S.k++; S.d = null; S.used = 0; S.rolled = false; S.note = '';
    if (S.k >= S.order.length) return result();
    D.sfx.tap(); D.redraw();
  }

  function result() {
    S.phase = 'result';
    const vals = S.order.map(p => S.scores[p]);
    const min = Math.min(...vals);
    S.losers = S.order.filter(p => S.scores[p] === min);
    S.sips = Math.pow(2, S.mex);
    S.losers.forEach(p => D.drink(p, S.sips));
    S.starter = D.players.indexOf(S.losers[0]);
    D.sfx.bad(); D.vibe([200, 80, 200]);
    D.redraw();
  }

  const screen = {
    help: '<h2>Mexen</h2><div class="howto">' + T.how.mexen + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      if (S.phase === 'result') {
        const sorted = S.order.slice().sort((a, b) => S.scores[b] - S.scores[a]);
        return D.bar('Mexen · ronde ' + S.round, { help: true }) + '<main><div class="turn">Laagste worp<b>' + S.losers.map(esc).join(' en ') + ' drinkt ' + S.sips + '</b></div>' +
          (S.mex ? '<div class="msg bad">' + D.plural(S.mex, 'keer', 'keer') + ' Mex gegooid, dus de straf is ' + S.sips + '×.</div>' : '') +
          '<div class="list">' + sorted.map(p => '<div class="' + (S.losers.includes(p) ? 'low' : '') + '"><b>' + esc(p) + '</b><span>' + label(S.scores[p]) + '</span></div>').join('') + '</div>' +
          '</main><div class="foot"><button class="btn ghost" data-a="home">Stoppen</button><button class="btn" data-a="again">Volgende ronde</button></div>';
      }
      const p = cur(), left = S.max - S.used, v = S.scores[p];
      const lowSoFar = S.k > 0 ? Math.min(...S.order.slice(0, S.k).map(x => S.scores[x])) : null;
      return D.bar('Mexen · ronde ' + S.round, { help: true }) + '<main>' +
        '<div class="turn">' + (S.k === 0 ? 'Begint en bepaalt het aantal worpen' : 'Maximaal ' + D.plural(S.max, 'worp', 'worpen')) + '<b>' + esc(p) + '</b></div>' +
        '<div class="dice">' + (S.d ? die(S.d[0], true) + die(S.d[1], true) : die(0) + die(0)) + '</div>' +
        '<div class="score">' + (S.used && v != null ? label(v) : '&nbsp;') + '<small>' + (S.used ? 'Worp ' + S.used + ' van ' + S.max : 'Nog niet gegooid') + (lowSoFar != null ? ' · laagste tot nu: ' + label(lowSoFar) : '') + '</small></div>' +
        (S.note ? '<div class="msg pop">' + S.note + '</div>' : '') +
        '<div class="list">' + S.order.map((x, i) => '<div class="' + (i === S.k ? 'cur' : '') + '"><b>' + esc(x) + '</b><span>' + (S.scores[x] != null && i < S.k ? label(S.scores[x]) : i === S.k ? '...' : '') + '</span></div>').join('') + '</div>' +
        '</main><div class="foot">' +
        (S.used ? '<button class="btn alt" data-a="stand">' + (left ? 'Laten staan' : (S.k + 1 < S.order.length ? 'Volgende: ' + esc(S.order[S.k + 1]) : 'Uitslag')) + '</button>' : '') +
        (left ? '<button class="btn" data-a="roll">' + (S.used ? 'Nog eens' : 'Gooi') + '</button>' : '') + '</div>';
    },
    a: { roll, stand, again() { newRound(); D.sfx.tap(); D.redraw(); } }
  };

  D.games.push({
    id: 'mexen', name: 'Mexen', art: 'mexen', min: 2, tag: 'dobbelen',
    desc: 'Het bekende dobbelspel, zonder beker en zonder kwijtgeraakte stenen. Laagste worp drinkt.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
