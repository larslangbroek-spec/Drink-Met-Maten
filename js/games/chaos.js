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
    S = { deck: [], p: D.rnd(D.players.length), dir: 1, hands: {}, mult: 1, cur: null, turn: 0, fired: {}, uid: 0, hops: 0, law: '', again: false, skip: false };
    D.players.forEach(p => S.hands[p] = []);
    refill();
  }

  /* [n] wordt een getal met inflatie */
  const num = (s, r) => s.replace(/\[(\d+|\?)\]/g, (_, n) => '<b>' + ((n === '?' ? (r || 1) : +n) * S.mult) + '</b>');
  const fill = (s, owner, partner, r) => num(esc(s).replace(/\{A\}/g, '<u>' + esc(owner) + '</u>').replace(/\{B\}/g, '<u>' + esc(partner || '') + '</u>'), r);
  const roll = () => 1 + D.rnd(4);
  const keeps = () => C.cards.filter(c => c.kind === 'keep' && allowed(c));
  const newCard = (id, partner, left) => ({ id, partner, left: left || byId[id].dur, uid: ++S.uid, r: roll() });
  const nextIdx = k => (S.p + S.dir * (k || 1) + D.players.length * 4) % D.players.length;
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
    expired(gone);
  }
  function expired(gone) {
    gone.forEach(([p, c], i) => {
      if (byId[c.id].bomb) {
        D.drink(p, 4 * S.mult); D.sfx.boom(); D.vibe([300, 80, 300]);
        setTimeout(() => D.toast('BOEM! De Tijdbom ontploft bij ' + p + ': drinkt ' + 4 * S.mult), 400 + i * 2000);
        return;
      }
      setTimeout(() => D.toast(byId[c.id].name + ' van ' + p + ' is verlopen'), 400 + i * 2000);
      if (byId[c.id].virus && S.hops < 3) {
        const L = D.players[(D.players.indexOf(p) + 1) % D.players.length];
        S.hops++;
        S.hands[L].push(newCard(c.id, c.partner, 3));
        setTimeout(() => D.toast('Het virus springt over op ' + L + '!'), 1400 + i * 2000);
      }
    });
  }

  function draw() {
    S.turn++;
    if (S.turn > 1 && !S.again) S.p = nextIdx(S.skip ? 2 : 1);
    S.again = false; S.skip = false;
    tickDown();
    if (!S.deck.length) refill();
    const id = S.deck.pop(), def = byId[id], me = D.players[S.p];
    const partner = D.who(1, [me])[0] || me;
    S.cur = { id, owner: me, partner, note: '', twist: '', r: roll() };
    if (def.kind === 'keep') {
      // rare kaarten duren niet altijd even lang
      const c = newCard(id, partner, Math.max(2, def.dur + D.rnd(3) - 1));
      c.r = S.cur.r; S.cur.left = c.left;
      S.hands[me].push(c);
    } else if (def.kind === 'now') {
      S.cur.note = applyNow(def, me, partner) || '';
    } else {
      S.cur.note = applyChaos(def, me, partner);
    }
    if (S.turn > 2 && def.fx !== 'again' && Math.random() < 0.2) S.cur.twist = twist(me);
    D.sfx.flip(); D.vibe(30);
    D.redraw();
    checkCombos();
  }

  function applyNow(def, me, partner) {
    const r = S.cur.r, n = (def.n === '?' ? r : (def.n || 0)) * S.mult, ps = D.players;
    if (def.who === 'A') D.drink(me, n);
    if (def.who === 'all') D.players.forEach(p => D.drink(p, n));
    if (def.fx === 'perCard') D.players.forEach(p => D.drink(p, S.hands[p].length * S.mult));
    if (def.fx === 'noCard') D.players.forEach(p => { if (!S.hands[p].length) D.drink(p, 2 * S.mult); });
    if (def.fx === 'lotto') { const w = D.pick(ps); D.drink(w, r * S.mult); return 'En de winnaar is... ' + w + '! Drinkt [?].'; }
    if (def.fx === 'dice') {
      const d = 1 + D.rnd(6);
      if (d % 2) { D.drink(me, d * S.mult); return 'Gegooid: ' + d + '. Oneven! {A} drinkt ' + d * S.mult + '.'; }
      return 'Gegooid: ' + d + '. Even! {A} deelt ' + d * S.mult + ' uit.';
    }
    if (def.fx === 'coin') {
      const kop = Math.random() < .5; D.drink(kop ? me : partner, 2 * S.mult);
      return kop ? 'Het is KOP. {A} drinkt.' : 'Het is MUNT. {B} drinkt.';
    }
    if (def.fx === 'neighbours') {
      const i = ps.indexOf(me), L = ps[(i - 1 + ps.length) % ps.length], R = ps[(i + 1) % ps.length];
      [...new Set([L, R])].filter(p => p !== me).forEach(p => D.drink(p, 2 * S.mult));
      return L === R ? L + ' is beide buren tegelijk. Knap.' : L + ' en ' + R + ' drinken.';
    }
    if (def.fx === 'poorest') {
      const low = ps.slice().sort((a, b) => (D.sips[a] || 0) - (D.sips[b] || 0) || Math.random() - .5)[0];
      D.drink(low, 3 * S.mult); return 'Dat is ' + low + '. Inhalen maar.';
    }
    return '';
  }

  /* plotwending: soms gebeurt er zomaar iets */
  function twist(me) {
    const ps = D.players, P = D.pick(ps), Q = D.who(1, [P])[0] || P, pool = allCards(), r = roll();
    const opts = ['text', 'text'];
    if (pool.length) opts.push('mutate', 'jump');
    const t = D.pick(opts);
    if (t === 'mutate') {
      const [p, c] = D.pick(pool), old = byId[c.id].name, nw = D.pick(keeps().filter(k => k.id !== c.id));
      c.id = nw.id; c.left = Math.max(c.left, 2);
      return old + ' van ' + p + ' muteert spontaan in ' + nw.name + '!';
    }
    if (t === 'jump' && ps.length > 1) {
      const [p, c] = D.pick(pool), to = D.who(1, [p])[0];
      S.hands[p] = S.hands[p].filter(x => x !== c); S.hands[to].push(c);
      return byId[c.id].name + ' springt van ' + p + ' naar ' + to + '. Geen idee waarom.';
    }
    const txt = D.pick(C.twists);
    if (/\{P\} drinkt \[\?\]/.test(txt)) D.drink(P, r * S.mult);
    if (/langer/.test(txt)) allCards().forEach(([, c]) => c.left++);
    S.cur.tr = r;
    return txt.replace(/\{P\}/g, P).replace(/\{Q\}/g, Q);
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
      case 'scatter': {
        const pool = allCards().map(([, c]) => c);
        ps.forEach(p => S.hands[p] = []);
        pool.forEach(c => S.hands[D.pick(ps)].push(c));
        return pool.length ? pool.length + ' kaarten opnieuw verdeeld. Kijk maar wat je nu hebt.' : 'Er lag niks. De tornado is teleurgesteld.';
      }
      case 'mutate': {
        const pool = allCards();
        if (!pool.length) { S.hands[me].push(newCard(D.pick(keeps()).id, partner)); return 'Niks om te muteren, dus er groeit een nieuwe kaart bij {A}.'; }
        const [p, c] = D.pick(pool), old = byId[c.id].name, nw = D.pick(keeps().filter(k => k.id !== c.id));
        c.id = nw.id; c.left = Math.max(c.left, 3);
        return old + ' van ' + p + ' is nu ' + nw.name + '.';
      }
      case 'gift': {
        if (!S.hands[me].length) { D.drink(me, S.mult); return '{A} had niks te geven en drinkt [1] van schaamte.'; }
        const c = S.hands[me].reduce((a, b) => a.uid < b.uid ? a : b);
        S.hands[me] = S.hands[me].filter(x => x !== c); S.hands[partner].push(c);
        return '{B} krijgt ' + byId[c.id].name + '. Wat lief.';
      }
      case 'again': S.again = true; return '';
      case 'skip': {
        const sk = ps[nextIdx(1)];
        if (ps.length > 2) { S.skip = true; D.drink(sk, S.mult); return sk + ' slaat een beurt over.'; }
        D.drink(me, S.mult);
        return 'Met z\'n tweeën valt er niks over te slaan. {A} drinkt [1] in plaats daarvan.';
      }
      case 'shorten': {
        const gone = [];
        ps.forEach(p => { S.hands[p] = S.hands[p].filter(c => { c.left -= 2; if (c.left <= 0) { gone.push([p, c]); return false; } return true; }); });
        expired(gone);
        return gone.length ? gone.length + ' ' + (gone.length === 1 ? 'kaart is' : 'kaarten zijn') + ' doorgebrand.' : '';
      }
      case 'cloneAll': {
        const pool = allCards();
        if (!pool.length) { ps.forEach(p => D.drink(p, S.mult)); return 'Niks te klonen. De fabriek gaat failliet. Iedereen drinkt [1].'; }
        const [, c] = D.pick(pool);
        ps.forEach(p => { if (!S.hands[p].some(x => x.id === c.id)) S.hands[p].push(newCard(c.id, D.who(1, [p])[0] || p, 3)); });
        return 'Iedereen heeft nu ' + byId[c.id].name + '. Succes.';
      }
      case 'blackhole': {
        const vict = ps.filter(p => S.hands[p].length);
        if (!vict.length) { D.drink(me, S.mult); return 'Het zwarte gat vindt niks en slokt {A} half op. {A} drinkt [1].'; }
        const v = D.pick(vict), k = S.hands[v].length;
        S.hands[v] = []; D.drink(v, k * S.mult);
        return v + ' verliest ' + D.plural(k, 'kaart', 'kaarten') + ' en drinkt ' + k * S.mult + '.';
      }
      case 'law': {
        const nw = D.pick(C.laws.filter(l => l !== S.law));
        S.law = nw; return 'Wet: ' + nw;
      }
      case 'coup': S.law = me + ' bepaalt de wet (zelf verzonnen). Overtreden kost [1].'; return '';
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
      if (k.drink === 'a') D.drink(ha, n);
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
    const txt = fill(def.txt, c.owner, c.partner, c.r);
    const note = c.note ? fill(c.note, c.owner, c.partner, c.r) : '';
    const tw = c.twist ? fill(c.twist, c.owner, c.partner, c.tr) : '';
    return '<div class="ccard k-' + def.kind + ' in" role="group" aria-label="' + esc(def.name) + '">' +
      '<span class="cr">' + esc(def.name[0]) + '</span><span class="cr cr2">' + esc(def.name[0]) + '</span>' +
      '<span class="ck">' + KIND[def.kind] + (def.kind === 'keep' ? ' · ' + c.left + ' beurten' : '') + '</span>' +
      '<h3>' + esc(def.name) + '</h3><p>' + txt + '</p>' + (note ? '<p class="cn">' + note + '</p>' : '') +
      (combosFor(c.id) ? '<span class="cc">Combo met: ' + combosFor(c.id) + '</span>' : '') + '</div>' +
      (tw ? '<div class="twist"><span class="tl">Plotwending</span>' + tw + '</div>' : '');
  }
  function combosFor(id) {
    const out = [];
    C.combos.forEach(k => { const ids = [k.a, k.b, k.c].filter(Boolean); if (ids.includes(id)) ids.forEach(x => x !== id && out.push(byId[x].name)); });
    return out.map(esc).join(', ');
  }

  function tableHtml() {
    /* wie aan de beurt is bovenaan; wie niks heeft samen op één regel */
    const ps = D.players.slice(S.p).concat(D.players.slice(0, S.p)), leeg = ps.filter(p => !S.hands[p].length);
    const rows = ps.filter(p => S.hands[p].length).map(p => '<div class="' + (p === D.players[S.p] ? 'me' : '') + '"><b>' + esc(p) + '</b><div class="tc">' +
      S.hands[p].map(c => '<button class="tchip k-' + byId[c.id].kind + '" data-a="peek" data-v="' + c.uid + '"><span><b>' + esc(byId[c.id].name) + '</b><small>' +
        fill(byId[c.id].txt, p, c.partner, c.r) + '</small></span><i>nog ' + c.left + '</i></button>').join('') + '</div></div>').join('') +
      (leeg.length ? '<div class="none">Geen kaarten: ' + leeg.map(esc).join(', ') + '</div>' : '');
    return (S.law ? '<div class="law"><span class="tl">Tafelwet</span>' + num(esc(S.law)) + '</div>' : '') + '<div class="sec"><span>Wie heeft wat</span>' + (S.mult > 1 ? '<span class="infl">Inflatie ' + S.mult + 'x</span>' : '') + (S.dir < 0 ? '<span class="infl">Andersom</span>' : '') + '</div><div class="table">' + rows + '</div>';
  }

  const screen = {
    help: D.uitleg('chaos', 'Chaoskaarten'),
    html() {
      const nxt = S.again ? D.players[S.p] : D.players[nextIdx(S.skip ? 2 : 1)];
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
        D.sheet('<h2>' + esc(def.name) + '</h2><p style="color:var(--ivory2);font-size:19px">' +  fill(def.txt, p, c.partner, c.r) + '</p><p>Ligt bij ' + esc(p) + ' · nog ' + D.plural(c.left, 'beurt', 'beurten') + '</p>' +
          (combosFor(c.id) ? '<p>Combo met: ' + combosFor(c.id) + '</p>' : '') + '<button class="btn sm" data-s="close" style="width:100%">Oké</button>');
      }
    }
  };

  D.games.push({
    id: 'chaos', name: 'Chaoskaarten', art: 'chaos', min: 2, tag: 'rare regels',
    desc: 'Om de beurt een kaart met een rare regel. Kaarten blijven liggen, schuiven door en vormen combo\'s.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
