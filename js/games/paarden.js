/* PAARDENRACE: wed slokken op een aas, de kaarten bepalen de race */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, card = D.card, SU = D.SUITS;
  const LEN = 7;
  let S, auto = null;

  const shout = {
    lead: ['{s} neemt de leiding!', '{s} gaat er als een speer vandoor!', 'Kijk {s} gaan!', '{s} ruikt de finish!'],
    step: ['{s} zet een stap.', '{s} komt in beweging.', '{s} draaft verder.', 'Hup {s}!'],
    back: ['Au! {s} moet een vakje terug.', 'Zijkaart! {s} struikelt terug.', 'Pech voor {s}: één terug.']
  };
  const nm = s => s + ' ' + D.SUITNAME[s];

  function newGame() {
    const prev = D.store.get('bets', {});
    S = { phase: 'bet', bets: {}, deck: [], side: [], open: [], pos: { '♥': 0, '♦': 0, '♣': 0, '♠': 0 }, last: null, say: '', winner: null };
    D.players.forEach((p, i) => S.bets[p] = prev[p] && SU.includes(prev[p].s) ? { s: prev[p].s, n: prev[p].n } : { s: SU[i % 4], n: 2 });
  }
  function stopAuto() { clearInterval(auto); auto = null; }

  function startRace() {
    D.store.set('bets', S.bets);
    const d = D.deck(1).filter(c => c.r !== 14);
    S.side = d.splice(0, LEN); S.open = S.side.map(() => false); S.deck = d;
    S.phase = 'race';
    D.players.forEach(p => D.drink(p, S.bets[p].n));
    D.sfx.go(); D.vibe(80);
    S.say = 'Iedereen drinkt zijn inzet. En ze zijn weg!';
    D.redraw();
  }

  function step() {
    if (S.phase !== 'race') return;
    if (!S.deck.length) { S.deck = D.deck(1).filter(c => c.r !== 14); }
    const c = S.deck.pop();
    S.last = c;
    const before = Math.max(...SU.map(s => S.pos[s]));
    S.pos[c.s]++;
    let say = (S.pos[c.s] > before ? D.pick(shout.lead) : D.pick(shout.step)).replace('{s}', nm(c.s));
    D.sfx.gallop();
    if (S.pos[c.s] > LEN) { S.winner = c.s; S.phase = 'done'; stopAuto(); S.say = nm(c.s) + ' komt over de streep!'; paint(); setTimeout(finish, 1300); return; }
    // zijkaarten
    for (let k = 1; k <= LEN; k++) {
      if (S.open[k - 1]) continue;
      if (SU.every(s => S.pos[s] >= k)) {
        S.open[k - 1] = 'new';
        const sc = S.side[k - 1];
        if (S.pos[sc.s] > 0) S.pos[sc.s]--;
        say = D.pick(shout.back).replace('{s}', nm(sc.s));
        setTimeout(() => { D.sfx.bad(); D.vibe(60); }, 250);
      } else break;
    }
    S.say = say;
    paint();
  }

  function finish() {
    const w = S.winner;
    const win = D.players.filter(p => S.bets[p].s === w);
    D.sfx.win(); D.confetti(); D.vibe([100, 50, 100, 50, 300]);
    const body = '<div class="drawn">' + card({ r: 14, s: w }, 'pop') + '<p>' + esc(nm(w)) + ' wint de race!</p></div>' +
      (win.length ? '<div class="list">' + win.map(p => '<div><b>' + esc(p) + '</b><span>deelt ' + (S.bets[p].n * 2) + ' uit</span></div>').join('') + '</div>'
        : '<div class="msg">Niemand had op ' + nm(w) + ' gewed. Iedereen drinkt nog 1 uit frustratie.</div>');
    if (!win.length) D.players.forEach(p => D.drink(p, 1));
    D.endScreen('Paardenrace', body, () => { newGame(); D.startGame(screen); });
  }

  function drawnHtml() { return (S.last ? card(S.last, 'flip') : card({ back: 1 })) + '<p>' + esc(S.say) + '</p>'; }
  const leftOf = p => 'calc((100% - 24px) / 9 * ' + p + ' + ' + (3 * p) + 'px)';
  /* alleen de paarden verschuiven, zodat ze soepel lopen */
  function paint() {
    const dr = document.getElementById('drawn');
    if (!dr) return D.redraw();
    SU.forEach(s => { const h = document.querySelector('.horse[data-h="' + s + '"]'); if (h) h.style.left = leftOf(Math.min(S.pos[s], LEN + 1)); });
    document.getElementById('side').innerHTML = '<div class="sp"></div>' + S.side.map((c, i) => S.open[i] ? card(c, S.open[i] === 'new' ? 'flip' : '') : card({ back: 1 })).join('') + '<div class="sp"></div>';
    S.open = S.open.map(o => o ? true : false);
    dr.innerHTML = drawnHtml();
  }

  function trackHtml() {
    const lanes = SU.map(s => {
      const backers = D.players.filter(p => S.bets[p].s === s).length;
      let cells = '';
      for (let i = 0; i <= LEN + 1; i++) cells += '<div class="cell' + (i === LEN + 1 ? ' fin' : '') + '"></div>';
      const p = Math.min(S.pos[s], LEN + 1);
      return '<div class="lane">' + cells + '<div class="horse" data-h="' + s + '" style="left:' + leftOf(p) + '">' + card({ r: 14, s }) + '</div>' +
        (backers ? '<span class="bet">' + backers + '×</span>' : '') + '</div>';
    }).join('');
    const side = '<div class="side" id="side"><div class="sp"></div>' + S.side.map((c, i) => S.open[i] ? card(c) : card({ back: 1 })).join('') + '<div class="sp"></div></div>';
    return '<div class="track">' + lanes + side + '</div>';
  }

  const screen = {
    help: '<h2>Paardenrace</h2><div class="howto">' + T.how.paarden + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    leave: stopAuto,
    html() {
      if (S.phase === 'bet') {
        return D.bar('Paardenrace', { help: true }) + '<main><div class="turn">Zet in op een paard<b>Wie wint er?</b></div>' +
          '<div class="bets">' + D.players.map((p, i) => {
            const b = S.bets[p];
            return '<div><div class="top"><b>' + esc(p) + '</b><div class="step"><button data-a="n" data-v="' + i + '|-1" aria-label="Minder">−</button><span>' + D.slok(b.n) + '</span><button data-a="n" data-v="' + i + '|1" aria-label="Meer">+</button></div></div>' +
              '<div class="suits">' + SU.map(s => '<button class="' + (s === '♥' || s === '♦' ? 'r' : '') + '" data-a="suit" data-v="' + i + '|' + s + '" aria-pressed="' + (b.s === s) + '" aria-label="' + D.SUITNAME[s] + '">' + s + '</button>').join('') + '</div></div>';
          }).join('') + '</div></main><div class="foot"><button class="btn" data-a="go">Drink je inzet en start</button></div>';
      }
      return D.bar('Paardenrace', { help: true }) + '<main>' + trackHtml() +
        '<div class="drawn" id="drawn">' + drawnHtml() + '</div>' +
        '<div class="list">' + SU.map(s => {
          const who = D.players.filter(p => S.bets[p].s === s);
          return who.length ? '<div><span style="color:' + (s === '♥' || s === '♦' ? 'var(--red)' : 'var(--ivory2)') + '">' + s + '</span><b style="font-weight:400">' + who.map(esc).join(', ') + '</b></div>' : '';
        }).join('') + '</div></main>' +
        '<div class="foot"><button class="btn ghost" data-a="auto">' + (auto ? 'Pauze' : 'Automatisch') + '</button><button class="btn" data-a="step">Draai kaart</button></div>';
    },
    a: {
      n(v) { const [i, d] = v.split('|'); const b = S.bets[D.players[+i]]; b.n = Math.min(20, Math.max(1, b.n + +d)); D.sfx.tap(); D.redraw(); },
      suit(v) { const [i, s] = v.split('|'); S.bets[D.players[+i]].s = s; D.sfx.tap(); D.redraw(); },
      go: startRace,
      step() { if (!auto) step(); },
      auto() {
        if (auto) stopAuto(); else { step(); auto = setInterval(step, 1200); }
        if (S.phase === 'race') D.redraw();
      }
    }
  };

  D.games.push({
    id: 'paarden', name: 'Paardenrace', art: 'paard', min: 1, tag: 'inzetten',
    desc: 'Wed slokken op een aas en kijk de race. Winnaars delen dubbel uit.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
