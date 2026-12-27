/* ZEESLAG: iedereen verstopt stiekem boten in dezelfde zee. Daarna schiet je om de beurt op één vakje. */
(function (D) {
  'use strict';
  const esc = D.esc;
  const LOCK = 450; // ms: per ongeluk dubbel tikken telt niet als tweede schot
  let S;

  const boats = n => n <= 4 ? [3, 2] : [3];
  const size = n => n <= 3 ? 6 : n <= 5 ? 7 : 8;
  const kort = p => esc(Array.from(p).slice(0, 3).join(''));
  const en = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' en ' + a[a.length - 1];

  function newGame() {
    const ps = D.players.slice(), off = S.round % ps.length;
    S = {
      round: S.round + 1, phase: 'plaats', n: size(ps.length), ps,
      order: ps.slice(off).concat(ps.slice(0, off)),
      fleet: [],             // { p, cells, hits } van iedereen
      shots: {},             // beschoten vakjes
      pi: 0, open: false, mine: [], sel: 0,
      ti: 0, last: null, at: 0
    };
    D.sfx.flip(); D.redraw();
  }

  /* vakjes van een boot vanaf vakje v; schuift terug als hij van het veld af zou steken */
  function cellsFrom(v, len, dir) {
    let r = Math.floor(v / S.n), c = v % S.n;
    if (dir === 'h') c = Math.min(c, S.n - len); else r = Math.min(r, S.n - len);
    return [...Array(len).keys()].map(i => dir === 'h' ? r * S.n + c + i : (r + i) * S.n + c);
  }
  const fits = (cells, self) => !S.mine.some(b => b !== self && b.cells && b.cells.some(i => cells.includes(i)));
  function put(b, v, dirs) {
    for (const dir of dirs) {
      const cells = cellsFrom(v, b.len, dir);
      if (fits(cells, b)) { b.cells = cells; b.dir = dir; return true; }
    }
    D.toast('Daar past je boot niet');
    return false;
  }

  const at = i => S.fleet.filter(b => b.cells.includes(i));
  const sunk = b => b.hits === b.cells.length;
  const left = p => S.fleet.filter(b => b.p === p && !sunk(b)).length;
  const alive = () => S.ps.filter(left);

  function gridHtml(mode) {
    let h = '<div class="zgrid" style="--n:' + S.n + '">';
    for (let i = 0; i < S.n * S.n; i++) {
      let cls = 'zc', inner = '', act = '';
      if (mode === 'plaats') {
        const b = S.mine.find(x => x.cells && x.cells.includes(i));
        if (b) cls += ' boot ' + b.dir + (i === b.cells[b.len - 1] ? ' eind' : '');
        act = ' data-a="zet" data-v="' + i + '"';
      } else {
        const bs = at(i), shot = S.shots[i];
        if (shot) cls += !bs.length ? ' mis' : bs.every(sunk) ? ' raak weg' : ' raak';
        else if (mode === 'einde' && bs.length) cls += ' over';
        if (bs.length && (shot || mode === 'einde')) inner = '<small>' + bs.slice(0, 2).map(b => kort(b.p)).join('<br>') + (bs.length > 2 ? '+' : '') + '</small>';
        if (S.last && S.last.v === i) cls += ' net';
        if (mode === 'schiet' && !shot) act = ' data-a="schiet" data-v="' + i + '"';
      }
      h += '<button class="' + cls + '"' + (act || ' disabled') + ' aria-label="Rij ' + (Math.floor(i / S.n) + 1) + ', vakje ' + (i % S.n + 1) + '">' + inner + '</button>';
    }
    return h + '</div>';
  }

  const fleetHtml = () => '<div class="zvloot">' + S.ps.map(p => {
    const k = left(p);
    return '<span' + (k ? '' : ' class="weg"') + '>' + esc(p) + ' <b>' + (k ? D.plural(k, 'boot', 'boten') : 'gezonken') + '</b></span>';
  }).join('') + '</div>';

  const lastHtml = () => S.last ? '<div class="msg ' + S.last.cls + ' pop" aria-live="polite">' + S.last.text + '</div>'
    : '<div class="msg">Tik op een vakje om te schieten.</div>';

  const screen = {
    help: D.uitleg('zee', 'Zeeslag'),
    html() {
      const bar = D.bar('Zeeslag', { help: true });
      if (S.phase === 'plaats') {
        const p = S.ps[S.pi];
        if (!S.open) {
          return bar + '<main><div class="turn">Boten verstoppen<b>Geef de telefoon aan ' + esc(p) + '</b></div><div class="secret closed">' + D.art('slot') +
            '<p>Niet spieken. Alleen ' + esc(p) + ' kijkt.</p></div><div class="note">' + (S.pi + 1) + ' van ' + S.ps.length + '</div></main>' +
            '<div class="foot"><button class="btn" data-a="show">Ik ben ' + esc(p) + '</button></div>';
        }
        const todo = S.mine.find(b => !b.cells);
        return bar + '<main><div class="turn">' + (S.mine.length > 1 ? 'Verstop je boten' : 'Verstop je boot') + '<b>' + esc(p) + '</b></div>' +
          '<div class="note" style="margin:-8px 0 0">' + (todo ? 'Tik waar je boot van ' + todo.len + ' vakjes moet liggen.' : 'Tik op een boot om hem te draaien. Tik op water om hem te verplaatsen.') + '</div>' +
          gridHtml('plaats') + '</main>' +
          '<div class="foot"><button class="btn alt" data-a="klaar"' + (todo ? ' disabled' : '') + '>' + (todo ? 'Leg eerst je ' + (S.mine.length > 1 ? 'boten' : 'boot') + ' neer' : 'Verstoppen en doorgeven') + '</button></div>';
      }
      if (S.phase === 'schiet') {
        return bar + '<main><div class="turn">' + (S.last && S.last.again ? 'Raak, dus nog een keer' : 'Aan de beurt') + '<b>' + esc(S.order[S.ti]) + ' schiet</b></div>' +
          gridHtml('schiet') + lastHtml() + fleetHtml() + '</main>';
      }
      const w = alive()[0];
      return bar + '<main><div class="turn">' + (w ? 'Laatste boot over' : 'Alles gezonken') + '<b>' + (w ? esc(w) + ' wint!' : 'Niemand wint') + '</b></div>' +
        gridHtml('einde') + lastHtml() +
        '<div class="msg good">' + (w ? esc(w) + ' deelt 5 uit.' : 'De laatste boten gingen samen onder. Iedereen drinkt 1.') + '</div></main>' +
        '<div class="foot"><button class="btn ghost" data-a="home">Stoppen</button><button class="btn" data-a="nieuw">Nog een keer</button></div>';
    },
    a: {
      show() {
        S.open = true; S.sel = 0;
        S.mine = boats(S.ps.length).map(len => ({ len, cells: null, dir: 'h' }));
        D.sfx.flip(); D.vibe(30); D.redraw();
      },
      zet(v) {
        v = +v;
        const on = S.mine.findIndex(b => b.cells && b.cells.includes(v)), todo = S.mine.findIndex(b => !b.cells);
        if (on >= 0) { S.sel = on; const b = S.mine[on]; put(b, v, [b.dir === 'h' ? 'v' : 'h']); }
        else {
          if (todo >= 0) S.sel = todo;
          const b = S.mine[S.sel]; put(b, v, b.dir === 'h' ? ['h', 'v'] : ['v', 'h']);
        }
        D.sfx.tap(); D.redraw();
      },
      klaar() {
        if (!S.open || S.mine.some(b => !b.cells)) return;
        S.mine.forEach(b => S.fleet.push({ p: S.ps[S.pi], cells: b.cells, hits: 0 }));
        S.mine = []; S.open = false; S.pi++; D.sfx.tap();
        if (S.pi >= S.ps.length) { S.phase = 'schiet'; D.sfx.go(); }
        D.redraw();
      },
      schiet(v) {
        v = +v;
        if (S.phase !== 'schiet' || S.shots[v] || Date.now() - S.at < LOCK) return;
        S.at = Date.now();
        const w = S.order[S.ti], hit = at(v);
        S.shots[v] = true;
        if (!hit.length) {
          D.drink(w, 1); D.sfx.bad(); D.vibe(30);
          S.last = { v, cls: '', text: '<b>Mis!</b> ' + esc(w) + ' drinkt 1.' };
        } else {
          const t = hit.map(b => {
            b.hits++;
            const n = sunk(b) ? 5 : 2;
            D.drink(b.p, n);
            return (b.p === w ? 'Eigen boot' : 'Boot van ' + esc(b.p)) + (sunk(b) ? ' gezonken' : ' geraakt') + ': ' + esc(b.p) + ' drinkt ' + n + '.';
          });
          D.sfx.boom(); D.vibe(hit.some(sunk) ? [200, 80, 200] : 120);
          S.last = { v, cls: 'bad', text: '<b>Raak!</b> ' + t.join(' '), again: hit.some(b => b.p !== w) };
          const uit = [...new Set(hit.map(b => b.p))].filter(p => !left(p));
          if (uit.length) S.last.text += ' ' + en(uit.map(esc)) + (uit.length > 1 ? ' zijn' : ' is') + ' alles kwijt.';
        }
        const over = alive();
        if (over.length < 2) {
          S.phase = 'einde';
          if (over.length) { D.sfx.win(); D.confetti(); } else S.ps.forEach(p => D.drink(p, 1));
        } else if (!S.last.again) S.ti = (S.ti + 1) % S.order.length;
        D.redraw();
      },
      nieuw() { newGame(); }
    }
  };

  D.games.push({
    id: 'zee', name: 'Zeeslag', art: 'zee', min: 2, tag: 'nieuw · tactiek',
    desc: 'Verstop stiekem je boten in één gedeelde zee. Schiet om de beurt en zorg dat jouw boot als laatste drijft.',
    start() { S = { round: 0 }; newGame(); D.startGame(screen); }
  });
})(window.DMM);
