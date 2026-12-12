/* Opschoning (12 dec): geen opdrachten die een groep jongens van 18 nooit zou doen (slowdansen, massages, sexy poses)
   en geen teksten die hetzelfde vragen in andere woorden. Ex- en zoenvragen zelf mogen blijven.
   DROP: stukjes tekst; elke tekst die zo'n stukje bevat, gaat eruit. Daarna komen er nieuwe teksten bij. */
(function (T, X, C) {
  'use strict';
  const DROP = [
    // nooit gedaan door 18-jarige jongens (lichamelijk of zoetsappig tussen maten)
    'slowdance', 'slow dance', 'Slowdance', 'massage', 'Massage', 'hand in hand', 'verloofd', 'knipoogt hij naar',
    'fluister {B} iets lekkers', 'kijkt {B} 10 seconden zwoel', 'doet een sexy pose', 'sexy dansje voor de groep',
    'compliment over zijn lichaam', 'versierpoging aan {B}', 'flirt 15 seconden met {B}', 'liefdesverklaring',
    'lapdance', 'catwalk', 'ik hou van je, man', 'slow motion', 'op de meest sexy manier', 'meest sexy „hallo”',
    'draait een fles', 'sexy bijnaam', 'fluistert {B} een openingszin', 'om een kus op de wang', 'Laat {B} blozen',
    'Krijg {B} zover dat hij knipoogt', 'versierlijn op jou uitprobeert', 'sexy klinken met een fluisterstem',
    'het meest zijn type zou zijn', 'iemand versieren met een dansje', 'Dansmoves om te versieren',
    // ex- en zoenvragen mogen, maar niet twee keer hetzelfde in andere woorden
    'gezoend met iemand van wie ik de naam niet wist', 'iemand gezoend die ik net had ontmoet', 'met twee mensen op één avond gezoend',
    'op een eerste date blijven slapen', 'een vriend zijn date versierd', 'geflirt met een barman voor gratis drank',
    'op een date de rekening laten liggen', 'een vriend zijn date stelen', 'de beste zoener is', 'het eerst zoent vanavond',
    'Woorden die je niet wil horen na een date', 'doe de dans die je doet als niemand kijkt'
  ];
  const textOf = t => Array.isArray(t) ? t.join(' ') : String(t);
  const clean = list => list.filter(t => !DROP.some(d => textOf(t).includes(d)));
  [T.mix, T.nooit, T.meest, T.bom, T.bomwie, T.rad, T.beker].concat(X ? [X.woorden, X.missies] : []).forEach(f => {
    ['braaf', 'ondeugend', 'x'].forEach(l => { if (f[l]) f[l] = clean(f[l]); });
  });
  if (C) {
    C.laws = clean(C.laws);
    C.cards.forEach(c => { if (c.id === 'flirt') { c.name = 'De Fan'; c.txt = '{A} moet elke zin tegen {B} beginnen met „grote held”. Vergeten kost [2].'; } });
  }

  /* nieuwe teksten over andere onderwerpen */
  const add = (list, items) => items.forEach(t => list.push(t));
  add(T.mix.ondeugend, [
    "o|{A}, wat is het stomste waarvoor je ooit bij de politie of beveiliging bent beland? Niks? Verzin het beste verhaal of 3 slokken.",
    "o|{A}, hoeveel geld heb je deze maand al aan drank uitgegeven? Te laag om waar te zijn volgens de groep? 3 slokken.",
    "i|Iedereen die ooit met een nep-ID of de pas van een ander ergens binnen is gekomen, drinkt 3.",
    "i|Iedereen die ooit is gaan vechten om iets wat hij zich nu niet meer herinnert, drinkt 3."
  ]);
  add(T.mix.x, [
    "o|{A}, wat is het gênantste wat je ouders ooit van jou hebben gevonden? Of 5 slokken.",
    "o|{A}, wat is het smerigste dat je ooit hebt gegeten voor een weddenschap? Of 4 slokken.",
    "o|{A}, wat is het meest illegale dat je ooit hebt gedaan, maar wel grappig? Of 5 slokken.",
    "o|{A}, welke zoekterm wil je echt nooit dat je moeder ziet? Eerlijk, of 5 slokken.",
    "i|Iedereen die ooit is betrapt door zijn ouders terwijl hij iets deed wat niet mocht, drinkt 3. Vertellen mag.",
    "i|Iedereen die ooit is wakker geworden met een tekening op zijn gezicht, drinkt 3.",
    "o|{A}, vertel het verhaal achter je slechtste beslissing ooit na middernacht. Of 5 slokken."
  ]);
  add(T.nooit.ondeugend, [
    "een vechtpartij gezien vanaf de eerste rij", "mijn bankpas laten liggen in de kroeg", "een nacht op het politiebureau doorgebracht",
    "gelogen dat ik ziek was om naar een feest te kunnen", "in de verkeerde trein in slaap gevallen", "een feestje bij mij thuis gegeven terwijl mijn ouders weg waren",
    "geprobeerd een kroeg binnen te komen met een smoes", "drank uit de kast van mijn ouders gepakt en aangevuld met water",
    "door een raam naar binnen geklommen omdat ik mijn sleutel kwijt was", "een hele avond gestapt met maar 5 euro"
  ]);
  add(T.nooit.x, [
    "een porno-zoekgeschiedenis vergeten te wissen op een gedeelde computer", "iets gestolen uit een winkel",
    "een nacht in de cel gezeten", "mijn ouders betrapt", "naakt buiten gestaan omdat ik me had buitengesloten",
    "een stripclub binnen geweest", "gewed om geld en alles verloren", "op een plek geslapen waar ik niet mocht zijn",
    "iets illegaals gedaan op vakantie"
  ]);
  add(T.meest.x, [
    "als eerste in de cel belanden na een stapavond", "betrapt worden door zijn ouders op het slechtste moment",
    "naakt over straat rennen voor een weddenschap", "zijn hele salaris vergokken in één avond", "op vakantie een tattoo laten zetten waar hij spijt van krijgt"
  ]);
  add(T.bomwie.x, [
    "als eerste in een stripclub belandt", "het vaakst bij de politie aan tafel zit", "het eerst naakt in de zee springt", "de gekste zoekgeschiedenis heeft"
  ]);
  add(T.bom.x, ["Dingen die je ouders nooit mogen vinden", "Smoesjes als je ouders je betrappen", "Dingen die je op vakantie in Spanje doet"]);
  add(T.rad.x, [
    ["Zoekterm", "{A} laat zijn laatste 3 zoektermen zien. Of 5 slokken.", "", 0],
    ["Betrapt", "{A} vertelt wanneer hij voor het laatst betrapt is. Of 4 slokken.", "", 0],
    ["Illegaal", "{A} vertelt het meest illegale dat hij ooit deed. Of 4 slokken.", "", 0],
    ["Smerig", "{A} noemt het smerigste dat hij ooit heeft gegeten. De groep walgt niet? 3 slokken.", "", 0],
    ["Ouders", "{A} vertelt wat zijn ouders nooit mogen weten. Of 5 slokken.", "", 0],
    ["Weddenschap", "{A} gaat een weddenschap aan met {B}. Verliezer drinkt 4.", "", 0],
    ["Strafschop", "{A} kiest iemand die 4 drinkt. Die persoon mag er 2 terugschieten naar wie hij wil.", "", 0],
    ["Wildste", "{A} vertelt over zijn wildste avond ooit. Of 5 slokken.", "", 0],
    ["Wie vooral", "Iedereen wijst wie hier het eerst in de cel belandt. Meeste vingers drinkt 3.", "", 0],
    ["Nood", "{A} drinkt 3, of laat de groep één bericht in zijn concepten zien.", "", 0]
  ]);
  add(T.beker.x, [
    ["opdracht", "Opdracht", "{A} vertelt het gênantste moment met zijn ouders ooit. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} laat zijn meest recente zoekterm zien. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt wanneer hij het laatst iets heeft gedaan wat echt niet mocht. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} noemt de stomste reden waarom hij ooit ergens is weggestuurd. Of 3 slokken.", "", 0],
    ["straf", "Zware straf", "{A} drinkt 4. Geen discussie.", "A", 4],
    ["geluk", "Bookmaker", "{A} wedt met {B} wie het eerst zijn glas leeg heeft. Verliezer drinkt 3.", "", 0]
  ]);
  if (X) {
    add(X.woorden.x, ["Politiebureau", "Nep-ID", "Zoekgeschiedenis", "Ibiza-vakantie"]);
    add(X.missies.x, ["Laat iemand vertellen wanneer hij het laatst is betrapt.", "Krijg iemand zover dat hij zijn wildste avond vertelt.", "Laat {B} iets opbiechten over een vakantie."]);
  }
})(window.DMM_TEXT, window.DMM_EXTRA, window.DMM_CHAOS);
