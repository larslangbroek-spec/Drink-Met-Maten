/* GEHEIME MISSIES: ieder krijgt stiekem een missie. Gelukt? Uitdelen. Betrapt? Drinken. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, X = window.DMM_EXTRA;
  let S;

  function mission(p) {
    const other = D.who(1, [p])[0] || p;
    return S.bag().text.replace(/\{B\}/g, other);
  }
  const card = (p, m) => ({ name: p, html: '<span class="lbl2">Jouw geheime missie</span><div class="mis">' + esc(m) + '</div><small>Gelukt? Meld het en deel 4 uit. Iemand raadt je missie? Dan drink jij 3.</small>' });

  function start() {
    S = { bag: D.bag(X.missies), m: {}, pts: {}, caught: {} };
    D.players.forEach(p => { S.m[p] = mission(p); S.pts[p] = 0; S.caught[p] = 0; });
    D.secret('Geheime Missies', D.players.map(p => card(p, S.m[p])), () => D.startGame(screen));
    D.firstHelp(screen);
  }

  function resolve(i, ok) {
    const p = D.players[i], old = S.m[p];
    D.sheet('<h2>' + (ok ? esc(p) + ' is geslaagd!' : esc(p) + ' is betrapt!') + '</h2><p style="color:var(--ivory2);font-size:19px">De missie was: <b>' + esc(old) + '</b></p><p>' +
      (ok ? esc(p) + ' deelt 4 slokken uit.' : esc(p) + ' drinkt 3.') + ' Daarna krijgt ' + esc(p) + ' stiekem een nieuwe missie.</p>' +
      '<div class="row"><button class="btn ghost" data-s="close">Oeps, terug</button><button class="btn" data-s="go">Nieuwe missie</button></div>', (v, b, close) => {
        close();
        if (ok) { S.pts[p]++; D.sfx.win(); } else { S.caught[p]++; D.drink(p, 3); D.sfx.bad(); }
        S.m[p] = mission(p);
        D.secret('Geheime Missies', [card(p, S.m[p])], () => D.show(screen));
      });
  }

  const screen = {
    game: true,
    help: '<h2>Geheime Missies</h2><div class="howto">' + T.how.missies + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const best = Math.max(...D.players.map(p => S.pts[p]));
      return D.bar('Geheime Missies', { help: true }) + '<main>' +
        '<div class="msg">Iedereen heeft een geheime missie. Speel gewoon verder, praat, drink. Denk je dat je iemands missie doorhebt? Zeg het hardop.</div>' +
        '<div class="mlist">' + D.players.map((p, i) => '<div><div class="top"><b>' + esc(p) + (best > 0 && S.pts[p] === best ? ' ★' : '') + '</b><span>' + D.plural(S.pts[p], 'missie', 'missies') + ' gelukt</span></div>' +
          '<div class="row"><button class="btn alt sm" data-a="no" data-v="' + i + '">Betrapt</button><button class="btn sm" data-a="ok" data-v="' + i + '">Gelukt</button></div></div>').join('') + '</div>' +
        '</main>';
    },
    a: {
      ok(v) { resolve(+v, true); },
      no(v) { resolve(+v, false); }
    }
  };

  D.games.push({
    id: 'missies', name: 'Geheime Missies', art: 'missie', min: 3, tag: 'de hele avond',
    desc: 'Ieder krijgt stiekem een missie, zoals "laat Joep banaan zeggen". Gelukt? Uitdelen. Betrapt? Drinken.',
    start
  });
})(window.DMM);
