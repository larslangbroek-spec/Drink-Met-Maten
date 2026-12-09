/* CHAOSKAARTEN: om de beurt een kaart. Rare regels blijven liggen, werken samen (combo's)
   en de tafel verandert steeds: kaarten schuiven door, worden gestolen of dubbel zo zwaar. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, C = window.DMM_CHAOS;
  const byId = {};
  C.cards.forEach(c => byId[c.id] = c);
  const KIND = { keep: 'Blijft liggen', now: 'Meteen', chaos: 'Chaos' };
  let S;

  function allowed(c) {
    const m = D.settings.mode;
    if (c.lvl === 'x') return m === 'x';
    if (c.lvl === 'f') return m !== 'braaf';
    return true;
  }
  function refill() {
    // blijvers vaker dan chaos, zodat er genoeg op tafel ligt
    const d = [];
    C.cards.filter(allowed).forEach(c => { const k = c.kind === 'keep' ? 2 : 1; for (let i = 0; i < k; i++) d.push(c.id); });
    S.deck = D.shuffle(d);
  }
  function newGame() {
    S = { deck: [], p: D.rnd(D.players.length), dir: 1, hands: {}, mult: 1, cur: null, turn: 0, fired: {}, uid: 0, hops: 0 };
    D.players.forEach(p => S.hands[p] = []);
    refill();
  }

  /* [n] wordt een getal met inflatie */
  const num = s => s.replace(/\[(\d+)\]/g, (_, n) => '<b>' + (+n * S.mult) + '</b>');
  const fill = (s, owner, partner) => num(esc(s).replace(/\{A\}/g, '<u>' + esc(owner) + '</u>').replace(/\{B\}/g, '<u>' + esc(partner || '') + '</u>'));
  const holderOf = id => D.players.find(p => S.hands[p].some(c => c.id === id));
  const allCards = () => D.players.flatMap(p => S.hands[p].map(c => [p, c]));

  function tickDown() {
    const gone = [];
    D.players.forEach(p => {
      S.hands[p] = S.hands[p].filter(c => {
        c.left--;
        if (c.left <= 0) { gone.push([p, c]); return false; }
        return true;
      });
    });
    gone.forEach(([p, c], i) => {
      setTimeout(() => D.toast(byId[c.id].name + ' van ' + p + ' is verlopen'), 400 + i * 2000);
      if (byId[c.id].virus && S.hops < 3) {
        const L = D.players[(D.players.indexOf(p) + 1) % D.players.length];
        S.hops++;
        S.hands[L].push({ id: c.id, partner: c.partner, left: 3, uid: ++S.uid });
        setTimeout(() => D.toast('Het virus springt over op ' + L + '!'), 1400 + i * 2000);
      }
    });
  }

  function draw() {
    S.turn++;
    if (S.turn > 1) S.p = (S.p + S.dir + D.players.length) % D.players.length;
    tickDown();
    if (!S.deck.length) refill();
    const id = S.deck.pop(), def = byId[id], me = D.players[S.p];
    const partner = D.who(1, [me])[0] || me;
    S.cur = { id, owner: me, partner, note: '' };
    if (def.kind === 'keep') {
      S.hands[me].push({ id, partner, left: def.dur, uid: ++S.uid });
    } else if (def.kind === 'now') {
      applyNow(def, me);
    } else {
      S.cur.note = applyChaos(def, me, partner);
    }
    D.sfx.flip(); D.vibe(30);
    D.redraw();
    checkCombos();
  }

  function applyNow(def, me) {
    const n = (def.n || 0) * S.mult;
    if (def.who === 'A') D.drink(me, n);
    if (def.who === 'all') D.players.forEach(p => D.drink(p, n));
    if (def.fx === 'perCard') D.players.forEach(p => D.drink(p, S.hands[p].length * S.mult));
    if (def.fx === 'noCard') D.players.forEach(p => { if (!S.hands[p].length) D.drink(p, 2 * S.mult); });
  }

  function applyChaos(def, me, partner) {
    const ps = D.players;
    switch (def.fx) {
      case 'rotate': {
        const hs = ps.map(p => S.hands[p]);
        ps.forEach((p, i) => S.hands[p] = hs[(i - 1 + ps.length) % ps.length]);
        return 'Iedereen kijkt naar zijn nieuwe kaarten.';
      }
      case 'swap': { const t = S.hands[me]; S.hands[me] = S.hands[partner]; S.hands[partner] = t; return ''; }
      case 'steal': {
        const pool = allCards().filter(([p]) => p !== me);
        if (!pool.length) return 'Er viel niks te stelen. {A} drinkt [1] van frustratie.';
        const [p, c] = D.pick(pool);
        S.hands[p] = S.hands[p].filter(x => x !== c); S.hands[me].push(c);
        return '{A} pakt ' + byId[c.id].name + ' af van ' + p + '.';
      }
      case 'clear': ps.forEach(p => { S.hands[p] = []; D.drink(p, S.mult); }); S.fired = {}; return '';
      case 'infl': S.mult = Math.min(8, S.mult * 2); return 'Alles telt nu ' + S.mult + 'x.';
      case 'defl': S.mult = 1; return '';
      case 'reverse': S.dir = -S.dir; return 'Na {A} is ' + ps[(S.p + S.dir + ps.length) % ps.length] + ' aan de beurt.';
      case 'extend': allCards().forEach(([, c]) => c.left += 3); return '';
      case 'copy': {
        const pool = allCards();
        if (!pool.length) return 'Niks om te kopiëren. Jammer.';
        const [, c] = D.pick(pool);
        S.hands[me].push({ id: c.id, partner: c.partner, left: byId[c.id].dur || 4, uid: ++S.uid });
        return '{A} krijgt een kopie van ' + byId[c.id].name + '.';
      }
      case 'banish': {
        let old = null;
        allCards().forEach(([p, c]) => { if (!old || c.uid < old[1].uid) old = [p, c]; });
        if (!old) return 'De tafel is al leeg.';
        S.hands[old[0]] = S.hands[old[0]].filter(x => x !== old[1]); D.drink(old[0], 2 * S.mult);
        return byId[old[1].id].name + ' van ' + old[0] + ' is verbannen.';
      }
    }
    return '';
  }

  /* combo's: zodra alle delen op tafel liggen (bij wie dan ook) */
  function checkCombos() {
    for (const k of C.combos) {
      const ids = [k.a, k.b, k.c].filter(Boolean);
      const holders = ids.map(holderOf);
      const key = ids.join('+');
      if (holders.some(h => !h)) { delete S.fired[key]; continue; }
      if (S.fired[key]) continue;
      if (!k.c && holders[0] === holders[1] && k.drink === 'b') continue;
      S.fired[key] = 1;
      const [ha, hb] = holders, n = (k.n || 0) * S.mult;
      if (k.drink === 'b') D.drink(hb, n);
      if (k.drink === 'ab') { D.drink(ha, n); if (hb !== ha) D.drink(hb, n); }
      if (k.drink === 'others') D.players.forEach(p => { if (p !== ha && p !== hb) D.drink(p, n); });
      if (k.drink === 'nochain') D.players.forEach(p => { if (!holders.includes(p)) D.drink(p, n); });
      if (k.fx === 'swapAB' && ha !== hb) { const t = S.hands[ha]; S.hands[ha] = S.hands[hb]; S.hands[hb] = t; }
      if (!k.keep && k.fx !== 'swapAB') D.players.forEach(p => S.hands[p] = S.hands[p].filter(c => !ids.includes(c.id)));
      const txt = num(esc(k.txt).replace(/\{a\}/g, '<u>' + esc(ha) + '</u>').replace(/\{b\}/g, '<u>' + esc(hb) + '</u>'));
      setTimeout(() => {
        D.sfx.win(); D.vibe([80, 40, 80, 40, 200]); D.confetti();
        D.sheet('<div class="combo"><span>COMBO</span><h2>' + esc(k.name) + '</h2></div><p style="color:var(--ivory2);font-size:19px">' + txt + '</p><button class="btn" data-s="close" style="width:100%">Proost</button>');
        D.redraw();
      }, 650);
      return;
    }
  }

  function cardHtml() {
    const c = S.cur, def = byId[c.id];
    const txt = fill(def.txt, c.owner, c.partner);
    const note = c.note ? fill(c.note, c.owner, c.partner) : '';
    return '<div class="ccard k-' + def.kind + ' in" role="group" aria-label="' + esc(def.name) + '">' +
      '<span class="cr">' + esc(def.name[0]) + '</span><span class="cr cr2">' + esc(def.name[0]) + '</span>' +
      '<span class="ck">' + KIND[def.kind] + (def.kind === 'keep' ? ' · ' + def.dur + ' beurten' : '') + '</span>' +
      '<h3>' + esc(def.name) + '</h3><p>' + txt + '</p>' + (note ? '<p class="cn">' + note + '</p>' : '') +
      (combosFor(c.id) ? '<span class="cc">Combo met: ' + combosFor(c.id) + '</span>' : '') + '</div>';
  }
  function combosFor(id) {
    const out = [];
    C.combos.forEach(k => { const ids = [k.a, k.b, k.c].filter(Boolean); if (ids.includes(id)) ids.forEach(x => x !== id && out.push(byId[x].name)); });
    return out.map(esc).join(', ');
  }

  function tableHtml() {
    const rows = D.players.map((p, i) => {
      const h = S.hands[p];
      return '<div class="' + (i === S.p ? 'me' : '') + '"><b>' + esc(p) + '</b><div class="tc">' +
        (h.length ? h.map(c => '<button class="tchip k-' + byId[c.id].kind + '" data-a="peek" data-v="' + c.uid + '">' + esc(byId[c.id].name) + '<i>' + c.left + '</i></button>').join('') : '<span class="none">geen kaarten</span>') +
        '</div></div>';
    }).join('');
    return '<div class="sec"><span>Op tafel</span>' + (S.mult > 1 ? '<span class="infl">Inflatie ' + S.mult + 'x</span>' : '') + (S.dir < 0 ? '<span class="infl">Andersom</span>' : '') + '</div><div class="table">' + rows + '</div>';
  }

  const screen = {
    help: '<h2>Chaoskaarten</h2><div class="howto">' + T.how.chaos + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const nxt = D.players[(S.p + S.dir + D.players.length) % D.players.length];
      return D.bar('Chaoskaarten', { help: true }) + '<main>' +
        '<div class="turn">' + (S.cur ? 'Kaart ' + S.turn : 'Wie begint?') + '<b>' + esc(S.cur ? S.cur.owner : D.players[S.p]) + '</b></div>' +
        (S.cur ? cardHtml() : '<div class="ccard back"></div>') + tableHtml() +
        '</main><div class="foot"><button class="btn" data-a="draw">' + (S.cur ? esc(nxt) + ' trekt een kaart' : 'Trek de eerste kaart') + '</button></div>';
    },
    a: {
      draw,
      peek(v) {
        const hit = allCards().find(([, c]) => String(c.uid) === v);
        if (!hit) return;
        const [p, c] = hit, def = byId[c.id];
        D.sheet('<h2>' + esc(def.name) + '</h2><p style="color:var(--ivory2);font-size:19px">' + fill(def.txt, p, c.partner) + '</p><p>Ligt bij ' + esc(p) + ' · nog ' + D.plural(c.left, 'beurt', 'beurten') + '</p>' +
          (combosFor(c.id) ? '<p>Combo met: ' + combosFor(c.id) + '</p>' : '') + '<button class="btn sm" data-s="close" style="width:100%">Oké</button>');
      }
    }
  };

  D.games.push({
    id: 'chaos', name: 'Chaoskaarten', art: 'chaos', min: 2, tag: 'nieuw',
    desc: 'Om de beurt een kaart met een rare regel. Kaarten blijven liggen, schuiven door en vormen combo\'s.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
