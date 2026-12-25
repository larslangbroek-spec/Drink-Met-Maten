/* FIEN RAD: draai aan het rad, het rad bepaalt je lot */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const COL = [['#c8102e', '#fff'], ['#f8f1de', '#17402e'], ['#2c6b4f', '#f3ead3'], ['#e8b04b', '#1a1a1a']];
  let S;

  /* elk rad krijgt 12 vakken uit de pot, passend bij de modus */
  function segs() {
    const m = D.settings.mode, R = T.rad, sh = D.shuffle;
    let out;
    const tk = D.take;
    if (m === 'braaf') out = tk(R.braaf, 12);
    else if (m === 'ondeugend') out = tk(R.braaf, 7).concat(tk(R.ondeugend, 5));
    else out = tk(R.braaf, 5).concat(tk(R.ondeugend, 4), tk(R.x, 3));
    return sh(out);
  }
  function newGame() { S = { segs: segs(), rot: 0, p: D.rnd(D.players.length), spinning: false, res: null, spins: 0, dbl: false, blijft: [] }; }

  function wheel() {
    const n = S.segs.length, a = 360 / n, r = 150, cx = 160, cy = 160;
    let g = '';
    S.segs.forEach((sg, i) => {
      const a0 = (i * a - 90) * Math.PI / 180, a1 = ((i + 1) * a - 90) * Math.PI / 180;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const [bg, fg] = COL[i === n - 1 && n % 4 === 1 ? 2 : i % 4];
      const mid = i * a + a / 2;
      g += '<path d="M' + cx + ' ' + cy + 'L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Z" fill="' + bg + '"/>' +
        '<text transform="rotate(' + (mid - 90) + ' 160 160)" x="' + (cx + r - 14) + '" y="' + (cy + 4) + '" fill="' + fg + '" font-family="Archivo Black,Arial Black,sans-serif" font-size="' + (sg[0].length > 12 ? 10 : 12) + '" text-anchor="end">' + esc(sg[3] ? sg[0].replace(/\d+$/, k => D.x(+k)) : sg[0]) + '</text>';
    });
    let pegs = '';
    for (let i = 0; i < n; i++) { const t = (i * a - 90) * Math.PI / 180; pegs += '<circle cx="' + (cx + 143 * Math.cos(t)).toFixed(1) + '" cy="' + (cy + 143 * Math.sin(t)).toFixed(1) + '" r="3.5" fill="#f3ead3"/>'; }
    return '<div class="wheel"><svg viewBox="0 0 320 320" aria-hidden="true"><circle cx="164" cy="168" r="156" fill="#0e2a1e"/>' +
      '<g id="wh" style="transform:rotate(' + S.rot + 'deg);transform-origin:160px 160px">' + g + pegs + '</g>' +
      '<circle cx="160" cy="160" r="152" fill="none" stroke="#7a5a2a" stroke-width="7"/><circle cx="160" cy="160" r="26" fill="#17402e" stroke="#e8b04b" stroke-width="5"/>' +
      '<text x="160" y="166" text-anchor="middle" font-family="Alfa Slab One,serif" font-size="15" fill="#e8b04b">WD</text></svg>' +
      '<svg class="pin" viewBox="0 0 40 50" aria-hidden="true"><path d="M20 48L4 14a16 16 0 1 1 32 0z" fill="#ffd400" stroke="#1a1a1a" stroke-width="3"/><circle cx="20" cy="16" r="6" fill="#ff4fa3"/></svg></div>';
  }

  async function spin() {
    if (S.spinning) return;
    S.spinning = true; S.res = null; S.spins++;
    const n = S.segs.length, a = 360 / n;
    const target = D.rnd(n), jitter = (Math.random() - .5) * a * .7;
    const cur = ((S.rot % 360) + 360) % 360;
    const want = (360 - (target * a + a / 2) + jitter + 360) % 360;
    S.rot += 360 * 5 + ((want - cur + 360) % 360);
    const wh = document.getElementById('wh');
    D.$('.foot').innerHTML = '<button class="btn" disabled>Draait...</button>';
    D.$('.wres').innerHTML = '&nbsp;';
    if (wh) { wh.style.transition = 'transform 4.2s cubic-bezier(.12,.75,.15,1)'; wh.style.transform = 'rotate(' + S.rot + 'deg)'; }
    let t = 0;
    for (let i = 0; i < 34; i++) { const d = 40 + Math.pow(i / 34, 3) * 380; t += d; setTimeout(() => D.sfx.tick(i % 2), t); }
    await D.sleep(4300);
    S.spinning = false;
    const sg = S.segs[target], who = D.players[S.p], dbl = S.dbl;
    const L = D.players[(S.p - 1 + D.players.length) % D.players.length], R = D.players[(S.p + 1) % D.players.length];
    const other = D.who(1, [who])[0] || who;
    const n2 = sg[3] * (dbl ? 2 : 1);
    let txt = sg[1].replace(/\{A\}/g, who).replace(/\{B\}/g, other);
    txt = txt.replace(/drinkt (\d+)/, (m, k) => 'drinkt ' + (+k * (dbl ? 2 : 1)));
    if (dbl) txt = 'DUBBEL! ' + txt;
    S.dbl = sg[0] === 'Dubbel';
    if (sg[2] === 'A') D.drink(who, n2);
    if (sg[2] === 'all') D.players.forEach(p => D.drink(p, n2));
    if (sg[2] === 'L' && D.players.length > 1) D.drink(L, n2);
    if (sg[2] === 'R' && D.players.length > 1) D.drink(R, n2);
    const good = /Veilig|Jackpot|Deel|Nog een keer/.test(sg[0]);
    if (sg[0] === 'Jackpot' || sg[0] === 'Nog een keer') { D.sfx.win(); D.confetti(); } else if (good) D.sfx.good(); else { D.sfx.bad(); D.vibe(120); }
    S.blijft = S.blijft.filter(b => b.duur !== 'draai');
    const b = D.blijft('rad', sg[1], [who, other]);
    if (b) S.blijft.push(Object.assign(b, { p: S.p, nog: b.duur === 'spel' ? 'hele spel' : b.duur === 'draai' ? '1 draai' : 'tot ' + who + ' draait' }));
    S.res = { txt, again: sg[0] === 'Nog een keer', label: sg[0] };
    D.redraw();
  }

  const screen = {
    help: D.uitleg('rad', 'Fien Rad'),
    html() {
      const who = D.players[S.p];
      return D.bar('Fien Rad', { help: true }) + '<main><div class="turn">' + (S.res ? S.res.label : 'Aan de beurt') + '<b>' + esc(who) + '</b></div>' + wheel() +
        '<div class="msg wres' + (S.res ? ' pop good' : '') + '">' + (S.res ? esc(S.res.txt) : 'Tik op draai en hou je glas vast.') + '</div>' + D.lijst(S.blijft) + '</main>' +
        '<div class="foot">' + (S.res && !S.res.again ? '<button class="btn" data-a="next">Volgende: ' + esc(D.players[(S.p + 1) % D.players.length]) + '</button>' :
          '<button class="btn" data-a="spin">Draai!</button>') + '</div>';
    },
    a: {
      spin,
      next() {
        S.p = (S.p + 1) % D.players.length; S.res = null; D.sfx.tap();
        S.blijft = S.blijft.filter(b => b.duur !== 'beurt' || b.p !== S.p);
        // na elke volle ronde een nieuw rad met andere vakken
        if (S.spins >= D.players.length) { S.spins = 0; S.segs = segs(); D.toast('Nieuw rad, nieuwe ellende'); }
        D.redraw();
      }
    }
  };

  D.games.push({
    id: 'rad', name: 'Fien Rad', art: 'rad', min: 2, tag: 'draaien',
    desc: 'Draai om de beurt. Shotjes, roasts, jackpots en ellende. Elke ronde een nieuw rad.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
