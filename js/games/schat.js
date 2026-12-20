/* SCHATTEN MET INZET: iedereen schat stiekem, daarna wed je op wie het dichtst bij zit. */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;
  const VRAGEN = 10;
  let S;

  /* '1.200' en '1 200' zijn duizendtallen, '9,58' en '9.58' zijn kommagetallen */
  function parse(s) {
    s = String(s || '').replace(/\s/g, '').replace(/[^\d,.\-]/g, '');
    if (!s) return NaN;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return parseFloat(s);
  }
  /* getal tonen zonder dat de extreme modus het verdubbelt */
  const fmt = v => v.toLocaleString('nl-NL', { maximumFractionDigits: 3 }) + '<!---->';
  const withUnit = v => fmt(v) + (S.q.unit ? ' ' + esc(S.q.unit) : '');

  function draw() {
    for (let t = 0; t < 25; t++) {
      const raw = S.bag().text, [q, a, unit] = raw.split('|');
      const live = a === '?' || a === '#sipsA' || q.includes('{A}');
      if (live && D.players.length < 3) continue;
      const who = live ? D.who(1)[0] : null;
      let ans = null;
      if (a === '#sips') ans = D.totalSips();
      else if (a === '#sipsA') ans = D.sips[who] || 0;
      else if (a !== '?') ans = parse(a);
      return { text: q.replace(/\{A\}/g, who || ''), ans, unit: unit || '', live, who, ask: a === '?' };
    }
    return draw();
  }

  function next() {
    if (S.n >= VRAGEN) return finish();
    S.n++;
    S.q = draw();
    S.guessers = D.players.filter(p => p !== S.q.who);
    S.guesses = {}; S.bets = {}; S.gi = 0; S.bi = 0; S.open = false; S.sel = null; S.stake = 2;
    S.phase = 'vraag';
    D.sfx.flip(); D.redraw();
  }

  function settle() {
    const ans = S.q.ans, d = {};
    S.guessers.forEach(p => d[p] = Math.abs(S.guesses[p] - ans));
    const min = Math.min(...Object.values(d)), max = Math.max(...Object.values(d));
    const best = S.guessers.filter(p => d[p] === min);
    const worst = max > min ? S.guessers.filter(p => d[p] === max) : [];
    best.forEach(p => S.score[p] = (S.score[p] || 0) + 1);
    const lines = [];
    S.guessers.forEach(b => {
      const bet = S.bets[b];
      if (!bet) return;
      if (best.includes(bet.on)) lines.push({ p: b, good: true, t: 'gokte goed op ' + esc(bet.on) + ' en deelt ' + bet.n * 2 + ' uit' });
      else { D.drink(b, bet.n); lines.push({ p: b, good: false, t: 'gokte op ' + esc(bet.on) + ' en drinkt ' + bet.n }); }
    });
    worst.forEach(p => D.drink(p, 2));
    S.res = { d, best, worst, lines };
    S.phase = 'uitslag';
    if (best.length) { D.sfx.win(); D.vibe([60, 40, 120]); }
    D.redraw();
  }

  function finish() {
    const ps = Object.keys(S.score).sort((a, b) => S.score[b] - S.score[a]);
    const top = ps[0];
    const body = top
      ? '<div class="msg good"><b>Beste schatter: ' + esc(top) + '</b><br>' + S.score[top] + ' van de ' + VRAGEN + ' keer het dichtst bij.</div>'
      : '<div class="msg">Niemand zat ooit het dichtst bij. Knap.</div>';
    D.confetti();
    D.endScreen('Schatten', body, () => { start(); });
  }

  const qCard = () => '<div class="coaster in t-stem" aria-live="polite"><span class="k">Vraag ' + S.n + ' van ' + VRAGEN + '</span>' +
    '<div class="q' + (S.q.text.length > 80 ? ' xl' : S.q.text.length > 55 ? ' long' : '') + '">' + esc(S.q.text) + '</div>' +
    (S.q.live ? '<div class="n">' + esc(S.q.who) + ' schat niet mee</div>' : '') + '</div>';

  const screen = {
    help: '<h2>Schatten met inzet</h2><div class="howto">' + T.how.schat + '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>',
    html() {
      const bar = D.bar('Schatten', { help: true });
      const ph = S.phase;
      if (ph === 'vraag') {
        return bar + '<main>' + qCard() + '<div class="msg">Iedereen typt stiekem een schatting. Daarna wed je op wie het dichtst bij zit.</div></main>' +
          '<div class="foot"><button class="btn ghost" data-a="skip">Andere vraag</button><button class="btn" data-a="go">Schatten</button></div>';
      }
      if (ph === 'schat') {
        const p = S.guessers[S.gi];
        if (!S.open) {
          return bar + '<main><div class="turn">Geef de telefoon aan<b>' + esc(p) + '</b></div><div class="secret closed">' + D.art('slot') +
            '<p>Niet spieken. Alleen ' + esc(p) + ' kijkt.</p></div><div class="note">' + (S.gi + 1) + ' van ' + S.guessers.length + '</div></main>' +
            '<div class="foot"><button class="btn" data-a="show">Ik ben ' + esc(p) + '</button></div>';
        }
        return bar + '<main><div class="turn">Schatting van<b>' + esc(p) + '</b></div>' +
          '<div class="secret"><span class="lbl2">Vraag ' + S.n + '</span><div class="mis">' + esc(S.q.text) + '</div>' +
          '<form id="numf" class="addrow" style="width:100%" autocomplete="off"><input id="num" inputmode="decimal" enterkeyhint="done" placeholder="Jouw schatting" aria-label="Jouw schatting" style="color:var(--ink);background:#fff;border-color:#ccc">' +
          '</form>' + (S.q.unit ? '<small>in ' + esc(S.q.unit) + '</small>' : '') + '</div></main>' +
          '<div class="foot"><button class="btn alt" data-a="save">Opslaan en doorgeven</button></div>';
      }
      if (ph === 'inzet') {
        const b = S.guessers[S.bi];
        const sorted = S.guessers.slice().sort((x, y) => S.guesses[x] - S.guesses[y]);
        return bar + '<main><div class="turn">Inzet van<b>' + esc(b) + '</b></div>' +
          '<div class="note" style="margin:-6px 0 0">' + esc(S.q.text) + '</div>' +
          '<div class="sec"><span>Wie zit het dichtst bij?</span></div><div class="list pickl">' +
          sorted.map(p => '<button data-a="sel" data-v="' + esc(p) + '" class="' + (S.sel === p ? 'cur' : '') + '"><b>' + esc(p) + '</b><span>' + withUnit(S.guesses[p]) + '</span></button>').join('') +
          '</div><div class="sec"><span>Hoeveel zet je in?</span></div><div class="seg">' +
          [1, 2, 3].map(n => '<button data-a="stake" data-v="' + n + '" aria-pressed="' + (S.stake === n) + '">' + n + '</button>').join('') + '</div>' +
          '<div class="note">' + (S.bi + 1) + ' van ' + S.guessers.length + '. Goed = je inzet dubbel uitdelen, fout = je inzet drinken.</div></main>' +
          '<div class="foot"><button class="btn" data-a="bet"' + (S.sel ? '' : ' disabled') + '>' + (S.sel ? 'Inzet op ' + esc(S.sel) : 'Kies eerst een maat') + '</button></div>';
      }
      if (ph === 'echt') {
        return bar + '<main><div class="turn">Het echte antwoord van<b>' + esc(S.q.who) + '</b></div>' +
          '<div class="msg">' + esc(S.q.text) + '<br><small>Moet het voorgedaan worden? Doe het nu. Typ daarna wat eruit kwam.</small></div>' +
          '<form id="numf" class="addrow" autocomplete="off"><input id="num" inputmode="decimal" enterkeyhint="done" placeholder="Echte antwoord" aria-label="Echte antwoord"></form></main>' +
          '<div class="foot"><button class="btn ghost" data-a="refuse">Wil niet zeggen</button><button class="btn" data-a="truth">Onthul</button></div>';
      }
      if (ph === 'weigert') {
        return bar + '<main><div class="turn">Geheimzinnig<b>' + esc(S.q.who) + ' drinkt 3</b></div><div class="msg bad">Geen antwoord, geen uitslag. Alle inzetten vervallen.</div></main>' +
          '<div class="foot"><button class="btn" data-a="next">Volgende vraag</button></div>';
      }
      // uitslag
      const r = S.res;
      const sorted = S.guessers.slice().sort((x, y) => r.d[x] - r.d[y]);
      return bar + '<main><div class="turn">Het antwoord is<b>' + withUnit(S.q.ans) + '</b></div>' +
        '<div class="list">' + sorted.map(p => '<div class="' + (r.best.includes(p) ? 'cur' : r.worst.includes(p) ? 'low' : '') + '"><b>' + esc(p) +
          (r.best.includes(p) ? ' · dichtst bij' : r.worst.includes(p) ? ' · drinkt 2' : '') + '</b><span>' + withUnit(S.guesses[p]) + '</span></div>').join('') + '</div>' +
        (r.lines.length ? '<div class="sec"><span>Inzetten</span></div><div class="rules">' + r.lines.map(l => '<div><b>' + esc(l.p) + '</b>' + l.t + '</div>').join('') + '</div>' : '') +
        '</main><div class="foot"><button class="btn" data-a="next">' + (S.n >= VRAGEN ? 'Naar de uitslag' : 'Volgende vraag') + '</button></div>';
    },
    after() {
      const f = document.getElementById('numf'), i = document.getElementById('num');
      if (f) f.addEventListener('submit', e => { e.preventDefault(); (S.phase === 'echt' ? screen.a.truth : screen.a.save)(); });
      if (i) setTimeout(() => i.focus(), 50);
    },
    a: {
      skip() { S.n--; next(); },
      go() { S.phase = 'schat'; S.gi = 0; S.open = false; D.sfx.tap(); D.redraw(); },
      show() { S.open = true; D.sfx.flip(); D.vibe(30); D.redraw(); },
      save() {
        const v = parse((document.getElementById('num') || {}).value);
        if (isNaN(v)) { D.toast('Typ een getal'); D.vibe(60); return; }
        S.guesses[S.guessers[S.gi]] = v;
        S.gi++; S.open = false; D.sfx.tap();
        if (S.gi >= S.guessers.length) { S.phase = 'inzet'; S.bi = 0; S.sel = null; S.stake = 2; D.sfx.flip(); }
        D.redraw();
      },
      sel(p) { S.sel = p; D.sfx.tap(); D.redraw(); },
      stake(n) { S.stake = +n; D.sfx.tap(); D.redraw(); },
      bet() {
        if (!S.sel) return;
        S.bets[S.guessers[S.bi]] = { on: S.sel, n: S.stake };
        S.bi++; S.sel = null; S.stake = 2; D.sfx.tap();
        if (S.bi >= S.guessers.length) {
          if (S.q.ans == null) { S.phase = 'echt'; D.redraw(); }
          else settle();
        } else D.redraw();
      },
      truth() {
        const v = parse((document.getElementById('num') || {}).value);
        if (isNaN(v)) { D.toast('Typ het echte antwoord'); D.vibe(60); return; }
        S.q.ans = v; settle();
      },
      refuse() { D.drink(S.q.who, 3); D.sfx.bad(); S.phase = 'weigert'; D.redraw(); },
      next() { next(); }
    }
  };

  function start() {
    S = { bag: D.bag(T.schat), n: 0, score: {} };
    next();
    D.startGame(screen);
  }

  D.games.push({
    id: 'schat', name: 'Schatten', art: 'schat', min: 2, tag: 'nieuw · gokken',
    desc: 'Iedereen schat stiekem. Daarna wed je slokken op wie het dichtst bij zit.',
    start
  });
})(window.DMM);
