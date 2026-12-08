/* SNELLE VINGERS: de minigames los te spelen */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  let S;
  const GAMES = [
    ['vinger', 'Vingerkiezer', 'Iedereen een vinger op het scherm. De app kiest wie er 2 drinkt.'],
    ['duel', 'Sneltik-duel', 'Twee maten, elk een helft. Wie in 5 seconden het vaakst tikt, wint.'],
    ['reactie', 'Reactie-duel', 'Tik als het scherm geel wordt. Te vroeg is verloren.']
  ];
  const pair = () => { S.pair = D.who(2); };

  const screen = {
    help: '<h2>Snelle Vingers</h2><div class="howto">' + T.how.vingers + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      return D.bar('Snelle Vingers', { help: true }) + '<main>' +
        '<div class="turn">Volgend duel<b>' + esc(S.pair[0]) + ' tegen ' + esc(S.pair[1]) + '</b></div>' +
        '<button class="btn ghost sm" data-a="pair">Andere maten</button>' +
        '<div class="games">' + GAMES.map(g => '<button class="game" data-a="play" data-v="' + g[0] + '">' + D.art(g[0] === 'vinger' ? 'hand' : g[0] === 'duel' ? 'tik' : 'bliksem') +
          '<div><b>' + g[1] + '</b><span>' + g[2] + '</span></div></button>').join('') + '</div></main>';
    },
    a: {
      pair() { pair(); D.sfx.flip(); D.redraw(); },
      play(v) {
        const again = () => { pair(); D.redraw(); };
        if (v === 'vinger') D.mini.vinger(2, () => D.redraw());
        else D.mini[v](S.pair[0], S.pair[1], again);
      }
    }
  };

  D.games.push({
    id: 'vingers', name: 'Snelle Vingers', art: 'tik', min: 2, tag: 'minigames',
    desc: 'Vingerkiezer, sneltik-duel en reactie-duel. Wie is het snelst?',
    start() { S = {}; pair(); D.startGame(screen); }
  });
})(window.DMM);
