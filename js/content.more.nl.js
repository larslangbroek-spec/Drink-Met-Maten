/* Extra teksten (11 dec): veel meer variatie. Wordt bij de bestaande lijsten gevoegd.
   Zelfde formaten als content.nl.js. */
(function (T, X) {
  'use strict';
  const add = (list, items) => { items.forEach(t => list.push(t)); };

  /* ---------- MATEN MIX ---------- */
  add(T.mix.braaf, [
    "o|{A}, doe een reclame voor het drankje van {B} alsof het een parfum is. Niet overtuigend? 2 slokken.",
    "o|{A}, praat tot je volgende beurt als een nieuwslezer van het NOS Journaal. Vergeten: 2 slokken.",
    "o|{A}, vertel in drie zinnen het plot van je favoriete film, maar dan heel slecht. Raadt niemand hem? 2 slokken.",
    "o|{A}, doe de dans die je doet als niemand kijkt. Weigeren: 3 slokken.",
    "o|{A}, verkoop {B} aan de groep alsof hij een tweedehands auto is. Koopt niemand hem? Jullie drinken allebei 2.",
    "o|{A}, geef iedereen hier een nieuwe bijnaam. Wie zijn bijnaam het ergste vindt, drinkt 2. Vindt niemand het erg? Jij drinkt 3.",
    "o|{A}, doe een moppenpoging. Lacht niemand binnen 5 seconden? 3 slokken.",
    "o|{A}, beschrijf {B} als een Pokémon: type, zwakte en speciale aanval. Lacht {B}? Hij drinkt 2.",
    "o|{A}, zing de intro van een tekenfilm uit je jeugd. De groep raadt hem? Deel 3 uit. Anders drink je 3.",
    "o|{A}, praat de rest van deze ronde alleen in vragen. Een gewone zin? 1 slok per keer.",
    "o|{A}, doe {B} na terwijl hij een biertje bestelt in de kroeg. De groep beslist of het lijkt: zo niet, 2 slokken.",
    "o|{A}, noem de drie beste dingen aan {B}. Twijfel je? 2 slokken voor de stilte.",
    "o|{A}, geef een TED-talk van 20 seconden over waarom friet beter is dan patat. Of andersom. Slecht? 2 slokken.",
    "o|{A}, doe een sportcommentaar op hoe {B} zijn glas pakt en drinkt. {B} drinkt mee: 1 slok.",
    "o|{A}, leg uit hoe je een tosti maakt alsof het een spannende thriller is. Saai? 2 slokken.",
    "o|{A}, stel jezelf voor als deelnemer van een datingshow. Niemand applaudisseert? 2 slokken.",
    "o|{A} en {B}, doe samen een handshake die je ter plekke verzint. Mislukt hij? Allebei 2.",
    "o|{A}, wat was je allereerste gamertag of MSN-naam? Te gênant om te zeggen? 3 slokken.",
    "o|{A}, doe een stand-up comedy van 15 seconden over de verjaardag van je oom. Geen lach: 2 slokken.",
    "o|{A}, kies iemand die jij zou meenemen naar een onbewoond eiland, en iemand die je achterlaat. De achtergelatene drinkt 2.",
    "o|{A}, raad de lievelingskleur van {B}. Fout? 2 slokken. Goed? {B} drinkt 2 omdat hij zo voorspelbaar is.",
    "o|{A}, speel een ober en neem van iedereen een bestelling op met een Frans accent. Lacht iemand? Die drinkt 1.",
    "o|{A}, doe alsof je net de Champions League hebt gewonnen en geef een interview. Te slap? 2 slokken.",
    "i|Iedereen die vandaag al bij de McDonald's of een snackbar is geweest, drinkt 2.",
    "i|Iedereen die ooit zijn rijexamen heeft gehaald in één keer, deelt 2 uit. De rest drinkt 1.",
    "i|Iedereen die een broer of zus heeft, drinkt 1. Enig kind? Deel 2 uit, je bent het gewend.",
    "i|Iedereen die ooit van een fiets is gevallen terwijl er mensen keken, drinkt 2.",
    "i|Iedereen die nu sokken met een gat erin draagt, drinkt 2. Laten zien.",
    "i|Iedereen die ooit in slaap is gevallen in de les of op werk, drinkt 2.",
    "i|De kleinste van de groep deelt 3 uit. De langste drinkt 2. Rechtvaardigheid.",
    "i|Iedereen die vandaag geen groente heeft gegeten, drinkt 2. Ketchup telt niet.",
    "i|Iedereen die FIFA of EA FC speelt, drinkt 1. Wie de laatste keer verloor, nog 1.",
    "i|Iedereen die ooit een vakantiebaantje heeft gehad, drinkt 1. Wie ontslagen werd: 3.",
    "i|De jarige die het eerst aan de beurt komt deze maand... ach, iedereen drinkt 1.",
    "d|{A} tegen {B}: noem om de beurt een snack uit de frituur. Wie stokt, drinkt 3.",
    "d|{A} tegen {B}: noem om de beurt een Nederlandse stad met meer dan één woord of een streepje. Wie stokt, drinkt 3.",
    "d|{A} tegen {B}: armpje drukken. Verliezer drinkt 3, winnaar deelt 1 uit.",
    "d|{A} tegen {B}: staarwedstrijd. Wie het eerst knippert of lacht, drinkt 3.",
    "d|{A} tegen {B}: noem om de beurt een automerk. Wie stokt of herhaalt, drinkt 3.",
    "t30|{A}, noem in 30 seconden 10 dingen die je in een koelkast vindt. Mislukt: 3 slokken.",
    "t20|{A}, noem in 20 seconden 6 Pokémon. Lukt het niet: 3 slokken. Lukt het wel: ook 1, nerd.",
    "t30|{A}, plank 30 seconden. Zakt je kont in? 3 slokken.",
    "t20|{A}, noem in 20 seconden 7 landen die met een B beginnen. Lukt het niet: 3 slokken.",
    "r|Nieuwe regel: na elke slok zeg je „heerlijk, merci”. Vergeten kost 1.|Je mag weer ondankbaar drinken.",
    "r|Nieuwe regel: iedereen praat over zichzelf in de derde persoon. Fout? 1 slok.|Iedereen mag weer „ik” zeggen.",
    "r|Nieuwe regel: wie een vloek gebruikt, drinkt 1. Ook „shit”.|Vloeken mag weer.",
    "r|Nieuwe regel: je mag alleen drinken met je pink omhoog. Vergeten? Nog 1 slok.|Pinken mogen weer omlaag."
  ]);
  add(T.mix.ondeugend, [
    "o|{A}, beschrijf je ideale date in precies vijf woorden. Te saai voor de groep? 3 slokken.",
    "o|{A}, wat is de slechtste openingszin die je ooit écht hebt gebruikt? Geen? Verzin er één ter plekke of 3 slokken.",
    "o|{A}, doe voor hoe jij dronken een kebab bestelt. Niet geloofwaardig? 2 slokken.",
    "o|{A}, rangschik iedereen hier van „gaat als eerste trouwen” naar „sterft alleen met 12 katten”. Laatste plek drinkt 3.",
    "o|{A}, vertel het meest gênante wat je ouders ooit over jou hebben gezegd waar anderen bij waren. Of 4 slokken.",
    "o|{A}, geef {B} een eerlijk cijfer voor zijn kapsel. Onder de 6? {B} drinkt. Boven de 8? Jij drinkt, slijmbal. 2 slokken.",
    "o|{A}, wat is het duurste dat je ooit dronken hebt gekocht? Te saai? 3 slokken.",
    "o|{A}, imiteer de leraar die je het meest haatte. De groep geeft een cijfer. Onder de 6? 3 slokken.",
    "o|{A}, vertel over je slechtste kater ooit in 20 seconden. Of 4 slokken.",
    "o|{A}, welke maat hier zou het eerst in een realityshow zitten, en welke? Die maat drinkt 3.",
    "o|{A}, doe je beste sexy stem en lees de ingrediënten van iets op tafel voor. Lacht iemand? Die drinkt 2.",
    "o|{A}, wat is je grootste red flag? Eerlijk. De groep vindt hem te braaf? 3 slokken.",
    "o|{A}, vertel een leugen en een waarheid over je laatste stapavond. Raadt de groep het? 3 slokken. Niet? Deel 3 uit.",
    "o|{A}, wie hier zou de slechtste vriend zijn om mee op vakantie te gaan, en waarom? Die persoon drinkt 3.",
    "o|{A}, geef {B} 15 seconden datingadvies. Is het slecht? Allebei 2.",
    "o|{A}, doe je beste kroegtijger-loopje naar de wc en terug. De groep geeft punten. Onder de 7? 3 slokken.",
    "o|{A}, zeg iets aardigs over iedereen hier, maar het moet klinken als een belediging. Mislukt? 3 slokken.",
    "o|{A}, welke beroemdheid zou jou spelen in de film over je leven? De groep is het oneens? 2 slokken.",
    "o|{A}, beschrijf het laatste festival of feest waar je was als een oorlogsverslag. Saai? 3 slokken.",
    "o|{A}, wie hier heeft de slechtste muzieksmaak? Die drinkt 3 en zet zijn slechtste nummer op.",
    "i|Iedereen die ooit is weggestuurd bij een club, drinkt 3.",
    "i|Iedereen die ooit heeft overgegeven in een taxi of bus, drinkt 3. Wie moest betalen: 4.",
    "i|Iedereen die ooit een nacht niet thuis heeft geslapen zonder het te melden, drinkt 2.",
    "i|Iedereen die ooit dronken iets heeft besteld online, drinkt 2. Laten zien wat.",
    "i|Iedereen die ooit heeft gelogen over zijn leeftijd om ergens in te komen, drinkt 2.",
    "i|Iedereen die ooit een bekeuring heeft gehad, drinkt 2. Snorfiets telt dubbel.",
    "i|Iedereen die ooit in de kroeg zijn jas of telefoon is kwijtgeraakt, drinkt 2.",
    "i|Iedereen die ooit een date heeft afgezegd met een verzonnen smoes, drinkt 3.",
    "i|De laatste die op een feest is geweest, deelt 3 uit en vertelt het verhaal in één zin.",
    "d|{A} tegen {B}: noem om de beurt een dronken excuus. Wie stokt, drinkt 3.",
    "d|{A} tegen {B}: wie houdt het langst een serieus gezicht terwijl de rest gekke bekken trekt? Verliezer drinkt 3.",
    "d|{A} tegen {B}: noem om de beurt een smerige snack om 4 uur 's nachts. Wie stokt, drinkt 3.",
    "t20|{A}, noem in 20 seconden 6 manieren om een kater te overleven. Mislukt: 3 slokken.",
    "t30|{A}, versier in 30 seconden een lantaarnpaal (of de koelkast) met je beste lijnen. De groep beslist: slecht? 3 slokken.",
    "r|Nieuwe regel: wie zijn glas neerzet zonder te zeggen „en wég”, drinkt 1.|Glazen mogen weer stil neer.",
    "r|Nieuwe regel: elke keer dat iemand „bro” of „man” zegt, drinkt hij 1.|Bro mag weer, bro.",
    "r|Nieuwe regel: iedereen moet {A} aanspreken met „Uwe Hoogheid”. Vergeten kost 1.|{A} is weer gewoon {A}."
  ]);
  add(T.mix.x, [
    "o|{A}, wat is het gekste plekje waar je ooit hebt gezoend? Of 4 slokken.",
    "o|{A}, beschrijf je type in drie woorden. Past iemand hier erin? Die drinkt 2.",
    "o|{A}, geef je beste versierpoging aan {B}, met oogcontact, 10 seconden. Lacht {B}? {B} drinkt 2. Lach jij? 3.",
    "o|{A}, wat is het meest onromantische dat je ooit tijdens een date hebt gedaan? Of 4 slokken.",
    "o|{A}, welke beroemdheid zou je meteen daten als ze het je vroegen? Lacht de groep je uit? 2 slokken.",
    "o|{A}, wat is je grootste turn-off? De groep vindt het te braaf? 3 slokken.",
    "o|{A}, vertel over je meest mislukte kus. Of 5 slokken.",
    "o|{A}, geef {B} een sexy bijnaam en gebruik hem de rest van het spel. Vergeten? 1 slok per keer.",
    "o|{A}, doe een slow motion „ik kom uit het zwembad”-loop. De groep geeft punten. Onder de 7? 3 slokken.",
    "o|{A}, wat is de langste tijd dat je ooit ergens op hebt gewacht na een eerste date? Saai antwoord: 3 slokken.",
    "o|{A}, vertel de groep jouw beste én slechtste versiertruc. Beste werkt niet? 3 slokken.",
    "o|{A}, welke maat hier heeft het beste versierspel en wie het slechtste? Slechtste drinkt 3.",
    "o|{A}, fluister {B} iets lekkers in het oor. {B} beoordeelt hardop: slecht? 3 slokken voor {A}.",
    "o|{A}, wat is het stoutste dat je ooit hebt gedaan op een schoolreis of kamp? Of 5 slokken.",
    "o|{A}, vertel het pikantste deel van je laatste droom. Niks pikants? 3 slokken.",
    "i|Iedereen die ooit is betrapt tijdens het zoenen, drinkt 3.",
    "i|Iedereen die ooit met iemand heeft gezoend en de naam niet meer weet, drinkt 3.",
    "i|Iedereen die ooit een date heeft gehad die slechter was dan deze avond, drinkt 2.",
    "i|Iedereen die ooit ’s ochtends wakker werd en niet wist waar hij was, drinkt 3.",
    "i|Iedereen die ooit op twee mensen tegelijk verliefd was, drinkt 3.",
    "i|Iedereen die ooit een kusje heeft gegeven voor een weddenschap, drinkt 2.",
    "i|Iedereen die vanavond nog hoopt te scoren, drinkt 2. Iedereen die het al heeft opgegeven: 3.",
    "d|{A} tegen {B}: om de beurt de foutste openingszin. Wie het eerst lacht, drinkt 3.",
    "d|{A} tegen {B}: wie kan de meest sexy „hallo” zeggen? De groep kiest, verliezer drinkt 3.",
    "t20|{A}, noem in 20 seconden 6 plekken waar je nooit zou moeten zoenen. Mislukt: 3 slokken.",
    "r|Nieuwe regel: elke keer dat iemand drinkt, knipoogt hij naar de persoon tegenover hem. Vergeten kost 1.|Knipogen mag weer gratis.",
    "r|Nieuwe regel: {A} en {B} zijn verloofd. Ze moeten hand in hand zitten. Loslaten kost allebei 2.|De verloving is verbroken."
  ]);

  /* ---------- IK HEB NOG NOOIT ---------- */
  add(T.nooit.braaf, [
    "een hele pizza in m'n eentje gegeten", "verdwaald in mijn eigen stad", "een kat of hond een stem gegeven en ermee gepraat",
    "een prijs gewonnen met een loterij of kraslot", "een wedstrijd in een stadion gezien", "op een paard gezeten",
    "een vlucht gemist", "een snorfiets of brommer opgevoerd", "een huis-tuin-en-keukenongeluk gehad met de magnetron",
    "gezongen in de douche tot de buren klaagden", "langer dan 12 uur geslapen", "op een camping gestaan met een lekke tent",
    "een tattoo overwogen van een tekenfilmfiguur", "een fles frisdrank in één keer leeggedronken", "een fietsband zelf geplakt",
    "geprobeerd te koken en de brandweer bijna gebeld", "een vis gevangen", "een concert gezien vanaf de eerste rij",
    "een TikTok-dansje geoefend voor de spiegel", "iemand per ongeluk „mam” genoemd die niet mijn moeder was",
    "een heel seizoen van een serie in één nacht gekeken", "een boete gehad in de bibliotheek", "met een vreemde gedanst op straat",
    "gelogen over hoe laat ik thuis was", "de afwas laten staan tot er iets begon te groeien", "een ritje in een limousine gemaakt",
    "iets gestolen van een hotel", "in een pretpark overgegeven", "een uur in de file gestaan voor niks", "een spelletje Monopoly afgemaakt"
  ]);
  add(T.nooit.ondeugend, [
    "de kroeg uitgezet", "op de bar gedanst", "met mijn kleren aan de zee in gelopen", "een nacht doorgehaald en toen naar school of werk gegaan",
    "een taxi gedeeld met een totale vreemde", "een drankje van iemand anders opgedronken omdat ik dacht dat het de mijne was",
    "geslapen op een bankje buiten", "een feestje gecrasht waar ik niet was uitgenodigd", "mijn ouders gebeld terwijl ik dronken was",
    "een kebab gegeten om 5 uur 's nachts", "een vriend achtergelaten in de kroeg", "iemand gezoend die mijn vrienden lelijk vonden",
    "dronken een tattoo of piercing overwogen", "een karaoke-optreden gedaan waar ik spijt van heb", "in een fontein gelopen",
    "op een terras in slaap gevallen", "een hele avond gedaan alsof ik iemand anders was", "dronken mijn eigen huis niet in gekomen",
    "drank meegesmokkeld naar een festival", "mijn schoenen kwijtgeraakt op een feest", "een barman omgekocht voor een drankje",
    "een feest verlaten zonder gedag te zeggen", "een zonnebril gedragen om een kater te verbergen", "een vriend zijn date versierd",
    "gedaan alsof ik iemand niet herkende om een gesprek te ontwijken"
  ]);
  add(T.nooit.x, [
    "gezoend met iemand van wie ik de naam niet wist", "een date gehad die eindigde voor het hoofdgerecht", "op een eerste date blijven slapen",
    "met iemand gezoend in een rij voor de wc", "iemand versierd met een smoes die ik zelf ongelofelijk vond", "een date gehad met twee mensen in één weekend",
    "een liefdesbrief geschreven", "gezoend met iemand die langer was dan 1,90", "verliefd geworden op vakantie",
    "iemand mee naar huis genomen en mijn ouders tegengekomen", "een hickey moeten verstoppen", "gezoend op een dansvloer met publiek",
    "met iemand gezoend en het meteen verteld aan de groepsapp", "op een date de rekening laten liggen", "geflirt met een barman voor gratis drank",
    "gezoend in een pretpark of attractie", "gedate met iemand die ouder was dan mijn oudere broer of zus", "iemand versierd met een gedicht",
    "een slow dance gedaan op een feest", "een dubbele date gehad die totaal mislukte"
  ]);

  /* ---------- WIE VAN JULLIE ZOU ---------- */
  add(T.meest.braaf, [
    "als eerste een eigen bedrijf beginnen", "verdwalen in een IKEA", "het snelst gillen in een spookhuis", "zijn eigen verjaardag vergeten",
    "op een quiz alles goed hebben maar de makkelijkste vraag fout", "het eerst een tattoo laten zetten", "een hele dag gamen zonder te eten",
    "als eerste naar het buitenland verhuizen", "een wedstrijd hotdogs eten winnen", "per ongeluk viral gaan", "het langst in bad blijven",
    "een huisdier hebben met een menselijke naam", "het eerst in slaap vallen op een feest", "de slechtste chauffeur zijn",
    "een gesprek beginnen met een vreemde in de trein", "de beste survival-skills hebben", "het meeste geld uitgeven aan sneakers",
    "een eigen podcast beginnen", "op televisie komen in een quiz", "het eerst zijn sleutels verliezen", "het beste kunnen koken",
    "het vaakst „ik doe het morgen” zeggen", "een wereldrecord proberen te breken", "het langst kunnen overleven in een zombie-apocalyps",
    "een hele avond over voetbal praten"
  ]);
  add(T.meest.ondeugend, [
    "een kroeggevecht beginnen om iets stoms", "als laatste nog op de dansvloer staan", "op de foto gaan met een politieagent terwijl hij dronken is",
    "zijn eigen feestje missen", "een avond met 10 euro beginnen en met schulden eindigen", "een dronken toespraak geven op een bruiloft",
    "de eerste zijn die in slaap valt vanavond", "de hele groep in de problemen brengen", "dronken een huisdier adopteren",
    "het hardst zingen in de taxi", "verkeerd uitstappen en in een andere stad wakker worden", "een barman als beste vriend hebben",
    "een rondje geven en het daarna terugvragen", "met een verkleedpak naar een feest gaan dat geen verkleedfeest is",
    "de kroeg in gaan voor één biertje en om 5 uur thuiskomen", "een vriend zijn date stelen", "een kater hebben van twee biertjes",
    "dronken een vliegticket boeken", "een hele kroeg aan het zingen krijgen", "de groepsapp volspammen met spraakberichten"
  ]);
  add(T.meest.x, [
    "het eerst zoenen vanavond", "het slechtst zijn in flirten", "iemand versieren met een dansje", "op een eerste date te veel praten over zichzelf",
    "het eerst verliefd worden op vakantie", "een relatie hebben die niemand mag weten", "op een date iets heel doms zeggen",
    "met de barvrouw of barman zoenen", "het snelst een date regelen met deze telefoon in de hand", "zijn date meenemen naar de McDonald's",
    "het vaakst gedumpt worden", "het snelst trouwen met iemand die hij net kent", "in de friendzone blijven hangen", "zijn crush stalken op LinkedIn",
    "de beste kusser zijn (volgens zichzelf)"
  ]);

  /* ---------- DE BOM ---------- */
  add(T.bom.braaf, [
    "Dingen in een gereedschapskist", "Frietsauzen", "Bekende Nederlanders met een snor of baard", "Dingen die je in een sportschool ziet",
    "Spellen op een kinderfeestje", "Dingen die je op een camping vindt", "Voetbalclubs uit Engeland", "Soorten kaas", "Dingen die oranje zijn",
    "Woorden die rijmen op „bier”", "Dingen die je in een ziekenhuis ziet", "Disneyfilms", "Dingen die je in de zomer doet", "Dieren in een dierentuin",
    "Merken van frisdrank", "Wintersporten", "Dingen die kapot kunnen gaan in een huis", "Hoofdsteden van Europa", "Soorten brood",
    "Bekende games", "Dingen die je op Koningsdag ziet", "Snoepjes", "Superhelden", "Instrumenten", "Dingen die je bij de bakker koopt"
  ]);
  add(T.bom.ondeugend, [
    "Smoesjes om niet mee te gaan stappen", "Dingen die je zegt tegen de uitsmijter", "Drankjes die je nooit meer wil proeven",
    "Dingen die je zegt als je dronken bent", "Slechte ideeën om 3 uur 's nachts", "Dingen die je kwijtraakt op een festival",
    "Dingen die je niet wil horen op een date", "Kroegspelletjes", "Redenen om te laat te komen", "Dingen die je mama niet mag weten",
    "Gerechten tegen een kater", "Dingen in een bad van een studentenhuis", "Plekken om in slaap te vallen na een feest",
    "Wat je roept op een festival", "Excuses voor een rood hoofd"
  ]);
  add(T.bom.x, [
    "Slechte openingszinnen", "Plekken voor een eerste date", "Dingen die sexy klinken met een fluisterstem", "Bijnamen voor je lief",
    "Dingen die je niet zegt tijdens het zoenen", "Romantische films", "Dingen die je deed om indruk te maken op een crush",
    "Woorden die je niet wil horen na een date", "Dingen die je meeneemt op een romantisch weekendje", "Dansmoves om te versieren",
    "Dingen die je op Tinder in je bio zet", "Redenen om een date af te zeggen"
  ]);
  add(T.bomwie.braaf, [
    "als eerste een marathon loopt", "het langst onder water kan blijven", "het vaakst een selfie maakt", "de beste dansmoves heeft",
    "als eerste een reality-show wint", "het snelst kan rennen", "als eerste een huis koopt", "het slechtst kan zingen", "het meest op zijn moeder lijkt",
    "als eerste grijze haren krijgt", "het snelst boos wordt bij een spelletje", "het meest verslaafd is aan energiedrank", "als eerste opa wordt",
    "het meest bijgelovig is", "het langst kan stilzitten", "het meeste weet over voetbal", "de slechtste chauffeur is", "het vaakst zijn wekker uitzet",
    "als eerste een tattoo zet", "het meest verdwaald raakt", "de grootste eter is", "als eerste beroemd wordt", "het liefst een kat zou hebben",
    "het meeste geld heeft over 10 jaar", "het eerst huilt bij een film"
  ]);
  add(T.bomwie.ondeugend, [
    "het eerst een glas laat vallen vanavond", "het hardst snurkt na een feest", "als laatste naar huis gaat", "het vaakst zegt „nog eentje dan”",
    "de meeste smoesjes heeft om niet te betalen", "als eerste de barman bij naam kent", "het eerst gaat slapen vanavond", "het meest liegt over hoeveel hij drinkt",
    "het slechtste dronken dansje heeft", "als eerste ruzie krijgt met een uitsmijter", "het langst een kater heeft", "als eerste zijn jas kwijt is",
    "dronken het meest emotioneel wordt", "het vaakst in een taxi in slaap valt", "het eerst een domme tattoo zet", "de hele kroeg trakteert als hij dronken is",
    "het meest vals speelt bij spelletjes", "als eerste kotst op een festival", "het hardst lacht om zijn eigen grappen", "het vaakst te laat is voor de trein"
  ]);
  add(T.bomwie.x, [
    "het eerst zoent vanavond", "de slechtste versierlijn heeft", "het langst single blijft", "als eerste gaat samenwonen", "de meeste dates per maand heeft",
    "het snelst verliefd wordt", "het vaakst blijft plakken op een feest", "de beste kusser is", "het eerst een date heeft met iemand van deze groep",
    "het meest romantisch is", "als eerste trouwt in Las Vegas", "de geheimzinnigste dates heeft", "het meeste flirt met de bediening",
    "het vaakst ghost", "de meeste liefdesliedjes kent"
  ]);

  /* ---------- FIEN RAD ---------- */
  add(T.rad.braaf, [
    ["Links 2", "De linkerbuur van {A} drinkt 2.", "L", 2],
    ["Rechts 2", "De rechterbuur van {A} drinkt 2.", "R", 2],
    ["Drink 1", "{A} drinkt 1. Bijna niks.", "A", 1],
    ["Drink 4", "{A} drinkt 4. Doorpakken.", "A", 4],
    ["Iedereen 1", "Iedereen drinkt 1. Gezellig.", "all", 1],
    ["Iedereen 3", "Iedereen drinkt 3. Niemand is veilig.", "all", 3],
    ["Deel 2 uit", "{A} deelt 2 slokken uit.", "", 0],
    ["Deel 4 uit", "{A} deelt 4 slokken uit, maar niet aan dezelfde persoon.", "", 0],
    ["Rijm", "{A} zegt een woord, iedereen rijmt om de beurt. Wie stokt, drinkt 2.", "", 0],
    ["Duimworstel", "{A} tegen {B}: duimworstelen. Verliezer drinkt 3.", "", 0],
    ["Staren", "{A} en {B} staren elkaar aan. Wie eerst lacht, drinkt 2.", "", 0],
    ["Stilte", "Niemand mag praten tot {A} weer aan de beurt is. Wie praat, drinkt 1.", "", 0],
    ["Squats", "{A} doet 15 squats. Of drinkt 3.", "", 0],
    ["Imitatie", "{A} doet iemand hier na. Raadt de groep het niet? 3 slokken.", "", 0],
    ["Beste maat", "{A} wijst zijn beste maat hier aan. Die drinkt 2 uit solidariteit.", "", 0],
    ["Verhaal", "Om de beurt één woord voor een verhaal, {A} begint. Wie de lijn kwijt is, drinkt 2.", "", 0],
    ["Ober", "{A} haalt drinken voor iedereen die erom vraagt. Of drinkt 3.", "", 0],
    ["Wie is het", "{A} denkt aan iemand hier. De rest mag 3 ja/nee-vragen stellen. Geraden? {A} drinkt 3.", "", 0],
    ["Kampioen", "{A} kiest iemand voor een potje steen-papier-schaar. Best of 3. Verliezer drinkt 3.", "", 0],
    ["Ruil plek", "{A} ruilt van plek met {B}. Allebei 1 slok.", "", 0],
    ["Wijs", "Op 3 wijst iedereen naar de grootste drinker. Meeste vingers drinkt 3.", "", 0],
    ["Oudste", "De oudste van de groep drinkt 2. Respect.", "", 0],
    ["Jongste", "De jongste van de groep drinkt 2. Leer het maar.", "", 0],
    ["Zang", "{A} zingt een stukje van een nummer. De groep raadt het niet? 2 slokken.", "", 0],
    ["Ninja", "Iedereen staat op. Laatste die weer zit, drinkt 2.", "", 0],
    ["Koekoek", "{A} roept „koekoek” op een willekeurig moment deze ronde. Laatste die terugroept: 2 slokken.", "", 0]
  ]);
  add(T.rad.ondeugend, [
    ["Atje mini", "{A} drinkt een half glas in één keer leeg.", "", 0],
    ["Kroeg-imitatie", "{A} doet een dronken versie van {B}. Lacht {B}? {B} drinkt 2.", "", 0],
    ["Kater", "{A} vertelt over zijn ergste kater. Of drinkt 3.", "", 0],
    ["Rangschik", "{A} rangschikt de groep van meest naar minst dronken. Nummer 1 drinkt 2.", "", 0],
    ["Eerlijk", "{B} stelt {A} een eerlijke vraag. Liegen of weigeren: 4 slokken.", "", 0],
    ["Smoesje", "{A} verzint het beste smoesje om nu naar huis te gaan. Slap? 3 slokken.", "", 0],
    ["Speech", "{A} geeft een speech van 15 seconden over {B}. Zonder lach? 3 slokken.", "", 0],
    ["Drama", "{A} vertelt het grootste drama uit de groep ooit. Of drinkt 3.", "", 0],
    ["Schuld", "Iedereen wijst wie de schuld is van de laatste kater. Meeste vingers drinkt 3.", "", 0],
    ["Karaoke", "{A} zingt 10 seconden voluit. Te zacht? 3 slokken.", "", 0],
    ["Kies 3", "{A} kiest 3 mensen die allemaal 2 drinken.", "", 0],
    ["Wraak", "{A} kiest de laatste die hem een slok gaf. Die drinkt 4.", "", 0],
    ["Biertje", "{A} en {B} proosten en drinken allebei 3.", "", 0],
    ["Danspauze", "{A} danst 15 seconden op een nummer dat {B} kiest. Of 4 slokken.", "", 0],
    ["Duivel", "{A} mag iemand een opdracht geven. Weigeren kost die persoon 4.", "", 0],
    ["Joker", "{A} bewaart een joker: één keer een straf weigeren deze avond.", "", 0],
    ["Uitsmijter", "{A} is uitsmijter tot zijn volgende beurt. Wie naar de wc wil, moet hem iets geven. Of 2 slokken.", "", 0],
    ["Dubbele pech", "{A} drinkt 3 en de volgende speler ook.", "A", 3],
    ["Laatste", "Wie het laatst zijn glas omhoog doet, drinkt 3.", "", 0],
    ["Bom", "{A} wijst snel iemand aan. Die moet binnen 3 tellen een andere aanwijzen. Wie te laat is, drinkt 3.", "", 0]
  ]);
  add(T.rad.x, [
    ["Type", "{A} zegt wie hier het meest zijn type zou zijn als hij moest kiezen. Die drinkt 2.", "", 0],
    ["Openingszin", "{A} gebruikt zijn beste openingszin op {B}. Werkt niet? 3 slokken.", "", 0],
    ["Eerste kus", "{A} vertelt over zijn eerste kus. Of 4 slokken.", "", 0],
    ["Sexy stem", "{A} leest iets van de telefoon voor met een sexy stem. Lacht iemand? Die drinkt 2.", "", 0],
    ["Rate", "{A} geeft iedereen een cijfer voor zijn flirtskills. De laagste drinkt 3.", "", 0],
    ["Blinde date", "{A} beschrijft zijn perfecte blind date. De groep vindt het raar? 3 slokken.", "", 0],
    ["Kus of slok", "{A} vraagt {B} om een kus op de wang. Zegt {B} nee, of durft {A} niet? Dan drinkt {A} 3.", "", 0],
    ["Slowdance", "{A} en {B} doen 15 seconden een slowdance. Weigeren: allebei 3.", "", 0],
    ["Red flag", "{A} noemt zijn grootste red flag in een date. Te braaf? 3 slokken.", "", 0],
    ["Date-cijfer", "{A} geeft zijn laatste date een cijfer en legt uit. Of 4 slokken.", "", 0],
    ["Zwoel", "{A} kijkt {B} 10 seconden zwoel aan. Wie lacht, drinkt 3.", "", 0],
    ["Wie wel", "{A} zegt met wie hier hij op een onbewoond eiland zou willen. Die drinkt 2, {A} ook.", "", 0],
    ["Bio", "De groep schrijft een datingbio voor {A}. Hij moet hem hardop voorlezen. Of 4 slokken.", "", 0],
    ["Verleiding", "{A} verkoopt zijn glas aan {B} op de meest sexy manier. Koopt {B} niet? 3 slokken.", "", 0],
    ["Spin", "{A} draait een fles. Wie hij aanwijst, krijgt een compliment van {A} of drinkt 3.", "", 0],
    ["Biecht", "{A} vertelt een flirtgeheim dat niemand hier weet. Of 5 slokken.", "", 0],
    ["Spiegel", "{A} doet een sexy pose. De groep beoordeelt: onder de 7? 3 slokken.", "", 0],
    ["Liefdesbrief", "{A} spreekt een liefdesverklaring van 10 seconden in aan zijn glas. Lachen? 2 slokken.", "", 0]
  ]);

  /* ---------- BEKERROULETTE ---------- */
  add(T.beker.braaf, [
    ["leeg", "Leeg", "Helemaal leeg. {A} haalt opgelucht adem.", "", 0],
    ["leeg", "Vrijkaart", "{A} mag deze ronde één slok weigeren.", "", 0],
    ["geluk", "Uitdelen", "{A} deelt 2 slokken uit.", "", 0],
    ["geluk", "Kies 2", "{A} kiest 2 mensen die elk 2 drinken.", "", 0],
    ["iedereen", "Proost", "Iedereen drinkt 1, ook {A}.", "", 0],
    ["iedereen", "Buren", "De buren van {A} drinken elk 2.", "", 0],
    ["wissel", "Plekruil", "{A} ruilt van plek met {B}. Wie het laatst zit, drinkt 1.", "", 0],
    ["kroon", "Baas", "{A} mag een regel verzinnen die tot de volgende ronde geldt.", "", 0],
    ["opdracht", "Opdracht", "{A} doet een dierengeluid. Raadt niemand welk dier? 2 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} houdt 20 seconden een plank. Of drinkt 3.", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt een mop. Lacht niemand? 2 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} noemt 5 hoofdsteden in 10 seconden. Mislukt? 2 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} doet een moonwalk. Of drinkt 2.", "", 0],
    ["opdracht", "Opdracht", "{A} raadt hoeveel slokken {B} vanavond al op heeft. Meer dan 3 naast? 2 slokken.", "", 0],
    ["straf", "Straf", "{A} drinkt 3.", "A", 3],
    ["straf", "Mini-straf", "{A} drinkt 1.", "A", 1],
    ["water", "Water", "{A} drinkt een slok water en mag één slok uitdelen.", "", 0],
    ["maat", "Tweeling", "{A} en {B} drinken tot de volgende ronde elke slok samen.", "", 0],
    ["dubbel", "Dubbel", "De volgende straf in deze ronde telt dubbel.", "", 0],
    ["geluk", "Cadeau", "{A} geeft {B} 3 slokken cadeau.", "", 0]
  ]);
  add(T.beker.ondeugend, [
    ["opdracht", "Opdracht", "{A} doet zijn beste dronken dansje. Of 3 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt zijn gênantste kroegmoment. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} doet {B} na als hij dronken is. Lacht {B}? {B} drinkt 2.", "", 0],
    ["opdracht", "Opdracht", "{A} zegt wie hier het slechtst tegen drank kan. Die drinkt 2.", "", 0],
    ["opdracht", "Opdracht", "{A} geeft een toast op de avond. Slap? 3 slokken.", "", 0],
    ["straf", "Halfje", "{A} drinkt een half glas in één keer.", "", 0],
    ["straf", "Dubbele straf", "{A} drinkt 3 en kiest iemand die er ook 3 drinkt.", "A", 3],
    ["geluk", "Generaal", "{A} deelt 5 slokken uit.", "", 0],
    ["iedereen", "Rondje", "Iedereen drinkt 3, behalve {A}. Hij geeft een rondje, zeg maar.", "others", 3],
    ["kroon", "Uitsmijter", "{A} bepaalt wie er nog naar de wc mag. Ongevraagd gaan kost 2.", "", 0],
    ["wissel", "Ruilhandel", "{A} en {B} ruilen hun drankje voor één slok. Lekker?", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt de laatste leugen die hij tegen zijn ouders vertelde. Of 3 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} doet 20 seconden een stand-up over deze avond. Geen lach: 3 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} speelt 15 seconden luchtgitaar op een nummer dat de groep kiest. Of 3 slokken.", "", 0],
    ["maat", "Schaduw", "{A} drinkt mee met elke slok van {B} tot de volgende ronde.", "", 0]
  ]);
  add(T.beker.x, [
    ["opdracht", "Opdracht", "{A} vertelt over zijn slechtste date ooit. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} biedt {B} een schoudermassage van 10 seconden aan. Wil {B} niet, of {A} niet? Dan drinkt {A} 3.", "", 0],
    ["opdracht", "Opdracht", "{A} zegt wie hier de beste kusser lijkt. Die drinkt 2.", "", 0],
    ["opdracht", "Opdracht", "{A} doet zijn beste versierblik naar {B}. Lacht iemand? Die drinkt 2.", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt de raarste plek waar hij ooit iemand heeft versierd. Of 4 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} fluistert {B} een openingszin in. {B} geeft een cijfer: onder de 6 is 3 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} beschrijft zijn type zonder namen te noemen. De groep raadt wie hij bedoelt? 3 slokken.", "", 0],
    ["opdracht", "Opdracht", "{A} doet 10 seconden een sexy dansje voor de groep. Of 4 slokken.", "", 0],
    ["kroon", "Cupido", "{A} koppelt twee mensen hier. Zij drinken samen 2, met gekruiste armen.", "", 0],
    ["straf", "Gebroken hart", "{A} drinkt 3 op zijn laatste liefdesverdriet.", "A", 3],
    ["geluk", "Verleider", "{A} deelt 4 slokken uit met een knipoog.", "", 0],
    ["opdracht", "Opdracht", "{A} vertelt welke beroemdheid hij zonder twijfel zou zoenen. Twijfelt hij? 2 slokken.", "", 0]
  ]);

  /* ---------- VERRADER en MISSIES ---------- */
  if (X) {
    add(X.woorden.braaf, ["Tandarts", "Camping", "Bowlingbaan", "Kapper", "Snackbar", "Sinterklaas", "Bruiloft", "Dierentuin", "Brandweer", "Supermarkt",
      "Skivakantie", "Vliegveld", "Escape room", "Pretpark", "Rijles", "Bioscoop", "Voetbalkantine", "Strand", "Kerstdiner", "Sportschool"]);
    add(X.woorden.ondeugend, ["Kater", "Uitsmijter", "Afterparty", "Studentenhuis", "Kroegentocht", "Bierpong", "Vrijgezellenfeest", "Festival", "Taxi om 4 uur", "Shoarma",
      "Karaoke", "Stapavond", "Wc-rij", "Snackbar om 3 uur", "Huisfeest", "Ibiza", "Lowlands", "Carnaval", "Oud en Nieuw", "Rondje geven"]);
    add(X.woorden.x, ["Eerste date", "Tinder", "Blauwtje", "Hickey", "Slowdance", "Friendzone", "Ghosten", "Versierlijn", "Kussengevecht", "Knipoog",
      "Liefdesbrief", "Valentijn", "Huwelijksreis", "Speeddate", "Walk of shame"]);
    add(X.missies.braaf, [
      "Laat {B} drie keer „eigenlijk” zeggen.", "Krijg {B} zover dat hij een liedje zingt, al is het maar één regel.", "Zorg dat iemand jou een compliment geeft over je kleren.",
      "Laat {B} opstaan zonder dat je het vraagt.", "Krijg iemand zover dat hij een dierengeluid maakt.", "Laat {B} het woord „pindakaas” zeggen.",
      "Zorg dat {B} jou high five't.", "Laat iemand over zijn vakantie vertellen.", "Krijg {B} zover dat hij zijn schoenen aanwijst.",
      "Laat de groep proosten op iets wat jij voorstelt.", "Zorg dat iemand vraagt hoe laat het is.", "Laat {B} lachen om een mop van jou.",
      "Krijg {B} zover dat hij een voetbalclub noemt.", "Laat iemand zijn glas bijvullen voor jou.", "Zorg dat {B} met zijn handen praat."
    ]);
    add(X.missies.ondeugend, [
      "Krijg {B} zover dat hij zijn slechtste kater beschrijft.", "Laat iemand zeggen dat hij dronken is.", "Laat {B} een rondje voorstellen.",
      "Krijg iemand zover dat hij danst.", "Laat {B} toegeven dat hij ooit iets doms heeft gedaan in de kroeg.", "Zorg dat iemand „nog eentje dan” zegt.",
      "Laat {B} een karaoke-nummer noemen.", "Krijg iemand zover dat hij een selfie met jou maakt.", "Laat {B} zijn glas in één keer leegdrinken.",
      "Zorg dat de groep een toost uitbrengt op {B}."
    ]);
    add(X.missies.x, [
      "Laat {B} zijn type beschrijven.", "Krijg iemand zover dat hij een versierlijn op jou uitprobeert.", "Laat {B} blozen.",
      "Laat iemand vertellen over zijn eerste date.", "Krijg {B} zover dat hij knipoogt.", "Laat iemand toegeven op wie hij een crush had op school.",
      "Zorg dat {B} jou een sexy bijnaam geeft.", "Laat iemand zeggen wie de beste kusser lijkt."
    ]);
  }

  /* dubbelen eruit (over alle niveaus van een lijst heen), minigames mogen vaker */
  const fams = [T.mix, T.nooit, T.meest, T.bom, T.bomwie, T.rad, T.beker].concat(X ? [X.woorden, X.missies] : []);
  fams.forEach(f => {
    const seen = new Set();
    ['braaf', 'ondeugend', 'x'].forEach(l => {
      if (!f[l]) return;
      f[l] = f[l].filter(t => {
        const k = (Array.isArray(t) ? t.slice(1, 3).join('|') : t).toLowerCase();
        if (/^g\|/.test(k)) return true;
        if (seen.has(k)) return false;
        seen.add(k); return true;
      });
    });
  });
})(window.DMM_TEXT, window.DMM_EXTRA);
