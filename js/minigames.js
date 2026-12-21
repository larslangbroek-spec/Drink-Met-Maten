/* Minigames op het scherm: sneltik-duel, reactie-duel, vingerkiezer, timer */
(function (D) {
  'use strict';
  const esc = D.esc;
  D.mini = {};

  function overlay(cls, html) {
    const o = document.createElement('div');
    o.className = cls; o.dataset.ov = 1; o.innerHTML = D.xt(html);
    document.body.appendChild(o);
    return o;
  }
  function resultSheet(title, text, done) {
    D.sheet('<h2>' + title + '</h2><p style="color:var(--ivory2);font-size:18px">' + text + '</p><button class="btn" data-s="ok" style="width:100%">Verder</button>',
      (v, b, close) => { close(); if (done) done(); });
  }

  /* twee helften: boven is gedraaid voor de speler tegenover je */
  function halves(a, b, mid) {
    return overlay('zones',
      '<div class="zone top" data-z="1"><b>' + esc(b) + '</b><div class="big" id="z1">' + (mid || '') + '</div><span class="mid" id="m1"></span></div>' +
      '<div class="zone bot" data-z="0"><b>' + esc(a) + '</b><div class="big" id="z0">' + (mid || '') + '</div><span class="mid" id="m0"></span></div>');
  }

  /* SNELTIK-DUEL: 5 seconden zo vaak mogelijk tikken */
  D.mini.duel = function (a, b, done) {
    const o = halves(a, b, 'Klaar?');
    o.querySelector('#m0').textContent = o.querySelector('#m1').textContent = 'Tik straks zo snel je kan op jouw helft';
    const cnt = [0, 0]; let on = false, over = false;
    const z = [o.querySelector('#z0'), o.querySelector('#z1')];
    o.addEventListener('pointerdown', e => {
      const zone = e.target.closest('.zone'); if (!zone || !on) return;
      const i = +zone.dataset.z; cnt[i]++; z[i].textContent = cnt[i]; D.sfx.tick(i);
    });
    (async () => {
      for (const n of [3, 2, 1]) { z[0].textContent = z[1].textContent = n; D.sfx.tick(); await D.sleep(700); }
      z[0].textContent = z[1].textContent = '0';
      o.querySelectorAll('.zone').forEach(x => x.classList.add('go'));
      o.querySelector('#m0').textContent = o.querySelector('#m1').textContent = 'TIKKEN!';
      D.sfx.go(); D.vibe(80); on = true;
      await D.sleep(5000);
      on = false; over = true; D.sfx.boom(); D.vibe([100, 50, 100]);
      o.querySelectorAll('.zone').forEach(x => x.classList.remove('go'));
      await D.sleep(900);
      o.remove();
      if (cnt[0] === cnt[1]) { D.drink(a, 1); D.drink(b, 1); resultSheet('Gelijkspel!', 'Allebei ' + cnt[0] + ' tikken. Jullie drinken allebei 1.', done); }
      else {
        const w = cnt[0] > cnt[1] ? a : b, l = cnt[0] > cnt[1] ? b : a;
        D.drink(l, 2); D.sfx.win();
        resultSheet(esc(w) + ' wint!', esc(w) + ' tikte ' + Math.max(...cnt) + ' keer, ' + esc(l) + ' maar ' + Math.min(...cnt) + '. <b>' + esc(l) + '</b> drinkt 2.', done);
      }
    })();
    return () => over;
  };

  /* REACTIE-DUEL: wie het eerst tikt als het scherm geel wordt */
  D.mini.reactie = function (a, b, done) {
    const o = halves(a, b, '');
    const m = [o.querySelector('#m0'), o.querySelector('#m1')];
    const z = [o.querySelector('#z0'), o.querySelector('#z1')];
    m[0].textContent = m[1].textContent = 'Vinger klaar. Tik pas als het scherm GEEL wordt!';
    z[0].textContent = z[1].textContent = '...';
    let state = 'wait', t0 = 0, timer;
    const finish = (title, text) => { clearTimeout(timer); state = 'done'; setTimeout(() => { o.remove(); resultSheet(title, text, done); }, 700); };
    o.addEventListener('pointerdown', e => {
      const zone = e.target.closest('.zone'); if (!zone || state === 'done') return;
      const i = +zone.dataset.z, me = i ? b : a, other = i ? a : b;
      if (state === 'wait') {
        D.sfx.bad(); D.vibe(200); D.drink(me, 2);
        z[i].textContent = 'TE VROEG';
        finish('Te vroeg!', '<b>' + esc(me) + '</b> tikte te vroeg en drinkt 2.');
      } else if (state === 'go') {
        const ms = Math.round(performance.now() - t0);
        D.sfx.win(); D.drink(other, 2);
        z[i].textContent = ms + ' ms';
        finish(esc(me) + ' is sneller!', esc(me) + ' reageerde in ' + ms + ' milliseconden. <b>' + esc(other) + '</b> drinkt 2.');
      }
    });
    timer = setTimeout(() => {
      if (state !== 'wait') return;
      state = 'go'; t0 = performance.now();
      o.querySelectorAll('.zone').forEach(x => x.classList.add('go'));
      z[0].textContent = z[1].textContent = 'NU!';
      D.sfx.go(); D.vibe(60);
    }, 2000 + Math.random() * 4500);
  };

  /* VINGERKIEZER: iedereen een vinger op het scherm, de app kiest */
  D.mini.vinger = function (n, done) {
    n = n == null ? 2 : n;
    const o = overlay('fingers', '<button class="ib x" aria-label="Sluiten">' + D.icon('x') + '</button>' +
      '<div class="help">Iedereen één vinger op het scherm<small>Houd vast. De app kiest wie er ' + (n ? D.slok(n) : 'een shotje') + ' drinkt.</small></div>');
    const help = o.querySelector('.help');
    const pts = new Map(); let wait = null, chosen = false, shownAt = 0;
    const dot = (x, y) => { const d = document.createElement('div'); d.className = 'dot'; d.style.left = x + 'px'; d.style.top = y + 'px'; o.appendChild(d); return d; };
    const arm = () => {
      clearTimeout(wait);
      if (pts.size >= 2 && !chosen) wait = setTimeout(choose, 1600);
    };
    async function choose() {
      chosen = true; help.style.display = 'none';
      const ds = [...pts.values()];
      let k = D.rnd(ds.length), steps = 14 + D.rnd(ds.length * 2);
      for (let s = 0; s < steps; s++) {
        ds.forEach((d, i) => d.classList.toggle('out', i !== (k + s) % ds.length));
        D.sfx.tick(s % 2); await D.sleep(70 + s * 12);
      }
      const win = ds[(k + steps - 1) % ds.length];
      ds.forEach(d => d.classList.toggle('out', d !== win));
      win.classList.add('win'); D.sfx.boom(); D.vibe([150, 60, 150]);
      help.innerHTML = 'Deze vinger ' + (n ? 'drinkt ' + D.x(n) : 'neemt een shotje') + '!<small>Tik om verder te gaan</small>';
      help.style.display = ''; help.classList.add('res'); shownAt = performance.now();
    }
    o.addEventListener('pointerdown', e => {
      if (e.target.closest('.x')) { o.remove(); if (done) done(); return; }
      if (chosen) { if (shownAt && performance.now() - shownAt > 700) { o.remove(); if (done) done(); } return; }
      if (e.pointerType === 'mouse' && pts.has('m' + Math.round(e.clientX))) return;
      const id = e.pointerType === 'mouse' ? 'm' + Math.round(e.clientX) : e.pointerId;
      pts.set(id, dot(e.clientX, e.clientY)); D.sfx.tap(); arm();
    });
    o.addEventListener('pointermove', e => { const d = pts.get(e.pointerId); if (d && !chosen) { d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; } });
    const up = e => {
      if (e.pointerType === 'mouse') return;
      const d = pts.get(e.pointerId);
      if (!d) return;
      if (chosen) return;
      d.remove(); pts.delete(e.pointerId); arm();
    };
    o.addEventListener('pointerup', up); o.addEventListener('pointercancel', up);
  };

  /* TIMER als venster */
  D.mini.timer = function (sec, label, done) {
    const R = 90, C = 2 * Math.PI * R;
    const sh = D.sheet('<h2>' + esc(label || 'Timer') + '</h2><div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="' + R + '" stroke="rgba(0,0,0,.3)" stroke-width="14" fill="none"/>' +
      '<circle id="rg" cx="100" cy="100" r="' + R + '" stroke="#e8b04b" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="0"/></svg>' +
      '<div class="big" id="rt">' + sec + '</div></div><div class="row" style="margin-top:16px"><button class="btn ghost" data-s="close">Stop</button></div>');
    const t0 = performance.now(); let last = sec;
    const iv = setInterval(() => {
      if (!document.body.contains(sh.el)) return clearInterval(iv);
      const left = Math.max(0, sec - (performance.now() - t0) / 1000), s = Math.ceil(left);
      const rg = sh.el.querySelector('#rg'), rt = sh.el.querySelector('#rt');
      rg.setAttribute('stroke-dashoffset', C * (1 - left / sec));
      if (left < 5) rg.setAttribute('stroke', '#c8102e');
      if (s !== last) { last = s; rt.textContent = s; if (s <= 5 && s > 0) { D.sfx.tick(true); D.vibe(30); } }
      if (left <= 0) {
        clearInterval(iv); rt.textContent = 'Tijd!'; rt.style.fontSize = '48px'; D.sfx.boom(); D.vibe([200, 80, 200]);
        sh.el.querySelector('.row').innerHTML = '<button class="btn" data-s="close">Verder</button>';
        if (done) done();
      }
    }, 100);
  };
})(window.DMM);

/* GEHEIM BEKIJKEN: telefoon gaat rond, ieder ziet alleen zijn eigen geheim.
   items: [{ name, html }], done: na de laatste */
(function (D) {
  'use strict';
  const esc = D.esc;
  D.secret = function (title, items, done) {
    let i = 0, open = false;
    const scr = {
      game: true,
      html() {
        const it = items[i];
        return D.bar(title) + '<main>' +
          (open ? '<div class="turn">Alleen voor<b>' + esc(it.name) + '</b></div><div class="secret in">' + it.html + '</div>'
            : '<div class="turn">Geef de telefoon aan<b>' + esc(it.name) + '</b></div><div class="secret closed">' + D.art('slot') + '<p>Niet spieken. Alleen ' + esc(it.name) + ' kijkt.</p></div>') +
          '<div class="note">' + (i + 1) + ' van ' + items.length + '</div></main>' +
          '<div class="foot">' + (open ? '<button class="btn alt" data-a="hide">Verstoppen en doorgeven</button>' : '<button class="btn" data-a="show">Ik ben ' + esc(it.name) + ', laat zien</button>') + '</div>';
      },
      a: {
        show() { open = true; D.sfx.flip(); D.vibe(30); D.redraw(); },
        hide() { open = false; i++; D.sfx.tap(); if (i >= items.length) done(); else D.redraw(); }
      }
    };
    D.show(scr);
  };
})(window.DMM);
