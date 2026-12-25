/* BEKERROULETTE: til om de beurt een beker op. Onder één zit de bom, onder de rest van alles */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  let S;
  const CUP = '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="66" rx="24" ry="4" fill="#0e2a1e"/><path d="M8 64L14 8h32l6 56z" fill="#c8102e"/><path d="M14 8h32l1 9H13z" fill="#e23a52"/><path d="M10 52h40l1 6H9z" fill="#f8f1de" opacity=".9"/><path d="M19 14l-4 44" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/></svg>';
  const sh = '<ellipse cx="30" cy="60" rx="22" ry="6" fill="#0e2a1e"/>';
  const IC = {
    pech: sh + '<circle cx="30" cy="44" r="16" fill="#1a1a1a"/><path d="M38 30c3-6 8-8 11-5" stroke="#e8b04b" stroke-width="3" fill="none"/><circle cx="25" cy="40" r="4" fill="#5a5a5a"/>',
    geluk: sh + '<path d="M30 20l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#e8b04b" stroke="#a8762a" stroke-width="2"/>',
    leeg: sh + '<ellipse cx="30" cy="56" rx="16" ry="4" fill="none" stroke="#f3ead3" stroke-width="2" stroke-dasharray="3 3" opacity=".5"/>',
    shot: sh + '<path d="M20 30h20l-3 28H23z" fill="#f3ead3" opacity=".9"/><path d="M21.5 40h17l-2 18h-13z" fill="#e8b04b"/>',
    wissel: sh + '<path d="M14 36h28l-6-6M46 48H18l6 6" stroke="#f3ead3" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    kroon: sh + '<path d="M14 54l-2-22 9 8 9-14 9 14 9-8-2 22z" fill="#e8b04b"/><circle cx="30" cy="46" r="3" fill="#c8102e"/>',
    opdracht: sh + '<rect x="17" y="24" width="26" height="34" rx="3" fill="#ffd400" stroke="#1a1a1a" stroke-width="2"/><text x="30" y="49" text-anchor="middle" font-family="Archivo Black,Arial Black,sans-serif" font-size="20" fill="#1a1a1a">!</text>',
    iedereen: sh + '<circle cx="20" cy="40" r="6" fill="#f3ead3"/><circle cx="40" cy="40" r="6" fill="#f3ead3"/><circle cx="30" cy="34" r="7" fill="#e8b04b"/><path d="M10 58c1-8 6-11 10-11s9 3 10 11M30 58c1-8 6-11 10-11s9 3 10 11" fill="#f3ead3"/>',
    straf: sh + '<path d="M20 26h20l-2 32H22z" fill="#c8102e"/><path d="M20 26h20" stroke="#f3ead3" stroke-width="3"/><path d="M25 36l10 10M35 36l-10 10" stroke="#f3ead3" stroke-width="3" stroke-linecap="round"/>',
    water: sh + '<path d="M30 22c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24z" fill="#7fc3e8"/>',
    dubbel: sh + '<text x="30" y="52" text-anchor="middle" font-family="Archivo Black,Arial Black,sans-serif" font-size="22" fill="#ff4fa3">x2</text>',
    maat: sh + '<path d="M16 34h12l-1 22h-10zM32 34h12l-1 22H33z" fill="#f3ead3"/><path d="M28 38h4" stroke="#e8b04b" stroke-width="3"/>'
  };
  const under = k => '<svg viewBox="0 0 60 70" aria-hidden="true">' + (IC[k] || IC.leeg) + '</svg>';

  /* n bekers vullen: elke ronde andere dingen, en niet steeds hetzelfde over rondes heen */
  function pool(n) {
    const m = D.settings.mode, B = T.beker;
    let p;
    if (m === 'braaf') p = D.take(B.braaf, n);
    else if (m === 'ondeugend') { const k = Math.round(n * .4); p = D.take(B.braaf, n - k).concat(D.take(B.ondeugend, k)); }
    else { const k = Math.round(n * .3), j = Math.round(n * .3); p = D.take(B.braaf, n - k - j).concat(D.take(B.ondeugend, k), D.take(B.x, j)); }
    return D.shuffle(p);
  }

  function newRound(keepTurn) {
    const n = Math.min(12, Math.max(6, D.players.length + 3));
    const p = pool(n - 1);
    const cups = [];
    for (let i = 0; i < n - 1; i++) cups.push(p[i % p.length]);
    cups.splice(D.rnd(n), 0, ['pech', 'BOEM', '{A} pakt de bom en drinkt {n}. Ronde voorbij.', 'A', 4]);
    S = Object.assign(S || {}, { cups, open: cups.map(() => false), over: false, res: null, round: (S ? S.round : 0) + 1, dbl: false, blijft: S && S.blijft ? S.blijft.filter(b => b.duur === 'spel') : [] });
    if (!keepTurn || S.p == null) S.p = D.rnd(D.players.length);
  }

  function lift(i) {
    if (S.over || S.open[i]) return;
    S.open[i] = true;
    const who = D.players[S.p], c = S.cups[i];
    const other = D.who(1, [who])[0] || who;
    let n = c[4];
    if (c[0] === 'pech' && S.dbl) n *= 2;
    const txt = esc(c[2].replace(/\{A\}/g, who).replace(/\{B\}/g, other).replace(/\{n\}/g, n));
    if (c[3] === 'A') D.drink(who, n);
    if (c[3] === 'others') D.players.forEach(p => p !== who && D.drink(p, n));
    if (c[0] === 'dubbel') S.dbl = true;
    if (c[0] === 'pech') { S.over = true; D.sfx.boom(); D.vibe([300, 80, 300]); }
    else if (c[0] === 'geluk' || c[0] === 'kroon') D.sfx.win();
    else if (c[0] === 'leeg') D.sfx.good();
    else { D.sfx.flip(); D.vibe(40); }
    const b = D.blijft('beker', c[2], [who, other]);
    if (b) S.blijft.push(Object.assign(b, { nog: b.duur === 'spel' ? 'hele spel' : 'deze ronde' }));
    S.res = { cls: c[0] === 'pech' ? 'bad' : c[0] === 'geluk' || c[0] === 'kroon' || c[0] === 'leeg' ? 'good' : '', title: c[1], txt };
    D.redraw();
  }

  const screen = {
    help: D.uitleg('beker', 'Bekerroulette'),
    html() {
      const who = D.players[S.p];
      const left = S.open.filter(x => !x).length;
      return D.bar('Bekerroulette', { help: true }) + '<main>' +
        '<div class="turn">' + (S.over ? 'Ronde ' + S.round + ' voorbij' : 'Til een beker op') + '<b>' + esc(who) + '</b></div>' +
        '<div class="cups' + (S.fresh ? ' mix' : '') + '">' + S.cups.map((c, i) => '<button class="cup' + (S.open[i] ? ' up ' + c[0] : '') + '" data-a="lift" data-v="' + i + '" aria-label="Beker ' + (i + 1) + '"' + (S.open[i] ? ' disabled' : '') + '>' +
          '<span class="under">' + under(c[0]) + '</span><span class="top">' + CUP + '</span></button>').join('') + '</div>' +
        '<div class="msg ' + (S.res ? S.res.cls + ' pop' : '') + '">' + (S.res ? '<b>' + esc(S.res.title) + '!</b> ' + S.res.txt : 'Nog ' + left + ' bekers. Onder één zit de bom (4 slokken). Onder de rest van alles.' + (S.dbl ? ' <b>De bom telt nu dubbel!</b>' : '')) + '</div>' + D.lijst(S.blijft) +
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
    desc: 'Til om de beurt een beker op. Shotjes, opdrachten, jackpots, wissels. En ergens zit de bom.',
    start() { S = null; newRound(); S.fresh = true; D.startGame(screen); }
  });
})(window.DMM);
