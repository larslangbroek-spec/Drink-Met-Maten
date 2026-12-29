/* Offline spelen: bewaar de bestanden van de site. Verhoog VERSION bij elke wijziging. */
const VERSION = 'dmm-v22';
const FILES = ['./', 'index.html', 'css/style.css', 'js/content.nl.js', 'js/content.chaos.nl.js', 'js/content.extra.nl.js', 'js/content.more.nl.js', 'js/content.games2.nl.js', 'js/content.quiz.nl.js', 'js/content.fix.nl.js', 'js/content.regels.nl.js', 'js/content.ons2026.nl.js', 'js/art.js', 'js/core.js', 'js/regels.js', 'js/minigames.js',
  'js/games/mix.js', 'js/games/chaos.js', 'js/games/verrader.js', 'js/games/missies.js', 'js/games/bom.js', 'js/games/paarden.js', 'js/games/rad.js', 'js/games/beker.js', 'js/games/vingers.js', 'js/games/stem.js', 'js/games/schat.js', 'js/games/weet.js', 'js/games/bluf.js', 'js/games/deel.js', 'js/games/zee.js', 'js/games/beurs.js', 'js/games/ons2026.js', 'js/app.js', 'js/launch.js',
  'manifest.webmanifest', 'img/icon.svg', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* eerst het netwerk (altijd de nieuwste versie), zonder internet uit de opslag */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && (new URL(e.request.url).origin === location.origin || e.request.url.includes('fonts.g'))) {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
