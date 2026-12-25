/* Uitleg per spel (D.uitleg) en het lijstje "Wie heeft wat" (D.blijft, D.lijst). */
(function (D) {
  'use strict';
  const esc = D.esc, T = D.T;

  /* venster met uitleg, voor elk spel dezelfde vorm */
  D.uitleg = function (id, titel) {
    const u = T.uitleg[id], cap = s => s[0].toUpperCase() + s.slice(1);
    return '<h2>' + esc(titel) + '</h2><div class="uitleg"><p class="doel">' + u.doel + '</p>' +
      '<h3>Zo speel je</h3><ol>' + u.stappen.map(s => '<li>' + s + '</li>').join('') + '</ol>' +
      '<h3>Wie drinkt?</h3><dl>' + u.drinkt.map(([w, d]) => '<div><dt>' + w + '</dt><dd>' + cap(d) + '</dd></div>').join('') + '</dl>' +
      (u.let ? '<h3>Handig om te weten</h3><ul>' + u.let.map(s => '<li>' + s + '</li>').join('') + '</ul>' : '') +
      '</div><button class="btn sm" data-s="close" style="width:100%">Snap ik</button>';
  };

  const vul = (t, names) => t.replace(/\{([AB])\}/g, (_, l) => names['AB'.indexOf(l)] || '');

  /* hoort bij deze tekst iets dat blijft gelden? Geeft een regel voor het lijstje, of null */
  D.blijft = function (spel, tekst, names) {
    const r = (T.blijft[spel] || []).find(x => tekst.includes(x[0]));
    if (!r) return null;
    const [, van, titel, kort, duur] = r;
    return { wie: van === 'A' ? names[0] : van === 'AB' ? names[0] + ' en ' + names[1] : 'Iedereen', titel: vul(titel, names), kort: vul(kort, names), duur };
  };

  /* items: { wie, titel, kort, nog (tekst rechts) }, klaar: teksten van wat net voorbij is */
  D.lijst = function (items, klaar) {
    if (!items.length && !(klaar && klaar.length)) return '';
    return '<div class="lijst"><h3>Wie heeft wat</h3>' + items.map(r => '<div class="lr"><div><b>' + esc(r.wie) + '</b><span class="lt">' + esc(r.titel) + '</span>' +
      '<p>' + esc(r.kort) + '</p></div><i>' + esc(r.nog) + '</i></div>').join('') +
      (klaar || []).map(t => '<div class="lr af"><p><b>Voorbij</b> ' + esc(t) + '</p></div>').join('') + '</div>';
  };
})(window.DMM);
