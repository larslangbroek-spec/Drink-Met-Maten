/* WIE VAN ONS: een vraag, aftellen, iedereen wijst tegelijk. Meeste vingers drinkt. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  let S;

  function next() {
    const x = S.bag();
    S.q = x; S.phase = 'vraag'; S.n++;
    D.sfx.flip(); D.redraw();
  }

  const screen = {
    help: '<h2>Wie van ons</h2><div class="howto"><ol><li>Lees de vraag hardop voor.</li><li>Tik op de knop: de app telt af van 3.</li><li>Bij "Wijs!" wijst iedereen tegelijk naar een maat. Geen twijfel, geen overleg.</li><li>Tik aan wie de meeste vingers kreeg: die drinkt 2. Gelijkspel? Allebei drinken.</li><li>Wie zichzelf aanwijst, mag 1 slok uitdelen.</li></ol></div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const q = S.q, lvl = q.level === 'x' ? '18+ · ' : '';
      let body = '<div class="coaster in t-stem" aria-live="polite"><span class="k">' + lvl + 'Wie van ons</span>' +
        '<div class="q' + (q.text.length > 70 ? ' long' : '') + '">Wie van ons zou ' + esc(q.text) + '?</div>' +
        '<div class="n">Meeste vingers drinkt 2</div></div>';
      let foot = '<button class="btn" data-a="count" style="min-height:72px;font-size:22px">3, 2, 1... wijzen!</button>';
      if (S.phase === 'kies') {
        body += '<div class="sec"><span>Wie kreeg de meeste vingers?</span></div><div class="chips stemnames">' +
          D.players.map(p => '<button class="chip plain" data-a="loser" data-v="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>';
        foot = '<button class="btn ghost" data-a="skip">Overslaan</button><button class="btn alt" data-a="tie">Gelijkspel</button>';
      }
      return D.bar('Wie van ons', { help: true }) + '<main>' + body + '</main><div class="foot">' + foot + '</div>';
    },
    a: {
      async count() {
        if (S.busy) return; S.busy = true;
        const o = document.createElement('div'); o.className = 'countdown'; document.body.appendChild(o);
        for (const t of ['3', '2', '1']) { o.innerHTML = '<b>' + t + '</b>'; D.sfx.tick(); D.vibe(40); await D.sleep(750); }
        o.innerHTML = '<b class="go">Wijs!</b>'; D.sfx.go(); D.vibe([80, 40, 80]);
        await D.sleep(1100); o.remove();
        S.busy = false; S.phase = 'kies'; D.redraw();
      },
      loser(p) { D.drink(p, 2); D.sfx.bad(); D.toast(p + ' drinkt 2'); next(); },
      tie() {
        D.sheet('<h2>Gelijkspel</h2><p>Tik iedereen aan die evenveel vingers had. Die drinken allemaal 2.</p><div class="chips" style="margin-bottom:14px">' +
          D.players.map(p => '<button class="chip plain" data-s="t" data-p="' + esc(p) + '" aria-pressed="false">' + esc(p) + '</button>').join('') +
          '</div><button class="btn sm" data-s="ok" style="width:100%">Drinken!</button>', (v, b, close, el) => {
          if (v === 't') { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); D.sfx.tap(); }
          if (v === 'ok') {
            const ps = [...el.querySelectorAll('[aria-pressed="true"]')].map(x => x.dataset.p);
            ps.forEach(p => D.drink(p, 2)); close();
            if (ps.length) { D.sfx.bad(); D.toast(ps.join(', ') + ' drinken 2'); }
            next();
          }
        });
      },
      skip() { next(); }
    }
  };

  D.games.push({
    id: 'stem', name: 'Wie van ons', art: 'bliksem', min: 3, tag: 'nieuw · 3+ maten',
    desc: 'Eén vraag, aftellen, iedereen wijst tegelijk. Meeste vingers drinkt.',
    start() { S = { bag: D.bag(T.meest), n: 0, phase: 'vraag' }; next(); D.startGame(screen); }
  });
})(window.DMM);
