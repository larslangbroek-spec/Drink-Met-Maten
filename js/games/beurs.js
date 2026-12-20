/* SLOKKENBEURS: elke maat is een aandeel. Koop, verkoop en hoop op dividend in plaats van een krach. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, B = T.beurs;
  const RONDES = 8, START = 10, KOERS = 4, MIN = 1, MAX = 20;
  let S;

  const clamp = v => Math.max(MIN, Math.min(MAX, v));
  const munt = n => n + '<!----> munt' + (n === 1 ? '' : 'en');
  const held = (p, s) => (S.h[p][s] || 0);
  const worth = p => S.cash[p] + D.players.reduce((a, s) => a + held(p, s) * S.price[s], 0);
  const holders = s => D.players.filter(p => held(p, s) > 0);

  function setPrice(s, v) { S.delta[s] = clamp(v) - S.price[s]; S.price[s] = clamp(v); }
  function log() { D.players.forEach(s => { S.hist[s].push(S.price[s]); if (S.hist[s].length > 12) S.hist[s].shift(); }); }

  /* nieuws na elke beurt */
  function news() {
    D.players.forEach(s => S.delta[s] = 0);
    const r = Math.random() * 100;
    const owned = D.players.filter(s => holders(s).length);
    const target = owned.length && Math.random() < .65 ? D.pick(owned) : D.pick(D.players);
    const fill = t => esc(t).replace('{S}', '<b>' + esc(target) + '</b>');
    const lines = [];
    let kind, text;
    if (r < 34) { kind = 'up'; text = fill(D.pick(B.up)); setPrice(target, S.price[target] + 1 + D.rnd(3)); }
    else if (r < 68) { kind = 'down'; text = fill(D.pick(B.down)); setPrice(target, S.price[target] - 1 - D.rnd(3)); }
    else if (r < 79) {
      kind = 'div'; text = fill(D.pick(B.div)); setPrice(target, S.price[target] + 1);
      holders(target).forEach(p => lines.push(esc(p) + ' deelt ' + held(p, target) + ' uit'));
      if (!lines.length) lines.push('Niemand had ' + esc(target) + '. Zonde.');
    } else if (r < 88) {
      kind = 'krach'; text = fill(D.pick(B.krach)); setPrice(target, MIN);
      holders(target).forEach(p => { const n = held(p, target); D.drink(p, n); lines.push(esc(p) + ' drinkt ' + n); });
      if (!lines.length) lines.push('Niemand had ' + esc(target) + '. Gelukkig.');
    } else if (r < 94) { kind = 'all'; text = esc(D.pick(B.allUp)); D.players.forEach(s => setPrice(s, S.price[s] + 1)); }
    else { kind = 'all'; text = esc(D.pick(B.allDown)); D.players.forEach(s => setPrice(s, S.price[s] - 1)); }
    log();
    if (kind === 'krach') { D.sfx.boom(); D.vibe([200, 80, 200]); }
    else if (kind === 'div') { D.sfx.win(); D.vibe([60, 40, 60]); }
    else D.sfx.flip();
    const moved = D.players.filter(s => S.delta[s]);
    S.news = { kind, text, lines, moved };
  }

  function spark(s) {
    const h = S.hist[s];
    if (h.length < 2) return '';
    const w = 54, ht = 20, n = h.length - 1;
    const pts = h.map((v, i) => (i / n * w).toFixed(1) + ',' + (ht - (v - MIN) / (MAX - MIN) * ht).toFixed(1)).join(' ');
    const up = h[h.length - 1] >= h[0];
    return '<svg class="spark" viewBox="-1 -1 ' + (w + 2) + ' ' + (ht + 2) + '" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + (up ? '#e8b04b' : '#ff6b4a') + '" stroke-width="2" stroke-linejoin="round"/></svg>';
  }
  const arrow = s => S.delta[s] > 0 ? '<i class="up">▲' + S.delta[s] + '</i>' : S.delta[s] < 0 ? '<i class="dn">▼' + (-S.delta[s]) + '</i>' : '';

  function nextTurn() {
    S.ti++;
    if (S.ti >= D.players.length) { S.ti = 0; S.round++; }
    if (S.round > RONDES) return finish();
    S.phase = 'beurt'; D.redraw();
  }

  function finish() {
    const ps = D.players.slice().sort((a, b) => worth(b) - worth(a));
    const hi = worth(ps[0]), lo = worth(ps[ps.length - 1]);
    const rich = ps.filter(p => worth(p) === hi), poor = hi > lo ? ps.filter(p => worth(p) === lo) : [];
    poor.forEach(p => D.drink(p, 5));
    D.sfx.win(); D.confetti();
    const body = '<div class="msg good"><b>Beurskoning: ' + rich.map(esc).join(' en ') + '</b><br>' + (rich.length > 1 ? 'Delen' : 'Deelt') + ' 5 uit.</div>' +
      (poor.length ? '<div class="msg bad"><b>Blut: ' + poor.map(esc).join(' en ') + '</b><br>' + (poor.length > 1 ? 'Drinken' : 'Drinkt') + ' 5.</div>' : '') +
      '<div class="list">' + ps.map(p => '<div class="' + (rich.includes(p) ? 'cur' : poor.includes(p) ? 'low' : '') + '"><b>' + esc(p) + '</b><span>' + munt(worth(p)) + '</span></div>').join('') + '</div>';
    D.endScreen('Slokkenbeurs', body, () => start());
  }

  const screen = {
    help: '<h2>Slokkenbeurs</h2><div class="howto">' + T.how.beurs + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const bar = D.bar('Slokkenbeurs', { help: true });
      const p = D.players[S.ti];
      if (S.phase === 'nieuws') {
        const n = S.news, nx = S.ti + 1 >= D.players.length ? (S.round >= RONDES ? null : D.players[0]) : D.players[S.ti + 1];
        return bar + '<main><div class="note" style="margin:-4px 0 0">' + S.did + '</div><div class="coaster in ' + (n.kind === 'krach' ? 't-heet' : n.kind === 'div' ? 't-stem' : 't-regel') + '"><span class="k">Beursnieuws</span>' +
          '<div class="q long">' + n.text + '</div>' +
          (n.moved.length ? '<div class="n">' + n.moved.slice(0, 4).map(s => esc(s) + ' ' + arrow(s)).join(' · ') + (n.moved.length > 4 ? ' · ...' : '') + '</div>' : '') + '</div>' +
          (n.lines.length ? '<div class="rules">' + n.lines.map(l => '<div>' + l + '</div>').join('') + '</div>' : '') + '</main>' +
          '<div class="foot"><button class="btn" data-a="verder">' + (nx ? 'Beurt van ' + esc(nx) : 'Beurs sluit: uitslag') + '</button></div>';
      }
      const rows = D.players.map(s => {
        const k = held(p, s), canBuy = S.cash[p] >= S.price[s];
        return '<div class="stock"><div class="sn"><b>' + esc(s) + '</b><small>' + (k ? 'jij hebt ' + k : '&nbsp;') + '</small></div>' + spark(s) +
          '<div class="sp"><b>' + S.price[s] + '<!----></b>' + arrow(s) + '</div>' +
          '<button class="sb buy" data-a="koop" data-v="' + esc(s) + '"' + (canBuy ? '' : ' disabled') + '>Koop</button>' +
          '<button class="sb sell" data-a="verkoop" data-v="' + esc(s) + '"' + (k ? '' : ' disabled') + '>Verkoop</button></div>';
      }).join('');
      return bar + '<main><div class="turn">Ronde ' + S.round + ' van ' + RONDES + '<b>Beurt van ' + esc(p) + '</b></div>' +
        '<div class="wallet"><span>Munten<b>' + S.cash[p] + '<!----></b></span><span>Totale waarde<b>' + worth(p) + '<!----></b></span></div>' +
        '<div class="stocks">' + rows + '</div></main>' +
        '<div class="foot"><button class="btn ghost" data-a="pas">Passen</button></div>';
    },
    a: {
      koop(s) {
        const p = D.players[S.ti];
        if (S.cash[p] < S.price[s]) return;
        S.cash[p] -= S.price[s]; S.h[p][s] = held(p, s) + 1;
        S.did = esc(p) + ' kocht ' + esc(s) + ' voor ' + munt(S.price[s]);
        screen.a.pas(true);
      },
      verkoop(s) {
        const p = D.players[S.ti];
        if (!held(p, s)) return;
        S.cash[p] += S.price[s]; S.h[p][s]--;
        S.did = esc(p) + ' verkocht ' + esc(s) + ' voor ' + munt(S.price[s]);
        screen.a.pas(true);
      },
      pas(done) { if (done !== true) { D.sfx.tap(); S.did = esc(D.players[S.ti]) + ' past'; } news(); S.phase = 'nieuws'; D.redraw(); },
      verder() { nextTurn(); }
    }
  };

  function start() {
    S = { round: 1, ti: 0, cash: {}, h: {}, price: {}, delta: {}, hist: {}, phase: 'beurt' };
    D.players.forEach(p => { S.cash[p] = START; S.h[p] = {}; S.price[p] = KOERS; S.delta[p] = 0; S.hist[p] = [KOERS]; });
    D.startGame(screen);
  }

  D.games.push({
    id: 'beurs', name: 'Slokkenbeurs', art: 'beurs', min: 3, tag: 'nieuw · handelen',
    desc: 'Elke maat is een aandeel. Koop, verkoop en hoop op dividend in plaats van een krach.',
    start
  });
})(window.DMM);
