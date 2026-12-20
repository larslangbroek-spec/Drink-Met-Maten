/* VALSTRIK: iedereen verstopt stiekem vallen op een veld van 5x5. Daarna loopt iedereen om de beurt naar boven. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const N = 5;
  let S;

  const rc = i => [Math.floor(i / N), i % N];
  const idx = (r, c) => r * N + c;

  function newRound() {
    S.round++;
    S.k = D.players.length <= 3 ? 2 : 1;
    S.traps = {};          // vakje -> [eigenaren]
    S.sprung = {};         // vakje -> true als de val is afgegaan
    S.steps = {};          // vakjes waar deze ronde al iemand liep
    S.pi = 0; S.open = false; S.sel = [];
    const n = D.players.length, off = (S.round - 1) % n;
    S.order = D.players.slice(off).concat(D.players.slice(0, off));
    S.wi = 0; S.path = []; S.log = [];
    S.phase = 'plaats';
    D.sfx.flip(); D.redraw();
  }

  /* welke vakjes mag de loper nu kiezen? */
  function allowed() {
    const row = S.path.length ? rc(S.path[S.path.length - 1])[0] - 1 : N - 1;
    if (row < 0) return [];
    const all = [...Array(N).keys()].map(c => idx(row, c));
    const free = all.filter(i => !S.steps[i] && !S.sprung[i]);
    if (!S.path.length) return free.length ? free : all;
    const c0 = rc(S.path[S.path.length - 1])[1];
    const near = free.filter(i => Math.abs(rc(i)[1] - c0) <= 1);
    return near.length ? near : free.length ? free : all;
  }

  function gridHtml(mode) {
    const ok = mode === 'walk' ? allowed() : [];
    let h = '<div class="vgrid' + (mode === 'place' ? ' place' : '') + '" role="grid">';
    for (let i = 0; i < N * N; i++) {
      let cls = 'vc', inner = '', act = '';
      if (mode === 'place') {
        if (S.sel.includes(i)) { cls += ' mine'; inner = D.art('val'); }
        act = ' data-a="zet" data-v="' + i + '"';
      } else {
        if (S.sprung[i]) { cls += ' sprung'; inner = '<small>' + S.traps[i].map(esc).join(', ') + '</small>'; }
        else if (mode === 'end' && S.traps[i]) { cls += ' trap'; inner = '<small>' + S.traps[i].map(esc).join(', ') + '</small>'; }
        else if (S.path.includes(i)) cls += ' path';
        else if (S.steps[i]) cls += ' walked';
        if (ok.includes(i)) { cls += ' ok'; act = ' data-a="stap" data-v="' + i + '"'; }
      }
      h += '<button class="' + cls + '"' + act + (act ? '' : ' tabindex="-1"') + '>' + inner + '</button>';
    }
    return h + '</div>';
  }

  function endWalk() {
    S.path.forEach(i => S.steps[i] = true);
    S.phase = 'na';
    D.redraw();
  }

  const screen = {
    help: '<h2>Valstrik</h2><div class="howto">' + T.how.val + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const bar = D.bar('Valstrik', { help: true });
      if (S.phase === 'plaats') {
        const p = D.players[S.pi];
        if (!S.open) {
          return bar + '<main><div class="turn">Ronde ' + S.round + ' · vallen zetten<b>Geef de telefoon aan ' + esc(p) + '</b></div><div class="secret closed">' + D.art('slot') +
            '<p>Niet spieken. Alleen ' + esc(p) + ' kijkt.</p></div><div class="note">' + (S.pi + 1) + ' van ' + D.players.length + '</div></main>' +
            '<div class="foot"><button class="btn" data-a="show">Ik ben ' + esc(p) + '</button></div>';
        }
        return bar + '<main><div class="turn">Verstop ' + (S.k > 1 ? S.k + ' vallen' : 'je val') + '<b>' + esc(p) + '</b></div>' +
          '<div class="note" style="margin:-8px 0 0">Lopers beginnen onderaan en gaan naar boven.</div>' + gridHtml('place') + '</main>' +
          '<div class="foot"><button class="btn alt" data-a="klaar"' + (S.sel.length === S.k ? '' : ' disabled') + '>' +
          (S.sel.length === S.k ? 'Verstoppen en doorgeven' : 'Tik ' + (S.k - S.sel.length) + ' vakje' + (S.k - S.sel.length > 1 ? 's' : '') + ' aan') + '</button></div>';
      }
      if (S.phase === 'loop') {
        const w = S.order[S.wi], row = N - S.path.length;
        return bar + '<main><div class="turn">' + (S.path.length ? 'Nog ' + row + ' rij' + (row > 1 ? 'en' : '') : 'Begin onderaan') + '<b>' + esc(w) + ' loopt</b></div>' +
          gridHtml('walk') + '<div class="note">Recht of schuin omhoog. Waar al iemand liep kun je niet staan.</div></main>';
      }
      if (S.phase === 'na') {
        const more = S.wi + 1 < S.order.length;
        return bar + '<main><div class="turn">' + esc(S.order[S.wi]) + '<b>' + S.last.title + '</b></div>' + gridHtml('none') +
          '<div class="msg ' + S.last.cls + ' pop">' + S.last.text + '</div></main>' +
          '<div class="foot"><button class="btn" data-a="volgende">' + (more ? esc(S.order[S.wi + 1]) + ' is aan de beurt' : 'Laat alle vallen zien') + '</button></div>';
      }
      // einde ronde
      return bar + '<main><div class="turn">Ronde ' + S.round + ' voorbij<b>Alle vallen</b></div>' + gridHtml('end') +
        '<div class="rules">' + S.log.map(l => '<div><b>' + esc(l.p) + '</b>' + l.t + '</div>').join('') + '</div></main>' +
        '<div class="foot"><button class="btn ghost" data-a="home">Stoppen</button><button class="btn" data-a="nieuw">Nieuwe vallen</button></div>';
    },
    a: {
      show() { S.open = true; S.sel = []; D.sfx.flip(); D.vibe(30); D.redraw(); },
      zet(v) {
        v = +v;
        if (S.sel.includes(v)) S.sel = S.sel.filter(x => x !== v);
        else { S.sel.push(v); if (S.sel.length > S.k) S.sel.shift(); }
        D.sfx.tap(); D.redraw();
      },
      klaar() {
        if (S.sel.length !== S.k) return;
        const p = D.players[S.pi];
        S.sel.forEach(i => { (S.traps[i] = S.traps[i] || []).includes(p) || S.traps[i].push(p); });
        S.pi++; S.open = false; S.sel = []; D.sfx.tap();
        if (S.pi >= D.players.length) { S.phase = 'loop'; S.wi = 0; S.path = []; D.sfx.go(); }
        D.redraw();
      },
      stap(v) {
        v = +v;
        if (!allowed().includes(v)) return;
        const w = S.order[S.wi];
        S.path.push(v);
        const owners = S.traps[v];
        if (owners) {
          S.sprung[v] = true;
          D.drink(w, 2); D.sfx.boom(); D.vibe([200, 80, 200]);
          const others = owners.filter(o => o !== w), self = owners.includes(w);
          const t = (self && !others.length) ? 'Eigen val! ' + esc(w) + ' drinkt 2.'
            : esc(w) + ' drinkt 2. ' + others.map(esc).join(' en ') + ' deel' + (others.length > 1 ? 'en' : 't') + ' 2 uit.' + (self ? ' En het was ook nog zijn eigen val.' : '');
          S.log.push({ p: w, t: 'in de val van ' + owners.map(esc).join(' en ') });
          S.last = { title: 'Erin getrapt!', text: t, cls: 'bad' };
          return endWalk();
        }
        D.sfx.tap(); D.vibe(15);
        if (S.path.length === N) {
          D.sfx.win(); D.confetti();
          S.log.push({ p: w, t: 'kwam heelhuids boven' });
          S.last = { title: 'Heelhuids boven!', text: esc(w) + ' deelt 3 uit.', cls: 'good' };
          return endWalk();
        }
        D.redraw();
      },
      volgende() {
        S.wi++; S.path = [];
        if (S.wi >= S.order.length) { S.phase = 'einde'; D.sfx.flip(); }
        else S.phase = 'loop';
        D.redraw();
      },
      nieuw() { newRound(); }
    }
  };

  D.games.push({
    id: 'val', name: 'Valstrik', art: 'val', min: 2, tag: 'nieuw · tactiek',
    desc: 'Verstop stiekem vallen. Loop daarna om de beurt naar boven en hoop dat je er niet in trapt.',
    start() { S = { round: 0 }; newRound(); D.startGame(screen); }
  });
})(window.DMM);
