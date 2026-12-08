/* Alle teksten van Drink Met Maten (Nederlands).
   Een andere taal: kopieer dit bestand naar content.xx.js en vertaal alleen de teksten.

   Kaartjes voor Maten Mix: "soort|tekst" of "soort|tekst|einde".
   o = opdracht, i = iedereen, d = duel, r = regel (blijft hangen, met eindtekst),
   t30 = opdracht met timer van 30 seconden, g = minigame (duel, reactie, vinger).
   {A} {B} {C} worden namen van spelers. */
window.DMM_TEXT = {
  modes: {
    braaf: { name: 'Braaf', sub: 'voor iedereen' },
    ondeugend: { name: 'Ondeugend', sub: 'iets scherper' },
    x: { name: '18+', sub: 'pikant' }
  },

  mix: {
    braaf: [
      'o|{A}, deel 3 slokken uit aan wie het laatst op vakantie was. Zelf het laatst? Dan drink je ze zelf.',
      'o|{A} en {B} wisselen van drankje voor één slok. Weigeren kost 3 slokken.',
      'o|{A}, doe je beste imitatie van {B}. Raadt de groep wie het is? Dan deelt {A} 2 slokken uit. Zo niet: 2 voor {A}.',
      'o|{A}, noem binnen 5 seconden drie dingen die {B} vaak zegt. Lukt het niet: 2 slokken.',
      'o|{A} mag een maat kiezen. Tot het volgende kaartje drinkt die maat elke keer mee met {A}.',
      'o|{A}, vertel je slechtste date of slechtste vakantie in drie zinnen. Daarna mag je 3 slokken verdelen.',
      'o|De jongste van de groep deelt 3 slokken uit. De oudste drinkt er 1.',
      'o|{A}, zing de eerste regel van het laatste nummer dat je hebt geluisterd. Weigeren: 3 slokken.',
      'o|{A}, laat de laatste foto in je galerij zien of drink 3 slokken.',
      'o|{A} kiest: zelf 2 slokken, of {B} drinkt er 4.',
      'o|{A} en {B} houden een staarwedstrijd. Wie het eerst lacht of wegkijkt, drinkt 2.',
      'o|{A}, geef {B} een complimentje dat de groep goed genoeg vindt. Lukt het niet: 2 slokken.',
      'o|Wie het laatst zijn hand op zijn hoofd legt, drinkt 2. Nu!',
      'o|Wie het laatst de vloer aanraakt, drinkt 2. Nu!',
      'o|{A}, kies een woord. Wie het de komende 3 kaartjes zegt, drinkt 1.',
      'o|{A}, raad hoeveel slokken {B} vanavond al op heeft. Zit je er meer dan 2 naast? Dan drink je het verschil.',
      'o|{A} vertelt een mop. Lacht er niemand? 3 slokken. Lacht iedereen? Deel er 3 uit.',
      'o|{A}, spreek de rest van deze ronde met een accent naar keuze. Vergeten = 1 slok per keer.',
      'o|{A}, laat je schermtijd van deze week zien. Hoogste van de groep? 2 slokken.',
      'o|{A} en {B}: steen, papier, schaar. Verliezer drinkt 2.',
      'o|{A}, wie in deze groep zou jij meenemen naar een onbewoond eiland? Die persoon deelt 2 slokken uit.',
      'o|{A}, beschrijf {B} in drie woorden. {B} mag daarna 2 slokken uitdelen of 1 nemen.',
      'o|{A}, proost met iedereen apart en zeg tegen elk iets aardigs. Daarna drinkt iedereen 1.',
      'o|De persoon met de meeste batterij deelt 2 slokken uit. De minste drinkt 2.',
      'o|{A} moet {B} laten lachen binnen 10 seconden. Gelukt: {B} drinkt 2. Mislukt: {A} drinkt 2.',
      'o|{A}, welke app gebruik jij het meest? Iedereen die dezelfde app noemt als jij, drinkt mee.',
      'i|Iedereen die vandaag nog niet heeft gesport: 2 slokken.',
      'i|Iedereen die een broer of zus heeft, drinkt 1. Enig kind? Deel er 2 uit.',
      'i|Iedereen die ooit een treinboete heeft gehad, drinkt 2.',
      'i|Iedereen met witte sokken aan drinkt 1.',
      'i|Iedereen die al eens is gezakt voor een rijexamen, drinkt 2.',
      'i|Iedereen die vandaag te laat was, drinkt 2.',
      'i|Iedereen die nog bij zijn ouders woont, drinkt 1.',
      'i|Iedereen die ooit in slaap is gevallen in de trein of bus, drinkt 1.',
      'i|Iedereen met een tattoo drinkt 2. Wie er een laat zien, deelt er 2 uit.',
      'i|Iedereen die deze week een tentamen of deadline had, drinkt 1. Gehaald? Deel er 1 uit.',
      'i|Iedereen met minder dan 20% batterij drinkt 1.',
      'i|Waterval! {A} begint, iedereen drinkt mee. Je mag pas stoppen als de persoon rechts van je stopt.',
      'i|Het hele gezelschap proost op {A}. Iedereen 1 slok.',
      'd|{A} tegen {B}: noem om de beurt een biermerk. Wie stokt of herhaalt, drinkt 3.',
      'd|{A} tegen {B}: noem om de beurt een land in Afrika. Wie stokt, drinkt 2.',
      'd|{A} tegen {B}: noem om de beurt een Nederlandse artiest. Wie stokt, drinkt 2.',
      'd|{A} tegen {B}: noem om de beurt een automerk. Wie stokt, drinkt 2.',
      'd|{A} tegen {B}: noem om de beurt een snack uit de snackbar. Wie stokt, drinkt 2.',
      'd|{A} tegen {B}: noem om de beurt een Disney-film. Wie stokt, drinkt 2.',
      'd|{A} tegen {B}: armpje drukken. Verliezer drinkt 2, winnaar deelt er 1 uit.',
      't30|{A}, noem in 30 seconden 8 voetbalclubs. Lukt het niet: 3 slokken.',
      't30|{A}, noem in 30 seconden 10 dingen die je in een keuken vindt. Te weinig: 2 slokken.',
      't20|{A}, noem in 20 seconden 6 hoofdsteden. Lukt het niet: 2 slokken.',
      't30|{A} en {B} hebben samen 30 seconden om het alfabet achterstevoren op te zeggen. Mislukt: allebei 2.',
      't20|{A}, noem in 20 seconden de namen van 5 mensen uit je klas van de basisschool. Mislukt: 2 slokken.',
      'r|Nieuwe regel: niemand mag nog iemands naam zeggen. Fout = 1 slok.|Namen mogen weer.',
      'r|Nieuwe regel: drinken mag alleen met je andere hand. Fout = 1 slok.|Je mag weer met je gewone hand drinken.',
      'r|{A} is de vragenmeester. Wie een vraag van {A} beantwoordt, drinkt 1.|{A} is geen vragenmeester meer.',
      'r|Nieuwe regel: elke zin begint met "Meneer de voorzitter". Vergeten = 1 slok.|De voorzitter is naar huis.',
      'r|{A} en {B} zijn drinkmaten: drinkt de één, dan drinkt de ander mee.|{A} en {B} zijn weer los.',
      'r|Nieuwe regel: niemand mag "ja" of "nee" zeggen. Fout = 1 slok.|Ja en nee mogen weer.',
      'r|{A} is de koning: als {A} proost, moet iedereen meeproosten. Laatste drinkt 2.|De koning is afgezet.',
      'r|Nieuwe regel: niet wijzen met je vinger, alleen met je elleboog. Fout = 1 slok.|Wijzen mag weer.',
      'r|{A} mag een eigen regel verzinnen voor de komende kaartjes.|De regel van {A} vervalt.',
      'g|duel', 'g|reactie', 'g|vinger', 'g|duel', 'g|vinger'
    ],
    ondeugend: [
      'o|{A}, lees je laatste verstuurde appje voor, of drink 3.',
      'o|{A}, wie in deze groep zou het slechtst zijn in een relatie? Die drinkt 2.',
      'o|{A}, laat je zoekgeschiedenis van vandaag zien of drink 3.',
      'o|{A}, bel of app iemand "Ik moet je iets bekennen" en laat het daarbij. Durf je niet? 4 slokken.',
      'o|{A}, met wie uit deze groep zou je het liefst van leven ruilen voor een dag? Die deelt 2 uit.',
      'o|{A}, wat is het gênantste dat je ooit dronken hebt gedaan? Vertellen of 3 slokken.',
      'o|{A}, geef iedereen een cijfer voor hoe goed ze kunnen dansen. Laagste cijfer drinkt 2.',
      'o|{A} doet 15 seconden een dansje. Weigeren: 3 slokken.',
      'o|{A}, laat je laatste 5 emoji\'s zien. De groep bepaalt: verdacht? Dan 2 slokken.',
      'o|{A}, wie van jullie twee is beter in bed: {B} of jij? Antwoorden of allebei 2.',
      'o|{A}, imiteer hoe {B} klinkt als die dronken is. {B} beslist wie er 2 drinkt.',
      'o|{A}, wat is de grootste leugen die je je ouders hebt verteld? Vertellen of 3 slokken.',
      'o|{A}, stuur een vlammetje naar de derde persoon in je chats. Of drink 4.',
      'o|{A}, met wie uit deze groep zou je het eerst trouwen? Die drinkt 2 van schrik.',
      'o|{A} kiest iemand om een shotje mee te nemen. Of samen 4 slokken.',
      'o|{A}, laat je laatst gemaakte selfie zien of drink 3.',
      'o|{A}, roast {B} in maximaal 2 zinnen. De groep stemt: goed? {B} drinkt 2. Slap? {A} drinkt 2.',
      'o|{A}, wie hier heeft volgens jou de meeste geheimen? Die drinkt 2.',
      'o|{A}, wat is je grootste afknapper bij een date? Iedereen die dat zelf doet, drinkt 2.',
      'i|Iedereen die ooit een ex heeft teruggeappt na het uitmaken: 2 slokken.',
      'i|Iedereen die ooit iemand heeft geghost: 3 slokken.',
      'i|Iedereen die deze week op een datingapp heeft geswipet: 2 slokken.',
      'i|Iedereen die ooit is weggestuurd uit een café of club: 3 slokken.',
      'i|Iedereen die ooit dronken een appje heeft gestuurd waar hij spijt van had: 2 slokken.',
      'i|Iedereen die vanavond iemand leuk vindt in deze kamer, drinkt 1. Niemand kijkt.',
      'i|Iedereen die ooit een kater heeft gehad op een werkdag of schooldag: 2 slokken.',
      'i|Iedereen die vandaag een ex heeft gestalkt op social media: 3 slokken.',
      'd|{A} tegen {B}: noem om de beurt een smoes om eerder weg te gaan van een feestje. Wie stokt, drinkt 3.',
      'd|{A} tegen {B}: noem om de beurt een cocktail. Wie stokt, drinkt 3.',
      'd|{A} tegen {B}: noem om de beurt iets wat je niet tegen je schoonmoeder moet zeggen. Wie stokt, drinkt 3.',
      't30|{A}, verzin in 30 seconden een openingszin voor {B}. Werkt hij volgens de groep? Deel 3 uit. Zo niet: 3 slokken.',
      't20|{A}, noem in 20 seconden 5 exen van bekende Nederlanders. Mislukt: 3 slokken.',
      'r|Nieuwe regel: na elke slok zeg je "lekker hoor". Vergeten = 1 slok.|Je hoeft niet meer te zeggen dat het lekker is.',
      'r|{A} is de kelner: {A} moet bij iedereen bijschenken die erom vraagt. Weigeren = 2 slokken.|{A} heeft dienst gehad.',
      'r|Nieuwe regel: wie op zijn telefoon kijkt, drinkt 2.|Telefoons mogen weer.',
      'r|Nieuwe regel: iedereen praat in de derde persoon over zichzelf. Fout = 1 slok.|Je mag weer "ik" zeggen.',
      'g|duel', 'g|reactie', 'g|vinger'
    ],
    x: [
      'o|{A}, beschrijf je ideale date in drie woorden. Iedereen die het daarmee eens is, drinkt 1.',
      'o|{A}, wie hier zoent volgens jou het best? Die deelt 3 uit.',
      'o|{A}, geef {B} een massage van 20 seconden. Of drink allebei 3. {B} mag altijd nee zeggen.',
      'o|{A}, wat is het ondeugendste dat je ooit in een openbare ruimte hebt gedaan? Vertellen of 4 slokken.',
      'o|{A}, fluister iets ondeugends in het oor van {B}. Bloost {B}? Dan drinkt {B} 2. Zo niet: jij.',
      'o|{A}, op welke plek zou je het nog weleens willen doen? Vertellen of 3 slokken.',
      'o|{A}, met wie in deze groep zou je op een onbewoond eiland willen stranden, en waarom niet om te praten? Die drinkt 2.',
      'o|{A}, wat is je grootste turn-on? Iedereen die het met je eens is, drinkt mee.',
      'o|{A}, laat de groep raden wat jouw type is. Raden ze het goed? 3 slokken voor jou.',
      'o|{A}, geef je eerste zoen een cijfer. Lager dan een 6? 2 slokken uitdelen aan wie je wil.',
      'o|{A} en {B}: wie van jullie heeft de meeste bodycount? Allebei tegelijk een getal met je vingers. Hoogste drinkt 3.',
      'o|{A}, beschrijf je laatste zoen. Waar, wanneer, met wie (mag vaag). Of 4 slokken.',
      'o|{A}, wie in deze groep heeft volgens jou de beste kont? Die deelt 3 uit.',
      'o|{A}, zeg iets flirterigs tegen {B} met een serieuze blik. Lacht iemand? Die drinkt 2.',
      'o|{A}, wat is het langste dat je ooit zonder seks hebt gezeten? Vertellen of 3 slokken.',
      'o|{A} kiest iemand om een kledingstuk mee te ruilen (sokken tellen). Weigeren: allebei 3 slokken.',
      'i|Iedereen die ooit een one-night stand heeft gehad: 2 slokken.',
      'i|Iedereen die ooit is betrapt: 3 slokken.',
      'i|Iedereen die ooit iemand uit deze groep heeft gezoend: 2 slokken. Laat het zien met je hand.',
      'i|Iedereen die ooit een sexy foto heeft gestuurd: 2 slokken.',
      'i|Iedereen die vandaag geen ondergoed aan heeft... drinkt 3. Echt.',
      'i|Iedereen die ooit seks heeft gehad buiten: 3 slokken.',
      'i|Iedereen die ooit is gedumpt via een appje: 2 slokken.',
      'd|{A} tegen {B}: noem om de beurt een seksstandje. Wie stokt of bloost, drinkt 3.',
      'd|{A} tegen {B}: noem om de beurt een slechte openingszin. Wie stokt, drinkt 3.',
      't30|{A}, verzin in 30 seconden een sexy bijnaam voor iedereen in de groep. Lukt het niet: 4 slokken.',
      'r|Nieuwe regel: elke keer dat iemand "lekker" zegt, drinkt hij 2.|Lekker mag weer.',
      'r|{A} en {B} zitten tot het einde van deze regel tegen elkaar aan. Loslaten = 2 slokken.|{A} en {B} mogen weer los.',
      'r|Nieuwe regel: iedereen praat met een zwoele stem. Vergeten = 1 slok.|Je mag weer normaal praten.',
      'g|vinger', 'g|duel'
    ]
  },

  nooit: {
    braaf: [
      'een dag zonder telefoon geleefd', 'een vliegtuig gemist', 'iemand de verkeerde naam gegeven en het zo gelaten',
      'een cadeau doorgegeven aan iemand anders', 'gedaan alsof ik ziek was om ergens onderuit te komen', 'een hele serie in één weekend gekeken',
      'per ongeluk iemand anders zijn drankje gepakt', 'een selfie met een bekend persoon gemaakt', 'gehuild om een film',
      'mijn sleutels kwijtgeraakt op een avond uit', 'in de verkeerde trein gestapt', 'gezakt voor een tentamen',
      'gelogen over mijn leeftijd', 'een plant laten doodgaan', 'iets gestolen, al was het een pen',
      'een bekeuring gehad op de fiets', 'mijn eigen verjaardag vergeten', 'op een podium gestaan',
      'een tattoo gewild en het toch niet gedaan', 'de hele nacht doorgehaald', 'een berichtje naar de verkeerde persoon gestuurd',
      'iets gebroken en niks gezegd', 'karaoke gezongen', 'een dag gespijbeld', 'in slaap gevallen op een feestje',
      'een kater gehad die twee dagen duurde', 'een haarstijl gehad waar ik nu van schrik', 'een liefdesbrief geschreven',
      'mijn ouders gebeld om me op te halen', 'een etentje laten bezorgen terwijl er eten in huis was', 'een reclame meegezongen',
      'gewonnen met een loterij of kraslot', 'op tv of in de krant gestaan', 'met vreemden op vakantie gegaan', 'een hele pizza in mijn eentje opgegeten'
    ],
    ondeugend: [
      'iemand gezoend die ik net had ontmoet', 'iemand geghost', 'gedaan alsof ik iemand niet zag op straat',
      'het profiel van een ex dagenlang gecheckt', 'dronken naar een ex geappt', 'op een datingapp gezeten in een relatie',
      'iemand anders zijn date versierd', 'gelogen in een sollicitatiegesprek', 'een nacht in een vreemd huis wakker geworden',
      'iemand zijn telefoon stiekem gecheckt', 'in een taxi in slaap gevallen', 'gesnoept uit de minibar zonder te betalen',
      'gedaan alsof ik dronken was om iets te maken te mogen', 'iemand uit deze groep heimelijk leuk gevonden', 'een date laten betalen en nooit meer gereageerd',
      'met iemands broer of zus gezoend', 'mijn ex uitgenodigd om "gewoon te praten"', 'een geheim doorverteld',
      'een feestje gecrasht waar ik niet was uitgenodigd', 'met twee mensen op één avond gezoend', 'stiekem iemands drankje leeggedronken',
      'een excuus verzonnen om eerder weg te gaan van een date', 'een fake account gehad', 'in de kroeg op tafel gedanst',
      'een dag niet gedoucht', 'mijn telefoonnummer verkeerd gegeven aan iemand', 'een kater weggewerkt met nog een biertje',
      'iemand gekust op een eerste date', 'iets op mijn werk of school gedaan terwijl ik nog dronken was', 'per ongeluk een story gezien van iemand die ik stalkte'
    ],
    x: [
      'seks gehad op een openbare plek', 'een one-night stand gehad', 'een naaktfoto gestuurd', 'gezoend met iemand van hetzelfde geslacht',
      'geslapen met een ex', 'betrapt tijdens seks', 'seks gehad in een auto', 'een trio gehad',
      'iemand zijn naam vergeten de ochtend erna', 'seks gehad op een festival', 'een speeltje gekocht',
      'iemand versierd die bezet was', 'een sekstape of sexy video gemaakt', 'seks gehad in het huis van mijn ouders',
      'gelogen over met hoeveel mensen ik heb geslapen', 'naakt gezwommen', 'iemand uit deze groep naakt gezien',
      'seks gehad op de eerste date', 'een strip-spelletje gespeeld', 'een kinky fantasie uitgevoerd',
      'seks gehad op een plek waar iemand had kunnen binnenlopen', 'een friends-with-benefits gehad', 'gesext met iemand die ik nooit had ontmoet',
      'een hickey moeten verbergen', 'mijn ondergoed achtergelaten bij iemand'
    ]
  },

  meest: {
    braaf: [
      'een miljoen winnen en het binnen een jaar kwijt zijn', 'als eerste dronken zijn vanavond', 'beroemd worden',
      'verdwalen in de eigen stad', 'een kat adopteren op een dronken avond', 'vergeten waar de fiets staat',
      'de hele avond over werk of studie praten', 'een tattoo laten zetten op vakantie', 'in een realityshow terechtkomen',
      'als laatste de grap snappen', 'gearresteerd worden om iets doms', 'het eerst in slaap vallen vanavond',
      'per ongeluk een groepsapp verlaten', 'een eigen bedrijf beginnen', 'naar het buitenland verhuizen',
      'een feestje te vroeg verlaten', 'verliefd worden op vakantie', 'een rondje geven zonder dat het nodig is',
      'het hardst zingen in de auto', 'een heel weekend in pyjama blijven', 'een marathon lopen',
      'op een verkeerde bruiloft belanden', 'een levenslange ruzie krijgen met de buren', 'het langst over een appje doen',
      'alles op de laatste dag doen', 'de rekening vergeten te betalen', 'op tv komen', 'stiekem een Tinderprofiel hebben',
      'na een avond stappen nog naar de snackbar gaan', 'morgen de minste herinneringen aan vanavond hebben'
    ],
    ondeugend: [
      'een ex terugnemen', 'iemand ghosten', 'een date hebben met twee mensen in één week',
      'stiekem iemand uit deze groep leuk vinden', 'bij de eerste date al zoenen', 'dronken een ex appen vanavond',
      'iemand versieren met een slechte openingszin', 'betrapt worden met de verkeerde persoon', 'liegen over waar hij gisteravond was',
      'een geheim doorvertellen', 'als eerste trouwen', 'de langste relatie krijgen', 'het snelst vreemdgaan',
      'zich verslapen voor een belangrijke afspraak', 'een rel schoppen in de kroeg', 'iemand anders zijn date stelen',
      'de schuld geven aan iemand anders', 'een foute tattoo met een naam laten zetten', 'de beste smoesjes verzinnen',
      'om 6 uur \'s ochtends nog door willen', 'iemand zijn telefoon checken', 'een nacht in de cel doorbrengen',
      'van baan of studie wisselen om iemand leuk', 'een dikke kater hebben morgen', 'iets zeggen waar hij morgen spijt van heeft'
    ],
    x: [
      'een one-night stand hebben vanavond', 'seks hebben op een rare plek', 'een sekstape maken',
      'iets kinky voorstellen', 'een trio voorstellen', 'het meest luidruchtig zijn in bed',
      'een speeltje in de tas hebben', 'naakt gaan zwemmen vanavond', 'iemand uit deze groep zoenen vanavond',
      'het snelst klaar zijn', 'een sugar daddy of mama vinden', 'iemand versieren in de wc',
      'stiekem een OnlyFans hebben', 'een strip-spel voorstellen', 'de meeste bodycount hebben',
      'een ex van iemand in deze groep daten', 'iemand meenemen naar huis die hij niet kent', 'betrapt worden door een huisgenoot',
      'een zoen weggeven voor een gratis drankje', 'sexy foto\'s per ongeluk naar de familieapp sturen'
    ]
  },

  bom: {
    braaf: [
      'Biermerken', 'Landen in Europa', 'Hoofdsteden', 'Automerken', 'Snacks uit de snackbar', 'Nederlandse artiesten',
      'Dieren op de boerderij', 'Voetbalclubs', 'Dingen in een badkamer', 'Supermarkten', 'Disney-figuren', 'Groenten',
      'Fruit', 'Kleding', 'Sporten', 'Pokémon', 'Mensen met de naam van een maand', 'Woorden die rijmen op "bier"',
      'Steden in Nederland', 'Dingen die je meeneemt op vakantie', 'Merken van frisdrank', 'Kaassoorten', 'Snoepjes',
      'Apps op je telefoon', 'Films met een getal in de titel', 'Muziekinstrumenten', 'Beroepen', 'Kleuren',
      'Dingen die rond zijn', 'Woorden met een dubbele o', 'Woorden die beginnen met "ver"', 'Feestdagen',
      'Superhelden', 'Bekende Nederlanders', 'Merken van kleding', 'Dingen in de kroeg', 'Talen',
      'Cocktails', 'Pizza-toppings', 'Spelletjes', 'Rivieren', 'Eilanden', 'Dingen die je in IKEA koopt',
      'Achternamen van voetballers', 'Woorden die eindigen op "-ing"', 'Programma\'s op tv', 'Sterrenbeelden', 'Schoolvakken'
    ],
    ondeugend: [
      'Smoesjes om niet mee te gaan stappen', 'Scheldwoorden zonder vloeken', 'Redenen om het uit te maken',
      'Dingen die je niet op een eerste date zegt', 'Dingen die je doet als je dronken bent', 'Slechte openingszinnen',
      'Plekken om te zoenen', 'Katerkuren', 'Shotjes', 'Dingen die je verbergt voor je ouders', 'Foute hits',
      'Dingen die je in de club kwijtraakt', 'Redenen om te laat te komen', 'Datingapps', 'Smoesjes voor je baas'
    ],
    x: [
      'Seksstandjes', 'Plekken om het te doen', 'Woorden voor borsten', 'Turn-ons', 'Dingen in een seksshop',
      'Bijnamen voor het mannelijk lid', 'Fantasieën', 'Dingen die je in bed zegt', 'Afknappers in bed',
      'Sexy beroepen', 'Kledingstukken om uit te trekken', 'Woorden voor seks'
    ]
  },

  rad: {
    braaf: [
      ['Drink 2', 'drink', 2], ['Deel 3 uit', 'give', 3], ['Iedereen 1', 'all', 1], ['Veilig', 'safe', 0],
      ['Kies een maat', 'mate', 0], ['Waterval', 'fall', 0], ['Drink 3', 'drink', 3], ['Nieuwe regel', 'rule', 0],
      ['Linkerbuur 2', 'left', 2], ['Deel 5 uit', 'give', 5], ['Rechterbuur 2', 'right', 2], ['Nog een keer', 'again', 0]
    ],
    ondeugend: [
      ['Geheim of 3', 'secret', 3], ['Shotje', 'shot', 0], ['Dans of 3', 'dance', 3]
    ],
    x: [
      ['Flirt of 3', 'flirt', 3], ['Kledingstuk of 4', 'cloth', 4]
    ],
    say: {
      drink: '{A} drinkt {n}.', give: '{A} deelt {n} slokken uit.', all: 'Iedereen drinkt {n}. Proost!', safe: '{A} komt er vanaf. Pfoe.',
      mate: '{A} kiest een drinkmaat. Die drinkt de rest van het spel mee met {A}.', fall: 'Waterval! {A} begint, je stopt pas als je rechterbuur stopt.',
      rule: '{A} verzint een nieuwe regel voor de rest van het spel.', left: 'De linkerbuur van {A} drinkt {n}.', right: 'De rechterbuur van {A} drinkt {n}.',
      again: '{A} mag nog een keer draaien!', secret: '{A} vertelt een geheim of drinkt {n}.', shot: '{A} neemt een shotje (of 4 slokken).',
      dance: '{A} danst 20 seconden of drinkt {n}.', flirt: '{A} flirt 10 seconden met de linkerbuur of drinkt {n}.', cloth: '{A} doet een kledingstuk uit of drinkt {n}. Sokken tellen.'
    }
  },

  how: {
    mix: '<ol><li>Leg de telefoon midden op tafel.</li><li>Lees het viltje voor en doe wat er staat. Namen kiest de app.</li><li>Rode viltjes zijn regels: die blijven een paar beurten hangen.</li><li>Roze viltjes zijn minigames op het scherm.</li><li>Na 40 viltjes komt de uitslag.</li></ol>',
    bom: '<ol><li>Je ziet een categorie, bijvoorbeeld "Biermerken".</li><li>Wie de telefoon heeft, noemt iets wat erbij hoort en tikt op <b>Door</b>.</li><li>Geef de telefoon aan de volgende.</li><li>De bom gaat ergens tussen 10 en 45 seconden af. Wie hem dan vasthoudt, drinkt.</li><li>Herhalen of stokken? Dan blijft de bom bij jou.</li></ol>',
    bussen: '<ol><li><b>Ronde 1 t/m 4:</b> iedereen raadt om de beurt: rood of zwart, hoger of lager, binnen of buiten, en of je die soort al hebt. Fout = drinken, goed = uitdelen. Het aantal slokken is het nummer van de ronde.</li><li><b>Piramide:</b> 15 kaarten worden één voor één omgedraaid. Heb je dezelfde waarde in je hand? Dan deel je slokken uit (onderste rij 1, bovenste rij 5) en ben je die kaart kwijt.</li><li><b>De bus:</b> wie de meeste kaarten overhoudt, moet de bus uit. Raad 7 keer achter elkaar goed of de volgende kaart hoger of lager is. Fout? Drinken en opnieuw.</li></ol>',
    paarden: '<ol><li>Iedereen kiest een paard (harten, ruiten, klaveren, schoppen) en zet slokken in. Die drink je meteen.</li><li>Draai kaarten om. Het paard van die soort gaat één vakje vooruit.</li><li>Zijn alle paarden voorbij een zijkaart, dan gaat die open. Dat paard moet één vakje terug.</li><li>Het eerste paard over de streep wint. Wie erop wedde, deelt het dubbele uit van wat hij inzette.</li></ol>',
    rad: '<ol><li>Wie aan de beurt is, tikt op <b>Draai</b>.</li><li>Het rad bepaalt je lot: drinken, uitdelen, een regel of veilig.</li><li>Daarna gaat de telefoon naar de volgende maat.</li></ol>',
    beker: '<ol><li>Op tafel staan glazen. In één zit de pech, in één het geluk.</li><li>Om de beurt tik je een glas aan.</li><li>Pech: je drinkt 4 en de ronde is voorbij. Geluk: je deelt 3 uit. Leeg: je bent veilig, de volgende.</li></ol>',
    vingers: '<ol><li><b>Vingerkiezer:</b> iedereen een vinger op het scherm, de app kiest de pechvogel.</li><li><b>Sneltik-duel:</b> twee maten, elk een helft van het scherm. Wie in 5 seconden het vaakst tikt, wint.</li><li><b>Reactie-duel:</b> wacht tot het scherm geel wordt en tik. Te vroeg is verloren.</li></ol>',
    mexen: '<ol><li>Iedereen gooit om de beurt met twee dobbelstenen. Het hoogste cijfer telt als tiental: 5 en 3 is 53.</li><li>Dubbel is meer waard: twee zessen is 600.</li><li><b>Mex</b> (2 en 1) is het hoogst en verdubbelt de straf.</li><li><b>31</b>: deel 1 slok uit en gooi gratis opnieuw.</li><li>De eerste speler bepaalt hoe vaak (max 3) iedereen mag gooien.</li><li>Laagste score drinkt. Die begint de volgende ronde.</li></ol>'
  }
};
