# Wie Drinkt

Drankspellen voor op één telefoon die rondgaat. Namen invoeren, modus kiezen (Braaf, Ondeugend, 18+) en spelen.

**Spellen:** Maten Mix, Chaoskaarten, Verrader, Geheime Missies, De Bom, Paardenrace, Fien Rad, Bekerroulette, Vingerkiezer, Wie van ons, Schatten, Dat weet jij niet, Bluf of Bewijs, Delen of Stelen, Zeeslag, Slokkenbeurs.

## Zo werkt de code
- Geen bouwstap nodig: open `index.html` via een webserver of GitHub Pages.
- `js/content.nl.js`: alle teksten. Voor een nieuwe taal kopieer je dit bestand.
- `js/content.quiz.nl.js`: vragen en categorieën van de quizspellen.
- `js/games/ons2026.js` en `js/content.ons2026.nl.js`: special "Ons 2026", tot en met 15 januari 2027 op het beginscherm (datum: `TOT`). Daarna mogen beide weg. Deellink: `wiedrinkt.nl/#2026`.
- `js/core.js`: opslag, spelers, geluid, schermen, slokkenteller.
- `js/games/*.js`: elk spel houdt zijn toestand in één object `S` en verandert dat alleen via acties, zodat het later over meerdere telefoons gedeeld kan worden.
- `sw.js`: offline spelen. Verhoog `VERSION` bij elke wijziging.
- `js/launch.js`: 18+-scherm, "nieuwe avond?"-vraag, uitslag met prijzen en deelbaar plaatje.
- Bezoekers: GoatCounter (zonder cookies) op larslangbroek.goatcounter.com. Elke start van een spel vanuit het menu telt als gebeurtenis `spel-<id>` (`D.tel`).
- Extreme: slokken x2, hooguit `D.XMAX` (10) per keer voor wie drinkt. Uitdelen heeft geen maximum.

Drink met verstand. Alleen voor 18+.
