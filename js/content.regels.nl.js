/* Uitleg van alle spellen, overal in dezelfde vorm:
   doel (1 zin), stappen (wat doe je), drinkt (wanneer wie drinkt), let (uitzonderingen, mag leeg).
   Klopt een getal in een spel niet meer, pas het dan ook hier aan.
   Daaronder T.blijft: opdrachten die blijven gelden en in het lijstje "Wie heeft wat" komen. */
(function (T) {
  'use strict';
  T.uitleg = {
    mix: {
      doel: 'Samen 40 viltjes afwerken met opdrachten, vragen en duels.',
      stappen: ['Leg de telefoon midden op tafel.', 'Bovenaan staat <b>wie</b> aan zet is, op het viltje <b>wat</b> je doet.', 'Doe het en tik op Volgende.'],
      drinkt: [['Bij elk viltje', 'staat in het zwarte vak eronder wie wat drinkt of uitdeelt']],
      let: ['Rood viltje? Dat blijft een tijdje gelden. Onderaan bij <b>Wie heeft wat</b> zie je voor wie en hoe lang nog.']
    },
    chaos: {
      doel: 'Trek rare kaarten en overleef de regels die blijven liggen.',
      stappen: ['Trek om de beurt een kaart en lees hem voor.', '<b>Rood</b> blijft bij je liggen: die regel geldt een paar beurten.', '<b>Goud</b> doe je meteen. <b>Roze</b> verandert de tafel, bijvoorbeeld kaarten die van eigenaar wisselen.'],
      drinkt: [['Regel vergeten', 'je drinkt wat er op de kaart staat'], ['Combo', 'liggen twee kaarten die bij elkaar horen op tafel, dan zegt de app wie drinkt']],
      let: ['Onder <b>Wie heeft wat</b> staan alle kaarten die nog gelden, met het aantal beurten.', 'Een <b>tafelwet</b> geldt voor iedereen, tot er een nieuwe komt.']
    },
    stem: {
      doel: 'Wijs tegelijk aan op wie de vraag het meest slaat.',
      stappen: ['Lees de vraag hardop voor.', 'Tik op de knop. De app telt af van 3.', 'Bij "Wijs!" wijst iedereen tegelijk iemand aan.', 'Tik aan wie de meeste vingers kreeg.'],
      drinkt: [['Meeste vingers', 'drinkt 2'], ['Gelijkspel', 'allebei drinken 2'], ['Jezelf aangewezen', 'deel 1 slok uit']]
    },
    bom: {
      doel: 'Zorg dat jij de bom niet hebt als hij ontploft.',
      stappen: ['Kies <b>Doorgeven</b> of <b>Categorieën</b> en start de bom.', '<b>Doorgeven:</b> lees "Geef hem aan wie...", tik op die naam en geef die maat de telefoon.', '<b>Categorieën:</b> noem iets dat erbij past en geef door aan de volgende.'],
      drinkt: [['Bom ontploft bij jou', 'je drinkt 3']],
      let: ['Weet je niks of herhaal je iemand? Dan houd je de bom tot je iets nieuws weet.']
    },
    verrader: {
      doel: 'Eén maat kent het geheime woord niet. Ontdek wie.',
      stappen: ['De telefoon gaat rond. Iedereen ziet stiekem het woord, de verrader niet.', 'Zeg om de beurt <b>één woord</b> dat erbij past. Doe twee rondjes.', 'Tel af en wijs allemaal tegelijk de verrader aan.'],
      drinkt: [['Verrader gepakt', 'verrader drinkt 4'], ['Raadt hij dan nog het woord', 'de rest drinkt ook 2'], ['Verrader ontsnapt', 'de rest drinkt 2 en de verrader deelt 4 uit']],
      let: ['Te duidelijk woord? Dan raadt de verrader het. Te vaag? Dan verdenken ze jou.', 'Met 7 of meer maten zijn er soms twee verraders.']
    },
    missies: {
      doel: 'Voer stiekem je missie uit zonder dat iemand het doorheeft.',
      stappen: ['De telefoon gaat rond. Iedereen leest stiekem zijn eigen missie.', 'Klets gewoon door of speel iets anders, en probeer je missie te laten lukken.', 'Gelukt of betrapt? Tik het aan bij je naam. Je krijgt een nieuwe missie.'],
      drinkt: [['Missie gelukt', 'je deelt 4 uit'], ['Iemand raadt je missie', 'je drinkt 3']]
    },
    deel: {
      doel: 'Krijg de pot door je maat te vertrouwen of te bedriegen.',
      stappen: ['De app kiest twee maten en een pot met slokken.', 'Ze praten 30 seconden. Beloven en liegen mag.', 'Daarna kiezen ze allebei stiekem: <b>delen</b> of <b>stelen</b>.'],
      drinkt: [['Allebei delen', 'allebei de halve pot uitdelen'], ['Eén steelt', 'de dief deelt de hele pot uit, de ander drinkt de hele pot'], ['Allebei stelen', 'allebei de hele pot drinken']],
      let: ['Bij elke naam zie je hoe vaak die maat al heeft gestolen.']
    },
    zee: {
      doel: 'Zorg dat jouw boot als laatste blijft drijven.',
      stappen: ['Iedereen verstopt stiekem boten in dezelfde zee. Met 2 tot 4 maten krijg je er twee, met meer maten één.', 'Leg de telefoon op tafel en schiet om de beurt op één vakje.', 'Raak je de boot van een ander? Dan mag je nog een keer.'],
      drinkt: [['Je schiet mis', 'niemand drinkt'], ['Je boot is geraakt', 'je drinkt 1'], ['Je boot zinkt', 'je drinkt 3'], ['Jouw boot blijft als laatste over', 'je deelt 3 uit']],
      let: ['Boten van verschillende maten mogen over elkaar liggen. Eén schot kan dus meer boten raken, ook die van jezelf.', 'Al je boten kwijt? Je blijft gewoon meeschieten.']
    },
    paarden: {
      doel: 'Wed op het paard dat als eerste over de streep komt.',
      stappen: ['Kies een paard en hoeveel slokken je inzet.', 'Drink je inzet en start de race.', 'Draai kaarten om. Harten getrokken? Dan gaat harten één vakje vooruit.'],
      drinkt: [['Bij de start', 'iedereen drinkt zijn eigen inzet'], ['Jouw paard wint', 'je deelt twee keer je inzet uit'], ['Niemand wedde op de winnaar', 'iedereen drinkt 1']],
      let: ['Zijn alle paarden een dichte kaart langs de baan voorbij? Die gaat open, en dat paard moet één vakje terug.']
    },
    schat: {
      doel: 'Schat goed, en wed op wie er het dichtst bij zit.',
      stappen: ['Lees de vraag voor. Iedereen typt stiekem een getal.', 'Alle schattingen komen in beeld.', 'Zet om de beurt slokken in op wie volgens jou het dichtst bij zit. Dat mag jij zelf zijn.'],
      drinkt: [['Goed gewed', 'je deelt twee keer je inzet uit'], ['Fout gewed', 'je drinkt je inzet'], ['Verst ernaast geschat', 'je drinkt 2 extra']],
      let: ['Gaat de vraag over een maat, dan schat die niet mee maar geeft het echte antwoord. Weigeren? Dan drinkt hij 3.', 'Na 10 vragen komt de uitslag.']
    },
    weet: {
      doel: 'Wijs de maat aan die het antwoord niet weet.',
      stappen: ['Lees de vraag hardop voor. Weet je het? Niks zeggen.', 'De app telt af. Bij "Wijs!" wijst iedereen tegelijk een maat aan.', 'Wie de meeste vingers krijgt, moet binnen 10 seconden antwoorden.'],
      drinkt: [['Antwoord fout of te laat', 'de aangewezen maat drinkt 3'], ['Antwoord goed', 'iedereen die naar die maat wees drinkt 2']],
      let: ['Elke vierde vraag gaat over een maat. Die speelt dan niet mee en zegt zelf het goede antwoord.', 'Voorzeggen? Dan drink je zelf 2.', 'Bij gelijkspel kiest de app wie moet antwoorden.', 'Na 12 vragen krijgt de domste maat een diploma dat je kunt delen.']
    },
    bluf: {
      doel: 'Bied hoger dan je tegenstander, maar maak het wel waar.',
      stappen: ['Twee maten krijgen een categorie, zoals biermerken.', 'Bied om de beurt hoeveel je er kunt noemen in 20 seconden. Elk bod moet hoger zijn.', 'Geloof je de ander niet? Tik op <b>Bewijs het maar!</b>', 'De ander noemt ze op. Een derde maat telt mee op de telefoon.'],
      drinkt: [['Bod niet gehaald', 'je drinkt wat je tekortkomt, hooguit 5'], ['Bod wel gehaald', 'wie "bewijs het maar" zei drinkt 3']],
      let: ['Dubbel of onzin telt niet. De groep beslist.', 'Na 8 rondes krijgt de grootste bluffer een diploma dat je kunt delen.']
    },
    beurs: {
      doel: 'Word de rijkste door aandelen in je maten te kopen en verkopen.',
      stappen: ['Iedereen heeft 10 munten. Een aandeel is een stukje van een maat, met een prijs die stijgt en daalt.', 'Koop of verkoop per beurt 1 aandeel, of pas.', 'Daarna komt er nieuws dat de prijzen verandert.'],
      drinkt: [['Dividend (winst) voor een maat', 'per aandeel van die maat deel je 1 slok uit'], ['Krach (prijs stort in)', 'per aandeel van die maat drink je 1 slok'], ['Einde: de rijkste', 'deelt 5 uit'], ['Einde: de armste', 'drinkt 5']],
      let: ['Het spel duurt 8 rondes. Je munten en de waarde van je aandelen tellen samen.']
    },
    vingers: {
      doel: 'De app kiest een pechvogel.',
      stappen: ['Kies eerst de straf.', 'Iedereen legt één vinger op het scherm en houdt hem daar.', 'Wacht tot de app één vinger kiest.'],
      drinkt: [['Jouw vinger gekozen', 'je drinkt de straf die je koos']]
    },
    rad: {
      doel: 'Draai aan het rad en doe wat eruit komt.',
      stappen: ['Tik op Draai als jij aan de beurt bent.', 'Lees onder het rad wat er moet gebeuren en doe het.', 'Tik op Volgende en geef de telefoon door.'],
      drinkt: [['Bij elke draai', 'staat onder het rad wie wat drinkt']],
      let: ['Blijft iets langer gelden, dan staat het onderaan bij <b>Wie heeft wat</b>.']
    },
    beker: {
      doel: 'Til bekers op en ontwijk de bom.',
      stappen: ['Til om de beurt één beker op.', 'Doe wat eronder zit.', 'Bom gevonden? Dan is de ronde voorbij.'],
      drinkt: [['De bom', 'je drinkt 4'], ['Andere bekers', 'staat eronder wie wat drinkt']],
      let: ['Blijft iets langer gelden, dan staat het onderaan bij <b>Wie heeft wat</b>.']
    }
  };

  /* Wat blijft gelden: [stukje van de tekst, van wie (A, AB of leeg = iedereen), naam, korte regel, hoe lang].
     Hoe lang, alleen bij Fien Rad en Bekerroulette: 'beurt' (tot zijn volgende beurt), 'ronde' of 'spel'. */
  T.blijft = {
    mix: [
      ['wie "eigenlijk" zegt', '', 'Eigenlijk', '"eigenlijk" gezegd = 1 slok'],
      ['niemand mag zijn telefoon aanraken', '', 'Telefoon', 'telefoon aangeraakt = 2 slokken'],
      ['wie naar zijn telefoon kijkt', '', 'Telefoon', 'op je telefoon gekeken = appje laten lezen of 3 slokken'],
      ['is de vragenmeester', 'A', 'Vragenmeester', 'beantwoord je een vraag van {A} = 1 slok'],
      ['zijn drinkmaten', 'AB', 'Drinkmaten', 'drinkt de één, dan drinkt de ander mee'],
      ['alleen met je zwakke hand', '', 'Zwakke hand', 'drink met je zwakke hand, fout = 1 slok'],
      ['elke zin eindigt met "bro"', '', 'Bro', 'eindig elke zin met "bro", vergeten = 1 slok'],
      ['„bro” of „man” zegt', '', 'Bro', '„bro” of „man” gezegd = 1 slok'],
      ['wie iemand bij zijn naam noemt', '', 'Geen namen', 'naam gezegd = 1 slok'],
      ['is de duim', 'A', 'De duim', 'legt {A} zijn duim op tafel, doe mee. Laatste drinkt 2'],
      ['naar de wc gaat', '', 'Wc-dansje', 'eerst dansen, dan plassen. Weigeren = 2 slokken'],
      ['heerlijk, merci', '', 'Merci', 'zeg na elke slok „heerlijk, merci”, vergeten = 1 slok'],
      ['over zichzelf in de derde persoon', '', 'Derde persoon', 'zeg je eigen naam in plaats van „ik”, fout = 1 slok'],
      ['in de derde persoon over zichzelf', '', 'Derde persoon', 'zeg je eigen naam in plaats van „ik”, fout = 1 slok'],
      ['wie een vloek gebruikt', '', 'Niet vloeken', 'gevloekt = 1 slok'],
      ['met je pink omhoog', '', 'Pink omhoog', 'drink met je pink omhoog, vergeten = 1 slok'],
      ['niemand mag "nee" zeggen', '', 'Geen nee', '"nee" gezegd = 2 slokken'],
      ['is de kelner', 'A', 'De kelner', 'iets nodig? Vraag het {A}. Weigert {A}: 3 slokken'],
      ['is de baas', 'A', 'De baas', 'kijk je {A} aan, zeg dan "baas". Vergeten = 1 slok'],
      ['na elke slok moet je boeren', '', 'Boeren', 'boer na elke slok of neem 1 extra slok'],
      ['zijn glas neerzet', '', 'En wég', 'zeg „en wég” als je je glas neerzet, vergeten = 1 slok'],
      ['Uwe Hoogheid', 'A', 'Uwe Hoogheid', 'noem {A} „Uwe Hoogheid”, vergeten = 1 slok'],
      ['"lekker" zegt', '', 'Lekker', '"lekker" gezegd = 2 slokken'],
      ['dubbelzinnige grap', '', 'Dubbelzinnig', 'dubbelzinnige grap = deel 1 uit. Niet lachen = 1 slok'],
      ['butler van {B}', 'A', 'Butler', 'schenkt alles bij voor {B}. Weigeren = 3 slokken'],
      ['voetbalcommentator over alles', 'A', 'Commentator', 'praat als een voetbalcommentator, vergeten = 1 slok'],
      ['nieuwslezer van het NOS', 'A', 'Nieuwslezer', 'praat als een nieuwslezer, vergeten = 2 slokken'],
      ['"meneer" tegen jou', 'A', 'Meneer', 'de gekozen maat zegt "meneer" tegen {A}, vergeten = 1 slok'],
      ['Koning van de Kroeg', 'A', 'Koning', 'buig als je tegen {A} praat, vergeten = 1 slok'],
      ['alleen in vragen', 'A', 'Alleen vragen', 'praat alleen in vragen, gewone zin = 1 slok'],
      ['een bijnaam geven die hij', '', 'Bijnaam', 'gebruik de bijnaam die {A} bedacht, vergeten = 1 slok'],
      ['op jou, schat', 'A', 'Op jou, schat', 'proost met {B} als die drinkt en zeg "op jou, schat"']
    ],
    rad: [
      ['kiest een drinkmaat', 'A', 'Drinkmaat', 'de gekozen maat drinkt mee met {A}', 'spel'],
      ['verzint een regel', '', 'Regel van {A}', 'geldt voor iedereen', 'spel'],
      ['alles na moet doen', '', 'Spiegel', 'de maat die {A} koos doet alles na, vergeten = 2 slokken', 'draai'],
      ['Belgisch accent', 'A', 'Accent', 'praat Belgisch, vergeten = 1 slok', 'beurt'],
      ['Niemand mag praten', '', 'Stilte', 'gepraat = 1 slok, tot {A} weer draait', 'beurt'],
      ['roept „koekoek”', 'A', 'Koekoek', 'roept {A} „koekoek”, roep terug. Laatste = 2 slokken', 'beurt'],
      ['is uitsmijter', 'A', 'Uitsmijter', 'naar de wc? Geef {A} iets of 2 slokken', 'beurt']
    ],
    beker: [
      ['is koning tot', 'A', 'Koning', 'buig als {A} praat, vergeten = 1 slok', 'ronde'],
      ['kiest een drinkmaat', 'A', 'Drinkmaat', 'de gekozen maat drinkt mee met {A}', 'spel'],
      ['één slok weigeren', 'A', 'Vrijkaart', 'mag één slok weigeren', 'ronde'],
      ['een regel verzinnen', '', 'Regel van {A}', 'geldt voor iedereen', 'ronde'],
      ['elke slok samen', 'AB', 'Tweeling', 'drinken elke slok samen', 'ronde'],
      ['mee met elke slok van {B}', 'A', 'Schaduw', 'drinkt mee met elke slok van {B}', 'ronde']
    ]
  };
})(window.DMM_TEXT);
