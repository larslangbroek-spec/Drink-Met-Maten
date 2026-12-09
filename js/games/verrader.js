/* VERRADER: iedereen krijgt hetzelfde geheime woord, behalve de verrader. Wie is het? */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T, X = window.DMM_EXTRA;
  let S;

  function newRound() {
    const n = D.players.length;
    S = Object.assign(S || { round: 0, bag: D.bag(X.woorden) }, { phase: 'deal' });
    S.round++;
    S.word = S.bag().text;
    S.spy = D.rnd(n);
    S.spies = [S.spy];
    if (n >= 7 && Math.random() < .35) { let k; do { k = D.rnd(n); } while (k === S.spy); S.spies.push(k); }
    S.start = D.rnd(n);
    const items = D.players.map((p, i) => ({
      name: p,
      cls: S.spies.includes(i) ? 'spy' : '',
      html: S.spies.includes(i)
        ? '<span class="lbl2">Jij bent</span><div class="word">DE VERRADER</div><small>Je kent het woord niet. Doe alsof. Luister goed naar de anderen.</small>'
        : '<span class="lbl2">Het woord is</span><div class="word">' + esc(S.word) + '</div><small>Noem straks één woord dat erbij past. Niet te duidelijk, de verrader luistert mee.</small>'
    }));
    D.secret('Verrader', items, () => { S.phase = 'talk'; D.startGame(screen); });
  }

  const screen = {
    help: '<h2>Verrader</h2><div class="howto">' + T.how.verrader + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const spyNames = S.spies.map(i => D.players[i]);
      if (S.phase === 'talk') {
        return D.bar('Verrader', { help: true }) + '<main><div class="turn">Ronde ' + S.round + '<b>' + esc(D.players[S.start]) + ' begint</b></div>' +
          D.art('masker').replace('viewBox', 'style="width:150px;height:150px;margin:0 auto;display:block" viewBox') +
          '<div class="msg">Iedereen zegt om de beurt <b>één woord</b> dat bij het geheime woord past. Twee rondjes. Daarna tellen jullie af en wijst iedereen de verrader aan' + (S.spies.length > 1 ? '. <b>Let op: er zijn er misschien twee.</b>' : '.') + '</div>' +
          '</main><div class="foot"><button class="btn" data-a="reveal">Iedereen heeft gewezen</button></div>';
      }
      if (S.phase === 'reveal') {
        return D.bar('Verrader', { help: true }) + '<main><div class="turn">' + (spyNames.length > 1 ? 'De verraders waren' : 'De verrader was') + '<b>' + spyNames.map(esc).join(' en ') + '</b></div>' +
          '<div class="secret in"><span class="lbl2">Het woord was</span><div class="word">' + esc(S.word) + '</div></div>' +
          '<div class="msg">Had de groep de verrader te pakken?</div></main>' +
          '<div class="foot"><button class="btn alt" data-a="esc">Ontsnapt</button><button class="btn" data-a="caught">Gepakt</button></div>';
      }
      return D.bar('Verrader', { help: true }) + '<main><div class="turn">Uitslag<b>' + S.result.title + '</b></div><div class="msg ' + S.result.cls + ' pop">' + S.result.txt + '</div>' +
        '</main><div class="foot"><button class="btn ghost" data-a="home">Stoppen</button><button class="btn" data-a="again">Nieuwe ronde</button></div>';
    },
    a: {
      reveal() { S.phase = 'reveal'; D.sfx.boom(); D.vibe([100, 50, 100]); D.redraw(); },
      caught() {
        const sp = S.spies.map(i => D.players[i]);
        sp.forEach(p => D.drink(p, 4));
        S.result = { title: 'Gepakt!', cls: 'good', txt: sp.map(esc).join(' en ') + ' drinkt <b>4</b>. Laatste kans: raadt de verrader nu het woord, dan drinkt de rest alsnog 2.' };
        S.phase = 'done'; D.sfx.win(); D.redraw();
      },
      esc() {
        const sp = S.spies.map(i => D.players[i]);
        D.players.forEach(p => { if (!sp.includes(p)) D.drink(p, 2); });
        S.result = { title: 'Ontsnapt!', cls: 'bad', txt: 'Iedereen behalve ' + sp.map(esc).join(' en ') + ' drinkt <b>2</b>. En de verrader deelt er nog 4 uit.' };
        S.phase = 'done'; D.sfx.bad(); D.redraw();
      },
      again() { newRound(); }
    }
  };

  D.games.push({
    id: 'verrader', name: 'Verrader', art: 'masker', min: 3, tag: '3+ maten',
    desc: 'Iedereen kent het geheime woord, behalve de verrader. Praat, verdenk, wijs. Wie fout zit, drinkt.',
    start() { S = null; newRound(); D.firstHelp(screen); }
  });
})(window.DMM);
