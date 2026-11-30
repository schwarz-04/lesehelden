'use strict';
/* Lesehelden – Fächer-Übungen (Mathe, Englisch, Natur und Technik) und Rückmeldungen
   Der Lese-Begleiter (Avatar) gibt in einer Sprechblase Lob und Tipps und sagt sie laut. */

// ---------- Rückmeldungen ----------
const PRAISE = ['Super!', 'Richtig!', 'Klasse!', 'Spitze!', 'Sehr gut!', 'Genau!', 'Stark!', 'Prima!', 'Toll gemacht!', 'Wunderbar!', 'Ausgezeichnet!', 'Perfekt!'];
const STREAK_PRAISE = { 3: 'Drei richtige hintereinander! Du bist richtig gut drauf.', 5: 'Fünf richtige am Stück! Wahnsinn!', 7: 'Sieben richtige hintereinander! Du bist ein echter Profi.', 10: 'Zehn richtige am Stück! Unglaublich!' };
const AFTER_RETRY = ['Jetzt hast du es! Gut, dass du drangeblieben bist.', 'Richtig! Aus Fehlern lernt man.', 'Genau so! Beim zweiten Versuch geklappt.', 'Super, nicht aufgegeben!'];
const RETRY = ['Fast! Versuch es noch einmal.', 'Noch nicht ganz. Probier es nochmal!', 'Hmm, schau noch einmal genau hin.', 'Kein Problem, Fehler helfen beim Lernen. Nochmal!'];
const FB = {
  streak: 0, best: 0,
  reset() { this.streak = 0; this.best = 0; },
  right(firstTry) {
    if (!firstTry) { this.streak = 0; return pick(AFTER_RETRY); }
    this.streak++; this.best = Math.max(this.best, this.streak);
    return STREAK_PRAISE[this.streak] || pick(PRAISE);
  },
  wrong() { this.streak = 0; return pick(RETRY); }
};
const voiceFb = () => { const p = P(); return !p || p.cfg.fbVoice !== false; };
function buddyHTML(text = 'Du schaffst das!') {
  return `<div class="buddyline"><span class="be" id="be">${P().avatar}</span><span class="bubble" id="bubble">${esc(text)}</span></div>`;
}
// Sprechblase setzen, Begleiter hüpfen (gut) oder wackeln (Tipp) lassen, Text vorlesen
function buddy(text, mood = 'ok', { speak = true, then } = {}) {
  const bb = $('#bubble'), be = $('#be');
  if (bb) { bb.textContent = text; bb.className = 'bubble ' + (mood === 'ok' ? 'good' : mood === 'bad' ? 'tip' : ''); }
  if (be) { be.classList.remove('jump', 'shake'); void be.offsetWidth; be.classList.add(mood === 'ok' ? 'jump' : mood === 'bad' ? 'shake' : 'jump'); }
  if (speak && voiceFb()) TTS.say(text, { quiet: true, onend: then });
  else if (then) setTimeout(then, 700);
}
// Rückmeldung am Ende: Was war gut, was geht noch besser?
function fbCardHTML(good, better) {
  return `<div class="fbcard"><div class="fbgood"><h3>👍 Das hast du gut gemacht</h3><ul>${good.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
    ${better.length ? `<div class="fbbetter"><h3>💡 Das kannst du noch besser machen</h3><ul>${better.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : ''}</div>`;
}
function speakFb(head, good, better) {
  if (!voiceFb()) return;
  const parts = [head]; if (good[0]) parts.push(good[0]); if (better[0]) parts.push('Mein Tipp: ' + better[0]);
  TTS.seq(parts, { quiet: true });
}

// ---------- Hilfen für Aufgaben ----------
const ri = (a, b) => a + rnd(b - a + 1);
const fmt = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('de-DE');
const uniq = (arr, n) => { const out = []; arr.forEach(x => { if (out.length < n && !out.some(y => String(y) === String(x))) out.push(x); }); return out; };
function mc(q, correct, wrongs, extra = {}) {
  const opts = shuffle([{ t: correct, ok: true }, ...uniq(wrongs.filter(w => String(w) !== String(correct)), 3).map(t => ({ t }))]);
  return Object.assign({ kind: 'mc', q, opts: opts.map(o => ({ t: String(o.t) })), ans: opts.findIndex(o => o.ok), answer: String(correct) }, extra);
}
const NAMES = ['Mia', 'Can', 'Lena', 'Jonas', 'Emma', 'Ben', 'Lina', 'Noah', 'Sofia', 'Elias', 'Hanna', 'Paul', 'Ayşe', 'Luca'];

// Deutsche Zahlwörter
const E19 = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const Z10 = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const u100 = n => n < 20 ? E19[n] : (n % 10 ? (n % 10 === 1 ? 'ein' : E19[n % 10]) + 'und' : '') + Z10[Math.floor(n / 10)];
const u1000 = n => { const h = Math.floor(n / 100), r = n % 100; return (h ? (h === 1 ? 'ein' : E19[h]) + 'hundert' : '') + (r ? u100(r) : ''); };
function zahlwort(n) {
  if (n === 0) return 'null';
  const mio = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, r = n % 1000; let s = '';
  if (mio) s += (mio === 1 ? 'eine Million' : u1000(mio).replace(/eins$/, 'ein') + ' Millionen') + ' ';
  if (t) s += (t === 1 ? 'ein' : u1000(t).replace(/eins$/, 'ein')) + 'tausend';
  if (r) s += u1000(r);
  return s.trim();
}
function digitVariants(n) {
  const s = String(n), out = [];
  for (let i = 0; i < s.length - 1; i++) if (s[i] !== s[i + 1]) { const a = s.split(''); [a[i], a[i + 1]] = [a[i + 1], a[i]]; if (a[0] !== '0') out.push(+a.join('')); }
  out.push(n * 10); if (n % 10 === 0) out.push(n / 10);
  const k = rnd(s.length); const a = s.split(''); a[k] = String((+a[k] + 1 + rnd(8)) % 10); if (a[0] !== '0') out.push(+a.join(''));
  if (s.includes('0')) out.push(+s.replace('0', String(1 + rnd(9))));
  return shuffle(out.filter(x => x !== n && x > 0));
}

// ---------- Mathe ----------
const GEN = {};
GEN.m_kopf = L => {
  const plus = Math.random() < .5; let a, b;
  if (L === 1) { if (plus) { a = ri(12, 78); b = ri(11, 99 - a); } else { a = ri(31, 99); b = ri(11, a - 6); } }
  else if (L === 2) { if (plus) { a = ri(120, 850); b = ri(12, 99); } else { a = ri(150, 950); b = ri(12, 99); } }
  else { if (plus) { a = ri(120, 600); b = ri(110, 1000 - a); } else { a = ri(400, 999); b = ri(110, a - 50); } }
  const c = plus ? a + b : a - b;
  return { kind: 'num', q: `Rechne: ${fmt(a)} ${plus ? '+' : '−'} ${fmt(b)}`, num: c, answer: fmt(c), key: a + (plus ? '+' : '-') + b,
    hint: plus ? 'Rechne Schritt für Schritt: erst die Hunderter, dann die Zehner, dann die Einer.' : 'Zieh in Schritten ab: erst die Hunderter, dann die Zehner, dann die Einer.',
    x: `${fmt(a)} ${plus ? '+' : '−'} ${fmt(b)} = ${fmt(c)}` };
};
GEN.m_mal = L => {
  if (L === 1) { const a = ri(3, 10), b = ri(3, 10); return { kind: 'num', q: `Rechne: ${a} · ${b}`, num: a * b, answer: String(a * b), key: a + '*' + b, hint: `Denk an die ${a}er-Reihe.`, x: `${a} · ${b} = ${a * b}` }; }
  if (L === 2) { const a = ri(3, 10), b = ri(3, 10); return { kind: 'num', q: `Rechne: ${a * b} : ${a}`, num: b, answer: String(b), key: a * b + ':' + a, hint: `Frag dich: Wie oft passt die ${a} in die ${a * b}? Also ${a} mal wie viel ist ${a * b}?`, x: `${a * b} : ${a} = ${b}, denn ${a} · ${b} = ${a * b}.` }; }
  if (Math.random() < .5) { const a = ri(2, 9) * 10, b = ri(3, 9); return { kind: 'num', q: `Rechne: ${a} · ${b}`, num: a * b, answer: fmt(a * b), key: a + '*' + b, hint: `Rechne zuerst ${a / 10} · ${b} und häng dann eine Null an.`, x: `${a / 10} · ${b} = ${a / 10 * b}, also ${a} · ${b} = ${fmt(a * b)}` }; }
  const a = ri(3, 9), b = ri(3, 9) * 10; return { kind: 'num', q: `Rechne: ${a * b} : ${a}`, num: b, answer: String(b), key: a * b + ':' + a, hint: `Rechne zuerst ${a * b / 10} : ${a} und häng dann eine Null an.`, x: `${a * b / 10} : ${a} = ${b / 10}, also ${a * b} : ${a} = ${b}` };
};
GEN.m_wort = L => {
  const max = [9999, 999999, 99999999][L - 1], min = [1000, 10000, 1000000][L - 1];
  let n; do { n = ri(min, max); const s = String(n).split('').map((d, i) => i && Math.random() < .3 ? '0' : d).join(''); n = +s; } while (n < min);
  const w = zahlwort(n), vars = digitVariants(n);
  if (Math.random() < .55) return Object.assign(mc('Welche Zahl ist das?', fmt(n), vars.map(fmt)), { term: { t: w, lang: 'de', long: true }, key: 'w' + n, hint: 'Lies das Zahlwort in Teilen. Achte auf „tausend“ und „Million“: Was davor steht, gehört zu dieser Stelle.', x: `${w} = ${fmt(n)}` });
  return Object.assign(mc('Wie heißt diese Zahl als Wort?', w, vars.slice(0, 3).map(zahlwort)), { term: { t: fmt(n), lang: 'de', big: true }, key: 'z' + n, hint: 'Lies die Zahl von links: zuerst die Tausender (oder Millionen), dann den Rest.', x: `${fmt(n)} = ${w}` });
};
GEN.m_runden = L => {
  const place = [10, 100, 1000][L - 1], name = ['Zehner', 'Hunderter', 'Tausender'][L - 1];
  const n = ri(place * 2, place * 99) + ri(1, place - 1);
  const c = Math.round(n / place) * place, other = c > n ? c - place : c + place;
  const d = Math.floor(n / (place / 10)) % 10;
  const wrong = [other, Math.round(n / (place * 10)) * place * 10, L > 1 ? Math.round(n / (place / 10)) * (place / 10) : n + 1].filter(x => x !== c && x > 0);
  return Object.assign(mc(`Runde ${fmt(n)} auf ${name}.`, fmt(c), wrong.map(fmt)), { key: 'r' + n,
    hint: `Schau auf die Ziffer rechts neben den ${name}n. Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.`,
    x: `Die Ziffer rechts daneben ist eine ${d}. Darum wird ${d >= 5 ? 'aufgerundet' : 'abgerundet'}: ${fmt(n)} ≈ ${fmt(c)}.` });
};
GEN.m_neg = L => {
  if (L === 1) {
    const nums = uniq(shuffle([-ri(1, 15), -ri(1, 15), ri(0, 12), ri(-9, 9), -ri(10, 25)]), 4);
    const min = Math.min(...nums);
    return Object.assign(mc('Welche Temperatur ist am kältesten?', fmt(min) + ' °C', nums.filter(x => x !== min).map(x => fmt(x) + ' °C')), { key: 'n' + nums.join(),
      hint: 'Bei Minus-Graden gilt: Je größer die Zahl hinter dem Minus, desto kälter ist es.', x: `${fmt(min)} °C ist die kälteste Temperatur. Auf dem Zahlenstrahl liegt sie am weitesten links.` });
  }
  if (L === 2) {
    const s = ri(-9, 6), d = ri(3, 12), warm = Math.random() < .5, c = warm ? s + d : s - d;
    return { kind: 'num', story: `Am Morgen zeigt das Thermometer ${fmt(s)} °C. Bis zum Mittag wird es ${d} Grad ${warm ? 'wärmer' : 'kälter'}.`, q: 'Wie viel Grad zeigt das Thermometer am Mittag?', num: c, answer: fmt(c) + ' °C', neg: true, key: 't' + s + d + warm,
      hint: warm ? 'Wärmer heißt: Auf dem Thermometer geht es nach oben. Zähle in Schritten bis zur Null und dann weiter.' : 'Kälter heißt: Auf dem Thermometer geht es nach unten. Unter null wird die Zahl hinter dem Minus größer.',
      x: `${fmt(s)} ${warm ? '+' : '−'} ${d} = ${fmt(c)}. Am Mittag sind es ${fmt(c)} °C.` };
  }
  const a = ri(-20, 15), b = ri(5, 30), c = a - b;
  return { kind: 'num', q: `Rechne: ${fmt(a)} − ${b}`, num: c, answer: fmt(c), neg: true, key: 'd' + a + b, hint: 'Stell dir den Zahlenstrahl vor: Minus heißt, du gehst nach links.', x: `${fmt(a)} − ${b} = ${fmt(c)}` };
};
GEN.m_groe = L => {
  const S1 = [['m', 'cm', 100], ['kg', 'g', 1000], ['€', 'ct', 100], ['cm', 'mm', 10]];
  const S2 = [['km', 'm', 1000], ['h', 'min', 60], ['min', 's', 60], ['t', 'kg', 1000]];
  if (L <= 2) {
    const [a, b, f] = pick(L === 1 ? S1 : S2), v = ri(2, 9);
    if (L === 2 && Math.random() < .4) return { kind: 'num', q: `Wie viel ${a} sind ${fmt(v * f)} ${b}?`, num: v, answer: `${v} ${a}`, unit: a, key: a + v + 'r', hint: `Denk an die Umrechnungszahl: 1 ${a} = ${fmt(f)} ${b}. Jetzt teilst du.`, x: `${fmt(v * f)} ${b} = ${v} ${a}, denn 1 ${a} = ${fmt(f)} ${b}.` };
    return { kind: 'num', q: `Wie viel ${b} sind ${v} ${a}?`, num: v * f, answer: `${fmt(v * f)} ${b}`, unit: b, key: a + v, hint: `Denk an die Umrechnungszahl: 1 ${a} = ${fmt(f)} ${b}.`, x: `${v} ${a} = ${v} · ${fmt(f)} ${b} = ${fmt(v * f)} ${b}` };
  }
  const [a, b, f] = pick([['m', 'cm', 100], ['h', 'min', 60], ['kg', 'g', 1000], ['€', 'ct', 100]]), v = ri(1, 9), w = ri(5, f === 60 ? 55 : f === 100 ? 95 : 950);
  return { kind: 'num', q: `Wie viel ${b} sind ${v} ${a} ${w} ${b}?`, num: v * f + w, answer: `${fmt(v * f + w)} ${b}`, unit: b, key: a + v + '_' + w, hint: `Rechne zuerst die ${a} in ${b} um (1 ${a} = ${fmt(f)} ${b}) und zähle dann die ${w} ${b} dazu.`, x: `${v} ${a} = ${fmt(v * f)} ${b}. Dazu ${w} ${b} ergibt ${fmt(v * f + w)} ${b}.` };
};
const SACH = [
  { op: '−', t: (n, a, b) => `${n} hat ${a} € gespart. Davon kauft ${n} ein Buch für ${b} €.`, q: 'Wie viel Geld ist dann noch übrig?', r: [[30, 90], [8, 25]], u: '€', sig: '„übrig“ bedeutet: Etwas wird weniger. Also rechnest du minus.' },
  { op: '·', t: (n, a, b) => `In der Klasse 5c sind ${a} Kinder. Jedes Kind bekommt ${b} neue Hefte.`, q: 'Wie viele Hefte sind das zusammen?', r: [[18, 30], [2, 6]], u: 'Hefte', sig: '„Jedes Kind bekommt …“ heißt: Die gleiche Anzahl kommt mehrmals vor. Also rechnest du mal.' },
  { op: ':', t: (n, a, b) => `${a} Bonbons werden gerecht an ${b} Kinder verteilt.`, q: 'Wie viele Bonbons bekommt jedes Kind?', r: null, u: 'Bonbons', sig: '„gerecht verteilt“ heißt: Du teilst. Also rechnest du geteilt.' },
  { op: '+', t: (n, a, b) => `Ein Bus fährt mit ${a} Fahrgästen los. An der Haltestelle steigen ${b} Personen ein.`, q: 'Wie viele Fahrgäste sind jetzt im Bus?', r: [[12, 40], [5, 25]], u: 'Fahrgäste', sig: '„steigen ein“ heißt: Es werden mehr. Also rechnest du plus.' },
  { op: '−', t: (n, a, b) => `Ein Fußballspiel dauert ${a} Minuten. Nach ${b} Minuten fällt das erste Tor.`, q: 'Wie viele Minuten sind dann noch zu spielen?', r: [[90, 90], [11, 80]], u: 'Minuten', sig: '„noch zu spielen“ fragt nach dem Rest. Also rechnest du minus.' },
  { op: '·', t: (n, a, b) => `Eine Packung enthält ${a} Kekse. ${n} kauft ${b} Packungen.`, q: 'Wie viele Kekse sind das insgesamt?', r: [[8, 24], [2, 5]], u: 'Kekse', sig: '„Packungen mit je … Keksen“ heißt: Gleiche Anzahl mehrmals. Also rechnest du mal.' },
  { op: '−', t: (n, a, b) => `Der Radweg zum See ist ${a} km lang. ${n} ist schon ${b} km gefahren.`, q: 'Wie viele Kilometer sind es noch bis zum See?', r: [[20, 60], [5, 18]], u: 'km', sig: '„noch“ fragt nach dem Rest des Weges. Also rechnest du minus.' },
  { op: '·', t: (n, a, b) => `Eine Kinokarte kostet ${a} €. ${n} geht mit ${b - 1} Freunden ins Kino. Zusammen sind sie ${b} Kinder.`, q: 'Wie viel bezahlen alle zusammen?', r: [[6, 9], [3, 6]], u: '€', sig: 'Jedes Kind zahlt den gleichen Preis. Also rechnest du mal.' },
  { op: '+', t: (n, a, b) => `Die Klasse 5a sammelt ${a} Pfandflaschen. Die Klasse 5b sammelt ${b} Flaschen.`, q: 'Wie viele Flaschen sind es zusammen?', r: [[40, 150], [30, 120]], u: 'Flaschen', sig: '„zusammen“ heißt: Du zählst alles zusammen. Also rechnest du plus.' },
  { op: ':', t: (n, a, b) => `${a} Kinder fahren ins Schullandheim. In jedes Zimmer passen ${b} Kinder.`, q: 'Wie viele Zimmer werden gebraucht?', r: null, u: 'Zimmer', sig: '„In jedes Zimmer passen …“ heißt: Du teilst die Kinder auf. Also rechnest du geteilt.' }
];
GEN.m_sach = L => {
  const T = pick(SACH), n = pick(NAMES); let a, b;
  if (T.op === ':') { b = ri(3, 8); a = b * ri(3, L === 1 ? 6 : 9); }
  else { a = ri(...T.r[0]); b = ri(...T.r[1]); if (T.op === '−' && b >= a) b = Math.floor(a / 2); if (L === 3 && T.op !== '·' && T.r[0][0] !== 90) { a *= 10; b *= 10; } }
  const res = { '+': a + b, '−': a - b, '·': a * b, ':': a / b }[T.op];
  const story = T.t(n, a, b);
  const calc = `${a} ${T.op} ${b}`;
  if (L === 1) {
    const ops = ['+', '−', '·', ':'].filter(o => o !== T.op);
    return Object.assign(mc('Welche Rechnung passt zur Aufgabe?', calc, ops.map(o => `${a} ${o} ${b}`)), { story, q2: T.q, key: story, hint: T.sig, x: `${T.sig} ${calc} = ${fmt(res)} ${T.u}.` });
  }
  return { kind: 'num', story: story + ' ' + T.q, q: 'Rechne aus. Tipp: Überlege zuerst, welche Rechnung passt.', num: res, answer: `${fmt(res)} ${T.u}`, unit: T.u, key: story, hint: T.sig, x: `${calc} = ${fmt(res)}. Antwort: ${fmt(res)} ${T.u}.` };
};
const bankGen = (bank, prefix) => () => { const it = pick(bank); return Object.assign(mc(it.q, it.a[0], it.a.slice(1)), { key: prefix + it.q, x: it.x, hint: 'Lies die Frage noch einmal langsam. Welche Antwort passt am besten?' }); };
GEN.m_begr = bankGen(MATH_TERMS, 'b');

// Rechengesetze: Kommutativgesetz (KG) und Assoziativgesetz (AG) der Addition, auch mit ganzen Zahlen
const sgN = n => n < 0 ? `(−${-n})` : `(+${n})`;          // Zahl mit Vorzeichen in Klammern: (+13), (−7)
const sgSayN = n => n < 0 ? `minus ${-n}` : `plus ${n}`;
const sg = sgN, sgSay = sgSayN;
const nz = (a, b) => { let n; do { n = ri(a, b); } while (n === 0); return n; };
const LAW_KG = 'Kommutativgesetz (vertauschen)', LAW_AG = 'Assoziativgesetz (Klammern setzen)', LAW_NO = 'Stimmt nicht';
const GES_HINT_KG = 'Kommutativgesetz: Bei einer Summe darf man die Summanden vertauschen. a + b = b + a';
const GES_HINT_AG = 'Assoziativgesetz: Bei einer Summe darf man Klammern setzen, umsetzen oder weglassen. (a + b) + c = a + (b + c)';
GEN.m_gesetz = L => {
  const r = Math.random();
  if (L === 1) {
    if (r < .5) { // Welches Gesetz wurde benutzt?
      const v = ri(0, 2), nat = Math.random() < .5, a = nat ? ri(3, 60) : nz(-20, 40), b = nat ? ri(3, 60) : nz(-20, 40), c = nat ? ri(3, 60) : nz(-20, 40);
      const sg = nat ? String : sgN, sgSay = nat ? String : sgSayN;
      let t, say, ok, x;
      if (v === 0) { t = `${sg(a)} + ${sg(b)} = ${sg(b)} + ${sg(a)}`; say = `${sgSay(a)} plus ${sgSay(b)} gleich ${sgSay(b)} plus ${sgSay(a)}`; ok = LAW_KG; x = 'Die beiden Summanden haben die Plätze getauscht. Das ist das Kommutativgesetz: a + b = b + a. Das Vorzeichen wandert dabei immer mit.'; }
      else if (v === 1) { t = `(${sg(a)} + ${sg(b)}) + ${sg(c)} = ${sg(a)} + (${sg(b)} + ${sg(c)})`; say = `Klammer auf ${sgSay(a)} plus ${sgSay(b)} Klammer zu plus ${sgSay(c)} gleich ${sgSay(a)} plus Klammer auf ${sgSay(b)} plus ${sgSay(c)} Klammer zu`; ok = LAW_AG; x = 'Die Reihenfolge ist gleich geblieben, nur die Klammer wurde umgesetzt. Das ist das Assoziativgesetz: (a + b) + c = a + (b + c).'; }
      else { const m = ri(12, 60), n = ri(3, m - 2); t = `${m} − ${n} = ${n} − ${m}`; say = `${m} minus ${n} gleich ${n} minus ${m}`; ok = LAW_NO; x = `Das stimmt nicht: ${m} − ${n} = ${m - n}, aber ${n} − ${m} = ${fmt(n - m)}. Für das Subtrahieren gibt es kein Vertauschungsgesetz.`; }
      return Object.assign(mc('Welches Rechengesetz wurde hier benutzt?', ok, [LAW_KG, LAW_AG, LAW_NO]), { term: { t, say, lang: 'de', long: t.length > 24 }, key: 'w' + t,
        hint: v === 2 ? 'Rechne beide Seiten einzeln aus. Kommt dasselbe heraus?' : 'Schau genau: Haben Zahlen die Plätze getauscht oder wurde nur die Klammer verschoben?', x });
    }
    // Lücke füllen
    const a = nz(-25, 30), b = nz(-25, 30);
    if (r < .75) return { kind: 'num', q: 'Welche Zahl fehlt? Denk an das Kommutativgesetz.', term: { t: `${sg(a)} + ${sg(b)} = ${sg(b)} + ?`, say: `${sgSay(a)} plus ${sgSay(b)} gleich ${sgSay(b)} plus Lücke`, lang: 'de', long: true }, num: a, answer: fmt(a), neg: true, key: 'l' + a + b,
      hint: 'Beim Vertauschen bleiben die Zahlen gleich, nur ihr Platz ändert sich. Das Vorzeichen nimmst du mit.', x: `${sg(a)} + ${sg(b)} = ${sg(b)} + ${sg(a)}. Die fehlende Zahl ist ${fmt(a)}.` };
    const A = ri(12, 80), B = ri(12, 80), C = ri(12, 80);
    return { kind: 'num', q: 'Welche Zahl fehlt? Denk an das Assoziativgesetz.', term: { t: `(${A} + ${B}) + ${C} = ${A} + (? + ${C})`, say: `Klammer auf ${A} plus ${B} Klammer zu plus ${C} gleich ${A} plus Klammer auf Lücke plus ${C} Klammer zu`, lang: 'de', long: true }, num: B, answer: String(B), key: 'k' + A + B + C,
      hint: 'Beim Assoziativgesetz bleiben alle Zahlen an ihrem Platz. Nur die Klammer wird verschoben.', x: `(${A} + ${B}) + ${C} = ${A} + (${B} + ${C}). Die fehlende Zahl ist ${B}.` };
  }
  if (L === 2) {
    if (r < .35) { // Welche Zahlen zuerst zusammenfassen?
      const a = ri(101, 480), c = Math.ceil((a + 1) / 100) * 100 + 100 * ri(0, 1) - a; let b; do { b = ri(120, 890); } while ((a + b) % 10 === 0 || (b + c) % 10 === 0);
      const sum = `${a} + ${b} + ${c}`;
      return Object.assign(mc('Welche zwei Zahlen fasst du am besten zuerst zusammen?', `${a} + ${c}`, [`${a} + ${b}`, `${b} + ${c}`]), { term: { t: sum, lang: 'de', big: false }, key: 'p' + sum,
        hint: 'Suche zwei Zahlen, die zusammen eine glatte Zahl ergeben. Schau auf die Einer: Welche ergeben zusammen 10?', x: `${a} + ${c} = ${a + c}. Mit dem Kommutativgesetz vertauschst du: ${b} + ${a} + ${c}. Mit dem Assoziativgesetz setzt du die Klammer: ${b} + (${a} + ${c}) = ${b} + ${a + c} = ${fmt(a + b + c)}.` });
    }
    if (r < .7) { // vorteilhaft rechnen mit drei Summanden
      const a = ri(11, 89) * (Math.random() < .5 ? 5 : 1), c0 = Math.ceil((a + 1) / 100) * 100 - a, c = c0 < 5 ? c0 + 100 : c0; let b; do { b = ri(120, 890); } while ((a + b) % 10 === 0 || (b + c) % 10 === 0);
      return { kind: 'num', q: 'Rechne vorteilhaft. Welche zwei Zahlen passen gut zusammen?', term: { t: `${a} + ${b} + ${c}`, lang: 'de', big: true }, num: a + b + c, answer: fmt(a + b + c), key: 'v' + a + b + c,
        hint: `Vertausche zuerst (Kommutativgesetz), sodass ${a} und ${c} nebeneinander stehen. Rechne dann ${a} + ${c} zuerst (Assoziativgesetz).`,
        x: `${a} + ${b} + ${c} = ${b} + (${a} + ${c}) = ${b} + ${a + c} = ${fmt(a + b + c)}` };
    }
    // Differenz als Summe schreiben
    const m = ri(8, 40), n = ri(3, 30);
    return Object.assign(mc(`Wie kannst du ${m} − ${n} als Summe schreiben?`, `${m} + (−${n})`, [`${m} + (+${n})`, `(−${m}) + ${n}`, `${n} + (−${m})`]), { term: { t: `${m} − ${n}`, lang: 'de', big: true }, key: 'd' + m + n,
      hint: 'Aus Minus wird Plus, und der Subtrahend wird zu seiner Gegenzahl. Aus −7 wird + (−7).', x: `${m} − ${n} = ${m} − (+${n}) = ${m} + (−${n}). Jetzt ist es eine Summe, und du darfst vertauschen: (−${n}) + ${m}.` });
  }
  if (r < .4) { // Plus- und Minusglieder getrennt zusammenfassen
    const p = [ri(4, 30), ri(4, 30)], q = [ri(3, 25), ri(3, 25)], P2 = p[0] + p[1], Q2 = q[0] + q[1], res = P2 - Q2;
    const t = `${p[0]} − ${q[0]} + ${p[1]} − ${q[1]}`;
    return { kind: 'num', q: 'Rechne vorteilhaft: Fasse Plusglieder und Minusglieder getrennt zusammen.', term: { t, lang: 'de', big: true, long: true }, num: res, answer: fmt(res), neg: true, key: 'g' + t,
      hint: `Sortiere zuerst: alle Plusglieder nach vorne, alle Minusglieder nach hinten. ${p[0]} + ${p[1]} − ${q[0]} − ${q[1]}`,
      x: `${t} = ${p[0]} + ${p[1]} − ${q[0]} − ${q[1]} = ${P2} − ${Q2} = ${fmt(res)}` };
  }
  if (r < .7) { // vier Summanden paarweise
    const a = ri(1001, 4800), c = Math.ceil((a + 1) / 1000) * 1000 - a, b = ri(101, 480), d = Math.ceil((b + 1) / 100) * 100 - b;
    if (c < 50 || d < 5 || b % 10 === 0) return GEN.m_gesetz(3);
    return { kind: 'num', q: 'Rechne vorteilhaft. Bilde zwei Paare mit glatten Ergebnissen.', term: { t: `${fmt(a)} + ${b} + ${fmt(c)} + ${d}`, lang: 'de', long: true }, num: a + b + c + d, answer: fmt(a + b + c + d), key: 'q' + a + b,
      hint: `Vertausche so, dass ${fmt(a)} und ${fmt(c)} sowie ${b} und ${d} nebeneinander stehen. Setze dann Klammern um die Paare.`,
      x: `(${fmt(a)} + ${fmt(c)}) + (${b} + ${d}) = ${fmt(a + c)} + ${b + d} = ${fmt(a + b + c + d)}` };
  }
  // ganze Zahlen mit Vorzeichen: Klammer geschickt setzen
  const a = ri(15, 60), c = -ri(3, 19), b = 10 * ri(1, 3) - c;  // b + c ergibt einen glatten Zehner
  const t = `${sg(a)} + ${sg(b)} + ${sg(c)}`, res = a + b + c;
  return { kind: 'num', q: 'Rechne vorteilhaft. Setze die Klammer an die passende Stelle.', term: { t, say: `${sgSay(a)} plus ${sgSay(b)} plus ${sgSay(c)}`, lang: 'de', long: true }, num: res, answer: fmt(res), neg: true, key: 'z' + t,
    hint: `Rechne zuerst ${sg(b)} + ${sg(c)}. Das ergibt eine glatte Zahl. Denk an das Vorzeichen!`,
    x: `${sg(a)} + (${sg(b)} + ${sg(c)}) = ${sg(a)} + ${sg(b + c)} = ${fmt(res)}` };
};

// ---------- Englisch ----------
function vocabPool(L, needEmoji) {
  let pool = VOCAB.filter(v => v[4] <= L && (!needEmoji || v[2]));
  if (L > 1) { const top = pool.filter(v => v[4] === L); if (top.length > 5 && Math.random() < .6) pool = top; }
  return pool;
}
function vocabWrongs(v, idx, L, n = 3) {
  const same = shuffle(VOCAB.filter(x => x !== v && x[3] === v[3] && x[idx] !== v[idx]));
  const rest = shuffle(VOCAB.filter(x => x !== v && x[3] !== v[3]));
  return uniq(same.concat(rest).map(x => x[idx]), n);
}
GEN.e_vok = L => {
  const v = pick(vocabPool(L));
  return Object.assign(mc('Was heißt das auf Deutsch?', v[1], vocabWrongs(v, 1, L)), { term: { t: v[0], lang: 'en', big: true }, autoTerm: true, key: v[0], hint: 'Hör dir das Wort noch einmal an. Erinnert es dich an ein deutsches Wort?', x: `${v[2] ? v[2] + ' ' : ''}${v[0]} = ${v[1]}`, sayX: [v[0], 'en'], review: `${v[0]} = ${v[1]}` });
};
GEN.e_vokde = L => {
  const v = pick(vocabPool(L));
  const t = mc('Wie heißt das auf Englisch?', v[0], vocabWrongs(v, 0, L));
  t.opts.forEach(o => o.lang = 'en');
  return Object.assign(t, { term: { t: v[1], lang: 'de', big: true, e: v[2] }, key: v[0], hint: 'Tippe auf 🔊 neben den Antworten, um sie dir anzuhören.', x: `${v[1]} = ${v[0]}`, sayX: [v[0], 'en'], review: `${v[1]} = ${v[0]}` });
};
GEN.e_hoer = L => {
  const v = pick(vocabPool(L, true));
  const seenE = new Set([v[2]]), wr = shuffle(VOCAB.filter(x => x[2] && x !== v)).filter(x => !seenE.has(x[2]) && seenE.add(x[2])).slice(0, 3);
  const opts = shuffle([v, ...wr]);
  return { kind: 'mc', q: 'Hör genau zu! Welches Bild passt?', listen: v[0], opts: opts.map(o => ({ t: o[2], emoji: true })), ans: opts.indexOf(v), answer: v[2], key: v[0], hint: 'Hör dir das Wort noch einmal an. Tippe auf den großen Lautsprecher.', x: `${v[0]} = ${v[1]} ${v[2]}`, sayX: [v[0], 'en'], review: `${v[0]} = ${v[1]}` };
};
GEN.e_spell = L => {
  const pool = VOCAB.filter(v => !/[ -]/.test(v[0]) && (L === 1 ? v[0].length <= 4 : L === 2 ? v[0].length >= 5 && v[0].length <= 6 : v[0].length >= 7));
  const v = pick(pool);
  return { kind: 'tiles', q: 'Buchstabiere das englische Wort. Tippe die Buchstaben in der richtigen Reihenfolge.', term: { t: v[1], lang: 'de', e: v[2] }, listen: v[0], tiles: v[0].split(''), sep: '', key: v[0], hint: 'Hör dir das Wort an und sprich es langsam mit. Welcher Buchstabe kommt als Nächstes?', x: `${v[1]} heißt auf Englisch: ${v[0]}`, sayX: [v[0], 'en'], review: `${v[1]} = ${v[0]}` };
};
GEN.e_gram = () => {
  const g = pick(EN_GRAMMAR), t = mc('Welches Wort passt in die Lücke?', g[1], g[2]);
  t.opts.forEach(o => o.lang = 'en');
  return Object.assign(t, { term: { t: g[0], lang: 'en' }, key: g[0], hint: g[3], x: `${g[0].replace('___', g[1])} ${g[3]}`, sayX: [g[0].replace('___', g[1]), 'en'], review: g[0].replace('___', g[1]) });
};
GEN.e_satz = L => {
  const pool = EN_ORDER.filter(s => { const n = s[0].split(' ').length; return L === 1 ? n <= 4 : L === 2 ? n >= 4 && n <= 5 : n >= 5; });
  const s = pick(pool.length ? pool : EN_ORDER);
  return { kind: 'tiles', q: 'Bau den englischen Satz. Tippe die Wörter in der richtigen Reihenfolge.', term: { t: s[1], lang: 'de' }, listen: s[0], tiles: s[0].split(' '), sep: ' ', key: s[0], hint: 'Im Englischen kommt meistens zuerst die Person, dann das Verb, dann der Rest.', x: s[0] + ' = ' + s[1], sayX: [s[0], 'en'], review: s[0] };
};
// ---------- Natur und Technik ----------
Object.keys(NUT).forEach(k => { GEN['n_' + k] = bankGen(NUT[k], k); });

// ---------- Kunst ----------
Object.keys(KUNST).forEach(k => { GEN['k_' + k] = bankGen(KUNST[k], k); });
const pn = id => { const x = PAINTS[id]; return `${x.e} ${x.n}`; };
const mixName = x => (x.e ? x.e + ' ' : '') + x.n;
const COMPL = [['Rot', 'Grün', '🔴', '🟢'], ['Blau', 'Orange', '🔵', '🟠'], ['Gelb', 'Violett', '🟡', '🟣']];
GEN.k_farben = L => {
  const r = Math.random(), prim = MIXES.slice(0, 3), all = MIXES;
  if (L === 1 && r < .6 || L === 2 && r < .25) { // Welche Farbe entsteht?
    const x = pick(L === 1 ? prim : all), others = all.filter(y => y !== x && !(y.p[0] === x.p[1] && y.p[1] === x.p[0]));
    return Object.assign(mc(`Welche Farbe entsteht, wenn du ${PAINTS[x.p[0]].n} und ${PAINTS[x.p[1]].n} mischst?`, mixName(x), shuffle(others).slice(0, 3).map(mixName)),
      { term: { t: `${pn(x.p[0])} + ${pn(x.p[1])} = ?`, lang: 'de' }, key: 'm' + x.n, hint: 'Stell dir vor, du mischst die beiden Farben im Malkasten. Welche Farbe liegt dazwischen?', x: x.x });
  }
  if (L === 1) { // Grund- oder Mischfarbe?
    const c = pick([['Rot', 1], ['Gelb', 1], ['Blau', 1], ['Grün', 0], ['Orange', 0], ['Violett', 0]]);
    return Object.assign(mc(`Ist ${c[0]} eine Grundfarbe oder eine Mischfarbe?`, c[1] ? 'Grundfarbe' : 'Mischfarbe', [c[1] ? 'Mischfarbe' : 'Grundfarbe']), { key: 'g' + c[0],
      hint: 'Die drei Grundfarben sind Rot, Gelb und Blau. Alle anderen Farben kann man mischen.', x: c[1] ? `${c[0]} ist eine Grundfarbe. Man kann sie nicht aus anderen Farben mischen.` : `${c[0]} ist eine Mischfarbe. ${MIXES.find(m => m.n === c[0]).x}` });
  }
  if (L === 2) { // Aus welchen Farben mischst du ...?
    const x = pick(all), right = `${PAINTS[x.p[0]].n} und ${PAINTS[x.p[1]].n}`;
    const wrongs = all.filter(y => y.n !== x.n).map(y => `${PAINTS[y.p[0]].n} und ${PAINTS[y.p[1]].n}`);
    return Object.assign(mc(`Aus welchen zwei Farben mischst du ${x.n}?`, right, shuffle(wrongs)), { term: { t: `<span class="swatch" style="background:${x.c}"></span>`, html: true, lang: 'de' }, key: 'r' + x.n,
      hint: x.p.includes('weiss') ? 'Hellere Farben entstehen mit Weiß.' : x.p.includes('schwarz') ? 'Dunklere Farben entstehen mit Schwarz.' : 'Mischfarben entstehen aus zwei Grundfarben.', x: x.x });
  }
  // Stufe 3: Komplementärfarben, warm und kalt
  if (r < .6) {
    const [a, b, ea, eb] = pick(COMPL), flip = Math.random() < .5, from = flip ? [b, eb] : [a, ea], to = flip ? a : b;
    return Object.assign(mc(`Welche Farbe liegt im Farbkreis genau gegenüber von ${from[0]}?`, to, ['Rot', 'Grün', 'Blau', 'Orange', 'Gelb', 'Violett'].filter(c => c !== from[0] && c !== to)), { term: { t: `${from[1]} ${from[0]}`, lang: 'de' }, key: 'k' + from[0],
      hint: 'Merke dir die drei Paare: Rot und Grün, Blau und Orange, Gelb und Violett.', x: `${from[0]} und ${to} sind Komplementärfarben. Nebeneinander leuchten sie besonders stark.` });
  }
  const warm = Math.random() < .5, c = warm ? pick(['Rot', 'Orange', 'Gelb']) : pick(['Blau', 'Blaugrün', 'Türkis']);
  return Object.assign(mc(`Welche dieser Farben wirkt ${warm ? 'warm' : 'kalt'}?`, c, shuffle(warm ? ['Blau', 'Türkis', 'Blaugrün'] : ['Rot', 'Orange', 'Gelb'])), { key: 'w' + c + warm,
    hint: 'Warme Farben erinnern an Feuer und Sonne, kalte an Wasser und Eis.', x: warm ? `${c} wirkt warm, wie Feuer oder Sonne.` : `${c} wirkt kalt, wie Wasser oder Eis.` });
};

const TOPICS = [
  { id: 'm_kopf', s: 'mathe', e: '➕', n: 'Kopfrechnen', d: 'Plus und Minus bis 1000', tip: 'Zerlege große Zahlen in Hunderter, Zehner und Einer und rechne in kleinen Schritten.' },
  { id: 'm_mal', s: 'mathe', e: '✖️', n: 'Mal und Geteilt', d: 'Einmaleins und Teilen', tip: 'Übe jeden Tag eine Einmaleins-Reihe laut. Geteilt-Aufgaben kannst du mit der Mal-Aufgabe prüfen.' },
  { id: 'm_wort', s: 'mathe', e: '🔤', n: 'Große Zahlen lesen', d: 'Zahlwörter und Ziffern', tip: 'Lies große Zahlen in Dreierpäckchen von rechts: Einer, Tausender, Millionen.' },
  { id: 'm_runden', s: 'mathe', e: '🎯', n: 'Runden', d: 'Auf Zehner, Hunderter, Tausender', tip: 'Merke dir: 0 bis 4 abrunden, 5 bis 9 aufrunden. Schau immer auf die Ziffer rechts daneben.' },
  { id: 'm_neg', s: 'mathe', e: '🌡️', n: 'Negative Zahlen', d: 'Temperaturen unter null', tip: 'Stell dir ein Thermometer oder einen Zahlenstrahl vor. Wärmer heißt nach oben, kälter nach unten.' },
  { id: 'm_groe', s: 'mathe', e: '📏', n: 'Größen umrechnen', d: 'Länge, Gewicht, Zeit, Geld', tip: 'Lerne die Umrechnungszahlen auswendig: 1 m = 100 cm, 1 kg = 1000 g, 1 h = 60 min.' },
  { id: 'm_sach', s: 'mathe', e: '📝', n: 'Textaufgaben', d: 'Lesen, verstehen, rechnen', tip: 'Lies die Aufgabe zweimal. Achte auf Signalwörter wie „zusammen“, „noch“, „jedes“ oder „verteilt“.' },
  { id: 'm_gesetz', s: 'mathe', e: '🔄', n: 'Rechengesetze', d: 'Vertauschen und Klammern setzen', tip: 'Kommutativgesetz: a + b = b + a. Assoziativgesetz: (a + b) + c = a + (b + c). Suche zuerst Zahlen, die zusammen eine glatte Zahl ergeben.' },
  { id: 'm_begr', s: 'mathe', e: '🧮', n: 'Mathe-Wörter', d: 'Summe, Differenz und Co.', tip: 'Merksatz: Summe bei Plus, Differenz bei Minus, Produkt bei Mal, Quotient bei Geteilt.' },
  { id: 'e_vok', s: 'englisch', e: '🇬🇧', n: 'Vokabeln: Englisch → Deutsch', d: 'Hören und verstehen', tip: 'Sprich jedes neue Wort laut nach. So merkst du es dir besser.' },
  { id: 'e_vokde', s: 'englisch', e: '🇩🇪', n: 'Vokabeln: Deutsch → Englisch', d: 'Das englische Wort finden', tip: 'Hör dir die Antworten mit 🔊 an. Oft hilft der Klang mehr als das Schriftbild.' },
  { id: 'e_hoer', s: 'englisch', e: '👂', n: 'Hören', d: 'Welches Bild passt zum Wort?', tip: 'Hör ruhig zweimal hin. Schließ dabei kurz die Augen.' },
  { id: 'e_spell', s: 'englisch', e: '🔡', n: 'Buchstabieren', d: 'Englische Wörter richtig schreiben', tip: 'Englische Wörter schreibt man oft anders, als man sie spricht. Sprich sie in Gedanken „falsch“, wie man sie schreibt.' },
  { id: 'e_gram', s: 'englisch', e: '🧩', n: 'Grammatik', d: 'am/is/are, has/have, -s und mehr', tip: 'Merke: he, she, it – das „s“ muss mit! Und bei „I“ immer „I am“.' },
  { id: 'e_satz', s: 'englisch', e: '🧱', n: 'Sätze bauen', d: 'Die richtige Reihenfolge', tip: 'Englische Sätze haben meistens diese Reihenfolge: Person – Verb – Rest.' },
  { id: 'n_sinne', s: 'nut', e: '👁️', n: 'Auge und Sinnesorgane', d: 'Sehen, Hören, Riechen, Schmecken, Tasten', tip: 'Zeichne ein Auge und beschrifte Iris, Pupille, Linse, Netzhaut und Sehnerv. Bilder helfen beim Merken.' },
  { id: 'n_leben', s: 'nut', e: '🌱', n: 'Kennzeichen des Lebens', d: 'Was ist ein Lebewesen?', tip: 'Merke dir die Kennzeichen: Wachstum, Bewegung, Reizbarkeit, Stoffwechsel und Fortpflanzung.' },
  { id: 'n_wirbeltiere', s: 'nut', e: '🦴', n: 'Wirbeltiere', d: 'Fische, Amphibien, Reptilien, Vögel, Säugetiere', tip: 'Achte auf Haut, Atmung und Fortpflanzung: Federn = Vogel, Fell und Milch = Säugetier.' },
  { id: 'n_pflanzen', s: 'nut', e: '🌻', n: 'Pflanzen und Blüten', d: 'Wachstum, Blüte, Samen', tip: 'Zeichne eine Blüte und beschrifte die Teile. Bilder helfen beim Merken.' },
  { id: 'n_koerper', s: 'nut', e: '🫀', n: 'Unser Körper', d: 'Herz, Lunge, Knochen, Gesundheit', tip: 'Zeig beim Lernen auf deinen eigenen Körper: Wo ist das Herz, wo die Lunge?' },
  { id: 'n_stoffe', s: 'nut', e: '🧊', n: 'Stoffe und Wasser', d: 'Fest, flüssig, gasförmig', tip: 'Denk an Eis, Wasser und Dampf im Alltag. Das macht die Fachwörter leichter.' },
  { id: 'n_strom', s: 'nut', e: '💡', n: 'Strom und Sicherheit', d: 'Stromkreis, Leiter, Schalter', tip: 'Ein Stromkreis muss geschlossen sein, wie ein Kreis ohne Lücke.' },
  { id: 'k_farben', s: 'kunst', e: '🎨', n: 'Farben mischen', d: 'Grundfarben, Mischfarben, Farbkreis', tip: 'Merke dir: Rot, Gelb und Blau sind die Grundfarben. Gelb + Blau = Grün, Rot + Gelb = Orange, Rot + Blau = Violett.' },
  { id: 'k_wirkung', s: 'kunst', e: '🌈', n: 'Farben und ihre Wirkung', d: 'Warm, kalt, Komplementärfarben', tip: 'Warme Farben erinnern an Feuer, kalte an Wasser. Komplementärfarben liegen sich im Farbkreis gegenüber.' },
  { id: 'k_begriffe', s: 'kunst', e: '🖌️', n: 'Bilder und Techniken', d: 'Porträt, Collage, Aquarell und mehr', tip: 'Schau dir ein Bild an und frag dich: Was ist vorne, was hinten? Mit welcher Technik wurde es gemacht?' },
  { id: 'k_kuenstler', s: 'kunst', e: '🖼️', n: 'Berühmte Künstler', d: 'Van Gogh, Monet, Dürer und Co.', tip: 'Verbinde jeden Namen mit einem Bild: van Gogh mit der Sternennacht, Monet mit den Seerosen, Dürer mit dem Feldhasen.' },
];
const topicById = id => TOPICS.find(t => t.id === id);
function topicState(id, p = P()) { p.topics = p.topics || {}; return (p.topics[id] = p.topics[id] || { lvl: 1, plays: 0, right: 0, total: 0, best: 0 }); }

// ---------- Ablauf einer Übungsrunde ----------
let T = null;
function startTopic(id) {
  const tp = topicById(id); if (!tp) return;
  const st = topicState(id);
  T = { tp, lvl: st.lvl, i: 0, n: 8, first: 0, wrongs: [], seen: new Set(), lvl0: st.lvl };
  FB.reset(); nextTask();
}
function nextTask() {
  if (!T) return;
  if (T.i >= T.n) { view('learnres'); return; }
  let task, k = 0;
  do { task = GEN[T.tp.id](T.lvl); k++; } while (T.seen.has(task.key) && k < 15);
  T.seen.add(task.key); T.task = task; T.tries = 0; T.done = false; T.typed = ''; T.pos = 0; T.err = false;
  view('task');
}
const lvlName = l => ['', 'Stufe 1', 'Stufe 2', 'Stufe 3'][l];
function sayTask(task, withQ) {
  const parts = [];
  if (withQ) { if (task.story) parts.push([task.story, 'de']); parts.push([task.q, 'de']); if (task.q2) parts.push([task.q2, 'de']); }
  if (task.term && task.term.lang === 'de' && withQ && !task.term.html) parts.push([task.term.say || task.term.t, 'de']);
  if (task.term && task.term.lang === 'en') parts.push([task.term.t.replace('___', '…'), 'en']);
  if (task.listen) parts.push([task.listen, 'en']);
  TTS.seq(parts.map(p => p[0]), { langs: parts.map(p => p[1]), quiet: true });
}
// Zahlen ohne Silbenfarben; Zahlwörter nach Zahl-Bausteinen statt nach Silben einfärben (vier|hundert|fünf|und|zwanzig)
const ZW_RE = /(millionen|million|milliarden|milliarde|tausend|hundert|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwölf|zehn|elf|eins|eine|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|und|null)/gi;
function zahlwortHTML(str) {
  return str.split(' ').map(w => { let k = 0; const parts = w.match(ZW_RE) || [w];
    if (parts.join('').toLowerCase() !== w.toLowerCase()) return wordsHTML(tokenize(w));
    return `<span class="w zw${parts.length < 2 ? ' one' : ''}">${parts.map(x => `<span class="sy ${k++ % 2 ? 'b' : 'a'}">${esc(x)}</span>`).join('')}</span>`; }).join(' ');
}
function taskHTML(str) {
  str = String(str);
  if (/^[−\-+×·:=()?\d.,\s]+$/.test(str)) return esc(str);
  if (T && T.tp && T.tp.id === 'm_wort' && /^[a-zäöüß ]+$/i.test(str) && /hundert|tausend|million|zig|zehn/i.test(str)) return zahlwortHTML(str);
  return textHTML(str);
}
VIEWS.task = (m) => {
  if (!T || !T.task) { view('library'); return; }
  const t = T.task, tp = T.tp, p = P();
  const optHTML = (o, j) => o.emoji ? `<button class="opt emo" data-j="${j}">${o.t}</button>`
    : `<button class="answer" data-j="${j}"><span lang="${o.lang || 'de'}">${o.lang === 'en' ? esc(o.t) : taskHTML(o.t)}</span>${o.lang === 'en' ? `<span class="spk" data-say="${esc(o.t)}" aria-label="Anhören">🔊</span>` : ''}</button>`;
  let body = '';
  if (t.kind === 'mc') body = t.opts.some(o => o.emoji) ? `<div class="opts">${t.opts.map(optHTML).join('')}</div>` : `<div class="stack ${sylClass()}">${t.opts.map(optHTML).join('')}</div>`;
  if (t.kind === 'num') body = `<div class="numbox"><span id="typed" class="typed">${T.typed ? esc(T.typed) : '<span class="muted">?</span>'}</span>${t.unit ? `<span class="unit">${esc(t.unit)}</span>` : ''}</div>
    <div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', t.neg ? '−' : '', '0', '⌫'].map(k => k ? `<button class="key" data-k="${k}">${k}</button>` : '<span></span>').join('')}</div>
    <button class="btn go big block" id="ok">Prüfen ✔</button>`;
  if (t.kind === 'tiles') {
    if (!T.order) T.order = shuffle(t.tiles.map((x, k) => ({ x, k })));
    body = `<div class="slots" id="slots">${t.tiles.map(() => '<span class="slot">&nbsp;</span>').join('')}</div><div class="tiles">${T.order.map((o, j) => `<button class="tile" data-j="${j}" lang="en">${esc(o.x)}</button>`).join('')}</div>`;
  }
  m.innerHTML = `<div class="wrap">
    <div class="reader-top"><button class="iconbtn" id="tq" aria-label="Beenden">✕</button><span class="pill">${tp.e} ${lvlName(T.lvl)}</span><div class="progress"><i style="width:${T.i / T.n * 100}%;background:var(--primary)"></i></div><span class="pill">${T.i + 1}/${T.n}</span></div>
    ${buddyHTML(T.i === 0 ? 'Los geht’s! Du schaffst das!' : FB.streak >= 2 ? 'Weiter so!' : 'Lies genau. Ich helfe dir!')}
    <div class="taskcard">
      ${t.story ? `<div class="story ${sylClass()}" id="story">${textHTML(t.story)}</div>` : ''}
      <div class="row" style="align-items:flex-start"><div class="tq ${sylClass()}" id="tqt" style="flex:1">${textHTML(t.q)}${t.q2 ? '<br>' + textHTML(t.q2) : ''}</div><button class="iconbtn" id="tsay" aria-label="Vorlesen">🔊</button></div>
      ${t.term ? `<div class="term${t.term.big ? ' big' : ''}${t.term.long ? ' long' : ''} ${t.term.lang === 'de' ? sylClass() : ''}" lang="${t.term.lang}">${t.term.e ? `<span class="te">${t.term.e}</span>` : ''}${t.term.html ? t.term.t : t.term.lang === 'de' ? taskHTML(t.term.t) : esc(t.term.t)}${t.term.lang === 'en' ? ' <button class="spk2" id="termsay" aria-label="Anhören">🔊</button>' : ''}</div>` : ''}
      ${t.listen && !t.term ? '<button class="btn big block" id="listen" style="margin-top:6px">🔊 Nochmal hören</button>' : t.listen ? '<button class="btn sm" id="listen" style="margin-top:8px">🔊 Englisch anhören</button>' : ''}
    </div>
    <div id="ansarea">${body}</div>
    <div id="xbox" class="xbox" hidden></div>
    <button class="btn primary big block" id="tnext" hidden>${T.i + 1 >= T.n ? 'Fertig! 🎉' : 'Weiter ▶'}</button>
  </div>`;
  $('#tq', m).onclick = () => { T = null; view('library', tp.s); };
  $('#tsay', m).onclick = () => sayTask(t, true);
  const ts = $('#termsay', m); if (ts) ts.onclick = () => TTS.say(t.term.t.replace('___', '…'), { lang: 'en', rate: P().set.rate * .95 });
  const ls = $('#listen', m); if (ls) ls.onclick = () => TTS.say(t.listen, { lang: 'en', rate: P().set.rate * .9 });
  [$('#tqt', m), $('#story', m), $('.term', m)].forEach(el => el && el.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) wordPop(w, w.textContent.replace(/[^\p{L}\d-]/gu, '')); }));
  $$('.spk', m).forEach(s => s.onclick = e => { e.stopPropagation(); TTS.say(s.dataset.say, { lang: 'en' }); });
  $('#tnext', m).onclick = () => { TTS.stop(); T.i++; T.order = null; nextTask(); };
  // Antworten
  if (t.kind === 'mc') $$('[data-j]', m).forEach(b => b.onclick = () => {
    if (T.done || b.classList.contains('wrong')) return;
    if (+b.dataset.j === t.ans) { b.classList.add('right'); SFX.play('ok'); $$('[data-j]', m).forEach(x => x !== b && x.classList.add('dim')); solved(false); }
    else {
      b.classList.add('wrong'); SFX.play('bad'); T.tries++;
      if (T.tries >= (t.opts.length <= 2 ? 1 : 2)) { const c = $(`[data-j="${t.ans}"]`, m); if (c) c.classList.add('right'); $$('[data-j]', m).forEach(x => x !== c && x.classList.add('dim')); solved(true); }
      else buddy(FB.wrong() + ' ' + t.hint, 'bad');
    }
  });
  if (t.kind === 'num') {
    const upd = () => { $('#typed', m).innerHTML = T.typed ? esc(T.typed) : '<span class="muted">?</span>'; };
    $$('.key', m).forEach(k => k.onclick = () => {
      if (T.done) return; const v = k.dataset.k; SFX.play('tap');
      if (v === '⌫') T.typed = T.typed.slice(0, -1); else if (v === '−') T.typed = T.typed.startsWith('−') ? T.typed.slice(1) : '−' + T.typed; else if (T.typed.replace('−', '').length < 9) T.typed += v;
      upd();
    });
    $('#ok', m).onclick = () => {
      if (T.done || !T.typed || T.typed === '−') { if (!T.done) buddy('Tippe zuerst deine Antwort ein.', 'bad', { speak: false }); return; }
      const val = +T.typed.replace('−', '-');
      if (val === t.num) { $('.numbox', m).classList.add('right'); SFX.play('ok'); solved(false); }
      else {
        T.tries++; SFX.play('bad'); const nb = $('.numbox', m); nb.classList.remove('wrong'); void nb.offsetWidth; nb.classList.add('wrong');
        if (T.tries >= 2) { T.typed = fmt(t.num); upd(); nb.classList.remove('wrong'); nb.classList.add('reveal'); solved(true); }
        else { buddy(FB.wrong() + ' ' + t.hint, 'bad'); T.typed = ''; setTimeout(upd, 500); }
      }
    };
  }
  if (t.kind === 'tiles') $$('.tile', m).forEach(b => b.onclick = () => {
    if (T.done) return; const o = T.order[+b.dataset.j];
    if (o.x === t.tiles[T.pos]) {
      const sl = $$('.slot', m)[T.pos]; sl.textContent = o.x; sl.classList.add('f', T.pos % 2 ? 'b' : 'a'); b.classList.add('used'); T.pos++; SFX.play('tap');
      if (T.pos === t.tiles.length) { SFX.play('ok'); solved(T.err, true); }
    } else {
      b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); SFX.play('bad');
      if (!T.err) { T.err = true; buddy(FB.wrong() + ' ' + t.hint, 'bad'); }
    }
  });
  // Vorlesen beim Start: englische Wörter immer, deutsche Aufgaben nur, wenn eingestellt
  if (t.autoTerm || t.listen || p.cfg.autoRead) setTimeout(() => { if (CUR === 'task' && T && T.task === t && !T.done) sayTask(t, p.cfg.autoRead); }, 350);
};
// Aufgabe gelöst. revealed = Lösung wurde gezeigt; tilesDone = Kachel-Aufgabe beendet (revealed heißt dort: mit Fehlern)
function solved(revealed, tilesDone) {
  const t = T.task; T.done = true;
  const firstTry = !revealed && T.tries === 0;
  const st = topicState(T.tp.id); st.total++;
  if (firstTry) { T.first++; st.right++; } else T.wrongs.push(t.review || `${t.term && t.term.lang === 'de' && !t.term.long && !t.term.html ? t.term.t + ' → ' : ''}${t.x || t.answer}`);
  day().tasks = (day().tasks || 0) + 1; save();
  let msg;
  if (revealed && !tilesDone) msg = 'Schau mal, so ist es richtig. Beim nächsten Mal klappt es!';
  else msg = FB.right(firstTry);
  const xb = $('#xbox');
  const exp = t.x || ('Richtig ist: ' + t.answer);
  if (xb) { xb.hidden = false; xb.className = 'xbox ' + (firstTry ? 'good' : 'tip'); xb.innerHTML = `<b>${firstTry ? '✅ ' + esc(msg) : revealed && !tilesDone ? '💡 Die Lösung' : '✅ Geschafft'}</b><div class="${sylClass()}">${textHTML(exp)}</div>`; }
  if (firstTry) { const r = $('#bubble').getBoundingClientRect(); floaty('+2 ⭐', r.right - 40, r.top); }
  const nx = $('#tnext'); if (nx) nx.hidden = false;
  // Sprechen: Lob, bei Fehlern zusätzlich die Erklärung; englische Lösung auf Englisch
  const parts = [msg], langs = ['de'];
  if (!firstTry && t.x && !t.sayX) { parts.push(t.x); langs.push('de'); }
  if (t.sayX) { parts.push(t.sayX[0]); langs.push(t.sayX[1]); }
  buddy(msg, 'ok', { speak: false });
  if (voiceFb()) TTS.seq(parts, { langs, quiet: true });
  if (nx) setTimeout(() => { if (nx.isConnected) nx.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 150);
}
VIEWS.learnres = (m) => {
  if (!T) { view('library'); return; }
  const p = P(), tp = T.tp, st = topicState(tp.id), n = T.n, f = T.first;
  st.plays++; st.best = Math.max(st.best || 0, f);
  let up = false, down = false;
  if (f >= 7 && st.lvl < 3) { st.lvl++; up = true; } else if (f <= 3 && st.lvl > 1) { st.lvl--; down = true; }
  const stars = f * 2 + (f === n ? 4 : 0), coins = f + 2;
  if (!T.rewarded) { T.rewarded = true; award(stars, coins); }
  const good = [`${f} von ${n} Aufgaben hast du beim ersten Versuch gelöst.`];
  if (FB.best >= 3) good.push(`${FB.best} richtige Antworten hintereinander – stark!`);
  if (up) good.push(`Du bist aufgestiegen: Jetzt kommt ${lvlName(st.lvl)}!`);
  if (T.wrongs.length && f < n) good.push('Du bist auch nach Fehlern drangeblieben. Das ist das Wichtigste beim Lernen!');
  if (f === n) good.push('Alles beim ersten Versuch richtig. Perfekt!');
  const better = [];
  T.wrongs.slice(0, 3).forEach(w => better.push('Schau dir das nochmal an: ' + w));
  if (f < n * .75) better.push(tp.tip);
  if (down) better.push(`Wir üben erst noch einmal in ${lvlName(st.lvl)}. So wirst du sicherer.`);
  if (f === n && st.lvl === 3 && !up) better.push('Du kannst das schon richtig gut. Probier doch ein anderes Thema aus!');
  const head = f === n ? 'Wahnsinn, alles richtig!' : f >= 6 ? 'Super gemacht!' : f >= 4 ? 'Gut gemacht!' : 'Gut geübt!';
  m.innerHTML = `<div class="wrap center"><div class="result-e">${f === n ? '🏆' : f >= 6 ? '🎉' : '💪'}</div><h1>${head}</h1><p class="muted">${tp.e} ${esc(tp.n)} · ${lvlName(T.lvl)}</p>
    <div class="reward"><span class="pill">⭐ +${stars}</span><span class="pill">🪙 +${coins}</span><span class="pill">✅ ${f}/${n}</span></div>
    <div style="text-align:left">${fbCardHTML(good, better)}</div>
    <div class="stack" style="margin-top:16px"><button class="btn go big block" id="again">🔁 Nochmal${up ? ' – ' + lvlName(st.lvl) : ''}</button><button class="btn primary block" data-act="go" data-v="library" data-arg="${tp.s}">📚 Anderes Thema</button><button class="btn block" data-act="tab" data-v="home">🏠 Zur Startseite</button></div></div>`;
  confetti(f >= 6 ? 60 : 25); SFX.play('win');
  speakFb(head, good, better);
  $('#again', m).onclick = () => startTopic(tp.id);
  save();
};
ACT.topic = el => startTopic(el.dataset.id);
ACTIVE.add('task');
