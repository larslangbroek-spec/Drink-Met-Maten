/* BLUF OF BEWIJS: twee maten bieden tegen elkaar op hoeveel ze er kunnen noemen. Tot één zegt: bewijs het maar. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const RONDES = 8, TIJD = 20, MAX = 30, MAXSLOK = 5;
  let S, stop = null;

  const nm = p => '<b>' + esc(p) + '<!----></b>';
  function stopKlok() { if (stop) stop(); stop = null; }
  /* hoogste bod: bij een lijst die compleet is kun je niet meer noemen dan er zijn */
  const top = () => S.c.alle ? S.c.items.length : MAX;
  const aan = () => S.duo[S.beurt], ander = () => S.duo[1 - S.beurt];

  function trek() {
    const x = S.bag(), [naam, soort, items] = x.text.split('|');
    S.c = { naam, alle: soort === 'alle', items: items ? items.split(', ') : [], level: x.level };
  }
  function opnieuw() { S.phase = 'bod'; S.bod = 0; S.beurt = 0; S.v = 3; S.tel = 0; S.over = TIJD; S.busy = false; }
  function next() {
    stopKlok();
    if (S.n >= RONDES) return finish();
    S.n++; S.duo = D.who(2); trek(); opnieuw();
    D.sfx.flip(); D.redraw();
  }

  /* S.bieder moet het bewijzen, S.uitdager riep 'bewijs het maar' */
  function uitslag() {
    stopKlok();
    const tekort = Math.max(0, S.bod - S.tel);
    S.res = tekort ? { wie: S.bieder, n: Math.min(MAXSLOK, tekort), tekort } : { wie: S.uitdager, n: 3, tekort: 0 };
    S.hints = S.c.alle ? S.c.items : D.shuffle(S.c.items).slice(0, 6);
    S.phase = 'uitslag';
    D.redraw(); D.drink(S.res.wie, S.res.n);
    if (tekort) { D.sfx.bad(); D.vibe([100, 50, 300]); } else { D.sfx.win(); D.confetti(); D.vibe([60, 40, 120]); }
  }
  function telWeg(d) {
    S.tel = Math.max(0, S.tel + d);
    const el = document.getElementById('teln');
    if (el) { el.textContent = S.tel; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  }

  function finish() {
    const rang = {}, waar = {};
    S.log.forEach(l => {
      if (l.tekort) { const r = rang[l.p] = rang[l.p] || { x: 0, t: 0 }; r.x++; r.t += l.tekort; }
      else waar[l.p] = (waar[l.p] || 0) + 1;
    });
    const b = Object.keys(rang).sort((x, y) => rang[y].t - rang[x].t || rang[y].x - rang[x].x)[0];
    const w = Object.keys(waar).filter(p => p !== b).sort((x, y) => waar[y] - waar[x])[0];
    const woord = w ? '<div class="msg good"><b>Houdt woord: ' + esc(w) + '</b><br>' + D.plural(waar[w], 'bod', 'keer een bod') + ' waargemaakt.</div>' : '';
    if (!b) return D.endScreen('Bluf of Bewijs', '<div class="msg good"><b>Niemand heeft gebluft</b><br>Jullie bieden veel te laag.</div>' + woord, start);
    D.sfx.win(); D.confetti();
    D.diplomaScreen('Bluf of Bewijs', {
      naam: b, titel: 'de grootste bluffer van de avond is', kop: 'Riep dit echt:', stempel: 'GEBLUFT',
      regels: S.log.filter(l => l.p === b && l.tekort).sort((x, y) => y.tekort - x.tekort).map(l => ({ vet: l.c, dun: 'Riep ' + l.bod + ', noemde er ' + l.tel }))
    }, woord, start);
  }

  const kaart = () => '<div class="coaster in mixc klein laag" aria-live="polite"><span class="k">' + (S.c.level === 'x' ? '18+ · ' : '') + 'Ronde ' + S.n + ' van ' + RONDES + '</span>' +
    '<div class="q' + (S.c.naam.length > 48 ? ' long' : ' kort') + '">' + esc(S.c.naam) + '</div>' + (S.c.alle ? '<div class="n">Er zijn er ' + S.c.items.length + '</div>' : '') + '</div>';
  const stepper = (id, min, max, a) => '<div class="bieden"><button data-a="' + a + '" data-v="-1" aria-label="Eén minder"' + (S[id] <= min ? ' disabled' : '') + '>−</button><b>' + S[id] +
    '</b><button data-a="' + a + '" data-v="1" aria-label="Eén meer"' + (S[id] >= max ? ' disabled' : '') + '>+</button></div>';

  const screen = {
    help: D.uitleg('bluf', 'Bluf of Bewijs'),
    leave() { stopKlok(); },
    html() {
      const bar = D.bar('Bluf of Bewijs', { help: true });
      if (S.phase === 'bod') {
        const vol = S.bod >= top();
        return bar + '<main class="mid"><div class="turn">' + (S.bod ? esc(ander()) + ' zegt: ik noem er ' + S.bod + '<!---->' : esc(aan()) + ' tegen ' + esc(ander())) + '<b>' +
          esc(aan()) + (S.bod ? ', jij?' : ' begint') + '</b></div>' + kaart() +
          (vol ? '<div class="msg">Hoger kan niet. Laat het maar zien.</div>'
            : '<div class="biedk"><span>' + (S.bod ? 'Ik noem er meer:' : 'Zoveel noem ik er in ' + TIJD + ' seconden:') + '</span>' + stepper('v', S.bod + 1, top(), 'stap') + '</div>') +
          (S.bod ? '' : '<div class="kleinrij"><button data-a="cat">Andere categorie</button><button data-a="duo">Andere maten</button></div>') + '</main>' +
          '<div class="foot">' + (vol ? '' : '<button class="btn alt hoog" data-a="bied">' + (S.bod ? 'Ik bied ' + S.v + '<!---->' : 'Dit is mijn bod') + '</button>') +
          (S.bod ? '<button class="btn hoog" data-a="bewijs">Bewijs het maar!</button>' : '') + '</div>';
      }
      if (S.phase === 'klaar') {
        return bar + '<main class="mid"><div class="turn">Bewijs het maar<b>' + esc(S.bieder) + ' noemt er ' + S.bod + '</b></div>' + kaart() +
          '<div class="msg">' + (D.players.length > 2 ? 'Geef de telefoon aan <b>een maat die telt</b>.' : nm(S.uitdager) + ' houdt de telefoon vast en telt.') + ' Bij elk goed antwoord tik je op de grote knop.</div></main>' +
          '<div class="foot"><button class="btn ghost smal" data-a="terug">Terug</button><button class="btn hoog" data-a="start">Start ' + TIJD + ' seconden</button></div>';
      }
      if (S.phase === 'tel') {
        return bar + '<main class="telm">' + D.klokHtml(S.over, TIJD) + '<div class="telq">' + esc(S.c.naam) + '</div>' +
          '<button class="telk" data-a="plus" aria-label="Goed antwoord erbij"><b id="teln">' + S.tel + '</b><span>van de ' + S.bod + '</span><small>Tik bij elk goed antwoord</small></button></main>' +
          '<div class="foot"><button class="btn ghost" data-a="min">Eentje terug</button></div>';
      }
      if (S.phase === 'check') {
        return bar + '<main class="mid"><div class="turn">Tijd!<b>' + esc(S.bieder) + ' noemde er</b></div>' + stepper('tel', 0, MAX, 'corr') +
          '<div class="msg">' + esc(S.c.naam) + '<br>Bod: <b>' + S.bod + '</b>. Telt een antwoord niet? De groep beslist.</div></main>' +
          '<div class="foot"><button class="btn hoog" data-a="klopt">Klopt</button></div>';
      }
      const r = S.res;
      return bar + '<main class="mid"><div class="turn groot">' + (r.tekort ? 'Gebluft: ' + S.tel + ' van de ' + S.bod : esc(S.bieder) + ' maakt het waar') + '<b>' + esc(r.wie) + '<!----> drinkt ' + r.n + '</b></div>' +
        '<div class="msg ' + (r.tekort ? 'bad' : 'good') + '">' + (r.tekort
          ? nm(S.bieder) + ' kwam er ' + r.tekort + '<!----> tekort' + (r.tekort > MAXSLOK ? '. Meer dan ' + MAXSLOK + '<!----> hoeft gelukkig niet.' : '.')
          : nm(S.uitdager) + ' geloofde het niet. Fout gegokt.') + '</div>' +
        (S.hints.length ? '<div class="sec midden"><span>' + (S.c.alle ? 'Dit zijn ze allemaal' : 'Dit had ook gekund') + '</span></div><div class="hints">' + S.hints.map(h => '<span>' + esc(h) + '</span>').join('') + '</div>' : '') +
        '</main><div class="foot"><button class="btn ghost smal" data-a="fix">Klopt niet</button><button class="btn hoog" data-a="next">' + (S.n >= RONDES ? 'Naar het diploma' : 'Volgende ronde') + '</button></div>';
    },
    a: {
      cat() { trek(); S.v = 3; D.sfx.flip(); D.redraw(); },
      duo() { S.duo = D.who(2); D.sfx.flip(); D.redraw(); },
      stap(d) { S.v = Math.min(top(), Math.max(S.bod + 1, S.v + +d)); D.sfx.tap(); D.redraw(); },
      bied() {
        S.bod = S.v; S.beurt = 1 - S.beurt; S.v = Math.min(top(), S.bod + 1);
        D.sfx.good(); D.vibe(30); D.redraw();
      },
      bewijs() { S.bieder = ander(); S.uitdager = aan(); S.phase = 'klaar'; D.sfx.go(); D.vibe([80, 40, 80]); D.redraw(); },
      terug() { if (S.busy) return; S.phase = 'bod'; D.sfx.tap(); D.redraw(); },
      async start() {
        if (S.busy) return; S.busy = true;
        if (!await D.aftellen('Noem!')) return;
        S.busy = false; S.phase = 'tel'; S.tel = 0; S.over = TIJD;
        stopKlok();
        stop = D.klok(TIJD, over => { S.over = over; D.klokZet(over, TIJD); }, () => { S.phase = 'check'; D.sfx.boom(); D.vibe(400); D.redraw(); });
        D.redraw(); D.klokZet(TIJD, TIJD);
      },
      plus() { telWeg(1); D.sfx.good(); D.vibe(25); if (S.tel >= S.bod) uitslag(); },
      min() { telWeg(-1); D.sfx.tap(); },
      corr(d) { S.tel = Math.min(MAX, Math.max(0, S.tel + +d)); D.sfx.tap(); D.redraw(); },
      klopt() { uitslag(); },
      /* de groep is het er niet mee eens: slokken terug en opnieuw tellen */
      fix() { D.drink(S.res.wie, -S.res.n); S.phase = 'check'; D.sfx.tap(); D.redraw(); },
      next() { S.log.push({ p: S.bieder, c: S.c.naam, bod: S.bod, tel: S.tel, tekort: S.res.tekort }); next(); }
    }
  };

  function start() {
    stopKlok();
    S = { bag: D.bag(T.bluf), n: 0, log: [] };
    next();
    D.startGame(screen);
  }

  D.games.push({
    id: 'bluf', name: 'Bluf of Bewijs', art: 'bluf', min: 2, tag: 'nieuw · opbieden',
    desc: 'Bied op hoeveel je er kunt noemen in 20 seconden. Wat je tekortkomt, drink je.',
    start
  });
})(window.DMM);
