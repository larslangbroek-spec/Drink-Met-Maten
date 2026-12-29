/* Lancering: 18+-check, nieuwe avond herkennen, uitslag met prijzen en delen als plaatje */
(function (D) {
  'use strict';
  const esc = D.esc, store = D.store;
  const NIGHT = 8 * 3600 * 1000; // na 8 uur niets doen begint een nieuwe avond

  /* ---------- 18+-scherm ---------- */
  const gate = {
    html() {
      return '<main class="gate"><h1 class="logo">Wie<em>drinkt</em></h1>' + D.art('viltje') +
        '<h2>Ben je 18 of ouder?</h2>' +
        '<p>Dit is een drankspel. Alleen voor 18+.</p>' +
        '<ul><li>Drink met mate. Water tussendoor telt ook.</li><li>Een opdracht weigeren mag altijd.</li><li>Nooit rijden na drinken.</li></ul>' +
        '</main><div class="foot"><button class="btn ghost" data-a="no">Nee</button><button class="btn" data-a="yes">Ja, ik ben 18+</button></div>';
    },
    a: {
      yes() { store.set('adult', Date.now()); D.sfx.good(); D.vibe(30); open(); },
      no() { D.sheet('<h2>Helaas</h2><p>Kom terug als je 18 bent. Tot die tijd: succes met school.</p><button class="btn sm" data-s="close" style="width:100%">Oké</button>'); }
    }
  };

  /* ---------- nieuwe avond: zelfde groep? ---------- */
  function newNight() {
    const last = store.get('lastSeen', 0);
    touch(true);
    if (!last || Date.now() - last < NIGHT || !D.players.length) return;
    store.set('seen', {}); // nieuwe avond: uitleg van elk spel weer één keer tonen
    const had = D.totalSips();
    D.sheet('<h2>Nieuwe avond!</h2><p>Zelfde groep als vorige keer?</p>' +
      '<div class="chips" style="margin-bottom:14px">' + D.players.map(p => '<span class="chip plain">' + esc(p) + '</span>').join('') + '</div>' +
      (had ? '<p>De slokkenteller begint weer bij nul.</p>' : '') +
      '<div class="row"><button class="btn ghost" data-s="new">Nieuwe groep</button><button class="btn" data-s="same">Zelfde groep</button></div>',
      (v, b, close) => {
        D.sips = {};
        if (v === 'new') D.players = [];
        D.saveAll(); close(); D.sfx.tap(); D.redraw();
        if (v === 'new') { const i = document.getElementById('pname'); if (i) i.focus(); }
      });
  }
  let lastTouch = 0;
  function touch(force) {
    const now = Date.now();
    if (force || now - lastTouch > 60000) { lastTouch = now; store.set('lastSeen', now); }
  }
  document.addEventListener('click', () => touch(), true);

  /* wiedrinkt.nl/#2026 (staat bij gedeelde kaarten) opent meteen de special */
  function open() {
    const special = location.hash === '#2026';
    if (special) history.replaceState(null, '', location.pathname);
    D.show(D.homeScreen);
    newNight();
    if (special) D.special && D.special.live() ? D.special.start() : D.toast('Deze special is voorbij. Speel iets anders!');
  }
  D.boot = function () {
    if (!store.get('adult', 0)) return D.show(gate);
    open();
  };

  /* ---------- uitslag met prijzen ---------- */
  function ranking() {
    return D.players.map(p => ({ p, n: D.sips[p] || 0 })).sort((a, b) => b.n - a.n);
  }
  /* prijzen: { art, titel, naam, uitleg } */
  D.awards = function () {
    const r = ranking();
    if (!r.length || !D.totalSips()) return [];
    const tot = r.reduce((a, x) => a + x.n, 0), avg = tot / r.length, out = [];
    const top = r[0], low = r[r.length - 1];
    out.push({ art: 'kroon', t: 'Zuiplap van de avond', p: top.p, s: D.slokVast(top.n) + (r.length > 1 && top.n >= avg * 2 ? ', dubbel zoveel als gemiddeld' : '') });
    if (r.length > 2 && r[1].n > 0) out.push({ art: 'glas', t: 'Tweede plek', p: r[1].p, s: D.slokVast(r[1].n) + '. Net niet, nooit goed.' });
    if (r.length > 1 && low.p !== top.p) out.push({ art: 'glas', t: 'Waterdrinker', p: low.p, s: D.slokVast(low.n) + '. Verdacht weinig.' });
    const mid = r.length > 4 ? r.slice(2, -1).find(x => Math.abs(x.n - avg) < 1.5) : null;
    if (mid) out.push({ art: 'glas', t: 'Grijze muis', p: mid.p, s: 'Precies gemiddeld. Niemand weet dat je er was.' });
    out.push({ art: 'viltje', t: 'Groep samen', p: D.players.length + ' maten', s: D.slokVast(tot) + ' in totaal' });
    return out;
  };
  D.awardsHtml = function () {
    return D.awards().map(a => '<div class="award">' + D.art(a.art) + '<div><b>' + esc(a.t) + ': ' + esc(a.p) + '</b><span>' + a.s + '</span></div></div>').join('');
  };
  D.openResults = function () {
    const tot = D.totalSips();
    D.sheet('<h2>Uitslag van vanavond</h2>' +
      (tot ? '<div class="awards">' + D.awardsHtml() + '</div>' : '<p>Nog geen slokken geteld. Speel eerst een spel.</p>') +
      '<div class="row" style="margin-top:14px"><button class="btn ghost sm" data-s="close">Sluiten</button>' +
      (tot ? '<button class="btn gold sm" data-s="share">Deel plaatje</button>' : '') + '</div>',
      v => { if (v === 'share') D.shareResults(); });
  };

  /* ---------- deelbaar plaatje (1080x1350) ---------- */
  function wrapTxt(c, txt, max) {
    const w = txt.split(' '), lines = []; let l = '';
    for (const x of w) { const t = l ? l + ' ' + x : x; if (c.measureText(t).width > max && l) { lines.push(l); l = x; } else l = t; }
    if (l) lines.push(l);
    return lines;
  }
  function clean(h) { return String(h).replace(/<[^>]*>/g, ''); }
  D.siteUrl = () => (location.host + location.pathname).replace(/index\.html$/, '').replace(/\/$/, '') || 'wiedrinkt.nl';
  D.resultImage = async function () {
    try { await Promise.all(['64px "Alfa Slab One"', '40px "Archivo Black"', '700 30px Karla', '30px Karla'].map(f => document.fonts.load(f))); } catch (e) { }
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(W / 2, 0, 50, W / 2, 200, 1300); g.addColorStop(0, '#2c6b4f'); g.addColorStop(.7, '#17402e'); g.addColorStop(1, '#0e2a1e');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = 'center';
    c.fillStyle = '#f3ead3'; c.font = '92px "Alfa Slab One", Georgia, serif'; c.fillText('Wie', W / 2, 150);
    c.fillStyle = '#e8b04b'; c.font = '60px "Alfa Slab One", Georgia, serif'; c.fillText('drinkt', W / 2, 222);
    c.fillStyle = 'rgba(243,234,211,.75)'; c.font = '700 34px Karla, sans-serif';
    c.fillText('Uitslag van ' + new Date().toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }), W / 2, 290);
    // groot viltje met de winnaar
    const aw = D.awards(), top = aw[0];
    c.save(); c.translate(W / 2, 560);
    c.fillStyle = '#ff4fa3'; c.beginPath(); c.arc(14, 14, 230, 0, 7); c.fill();
    c.fillStyle = '#ffd400'; c.beginPath(); c.arc(0, 0, 230, 0, 7); c.fill();
    c.fillStyle = '#1a1a1a'; c.font = '700 30px Karla, sans-serif'; c.fillText(top.t.toUpperCase(), 0, -110);
    let fs = 96; c.font = fs + 'px "Archivo Black", Impact, sans-serif';
    while (c.measureText(top.p).width > 400 && fs > 40) { fs -= 4; c.font = fs + 'px "Archivo Black", Impact, sans-serif'; }
    c.fillText(top.p, 0, 10);
    c.font = '700 36px Karla, sans-serif';
    wrapTxt(c, clean(top.s), 380).slice(0, 2).forEach((l, i) => c.fillText(l, 0, 80 + i * 44));
    c.restore();
    // de rest van de prijzen
    let y = 880; c.textAlign = 'left';
    aw.slice(1, 5).forEach(a => {
      c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.roundRect ? c.roundRect(90, y - 58, 900, 92, 22) : c.rect(90, y - 58, 900, 92); c.fill();
      c.fillStyle = '#e8b04b'; c.font = '700 28px Karla, sans-serif'; c.fillText(a.t, 124, y - 16);
      c.fillStyle = '#f3ead3'; c.font = '38px "Alfa Slab One", Georgia, serif'; c.fillText(a.p, 124, y + 22);
      c.fillStyle = 'rgba(243,234,211,.75)'; c.font = '700 28px Karla, sans-serif'; c.textAlign = 'right';
      c.fillText(clean(a.s).split('.')[0], 956, y + 18); c.textAlign = 'left';
      y += 112;
    });
    c.textAlign = 'center'; c.fillStyle = '#f3ead3'; c.font = '700 32px Karla, sans-serif';
    c.fillText('Speel ook: ' + D.siteUrl(), W / 2, H - 60);
    return new Promise(res => cv.toBlob(res, 'image/png'));
  };
  D.shareResults = async function () {
    D.toast('Plaatje maken...', 1200);
    const blob = await D.resultImage();
    if (!blob) return D.toast('Plaatje maken lukte niet');
    D.shareImage(blob, 'wie-drinkt-uitslag.png', 'Uitslag van vanavond. Speel ook: https://' + D.siteUrl());
  };
  D.shareImage = async function (blob, naam, text) {
    const file = new File([blob], naam, { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    D.toast('Plaatje opgeslagen');
  };

  /* ---------- diploma (1080x1350) ----------
     d: { naam, titel, kop, regels: [{ vet, dun }], stempel } */
  D.diploma = async function (d) {
    try { await Promise.all(['64px "Alfa Slab One"', '40px "Archivo Black"', '700 30px Karla', '30px Karla'].map(f => document.fonts.load(f))); } catch (e) { }
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d'), slab = '"Alfa Slab One", Georgia, serif', block = '"Archivo Black", Impact, sans-serif', body = 'Karla, sans-serif';
    c.fillStyle = '#17402e'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#f8f1de'; c.fillRect(36, 36, W - 72, H - 72);
    c.strokeStyle = '#c8102e'; c.lineWidth = 10; c.strokeRect(62, 62, W - 124, H - 124);
    c.strokeStyle = '#e8b04b'; c.lineWidth = 3; c.strokeRect(80, 80, W - 160, H - 160);
    c.textAlign = 'center'; c.fillStyle = '#c8102e';
    c.font = '140px ' + slab; c.fillText('Diploma', W / 2, 238);
    c.fillStyle = '#555'; c.font = '34px ' + body; c.fillText('De hele groep verklaart dat', W / 2, 306);
    // naam op een gele streep met roze schaduw
    let fs = 118; c.font = fs + 'px ' + block;
    while (c.measureText(d.naam).width > 760 && fs > 44) { fs -= 4; c.font = fs + 'px ' + block; }
    const nw = c.measureText(d.naam).width + 90;
    c.save(); c.translate(W / 2, 410); c.rotate(-.025);
    c.fillStyle = '#ff4fa3'; c.fillRect(-nw / 2 + 12, -66, nw, 146);
    c.fillStyle = '#ffd400'; c.fillRect(-nw / 2, -78, nw, 146);
    c.fillStyle = '#1a1a1a'; c.fillText(d.naam, 0, -5 + fs * .355);
    c.restore();
    c.fillStyle = '#17402e'; let ts = 56; c.font = ts + 'px ' + slab;
    while (c.measureText(d.titel).width > 860 && ts > 30) { ts -= 2; c.font = ts + 'px ' + slab; }
    c.fillText(d.titel, W / 2, 566);
    // de bewijzen
    c.textAlign = 'left'; c.fillStyle = '#c8102e'; c.font = '36px ' + slab; c.fillText(d.kop, 130, 660);
    // zo groot mogelijk als alles past; past het ook klein niet, dan vallen de laatste af
    const zet = (k, teken) => {
      let y = 672 + 44 * k;
      for (const r of d.regels) {
        c.font = '700 ' + 35 * k + 'px ' + body; const vet = wrapTxt(c, r.vet, 800);
        c.font = 31 * k + 'px ' + body; const dun = wrapTxt(c, r.dun, 800);
        const h = (vet.length * 42 + dun.length * 36) * k;
        if (y + h > 1110) return false;
        if (teken) {
          c.fillStyle = '#c8102e'; c.font = 34 * k + 'px ' + block; c.fillText('×', 126, y + 2);
          c.fillStyle = '#1a1a1a'; c.font = '700 ' + 35 * k + 'px ' + body; vet.forEach((t, i) => c.fillText(t, 172, y + i * 42 * k));
          c.fillStyle = '#666'; c.font = 31 * k + 'px ' + body; dun.forEach((t, i) => c.fillText(t, 172, y + (vet.length * 42 + i * 36) * k));
        }
        y += h + 28 * k;
      }
      return true;
    };
    zet([1.6, 1.45, 1.3, 1.15, 1, .9].find(k => zet(k)) || .9, true);
    // stempel
    c.save(); c.translate(800, 1158); c.rotate(-.2); c.globalAlpha = .88; c.textAlign = 'center';
    c.strokeStyle = c.fillStyle = '#c8102e'; c.lineWidth = 9;
    let ss = 62; c.font = ss + 'px ' + block;
    while (c.measureText(d.stempel).width > 290 && ss > 30) { ss -= 2; c.font = ss + 'px ' + block; }
    const sw = c.measureText(d.stempel).width + 56;
    c.strokeRect(-sw / 2, -56, sw, 112); c.fillText(d.stempel, 0, ss * .36);
    c.restore();
    c.textAlign = 'left'; c.fillStyle = '#17402e'; c.font = '46px ' + slab; c.fillText(D.siteUrl(), 130, 1196);
    c.fillStyle = '#666'; c.font = '30px ' + body;
    c.fillText(new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }), 130, 1240);
    return cv;
  };
  /* eindscherm met het diploma in beeld en een knop om het te delen */
  D.diplomaScreen = function (spel, d, body, again) {
    let cv = null;
    const img = '<img class="diploma" id="dipl" alt="Diploma van ' + esc(d.naam) + '" width="1080" height="1350">';
    D.endScreen(spel, img + '<button class="btn gold" data-a="dipl">Deel het diploma</button>' + body, again, {
      async after() {
        cv = cv || await D.diploma(d);
        const i = document.getElementById('dipl'); if (i) i.src = cv.toDataURL('image/png');
      },
      a: {
        async dipl() {
          D.sfx.tap();
          cv = cv || await D.diploma(d);
          const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
          if (!blob) return D.toast('Plaatje maken lukte niet');
          D.shareImage(blob, 'diploma-wie-drinkt.png', d.naam + ' heeft een diploma. Speel ook: https://' + D.siteUrl());
        }
      }
    });
  };
})(window.DMM);
