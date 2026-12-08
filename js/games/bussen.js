/* BUSSEN: 4 raadrondes, piramide, en de verliezer moet de bus in */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, card = D.card;
  const RQ = ['', 'Rood of zwart?', 'Hoger of lager dan je kaart?', 'Binnen of buiten je twee kaarten?', 'Heb je deze soort al?'];
  const RB = ['', [['rood', 'Rood'], ['zwart', 'Zwart']], [['hoger', 'Hoger'], ['lager', 'Lager']], [['binnen', 'Binnen'], ['buiten', 'Buiten']], [['heb', 'Heb ik al'], ['niet', 'Heb ik niet']]];
  let S;

  function newGame() {
    const n = D.players.length;
    S = { phase: 'r', round: 1, p: 0, deck: D.deck(Math.ceil((4 * n + 15) / 52)), hands: {}, rev: null, pyr: [], flipped: 0, log: null, rider: null, bus: null };
    D.players.forEach(p => S.hands[p] = []);
  }
  const me = () => D.players[S.p];

  function guess(v) {
    const h = S.hands[me()], c = S.deck.pop();
    let ok, why = '';
    if (S.round === 1) ok = (v === 'rood') === D.isRed(c);
    if (S.round === 2) { ok = c.r !== h[0].r && ((v === 'hoger') === (c.r > h[0].r)); if (c.r === h[0].r) why = 'Paal! Gelijk is fout. '; }
    if (S.round === 3) {
      const lo = Math.min(h[0].r, h[1].r), hi = Math.max(h[0].r, h[1].r);
      if (c.r === lo || c.r === hi) { ok = false; why = 'Paal! Gelijk is fout. '; }
      else ok = (v === 'binnen') === (c.r > lo && c.r < hi);
    }
    if (S.round === 4) ok = (v === 'heb') === h.some(x => x.s === c.s);
    h.push(c);
    const n = S.round;
    if (ok) { D.sfx.good(); S.rev = { ok, msg: 'Goed! ' + esc(me()) + ' deelt <b>' + D.slok(n) + '</b> uit.' }; }
    else { D.sfx.bad(); D.vibe(120); D.drink(me(), n); S.rev = { ok, msg: why + 'Fout. ' + esc(me()) + ' drinkt <b>' + D.slok(n) + '</b>.' }; }
    D.redraw();
  }

  function nextTurn() {
    S.rev = null; S.p++;
    if (S.p >= D.players.length) { S.p = 0; S.round++; }
    if (S.round > 4) {
      S.phase = 'pyr';
      S.pyr = S.deck.splice(-15);
      D.toast('Op naar de piramide!');
    }
    D.sfx.tap(); D.redraw();
  }

  /* piramide: index 0-4 onderste rij (1 slok) ... index 14 top (5 slokken) */
  const ROWS = [[0, 5], [5, 9], [9, 12], [12, 14], [14, 15]];
  const rowOf = i => ROWS.findIndex(([a, b]) => i >= a && i < b);

  function flip() {
    const i = S.flipped, c = S.pyr[i], sips = rowOf(i) + 1;
    S.flipped++;
    const hits = [];
    D.players.forEach(p => {
      const h = S.hands[p], keep = [];
      let k = 0;
      h.forEach(x => { if (x.r === c.r) k++; else keep.push(x); });
      if (k) { S.hands[p] = keep; hits.push([p, k]); }
    });
    S.log = { c, sips, hits };
    D.sfx.flip(); if (hits.length) D.vibe(40);
    D.redraw();
  }

  function pickRider() {
    const sum = h => h.reduce((a, c) => a + c.r, 0);
    const ps = D.shuffle(D.players).sort((a, b) => (S.hands[b].length - S.hands[a].length) || (sum(S.hands[b]) - sum(S.hands[a])));
    S.rider = ps[0];
    S.phase = 'pick';
    D.sfx.bad(); D.vibe([200, 100, 200]);
    D.redraw();
  }

  function busStart() {
    S.phase = 'bus';
    const d = D.deck(1);
    S.bus = { deck: d, base: d.pop(), row: [], tries: 1, drank: 0, last: null };
    D.redraw();
  }
  function busGuess(v) {
    const B = S.bus;
    if (!B.deck.length) B.deck = D.deck(1);
    const prev = B.row.length ? B.row[B.row.length - 1] : B.base, c = B.deck.pop();
    const ok = c.r !== prev.r && ((v === 'hoger') === (c.r > prev.r));
    if (ok) {
      B.row.push(c); D.sfx.good(); B.last = { ok: true, msg: 'Goed! Nog ' + (7 - B.row.length) + ' te gaan.' };
      if (B.row.length === 7) return busDone();
    } else {
      const n = Math.max(1, B.row.length);
      D.drink(S.rider, n); B.drank += n; D.sfx.bad(); D.vibe(200);
      B.last = { ok: false, c, msg: (c.r === prev.r ? 'Paal! ' : '') + 'Fout met een ' + D.cardName(c) + '. ' + esc(S.rider) + ' drinkt <b>' + D.slok(n) + '</b> en begint opnieuw.' };
      B.base = c; B.row = []; B.tries++;
    }
    D.redraw();
  }
  function busDone() {
    D.sfx.win(); D.confetti();
    const B = S.bus;
    D.endScreen('Bussen', '<div class="msg good"><b>' + esc(S.rider) + ' is uitgestapt!</b><br>Na ' + D.plural(B.tries, 'poging', 'pogingen') + ' en ' + D.slok(B.drank) + ' in de bus.</div>' +
      '<div class="bus">' + B.row.map(c => card(c)).join('') + '</div>', () => { newGame(); D.startGame(screen); });
  }

  function handsList(hl) {
    return '<div class="who">' + D.players.map(p => '<div class="' + (p === hl ? 'me' : '') + '"><b>' + esc(p) + '</b><div class="hand">' +
      (S.hands[p].length ? S.hands[p].map(c => card(c)).join('') : '<span style="color:var(--gold);font-weight:700">leeg</span>') + '</div></div>').join('') + '</div>';
  }

  const screen = {
    help: '<h2>Bussen</h2><div class="howto">' + T.how.bussen + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      if (S.phase === 'r') {
        const h = S.hands[me()], nm = me(), nxt = S.p + 1 < D.players.length ? D.players[S.p + 1] : (S.round < 4 ? D.players[0] : null);
        const shown = S.rev ? h : h.concat([{ back: 1 }]);
        return D.bar('Bussen · ronde ' + S.round, { help: true }) + '<main>' +
          '<div class="prog"><i style="width:' + (((S.round - 1) * D.players.length + S.p) / (4 * D.players.length) * 100) + '%"></i></div>' +
          '<div class="turn">' + RQ[S.round] + '<b>' + esc(nm) + '</b></div>' +
          '<div class="hand big">' + shown.map((c, i) => card(c, i === shown.length - 1 && S.rev ? 'flip' : '')).join('') + '</div>' +
          (S.rev ? '<div class="msg ' + (S.rev.ok ? 'good' : 'bad') + ' pop">' + S.rev.msg + '</div>' : '<div class="msg">Fout = drinken, goed = uitdelen. Deze ronde: <b>' + D.slok(S.round) + '</b>.</div>') +
          '</main><div class="foot">' + (S.rev ? '<button class="btn" data-a="nextTurn">' + (nxt ? 'Volgende: ' + esc(nxt) : 'Naar de piramide') + '</button>' :
            RB[S.round].map(([v, l], i) => '<button class="btn ' + (i ? (S.round === 1 ? 'blk' : 'alt') : '') + '" data-a="guess" data-v="' + v + '">' + l + '</button>').join('')) + '</div>';
      }
      if (S.phase === 'pyr') {
        let rows = '';
        for (let r = 4; r >= 0; r--) {
          const [a, b] = ROWS[r];
          let cs = '';
          for (let i = a; i < b; i++) cs += i < S.flipped ? card(S.pyr[i], i === S.flipped - 1 ? 'flip' : 'dim') : card({ back: 1 });
          rows += '<div class="pr"><em>' + (r + 1) + '×</em>' + cs + '<span class="sp"></span></div>';
        }
        const L = S.log;
        let msg = '<div class="msg">Draai de kaarten één voor één om. Heb je dezelfde waarde? Dan mag je uitdelen.</div>';
        if (L) msg = '<div class="msg ' + (L.hits.length ? 'good' : '') + ' pop">' + (L.hits.length ? L.hits.map(([p, k]) =>
          esc(p) + ' deelt <b>' + D.slok(L.sips * k) + '</b> uit').join('<br>') : 'Niemand heeft een ' + (D.RANKNAME[L.c.r] || L.c.r) + '.') + '</div>';
        return D.bar('Bussen · piramide', { help: true }) + '<main><div class="pyr">' + rows + '</div>' + msg +
          '<div class="sec"><span>Handen</span></div>' + handsList() + '</main>' +
          '<div class="foot"><button class="btn" data-a="' + (S.flipped < 15 ? 'flip' : 'rider') + '">' + (S.flipped < 15 ? 'Draai kaart ' + (S.flipped + 1) + ' van 15' : 'Wie moet de bus in?') + '</button></div>';
      }
      if (S.phase === 'pick') {
        return D.bar('Bussen', { help: true }) + '<main>' + D.art('bus').replace('viewBox', 'style="width:160px;height:160px;margin:0 auto;display:block" viewBox') +
          '<div class="turn">Meeste kaarten over<b>' + esc(S.rider) + ' moet de bus in!</b></div>' +
          '<div class="msg">Raad 7 keer achter elkaar goed of de volgende kaart hoger of lager is. Fout? Je drinkt zoveel slokken als je goed had (minstens 1) en je begint opnieuw.</div>' +
          handsList(S.rider) + '</main><div class="foot"><button class="btn" data-a="bus">Instappen</button></div>';
      }
      const B = S.bus, prev = B.row.length ? B.row[B.row.length - 1] : B.base;
      const slots = [];
      for (let i = 0; i < 7; i++) slots.push(i < B.row.length ? card(B.row[i], i === B.row.length - 1 ? 'flip' : '') : card(null, i === B.row.length ? 'cur' : ''));
      return D.bar('In de bus', { help: true }) + '<main>' +
        '<div class="turn">' + esc(S.rider) + ' · poging ' + B.tries + '<b>' + (7 - B.row.length) + ' te gaan</b></div>' +
        '<div class="drawn">' + card(prev, 'pop') + '<p>Is de volgende hoger of lager dan ' + (D.RANKNAME[prev.r] ? 'een ' + D.RANKNAME[prev.r] : 'een ' + prev.r) + '?</p></div>' +
        '<div class="bus">' + slots.join('') + '</div>' +
        (B.last ? '<div class="msg ' + (B.last.ok ? 'good' : 'bad') + ' pop">' + B.last.msg + '</div>' : '<div class="msg">Aas is hoog. Gelijk is fout.</div>') +
        '</main><div class="foot"><button class="btn" data-a="busGuess" data-v="hoger">Hoger</button><button class="btn alt" data-a="busGuess" data-v="lager">Lager</button></div>';
    },
    a: {
      guess(v) { if (!S.rev) guess(v); },
      nextTurn,
      flip() { if (S.flipped < 15) flip(); },
      rider: pickRider,
      bus: busStart,
      busGuess
    }
  };

  D.games.push({
    id: 'bussen', name: 'Bussen', art: 'bus', min: 2, tag: '3 fases',
    desc: 'Raadrondes, de piramide, en de verliezer moet de bus in. Zonder kaarten schudden.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
