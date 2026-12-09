# Drink Met Maten

Drankspellen voor op één telefoon die rondgaat. Namen invoeren, modus kiezen (Braaf, Ondeugend, 18+) en spelen.

**Spellen:** Maten Mix, Chaoskaarten, Verrader, Geheime Missies, De Bom, Paardenrace, Rad van Pech, Bekerroulette, Vingerkiezer.

## Zo werkt de code
- Geen bouwstap nodig: open `index.html` via een webserver of GitHub Pages.
- `js/content.nl.js`: alle teksten. Voor een nieuwe taal kopieer je dit bestand.
- `js/core.js`: opslag, spelers, geluid, schermen, slokkenteller.
- `js/games/*.js`: elk spel houdt zijn toestand in één object `S` en verandert dat alleen via acties, zodat het later over meerdere telefoons gedeeld kan worden.
- `sw.js`: offline spelen. Verhoog `VERSION` bij elke wijziging.

Drink met verstand. Alleen voor 18+.
