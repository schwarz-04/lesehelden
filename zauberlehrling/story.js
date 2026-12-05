// Zauberlehrling – Inhalte: Geschichte, Erklärungen, Zauberbuch und Aufgaben-Generatoren
// Thema: Kommutativgesetz und Assoziativgesetz (Klasse 5), Klammern setzen, geschickt umstellen.
'use strict';

// ---------- kleine Helfer ----------
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[ri(0, a.length - 1)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MI = '−';
const fmtAbs = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n);
const fmt = n => n < 0 ? MI + fmtAbs(-n) : fmtAbs(n);
const vz = n => n < 0 ? `(${MI}${fmtAbs(-n)})` : `(+${fmtAbs(n)})`;
const nr = (a, b) => { let n; do { n = ri(a, b); } while (n % 10 === 0); return n; }; // keine glatte Zahl
const zeros = n => { if (n === 0) return 6; n = Math.abs(n); let z = 0; while (n % 10 === 0) { z++; n /= 10; } return z; };

// ---------- Terme darstellen ----------
// items: Zahlen (mit Vorzeichen) oder Gruppen {g:[x,y]}. mode: 'kurz' (84 − 9 + 16), 'vz' ((+84) + (−9)), op: '+' oder '·'
function itemText(it, first, mode, op) {
  if (op === '·') return it.g ? `(${fmt(it.g[0])} · ${fmt(it.g[1])})` : fmt(it);
  if (mode === 'vz') return it.g ? `[${vz(it.g[0])} + ${vz(it.g[1])}]` : vz(it);
  if (!it.g) return first ? fmt(it) : (it < 0 ? `${MI} ${fmtAbs(-it)}` : `+ ${fmtAbs(it)}`);
  const [a, b] = it.g;
  if (a < 0 && b < 0) { const inner = `(${fmtAbs(-a)} + ${fmtAbs(-b)})`; return first ? `${MI}${inner}` : `${MI} ${inner}`; }
  const p = a >= 0 ? a : b, q = a >= 0 ? b : a;
  const inner = q < 0 ? `(${fmtAbs(p)} ${MI} ${fmtAbs(-q)})` : `(${fmtAbs(p)} + ${fmtAbs(q)})`;
  return first ? inner : `+ ${inner}`;
}
function termText(items, mode = 'kurz', op = '+') {
  const sep = op === '·' ? ' · ' : mode === 'vz' ? ' + ' : ' ';
  return items.map((it, k) => itemText(it, k === 0, mode, op)).join(sep);
}
// Was rechnet man in einer Gruppe? (Text der Frage und Ergebnis)
function groupQuestion(a, b, mode, op) {
  if (op === '·') return { q: `${fmt(a)} · ${fmt(b)}`, ans: a * b, val: a * b };
  if (mode === 'vz') return { q: `${vz(a)} + ${vz(b)}`, ans: a + b, val: a + b };
  if (a < 0 && b < 0) return { q: `${fmtAbs(-a)} + ${fmtAbs(-b)}`, ans: -a - b, val: a + b, neg: true };
  const p = a >= 0 ? a : b, q = a >= 0 ? b : a;
  return { q: q < 0 ? `${fmtAbs(p)} ${MI} ${fmtAbs(-q)}` : `${fmtAbs(p)} + ${fmtAbs(q)}`, ans: p + q, val: p + q };
}
const opv = (op, a, b) => op === '·' ? a * b : a + b;

// Geschickte Paare: Ein Paar ist geschickt, wenn sein Ergebnis neue Endnullen bekommt
// und keine der beiden Zahlen einen noch besseren Partner hat. Gibt es kein solches Paar, ist jedes Paar in Ordnung.
const ZLpg = (a, b) => pairGain(a, b, '+');
function pairGain(a, b, op) { return zeros(opv(op, a, b)) - Math.max(zeros(a), zeros(b)); }
function smartPairs(items, op = '+', adjOnly = false) {
  const n = items.length, gains = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (adjOnly && j !== i + 1) continue; gains.push([i, j, pairGain(items[i], items[j], op)]); }
  const best = new Array(n).fill(0); gains.forEach(([i, j, g]) => { best[i] = Math.max(best[i], g); best[j] = Math.max(best[j], g); });
  const ok = gains.filter(([i, j, g]) => g >= 1 && g >= best[i] && g >= best[j]).map(([i, j]) => [i, j]);
  return ok;
}
// Zahlen so anordnen, dass genau die gewünschten Paare geschickt sind
function arrange(pairs, extras, { adj = false, op = '+', sep = true } = {}) {
  for (let t = 0; t < 200; t++) {
    let items;
    if (adj) items = shuffle([...pairs.map(p => shuffle(p)), ...extras.map(e => [e])]).flat();
    else {
      items = shuffle([...pairs.flat(), ...extras]);
      if (sep && pairs.some(([x, y]) => Math.abs(items.indexOf(x) - items.indexOf(y)) === 1)) continue;
    }
    if (new Set(items).size !== items.length) return null;
    if (items[0] < 0 && op === '+' && t < 150) continue; // möglichst mit einer positiven Zahl beginnen
    const sp = smartPairs(items, op, adj).map(([i, j]) => [items[i], items[j]].sort((a, b) => a - b).join());
    const want = pairs.map(p => p.slice().sort((a, b) => a - b).join());
    if (sp.length === want.length && want.every(w => sp.includes(w))) return items;
  }
  return null;
}
// Zahlenfreunde für die Addition: a + c ergibt eine glatte Zahl (Vielfaches von scale)
function friends(scale) {
  if (scale === 10) { const a = nr(11, 89); return [a, 10 - a % 10 + 10 * ri(1, 5)]; }
  if (scale === 100) { let a; do { a = nr(101, 489); } while (a % 100 > 89); return [a, 100 - a % 100 + 100 * ri(0, 2)]; }
  const a = nr(1001, 4800); return [a, 1000 - a % 1000];
}
function retry(f) { for (let i = 0; i < 300; i++) { const r = f(); if (r) return r; } throw new Error('Generator fehlgeschlagen'); }
// Rechenweg für das geschickte Zusammenfassen (Lösung, wenn das Kind nicht weiterkommt)
function smartSolution(items, mode = 'kurz', op = '+') {
  const lines = [[termText(items, mode, op), '']]; let cur = items.slice();
  while (cur.length > 1) {
    let sp = smartPairs(cur, op)[0] || [0, 1];
    const [i, j] = sp, a = cur[i], b = cur[j], gq = groupQuestion(a, b, mode, op);
    if (cur.length > 2) {
      const g = cur.slice(); g.splice(j, 1); g[i] = { g: [a, b] };
      lines.push(['= ' + termText(g, mode, op), j === i + 1 ? 'Klammer setzen (Assoziativgesetz)' : 'Tauschen (Kommutativgesetz) und Klammer setzen (Assoziativgesetz)']);
    }
    cur.splice(j, 1); cur[i] = gq.val;
    lines.push(['= ' + termText(cur, mode, op), cur.length > 1 ? `${gq.q} = ${fmt(gq.ans)}` : 'Fertig!']);
  }
  return lines;
}
const total = (items, op = '+') => items.reduce((s, x) => op === '·' ? s * x : s + x, op === '·' ? 1 : 0);

// ---------- Aufgaben-Bausteine ----------
const YES = 'Ja, das stimmt', NO = 'Nein, das stimmt nicht';
const KG = 'Kommutativgesetz', AG = 'Assoziativgesetz', NOLAW = 'Gleichung stimmt nicht';
function mc(q, right, wrongs, extra = {}) {
  const seen = new Set([right]);
  const opts = shuffle([{ t: right, ok: true }, ...wrongs.map(w => typeof w === 'string' ? { t: w } : w).filter(w => !seen.has(w.t) && seen.add(w.t))]);
  return Object.assign({ type: 'mc', q, opts }, extra);
}
const num = (q, ans, extra = {}) => Object.assign({ type: 'num', q, ans }, extra);
const lawOpts = right => [KG, AG, NOLAW].filter(x => x !== right);
// typische Fehler bei Zahleneingaben erkennen
function diagNum(v, ans) {
  if (v === -ans && ans !== 0) return 'Fast! Achte auf das Vorzeichen.';
  const d = v - ans;
  if (Math.abs(d) === 10 || Math.abs(d) === 100 || Math.abs(d) === 1000) return `Fast! Du liegst genau ${fmtAbs(Math.abs(d))} daneben. Prüfe den Übertrag.`;
  if (Math.abs(d) <= 3) return 'Ganz knapp daneben. Rechne die Einer noch einmal nach.';
  return null;
}

// ---------- Generatoren ----------
// Jeder Generator bekommt die Stufe L (1–3) und liefert { term, stages: [...] }.
const GEN = {};
const SKILL = {}; // Kurzname der Fähigkeit für die Rückmeldung am Ende

// Kapitel 1: Kommutativgesetz
SKILL.kg_check = 'Erkennen, wann man tauschen darf';
GEN.kg_check = L => {
  const v = ri(0, L === 1 ? 1 : 3), a = nr(12, 89), b = nr(12, 89), c = nr(12, 89);
  if (a === b) return GEN.kg_check(L);
  let t, ok, why;
  if (v === 0) { t = `${a} + ${b} = ${b} + ${a}`; ok = true; why = `Beide Seiten ergeben ${a + b}. Bei Plus darf man die Summanden vertauschen (Kommutativgesetz).`; }
  else if (v === 1) { const m = Math.max(a, b), n = Math.min(a, b); t = `${m} ${MI} ${n} = ${n} ${MI} ${m}`; ok = false; why = `${m} ${MI} ${n} = ${m - n}, aber ${n} ${MI} ${m} = ${fmt(n - m)}. Beim Minus darf man nicht einfach tauschen!`; }
  else if (v === 2) { t = `${a} + ${b} + ${c} = ${c} + ${a} + ${b}`; ok = true; why = `Alle drei Summanden sind noch da, nur an anderen Plätzen. Die Summe bleibt ${a + b + c}.`; }
  else { t = `${a} + ${b} = ${b} + ${a + (Math.random() < .5 ? 1 : 10)}`; ok = false; why = 'Beim Tauschen müssen genau dieselben Zahlen bleiben. Hier hat sich eine Zahl verändert.'; }
  return { term: t, stages: [mc('Stimmt diese Gleichung?', ok ? YES : NO, [ok ? NO : YES], { term: t, why, fbAll: why, hint: 'Rechne beide Seiten aus. Kommt dasselbe heraus?', sol: [why] })] };
};
SKILL.kg_gap = 'Lücken mit dem Tauschzauber füllen';
GEN.kg_gap = L => {
  const a = nr(12, 95), b = nr(12, 95), c = nr(12, 95), d = nr(12, 95);
  let t, ans;
  if (L === 1) { t = `${a} + ${b} = ${b} + ?`; ans = a; }
  else if (L === 2) { t = `${a} + ${b} + ${c} = ${c} + ? + ${a}`; ans = b; }
  else { t = `${a} + ${b} + ${c} + ${d} = ${d} + ${b} + ? + ${a}`; ans = c; }
  if (new Set([a, b, c, d]).size < 4) return GEN.kg_gap(L);
  return { term: t, stages: [num('Welche Zahl fehlt? Denk an den Tauschzauber.', ans, { term: t, hint: 'Beim Tauschen bleiben alle Zahlen gleich. Welche Zahl fehlt rechts noch?',
    why: 'Genau! Beim Kommutativgesetz bleiben alle Summanden erhalten, nur die Plätze ändern sich.', sol: [`Links stehen ${t.split('=')[0].trim()}. Rechts fehlt noch die ${ans}.`],
    diag: v => v > 150 ? 'Du musst nichts ausrechnen. Suche die Zahl, die rechts noch fehlt.' : null })] };
};
SKILL.kg_swap = 'Zahlenfreunde durch Tauschen zusammenbringen';
GEN.kg_swap = L => retry(() => {
  let pairs, extras;
  if (L === 1) { pairs = [friends(10)]; extras = [nr(11, 89)]; }
  else if (L === 2) { pairs = [friends(100)]; extras = [nr(11, 99)]; }
  else { pairs = [friends(100), friends(10)]; extras = []; }
  const items = arrange(pairs, extras); if (!items) return null;
  const sum = total(items), pairTxt = pairs.map(p => `${p[0]} und ${p[1]}`).join(' sowie ');
  return { term: termText(items), stages: [
    { type: 'swap', q: L === 3 ? 'Tausche so, dass beide Paare von Zahlenfreunden nebeneinander stehen.' : 'Tausche zwei Zahlen, sodass die Zahlenfreunde nebeneinander stehen.', items, pairs,
      hint: `Die Zahlenfreunde sind ${pairTxt}. Tippe auf eine Zahl und dann auf die Zahl, mit der sie den Platz tauschen soll.`, why: 'Super getauscht! Das ist das Kommutativgesetz.' },
    prev => num('Jetzt rechne aus. Rechne die Zahlenfreunde zuerst.', sum, { term: termText(prev), hint: `${pairs.map(p => `${p[0]} + ${p[1]} = ${p[0] + p[1]}`).join(', ')}.`,
      why: 'Mit den Zahlenfreunden geht das Rechnen viel leichter!', sol: smartSolution(prev).map(x => x[0]), diag: v => diagNum(v, sum) })
  ] };
});
SKILL.kg_which = 'Gleichwertige Summen erkennen';
GEN.kg_which = L => {
  let a, b; do { a = nr(21, 98); b = nr(21, 98); } while (a % 11 === 0 || b % 11 === 0 || a === b || String(a).split('').reverse().join('') === String(b));
  const rev = n => Number(String(n).split('').reverse().join(''));
  if (L === 1) {
    return { term: `${a} + ${b}`, stages: [mc(`Welche Rechnung hat dasselbe Ergebnis wie ${a} + ${b}?`, `${b} + ${a}`, [
      { t: `${rev(a)} + ${rev(b)}`, fb: 'Hier wurden die Ziffern vertauscht, nicht die Zahlen! Beim Kommutativgesetz wandern ganze Zahlen.' },
      { t: `${Math.max(a, b)} ${MI} ${Math.min(a, b)}`, fb: 'Aus Plus darf kein Minus werden. Beim Tauschen bleibt das Rechenzeichen Plus.' },
      { t: `${b} + ${b}`, fb: `Hier fehlt die ${a}. Beim Tauschen müssen alle Zahlen erhalten bleiben.` }],
      { term: `${a} + ${b}`, hint: 'Beim Tauschen bleiben die Zahlen gleich, nur ihre Plätze ändern sich.', why: `Richtig: ${a} + ${b} = ${b} + ${a} = ${a + b}.`, sol: [`${a} + ${b} = ${b} + ${a} = ${a + b} (Kommutativgesetz)`] })] };
  }
  const c = nr(21, 98);
  return { term: `${a} + ${b} + ${c}`, stages: [mc(`Welche Rechnung hat dasselbe Ergebnis wie ${a} + ${b} + ${c}?`, `${c} + ${a} + ${b}`, [
    { t: `${c} ${MI} ${a} + ${b}`, fb: 'Aus einem Plus ist ein Minus geworden. Das ändert das Ergebnis.' },
    { t: `${rev(c)} + ${a} + ${b}`, fb: `Die ${c} wurde zu ${rev(c)}. Beim Tauschen wandern ganze Zahlen, die Ziffern bleiben gleich.` },
    { t: `${c} + ${a} + ${c}`, fb: `Hier fehlt die ${b} und die ${c} ist doppelt.` }],
    { term: `${a} + ${b} + ${c}`, hint: 'Prüfe: Sind genau dieselben drei Zahlen da? Ist überall Plus?', why: `Richtig! Alle Summanden sind da, nur vertauscht. Ergebnis: ${a + b + c}.`, sol: [`${a} + ${b} + ${c} = ${c} + ${a} + ${b} = ${a + b + c}`] })] };
};

// Kapitel 2: Assoziativgesetz
SKILL.ag_calc = 'Klammern zuerst rechnen';
GEN.ag_calc = L => retry(() => {
  if (L === 1) {
    const [a, b] = friends(10), c = nr(11, 89), t = `(${a} + ${b}) + ${c}`;
    return { term: t, stages: [
      num(`Was in der Klammer steht, rechnest du zuerst. Was ist ${a} + ${b}?`, a + b, { term: t, hint: 'Rechne nur die Zahlen in der Klammer zusammen.', why: 'Genau, die Klammer zuerst!', sol: [`${a} + ${b} = ${a + b}`], diag: v => diagNum(v, a + b) }),
      num('Jetzt rechne den Rest.', a + b + c, { term: `${a + b} + ${c}`, hint: `Rechne ${a + b} + ${c}.`, why: 'Super, so geht es Schritt für Schritt.', sol: [`${t} = ${a + b} + ${c} = ${a + b + c}`], diag: v => diagNum(v, a + b + c) })] };
  }
  if (L === 2) {
    const [b, c] = friends(100), a = nr(11, 99), t = `${a} + (${b} + ${c})`;
    return { term: t, stages: [num('Rechne aus. Denk daran: Klammer zuerst!', a + b + c, { term: t, hint: `In der Klammer stehen Zahlenfreunde: ${b} + ${c} = ?`, why: `Die Klammer ergibt ${b + c}. Damit ist es leicht.`, sol: [t, `= ${a} + ${b + c}`, `= ${a + b + c}`], diag: v => diagNum(v, a + b + c) })] };
  }
  const [a, b] = friends(10), [c, d] = friends(100), t = `(${a} + ${b}) + (${c} + ${d})`;
  return { term: t, stages: [num('Rechne aus. Zuerst beide Klammern!', a + b + c + d, { term: t, hint: `Erste Klammer: ${a} + ${b}. Zweite Klammer: ${c} + ${d}.`, why: 'Klasse! Zwei Klammern, zwei glatte Zahlen.', sol: [t, `= ${a + b} + ${c + d}`, `= ${a + b + c + d}`], diag: v => diagNum(v, a + b + c + d) })] };
});
SKILL.ag_kessel = 'Klammern geschickt setzen';
GEN.ag_kessel = L => retry(() => {
  let pairs, extras;
  if (L === 1) { pairs = [friends(10)]; extras = [nr(11, 89)]; }
  else if (L === 2) { pairs = [friends(100)]; extras = [nr(11, 99)]; }
  else { pairs = [friends(100), friends(10)]; extras = []; }
  const items = arrange(pairs, extras, { adj: true }); if (!items) return null;
  return { term: termText(items), stages: [{ type: 'kessel', q: 'Setze die Klammer geschickt. Tippe auf zwei Nachbarn. Die Zahlen bleiben an ihrem Platz!', items, adjOnly: true,
    hint: 'Suche zwei Nachbarn, die zusammen eine glatte Zahl ergeben.', why: 'Klasse! Mit der Klammer hast du die Zahlenfreunde verbunden (Assoziativgesetz).' }] };
});
SKILL.ag_gap = 'Lücken mit dem Klammerzauber füllen';
GEN.ag_gap = L => {
  const a = nr(12, 95), b = nr(12, 95), c = nr(12, 95), d = nr(12, 95);
  if (new Set([a, b, c, d]).size < 4) return GEN.ag_gap(L);
  let t, ans;
  if (L === 1) { t = `(${a} + ${b}) + ${c} = ${a} + (? + ${c})`; ans = b; }
  else if (L === 2) { t = `${a} + (${b} + ${c}) = (${a} + ?) + ${c}`; ans = b; }
  else { t = `(${a} + ${b}) + (${c} + ${d}) = ${a} + (${b} + ?) + ${d}`; ans = c; }
  return { term: t, stages: [num('Welche Zahl fehlt? Denk an den Klammerzauber.', ans, { term: t, hint: 'Beim Assoziativgesetz bleiben alle Zahlen an ihrem Platz. Nur die Klammer wandert.',
    why: 'Richtig! Die Reihenfolge bleibt, nur die Klammer ist umgezogen.', sol: [`Die Zahlen stehen auf beiden Seiten in derselben Reihenfolge. Es fehlt die ${ans}.`], diag: v => v > 150 ? 'Du musst nichts ausrechnen. Welche Zahl steht links an dieser Stelle?' : null })] };
};
SKILL.ag_law = 'Kommutativ- und Assoziativgesetz unterscheiden';
GEN.ag_law = L => {
  const v = ri(0, L === 1 ? 2 : 3), a = nr(12, 60), b = nr(12, 60), c = nr(12, 60);
  let t, ok, why;
  if (v === 0) { t = `${a} + ${b} = ${b} + ${a}`; ok = KG; why = 'Die Zahlen haben die Plätze getauscht. Das ist das Kommutativgesetz (Vertauschungsgesetz).'; }
  else if (v === 1) { t = `(${a} + ${b}) + ${c} = ${a} + (${b} + ${c})`; ok = AG; why = 'Die Reihenfolge bleibt gleich, nur die Klammer ist umgezogen. Das ist das Assoziativgesetz (Verbindungsgesetz).'; }
  else if (v === 2) { const m = ri(30, 90), n = ri(10, m - 12), k = ri(2, n - 2); t = `(${m} ${MI} ${n}) ${MI} ${k} = ${m} ${MI} (${n} ${MI} ${k})`; ok = NOLAW; why = `Links: ${m - n} ${MI} ${k} = ${m - n - k}. Rechts: ${m} ${MI} ${n - k} = ${m - n + k}. Beim Minus darf man Klammern nicht einfach verschieben!`; }
  else { t = `(${a} + ${b}) + ${c} = (${b} + ${a}) + ${c}`; ok = KG; why = `In der Klammer haben ${a} und ${b} die Plätze getauscht. Die Klammer selbst ist nicht umgezogen. Also Kommutativgesetz.`; }
  return { term: t, stages: [mc('Welches Rechengesetz steckt in dieser Gleichung?', ok, lawOpts(ok), { term: t, why, fbAll: why, hint: 'Haben Zahlen die Plätze getauscht? Oder ist nur die Klammer umgezogen? Bei Minus: Rechne beide Seiten aus!', sol: [why] })] };
};

// Kapitel 3: Zahlenfreunde
SKILL.fr_partner = 'Zahlenfreunde zu 10, 100 und 1000 finden';
GEN.fr_partner = L => {
  let a, T;
  if (L === 1) { if (Math.random() < .4) { a = nr(11, 89); T = Math.ceil(a / 10) * 10; } else { a = nr(11, 89); T = 100; } }
  else if (L === 2) { if (Math.random() < .5) { a = nr(11, 89); T = 100; } else { a = 10 * nr(11, 89); T = 1000; } }
  else { a = nr(101, 989); T = 1000; }
  const ans = T - a, t = `${a} + ? = ${T}`;
  const hint = T === 100 ? 'Die Einer ergeben zusammen 10, die Zehner zusammen 9.' : T === 1000 ? (a % 100 === 0 ? 'Die Hunderter ergeben zusammen 10.' : a % 10 === 0 ? 'Die Zehner ergeben zusammen 10, die Hunderter zusammen 9.' : 'Die Einer ergeben zusammen 10, die Zehner 9 und die Hunderter 9.') : `Wie viele fehlen von ${a} bis ${T}?`;
  return { term: t, stages: [num(`Finde den Zahlenfreund von ${a} für ${T}.`, ans, { term: t, hint, why: `Genau: ${a} + ${ans} = ${T}.`, sol: [`${a} + ${ans} = ${T}`, hint],
    diag: v => (a + v === T + 10 || a + v === T + 100) ? `Zu viel! ${a} + ${v} = ${a + v}. ${hint}` : (a + v < T && T - a - v <= 100) ? `Zu wenig: ${a} + ${v} = ${a + v}. Es fehlen noch ${T - a - v}.` : `Prüfe: ${a} + ${v} = ${a + v}, nicht ${T}.` })] };
};
SKILL.fr_pick = 'Zahlenfreunde schnell erkennen';
GEN.fr_pick = L => {
  const T = L === 3 ? 1000 : 100, a = T === 100 ? nr(11, 89) : nr(101, 989), c = T - a;
  const cand = [c + 10, c - 10, c + 1, c - 1, Number(String(c).split('').reverse().join('')), T === 100 ? (10 - a % 10) % 10 + 10 * (10 - Math.floor(a / 10)) : c + 100]
    .filter((x, i, arr) => x > 0 && x !== c && arr.indexOf(x) === i);
  const wr = shuffle(cand).slice(0, 3).map(x => ({ t: String(x), fb: `${a} + ${x} = ${a + x}, nicht ${T}.` }));
  return { term: `${a} + ? = ${T}`, stages: [mc(`Welche Zahl ist der Zahlenfreund von ${a} für ${T}?`, String(c), wr, { term: `${a} + ? = ${T}`, hint: T === 100 ? 'Einer zusammen 10, Zehner zusammen 9.' : 'Einer zusammen 10, Zehner zusammen 9, Hunderter zusammen 9.', why: `Richtig: ${a} + ${c} = ${T}.`, sol: [`${a} + ${c} = ${T}`] })] };
};
SKILL.fr_find = 'Zahlenfreunde in einer Summe entdecken';
GEN.fr_find = L => retry(() => {
  const pairs = [friends(L === 1 ? 10 : 100)], extras = L === 3 ? [nr(11, 99), nr(101, 499)] : [nr(11, 99)];
  const items = arrange(pairs, extras); if (!items) return null;
  const [x, y] = pairs[0], opts = [];
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) opts.push([items[i], items[j]]);
  const wr = shuffle(opts.filter(p => !(p.includes(x) && p.includes(y)))).slice(0, 3).map(p => ({ t: `${p[0]} und ${p[1]}`, fb: `${p[0]} + ${p[1]} = ${p[0] + p[1]}. Das ist keine glatte Zahl.` }));
  const t = termText(items);
  const [u, w] = items.indexOf(x) < items.indexOf(y) ? [x, y] : [y, x];
  return { term: t, stages: [mc('Welche zwei Zahlen sind Zahlenfreunde?', `${u} und ${w}`, wr,
    { term: t, hint: 'Schau zuerst auf die Einer: Welche zwei Einer ergeben zusammen 10?', why: `${x} + ${y} = ${x + y}. Eine glatte Zahl!`, sol: [`${x} + ${y} = ${x + y}`] })] };
});

// Kapitel 4: Zauberkessel (beide Gesetze zusammen)
SKILL.ks_3 = 'Geschickt umstellen mit drei Zahlen';
GEN.ks_3 = L => retry(() => {
  const pairs = [friends(L === 1 ? 10 : L === 2 ? 100 : 1000)], extras = [L === 3 ? nr(101, 899) : nr(11, 99)];
  const items = arrange(pairs, extras); if (!items) return null;
  return { term: termText(items), stages: [{ type: 'kessel', q: 'Rechne geschickt! Tippe auf zwei Zahlen, die gut zusammenpassen.', items,
    hint: 'Suche Zahlenfreunde: Welche zwei Zahlen ergeben zusammen eine glatte Zahl?', why: 'Perfekt! Erst tauschen, dann Klammer setzen. So rechnen Zauberer.' }] };
});
SKILL.ks_4 = 'Geschickt umstellen mit vielen Zahlen';
GEN.ks_4 = L => retry(() => {
  const pairs = L === 1 ? [friends(10), friends(10)] : L === 2 ? [friends(100), friends(10)] : [friends(100), friends(100)];
  const extras = L === 3 ? [nr(11, 99)] : [];
  const items = arrange(pairs, extras); if (!items) return null;
  return { term: termText(items), stages: [{ type: 'kessel', q: 'Rechne geschickt! Bilde Paare von Zahlenfreunden.', items,
    hint: 'Hier verstecken sich zwei Paare von Zahlenfreunden. Schau auf die Einer.', why: 'Stark! Zwei Paare, zwei glatte Zahlen.' }] };
});
SKILL.ks_pick = 'Den geschicktesten Rechenweg wählen';
GEN.ks_pick = L => retry(() => {
  const pairs = [friends(L === 1 ? 10 : 100)], extras = [nr(11, 99)];
  const items = arrange(pairs, extras); if (!items) return null;
  const [x, y] = pairs[0], e = extras[0], t = termText(items);
  return { term: t, stages: [mc('Welche Klammer macht das Rechnen am leichtesten?', `${e} + (${x} + ${y})`.replace(`(${x} + ${y})`, items.indexOf(x) < items.indexOf(y) ? `(${x} + ${y})` : `(${y} + ${x})`), [
    { t: `(${x} + ${e}) + ${y}`, fb: `${x} + ${e} = ${x + e}. Das ist nicht glatt, also nicht geschickt.` },
    { t: `(${e} + ${y}) + ${x}`, fb: `${e} + ${y} = ${e + y}. Das ist nicht glatt, also nicht geschickt.` }],
    { term: t, hint: 'Welche zwei Zahlen ergeben zusammen eine glatte Zahl?', why: `${x} + ${y} = ${x + y}. Danach ist ${e} + ${x + y} ganz leicht.`, sol: smartSolution(items).map(l => l[0]) })] };
});
SKILL.ks_direct = 'Im Kopf geschickt rechnen';
GEN.ks_direct = L => retry(() => {
  const pairs = L === 1 ? [friends(10)] : L === 2 ? [friends(100)] : [friends(100), friends(10)];
  const items = arrange(pairs, L === 3 ? [] : [nr(11, 99)]); if (!items) return null;
  const s = total(items), t = termText(items);
  return { term: t, stages: [num('Rechne geschickt im Kopf.', s, { term: t, hint: `Suche die Zahlenfreunde: ${pairs.map(p => `${p[0]} + ${p[1]} = ${p[0] + p[1]}`).join(', ')}.`, why: 'Super! Mit Tauschen und Klammern geht es ganz schnell.', sol: smartSolution(items).map(l => l[0]), diag: v => diagNum(v, s) })] };
});

// Kapitel 5: Minuszeichen wandern mit
SKILL.mi_move = 'Das Rechenzeichen wandert mit der Zahl';
GEN.mi_move = L => {
  const a = ri(4, 9) * 10, b = nr(11, 39), c = nr(11, 49), d = nr(11, 29);
  if (L === 1) {
    const t = `${a} ${MI} ${b} + ${c}`;
    return { term: t, stages: [mc(`Welche Umstellung von ${t} ist richtig?`, `${a} + ${c} ${MI} ${b}`, [
      { t: `${a} ${MI} ${c} + ${b}`, fb: `Das Minus gehört zur ${b}. Hier ist die ${b} gewandert, aber ihr Minus ist geblieben. Ergebnis wäre ${a - c + b} statt ${a - b + c}.` },
      { t: `${b} ${MI} ${a} + ${c}`, fb: `Jetzt hat die ${a} das Minus bekommen. Das Minus gehört aber zur ${b}!` }],
      { term: t, hint: `Das Minus gehört zur ${b}. Es wandert mit ihr wie ein Rucksack.`, why: `Richtig! Die ${b} hat ihr Minus mitgenommen. Ergebnis: ${a - b + c}.`, sol: [`${t} = ${a} + ${c} ${MI} ${b} = ${a - b + c}`] })] };
  }
  if (L === 2) {
    const t = `${a} ${MI} ${b} + ${c} ${MI} ${d}`;
    return { term: t, stages: [mc(`Welche Umstellung von ${t} ist richtig?`, `${a} + ${c} ${MI} ${b} ${MI} ${d}`, [
      { t: `${a} + ${b} ${MI} ${c} ${MI} ${d}`, fb: `Hier haben ${b} und ${c} die Plätze getauscht, aber ihre Zeichen nicht mitgenommen.` },
      { t: `${a} ${MI} ${c} + ${b} ${MI} ${d}`, fb: `Die ${c} hat ihr Plus verloren und die ${b} ihr Minus. Die Zeichen müssen mitwandern!` }],
      { term: t, hint: 'Jedes Zeichen gehört zur Zahl direkt dahinter. Plusglieder: Zahlen mit Plus. Minusglieder: Zahlen mit Minus.', why: `Richtig! Erst die Plusglieder, dann die Minusglieder. Ergebnis: ${a - b + c - d}.`, sol: [`${t} = ${a} + ${c} ${MI} ${b} ${MI} ${d} = ${a - b + c - d}`] })] };
  }
  const t = `${a} + ${c} ${MI} ${b} + ${d}`;
  return { term: t, stages: [mc(`Welche Umstellung von ${t} ist richtig?`, `${a} + ${c} + ${d} ${MI} ${b}`, [
    { t: `${a} + ${c} + ${b} ${MI} ${d}`, fb: `Die ${b} und die ${d} haben getauscht, aber ihre Zeichen sind stehen geblieben.` },
    { t: `${d} ${MI} ${a} + ${c} + ${b}`, fb: `Jetzt hat die ${a} ein Minus. Das Minus gehört aber zur ${b}.` },
    { t: `${a} ${MI} ${c} + ${d} + ${b}`, fb: `Die ${c} hat plötzlich ein Minus. Das stimmt nicht.` }],
    { term: t, hint: `Nur die ${b} hat ein Minus. Wo die ${b} hinwandert, kommt das Minus mit.`, why: `Richtig! Ergebnis: ${a + c - b + d}.`, sol: [`${t} = ${a} + ${c} + ${d} ${MI} ${b} = ${a + c + d - b}`] })] };
};
SKILL.mi_sort = 'Plus- und Minusglieder sortieren und zusammenfassen';
GEN.mi_sort = L => retry(() => {
  let pos, neg;
  if (L === 1) { const [p, q] = friends(10); pos = [p + 50, q]; neg = [-nr(11, 39)]; }
  else if (L === 2) { const [p, q] = friends(10), [r, s] = friends(10); pos = [p + 40, q]; neg = [-r, -s]; }
  else { const [p, q] = friends(100), [r, s] = friends(10); pos = [p, q]; neg = [-r, -s]; }
  if (pos.concat(neg).some(x => Math.abs(x) % 10 === 0)) return null;
  // Startreihenfolge: gemischt, mit einem Plusglied vorne
  let items; for (let t = 0; t < 50; t++) { items = [pos[0], ...shuffle([...pos.slice(1), ...neg])]; if (items.some((x, i) => i > 0 && x > 0 && items[i - 1] < 0)) break; }
  if (!items.some((x, i) => i > 0 && x > 0 && items[i - 1] < 0)) return null;
  const sorted = [...pos, ...neg];
  if (total(sorted) <= 0) return null;
  // nach dem Sortieren dürfen nur Plus- mit Plusgliedern und Minus- mit Minusgliedern geschickt sein
  if (pos.some(p => neg.some(n => ZLpg(p, n) >= 1))) return null;
  if (neg.length === 2 && ZLpg(neg[0], neg[1]) < 1) return null;
  if (ZLpg(pos[0], pos[1]) < 1) return null;
  return { term: termText(items), stages: [
    { type: 'swap', q: 'Sortiere: Erst alle Plusglieder, dann alle Minusglieder. Die Zeichen wandern mit!', items, goal: 'sort', hint: 'Tippe auf ein Minusglied (mit seinem Minus) und dann auf ein Plusglied weiter hinten.', why: 'Prima sortiert! Jede Zahl hat ihr Zeichen mitgenommen.' },
    prev => ({ type: 'kessel', q: 'Fasse jetzt zusammen: Plusglieder mit Plusgliedern, Minusglieder mit Minusgliedern.', items: prev, adjOnly: true, hint: 'Verbinde zwei Plusglieder oder zwei Minusglieder mit einer Klammer.', why: 'Super! So werden Minus-Aufgaben ganz einfach.' })] };
});
SKILL.mi_kessel = 'Mit Minusgliedern geschickt rechnen';
GEN.mi_kessel = L => retry(() => {
  let pairs, extras = [];
  if (L === 1) { const [p, q] = friends(10); pairs = [[p + 40, q]]; extras = [-nr(11, 39)]; }
  else if (L === 2) { const [p, q] = friends(10), [r, s] = friends(10); pairs = [[p + 50, q], [-r, -s]]; }
  else { const [p, q] = friends(100), [r, s] = friends(10); pairs = [[p, q], [-r, -s]]; extras = [-nr(11, 29)]; }
  const items = arrange(pairs, extras, { op: '+' }); if (!items || items[0] < 0 || total(items) <= 0) return null;
  return { term: termText(items), stages: [{ type: 'kessel', q: 'Rechne geschickt! Jede Zahl nimmt ihr Zeichen mit.', items,
    hint: 'Suche zwei Plusglieder, die zusammen glatt sind. Oder zwei Minusglieder: − 13 − 17 = − (13 + 17) = − 30.', why: 'Toll! Plus- und Minusglieder getrennt zusammenfassen ist ein starker Zauber.' }] };
});
SKILL.mi_minus = 'Minusglieder zusammenfassen';
GEN.mi_minus = L => {
  const [b, c] = friends(L === 1 ? 10 : 100), a = (L === 1 ? 100 : 1000) + 100 * ri(0, 3);
  if (L === 1) { const t = `${a} ${MI} ${b} ${MI} ${c} = ${a} ${MI} (${b} + ?)`;
    return { term: t, stages: [num('Welche Zahl fehlt?', c, { term: t, hint: 'Zwei Minusglieder kann man in eine Klammer mit Plus packen: − 3 − 4 = − (3 + 4).', why: `Genau! Erst ${b} weg, dann ${c} weg ist dasselbe wie ${b + c} weg.`, sol: [`${a} ${MI} ${b} ${MI} ${c} = ${a} ${MI} (${b} + ${c}) = ${a} ${MI} ${b + c} = ${a - b - c}`] })] }; }
  if (L === 2) { const t = `${a} ${MI} ${b} ${MI} ${c}`, s = a - b - c;
    return { term: t, stages: [num('Rechne geschickt: Fasse die Minusglieder zuerst zusammen.', s, { term: t, hint: `${b} + ${c} = ${b + c}. Ziehe dann ${b + c} auf einmal ab.`, why: 'Stark! Erst die Minusglieder zusammenfassen, dann einmal abziehen.', sol: [t, `= ${a} ${MI} (${b} + ${c})`, `= ${a} ${MI} ${b + c}`, `= ${s}`], diag: v => v === a - b + c ? `Achtung: Auch die ${c} wird abgezogen. Beide Zahlen haben ein Minus!` : diagNum(v, s) })] }; }
  const right = Math.random() < .5, t = right ? `${a} ${MI} ${b} ${MI} ${c} = ${a} ${MI} (${b} + ${c})` : `${a} ${MI} ${b} ${MI} ${c} = ${a} ${MI} (${b} ${MI} ${c})`;
  const why = right ? `Stimmt: Beide Seiten ergeben ${a - b - c}. Zwei Minusglieder fasst man mit Plus in der Klammer zusammen.` : `Stimmt nicht: Links kommt ${a - b - c} heraus, rechts ${a - (b - c)}. In die Klammer gehört ein Plus: ${a} ${MI} (${b} + ${c}).`;
  return { term: t, stages: [mc('Stimmt diese Gleichung?', right ? YES : NO, [right ? NO : YES], { term: t, why, fbAll: why, hint: 'Rechne beide Seiten aus. Was steht in der Klammer?', sol: [why] })] };
};

// Kapitel 6: Zahlen mit Vorzeichen (ganze Zahlen)
SKILL.vz_diff = 'Differenzen als Summen schreiben';
GEN.vz_diff = L => {
  const m = ri(8, 40), n = ri(3, 30), k = ri(5, 30);
  if (L === 1) return { term: `${m} ${MI} ${n}`, stages: [mc(`Wie schreibst du ${m} ${MI} ${n} als Summe?`, `${m} + (${MI}${n})`, [
    { t: `${m} + (+${n})`, fb: `${m} + (+${n}) = ${m + n}. Das Minus ist verloren gegangen!` },
    { t: `(${MI}${m}) + ${n}`, fb: `Hier hat die ${m} das Minus bekommen. Das Minus gehört aber zur ${n}.` },
    { t: `${n} + (${MI}${m})`, fb: `Hier hat die falsche Zahl das Minus.` }],
    { term: `${m} ${MI} ${n}`, hint: 'Subtrahieren heißt: die Gegenzahl addieren. Aus − 7 wird + (−7).', why: `Richtig: ${m} ${MI} ${n} = ${m} + (${MI}${n}). Jetzt ist es eine Summe und du darfst tauschen!`, sol: [`${m} ${MI} ${n} = ${m} + (${MI}${n}) = ${fmt(m - n)}`] })] };
  if (L === 2) return { term: `${MI}${m} ${MI} ${n}`, stages: [mc(`Wie schreibst du ${MI}${m} ${MI} ${n} als Summe?`, `(${MI}${m}) + (${MI}${n})`, [
    { t: `(${MI}${m}) + (+${n})`, fb: `Das zweite Minus ist verloren gegangen. Die ${n} wird abgezogen, also (${MI}${n}).` },
    { t: `(+${m}) + (${MI}${n})`, fb: `Die ${m} hatte ein Minus davor. Das muss bleiben: (${MI}${m}).` }],
    { term: `${MI}${m} ${MI} ${n}`, hint: 'Beide Zahlen haben ein Minus. Beide werden zu negativen Summanden.', why: `Richtig: Ergebnis ${fmt(-m - n)}.`, sol: [`${MI}${m} ${MI} ${n} = (${MI}${m}) + (${MI}${n}) = ${fmt(-m - n)}`] })] };
  const t = `${m} ${MI} ${n} + ${k}`;
  return { term: t, stages: [mc(`Wie schreibst du ${t} als Summe?`, `(+${m}) + (${MI}${n}) + (+${k})`, [
    { t: `(+${m}) + (+${n}) + (${MI}${k})`, fb: `Das Minus gehört zur ${n}, nicht zur ${k}.` },
    { t: `(${MI}${m}) + (+${n}) + (+${k})`, fb: `Das Minus gehört zur ${n}, nicht zur ${m}.` },
    { t: `(+${m}) + (+${n}) + (+${k})`, fb: 'Das Minus ist verloren gegangen.' }],
    { term: t, hint: 'Jede Zahl bekommt ihr Vorzeichen: Plus wird (+…), Minus wird (−…).', why: `Richtig! Ergebnis: ${fmt(m - n + k)}.`, sol: [`${t} = (+${m}) + (${MI}${n}) + (+${k}) = ${fmt(m - n + k)}`] })] };
};
SKILL.vz_kessel = 'Mit Vorzeichen geschickt rechnen';
GEN.vz_kessel = L => retry(() => {
  let pairs, extras;
  if (L === 1) { pairs = [friends(10)]; extras = [-nr(11, 39)]; }
  else if (L === 2) { const [p, q] = friends(L === 2 ? 10 : 100); pairs = [[-p, -q]]; extras = [nr(11, 99)]; }
  else { const [p, q] = friends(100), [r, s] = friends(10); pairs = [[p, q], [-r, -s]]; extras = []; }
  const items = arrange(pairs, extras, { op: '+' }); if (!items) return null;
  return { term: termText(items, 'vz'), stages: [{ type: 'kessel', q: 'Rechne geschickt! Achte auf die Vorzeichen.', items, mode: 'vz',
    hint: 'Suche zwei Zahlen, die zusammen eine glatte Zahl ergeben. Zwei negative Zahlen zusammen werden noch negativer: (−13) + (−17) = (−30).', why: 'Klasse! Die Rechengesetze gelten auch für Zahlen mit Vorzeichen.' }] };
});
SKILL.vz_gap = 'Tauschen mit Vorzeichen';
GEN.vz_gap = L => {
  const a = -ri(5, 40), b = ri(5, 60), c = -ri(5, 40);
  let t, ans;
  if (L === 1) { t = `${vz(a)} + ${vz(b)} = ${vz(b)} + ?`; ans = a; }
  else if (L === 2) { t = `${vz(b)} + ${vz(a)} = ? + ${vz(b)}`; ans = a; }
  else { t = `[${vz(a)} + ${vz(b)}] + ${vz(c)} = ${vz(a)} + [? + ${vz(c)}]`; ans = b; }
  return { term: t, stages: [num('Welche Zahl fehlt? Gib sie mit Vorzeichen ein.', ans, { term: t, neg: true, hint: 'Die Zahl wandert mit ihrem Vorzeichen. Für Minus tippe auf ±.', why: 'Richtig! Das Vorzeichen bleibt immer bei seiner Zahl.', sol: [`Es fehlt die ${fmt(ans)}.`], diag: v => v === -ans ? 'Fast! Die Zahl stimmt, aber das Vorzeichen nicht. Es wandert mit!' : null })] };
};
SKILL.vz_mix = 'Erst als Summe schreiben, dann geschickt rechnen';
GEN.vz_mix = L => retry(() => {
  const [p, q] = friends(L === 3 ? 100 : 10), n = nr(11, 39);
  const items = arrange([[p, q]], [-n]); if (!items || items[0] < 0) return null;
  const t = termText(items), sumT = termText(items, 'vz');
  const wrong1 = sumT.replace(`(${MI}${n})`, `(+${n})`);
  return { term: t, stages: [
    mc(`Schreibe ${t} zuerst als Summe.`, sumT, [{ t: wrong1, fb: `Hier ist das Minus der ${n} verloren gegangen.` }], { term: t, hint: 'Aus „− 7“ wird „+ (−7)“.', why: 'Genau! Jetzt darfst du tauschen und Klammern setzen.', sol: [`${t} = ${sumT}`] }),
    { type: 'kessel', q: 'Jetzt rechne geschickt.', items, mode: 'vz', hint: 'Suche die Zahlenfreunde.', why: 'Super! Du hast die Differenz in eine Summe verwandelt und geschickt gerechnet.' }] };
});

// Kapitel 7: Malzauber (Multiplikation)
const MULF = [[2, 5], [4, 25], [5, 20], [2, 50], [8, 125], [4, 5], [5, 6], [25, 8], [2, 15], [5, 12]];
SKILL.ml_check = 'Mal-Gesetze erkennen';
GEN.ml_check = L => {
  const v = ri(0, L === 1 ? 1 : 3);
  let t, ok, why;
  if (v === 0) { const a = ri(3, 12), b = ri(3, 12); t = `${a} · ${b} = ${b} · ${a}`; ok = true; why = `Beide Seiten ergeben ${a * b}. Beim Malnehmen darf man die Faktoren vertauschen (Kommutativgesetz).`; }
  else if (v === 1) { const b = pick([4, 5, 8, 10]), q = ri(2, 6), a = b * q; t = `${a} : ${b} = ${b} : ${a}`; ok = false; why = `${a} : ${b} = ${q}, aber ${b} : ${a} ergibt keine ${q}. Beim Teilen darf man nicht tauschen!`; }
  else if (v === 2) { const a = ri(2, 9), b = ri(2, 6), c = ri(2, 5); t = `(${a} · ${b}) · ${c} = ${a} · (${b} · ${c})`; ok = true; why = `Beide Seiten ergeben ${a * b * c}. Beim Malnehmen darf man Klammern umsetzen (Assoziativgesetz).`; }
  else { const c = 2, b = pick([4, 6, 8]), a = b * c * ri(2, 5); t = `(${a} : ${b}) : ${c} = ${a} : (${b} : ${c})`; ok = false; why = `Links: ${a / b} : ${c} = ${a / b / c}. Rechts: ${a} : ${b / c} = ${a / (b / c)}. Beim Teilen darf man Klammern nicht verschieben!`; }
  return { term: t, stages: [mc('Stimmt diese Gleichung?', ok ? YES : NO, [ok ? NO : YES], { term: t, why, fbAll: why, hint: 'Rechne beide Seiten aus.', sol: [why] })] };
};
SKILL.ml_pick = 'Mal-Freunde erkennen';
GEN.ml_pick = L => {
  const good = pick(L === 1 ? MULF.slice(0, 4) : MULF.slice(0, 5));
  const bad = shuffle([[3, 25], [4, 15].map(x => x), [3, 5], [7, 25], [6, 15], [4, 35], [3, 50], [9, 25], [6, 125], [7, 5]].filter(p => (p[0] * p[1]) % 10 !== 0)).slice(0, 3);
  return { term: '', stages: [mc('Welches Paar ergibt beim Malnehmen eine glatte Zahl?', `${good[0]} · ${good[1]}`, bad.map(p => ({ t: `${p[0]} · ${p[1]}`, fb: `${p[0]} · ${p[1]} = ${p[0] * p[1]}. Das ist keine glatte Zahl.` })),
    { hint: 'Mal-Freunde: 2 · 5 = 10, 4 · 25 = 100, 5 · 20 = 100, 8 · 125 = 1000.', why: `Richtig: ${good[0]} · ${good[1]} = ${good[0] * good[1]}.`, sol: [`${good[0]} · ${good[1]} = ${good[0] * good[1]}`] })] };
};
SKILL.ml_kessel = 'Geschickt malnehmen';
GEN.ml_kessel = L => retry(() => {
  let pairs, extras;
  const odd = () => { let b; do { b = ri(3, 39); } while (b % 2 === 0 || b % 5 === 0); return b; };
  if (L === 1) { pairs = [pick([[2, 5], [4, 25], [5, 20]])]; extras = [odd()]; }
  else if (L === 2) { pairs = [pick([[4, 25], [8, 125], [2, 50]])]; extras = [odd()]; }
  else { pairs = [[4, 25], [2, 5]]; extras = [odd()]; }
  const items = arrange(pairs, extras, { op: '·' }); if (!items) return null;
  return { term: termText(items, 'kurz', '·'), stages: [{ type: 'kessel', q: 'Rechne geschickt! Tippe auf zwei Mal-Freunde.', items, op: '·',
    hint: 'Mal-Freunde ergeben eine glatte Zahl: 2 · 5 = 10, 4 · 25 = 100, 8 · 125 = 1000.', why: 'Wunderbar! Tauschen und Klammern setzen klappt auch beim Malnehmen.' }] };
});
SKILL.ml_gap = 'Lücken bei Mal-Aufgaben füllen';
GEN.ml_gap = L => {
  const a = ri(3, 12), b = ri(3, 12), c = ri(3, 12);
  if (new Set([a, b, c]).size < 3) return GEN.ml_gap(L);
  let t, ans;
  if (L === 1) { t = `${a} · ${b} = ${b} · ?`; ans = a; }
  else if (L === 2) { t = `(${a} · ${b}) · ${c} = ${a} · (? · ${c})`; ans = b; }
  else { t = `(${a} · ${b}) · ${c} = (${c} · ?) · ${b}`; ans = a; }
  return { term: t, stages: [num('Welche Zahl fehlt?', ans, { term: t, hint: 'Beim Tauschen und Klammern-Umsetzen bleiben alle Faktoren erhalten.', why: 'Richtig! Alle Faktoren sind noch da.', sol: [`Es fehlt die ${ans}.`], diag: v => v > 30 ? 'Du musst nichts ausrechnen. Welcher Faktor fehlt noch?' : null })] };
};
SKILL.ml_direct = 'Mal-Aufgaben im Kopf geschickt rechnen';
GEN.ml_direct = L => retry(() => {
  const odd = () => { let b; do { b = ri(3, 19); } while (b % 2 === 0 || b % 5 === 0); return b; };
  const pairs = [pick(L === 1 ? [[2, 5], [5, 20]] : [[4, 25], [2, 50], [8, 125]])];
  const items = arrange(pairs, [odd()], { op: '·' }); if (!items) return null;
  const s = total(items, '·'), t = termText(items, 'kurz', '·');
  return { term: t, stages: [num('Rechne geschickt im Kopf.', s, { term: t, hint: `Rechne zuerst ${pairs[0][0]} · ${pairs[0][1]} = ${pairs[0][0] * pairs[0][1]}.`, why: 'Blitzschnell gerechnet!', sol: smartSolution(items, 'kurz', '·').map(l => l[0]), diag: v => diagNum(v, s) })] };
});

// ---------- Kapitel ----------
// Szenen: story (Erzählung), card (Erklärkarte), compare (zwei Rechnungen vergleichen), example (Schritt für Schritt)
window.CHAPTERS = [
  { id: 'k1', n: 'Der Tauschzauber', law: 'Kommutativgesetz', place: 'Turmküche', e: '🧪', bg: ['#4b2f8f', '#7d4fc9'],
    boss: { n: 'Kobold Kuddelmuddel', e: '👺', hp: 8, say: 'Hihi! Ich hab alle Zahlen durcheinandergebracht!' },
    reward: 'hat_red', gens: [['kg_check', 2], ['kg_gap', 2], ['kg_swap', 3], ['kg_which', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'In der Turmküche stehen hunderte Zaubertränke. Doch heute Nacht war der Kobold Kuddelmuddel hier. Er hat alle Flaschen durcheinandergebracht!' },
      { k: 'story', who: 'mira', t: 'Keine Sorge, {N}. Für Plus-Aufgaben gibt es einen Zauber: den Tauschzauber. Bei Plus ist die Reihenfolge egal!' },
      { k: 'compare', title: 'Probier es aus', left: ['3 + 5', '= 8'], right: ['5 + 3', '= 8'], same: true, t: 'Beide Rechnungen ergeben 8. Die Zahlen haben nur die Plätze getauscht.' },
      { k: 'card', title: 'Das Kommutativgesetz', formula: 'a + b = b + a', html: '<p>In einer Summe darf man die <b>Summanden vertauschen</b>. Die Summe bleibt gleich.</p><p class="ex">27 + 48 = 48 + 27 = 75</p><p class="tip">🧠 <b>Merkhilfe:</b> KOMMutativ – die Zahlen KOMMen an einen neuen Platz.</p>' },
      { k: 'card', title: 'Fachwörter', html: '<p class="ex big">17 + 8 = 25</p><p><b>17</b> und <b>8</b> heißen <b>Summanden</b>.<br><b>25</b> ist die <b>Summe</b>.</p><p>Das Kommutativgesetz heißt auch <b>Vertauschungsgesetz</b>.</p>' },
      { k: 'compare', title: 'Achtung bei Minus!', left: ['9 − 4', '= 5'], right: ['4 − 9', '= −5'], same: false, t: 'Beim Minus darf man nicht einfach tauschen. Das Ergebnis ändert sich!' },
      { k: 'example', title: 'Wozu ist das gut?', t: 'Mit dem Tauschzauber kannst du dir das Rechnen leichter machen. Tippe auf „Nächster Schritt“.', steps: [['46 + 19 + 54', 'Schau genau: 46 und 54 passen gut zusammen.'], ['= 46 + 54 + 19', 'Tauschen: Die 54 wandert zur 46 (Kommutativgesetz).'], ['= 100 + 19', '46 + 54 = 100. Ganz leicht!'], ['= 119', 'Fertig!']] },
      { k: 'story', who: 'pi', t: 'Zwei Zahlen, die zusammen eine glatte Zahl ergeben, nenne ich Zahlenfreunde. Zum Beispiel 46 und 54. Hilf mir, die Tränke zu sortieren!' }
    ],
    book: { spruch: 'Vertauschio!', title: 'Kommutativgesetz (Vertauschungsgesetz)', rule: 'In einer Summe darf man die Summanden vertauschen. Der Wert der Summe ändert sich nicht.', formula: 'a + b = b + a', ex: ['27 + 48 = 48 + 27 = 75', '46 + 19 + 54 = 46 + 54 + 19 = 100 + 19 = 119'], warn: 'Bei Minus gilt das nicht: 9 − 4 ≠ 4 − 9' } },

  { id: 'k2', n: 'Der Klammerzauber', law: 'Assoziativgesetz', place: 'Bibliothek', e: '📚', bg: ['#2f4c8f', '#4f7fd0'],
    boss: { n: 'Spiegelgeist Spiegelbert', e: '👻', hp: 8, say: 'Huuuh! Meine Klammern sind alle verhext!' },
    reward: 'robe_green', gens: [['ag_calc', 2], ['ag_kessel', 3], ['ag_gap', 2], ['ag_law', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'Willkommen in der Bibliothek, {N}. Siehst du die Zauberbänder? Sie binden immer zwei Bücher zusammen.' },
      { k: 'story', who: 'mira', t: 'In der Mathematik heißen diese Bänder Klammern. Was in einer Klammer steht, rechnest du zuerst.' },
      { k: 'compare', title: 'Klammer links oder rechts?', left: ['(8 + 2) + 5', '= 10 + 5', '= 15'], right: ['8 + (2 + 5)', '= 8 + 7', '= 15'], same: true, t: 'Egal, wo die Klammer steht: Bei Plus kommt dasselbe heraus.' },
      { k: 'card', title: 'Das Assoziativgesetz', formula: '(a + b) + c = a + (b + c)', html: '<p>In einer Summe darf man <b>Klammern beliebig setzen, umsetzen oder weglassen</b>. Die Summe bleibt gleich.</p><p class="tip">🧠 <b>Merkhilfe:</b> Assoziieren heißt verbinden. Die Klammer verbindet zwei Zahlen zu einem Team.</p><p class="warnbox">Wichtig: Beim Assoziativgesetz bleiben die Zahlen an ihrem Platz. Nur die Klammer wandert!</p>' },
      { k: 'compare', title: 'Achtung bei Minus!', left: ['(20 − 8) − 2', '= 12 − 2', '= 10'], right: ['20 − (8 − 2)', '= 20 − 6', '= 14'], same: false, t: 'Beim Minus darf man Klammern nicht einfach verschieben!' },
      { k: 'example', title: 'Klammer geschickt setzen', t: 'Setze die Klammer um die Zahlenfreunde.', steps: [['37 + 28 + 72', '28 und 72 sind Zahlenfreunde. Sie stehen schon nebeneinander.'], ['= 37 + (28 + 72)', 'Klammer um die Freunde (Assoziativgesetz).'], ['= 37 + 100', 'Die Klammer zuerst: 28 + 72 = 100.'], ['= 137', 'Fertig!']] },
      { k: 'story', who: 'pi', t: 'In den Übungen tippst du auf zwei Nachbarn. Dann legt sich ein Zauberband um sie. Probier es aus!' }
    ],
    book: { spruch: 'Klammerum!', title: 'Assoziativgesetz (Verbindungsgesetz)', rule: 'In einer Summe darf man Klammern beliebig setzen, umsetzen oder weglassen. Der Wert der Summe ändert sich nicht. Was in Klammern steht, wird zuerst gerechnet.', formula: '(a + b) + c = a + (b + c)', ex: ['(8 + 2) + 5 = 8 + (2 + 5) = 15', '37 + 28 + 72 = 37 + (28 + 72) = 37 + 100 = 137'], warn: 'Bei Minus gilt das nicht: (20 − 8) − 2 ≠ 20 − (8 − 2)' } },

  { id: 'k3', n: 'Die Zahlenfreunde', law: 'Glatte Zahlen finden', place: 'Zauberwald', e: '🌲', bg: ['#1f5b45', '#2f8f63'],
    boss: { n: 'Wirbelwind Wusel', e: '🌪️', hp: 8, say: 'Wuuusch! Ich puste alle Zahlenfreunde auseinander!' },
    reward: 'pet_frog', gens: [['fr_partner', 3], ['fr_pick', 2], ['fr_find', 3]],
    scenes: [
      { k: 'story', who: 'pi', t: 'Psst, {N}! Im Zauberwald leben Glühwürmchen. Jedes trägt eine Zahl.' },
      { k: 'story', who: 'pi', t: 'Zwei Glühwürmchen leuchten hell, wenn sie zusammen eine glatte Zahl ergeben: 10, 100 oder 1000. Das sind Zahlenfreunde!' },
      { k: 'card', title: 'Zahlenfreunde', html: '<p class="ex">6 + 4 = 10</p><p class="ex">37 + 63 = 100</p><p class="ex">250 + 750 = 1000</p><p>Wer Zahlenfreunde schnell findet, rechnet blitzschnell.</p>' },
      { k: 'card', title: 'Der Trick für 100', html: '<p>Die <b>Einer</b> ergeben zusammen <b>10</b>.<br>Die <b>Zehner</b> ergeben zusammen <b>9</b>.</p><p class="ex">37 + 63 = 100</p><p>Einer: 7 + 3 = 10<br>Zehner: 3 + 6 = 9</p><p class="tip">Warum nur 9? Weil die Einer schon einen Zehner mitbringen!</p>' },
      { k: 'card', title: 'Der Trick für 1000', html: '<p>Einer zusammen <b>10</b>, Zehner zusammen <b>9</b>, Hunderter zusammen <b>9</b>.</p><p class="ex">365 + 635 = 1000</p><p>Bei glatten Zehnern: 370 + 630 = 1000.<br>Zehner 7 + 3 = 10, Hunderter 3 + 6 = 9.</p>' },
      { k: 'example', title: 'Den Freund finden', t: 'Wer ist der Zahlenfreund von 64 für 100?', steps: [['64 + ? = 100', 'Wir suchen die fehlende Zahl.'], ['Einer: 4 + 6 = 10', 'Der Freund hat 6 Einer.'], ['Zehner: 6 + 3 = 9', 'Der Freund hat 3 Zehner.'], ['64 + 36 = 100', 'Der Zahlenfreund ist 36!']] }
    ],
    book: { spruch: 'Glitzerglatt!', title: 'Zahlenfreunde', rule: 'Zahlenfreunde ergeben zusammen eine glatte Zahl. Für 100: Einer zusammen 10, Zehner zusammen 9. Für 1000: Einer 10, Zehner 9, Hunderter 9.', formula: '37 + 63 = 100', ex: ['64 + 36 = 100', '365 + 635 = 1000', '370 + 630 = 1000'], warn: 'Prüfe immer: Ergibt es wirklich genau 100 und nicht 110?' } },

  { id: 'k4', n: 'Der Zauberkessel', law: 'Geschickt umstellen', place: 'Kesselkeller', e: '⚗️', bg: ['#5a2f2f', '#9a4f3f'],
    boss: { n: 'Kesselgolem Blubb', e: '🗿', hp: 9, say: 'BLUBB! Niemand rührt meinen Kessel um!' },
    reward: 'wand_star', gens: [['ks_3', 3], ['ks_4', 3], ['ks_pick', 2], ['ks_direct', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'Im Keller brodelt der große Zauberkessel. Hier kombinierst du den Tauschzauber und den Klammerzauber.' },
      { k: 'card', title: 'Geschickt rechnen in 4 Schritten', html: '<ol class="steps"><li>Suche <b>Zahlenfreunde</b>.</li><li><b>Tausche</b> sie nebeneinander (Kommutativgesetz).</li><li>Setze eine <b>Klammer</b> um sie (Assoziativgesetz).</li><li>Rechne die <b>Klammer zuerst</b>.</li></ol>' },
      { k: 'example', title: 'Der Kesselzauber', t: 'So rechnest du 38 + 175 + 62 + 25 ganz geschickt.', steps: [['38 + 175 + 62 + 25', 'Zahlenfreunde: 38 und 62, 175 und 25.'], ['= (38 + 62) + (175 + 25)', 'Tauschen und Klammern setzen.'], ['= 100 + 200', 'Beide Klammern zuerst.'], ['= 300', 'Fertig! Ohne schwierige Überträge.']] },
      { k: 'card', title: 'So bedienst du den Kessel', html: '<p>Tippe auf <b>zwei Zahlen</b>, die gut zusammenpassen. Der Kessel schreibt deinen <b>Rechenweg</b> auf.</p><p>Genau so schreibst du ihn auch in dein Heft:</p><p class="ex">= 175 + (38 + 62) + 25</p>' },
      { k: 'story', who: 'pi', t: 'Aber Vorsicht, {N}: Wenn du zwei Zahlen wählst, die nicht zusammenpassen, blubbert der Kessel nur. Dann such noch einmal!' }
    ],
    book: { spruch: 'Kesselbrodel!', title: 'Geschickt (vorteilhaft) rechnen', rule: '1. Zahlenfreunde suchen. 2. Nebeneinander tauschen (Kommutativgesetz). 3. Klammer setzen (Assoziativgesetz). 4. Klammer zuerst rechnen.', formula: 'a + b + c = b + (a + c)', ex: ['38 + 175 + 62 + 25', '= (38 + 62) + (175 + 25)', '= 100 + 200 = 300'], warn: 'Schreibe jeden Schritt in eine neue Zeile und beginne sie mit „=“.' } },

  { id: 'k5', n: 'Das wandernde Minus', law: 'Plus- und Minusglieder', place: 'Trollbrücke', e: '🌉', bg: ['#3d4a2a', '#6b7f3a'],
    boss: { n: 'Brückentroll Grummel', e: '🧌', hp: 9, say: 'Grrr! Wer über meine Brücke will, muss Minus-Aufgaben lösen!' },
    reward: 'pet_cat', gens: [['mi_move', 2], ['mi_sort', 3], ['mi_kessel', 2], ['mi_minus', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'An der alten Brücke wohnt der Troll Grummel. Er liebt Aufgaben mit Minus.' },
      { k: 'story', who: 'pi', t: 'Keine Angst, {N}! Jedes Rechenzeichen gehört zu der Zahl dahinter. Stell es dir wie einen Rucksack vor.' },
      { k: 'card', title: 'Das Zeichen wandert mit', html: '<p class="ex big">50 <span class="bag">− 17</span> <span class="bag">+ 30</span></p><p>Das Minus gehört zur 17. Das Plus gehört zur 30.</p><p class="ok">Richtig: 50 + 30 − 17 = 80 − 17 = 63</p><p class="bad">Falsch: 50 − 30 + 17 (die 17 hat ihr Minus verloren)</p>' },
      { k: 'card', title: 'Plus- und Minusglieder', html: '<p>Zahlen mit Plus heißen <b>Plusglieder</b>, Zahlen mit Minus heißen <b>Minusglieder</b>.</p><p><b>Trick:</b> Erst alle Plusglieder, dann alle Minusglieder. Dann fasst du sie getrennt zusammen.</p><p class="ex">84 − 9 + 16 − 11<br>= 84 + 16 − 9 − 11<br>= 100 − 20 = 80</p>' },
      { k: 'card', title: 'Minusglieder zusammenfassen', formula: 'a − b − c = a − (b + c)', html: '<p>Erst 9 abziehen und dann 11 abziehen ist dasselbe wie 20 auf einmal abziehen.</p><p class="ex">100 − 9 − 11 = 100 − (9 + 11) = 100 − 20 = 80</p><p class="warnbox">In der Klammer steht ein <b>Plus</b>!</p>' },
      { k: 'compare', title: 'Zweimal dasselbe Ergebnis', left: ['84 − 9 + 16 − 11', '= 75 + 16 − 11', '= 91 − 11', '= 80'], right: ['84 + 16 − 9 − 11', '= 100 − (9 + 11)', '= 100 − 20', '= 80'], same: true, t: 'Rechts ist es viel leichter, weil du geschickt sortiert hast!' }
    ],
    book: { spruch: 'Rucksackrex!', title: 'Plus- und Minusglieder', rule: 'Das Rechenzeichen gehört zur Zahl dahinter und wandert beim Tauschen mit. Fasse Plusglieder und Minusglieder getrennt zusammen.', formula: 'a − b − c = a − (b + c)', ex: ['50 − 17 + 30 = 50 + 30 − 17 = 63', '84 − 9 + 16 − 11 = 84 + 16 − (9 + 11) = 100 − 20 = 80'], warn: 'Falsch: 50 − 17 + 30 = 50 − 30 + 17' } },

  { id: 'k6', n: 'Zauber mit Vorzeichen', law: 'Ganze Zahlen', place: 'Eisgipfel', e: '❄️', bg: ['#2a5470', '#4f9ac0'],
    boss: { n: 'Eisriese Frostbart', e: '🧊', hp: 9, say: 'Brrr! Hier oben gibt es nur Minusgrade und Vorzeichen!' },
    reward: 'robe_ice', gens: [['vz_diff', 2], ['vz_kessel', 3], ['vz_gap', 2], ['vz_mix', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'Auf dem Eisgipfel ist es eiskalt: minus 12 Grad! Hier gibt es positive und negative Zahlen.' },
      { k: 'story', who: 'mira', t: 'Gute Nachricht, {N}: Der Tauschzauber und der Klammerzauber gelten auch für Zahlen mit Vorzeichen. Du musst nur gut auf die Vorzeichen achten.' },
      { k: 'card', title: 'Rechengesetze mit Vorzeichen', html: '<p>Zahlen mit Vorzeichen stehen in Klammern.</p><p><b>Kommutativgesetz:</b></p><p class="ex">(+13) + (−7) = (−7) + (+13)</p><p><b>Assoziativgesetz:</b></p><p class="ex">[(+5) + (−8)] + (−2) = (+5) + [(−8) + (−2)]</p>' },
      { k: 'card', title: 'Differenz als Summe', html: '<p>Jede Minus-Aufgabe kannst du in eine Plus-Aufgabe verwandeln: <b>Subtrahieren heißt, die Gegenzahl addieren.</b></p><p class="ex">13 − 7 = 13 + (−7)</p><p>Danach darfst du wieder tauschen und Klammern setzen!</p>' },
      { k: 'example', title: 'Geschickt mit Vorzeichen', t: 'Rechne (−17) + (+45) + (−23).', steps: [['(−17) + (+45) + (−23)', '(−17) und (−23) passen zusammen.'], ['= (+45) + [(−17) + (−23)]', 'Tauschen und Klammer setzen.'], ['= (+45) + (−40)', 'Zwei negative Zahlen: −17 und −23 ergeben −40.'], ['= 5', 'Fertig!']] }
    ],
    book: { spruch: 'Frostifix!', title: 'Rechengesetze für ganze Zahlen', rule: 'Kommutativ- und Assoziativgesetz gelten auch für ganze Zahlen. Eine Differenz schreibt man als Summe: Subtrahieren heißt, die Gegenzahl addieren.', formula: 'a − b = a + (−b)', ex: ['13 − 7 = 13 + (−7)', '(−17) + (+45) + (−23) = (+45) + [(−17) + (−23)] = (+45) + (−40) = 5'], warn: 'Das Vorzeichen bleibt immer bei seiner Zahl.' } },

  { id: 'k7', n: 'Der Malzauber', law: 'Gesetze beim Malnehmen', place: 'Sternwarte', e: '🔭', bg: ['#1f2a5a', '#3b4fa0'],
    boss: { n: 'Schattenwesen Nimmersatt', e: '👾', hp: 9, say: 'Mampf! Ich fresse alle Sterne, wenn du nicht geschickt malnimmst!' },
    reward: 'pet_bat', gens: [['ml_check', 2], ['ml_pick', 2], ['ml_kessel', 3], ['ml_gap', 2], ['ml_direct', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'Ganz oben im Turm liegt die Sternwarte. Hier lernst du den Malzauber, {N}.' },
      { k: 'story', who: 'mira', t: 'Auch beim Malnehmen darfst du tauschen und Klammern setzen. Genau wie beim Plus!' },
      { k: 'compare', title: 'Sterne zählen', left: ['4 · 3', '⭐⭐⭐ ⭐⭐⭐', '⭐⭐⭐ ⭐⭐⭐', '= 12'], right: ['3 · 4', '⭐⭐⭐⭐ ⭐⭐⭐⭐', '⭐⭐⭐⭐', '= 12'], same: true, t: '4 Reihen mit 3 Sternen oder 3 Reihen mit 4 Sternen: Es sind immer 12.' },
      { k: 'card', title: 'Gesetze beim Malnehmen', html: '<p><b>Kommutativgesetz:</b> Faktoren darf man vertauschen.</p><p class="ex">a · b = b · a</p><p><b>Assoziativgesetz:</b> Klammern darf man setzen und umsetzen.</p><p class="ex">(a · b) · c = a · (b · c)</p><p>Die Zahlen heißen <b>Faktoren</b>, das Ergebnis heißt <b>Produkt</b>.</p>' },
      { k: 'card', title: 'Mal-Freunde', html: '<p class="ex">2 · 5 = 10<br>4 · 25 = 100<br>5 · 20 = 100<br>2 · 50 = 100<br>8 · 125 = 1000</p><p class="warnbox">Beim Teilen gilt das nicht: 20 : 5 = 4, aber 5 : 20 ist etwas ganz anderes.</p>' },
      { k: 'example', title: 'Geschickt malnehmen', t: 'Rechne 4 · 17 · 25.', steps: [['4 · 17 · 25', '4 und 25 sind Mal-Freunde.'], ['= 17 · (4 · 25)', 'Tauschen und Klammer setzen.'], ['= 17 · 100', '4 · 25 = 100'], ['= 1700', 'Fertig!']] }
    ],
    book: { spruch: 'Sternenmal!', title: 'Rechengesetze der Multiplikation', rule: 'In einem Produkt darf man die Faktoren vertauschen (Kommutativgesetz) und Klammern beliebig setzen (Assoziativgesetz).', formula: 'a · b = b · a   (a · b) · c = a · (b · c)', ex: ['4 · 17 · 25 = 17 · (4 · 25) = 17 · 100 = 1700', '2 · 13 · 5 = 13 · (2 · 5) = 130'], warn: 'Beim Teilen gilt das nicht: 20 : 5 ≠ 5 : 20' } },

  { id: 'k8', n: 'Die Meisterprüfung', law: 'Alles zusammen', place: 'Drachenhöhle', e: '🐉', bg: ['#5a1f3a', '#a03b5a'],
    boss: { n: 'Rechendrache Rumpel', e: '🐉', hp: 12, say: 'ROOOAR! Nur echte Zaubermeister kommen an mir vorbei!' },
    reward: ['hat_master', 'pet_dragon'], final: true,
    gens: [['kg_swap', 1], ['ag_law', 1], ['fr_partner', 1], ['ks_3', 2], ['ks_4', 2], ['mi_kessel', 2], ['mi_minus', 1], ['vz_kessel', 2], ['vz_mix', 1], ['ml_kessel', 2]],
    scenes: [
      { k: 'story', who: 'mira', t: 'Du hast sieben Kristallsplitter gefunden, {N}! Der letzte Splitter liegt in der Drachenhöhle.' },
      { k: 'story', who: 'boss', t: 'Dort wacht der Rechendrache Rumpel. Er lässt nur echte Zaubermeister vorbei. Zeig ihm alles, was du gelernt hast!' },
      { k: 'card', title: 'Deine Zaubersprüche', html: '<p><b>Vertauschio!</b> a + b = b + a</p><p><b>Klammerum!</b> (a + b) + c = a + (b + c)</p><p><b>Glitzerglatt!</b> 37 + 63 = 100</p><p><b>Rucksackrex!</b> Das Zeichen wandert mit.</p><p><b>Frostifix!</b> a − b = a + (−b)</p><p><b>Sternenmal!</b> 4 · 25 = 100</p><p class="tip">Alles steht auch in deinem Zauberbuch 📖.</p>' }
    ],
    book: null }
];
// Prolog (beim ersten Start)
window.PROLOG = [
  { k: 'story', who: 'mira', t: 'Willkommen im Zauberturm Rechenstein, {N}! Ich bin Meisterin Mirabella. Ab heute bist du mein Zauberlehrling.' },
  { k: 'story', who: 'mira', t: 'Doch letzte Nacht ist etwas Schlimmes passiert: Der große Zahlenkristall ist zersprungen. Seine acht Splitter sind überall verstreut.' },
  { k: 'story', who: 'mira', t: 'Ohne den Kristall funktionieren unsere Rechenzauber nicht mehr richtig. Nur ein Lehrling, der die Rechengesetze lernt, kann ihn wieder zusammensetzen.' },
  { k: 'story', who: 'pi', t: 'Hallo, ich bin Pi, die Eule! Ich helfe dir. In jedem Kapitel lernst du einen neuen Zauber. Besiegst du den Wächter, bekommst du einen Kristallsplitter.' },
  { k: 'story', who: 'pi', t: 'Für jede richtige Antwort bekommst du Zauberkristalle 💎. Damit kannst du dir Hüte, Umhänge, Zauberstäbe und Tiere kaufen. Los geht\'s!' }
];
window.EPILOG = [
  { k: 'story', who: 'mira', t: 'Unglaublich, {N}! Der Rechendrache ist besiegt und der Zahlenkristall ist wieder ganz!' },
  { k: 'story', who: 'mira', t: 'Du kennst jetzt das Kommutativgesetz und das Assoziativgesetz. Du kannst tauschen, Klammern setzen und geschickt rechnen.' },
  { k: 'story', who: 'mira', t: 'Damit bist du kein Lehrling mehr. Hiermit ernenne ich dich zum Zaubermeister der Rechengesetze! Hier ist dein Meisterhut. 🎓' }
];
window.GEN = GEN; window.SKILL = SKILL;
window.ZL = { ri, pick, shuffle, fmt, fmtAbs, vz, termText, groupQuestion, smartPairs, smartSolution, pairGain, total, diagNum, MI };
