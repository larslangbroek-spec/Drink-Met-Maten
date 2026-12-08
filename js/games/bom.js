/* DE BOM: noem iets uit de categorie en geef de telefoon door voor hij ontploft */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const LEN = { kort: [8, 22], normaal: [12, 40], lang: [25, 65] };
  let S, tick = null, fuse = null;

  function stop() { clearTimeout(tick); clearTimeout(fuse); tick = fuse = null; }

  function newGame() {
    stop();
    S = { phase: 'ready', len: D.store.get('bomLen', 'normaal'), bag: D.bag(T.bom), cat: '', holder: D.rnd(D.players.length), round: 0, sips: 3, passes: 0 };
    S.cat = S.bag().text;
  }

  function startRound() {
    S.phase = 'live'; S.passes = 0; S.round++;
    const [a, b] = LEN[S.len];
    const total = (a + Math.random() * (b - a)) * 1000, t0 = performance.now();
    D.redraw(); D.sfx.go(); D.vibe(60);
    const loop = () => {
      const left = total - (performance.now() - t0);
      if (left <= 0) return;
      const fast = left < 4000;
      D.sfx.tick(fast);
      const el = document.querySelector('.bomb'); if (el) el.style.animationDuration = (fast ? .2 : .5) + 's';
      tick = setTimeout(loop, Math.max(110, Math.min(650, left / 9)));
    };
    loop();
    fuse = setTimeout(explode, total);
  }

  function explode() {
    stop();
    const who = D.players[S.holder];
    S.phase = 'boom';
    D.drink(who, S.sips);
    D.sfx.boom(); D.vibe([400, 100, 400]);
    const o = document.createElement('div');
    o.className = 'boom';
    o.innerHTML = '<div><b>BOEM!</b><p>' + esc(who) + ' drinkt ' + S.sips + '</p><button class="btn gold" id="bomok" style="width:min(80vw,320px)">Volgende ronde</button></div>';
    document.body.appendChild(o);
    o.querySelector('#bomok').addEventListener('click', () => {
      o.remove(); S.phase = 'ready'; S.cat = S.bag().text; D.sfx.tap(); D.redraw();
    });
  }

  const screen = {
    help: '<h2>De Bom</h2><div class="howto">' + T.how.bom + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    leave() { stop(); document.querySelectorAll('.boom').forEach(x => x.remove()); },
    html() {
      const who = D.players[S.holder], next = D.players[(S.holder + 1) % D.players.length];
      if (S.phase === 'ready') {
        return D.bar('De Bom', { help: true }) + '<main>' +
          '<div class="turn">Categorie' + (S.round ? ' · ronde ' + (S.round + 1) : '') + '<b>' + esc(S.cat) + '</b></div>' +
          D.art('bomGroot') +
          '<div class="msg">' + esc(who) + ' begint. Wie de bom heeft als hij afgaat, drinkt <b>' + S.sips + '</b>.</div>' +
          '<div class="sec"><span>Lont</span></div><div class="seg">' + ['kort', 'normaal', 'lang'].map(k =>
            '<button data-a="len" data-v="' + k + '" aria-pressed="' + (S.len === k) + '">' + k[0].toUpperCase() + k.slice(1) + '<small>' + LEN[k][0] + '-' + LEN[k][1] + ' sec</small></button>').join('') + '</div>' +
          '</main><div class="foot"><button class="btn ghost" data-a="skip">Andere</button><button class="btn" data-a="go">Start de bom</button></div>';
      }
      return D.bar('De Bom', { help: true }) + '<main>' +
        '<div class="turn">' + esc(S.cat) + '<b>' + esc(who) + ' heeft de bom</b></div>' +
        D.art('bomGroot').replace('class="bomb"', 'class="bomb tick"') +
        '<div class="msg">Noem iets en geef door. Herhalen of stokken? Hij blijft bij jou.</div>' +
        '</main><div class="foot"><button class="btn" data-a="pass" style="min-height:84px;font-size:24px">Door naar ' + esc(next) + '</button></div>';
    },
    after() { if (S.phase === 'live') { const el = document.querySelector('.bomb'); if (el) el.style.animationDuration = '.5s'; } },
    a: {
      len(v) { S.len = v; D.store.set('bomLen', v); D.sfx.tap(); D.redraw(); },
      skip() { S.cat = S.bag().text; D.sfx.flip(); D.redraw(); },
      go() { startRound(); },
      pass() {
        if (S.phase !== 'live') return;
        const now = performance.now(); if (now - (S.lastPass || 0) < 350) return; S.lastPass = now;
        S.holder = (S.holder + 1) % D.players.length; S.passes++;
        D.sfx.flip(); D.vibe(25);
        const b = document.querySelector('.turn b'), n = document.querySelector('[data-a=pass]');
        if (b) b.textContent = D.players[S.holder] + ' heeft de bom';
        if (n) n.textContent = 'Door naar ' + D.players[(S.holder + 1) % D.players.length];
      }
    }
  };

  D.games.push({
    id: 'bom', name: 'De Bom', art: 'bom', min: 2, tag: 'doorgeven',
    desc: 'Noem iets uit de categorie en geef de telefoon snel door. Wie hem heeft als hij ontploft, drinkt.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
