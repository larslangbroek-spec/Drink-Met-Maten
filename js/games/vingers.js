/* VINGERKIEZER: iedereen een vinger op het scherm, de app kiest de pechvogel */
(function (D) {
  'use strict';
  const T = D.T;
  const STRAF = [[1, '1 slok'], [2, '2 slokken'], [3, '3 slokken'], [5, '5 slokken'], [0, 'Shotje']];
  let S;

  const screen = {
    help: '<h2>Vingerkiezer</h2><div class="howto">' + T.how.vingers + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      return D.bar('Vingerkiezer', { help: true }) + '<main>' +
        '<div class="turn">Iedereen een vinger op het scherm<b>Wie is de pechvogel?</b></div>' +
        '<div style="display:grid;place-items:center;padding:10px 0">' + D.art('hand').replace('viewBox', 'style="width:150px;height:150px" viewBox') + '</div>' +
        '<div class="sec"><span>Straf</span></div><div class="seg" style="grid-template-columns:repeat(5,minmax(0,1fr))">' +
        STRAF.map(([n, l]) => '<button data-a="straf" data-v="' + n + '" aria-pressed="' + (S.n === n) + '">' + l.replace(' ', '<small>') + (l.includes(' ') ? '</small>' : '') + '</button>').join('') + '</div>' +
        (S.rounds ? '<div class="msg">' + D.plural(S.rounds, 'pechvogel', 'pechvogels') + ' gekozen deze ronde.</div>' : '') +
        '</main><div class="foot"><button class="btn" data-a="go" style="min-height:72px;font-size:22px">Vingers erop!</button></div>';
    },
    a: {
      straf(v) { S.n = +v; D.store.set('vingerStraf', S.n); D.sfx.tap(); D.redraw(); },
      go() { D.mini.vinger(S.n, () => { S.rounds++; D.redraw(); }); }
    }
  };

  D.games.push({
    id: 'vingers', name: 'Vingerkiezer', art: 'hand', min: 0, tag: 'iedereen tegelijk',
    desc: 'Iedereen een vinger op het scherm. De app kiest wie er moet drinken.',
    start() { S = { n: D.store.get('vingerStraf', 2), rounds: 0 }; D.startGame(screen); }
  });
})(window.DMM);
