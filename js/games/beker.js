/* BEKERROULETTE: til om de beurt een beker op. Onder één zit pech, onder één geluk */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  let S;
  const CUP = '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="66" rx="24" ry="4" fill="#0e2a1e"/><path d="M8 64L14 8h32l6 56z" fill="#c8102e"/><path d="M14 8h32l1 9H13z" fill="#e23a52"/><path d="M10 52h40l1 6H9z" fill="#f8f1de" opacity=".9"/><path d="M19 14l-4 44" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/></svg>';
  const UNDER = {
    pech: '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="60" rx="22" ry="6" fill="#0e2a1e"/><circle cx="30" cy="44" r="16" fill="#1a1a1a"/><path d="M38 30c3-6 8-8 11-5" stroke="#e8b04b" stroke-width="3" fill="none"/><circle cx="25" cy="40" r="4" fill="#5a5a5a"/></svg>',
    geluk: '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="60" rx="22" ry="6" fill="#0e2a1e"/><path d="M30 20l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#e8b04b" stroke="#a8762a" stroke-width="2"/></svg>',
    leeg: '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="60" rx="22" ry="6" fill="#0e2a1e"/><ellipse cx="30" cy="56" rx="16" ry="4" fill="none" stroke="#f3ead3" stroke-width="2" stroke-dasharray="3 3" opacity=".5"/></svg>'
  };

  function newRound(keepTurn) {
    const n = Math.min(12, Math.max(5, D.players.length + 2));
    const cups = Array(n).fill('leeg');
    const order = D.shuffle([...Array(n).keys()]);
    cups[order[0]] = 'pech';
    if (n >= 6) cups[order[1]] = 'geluk';
    S = Object.assign(S || {}, { cups, open: cups.map(() => false), over: false, res: null, round: (S ? S.round : 0) + 1 });
    if (!keepTurn || S.p == null) S.p = D.rnd(D.players.length);
  }

  function lift(i) {
    if (S.over || S.open[i] || S.res && !S.res.done) return;
    S.open[i] = true;
    const who = D.players[S.p], c = S.cups[i];
    if (c === 'pech') { D.drink(who, 4); S.over = true; S.res = { cls: 'bad', txt: 'Pech! ' + esc(who) + ' drinkt <b>4</b>. Ronde voorbij.' }; D.sfx.boom(); D.vibe([300, 80, 300]); }
    else if (c === 'geluk') { S.res = { cls: 'good', txt: 'Geluk! ' + esc(who) + ' deelt <b>3</b> uit.' }; D.sfx.win(); }
    else { S.res = { cls: '', txt: 'Leeg. ' + esc(who) + ' is veilig.' }; D.sfx.good(); }
    D.redraw();
  }

  const screen = {
    help: '<h2>Bekerroulette</h2><div class="howto">' + T.how.beker + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const who = D.players[S.p];
      const left = S.open.filter(x => !x).length;
      return D.bar('Bekerroulette', { help: true }) + '<main>' +
        '<div class="turn">' + (S.over ? 'Ronde ' + S.round + ' voorbij' : 'Til een beker op') + '<b>' + esc(who) + '</b></div>' +
        '<div class="cups' + (S.fresh ? ' mix' : '') + '">' + S.cups.map((c, i) => '<button class="cup' + (S.open[i] ? ' up ' + c : '') + '" data-a="lift" data-v="' + i + '" aria-label="Beker ' + (i + 1) + '"' + (S.open[i] ? ' disabled' : '') + '>' +
          '<span class="under">' + UNDER[c] + '</span><span class="top">' + CUP + '</span></button>').join('') + '</div>' +
        '<div class="msg ' + (S.res ? S.res.cls + ' pop' : '') + '">' + (S.res ? S.res.txt : 'Nog ' + left + ' bekers. Eén is pech (4 slokken), één is geluk.') + '</div>' +
        '</main><div class="foot">' + (S.over ? '<button class="btn" data-a="again">Nieuwe ronde</button>' :
          S.res ? '<button class="btn" data-a="next">Volgende: ' + esc(D.players[(S.p + 1) % D.players.length]) + '</button>' : '') + '</div>';
    },
    after() { S.fresh = false; },
    a: {
      lift(v) { if (!S.res) lift(+v); },
      next() { S.p = (S.p + 1) % D.players.length; S.res = null; D.sfx.tap(); D.redraw(); },
      again() { S.p = (S.p + 1) % D.players.length; newRound(true); S.fresh = true; D.sfx.dice(); D.redraw(); }
    }
  };

  D.games.push({
    id: 'beker', name: 'Bekerroulette', art: 'beker', min: 2, tag: 'gokken',
    desc: 'Til om de beurt een beker op. Onder één zit pech, onder één geluk.',
    start() { S = null; newRound(); S.fresh = true; D.startGame(screen); }
  });
})(window.DMM);
