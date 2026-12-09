/* DE BOM: geef de telefoon door voor hij ontploft.
   Doorgeven: "geef de bom aan wie als eerste..." (je kiest een naam).
   Categorieën: noem iets en geef door aan de volgende. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const LEN = { kort: [10, 25], normaal: [15, 45], lang: [30, 70] };
  let S, tick = null, fuse = null;

  function stop() { clearTimeout(tick); clearTimeout(fuse); tick = fuse = null; }

  function newGame() {
    stop();
    S = {
      phase: 'ready', len: D.store.get('bomLen', 'normaal'), kind: D.store.get('bomKind', 'wie'),
      catBag: D.bag(T.bom), wieBag: D.bag(T.bomwie), cat: '', q: '', holder: D.rnd(D.players.length), round: 0, sips: 3, last: 0
    };
    S.cat = S.catBag().text;
  }
  const nextQ = () => { S.q = S.wieBag().text; };

  function startRound() {
    S.phase = 'live'; S.round++;
    if (S.kind === 'wie') nextQ();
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
    o.innerHTML = '<div><b>BOEM!</b><p>' + esc(who) + ' drinkt ' + D.x(S.sips) + '</p><button class="btn gold" id="bomok" style="width:min(80vw,320px)">Volgende ronde</button></div>';
    document.body.appendChild(o);
    o.querySelector('#bomok').addEventListener('click', () => {
      o.remove(); S.phase = 'ready'; S.cat = S.catBag().text; D.sfx.tap(); D.redraw();
    });
  }

  function passTo(i) {
    if (S.phase !== 'live') return;
    const now = performance.now(); if (now - S.last < 350) return; S.last = now;
    S.holder = i;
    D.sfx.flip(); D.vibe(25);
    if (S.kind === 'wie') { nextQ(); D.redraw(); return; }
    const b = document.querySelector('.turn b'), n = document.querySelector('[data-a=pass]');
    if (b) b.textContent = D.players[S.holder] + ' heeft de bom';
    if (n) n.textContent = 'Door naar ' + D.players[(S.holder + 1) % D.players.length];
  }

  const screen = {
    help: '<h2>De Bom</h2><div class="howto">' + T.how.bom + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    leave() { stop(); document.querySelectorAll('.boom').forEach(x => x.remove()); },
    html() {
      const who = D.players[S.holder], next = D.players[(S.holder + 1) % D.players.length];
      if (S.phase === 'ready') {
        return D.bar('De Bom', { help: true }) + '<main>' +
          '<div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))">' +
          '<button data-a="kind" data-v="wie" aria-pressed="' + (S.kind === 'wie') + '">Doorgeven<small>geef aan wie als eerste...</small></button>' +
          '<button data-a="kind" data-v="cat" aria-pressed="' + (S.kind === 'cat') + '">Categorieën<small>noem iets en geef door</small></button></div>' +
          (S.kind === 'cat' ? '<div class="turn">Categorie<b>' + esc(S.cat) + '</b></div>' : '<div class="turn">' + (S.round ? 'Ronde ' + (S.round + 1) : 'Klaar?') + '<b>' + esc(who) + ' begint</b></div>') +
          D.art('bomGroot') +
          '<div class="msg">Wie de bom heeft als hij afgaat, drinkt <b>' + S.sips + '</b>.</div>' +
          '<div class="sec"><span>Lont</span></div><div class="seg">' + ['kort', 'normaal', 'lang'].map(k =>
            '<button data-a="len" data-v="' + k + '" aria-pressed="' + (S.len === k) + '">' + k[0].toUpperCase() + k.slice(1) + '<small>' + LEN[k][0] + '-' + LEN[k][1] + ' sec</small></button>').join('') + '</div>' +
          '</main><div class="foot">' + (S.kind === 'cat' ? '<button class="btn ghost" data-a="skip">Andere</button>' : '') + '<button class="btn" data-a="go">Start de bom</button></div>';
      }
      if (S.kind === 'wie') {
        return D.bar('De Bom', { help: true }) + '<main>' +
          '<div class="turn">' + esc(who) + ' heeft de bom<b class="pop">Geef hem aan wie ' + esc(S.q) + '</b></div>' +
          D.art('bomGroot').replace('class="bomb"', 'class="bomb tick small"') +
          '<div class="names">' + D.players.map((p, i) => i === S.holder ? '' : '<button class="btn alt" data-a="to" data-v="' + i + '">' + esc(p) + '</button>').join('') + '</div></main>';
      }
      return D.bar('De Bom', { help: true }) + '<main>' +
        '<div class="turn">' + esc(S.cat) + '<b>' + esc(who) + ' heeft de bom</b></div>' +
        D.art('bomGroot').replace('class="bomb"', 'class="bomb tick"') +
        '<div class="msg">Noem iets en geef door. Herhalen of stokken? Hij blijft bij jou.</div>' +
        '</main><div class="foot"><button class="btn" data-a="pass" style="min-height:84px;font-size:24px">Door naar ' + esc(next) + '</button></div>';
    },
    a: {
      len(v) { S.len = v; D.store.set('bomLen', v); D.sfx.tap(); D.redraw(); },
      kind(v) { S.kind = v; D.store.set('bomKind', v); D.sfx.tap(); D.redraw(); },
      skip() { S.cat = S.catBag().text; D.sfx.flip(); D.redraw(); },
      go() { startRound(); },
      pass() { passTo((S.holder + 1) % D.players.length); },
      to(v) { passTo(+v); }
    }
  };

  D.games.push({
    id: 'bom', name: 'De Bom', art: 'bom', min: 2, tag: 'doorgeven',
    desc: 'Geef de bom aan wie als eerste kaal wordt, vreemdgaat of kotst. Wie hem heeft als hij ontploft, drinkt.',
    start() { newGame(); D.startGame(screen); }
  });
})(window.DMM);
