// Silbentrennung für deutsche Wörter (regelbasiert, für Lesehilfe optimiert).
// Regeln: Vokalkerne (inkl. Doppellaute ei, au, eu, äu, ie …) bilden Silben.
// Ein Konsonant zwischen zwei Vokalen kommt zur nächsten Silbe (Ro-se),
// bei mehreren Konsonanten kommt der letzte zur nächsten Silbe (Kin-der, Fens-ter).
// ch, sch, ck, ph, qu, ß bleiben zusammen. Typische Anlaute wie bl, fl, schw bleiben im Wortinneren zusammen (Son-nen-blu-me).
(function () {
  const V = 'aeiouyäöü';
  const DIPH = ['eau', 'äu', 'ai', 'au', 'ei', 'eu', 'ey', 'ay', 'ie', 'aa', 'ee', 'oo'];
  const CU = ['sch', 'ch', 'ck', 'ph', 'th', 'qu', 'dt'];
  const KEEP2 = new Set(['tr', 'br', 'dr', 'gr', 'kr', 'pr', 'bl', 'pl', 'kl', 'gl']);
  const PREFIX_C = ['ge', 'ver', 'zer', 'ent', 'ab'];
  const SUFFIX = ['lichen', 'liche', 'licher', 'liches', 'lich', 'linge', 'ling', 'lein', 'heit', 'keit', 'schaft', 'haft'];
  const ONSET3 = new Set(['spr', 'str', 'spl', 'pfl', 'pfr', 'schw', 'schl', 'schm', 'schn', 'schr', 'zw']);
  const ONSET2 = new Set(['bl', 'br', 'pl', 'pr', 'kl', 'kr', 'gl', 'gr', 'dr', 'tr', 'fl', 'fr', 'kn', 'zw', 'schw', 'schl', 'schm', 'schn', 'schr', 'pfl', 'spr', 'str']);
  const PREFIX = ['ver', 'zer', 'un', 'aus', 'auf', 'vor', 'er', 'ur', 'miss'];
  // Ausnahmen (klein geschrieben, Silben mit |)
  const EX = {
    'museum': 'mu|se|um', 'ferien': 'fe|ri|en', 'familie': 'fa|mi|li|e', 'häuschen': 'häus|chen', 'mäuschen': 'mäus|chen',
    'oktopus': 'ok|to|pus', 'oktopusse': 'ok|to|pus|se', 'aquarium': 'a|qua|ri|um', 'labyrinth': 'la|by|rinth',
    'astronautinnen': 'as|tro|nau|tin|nen', 'astronauten': 'as|tro|nau|ten', 'internationale': 'in|ter|na|ti|o|na|le',
    'bibliothekarin': 'bi|bli|o|the|ka|rin', 'skateboard': 'skate|board', 'eifel': 'ei|fel', 'ozean': 'o|ze|an',
    'pinguin': 'pin|gu|in', 'pinguine': 'pin|gu|i|ne', 'theater': 'the|a|ter', 'video': 'vi|de|o', 'radio': 'ra|di|o',
    'kakao': 'ka|ka|o', 'januar': 'ja|nu|ar', 'februar': 'feb|ru|ar', 'idee': 'i|dee', 'ideen': 'i|de|en',
    'schokokeks': 'scho|ko|keks', 'keksdose': 'keks|do|se', 'staubsauger': 'staub|sau|ger', 'blumenbeet': 'blu|men|beet',
    'genüsslich': 'ge|nüss|lich', 'trainerin': 'trai|ne|rin', 'trainieren': 'trai|nie|ren', 'mannschaft': 'mann|schaft',
    'riechzellen': 'riech|zel|len', 'nasenloch': 'na|sen|loch', 'rettungshunde': 'ret|tungs|hun|de', 'spürhunde': 'spür|hun|de',
    'schäferhund': 'schä|fer|hund', 'vulkankratern': 'vul|kan|kra|tern', 'oberfläche': 'o|ber|flä|che', 'gestein': 'ge|stein',
    'laufband': 'lauf|band', 'schlafsack': 'schlaf|sack', 'sonnenaufgänge': 'son|nen|auf|gän|ge', 'raumstation': 'raum|sta|ti|on',
    'fußballfeld': 'fuß|ball|feld', 'schwänzeltanz': 'schwän|zel|tanz', 'hinterleib': 'hin|ter|leib', 'bienenstock': 'bie|nen|stock',
    'landkarte': 'land|kar|te', 'stadtbücherei': 'stadt|bü|che|rei', 'stadtpark': 'stadt|park', 'glühwürmchen': 'glüh|würm|chen',
    'leseecke': 'le|se|e|cke', 'lesehelden': 'le|se|hel|den', 'anstecker': 'an|ste|cker', 'drachenflieger': 'dra|chen|flie|ger',
    'türspalt': 'tür|spalt', 'küchentisch': 'kü|chen|tisch', 'schullandheim': 'schul|land|heim', 'taschenlampe': 'ta|schen|lam|pe',
    'wohnzimmer': 'wohn|zim|mer', 'geburtstag': 'ge|burts|tag', 'elfmeterschießen': 'elf|me|ter|schie|ßen', 'nachbarschule': 'nach|bar|schu|le',
    'standbein': 'stand|bein', 'torhüterin': 'tor|hü|te|rin', 'fußball': 'fuß|ball', 'danebenschießt': 'da|ne|ben|schießt',
    'anerkennend': 'an|er|ken|nend', 'erschrickt': 'er|schrickt', 'herauskommt': 'he|raus|kommt', 'heraus': 'he|raus',
    'herunter': 'he|run|ter', 'hinauf': 'hi|nauf', 'darauf': 'da|rauf', 'darin': 'da|rin', 'warum': 'wa|rum', 'einander': 'ein|an|der',
    'einzig': 'ein|zig', 'einziges': 'ein|zi|ges', 'aufgeplatzt': 'auf|ge|platzt', 'aufgeregt': 'auf|ge|regt', 'blitzschnell': 'blitz|schnell',
    'gleichzeitig': 'gleich|zei|tig', 'überall': 'ü|ber|all', 'überlegt': 'ü|ber|legt', 'durcheinander': 'durch|ein|an|der',
    'eingerichtet': 'ein|ge|rich|tet', 'vorsichtig': 'vor|sich|tig', 'verschütteten': 'ver|schüt|te|ten', 'veränderung': 'ver|än|de|rung',
    'erstarrt': 'er|starrt', 'unentschieden': 'un|ent|schie|den', 'gestern': 'ges|tern', 'bestimmt': 'be|stimmt', 'buchstaben': 'buch|sta|ben',
    'aufzuschrauben': 'auf|zu|schrau|ben', 'frühstück': 'früh|stück', 'beispiel': 'bei|spiel', 'deutschland': 'deutsch|land', 'geste': 'ges|te',
    'zitrone': 'zi|tro|ne', 'spaghetti': 'spa|ghet|ti', 'flughafen': 'flug|ha|fen', 'aufräumen': 'auf|räu|men', 'adler': 'ad|ler', 'abend': 'a|bend', 'abends': 'a|bends', 'abenteuer': 'a|ben|teu|er', 'astronautin': 'as|tro|nau|tin', 'iss': 'ISS'
  };
  function isV(c) { return V.indexOf(c) >= 0; }

  function core(w) {
    const n = w.length; const units = []; let i = 0;
    while (i < n) {
      let m = null; const c = w[i];
      if (isV(c)) {
        for (const d of DIPH) if (w.startsWith(d, i)) { m = d; break; }
        if (!m) m = c;
        units.push({ v: true, s: i, str: m });
      } else {
        for (const u of CU) if (w.startsWith(u, i)) { m = u; break; }
        if (!m) m = c;
        units.push({ v: false, s: i, str: m });
      }
      i += m.length;
    }
    const nuc = []; units.forEach((u, k) => { if (u.v) nuc.push(k); });
    if (nuc.length < 2) return [0];
    const cuts = [0];
    for (let k = 0; k < nuc.length - 1; k++) {
      const a = nuc[k], b = nuc[k + 1];
      const cl = units.slice(a + 1, b);
      let cut;
      if (cl.length === 0) cut = units[b].s;
      else if (cl.length === 1) cut = cl[0].s;
      else {
        const j = cl.map(u => u.str);
        cut = cl[cl.length - 1].s;
        if (cl.length >= 3) {
          const s3 = j.slice(-3).join(''), s2 = j.slice(-2).join('');
          if (ONSET3.has(s3) && cl.length > 3) cut = cl[cl.length - 3].s;
          else if (ONSET2.has(s2)) cut = cl[cl.length - 2].s;
        } else if (j[0] === 'sch' && 'wlmnr'.includes(j[1])) cut = cl[0].s;
        else if (KEEP2.has(j.join(''))) cut = cl[0].s;
      }
      cuts.push(cut);
    }
    // Nachsilben: wirk-lich, Lehr-ling
    for (const sf of SUFFIX) {
      const p = n - sf.length;
      if (w.endsWith(sf) && p > 1 && !isV(w[p - 1])) {
        const k = cuts.length - 1; if (k > 0 && Math.abs(cuts[k] - p) <= 2 && cuts[k - 1] < p) cuts[k] = p;
        break;
      }
    }
    // Vorsilben vor Konsonanten-Anlaut: ge-stoh-len, ver-steckt, ab-lau-fen
    for (const p of PREFIX_C) {
      if (w.startsWith(p) && w.length > p.length + 3 && !isV(w[p.length]) && cuts.length > 1 && cuts[1] > p.length && cuts[1] - p.length <= 2) {
        const rest = w.slice(p.length);
        const on = /^(schw|schl|schm|schn|schr|sch|spr|str|sp|st|tr|br|dr|gr|kr|pr|bl|pl|kl|gl|fl|fr|zw|kn)/.exec(rest);
        if (on && cuts[1] <= p.length + on[0].length) cuts[1] = p.length;
        break;
      }
    }
    // Vorsilben vor Vokal: ver-ir-ren, Er-in-ne-rung, un-end-lich
    for (const p of PREFIX) {
      if (w.startsWith(p) && w.length > p.length + 2 && isV(w[p.length]) && !(w[p.length] === 'i' && w[p.length + 1] === 'e')) {
        // Ersetze den Schnitt, der zwischen dem ersten und zweiten Kern liegt
        if (cuts.length > 1 && Math.abs(cuts[1] - p.length) <= 2) cuts[1] = p.length;
        break;
      }
    }
    return cuts;
  }

  function splitPart(part) {
    const low = part.toLowerCase();
    if (EX[low]) {
      const ex = EX[low]; if (ex === 'ISS') return [part];
      const res = []; let pos = 0;
      for (const s of ex.split('|')) { res.push(part.substr(pos, s.length)); pos += s.length; }
      return res;
    }
    if (part.length < 3 || /\d/.test(part)) return [part];
    const cuts = core(low);
    const res = [];
    for (let k = 0; k < cuts.length; k++) res.push(part.slice(cuts[k], k + 1 < cuts.length ? cuts[k + 1] : part.length));
    return res.filter(Boolean);
  }

  // Zerlegt ein Wort in Silben. Bindestriche bleiben als eigene Teile erhalten.
  window.silben = function (word) {
    const out = [];
    word.split(/(-)/).forEach(p => { if (p === '-') { if (out.length) out[out.length - 1] += '-'; } else if (p) out.push(...splitPart(p)); });
    return out;
  };
})();
