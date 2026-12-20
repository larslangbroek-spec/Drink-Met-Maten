/* DELEN OF STELEN: twee maten, één pot. Praten, beloven, en dan stiekem kiezen. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const PRAAT = 30;
  let S, timer = null;

  /* getal in beeld, al omgerekend voor de extreme modus */
  const potN = () => D.x(S.pot) + '<!---->';
  function stopTimer() { clearInterval(timer); timer = null; }

  function newRound() {
    stopTimer();
    S.round++;
    S.duo = D.who(2);
    /* meestal 2-6, soms een vette pot */
    S.pot = Math.random() < .25 ? 7 + D.rnd(4) : 2 + D.rnd(5);
    S.pick = {}; S.ci = 0; S.open = false; S.left = PRAAT;
    S.phase = 'intro';
    D.sfx.flip(); D.redraw();
  }

  function rep(p) {
    const r = S.rep[p];
    if (!r || !(r.d + r.s)) return 'nog nooit gekozen';
    return r.s ? r.s + 'x gestolen, ' + r.d + 'x gedeeld' : r.d + 'x gedeeld, nooit gestolen';
  }

  async function reveal() {
    S.phase = 'spanning'; D.redraw();
    const o = document.createElement('div'); o.className = 'countdown'; document.body.appendChild(o);
    for (const t of ['3', '2', '1']) { o.innerHTML = '<b>' + t + '</b>'; D.sfx.tick(); D.vibe(40); await D.sleep(700); }
    o.remove();
    const [a, b] = S.duo, pa = S.pick[a], pb = S.pick[b], half = Math.ceil(S.pot / 2);
    [a, b].forEach(p => { S.rep[p] = S.rep[p] || { d: 0, s: 0 }; S.rep[p][S.pick[p] === 'stelen' ? 's' : 'd']++; });
    let title, txt, cls;
    if (pa === 'delen' && pb === 'delen') {
      title = 'Allebei delen'; cls = 'good';
      txt = esc(a) + ' en ' + esc(b) + ' delen allebei ' + half + ' uit. Eerlijk duurt het langst.';
      D.sfx.win(); D.confetti();
    } else if (pa === 'stelen' && pb === 'stelen') {
      title = 'Allebei stelen'; cls = 'bad';
      txt = 'Hebberig. ' + esc(a) + ' en ' + esc(b) + ' drinken allebei ' + S.pot + '.';
      D.drink(a, S.pot); D.drink(b, S.pot); D.sfx.boom(); D.vibe([200, 80, 200]);
    } else {
      const dief = pa === 'stelen' ? a : b, slachtoffer = dief === a ? b : a;
      title = esc(dief) + ' steelt!'; cls = 'bad';
      txt = esc(dief) + ' deelt ' + S.pot + ' uit. ' + esc(slachtoffer) + ' vertrouwde het en drinkt ' + S.pot + '.';
      D.drink(slachtoffer, S.pot); D.sfx.bad(); D.vibe([100, 50, 300]);
    }
    S.res = { title, txt, cls };
    S.phase = 'uitslag'; D.redraw();
  }

  const choiceBtns = '<div class="dos"><button class="dos-d" data-a="kies" data-v="delen">DELEN</button><button class="dos-s" data-a="kies" data-v="stelen">STELEN</button></div>';

  const screen = {
    help: '<h2>Delen of Stelen</h2><div class="howto">' + T.how.deel + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    leave() { stopTimer(); },
    html() {
      const bar = D.bar('Delen of Stelen', { help: true }), [a, b] = S.duo;
      if (S.phase === 'intro' || S.phase === 'praat') {
        const praat = S.phase === 'praat';
        return bar + '<main><div class="turn">Ronde ' + S.round + '<b>' + esc(a) + ' en ' + esc(b) + '</b></div>' +
          '<div class="pot in"><small>In de pot</small><b>' + potN() + '</b><span>slokken</span></div>' +
          '<div class="list"><div><b>' + esc(a) + '</b><span class="rep">' + rep(a) + '</span></div><div><b>' + esc(b) + '</b><span class="rep">' + rep(b) + '</span></div></div>' +
          (praat ? '<div class="big" id="left">' + S.left + '</div>' : '<div class="msg">Jullie krijgen ' + PRAAT + ' seconden om elkaar te overtuigen. Beloven mag. Liegen ook.</div>') +
          '</main><div class="foot">' + (praat ? '<button class="btn" data-a="kiezen">Klaar met praten</button>' : '<button class="btn ghost" data-a="other">Andere twee</button><button class="btn" data-a="praat">Praten!</button>') + '</div>';
      }
      if (S.phase === 'kies') {
        const p = S.duo[S.ci];
        if (!S.open) {
          return bar + '<main><div class="turn">Geef de telefoon aan<b>' + esc(p) + '</b></div><div class="secret closed">' + D.art('slot') +
            '<p>Niet spieken. Alleen ' + esc(p) + ' kijkt.</p></div></main><div class="foot"><button class="btn" data-a="show">Ik ben ' + esc(p) + '</button></div>';
        }
        return bar + '<main><div class="turn">Wat doe je,<b>' + esc(p) + '?</b></div><div class="msg">Pot: <b>' + potN() + '</b>. Kies stiekem en geef de telefoon terug.</div>' + choiceBtns + '</main>';
      }
      if (S.phase === 'klaar') {
        return bar + '<main><div class="turn">Beide keuzes zijn binnen<b>Spanning...</b></div>' +
          '<div class="pot"><small>In de pot</small><b>' + potN() + '</b><span>slokken</span></div>' +
          '<div class="msg">Leg de telefoon midden op tafel. Iedereen kijkt mee.</div></main>' +
          '<div class="foot"><button class="btn gold" data-a="reveal">Onthullen</button></div>';
      }
      if (S.phase === 'spanning') return bar + '<main></main>';
      return bar + '<main><div class="turn">Uitslag<b>' + S.res.title + '</b></div>' +
        '<div class="duo">' + S.duo.map(p => '<div class="' + (S.pick[p] === 'stelen' ? 's' : 'd') + ' pop"><small>' + esc(p) + '</small><b>' + S.pick[p].toUpperCase() + '</b></div>').join('') + '</div>' +
        '<div class="msg ' + S.res.cls + '">' + S.res.txt + '</div></main>' +
        '<div class="foot"><button class="btn ghost" data-a="home">Stoppen</button><button class="btn" data-a="again">Volgende ronde</button></div>';
    },
    a: {
      other() { S.round--; newRound(); },
      praat() {
        S.phase = 'praat'; S.left = PRAAT; D.sfx.go(); D.redraw();
        stopTimer();
        timer = setInterval(() => {
          S.left--;
          const el = document.getElementById('left');
          if (el) el.textContent = S.left;
          if (S.left <= 5 && S.left > 0) { D.sfx.tick(true); D.vibe(30); }
          if (S.left <= 0) { stopTimer(); D.sfx.go(); D.vibe([80, 40, 80]); screen.a.kiezen(); }
        }, 1000);
      },
      kiezen() { stopTimer(); S.phase = 'kies'; S.ci = 0; S.open = false; D.redraw(); },
      show() { S.open = true; D.sfx.flip(); D.vibe(30); D.redraw(); },
      kies(v) {
        S.pick[S.duo[S.ci]] = v; S.ci++; S.open = false; D.sfx.tap(); D.vibe(30);
        S.phase = S.ci >= 2 ? 'klaar' : 'kies';
        D.redraw();
      },
      reveal() { reveal(); },
      again() { newRound(); }
    }
  };

  D.games.push({
    id: 'deel', name: 'Delen of Stelen', art: 'deel', min: 2, tag: 'nieuw · vertrouwen',
    desc: 'Twee maten, één pot slokken. Praten, beloven, en dan stiekem delen of stelen.',
    start() { S = { round: 0, rep: {} }; newRound(); D.startGame(screen); }
  });
})(window.DMM);
