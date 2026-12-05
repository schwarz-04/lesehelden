// Zauberlehrling – Englisch (Sprachenwüste): Vokabeln, Grammatik und Lesen
// Vokabeln aus dem Schulbuch, Unit 1 „It's fun at home" (Check-in, Station 1, Station 2, Unit task, Story) und Pick-up B.
// Neue Unit: weitere Kapitel mit area: 'vok' und unit: 2 anlegen (eigene IDs, z. B. 'v21', 'v22' …).
// Format einer Vokabel: "englisch|deutsch|Beispielsatz|Hinweis" (Beispiel und Hinweis dürfen fehlen)
'use strict';
(function () {
  const GEN = window.GEN, SKILL = window.SKILL;
  const parse = list => list.map(s => { const [en, de, ex, note] = s.split('|'); return { en, de, ex: ex || '', note: note || '' }; });

  // ---------- Wortlisten Unit 1 ----------
  const W = {
    v1: parse([
      "at home|zu Hause|Luke is at home.", "family|Familie|Pia and her parents are a family.", "to live|wohnen; leben|We live in Greenwich.",
      "flat|Wohnung|Pia's flat is in Cologne.", "in the street|in der Straße; auf der Straße|Sherlock is in the street.", "house|Haus|Luke's house is in Greenwich.",
      "door|Tür|That's his house – with the green door.", "TV|Fernsehen; Fernseher|The TV is in the living room.|TV ist die Abkürzung für television.",
      "chair|Stuhl; Sessel", "table|Tisch|Can you see a table in the picture?", "shower|Dusche",
      "bath|Bad; Badewanne|It's fun for Sherlock in the bath and in the shower too!", "toilet|Toilette|Where's the toilet, please?",
      "bed|Bett|I love my bed.", "clock|Uhr|That's a nice clock!", "wardrobe|Kleiderschrank|Look! A mouse! – Where? – In the wardrobe!",
      "cupboard|Küchenschrank; Schrank||Das „p“ wird nicht gesprochen.", "cooker|Herd|The cooker is in the kitchen.",
      "living room|Wohnzimmer|The TV is in the living room.", "bedroom|Schlafzimmer|Luke's wardrobe is in his bedroom.",
      "kitchen|Küche|The cooker is in the kitchen.", "bathroom|Bad; Badezimmer||im Bad = in the bathroom, in der Badewanne = in the bath",
      "good|gut|Luke and Sherlock are good friends.", "biscuit|Keks|Here's a biscuit for you, Sherlock. – Woof!",
      "under|unter|Sherlock! Your ball is under the table.", "to help|helfen|Can you help me, please?",
      "to collect|sammeln|Let's collect words for 'at home'.", "new|neu|I'm new in London.", "small|klein||Gegenteil: big (groß)"
    ]),
    v2: parse([
      "sister|Schwester|Is Holly Luke's sister?", "little|klein|Jamie is Luke's little brother.|little sister ↔ big sister",
      "brother|Bruder||brother ↔ sister", "father|Vater|Luke's father is English.", "mother|Mutter|Your mother and your father are your parents.",
      "cousin|Cousin; Cousine|Jan is Luke's cousin in Cracow.", "only child|Einzelkind", "dad|Papa", "mum|Mama|Hello, Mum!|Mum und Dad schreibt man nur als Name groß: Hello, Mum! Aber: Where's Luke's mum?",
      "uncle|Onkel||Familienbezeichnungen schreibt man als Name groß: Uncle Jack.", "aunt|Tante|Luke's Aunt Mila is his cousin's mum.|aunt ↔ uncle",
      "grandad|Opa", "grandma|Oma|Your mother's or your father's mother.", "family tree|Stammbaum",
      "she's|sie ist|Irina is Luke's big sister. She's OK.|she's = she is", "he's|er ist|Jamie is Luke's brother. He's eight.|he's = he is",
      "isn't|ist nicht|Luke's mother isn't English.|isn't = is not", "an|ein; eine|an animal, an idea|Vor a, e, i, o, u wird a zu an.",
      "Tell me about ...|Erzähle mir von ...", "to say hello (to)|grüßen; Grüße ausrichten (an)|Please say hello to your parents from me."
    ]),
    v3: parse([
      "nice|nett", "cool|cool", "great|großartig", "fun|witzig; Spaß", "OK|in Ordnung", "crazy|verrückt", "quiet|ruhig; still; leise|Mice and rabbits are quiet animals.",
      "tall|groß (Person)", "friendly|freundlich", "clever|schlau", "silly|albern; dumm; doof|That's a silly game!", "noisy|laut", "short|klein (Person); kurz",
      "guinea pig|Meerschweinchen", "language|Sprache|English is a language.", "only|nur; bloß; erst", "wrong|falsch||Das „w“ wird nicht gesprochen. wrong ↔ right",
      "Thanks.|Danke.||Thanks. = Thank you.", "very|sehr|Your house is very nice.", "some|einige; ein paar; etwas|Here are some holiday photos.",
      "of|von|Look! This is a photo of Pia.", "to|zu; nach|Let's go to the boating lake.", "always|immer; ständig|Let's go to the boating lake. That's always fun!",
      "easy|einfach; leicht|English is easy for me!"
    ]),
    v4: parse([
      "problem|Problem; Schwierigkeit|Cats in the house? That's a big problem for Tony!", "there is / there are|da ist / da sind; es gibt|There's a dog. And there are two cats.",
      "there|da; dort; dorthin||there ↔ here", "garden|Garten|Luke and his family live in a house with a garden.", "behind|hinter|Is there a garden behind your house?",
      "next to|neben|That's Lou next to me.", "in front of|vor (Ort)|There's a car in front of the house.|in front of ↔ behind",
      "in the middle (of)|in der Mitte (von); mitten in|I live in the middle of London.", "on the right|auf der rechten Seite; rechts", "on the left|auf der linken Seite; links",
      "on|auf|Sherlock is on the bed.", "in|in|Sherlock is in the bath.", "floor|Fußboden|Your things are everywhere on the floor!", "loft|Dachboden|Where's your new bedroom? – In the loft.",
      "wall|Wand; Mauer|What colour are the walls in your room?", "everywhere|überall|The park is great for rabbits. They're everywhere.",
      "car|Auto", "Mr|Herr (Anrede)|Mr Elliot is Luke's father.", "Mrs|Frau (Anrede)||Achtung Aussprache: [ˈmɪsɪz]", "now|jetzt; nun|Great! Now we can go to the park.",
      "again|wieder; noch einmal|Can you say that again, please?"
    ]),
    v5: parse([
      "lamp|Lampe", "mirror|Spiegel", "shelf|Regal||Mehrzahl: shelves", "rug|Teppich; Vorleger", "guitar|Gitarre", "skateboard|Skateboard", "poster|Poster",
      "toy|Spielzeug", "cuddly toy|Stofftier", "computer|Computer", "own|eigene; eigener; eigenes|This is my own room.|own steht immer nach my, your, his, her …",
      "idea|Idee; Einfall|Let's go to the park with Sherlock. – Great idea!", "to listen (to)|zuhören; anhören||Das „t“ in listen wird nicht gesprochen.",
      "fridge|Kühlschrank|There's only a small fridge in our kitchen.", "address|Adresse||Achte auf die Schreibung: zwei d und zwei s.",
      "answer|Antwort||Das „w“ wird nicht gesprochen.", "its|sein; seine; ihr; ihre|What's its name?|It's = es ist, its = sein/ihr",
      "to remember|sich erinnern (an); sich merken|Do you remember the cabin boy's name?", "or|oder|Who is English? Pia or Olivia?",
      "more|mehr; weitere|More dogs are great – but not more cats.", "from ... to|von ... bis|Say the numbers from 13 to 20."
    ]),
    v7: parse([
      "fantasy|Fantasie; Traum-|No, it's a fantasy house.", "to draw|zeichnen|Let's draw a picture.", "step|Stufe; Schritt",
      "roof|Dach", "window|Fenster", "hall|Flur", "cellar|Keller", "terrace|Terrasse", "balcony|Balkon", "garage|Garage", "shed|Schuppen",
      "busy|beschäftigt; belebt|Not now. I'm busy. Sorry!|Achtung Aussprache: [ˈbɪzi]", "who|wer; wem; wen", "Who ... for?|Für wen ...?|A new bedroom! Who is it for: Luke or Jamie?",
      "to explore|erkunden; erforschen|A new park? Great! Let's go and explore!", "best|beste; bester; bestes|Olivia is Holly's best friend.",
      "bag|Tasche; Tüte|What's in Olivia's bag?", "maybe|vielleicht|Ding-dong! Who's that? – Maybe it's Olivia.", "after|nach (zeitlich)|Let's go to the park after school.",
      "visit|Besuch", "outside|draußen; nach draußen|Where's Sherlock? – He's outside in the garden.", "awful|schrecklich; furchtbar|A mouse in the house? Oh no! This is awful!",
      "Don't worry!|Keine Sorge!|It's OK. Don't worry!", "sentence|Satz|There are two or more words in a sentence.", "right|richtig|Is Luke eleven? – Yes, that's right.",
      "ending|Ende; Schluss (einer Geschichte)", "to talk about|sprechen über; erzählen von|Talk about your family."
    ]),
    v8: parse([
      "day|Tag|It's a nice day for the boating lake.", "happy|glücklich; froh|Lou is happy.", "can't|kann nicht; können nicht|Where's Mr Fluff? I can't see him.|Aussprache: can [æ], can't [ɑː]",
      "to meet|treffen; sich treffen|Let's meet in the park.", "to show|zeigen|Please show me your new skates.", "game|Spiel", "to want (to)|wollen; mögen|I want to play a game.",
      "to play|spielen|Let's play football.", "boring|langweilig|That's boring! ↔ That's fun!", "You're into sports.|Du magst doch Sport.",
      "Try skating!|Probier mal Inlineskating!", "fast|schnell|Not so fast, Olivia!", "so|so; also|I like rabbits. They're so quiet.", "I'm sorry!|Tut mir leid!", "I'm fine.|Mir geht's gut.|I'm fine. = I'm OK.",
      "cute|niedlich; süß|I like Lou. She's so cute!", "lucky charm|Glücksbringer|Holly's lucky charm is pink.", "text (message)|SMS; Kurznachricht",
      "reading|Lesen|I love reading.", "music|Musik||Achtung Aussprache: [ˈmjuːzɪk]", "to paint|malen; anmalen", "to go swimming|schwimmen gehen|Let's go swimming.",
      "to read|lesen|This text is in English. Can you read it?", "book|Buch", "to take photos|fotografieren|Please take a photo of me!",
      "to watch|zuschauen; beobachten; ansehen||Hey, Olivia, I can skate! Watch!", "card|Karte; Spielkarte|Let's play cards.", "magazine|Zeitschrift",
      "to watch TV|fernsehen|Let's watch TV.", "Me too.|Ich auch.|I love reading. – Me too.", "bike|Fahrrad|My bike is red.",
      "football|Fußball|Let's play football.", "to go cycling|Rad fahren", "to go horse-riding|reiten", "to make music|Musik machen"
    ])
  };

  // ---------- Hilfen ----------
  const norm = s => String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/[.!?,;:„“"]/g, '').replace(/\s+/g, ' ').trim();
  const core = en => en.replace(/\s*\([^)]*\)/g, '').replace(/^to\s+/, '').trim(); // „to listen (to)“ → „listen“
  const meanings = de => de.split(/;\s*/).map(x => norm(x.replace(/\([^)]*\)/g, '')));
  const sameMeaning = (a, b) => { const A = meanings(a.de); return meanings(b.de).some(x => A.includes(x)) || norm(a.en) === norm(b.en); };
  function accepted(en) {
    const s = new Set([norm(en), norm(en.replace(/\s*\([^)]*\)/g, '')), norm(en.replace(/[()]/g, '')), norm(core(en))]);
    if (en === 'OK') s.add('okay');
    return [...s].filter(Boolean);
  }
  const typeable = w => !/\.\.\.|\//.test(w.en) && w.en.length <= 16;
  function gapOf(w) {
    if (!w.ex || /\.\.\.|\//.test(w.en) || w.ex.split(/\s+/).length < 5) return null; // kurze Sätze wären mehrdeutig
    const c = core(w.en), re = new RegExp(`(^|[^A-Za-z'])(${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[^A-Za-z'])`, 'i');
    const m = w.ex.match(re); if (!m) return null;
    return { text: w.ex.replace(re, '$1___'), word: m[2] };
  }
  // zuletzt gefragte Wörter merken, damit in einer Runde nicht dasselbe Wort zweimal kommt
  const RECENT = [];
  function pickIdx(list, ok, w) {
    if (typeof w === 'number' && list[w] && ok(list[w])) return w;
    const idx = list.map((x, i) => i).filter(i => ok(list[i]));
    const fresh = idx.filter(i => !RECENT.includes(list[i].en));
    const i = pick(fresh.length ? fresh : idx);
    RECENT.push(list[i].en); if (RECENT.length > 8) RECENT.shift();
    return i;
  }
  function distract(list, w, n, key, extra = []) {
    const pool = shuffle(list.concat(extra).filter(x => !sameMeaning(x, w)));
    const out = [];
    for (const x of pool) { if (out.length >= n) break; if (!out.some(o => norm(o[key]) === norm(x[key])) && norm(x[key]) !== norm(w[key])) out.push(x); }
    return out;
  }
  const mc = (opts) => shuffle(opts);
  const EN = t => ({ en: t });

  // ---------- Vokabel-Generatoren ----------
  function vocabGens(id, list, extra) {
    const all = () => list;
    GEN[id + '_en'] = (L, w) => {
      const i = pickIdx(list, () => true, w), x = list[i], d = distract(all(), x, 3, 'de', extra);
      return { w: i, term: x.en, stages: [{ type: 'mc', q: 'Was heißt das auf Deutsch?', term: x.en, say: ['Was heißt das auf Deutsch?', EN(core(x.en))], sayOk: EN(core(x.en)),
        opts: mc([{ t: x.de, ok: true }, ...d.map(o => ({ t: o.de, fb: `„${o.de}“ heißt auf Englisch ${o.en}.` }))]), hint: x.ex ? `Ein Beispiel: ${x.ex}` : 'Sprich das Wort laut aus. Erinnert es dich an ein deutsches Wort?', why: `${x.en} = ${x.de}` }] };
    };
    GEN[id + '_de'] = (L, w) => {
      const i = pickIdx(list, () => true, w), x = list[i], d = distract(all(), x, 3, 'en', extra);
      return { w: i, term: x.de, stages: [{ type: 'mc', q: 'Wie heißt das auf Englisch?', term: x.de, sayOk: EN(core(x.en)),
        opts: mc([{ t: x.en, ok: true }, ...d.map(o => ({ t: o.en, fb: `${o.en} heißt „${o.de}“.` }))]), hint: `Das englische Wort beginnt mit „${x.en[0]}“.`, why: `${x.de} = ${x.en}${x.note ? '. ' + x.note : ''}` }] };
    };
    GEN[id + '_hear'] = (L, w) => {
      const i = pickIdx(list, () => true, w), x = list[i], d = distract(all(), x, L >= 3 ? 3 : 2, 'de', extra);
      return { w: i, term: x.en, stages: [{ type: 'mc', listen: true, q: 'Hör gut zu! Was bedeutet das Wort?', say: [EN(core(x.en))], sayOk: EN(core(x.en)),
        opts: mc([{ t: x.de, ok: true }, ...d.map(o => ({ t: o.de, fb: `Das war nicht ${o.en}. Hör noch einmal hin.` }))]), hint: 'Tippe noch einmal auf 🔊 und hör genau hin.', why: `Du hast „${x.en}“ gehört. Das heißt ${x.de}.` }] };
    };
    GEN[id + '_type'] = (L, w) => {
      const i = pickIdx(list, typeable, w), x = list[i], ans = x.en.replace(/\s*\(to\)$/, '');
      const pattern = L <= 1 ? ans.split('').map((ch, k) => k === 0 ? ch : ch === ' ' ? '  ' : /[A-Za-z]/.test(ch) ? '_' : ch).join(' ') : L === 2 ? `${ans[0]} …` : '';
      return { w: i, term: x.de, stages: [{ type: 'type', q: 'Schreib das Wort auf Englisch.', term: x.de, ans, acc: accepted(x.en), pattern, sayOk: EN(core(x.en)),
        hint: `Das Wort beginnt mit „${ans[0]}“ und hat ${ans.replace(/[^A-Za-z]/g, '').length} Buchstaben.${x.note ? ' ' + x.note : ''}`, why: `${x.de} = ${ans}`, sol: [[ans, x.de]] }] };
    };
    GEN[id + '_gap'] = (L, w) => {
      const i = pickIdx(list, x => !!gapOf(x), w), x = list[i], g = gapOf(x), d = distract(all(), x, 3, 'en', extra).map(o => core(o.en));
      return { w: i, term: g.text, stages: [{ type: 'mc', q: 'Welches Wort fehlt im Satz?', term: g.text, say: ['Welches Wort fehlt?', EN(g.text.replace('___', '…'))], sayOk: EN(x.ex),
        opts: mc([{ t: g.word, ok: true }, ...d.map(o => ({ t: o, fb: 'Lies den Satz noch einmal mit diesem Wort. Passt es?' }))]), hint: `Gesucht ist das Wort für „${x.de}“.`, why: x.ex }] };
    };
    GEN[id + '_match'] = L => {
      const n = L <= 1 ? 4 : 5, picked = [];
      for (const x of shuffle(list)) { if (picked.length >= n) break; if (!picked.some(p => sameMeaning(p, x))) picked.push(x); }
      return { term: picked.map(p => p.en).join(', '), stages: [{ type: 'match', q: 'Finde die Paare: Tippe ein englisches Wort und dann seine Bedeutung.', pairs: picked.map(p => [p.en, p.de.split(/;\s*/)[0]]),
        hint: 'Tippe auf ein englisches Wort, dann hörst du es. Welches deutsche Wort passt dazu?', sol: picked.map(p => [p.en, p.de]) }] };
    };
    SKILL[id + '_en'] = 'Englisch → Deutsch'; SKILL[id + '_de'] = 'Deutsch → Englisch'; SKILL[id + '_hear'] = 'Wörter hören'; SKILL[id + '_type'] = 'Wörter schreiben';
    SKILL[id + '_gap'] = 'Lückensätze'; SKILL[id + '_match'] = 'Paare finden';
    const gens = [[id + '_en', 2], [id + '_de', 2], [id + '_hear', 2], [id + '_type', 2], [id + '_match', 1]];
    if (list.filter(gapOf).length >= 4) gens.push([id + '_gap', 1]);
    return gens;
  }
  // Lern-Szenen: Wörter in Gruppen zu 6, jede Zeile zum Anhören
  function vocabScenes(intro, list, outro) {
    const sc = [{ k: 'story', who: 'pi', t: intro }];
    for (let k = 0; k < list.length; k += 6) sc.push({ k: 'vocab', title: `Neue Wörter ${k / 6 + 1} von ${Math.ceil(list.length / 6)}`, words: list.slice(k, k + 6).map(x => ({ en: x.en, de: x.de, ex: x.ex, note: x.note, say: core(x.en) === x.en ? x.en : x.en.replace(/\s*\([^)]*\)/g, '') })) });
    sc.push({ k: 'story', who: 'pi', t: outro || 'Sprich jedes Wort laut nach. Dann merkst du es dir viel besser! Jetzt üben wir die Wörter.' });
    return sc;
  }
  const bookOf = (spruch, title, rule, list, warn) => ({ spruch, title, rule, formula: list.slice(0, 4).map(x => x.en).join('  ·  '), ex: list.map(x => `${x.en} – ${x.de}`), warn });

  // ---------- Zahlen 13 bis 100 ----------
  const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const numWord = n => n === 100 ? 'a hundred' : n < 10 ? ONES[n] : n < 20 ? TEENS[n - 10] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  const numRange = L => L <= 1 ? ri(13, 30) : L === 2 ? ri(13, 70) : ri(13, 100);
  function numWrong(n) {
    const out = new Set(), t = Math.floor(n / 10), o = n % 10;
    if (n >= 13 && n <= 19) out.add(numWord((n - 10) * 10)); // thirteen ↔ thirty
    if (n >= 30 && n % 10 === 0 && n < 100) out.add(numWord(n / 10 + 10));
    if (t >= 2 && o) { out.add(numWord(o * 10 + t)); out.add(numWord(n + (n % 10 === 9 ? -1 : 1))); }
    if (t === 4) out.add(numWord(n).replace('forty', 'fourty'));
    const arr = [...out].filter(x => x !== numWord(n));
    while (arr.length < 3) { const m = ri(13, 99), w = numWord(m); if (m !== n && !arr.includes(w)) arr.push(w); }
    return arr.slice(0, 3);
  }
  GEN.num_word = L => { const n = numRange(L); return { term: String(n), stages: [{ type: 'mc', q: 'Wie heißt die Zahl auf Englisch?', term: String(n), sayOk: EN(numWord(n)),
    opts: mc([{ t: numWord(n), ok: true }, ...numWrong(n).map(t => ({ t, fb: `${t} ist eine andere Zahl${/fourty/.test(t) ? ' und wird so auch nicht geschrieben' : ''}.` }))]), hint: n > 20 ? 'Erst die Zehner, dann ein Bindestrich, dann die Einer: twenty-one.' : 'Die Zahlen von 13 bis 19 enden auf -teen.', why: `${n} = ${numWord(n)}` }] }; };
  GEN.num_read = L => { const n = numRange(L); return { term: numWord(n), stages: [{ type: 'num', q: 'Welche Zahl ist das? Tippe sie ein.', term: numWord(n), ans: n, sayOk: EN(numWord(n)), hint: 'Lies zuerst die Zehner (twenty, thirty …), dann die Einer.', why: `${numWord(n)} = ${n}`, sol: [[numWord(n), String(n)]] }] }; };
  GEN.num_hear = L => { const n = numRange(L); return { term: String(n), stages: [{ type: 'num', listen: true, q: 'Hör gut zu! Welche Zahl hörst du? Tippe sie ein.', say: [EN(numWord(n))], ans: n, sayOk: EN(numWord(n)), hint: '-teen wird lang und betont gesprochen (thir-TEEN), -ty kurz (THIR-ty).', why: `Du hast ${numWord(n)} gehört. Das ist ${n}.`, sol: [[numWord(n), String(n)]] }] }; };
  GEN.num_teen = () => { const k = ri(3, 9), teen = k + 10, ty = k * 10, n = Math.random() < .5 ? teen : ty; return { term: String(n), stages: [{ type: 'mc', listen: true, q: 'Hör gut zu! Ist das -teen oder -ty?', say: [EN(numWord(n))], sayOk: EN(numWord(n)),
    opts: [{ t: String(teen), ok: n === teen, fb: `${teen} ist ${numWord(teen)}.` }, { t: String(ty), ok: n === ty, fb: `${ty} ist ${numWord(ty)}.` }], hint: 'Bei -teen ist das Ende lang und betont: thir-TEEN. Bei -ty ist der Anfang betont: THIR-ty.', why: `${numWord(n)} = ${n}` }] }; };
  GEN.num_type = L => { const n = L <= 1 ? ri(13, 20) : numRange(L), ans = numWord(n); return { term: String(n), stages: [{ type: 'type', q: 'Schreib die Zahl auf Englisch.', term: String(n), ans, acc: n === 100 ? ['a hundred', 'one hundred', 'hundred'] : [ans, ans.replace('-', ' ')], sayOk: EN(ans), pattern: L <= 1 ? `${ans[0]} …` : '',
    hint: n > 20 ? 'Zehner, Bindestrich, Einer. Achtung: forty schreibt man ohne u!' : 'Die Zahlen von 13 bis 19 enden auf -teen.', why: `${n} = ${ans}`, sol: [[ans, String(n)]] }] }; };
  GEN.num_calc = L => { const a = ri(1, L >= 2 ? 5 : 3) * 10, b = ri(1, 4) * 10 + (L >= 3 ? ri(1, 9) : 0), n = Math.min(100, a + b); return { term: `${numWord(a)} + ${numWord(b)}`, stages: [{ type: 'mc', q: 'Rechne auf Englisch! Was kommt heraus?', term: `${numWord(a)} + ${numWord(b)}`, say: ['Rechne auf Englisch!', EN(`${numWord(a)} plus ${numWord(b)}`)], sayOk: EN(numWord(n)),
    opts: mc([{ t: numWord(n), ok: true }, ...numWrong(n).map(t => ({ t, fb: 'Rechne erst mit Ziffern, dann übersetze.' }))]), hint: `${numWord(a)} = ${a}, ${numWord(b)} = ${b}.`, why: `${a} + ${b} = ${n} = ${numWord(n)}` }] }; };
  Object.assign(SKILL, { num_word: 'Zahlen auf Englisch', num_read: 'Zahlwörter lesen', num_hear: 'Zahlen hören', num_teen: '-teen oder -ty', num_type: 'Zahlen schreiben', num_calc: 'Rechnen auf Englisch' });
  const NUMLIST = [13, 14, 15, 16, 17, 18, 19, 20, 21, 30, 40, 50, 60, 70, 80, 90, 100].map(n => ({ en: numWord(n), de: String(n), ex: '', note: n === 40 ? 'forty schreibt man ohne u!' : n === 21 ? 'Zehner, Bindestrich, Einer: twenty-one, thirty-five …' : '' }));

  // ---------- Grammatik ----------
  const NOUNS = parse([
    "apple|ein Apfel", "animal|ein Tier", "idea|eine Idee", "uncle|ein Onkel", "aunt|eine Tante", "orange|eine Orange", "answer|eine Antwort", "address|eine Adresse",
    "egg|ein Ei", "elephant|ein Elefant", "owl|eine Eule", "ice cream|ein Eis", "umbrella|ein Regenschirm", "old house|ein altes Haus", "English book|ein Englischbuch",
    "dog|ein Hund", "cat|eine Katze", "house|ein Haus", "flat|eine Wohnung", "family|eine Familie", "chair|ein Stuhl", "table|ein Tisch", "bed|ein Bett", "clock|eine Uhr",
    "guinea pig|ein Meerschweinchen", "garden|ein Garten", "problem|ein Problem", "car|ein Auto", "sister|eine Schwester", "brother|ein Bruder", "rabbit|ein Kaninchen",
    "mouse|eine Maus", "biscuit|ein Keks", "lamp|eine Lampe", "mirror|ein Spiegel", "guitar|eine Gitarre", "poster|ein Poster", "computer|ein Computer", "bag|eine Tasche",
    "bike|ein Fahrrad", "book|ein Buch", "game|ein Spiel", "new bike|ein neues Fahrrad", "cousin|ein Cousin"
  ]);
  const art = n => /^[aeiou]/i.test(n) ? 'an' : 'a';
  GEN.an_pick = (L, w) => { const i = pickIdx(NOUNS, () => true, w), x = NOUNS[i], a = art(x.en); return { w: i, term: `___ ${x.en}`, stages: [{ type: 'mc', q: 'a oder an?', term: `___ ${x.en}`, sayOk: EN(`${a} ${x.en}`),
    opts: [{ t: 'a', ok: a === 'a', fb: `„${x.en}“ beginnt mit einem Vokal (a, e, i, o, u). Dann heißt es an.` }, { t: 'an', ok: a === 'an', fb: `„${x.en}“ beginnt nicht mit a, e, i, o oder u. Dann heißt es a.` }], hint: 'Schau auf den ersten Buchstaben: a, e, i, o, u → an.', why: `${a} ${x.en} (${x.de})` }] }; };
  GEN.an_which = () => { const ok = pick(NOUNS), wrong = shuffle(NOUNS.filter(x => x !== ok)).slice(0, 3); const opts = [{ t: `${art(ok.en)} ${ok.en}`, ok: true }, ...wrong.map(x => ({ t: `${art(x.en) === 'a' ? 'an' : 'a'} ${x.en}`, fb: `Richtig wäre: ${art(x.en)} ${x.en}.` }))];
    return { term: ok.en, stages: [{ type: 'mc', q: 'Nur eins ist richtig geschrieben. Welches?', opts: mc(opts), sayOk: EN(`${art(ok.en)} ${ok.en}`), hint: 'Vor a, e, i, o, u steht an, sonst a.', why: `${art(ok.en)} ${ok.en}` }] }; };
  GEN.an_type = (L, w) => { const i = pickIdx(NOUNS, x => x.en.length < 14, w), x = NOUNS[i], ans = `${art(x.en)} ${x.en}`; return { w: i, term: x.de, stages: [{ type: 'type', q: 'Schreib auf Englisch, mit a oder an.', term: x.de, ans, acc: [norm(ans)], pattern: `___ ${x.en}`, sayOk: EN(ans),
    hint: `Das Nomen heißt ${x.en}. Beginnt es mit a, e, i, o oder u?`, why: `${x.de} = ${ans}`, sol: [[ans, x.de]] }] }; };
  const AN_SENT = ["Look! That's ___ elephant.", "I have ___ new bike.", "Sherlock is ___ dog.", "That's ___ great idea!", "Here's ___ apple for you.", "Is there ___ cooker in the kitchen?", "Uncle Jack has ___ old car.", "This is ___ English book.", "There's ___ mouse in the wardrobe!", "Mila is ___ aunt of Luke."];
  GEN.an_sent = (L, w) => { const i = typeof w === 'number' && AN_SENT[w] ? w : ri(0, AN_SENT.length - 1), s = AN_SENT[i], next = s.split('___ ')[1], a = art(next); return { w: i, term: s, stages: [{ type: 'mc', q: 'Was fehlt: a oder an?', term: s, sayOk: EN(s.replace('___', a)),
    opts: [{ t: 'a', ok: a === 'a', fb: 'Das nächste Wort beginnt mit einem Vokal. Dann heißt es an.' }, { t: 'an', ok: a === 'an', fb: 'Das nächste Wort beginnt nicht mit a, e, i, o, u. Dann heißt es a.' }], hint: 'Schau auf das Wort direkt nach der Lücke.', why: s.replace('___', a) }] }; };
  Object.assign(SKILL, { an_pick: 'a oder an', an_which: 'a/an erkennen', an_type: 'a/an schreiben', an_sent: 'a/an im Satz' });

  const SUBJ_P = [['Emma', 'She', 'is'], ['Tom', 'He', 'is'], ['The dog', 'It', 'is'], ['Mum and Dad', 'They', 'are'], ['Tom and I', 'We', 'are'], ['My sister', 'She', 'is'], ['Grandad', 'He', 'is'], ['The house', 'It', 'is'],
    ['Lucy and Ben', 'They', 'are'], ['The cats', 'They', 'are'], ['My brother and I', 'We', 'are'], ['The guinea pig', 'It', 'is'], ['Aunt Mila', 'She', 'is'], ['Mr Brown', 'He', 'is'], ['You and Emma', 'You', 'are']];
  const PRED = ['nice', 'in the garden', 'at home', 'very noisy', 'in the kitchen', 'happy', 'eleven', 'cool'];
  GEN.pr_replace = (L, w) => { const i = typeof w === 'number' && SUBJ_P[w] ? w : ri(0, SUBJ_P.length - 1), [s, p, v] = SUBJ_P[i], pr = pick(PRED); const others = ['He', 'She', 'It', 'We', 'They', 'You'].filter(x => x !== p);
    return { w: i, term: `${s} ${v} ${pr}. → ___ ${v} ${pr}.`, stages: [{ type: 'mc', q: 'Welches Pronomen passt?', term: `${s} ${v} ${pr}. → ___ ${v} ${pr}.`, sayOk: EN(`${p} ${v} ${pr}.`),
      opts: mc([{ t: p, ok: true }, ...shuffle(others).slice(0, 3).map(t => ({ t, fb: `„${s}“ ist ${p === 'They' ? 'mehr als eine Person oder Sache' : p === 'It' ? 'ein Tier oder eine Sache' : p === 'We' ? 'eine Gruppe mit „I“' : 'eine Person'}.` }))]),
      hint: 'he = ein Junge/Mann, she = ein Mädchen/eine Frau, it = Tier oder Sache, they = mehrere.', why: `${s} → ${p}` }] }; };
  const PRON_DE = [['ich', 'I'], ['du', 'you'], ['er', 'he'], ['sie (ein Mädchen)', 'she'], ['es', 'it'], ['wir', 'we'], ['ihr', 'you'], ['sie (mehrere)', 'they']];
  GEN.pr_de = () => { const [de, en] = pick(PRON_DE); return { term: de, stages: [{ type: 'mc', q: 'Wie heißt das Pronomen auf Englisch?', term: de, sayOk: EN(en),
    opts: mc([{ t: en, ok: true }, ...shuffle(['I', 'you', 'he', 'she', 'it', 'we', 'they'].filter(x => x !== en)).slice(0, 3).map(t => ({ t, fb: `${t} heißt „${PRON_DE.filter(p => p[1] === t).map(p => p[0]).join(' / ')}“.` }))]), hint: 'I, you, he, she, it, we, you, they', why: `${de} = ${en}` }] }; };
  const BE = [['I', 'am'], ['You', 'are'], ['He', 'is'], ['She', 'is'], ['It', 'is'], ['We', 'are'], ['They', 'are'], ['Emma', 'is'], ['My parents', 'are'], ['Sherlock', 'is']];
  GEN.be_form = () => { const [s, v] = pick(BE), pr = pick(PRED); return { term: `${s} ___ ${pr}.`, stages: [{ type: 'mc', q: 'am, is oder are?', term: `${s} ___ ${pr}.`, sayOk: EN(`${s} ${v} ${pr}.`),
    opts: ['am', 'is', 'are'].map(t => ({ t, ok: t === v, fb: t === 'am' ? 'am gibt es nur bei I.' : t === 'is' ? 'is steht bei he, she, it oder einer Person/Sache.' : 'are steht bei you, we, they oder mehreren.' })), hint: 'I am · you are · he/she/it is · we/you/they are', why: `${s} ${v} ${pr}.` }] }; };
  const SHORT = [['I am', "I'm"], ['you are', "you're"], ['he is', "he's"], ['she is', "she's"], ['it is', "it's"], ['we are', "we're"], ['they are', "they're"], ['is not', "isn't"], ['are not', "aren't"]];
  GEN.be_short = () => { const [l, s] = pick(SHORT); return { term: l, stages: [{ type: 'type', q: 'Schreib die Kurzform.', term: l, ans: s, acc: [norm(s)], sayOk: EN(s), pattern: '', hint: "Der Apostroph ' ersetzt die weggelassenen Buchstaben.", why: `${l} = ${s}`, sol: [[s, l]] }] }; };
  Object.assign(SKILL, { pr_replace: 'Pronomen einsetzen', pr_de: 'Pronomen übersetzen', be_form: 'am, is, are', be_short: 'Kurzformen' });

  const POSS = [['ich', 'mein', 'I', 'my'], ['du', 'dein', 'you', 'your'], ['er', 'sein', 'he', 'his'], ['sie (ein Mädchen)', 'ihr', 'she', 'her'], ['es', 'sein', 'it', 'its'], ['wir', 'unser', 'we', 'our'], ['ihr', 'euer', 'you', 'your'], ['sie (mehrere)', 'ihr', 'they', 'their']];
  const PB = ['my', 'your', 'his', 'her', 'its', 'our', 'their'];
  GEN.pos_de = () => { const p = pick(POSS); return { term: `${p[1]} (bei ${p[2]})`, stages: [{ type: 'mc', q: `Wie heißt „${p[1]}“, wenn es zu „${p[2]}“ gehört?`, term: `${p[2]} → ___`, sayOk: EN(p[3]),
    opts: mc([{ t: p[3], ok: true }, ...shuffle(PB.filter(x => x !== p[3])).slice(0, 3).map(t => ({ t, fb: `${t} gehört zu ${POSS.filter(q => q[3] === t).map(q => q[2]).join('/')}.` }))]), hint: 'I → my, you → your, he → his, she → her, it → its, we → our, they → their', why: `${p[2]} → ${p[3]}` }] }; };
  const POS_S = [['Tom has a dog.', 'dog is cute.', 'His'], ['Emma has a guitar.', 'guitar is new.', 'Her'], ['We have a garden.', 'garden is big.', 'Our'], ['I have a bike.', 'bike is red.', 'My'],
    ['Lucy and Ben have a cat.', 'cat is quiet.', 'Their'], ['The dog has a ball.', 'ball is under the table.', 'Its'], ['You have a nice room.', 'room is cool.', 'Your'],
    ['Grandma has a clock.', 'clock is old.', 'Her'], ['Mr Brown has a car.', 'car is in the garage.', 'His'], ['My parents have a flat.', 'flat is in London.', 'Their'], ['The house has a loft.', 'loft is small.', 'Its']];
  GEN.pos_pick = (L, w) => { const i = typeof w === 'number' && POS_S[w] ? w : ri(0, POS_S.length - 1), [a, b, p] = POS_S[i]; return { w: i, term: `${a} ___ ${b}`, stages: [{ type: 'mc', q: 'Welcher Possessivbegleiter passt?', term: `${a} ___ ${b}`, sayOk: EN(`${a} ${p} ${b}`),
    opts: mc([{ t: p, ok: true }, ...shuffle(['My', 'Your', 'His', 'Her', 'Its', 'Our', 'Their'].filter(x => x !== p)).slice(0, 3).map(t => ({ t, fb: 'Wem gehört es? Schau auf den ersten Satz.' }))]), hint: 'Wem gehört es? Junge/Mann → his, Mädchen/Frau → her, Tier/Sache → its, mehrere → their.', why: `${a} ${p} ${b}` }] }; };
  const ITS = [["___ a nice house.", "It's"], ["The dog loves ___ ball.", 'its'], ["___ my birthday!", "It's"], ["The house has a garden. ___ garden is big.", 'Its'], ["Look at the cat! ___ so cute!", "It's"], ["The guinea pig is in ___ house.", 'its'], ["___ cold in the cellar.", "It's"], ["The flat is small, but ___ kitchen is big.", 'its']];
  GEN.pos_its = () => { const [s, a] = pick(ITS); const cap = s.startsWith('___'); return { term: s, stages: [{ type: 'mc', q: "its oder it's?", term: s, sayOk: EN(s.replace('___', a)),
    opts: [{ t: cap ? "It's" : "it's", ok: /'/.test(a), fb: "it's = it is (es ist). Passt „es ist“ hier?" }, { t: cap ? 'Its' : 'its', ok: !/'/.test(a), fb: 'its = sein/ihr (gehört zu einem Tier oder einer Sache).' }], hint: "Setz „it is“ ein. Wenn das passt, schreibst du it's.", why: s.replace('___', a) }] }; };
  GEN.pos_match = () => { const p = shuffle(POSS.filter(x => x[0] !== 'ihr')).slice(0, 5); return { term: 'Paare', stages: [{ type: 'match', q: 'Finde die Paare: Pronomen und Possessivbegleiter.', pairs: p.map(x => [x[2], x[3]]), hint: 'I → my, you → your, he → his, she → her, it → its, we → our, they → their', sol: p.map(x => [x[2], x[3]]) }] }; };
  Object.assign(SKILL, { pos_de: 'Possessivbegleiter übersetzen', pos_pick: 'my, his, her … einsetzen', pos_its: "its oder it's", pos_match: 'Pronomen und Begleiter' });

  const TH = [['a dog in the garden', 1], ['two cats in the kitchen', 2], ['a TV in the living room', 1], ['three chairs in the kitchen', 2], ['a mouse in the wardrobe', 1], ['some books on the shelf', 2], ['a car in front of the house', 1],
    ['five rooms in our flat', 2], ['a big bed in my bedroom', 1], ['two posters on the wall', 2], ['a guinea pig under the table', 1], ['four people in my family', 2], ['a garden behind the house', 1], ['some biscuits in the cupboard', 2]];
  GEN.th_isare = (L, w) => { const i = typeof w === 'number' && TH[w] ? w : ri(0, TH.length - 1), [s, n] = TH[i], ok = n === 1 ? "There's" : 'There are'; return { w: i, term: `___ ${s}.`, stages: [{ type: 'mc', q: "There's oder There are?", term: `___ ${s}.`, sayOk: EN(`${ok} ${s}.`),
    opts: [{ t: "There's", ok: n === 1, fb: "There's (= There is) steht nur bei einer Sache: There's a dog." }, { t: 'There are', ok: n === 2, fb: 'There are steht bei mehreren Dingen: There are two cats.' }], hint: 'Eins → There is (There\'s). Mehrere → There are.', why: `${ok} ${s}.` }] }; };
  const PREPS = [['under', 'unter'], ['on', 'auf'], ['behind', 'hinter'], ['next to', 'neben'], ['in front of', 'vor'], ['in', 'in']];
  const THINGS = [['The ball', 'Der Ball'], ['The cat', 'Die Katze'], ['The book', 'Das Buch'], ['The dog', 'Der Hund'], ['The guitar', 'Die Gitarre'], ['The skateboard', 'Das Skateboard']];
  const PLACES = [['the table', 'dem Tisch', ['under', 'on', 'behind', 'next to', 'in front of']], ['the bed', 'dem Bett', ['under', 'on', 'next to', 'in front of']], ['the wardrobe', 'dem Kleiderschrank', ['in', 'on', 'behind', 'next to', 'in front of']],
    ['the box', 'der Kiste', ['in', 'on', 'behind', 'next to', 'in front of']], ['the chair', 'dem Stuhl', ['on', 'under', 'behind', 'next to', 'in front of']], ['the tree', 'dem Baum', ['under', 'behind', 'in front of', 'next to']], ['the door', 'der Tür', ['behind', 'next to', 'in front of']]];
  const deIn = (p, place) => p === 'in' ? (place.startsWith('dem ') ? 'im ' + place.slice(4) : 'in ' + place) : `${PREPS.find(x => x[0] === p)[1]} ${place}`;
  GEN.prep_pick = () => { const [te, td] = pick(THINGS), [pe, pd, allowed] = pick(PLACES), p = pick(allowed);
    return { term: `${te} is ___ ${pe}.`, stages: [{ type: 'mc', q: `${td} ist ${deIn(p, pd)}. Welches Wort fehlt?`, term: `${te} is ___ ${pe}.`, sayOk: EN(`${te} is ${p} ${pe}.`),
      opts: mc([{ t: p, ok: true }, ...shuffle(PREPS.map(x => x[0]).filter(x => x !== p)).slice(0, 3).map(t => ({ t, fb: `${t} heißt „${PREPS.find(x => x[0] === t)[1]}“.` }))]), hint: 'under = unter, on = auf, behind = hinter, next to = neben, in front of = vor', why: `${te} is ${p} ${pe}.` }] }; };
  GEN.prep_de = () => { const [en, de] = pick(PREPS); return { term: de, stages: [{ type: 'mc', q: 'Wie heißt das auf Englisch?', term: de, sayOk: EN(en),
    opts: mc([{ t: en, ok: true }, ...shuffle(PREPS.filter(x => x[0] !== en)).slice(0, 3).map(x => ({ t: x[0], fb: `${x[0]} heißt „${x[1]}“.` }))]), hint: 'Denk an Sherlock: on the bed, under a tree, behind Pia …', why: `${de} = ${en}` }] }; };
  GEN.prep_type = () => { const [te, td] = pick(THINGS), [pe, pd, allowed] = pick(PLACES), p = pick(allowed);
    return { term: `${te} is ___ ${pe}.`, stages: [{ type: 'type', q: `${td} ist ${deIn(p, pd)}. Schreib das fehlende Wort.`, term: `${te} is ___ ${pe}.`, ans: p, acc: [p], pattern: '', sayOk: EN(`${te} is ${p} ${pe}.`), hint: `Gesucht ist „${PREPS.find(x => x[0] === p)[1]}“.`, why: `${te} is ${p} ${pe}.`, sol: [[p, PREPS.find(x => x[0] === p)[1]]] }] }; };
  Object.assign(SKILL, { th_isare: "There's / There are", prep_pick: 'Präpositionen im Satz', prep_de: 'Präpositionen übersetzen', prep_type: 'Präpositionen schreiben' });

  // ---------- Lesen ----------
  const READ = {
    r1: { title: "Emma's new home", paras: [
      "Hi! I'm Emma and I'm eleven. I'm new in Bristol. My family and I live in a small house with a big garden. There are five rooms: a living room, a kitchen, a bathroom and two bedrooms.",
      "My bedroom is in the loft. It's small, but it's my own room! There's a bed under the window and a wardrobe next to the door. My guitar is on the bed and my skateboard is under the table. Mum always says: 'Your things are everywhere on the floor!'",
      "In the kitchen there's a cooker, a fridge and a big table. Our dog Biscuit is always in the kitchen. Why? He loves biscuits! And where is Biscuit now? He's under the table, of course."],
      glos: ["Bristol|eine Stadt in England", "window|Fenster", "of course|natürlich", "why|warum"],
      q: [["How old is Emma?", "eleven", "ten", "twelve", "thirteen"], ["Where does Emma live now?", "in Bristol", "in London", "in Cologne", "in Greenwich"], ["Emma's house is …", "small", "big", "noisy", "crazy"],
        ["How many rooms are there?", "five", "three", "four", "six"], ["Where is Emma's bedroom?", "in the loft", "in the cellar", "next to the kitchen", "in the garden"], ["Where is the bed?", "under the window", "next to the door", "in the kitchen", "behind the wardrobe"],
        ["Where is the wardrobe?", "next to the door", "under the window", "in the kitchen", "behind the house"], ["Where is Emma's guitar?", "on the bed", "under the table", "in the wardrobe", "next to the door"],
        ["What's in the kitchen?", "a cooker, a fridge and a table", "a bed and a wardrobe", "a bath and a shower", "a TV and a computer"], ["Who is Biscuit?", "Emma's dog", "Emma's brother", "Emma's cat", "Emma's friend"],
        ["Where is Biscuit now?", "under the table", "in the garden", "on the bed", "in the loft"]],
      tf: [["Emma is new in Bristol.", 1], ["The garden is small.", 0], ["Emma's bedroom is big.", 0], ["The skateboard is under the table.", 1], ["Biscuit loves biscuits.", 1], ["There are three bedrooms.", 0], ["Emma's things are everywhere on the floor.", 1], ["There's a TV in the kitchen.", 0]] },
    r2: { title: "Tom's crazy family", paras: [
      "Hello, I'm Tom. I live in a flat in the middle of Manchester with my mum, my dad and my little sister Lily. Lily is seven. She's very noisy, but she's nice. My big brother Sam isn't at home now. He lives in London.",
      "My grandma lives next to us. She's seventy-three, but she isn't quiet. She's crazy and fun! She can play the guitar, and she always has biscuits for me.",
      "We have two guinea pigs. Their names are Pip and Pop. They're cute and very quiet. My hobbies? I play football and I go swimming after school. My best friend Ali is into computer games. That's boring for me!"],
      glos: ["Manchester|eine Stadt in England", "can play|kann spielen", "hobbies|Hobbys"],
      q: [["Where does Tom live?", "in a flat in Manchester", "in a house in Bristol", "in a flat in London", "in a house with a garden"], ["Who is Lily?", "Tom's little sister", "Tom's mum", "Tom's cousin", "Tom's grandma"],
        ["How old is Lily?", "seven", "eight", "eleven", "seventeen"], ["Lily is very …", "noisy", "quiet", "tall", "boring"], ["Where does Sam live?", "in London", "in Manchester", "next to Tom", "in Bristol"],
        ["How old is Grandma?", "seventy-three", "thirty-seven", "sixty-three", "seventy"], ["What can Grandma play?", "the guitar", "football", "tennis", "computer games"],
        ["What are Pip and Pop?", "guinea pigs", "cats", "dogs", "rabbits"], ["What are Tom's hobbies?", "football and swimming", "computer games and reading", "music and painting", "tennis and skating"],
        ["Who is Ali?", "Tom's best friend", "Tom's brother", "Tom's uncle", "Tom's guinea pig"]],
      tf: [["Tom is an only child.", 0], ["Grandma lives next to Tom's family.", 1], ["Grandma is very quiet.", 0], ["The guinea pigs are noisy.", 0], ["Tom goes swimming after school.", 1], ["Computer games are boring for Tom.", 1], ["Sam lives in Manchester.", 0], ["Lily is nice.", 1]] }
  };
  function readGens(id) {
    const R = READ[id];
    GEN[id + '_q'] = (L, w) => { const i = typeof w === 'number' && R.q[w] ? w : pickIdx(R.q.map(q => ({ en: q[0] })), () => true), [q, ok, ...wr] = R.q[i];
      return { w: i, term: q, stages: [{ type: 'mc', q: 'Lies den Text und beantworte die Frage.', text: R.paras, term: q, say: [EN(q)], opts: mc([{ t: ok, ok: true }, ...wr.map(t => ({ t, fb: 'Such die Stelle im Text noch einmal.' }))]), hint: 'Such im Text nach einem Wort aus der Frage.', why: `${q} – ${ok}` }] }; };
    GEN[id + '_tf'] = (L, w) => { const i = typeof w === 'number' && R.tf[w] ? w : pickIdx(R.tf.map(q => ({ en: q[0] })), () => true), [s, r] = R.tf[i];
      return { w: i, term: s, stages: [{ type: 'mc', q: 'Right or wrong? Stimmt der Satz?', text: R.paras, term: s, say: ['Stimmt der Satz?', EN(s)], opts: [{ t: '✔ right', ok: !!r, fb: 'Lies die Stelle im Text noch einmal genau.' }, { t: '✘ wrong', ok: !r, fb: 'Lies die Stelle im Text noch einmal genau.' }], hint: 'Such die Stelle im Text und vergleiche Wort für Wort.', why: `${s} → ${r ? 'right' : 'wrong'}` }] }; };
    GEN[id + '_hear'] = (L, w) => { const sents = R.paras.join(' ').match(/[^.!?]+[.!?]/g).map(x => x.trim()).filter(x => x.split(' ').length >= 4), i = typeof w === 'number' && sents[w] ? w : ri(0, sents.length - 1);
      const wrong = shuffle(sents.filter((x, k) => k !== i)).slice(0, 2);
      return { w: i, term: sents[i], stages: [{ type: 'mc', listen: true, q: 'Hör gut zu! Welchen Satz hörst du?', say: [EN(sents[i])], opts: mc([{ t: sents[i], ok: true }, ...wrong.map(t => ({ t, fb: 'Hör noch einmal genau hin.' }))]), hint: 'Tippe noch einmal auf 🔊.', why: sents[i] }] }; };
    SKILL[id + '_q'] = 'Fragen zum Text'; SKILL[id + '_tf'] = 'Right or wrong'; SKILL[id + '_hear'] = 'Sätze hören';
    return [[id + '_q', 4], [id + '_tf', 3], [id + '_hear', 1]];
  }

  // ---------- Kapitel ----------
  const desert = ['#b8823e', '#e0b25c'], oasis = ['#1f7a74', '#2fa79c'], pyr = ['#8a5a2b', '#c8843a'], tent = ['#7a2f4f', '#b84f6f'];
  const V = (id, o) => Object.assign({ id, area: 'vok', unit: 1, bg: oasis, scenes: vocabScenes(o.intro, o.words, o.outro), gens: vocabGens(id, o.words, o.extra || []) }, o);
  const CH = [
    V('v1', { n: 'Check-in: Zuhause', kap: 'Vokabeln · Unit 1 · Check-in', law: "It's fun at home: Haus, Zimmer und Möbel", place: 'Unit 1 · Check-in', e: '🏠', words: W.v1, lm: ['🛏️', '🚪', '🛁'],
      intro: 'Willkommen in der Wörter-Oase, {N}! Hier lernst du die Wörter aus Unit 1. Wir fangen mit dem Zuhause an: Zimmer, Möbel und mehr.',
      boss: { n: 'Skorpion Scramble', e: '🦂', hp: 8, say: 'Hehe! Ich habe alle Wörter in deinem Haus durcheinandergebracht!' }, reward: 'hat_desert',
      book: bookOf("It's fun at home", 'Unit 1 · Check-in', 'Wörter rund ums Zuhause: Zimmer, Möbel und Dinge im Haus.', W.v1, 'cupboard: Das „p“ wird nicht gesprochen. Im Bad = in the bathroom, in der Badewanne = in the bath.') }),
    V('v2', { n: 'Station 1: Familie', kap: 'Vokabeln · Unit 1 · Station 1', law: 'This is my family: Familie und Verwandte', place: 'Unit 1 · Station 1', e: '👪', words: W.v2, lm: ['👵', '👨‍👩‍👧', '🌳'],
      intro: 'In Station 1 geht es um die Familie: Mutter, Vater, Geschwister, Oma, Opa, Tante und Onkel.',
      boss: { n: 'Sandschlange Sssister', e: '🐍', hp: 8, say: 'Sssss! Wer gehört zu welcher Familie? Ich verwirre euch alle!' }, reward: 'pet_parrot',
      book: bookOf('This is my family', 'Unit 1 · Station 1 · Familie', 'Familienwörter. Als Name schreibt man sie groß: Hello, Mum! Uncle Jack.', W.v2, 'Vor a, e, i, o, u wird a zu an: an animal, an idea.') }),
    V('v3', { n: 'Station 1: Wie ist jemand?', kap: 'Vokabeln · Unit 1 · Station 1', law: 'Adjektive und kleine Wörter', place: 'Unit 1 · Adjektive', e: '😎', words: W.v3, lm: ['😜', '🤫', '📣'],
      intro: 'Wie ist deine Familie? Nett, verrückt, laut oder leise? Hier lernst du Adjektive und ein paar wichtige kleine Wörter.',
      boss: { n: 'Wechsel-Echse Moody', e: '🦎', hp: 8, say: 'Mal bin ich nice, mal crazy, mal noisy! Weißt du, was das heißt?' },
      book: bookOf('Adjectives', 'Unit 1 · Station 1 · Wie ist jemand?', 'Mit Adjektiven beschreibst du Menschen und Dinge: My sister is very noisy.', W.v3, 'wrong: Das „w“ wird nicht gesprochen. wrong ↔ right') }),
    V('v4', { n: 'Station 2: Wo ist was?', kap: 'Vokabeln · Unit 1 · Station 2', law: "What's the problem? Orte und Präpositionen", place: 'Unit 1 · Station 2', e: '🧭', words: W.v4, lm: ['🚗', '🏡', '🧱'],
      intro: 'Station 2: Wo ist Sherlock? Hinter, neben, vor oder unter etwas? Hier lernst du Wörter für Orte.',
      boss: { n: 'Flaschengeist Whereami', e: '🧞', hp: 8, say: 'Wo bin ich? Hinter dir? Unter dem Tisch? Hihi!' },
      book: bookOf("What's the problem?", 'Unit 1 · Station 2 · Wo ist was?', 'Wörter für Orte: on, in, under, behind, next to, in front of.', W.v4, 'in front of ↔ behind. Mrs spricht man [ˈmɪsɪz].') }),
    V('v5', { n: 'Station 2: Mein Zimmer', kap: 'Vokabeln · Unit 1 · Station 2', law: 'Things in my room und mehr', place: 'Unit 1 · Things in my room', e: '🛋️', words: W.v5, lm: ['🎸', '🛹', '🧸'], extra: W.v1,
      intro: 'Was steht in deinem Zimmer? Lampe, Spiegel, Regal, Gitarre … Lass uns dein Zimmer auf Englisch einrichten!',
      boss: { n: 'Waschbär Messy', e: '🦝', hp: 8, say: 'Ich räume dein Zimmer um! Nichts ist mehr da, wo es hingehört!' }, reward: 'wand_quill',
      book: bookOf('Things in my room', 'Unit 1 · Station 2 · Mein Zimmer', 'Dinge in deinem Zimmer und wichtige kleine Wörter.', W.v5, "listen: Das „t“ wird nicht gesprochen. answer: Das „w“ wird nicht gesprochen. it's = es ist, its = sein/ihr.") }),
    { id: 'v6', area: 'vok', unit: 1, n: 'Zahlen 13 bis 100', kap: 'Vokabeln · Unit 1 · Station 2', law: 'Numbers 13–100', place: 'Unit 1 · Numbers', e: '🔢', bg: oasis, lm: ['🐪', '🏜️', '⭐'],
      scenes: [{ k: 'story', who: 'pi', t: 'Ein Kamel zählt Sandkörner, aber es bringt die Zahlen durcheinander. Hilf ihm! Hier lernst du die Zahlen von 13 bis 100.' },
        { k: 'vocab', title: 'Zahlen 13 bis 20', words: NUMLIST.slice(0, 8).map(x => ({ en: x.de + ' – ' + x.en, de: '', say: x.en, note: x.note })) },
        { k: 'vocab', title: 'Zehner bis 100', words: NUMLIST.slice(8).map(x => ({ en: x.de + ' – ' + x.en, de: '', say: x.en, note: x.note })) },
        { k: 'card', title: '-teen oder -ty?', html: '<p><b>13 bis 19</b> enden auf <b>-teen</b>: thirteen, fourteen …<br>Das Ende ist lang und betont: thir-<b>TEEN</b>.</p><p><b>Zehner</b> enden auf <b>-ty</b>: thirty, forty …<br>Hier ist der Anfang betont: <b>THIR</b>-ty.</p><p class="tip">✏️ Zwischen Zehner und Einer steht ein Bindestrich: <b>twenty-one</b>, <b>forty-seven</b>.<br>⚠️ <b>forty</b> schreibt man ohne u!</p>' },
        { k: 'story', who: 'pi', t: 'Hör bei den Übungen genau hin: thirteen oder thirty? Das ist der wichtigste Unterschied!' }],
      gens: [['num_word', 2], ['num_read', 2], ['num_hear', 2], ['num_teen', 2], ['num_type', 2], ['num_calc', 1]],
      boss: { n: 'Kamel Countalot', e: '🐪', hp: 8, say: 'Thirteen, thirty, fourty … äh? Ich zähle alles falsch!' }, reward: 'pet_camel',
      book: { spruch: 'Numbers', title: 'Unit 1 · Zahlen 13 bis 100', rule: '13 bis 19 enden auf -teen, die Zehner auf -ty. Zwischen Zehner und Einer steht ein Bindestrich.', formula: 'twenty-one  ·  forty-seven  ·  a hundred', ex: NUMLIST.map(x => `${x.de} – ${x.en}`), warn: 'forty schreibt man ohne u! thir-TEEN (13) ↔ THIR-ty (30)' } },
    V('v7', { n: 'Story: My fantasy house', kap: 'Vokabeln · Unit 1 · Unit task und Story', law: "My fantasy house · Where's Mr Fluff?!", place: 'Unit 1 · Unit task & Story', e: '🏰', words: W.v7, lm: ['🏚️', '🪟', '🐭'], extra: W.v4,
      intro: 'Stell dir dein Traumhaus vor! Mit Dach, Keller, Balkon und Terrasse. Dazu kommen die Wörter aus der Geschichte „Where’s Mr Fluff?!“.',
      boss: { n: 'Wüstenmaus Mopsy', e: '🐭', hp: 8, say: 'Pieps! Ich verstecke mich in deinem Traumhaus. Findest du mich?' },
      book: bookOf('My fantasy house', "Unit 1 · Unit task und Story", 'Teile eines Hauses und Wörter aus der Geschichte.', W.v7, 'busy spricht man [ˈbɪzi].') }),
    V('v8', { n: 'Pick-up B: This is fun!', kap: 'Vokabeln · Pick-up B', law: 'Hobbys und Freizeit', place: 'Pick-up B', e: '⚽', words: W.v8, lm: ['🚲', '🎸', '🏊'], unit: 1.5,
      intro: 'This is fun! Hier geht es um Hobbys: Fußball, Schwimmen, Lesen, Musik und mehr. Was machst du gern?',
      boss: { n: 'Papagei Babbel', e: '🦜', hp: 8, say: 'Krah! Boring! Boring! Ich plappere alles durcheinander!' }, reward: 'robe_union',
      book: bookOf('This is fun!', 'Pick-up B · Hobbys', 'Wörter für Freizeit und Hobbys: play football, go swimming, make music …', W.v8, "can [æ] ↔ can't [ɑː]. Sehen: see, anschauen: look at, zuschauen: watch.") }),

    { id: 'g1', area: 'gram', unit: 1, n: 'a oder an?', kap: 'Grammatik · Unit 1', law: 'Der unbestimmte Artikel', place: 'Unit 1 · a / an', e: '🅰️', bg: pyr, lm: ['🍎', '🐘', '💡'],
      scenes: [{ k: 'story', who: 'mira', t: 'Willkommen in der Grammatik-Pyramide, {N}! Hier lernst du die Regeln, mit denen die englischen Wörter zusammenhalten.' },
        { k: 'card', title: 'a oder an?', formula: 'a dog · an apple', html: '<p>Für „ein“ oder „eine“ sagt man auf Englisch <b>a</b>.</p><p>Beginnt das nächste Wort mit <b>a, e, i, o, u</b>, wird <b>a</b> zu <b>an</b>. So kann man es leichter aussprechen.</p><p class="ex">a cat · a dog · a house<br>an animal · an idea · an uncle</p>' },
        { k: 'card', title: 'Achtung!', html: '<p>Es kommt auf das <b>Wort direkt danach</b> an:</p><p class="ex">a house → an <b>o</b>ld house<br>an apple → a <b>b</b>ig apple</p>' },
        { k: 'story', who: 'pi', t: 'Schau immer auf den ersten Buchstaben des nächsten Wortes. Los geht’s!' }],
      gens: [['an_pick', 3], ['an_sent', 2], ['an_which', 2], ['an_type', 2]],
      boss: { n: 'Käfer Artikulus', e: '🪲', hp: 8, say: 'A oder an? Ich krabbel überall dazwischen!' },
      book: { spruch: 'a oder an', title: 'Grammatik · Der unbestimmte Artikel', rule: 'Vor a, e, i, o, u wird a zu an. Es kommt auf den ersten Buchstaben des nächsten Wortes an.', formula: 'a dog  ·  an apple', ex: ['a cat, a dog, a house', 'an animal, an idea, an uncle', 'an old house', 'a big apple'], warn: 'Schau immer auf das Wort direkt nach a/an.' } },
    { id: 'g2', area: 'gram', unit: 1, n: 'I, you, he … und be', kap: 'Grammatik · Unit 1', law: 'Personalpronomen und am, is, are', place: 'Unit 1 · Pronomen', e: '🙋', bg: pyr, lm: ['👦', '👧', '🐕'],
      scenes: [{ k: 'story', who: 'mira', t: 'Damit man nicht immer Namen wiederholen muss, gibt es Pronomen: he, she, it und so weiter.' },
        { k: 'card', title: 'Personalpronomen', html: '<p class="ex">I = ich · you = du<br>he = er · she = sie · it = es<br>we = wir · you = ihr · they = sie</p><p class="tip">🐕 Tiere und Dinge sind meist <b>it</b>: The dog is cute. → <b>It</b> is cute.<br>👥 Mehrere sind immer <b>they</b>.</p>' },
        { k: 'card', title: 'am, is, are', formula: 'I am · he is · they are', html: '<p class="ex">I <b>am</b> · you <b>are</b><br>he / she / it <b>is</b><br>we / you / they <b>are</b></p><p>Kurzformen: I’m, you’re, he’s, she’s, it’s, we’re, they’re</p><p>Verneinung: isn’t (= is not), aren’t (= are not)<br>Luke’s mother <b>isn’t</b> English.</p>' },
        { k: 'story', who: 'pi', t: 'Merke dir: I am, you are, he she it is, we you they are. Sprich es wie einen Zauberspruch!' }],
      gens: [['pr_replace', 3], ['pr_de', 2], ['be_form', 3], ['be_short', 2]],
      boss: { n: 'Krokodil Pronomo', e: '🐊', hp: 8, say: 'Er, sie, es? He, she, it? Ich schnapp mir alle Pronomen!' }, reward: 'wand_book',
      book: { spruch: 'I am, you are', title: 'Grammatik · Personalpronomen und be', rule: 'I, you, he, she, it, we, you, they. Tiere und Dinge sind meist it, mehrere sind they.', formula: 'I am  ·  he/she/it is  ·  we/you/they are', ex: ["I am → I'm", "you are → you're", "he is → he's, she is → she's", "is not → isn't", 'The dog is cute. → It is cute.'], warn: 'sie (ein Mädchen) = she, sie (mehrere) = they' } },
    { id: 'g3', area: 'gram', unit: 1, n: 'my, your, his, her …', kap: 'Grammatik · Unit 1', law: 'Possessivbegleiter', place: 'Unit 1 · Possessivbegleiter', e: '🎒', bg: pyr, lm: ['🎸', '🚲', '🏠'],
      scenes: [{ k: 'story', who: 'mira', t: 'Wem gehört was? Dafür gibt es die Possessivbegleiter: my, your, his, her und so weiter.' },
        { k: 'card', title: 'Possessivbegleiter', html: '<p class="ex">I → <b>my</b> (mein)<br>you → <b>your</b> (dein)<br>he → <b>his</b> (sein)<br>she → <b>her</b> (ihr)<br>it → <b>its</b> (sein/ihr)<br>we → <b>our</b> (unser)<br>you → <b>your</b> (euer)<br>they → <b>their</b> (ihr)</p>' },
        { k: 'card', title: "its oder it's?", html: "<p><b>it's</b> = it is = es ist<br>It's a good school.</p><p><b>its</b> = sein/ihr (bei Tieren und Sachen)<br>What's its name?</p><p class=\"tip\">💡 Setz „it is“ ein. Passt es, schreibst du <b>it's</b>.</p>" },
        { k: 'story', who: 'pi', t: 'Frag dich immer: Wem gehört es? Einem Jungen? Dann his. Einem Mädchen? Dann her.' }],
      gens: [['pos_pick', 3], ['pos_de', 2], ['pos_its', 2], ['pos_match', 1]],
      boss: { n: 'Krabbe Mine-Mine', e: '🦀', hp: 8, say: 'Das ist MEINS! My, my, my! Alles gehört mir!' },
      book: { spruch: 'my, your, his', title: 'Grammatik · Possessivbegleiter', rule: 'Wem gehört es? I → my, you → your, he → his, she → her, it → its, we → our, they → their.', formula: 'my  ·  your  ·  his  ·  her  ·  its  ·  our  ·  their', ex: ['Tom has a dog. His dog is cute.', 'Emma has a guitar. Her guitar is new.', "What's its name?"], warn: "it's = es ist, its = sein/ihr" } },
    { id: 'g4', area: 'gram', unit: 1, n: "There's … und wo?", kap: 'Grammatik · Unit 1', law: 'there is / there are und Präpositionen', place: 'Unit 1 · there is / are', e: '📍', bg: pyr, lm: ['🐈', '🛏️', '🌳'],
      scenes: [{ k: 'story', who: 'mira', t: 'Was gibt es in deinem Haus, und wo ist es? Dafür brauchst du there is, there are und Wörter wie under oder behind.' },
        { k: 'card', title: 'there is / there are', formula: "There's a dog. There are two cats.", html: "<p><b>There is</b> (kurz: <b>There's</b>) = da ist / es gibt (eins)<br><b>There are</b> = da sind / es gibt (mehrere)</p><p class=\"ex\">There's a dog in the garden.<br>There are two cats in the kitchen.</p>" },
        { k: 'card', title: "Where's Sherlock?", html: '<p class="ex">on the bed = auf dem Bett<br>under a tree = unter einem Baum<br>in the bath = in der Badewanne<br>behind Pia = hinter Pia<br>next to Luke = neben Luke<br>in front of the house = vor dem Haus</p>' },
        { k: 'story', who: 'pi', t: 'Eins oder mehrere? Das entscheidet zwischen there is und there are.' }],
      gens: [['th_isare', 3], ['prep_pick', 3], ['prep_de', 1], ['prep_type', 2]],
      boss: { n: 'Affe Hinterhalt', e: '🐒', hp: 8, say: 'Ich bin hinter dir … nein, neben dir … nein, unter dem Tisch!' },
      book: { spruch: "There's …", title: 'Grammatik · there is / there are und Präpositionen', rule: "There is (There's) bei einer Sache, There are bei mehreren.", formula: 'on · in · under · behind · next to · in front of', ex: ["There's a dog in the garden.", 'There are two cats in the kitchen.', 'The ball is under the table.', 'There is a car in front of the house.'], warn: 'in front of ↔ behind' } },

    { id: 'r1', area: 'read', unit: 1, n: "Emma's new home", kap: 'Lesen · Unit 1', law: 'Ein Text über ein neues Zuhause', place: "Unit 1 · Emma's new home", e: '📜', bg: tent, lm: ['🏡', '🐶', '🎸'],
      scenes: [{ k: 'story', who: 'pi', t: 'Willkommen im Lesezelt, {N}! Hier liest du englische Texte. Keine Sorge: Du musst nicht jedes Wort kennen.' },
        { k: 'vocab', title: 'Wörterhilfe', words: parse(READ.r1.glos).map(x => ({ en: x.en, de: x.de, say: x.en })) },
        { k: 'text', title: READ.r1.title, paras: READ.r1.paras },
        { k: 'story', who: 'pi', t: 'Tippe auf 🔊, dann liest dir jemand den Absatz vor. Lies den Text ruhig zweimal. Dann kommen die Fragen.' }],
      gens: readGens('r1'), boss: { n: 'Sphinx Rätselmaul', e: '🦁', hp: 8, say: 'Lies genau, sonst errätst du meine Rätsel nie!' } },
    { id: 'r2', area: 'read', unit: 1, n: "Tom's crazy family", kap: 'Lesen · Unit 1', law: 'Ein Text über eine verrückte Familie', place: "Unit 1 · Tom's crazy family", e: '📖', bg: tent, lm: ['👵', '🐹', '⚽'],
      scenes: [{ k: 'story', who: 'pi', t: 'Tom erzählt von seiner Familie. Sie ist ziemlich verrückt! Lies selbst.' },
        { k: 'vocab', title: 'Wörterhilfe', words: parse(READ.r2.glos).map(x => ({ en: x.en, de: x.de, say: x.en })) },
        { k: 'text', title: READ.r2.title, paras: READ.r2.paras },
        { k: 'story', who: 'pi', t: 'Hast du alles verstanden? Dann los zu den Fragen!' }],
      gens: readGens('r2'), boss: { n: 'Wolf Flunker', e: '🐺', hp: 8, say: 'Ich erzähle Geschichten. Aber stimmt auch alles, was ich sage?' } }
  ];
  window.EN_CHAPTERS = CH;
  window.EN_AREAS = [
    { id: 'vok', n: 'Vokabeln', e: '🔤', place: 'Wörter-Oase', d: 'Hier lernst du die Wörter aus dem Schulbuch, Unit für Unit: hören, lesen, schreiben.', soon: ['Unit 2'] },
    { id: 'gram', n: 'Grammatik', e: '🧩', place: 'Grammatik-Pyramide', d: 'In der Pyramide stecken die Regeln: a oder an, Pronomen, my und your, there is und there are.', soon: ['Unit 2'] },
    { id: 'read', n: 'Lesen', e: '📖', place: 'Lesezelt', d: 'Im Lesezelt liest und hörst du kleine englische Geschichten und beantwortest Fragen dazu.', soon: ['Unit 2'] }
  ];
  window.EN_PROLOG = [
    { k: 'story', who: 'mira', t: 'Willkommen in der Sprachenwüste, {N}! Hier wohnen die englischen Wörter. Doch ein Sandsturm hat den Sprachkristall zerbrochen.' },
    { k: 'story', who: 'mira', t: 'Seitdem sind die Wörter im Sand verweht. Ohne sie versteht hier niemand mehr den anderen.' },
    { k: 'story', who: 'pi', t: 'Hello, {N}! Es gibt drei Orte in der Wüste: die Wörter-Oase für Vokabeln, die Grammatik-Pyramide und das Lesezelt.' },
    { k: 'story', who: 'pi', t: 'Tippe auf 🔊, dann hörst du, wie man ein Wort auf Englisch ausspricht. Sprich es laut nach! Let’s go!' }
  ];
  window.EN = { W, norm, accepted, numWord, gapOf, core, READ };
})();
