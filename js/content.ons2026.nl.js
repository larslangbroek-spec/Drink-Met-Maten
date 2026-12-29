/* Special "Ons 2026". Vorm van een stelling:
   'vraag | regel boven | wat (groot) | soort getal | drie getallen | grap | kort (voor de lijst, mag weg als "wat" al genoeg zegt)'
   {A} = de aangewezen maat. Soort getal: x (keer), uur, sec, € of leeg.
   De grap mag niet afhangen van het gekozen getal, want de groep mag elk getal invullen. */
(function (T) {
  'use strict';
  T.ons2026 = {
    braaf: [
      'Wie zei het vaakst "laatste rondje"?|Zo vaak zei {A}|"laatste rondje"|x|31,112,212|Het was nul keer het laatste rondje.',
      'Wie kwam het vaakst te laat?|Zo vaak kwam {A}|te laat|x|24,87,365|"Ben er over vijf minuten" werd verstuurd vanuit bed.|te laat gekomen',
      'Wie moet nog het meeste geld terugbetalen?|Zoveel krijgt de groep nog|van {A}|€|45,180,640|Het betaalverzoek was "vast verlopen".|nog terug te betalen',
      'Wie zei het vaakst op het laatste moment af?|Zo vaak zei {A}|op het laatste moment af|x|9,38,104|Voelde zich niet lekker. Stond wel op de story van iemand anders.|op het laatst afgezegd',
      'Wie gaf het meeste geld uit in de snackbar?|Dit gaf {A} uit|in de snackbar|€|140,480,1250|De eigenaar vraagt inmiddels hoe het met je moeder gaat.',
      'Wie heeft de meeste uren gegamed?|Zo lang zat {A}|te gamen|uur|210,900,2100|"Nog één potje" was het eerste potje.|gegamed',
      'Wie raakte het vaakst iets kwijt?|Zo vaak was {A}|iets kwijt|x|6,22,71|Het zat elke keer in de andere jaszak.',
      'Wie liet de meeste appjes op gelezen staan?|Zo vaak liet {A}|jullie op gelezen staan|x|120,870,3400|Wel online. Wel op TikTok. Geen tijd.|appjes op gelezen',
      'Wie ging het vaakst "vanaf morgen" sporten?|Zo vaak ging {A}|"vanaf morgen" sporten|x|12,52,260|De sportschool bedankt voor een heel jaar contributie.|"vanaf morgen" gesport',
      'Wie viel het vaakst in slaap op een feestje?|Zo vaak sliep {A}|op een feestje|x|3,11,29|Er zijn foto\'s van. Heel veel foto\'s.|geslapen op een feestje',
      'Wie moest het vaakst plassen als het rondje kwam?|Zo vaak moest {A}|net plassen bij het rondje|x|8,33,90|Blaas van een konijn, portemonnee van beton.|plassen bij het rondje',
      'Wie vroeg het vaakst om een lift?|Zo vaak vroeg {A}|"rij je langs mij?"|x|17,64,150|Nee, het lag niet op de route.',
      'Wie pakte het vaakst de speaker af?|Zo vaak pakte {A}|de speaker af|x|14,45,130|Elk nummer werd na 40 seconden alweer geskipt.|de speaker afgepakt',
      'Wie heeft het meest geklaagd?|Zo vaak klaagde {A}|over helemaal niks|x|88,365,1904|Het was te warm, te koud, te druk en te duur.|geklaagd over niks',
      'Wie stuurde de langste spraakberichten?|Zo lang praatte {A}|in spraakberichten|uur|4,19,61|Samenvatting: "maar goed, maakt niet uit."',
      'Wie kocht het vaakst iets onnodigs midden in de nacht?|Zo vaak kocht {A}|onzin om 02:00|x|7,26,83|Dieptepunt: een opblaasbare krokodil. In november.',
      'Wie zei het vaakst "ik drink nooit meer"?|Zo vaak zei {A}|"ik drink nooit meer"|x|9,37,52|Langste poging: elf uur, waarvan negen slapend.',
      'Wie vertelde het vaakst hetzelfde verhaal?|Zo vaak vertelde {A}|hetzelfde verhaal|x|13,48,176|Het wordt elke keer mooier en elke keer minder waar.',
      'Wie was het vaakst zijn fiets kwijt?|Zo vaak was {A}|de fiets kwijt|x|2,9,23|"Gestolen." Hij stond gewoon nog bij de kroeg.',
      'Wie at het vaakst van andermans bord?|Zo vaak at {A}|van jouw bord|x|21,77,240|"Nee, ik hoef niks. Mag ik een hapje?"|van jouw bord gegeten',
      'Wie stuurde de meeste filmpjes die niemand opende?|Zoveel filmpjes stuurde {A}|die niemand opende||95,640,2800|Iedereen zei toch "haha".|filmpjes voor niemand',
      'Wie sliep het vaakst door de wekker heen?|Zo vaak sliep {A}|door de wekker heen|x|11,46,133|Negen wekkers. Alle negen slapend uitgezet.|door de wekker geslapen',
      'Wie gaf het vaakst iets anders de schuld?|Zo vaak lag het|niet aan {A}|x|19,66,201|Wel aan de controller, de wind en de scheids.|"het lag niet aan mij"',
      'Wie zei het vaakst "ik betaal je zo terug"?|Zo vaak zei {A}|"ik betaal je zo terug"|x|16,59,143|"Zo" is een heel ruim begrip.'
    ],
    ondeugend: [
      'Wie heeft het vaakst gekotst?|Zo vaak heeft {A}|gekotst|x|2,9,27|De wc werd zelden op tijd gehaald.',
      'Wie appte het vaakst een ex met een slok op?|Zo vaak appte {A}|een ex om 03:00|x|4,18,63|"Slaap je al?" Ja. Al sinds maart.|een ex geappt om 03:00',
      'Wie liep de meeste blauwtjes?|Zo vaak liep {A}|een blauwtje|x|6,31,118|Soms twee op één avond, bij dezelfde persoon.|een blauwtje gelopen',
      'Wie ging het vaakst stiekem naar huis?|Zo vaak verdween {A}|zonder gedag te zeggen|x|5,21,60|Teruggevonden in bed, met schoenen aan en een kapsalon.|stiekem naar huis',
      'Wie loog het vaakst tegen thuis?|Zo vaak loog {A}|tegen thuis|x|15,58,312|"Nee mam, ik heb er maar twee op."|gelogen tegen thuis',
      'Wie zat het langst op datingapps?|Zo lang zat {A}|op datingapps|uur|20,95,410|Beste match van het jaar: een achternicht.',
      'Wie heeft de meeste foute foto\'s van jullie?|Zoveel foto\'s heeft {A}|die niemand mag zien||40,310,1500|Dit is waarom iedereen aardig blijft doen.|foute foto\'s',
      'Wie werd het vaakst een kroeg uitgezet?|Zo vaak werd {A}|de kroeg uitgezet|x|1,5,14|"Ik ken de eigenaar!" zei {A} tegen de eigenaar.',
      'Wie heeft het vaakst de avond verpest?|Zo vaak verpestte {A}|de hele avond|x|3,12,44|Volgens {A} was het "eigenlijk best gezellig".|de avond verpest',
      'Wie was het vaakst "ziek" met een kater?|Zo vaak had {A}|"buikgriep" op maandag|x|3,10,26|Heel zeldzaam virus. Alleen na een weekend.',
      'Wie heeft het vaakst wildgeplast?|Zo vaak plaste {A}|tegen een onschuldige boom|x|7,35,108|De boom is inmiddels overleden.|wildgeplast',
      'Wie heeft het vaakst gehuild in de kroeg?|Zo vaak huilde {A}|op de wc van de kroeg|x|1,6,19|Getroost door een wildvreemde. Beste vrienden voor vier minuten.|gehuild in de kroeg',
      'Wie stond het vaakst op een tafel?|Zo vaak stond {A}|op een tafel te dansen|x|2,13,40|De tafel heeft aangifte gedaan.|op tafel gedanst',
      'Wie verzon de meeste sterke verhalen?|Zoveel verhalen van {A}|waren gelogen||28,99,365|Nee, {A} had geen contract bij een profclub.|gelogen verhalen',
      'Wie liet de meeste stille scheten?|Zoveel stille scheten|kwamen van {A}||150,730,2190|De hond kreeg de schuld. Er was geen hond.|stille scheten',
      'Wie lag het langst met een kater op de bank?|Zo lang lag {A}|met een kater op de bank|uur|30,120,400|Ontbijt: water, spijt en koude pizza.'
    ],
    x: [
      'Wie heeft met de meeste mensen gezoend?|Met zoveel mensen|heeft {A} gezoend||2,11,34|De namen zijn weg. De spijt niet.|mensen gezoend',
      'Wie had de meeste seks?|Zo vaak had {A}|seks|x|1,14,160|Inclusief de keren dat er iemand bij was.',
      'Wie liep het vaakst naar huis in de kleren van gisteren?|Zo vaak liep {A} naar huis|in de kleren van gisteren|x|1,8,22|De buren zwaaien inmiddels.',
      'Wie keek de meeste porno?|Zo lang keek {A}|naar porno|uur|12,85,365|Nooit één filmpje afgekeken.|porno gekeken',
      'Wie stuurde de meeste blote foto\'s?|Zo vaak stuurde {A}|een blote foto|x|1,9,47|Met een vol wasrek op de achtergrond.|blote foto\'s',
      'Wie deed het vaakst alsof het lekker was?|Zo vaak deed {A}|alsof het lekker was|x|3,17,88|Beste acteerprestatie van het jaar.|alsof het lekker was',
      'Wie belandde het vaakst weer bij een ex?|Zo vaak lag {A}|weer bij een ex in bed|x|1,5,16|Het was elke keer "echt de laatste keer".',
      'Wie was in bed het snelst klaar?|Zo lang hield {A}|het vol in bed|sec|9,38,121|Inclusief schoenen uitdoen.|volgehouden in bed',
      'Wie stuurde het vaakst iets geils in de verkeerde chat?|Zo vaak appte {A}|iets geils naar de verkeerde|x|1,4,12|Oma reageerde met een duimpje.|geil appje, verkeerde chat',
      'Wie kreeg de meeste gratis drankjes door te flirten?|Zoveel gratis drankjes|kreeg {A} met flirten||5,29,96|En daarna gewoon met jullie naar huis.|gratis drankjes'
    ]
  };
  T.uitleg.ons2026 = {
    doel: 'Maak samen het jaaroverzicht van jullie groep.',
    stappen: ['Lees de stelling voor: wie deed dit in 2026 het meest?', 'De app telt af. Bij "Wijs!" wijst iedereen tegelijk een maat aan.', 'De aangewezen maat kiest hoe vaak het was.', 'Gelooft de groep dat niet? Dan kiest de groep het getal.'],
    drinkt: [['Meeste vingers', 'je drinkt 2'], ['De groep gelooft je getal niet', 'je drinkt er nog 1'], ['Maat van het jaar', 'deelt 5 uit']],
    let: ['Na 8 stellingen heb je kaarten die je naar de groepsapp of je story stuurt.', 'Alleen thuis? Kies <b>Ik maak hem alleen</b>, vul alles zelf in en stuur hem naar je maten. Dan drinkt niemand.', 'Deze special staat er tot en met 15 januari.']
  };
})(window.DMM_TEXT);
