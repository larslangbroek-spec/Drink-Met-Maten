/* DAT WEET JIJ NIET: quizvraag, iedereen wijst tegelijk de maat aan die het niet weet. Die moet antwoorden. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const VRAGEN = 12, TIJD = 10;
  let S, stop = null;

  /* naam in beeld; de lege opmerking houdt een cijfer in de naam buiten de extreme modus */
  const nm = p => '<b>' + esc(p) + '<!----></b>';
  const zin = (lijst, p) => esc(D.pick(lijst).replace(/\{A\}/g, p));
  function stopKlok() { if (stop) stop(); stop = null; }

  function draw() {
    /* elke vierde vraag gaat over een maat: die speelt de ronde niet mee en weet zelf het antwoord */
    const over = S.n % 4 === 0 ? D.who(1)[0] : null;
    const x = (over ? S.maat : S.bag)(), [q, a] = x.text.split('|');
    S.q = { q: over ? q.split('{A}').join(over) : q, a: a || '', over, level: x.level };
    S.wie = null; S.phase = 'vraag'; S.busy = false;
  }
  const mee = () => D.players.filter(p => p !== S.q.over);
  function next() {
    stopKlok();
    if (S.n >= VRAGEN) return finish();
    S.n++; draw();
    D.sfx.flip(); D.redraw();
  }

  /* meeste fouten; bij gelijk aantal wie het minst goed had */
  function domste() {
    const ps = Object.keys(S.fout).sort((a, b) => S.fout[b] - S.fout[a] || (S.goed[a] || 0) - (S.goed[b] || 0));
    return ps[0] || null;
  }
  function stand() {
    const p = domste();
    return p ? '<div class="note">Domste maat tot nu toe: <b>' + esc(p) + '</b>, ' + S.fout[p] + ' keer fout</div>' : '';
  }

  function kies(p) {
    S.wie = p; S.phase = 'antwoord'; S.over = TIJD;
    D.sfx.bad(); D.vibe([60, 40, 120]);
    stopKlok();
    stop = D.klok(TIJD, over => { S.over = over; D.klokZet(over, TIJD); }, () => { D.sfx.bad(); D.vibe(300); D.redraw(); });
    D.redraw(); D.klokZet(TIJD, TIJD);
  }

  function finish() {
    const p = domste(), slim = Object.keys(S.goed).filter(x => x !== p).sort((a, b) => S.goed[b] - S.goed[a])[0];
    const slimste = slim ? '<div class="msg good"><b>Zwaar onderschat: ' + esc(slim) + '</b><br>' + S.goed[slim] + ' keer aangewezen en toch goed.</div>' : '';
    if (!p) return D.endScreen('Dat weet jij niet', '<div class="msg good"><b>Niemand had iets fout</b><br>Volgende keer een moeilijkere vriendengroep.</div>' + slimste, start);
    D.sfx.win(); D.confetti();
    D.diplomaScreen('Dat weet jij niet', {
      naam: p, titel: 'de domste maat van de avond is', kop: 'Wist niet:', stempel: 'GEZAKT',
      regels: S.mis.filter(m => m.p === p).map(m => ({ vet: m.q, dun: m.over ? 'En dat noemt zich een vriend' : 'Antwoord: ' + m.a }))
    }, slimste, start);
  }

  const kaart = klein => '<div class="coaster in t-stem' + (klein ? ' mixc klein' : ' mixc groot') + '" aria-live="polite"><span class="k">' + (S.q.level === 'x' ? '18+ · ' : '') +
    'Vraag ' + S.n + ' van ' + VRAGEN + '</span><div class="q' + (S.q.q.length > 72 ? ' xl' : S.q.q.length > 48 ? ' long' : '') + '">' + esc(S.q.q) + '</div>' + (S.q.over ? '<div class="n">' + esc(S.q.over) + ' speelt niet mee</div>' : '') + '</div>';

  const screen = {
    help: D.uitleg('weet', 'Dat weet jij niet'),
    leave() { stopKlok(); },
    html() {
      const bar = D.bar('Dat weet jij niet', { help: true }), p = S.wie;
      if (S.phase === 'vraag') {
        return bar + '<main class="mid">' + kaart() + '<div class="msg">' + (S.q.over ? nm(S.q.over) + ' zegt nog niks. Wijs straks de maat aan die dit niet weet.' : 'Weet je het? <b>Hou je mond.</b> Wijs straks de maat aan die dit niet weet.') + '</div>' + stand() + '</main>' +
          '<div class="foot"><button class="btn ghost smal" data-a="skip">Andere<br>vraag</button><button class="btn hoog" data-a="wijs">3, 2, 1... wijzen!</button></div>';
      }
      if (S.phase === 'wie') {
        return bar + '<main class="mid">' + kaart(true) + '<div class="sec midden"><span>Wie kreeg de meeste vingers?</span></div><div class="chips stemnames">' +
          mee().map(x => '<button class="chip plain" data-a="wie" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div></main>' +
          '<div class="foot"><button class="btn ghost" data-a="wijs">Opnieuw wijzen</button><button class="btn alt" data-a="gelijk">Gelijkspel</button></div>';
      }
      if (S.phase === 'antwoord') {
        return bar + '<main class="mid"><div class="turn">Geef antwoord<b>' + esc(p) + '</b></div>' + kaart(true) +
          (S.over ? D.klokHtml(S.over, TIJD) : '<div class="msg bad"><b>Tijd!</b> Geen antwoord is ook fout.</div>') + '</main>' +
          '<div class="foot"><button class="btn hoog" data-a="toon">' + (S.q.over ? esc(S.q.over) + ', zeg het maar' : 'Toon het antwoord') + '</button></div>';
      }
      if (S.phase === 'oordeel') {
        return bar + '<main class="mid"><div class="note vraagje">' + esc(S.q.q) + '</div><div class="antw' + (S.q.a.length > 40 ? ' lang' : S.q.a.length > 18 || S.q.over ? ' mid' : '') + '">' + (S.q.over ? esc(S.q.over) + ' zegt nu het goede antwoord' : esc(S.q.a)) + '</div>' +
          '<div class="sec midden"><span>Had ' + esc(p) + ' het goed?</span></div></main>' +
          '<div class="foot"><button class="btn hoog" data-a="fout">Fout</button><button class="btn gold hoog" data-a="goed">Goed</button></div>';
      }
      if (S.phase === 'wijzers') {
        return bar + '<main class="mid"><div class="turn groot">Onderschat<b>' + esc(p) + ' wist het</b></div>' +
          '<div class="msg good">Iedereen die naar ' + nm(p) + ' wees, drinkt 2.</div>' +
          '<div class="sec"><span>Wees je iemand anders aan? Tik je naam uit.</span></div><div class="chips stemnames">' +
          mee().filter(x => x !== p).map(x => '<button class="chip plain" data-a="wijzer" data-v="' + esc(x) + '" aria-pressed="' + S.wijzers.includes(x) + '">' + esc(x) + '</button>').join('') + '</div>' +
          '<div class="note groot">' + S.zin + '</div></main>' +
          '<div class="foot"><button class="btn hoog" data-a="drink">' + (S.wijzers.length ? 'Drinken en door' : 'Niemand drinkt') + '</button></div>';
      }
      // fout
      return bar + '<main class="mid"><div class="turn groot">Fout<b>' + esc(p) + '<!----> drinkt 3</b></div><div class="msg bad">' + esc(S.q.q) + (S.q.over ? '' : '<br><b>' + esc(S.q.a) + '<!----></b>') + '</div>' +
        '<div class="note groot">' + S.zin + '</div>' + stand() + '</main>' +
        '<div class="foot"><button class="btn hoog" data-a="next">' + (S.n >= VRAGEN ? 'Naar het diploma' : 'Volgende vraag') + '</button></div>';
    },
    a: {
      skip() { if (S.busy) return; draw(); D.sfx.flip(); D.redraw(); },
      async wijs() {
        if (S.busy) return; S.busy = true;
        if (!await D.aftellen('Wijs!')) return;
        S.busy = false; S.phase = 'wie'; D.redraw();
      },
      wie(p) { if (!S.busy) kies(p); },
      gelijk() {
        if (S.busy) return;
        D.sheet('<h2>Gelijkspel</h2><p>Tik aan wie evenveel vingers kregen. De app kiest wie moet antwoorden.</p><div class="chips stemnames" style="margin-bottom:14px">' +
          mee().map(p => '<button class="chip plain" data-s="t" data-p="' + esc(p) + '" aria-pressed="false">' + esc(p) + '</button>').join('') +
          '</div><button class="btn sm" data-s="ok" style="width:100%">Kies voor ons</button>', (v, b, close, el) => {
          if (v === 't') { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); D.sfx.tap(); }
          if (v === 'ok') {
            const ps = [...el.querySelectorAll('[aria-pressed="true"]')].map(x => x.dataset.p);
            if (ps.length < 2) return D.toast('Tik minstens 2 namen aan');
            close(); kies(D.pick(ps));
          }
        });
      },
      toon() { stopKlok(); S.phase = 'oordeel'; D.sfx.flip(); D.redraw(); },
      fout() {
        const p = S.wie;
        S.fout[p] = (S.fout[p] || 0) + 1; S.mis.push({ p, q: S.q.q, a: S.q.a, over: S.q.over });
        S.zin = zin(T.weetfout, p); S.phase = 'fout';
        D.redraw(); D.drink(p, 3); D.sfx.bad(); D.vibe([100, 50, 300]);
      },
      goed() {
        const p = S.wie;
        S.goed[p] = (S.goed[p] || 0) + 1;
        S.wijzers = mee().filter(x => x !== p); S.zin = zin(T.weetgoed, p); S.phase = 'wijzers';
        D.sfx.win(); D.confetti(); D.redraw();
      },
      wijzer(p) {
        S.wijzers = S.wijzers.includes(p) ? S.wijzers.filter(x => x !== p) : S.wijzers.concat(p);
        D.sfx.tap(); D.redraw();
      },
      drink() { S.wijzers.forEach(p => D.drink(p, 2)); next(); },
      next() { next(); }
    }
  };

  function start() {
    stopKlok();
    S = { bag: D.bag(T.weet), maat: D.bag(T.weetmaat), n: 0, fout: {}, goed: {}, mis: [] };
    next();
    D.startGame(screen);
  }

  D.games.push({
    id: 'weet', name: 'Dat weet jij niet', art: 'weet', min: 3, tag: 'nieuw · wijzen',
    desc: 'Quizvraag. Wijs allemaal de maat aan die het niet weet. Die moet antwoorden.',
    start
  });
})(window.DMM);
