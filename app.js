'use strict';
/* Lesehelden – Lesetraining für Kinder mit Leseschwäche
   Alles läuft im Browser, alle Daten bleiben lokal (localStorage). */

// ---------- Hilfsfunktionen ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dkey(d); };
const norm = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\d]/gu, '');
const fmtMin = sec => { const m = Math.round(sec / 60); return m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.'; };
const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);

// ---------- Speicher ----------
const KEY = 'lesehelden-v1';
let DB;
function loadDB() {
  try { DB = JSON.parse(localStorage.getItem(KEY)); } catch (e) { DB = null; }
  if (!DB || typeof DB !== 'object' || !DB.profiles) DB = { profiles: {}, current: null, custom: [] };
  DB.custom = DB.custom || [];
  Object.values(DB.profiles).forEach(fixProfile);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* Speicher voll oder gesperrt */ } }
const P = () => DB.profiles[DB.current];

const DEFAULT_SET = { font: 'Andika', size: 26, ls: 0.04, ws: 0.18, lh: 1.9, syl: 'color', sylc: 0, bg: 'cream', rate: 0.85, voice: '', focus: false, sound: true, pace: 70 };
const DEFAULT_CFG = { goal: 10, pause: 10, mic: false, fbVoice: true, autoRead: false };
function fixProfile(p) {
  p.set = Object.assign({}, DEFAULT_SET, p.set || {});
  p.cfg = Object.assign({}, DEFAULT_CFG, p.cfg || {});
  p.days = p.days || {}; p.texts = p.texts || {}; p.games = p.games || {}; p.creatures = p.creatures || [];
  p.badges = p.badges || {}; p.hats = p.hats || []; p.flags = p.flags || {}; p.streak = p.streak || { n: 0, last: '', best: 0 };
  p.stars = p.stars || 0; p.coins = p.coins || 0;
  return p;
}
function newProfile(name, avatar, set) {
  return fixProfile({ id: 'p' + Date.now().toString(36) + rnd(1000), name, avatar, hat: '', stars: 0, coins: 30, set: Object.assign({}, DEFAULT_SET, set), created: Date.now() });
}
function day(p = P()) { const k = today(); if (!p.days[k]) p.days[k] = { sec: 0, texts: 0, games: 0, goal: false }; return p.days[k]; }
function streakNow(p = P()) { return (p.streak.last === today() || p.streak.last === yesterday()) ? p.streak.n : 0; }
const totalSec = p => Object.values(p.days).reduce((a, d) => a + (d.sec || 0), 0);
const doneCount = p => Object.values(p.texts).filter(t => t.done).length;
const gamesPlayed = p => Object.values(p.games).reduce((a, g) => a + (g.plays || 0), 0);

// ---------- Texte ----------
function allTexts() {
  return TEXTS.concat(window.SUBJECT_TEXTS || [], DB.custom.map(c => ({ ...c, type: 'own', emoji: c.emoji || '✏️' })));
}
const getText = id => allTexts().find(t => t.id === id);
function isLocked(t, p = P()) {
  if (!t.series || t.chapter === 1) return false;
  const prev = TEXTS.find(x => x.series === t.series && x.chapter === t.chapter - 1);
  return !(prev && p.texts[prev.id] && p.texts[prev.id].done);
}
const wordCount = t => t.pages.reduce((a, pg) => a + pg.trim().split(/\s+/).length, 0);
function nextText(p = P()) {
  const list = allTexts().filter(t => !t.subject || t.subject === 'deutsch');
  const s = list.find(t => t.series && !isLocked(t, p) && !(p.texts[t.id] && p.texts[t.id].done));
  if (s) return { t: s, again: false };
  const o = list.find(t => !t.series && !(p.texts[t.id] && p.texts[t.id].done));
  if (o) return { t: o, again: false };
  // Alles gelesen: den Text mit den wenigsten Durchgängen nochmal (wiederholtes Lesen)
  const sorted = [...list].sort((a, b) => ((p.texts[a.id] || {}).att || []).length - ((p.texts[b.id] || {}).att || []).length);
  return { t: sorted[0], again: true };
}

// ---------- Level und Belohnungen ----------
const LEVELS = ['Lese-Neuling', 'Buchstaben-Entdecker', 'Silben-Spürnase', 'Wörter-Jäger', 'Satz-Akrobat', 'Seiten-Flitzer', 'Kapitel-Kapitän', 'Bücher-Ritter', 'Geschichten-Zauberer', 'Lese-Held', 'Lese-Legende'];
function levelInfo(stars) {
  let L = 0, acc = 0, need = 30;
  while (stars >= acc + need) { acc += need; L++; need = 30 + L * 20; }
  return { lvl: L + 1, title: LEVELS[Math.min(L, LEVELS.length - 1)], cur: stars - acc, need };
}
function award(stars, coins) {
  const p = P(); const before = levelInfo(p.stars).lvl;
  p.stars += stars; p.coins += coins; save();
  const after = levelInfo(p.stars).lvl;
  if (after > before) setTimeout(() => levelUp(after), 900);
  setTimeout(checkBadges, 400);
}
const BADGES = [
  { id: 'first', e: '📖', n: 'Erster Text', d: 'Lies deinen ersten Text.', t: p => doneCount(p) >= 1 },
  { id: 'five', e: '📚', n: 'Bücherwurm', d: 'Lies 5 verschiedene Texte.', t: p => doneCount(p) >= 5 },
  { id: 'twelve', e: '🏛️', n: 'Bibliotheks-Profi', d: 'Lies 12 verschiedene Texte.', t: p => doneCount(p) >= 12 },
  { id: 'series', e: '🏅', n: 'Echter Leseheld', d: 'Löse das Geheimnis der leeren Bücher.', t: p => !!(p.texts.k6 && p.texts.k6.done) },
  { id: 'quiz', e: '🧠', n: 'Quiz-Ass', d: 'Alle Fragen eines Textes beim ersten Versuch richtig.', t: p => Object.values(p.texts).some(t => t.perfect) },
  { id: 'faster', e: '⚡', n: 'Schneller geworden', d: 'Lies einen Text nochmal und sei schneller als vorher.', t: p => !!p.flags.faster },
  { id: 'repeat', e: '🔁', n: 'Übung macht den Meister', d: 'Lies einen Text dreimal.', t: p => Object.values(p.texts).some(t => (t.att || []).length >= 3) },
  { id: 'streak3', e: '🔥', n: '3 Tage in Folge', d: 'Erreiche 3 Tage hintereinander dein Tagesziel.', t: p => (p.streak.best || 0) >= 3 },
  { id: 'streak7', e: '🌟', n: 'Lese-Woche', d: 'Erreiche 7 Tage hintereinander dein Tagesziel.', t: p => (p.streak.best || 0) >= 7 },
  { id: 'min60', e: '⏱️', n: 'Lese-Stunde', d: 'Trainiere insgesamt 60 Minuten.', t: p => totalSec(p) >= 3600 },
  { id: 'min300', e: '🏆', n: 'Lese-Marathon', d: 'Trainiere insgesamt 5 Stunden.', t: p => totalSec(p) >= 18000 },
  { id: 'games', e: '🎮', n: 'Spiele-Fan', d: 'Spiele 10 Lernspiele.', t: p => gamesPlayed(p) >= 10 },
  { id: 'coll5', e: '🥚', n: 'Sammler', d: 'Sammle 5 Lesewesen.', t: p => p.creatures.length >= 5 },
  { id: 'coll24', e: '👑', n: 'Alle gefunden', d: 'Sammle alle 24 Lesewesen.', t: p => p.creatures.length >= CREATURES.length },
  { id: 'mic', e: '🎤', n: 'Vorlese-Star', d: 'Lies eine Seite laut ins Mikrofon.', t: p => !!p.flags.mic },
  { id: 'allsubj', e: '🎒', n: 'Allrounder', d: 'Mach eine Übung in Mathe, Englisch und Natur und Technik.', t: p => ['m_', 'e_', 'n_'].every(k => Object.entries(p.topics || {}).some(([id, s]) => id.startsWith(k) && s.plays)) },
  { id: 'math50', e: '🔢', n: 'Rechen-Profi', d: 'Löse 50 Mathe-Aufgaben beim ersten Versuch.', t: p => Object.entries(p.topics || {}).filter(([id]) => id.startsWith('m_')).reduce((a, [, s]) => a + s.right, 0) >= 50 },
  { id: 'eng50', e: '🇬🇧', n: 'English Star', d: 'Löse 50 Englisch-Aufgaben beim ersten Versuch.', t: p => Object.entries(p.topics || {}).filter(([id]) => id.startsWith('e_')).reduce((a, [, s]) => a + s.right, 0) >= 50 },
  { id: 'kunst30', e: '🎨', n: 'Kunst-Kenner', d: 'Löse 30 Kunst-Aufgaben beim ersten Versuch.', t: p => Object.entries(p.topics || {}).filter(([id]) => id.startsWith('k_')).reduce((a, [, s]) => a + s.right, 0) >= 30 },
  { id: 'allgames', e: '🕹️', n: 'Spiele-Profi', d: 'Spiele in jedem Fach mindestens ein Spiel.', t: p => (window.SUBJECTS || []).every(sb => GAMES.some(g => (g.s || 'deutsch') === sb.id && p.games[g.id] && p.games[g.id].plays)) },
  { id: 'nut50', e: '🔬', n: 'Forscher-Kopf', d: 'Löse 50 Aufgaben in Natur und Technik beim ersten Versuch.', t: p => Object.entries(p.topics || {}).filter(([id]) => id.startsWith('n_')).reduce((a, [, s]) => a + s.right, 0) >= 50 }
];
function checkBadges() {
  const p = P(); if (!p) return;
  const fresh = BADGES.filter(b => !p.badges[b.id] && b.t(p));
  fresh.forEach((b, i) => {
    p.badges[b.id] = Date.now(); p.coins += 5;
    setTimeout(() => { toast(`${b.e} Neues Abzeichen: ${b.n}! +5 🪙`); SFX.play('win'); }, i * 2200);
  });
  if (fresh.length) save();
}

// ---------- Töne ----------
const SFX = {
  ctx: null,
  play(type) {
    const p = P(); if (p && !p.set.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx; if (c.state === 'suspended') c.resume();
      const seq = { ok: [[660, 0], [880, .09]], bad: [[260, 0], [200, .12]], coin: [[988, 0], [1319, .07]], tap: [[600, 0]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]], level: [[392, 0], [523, .12], [659, .24], [784, .36], [1047, .5], [1319, .64]], pop: [[300, 0], [500, .05], [800, .1]] }[type] || [[440, 0]];
      seq.forEach(([f, t]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
        const s = c.currentTime + t;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(type === 'bad' ? .12 : .16, s + .015); g.gain.exponentialRampToValueAtTime(0.0001, s + .2);
        o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + .22);
      });
    } catch (e) { /* kein Audio */ }
  }
};

// ---------- Vorlesen (Sprachausgabe) ----------
// Text so umformen, dass die Stimme ihn gut ausspricht (Zeichen, Abkürzungen, Emojis)
function speakable(text, lang) {
  let t = String(text).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, ' ');
  if (lang === 'en') return t.replace(/_{2,}/g, ' … ').replace(/\s+/g, ' ').trim();
  t = t.replace(/_{2,}/g, ' Lücke ')
    .replace(/(\d)\s*·\s*(\d)/g, '$1 mal $2').replace(/(\d)\s+:\s+(\d)/g, '$1 geteilt durch $2')
    .replace(/\(\s*\+(\d)/g, '(plus $1').replace(/(^|[\s(])[−-](\d)/g, '$1minus $2').replace(/([\d)])\s*[−]\s*([\d(])/g, '$1 minus $2').replace(/([\d)])\s*\+\s*([\d(])/g, '$1 plus $2')
    .replace(/\s=\s/g, ' gleich ').replace(/≈/g, ' ungefähr ').replace(/°C/g, ' Grad Celsius').replace(/(\d)\s*€/g, '$1 Euro').replace(/(\d)\s*ct\b/g, '$1 Cent')
    .replace(/(\d)\s*km\b/g, '$1 Kilometer').replace(/(\d)\s*cm\b/g, '$1 Zentimeter').replace(/(\d)\s*mm\b/g, '$1 Millimeter').replace(/(\d)\s*kg\b/g, '$1 Kilogramm')
    .replace(/(\d)\s*m\b/g, '$1 Meter').replace(/(\d)\s*g\b/g, '$1 Gramm').replace(/(\d)\s*h\b/g, '$1 Stunden').replace(/(\d)\s*min\b/g, '$1 Minuten').replace(/(\d)\s*s\b/g, '$1 Sekunden').replace(/(\d)\s*t\b/g, '$1 Tonnen')
    .replace(/\bz\. ?B\./g, 'zum Beispiel').replace(/\bMin\./g, 'Minuten').replace(/\bStd\./g, 'Stunden').replace(/\bca\./g, 'circa').replace(/\bISS\b/g, 'I S S').replace(/\bAG\b/g, 'A G')
    .replace(/(\d)\.(\d{3})/g, '$1$2').replace(/→/g, ' heißt ').replace(/\s+/g, ' ').trim();
  return t;
}
const TTS = {
  voices: [], en: [], speaking: false, token: 0, timer: null,
  ok() { return 'speechSynthesis' in window; },
  init() {
    if (!this.ok()) return;
    const load = () => { const all = speechSynthesis.getVoices(); this.voices = all.filter(v => /^de(-|_|$)/i.test(v.lang)); this.en = all.filter(v => /^en(-|_|$)/i.test(v.lang)); };
    load(); speechSynthesis.onvoiceschanged = load;
  },
  voice(lang) {
    const p = P();
    if (lang === 'en') {
      const vs = this.en; if (!vs.length) return null;
      return vs.find(v => p && v.voiceURI === p.set.voiceEn) || vs.find(v => /en-GB/i.test(v.lang) && /Premium|Enhanced|Erweitert/i.test(v.name)) || vs.find(v => /Daniel|Kate|Serena|Martha|Arthur|Google UK English Female|Libby|Sonia/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /en-US/i.test(v.lang)) || vs[0];
    }
    const vs = this.voices; if (!vs.length) return null;
    return vs.find(v => p && v.voiceURI === p.set.voice) || vs.find(v => /Premium|Enhanced|Erweitert/i.test(v.name) && /^de-DE/i.test(v.lang)) || vs.find(v => /Anna|Petra|Helena|Katja|Marlene|Vicki|Hedda|Google Deutsch|Seraphina|Amala/i.test(v.name)) || vs.find(v => /de-DE/i.test(v.lang) && v.localService) || vs.find(v => /de-DE/i.test(v.lang)) || vs[0];
  },
  stop() { this.token++; this.speaking = false; clearTimeout(this.timer); try { speechSynthesis.cancel(); } catch (e) { } },
  // Mehrere Sätze nacheinander sprechen (kurze Häppchen klingen natürlicher und brechen nicht ab)
  seq(texts, { langs = [], quiet, onend, rate } = {}) {
    const items = [];
    texts.forEach((t, i) => { if (!t) return; const lang = langs[i] || 'de'; String(t).replace(/([.!?])\s+(?=[A-ZÄÖÜ„"])/g, '$1\n').split('\n').forEach(x => { if (x.trim()) items.push([x, lang]); }); });
    let k = 0; const my = this.token + 1;
    const next = () => { if (k > 0 && this.token !== my) return; if (k >= items.length) { if (onend) onend(); return; } const [t, lang] = items[k++]; this.say(t, { lang, quiet, rate, onend: () => setTimeout(next, 120), keepToken: k > 1 }); };
    next();
  },
  // Spricht einen Text. onword(k) meldet das gerade gesprochene Wort (Index in text.split(/\s+/)).
  say(text, { rate, onword, onend, quiet, lang = 'de', keepToken } = {}) {
    if (keepToken) { clearTimeout(this.timer); try { speechSynthesis.cancel(); } catch (e) { } } else this.stop();
    const my = this.token;
    if (!this.ok() || !text) { if (onend) setTimeout(onend, 400); return; }
    const spoken = onword ? String(text) : speakable(text, lang);
    if (!spoken) { if (onend) setTimeout(onend, 50); return; }
    const u = new SpeechSynthesisUtterance(spoken);
    u.lang = lang === 'en' ? 'en-GB' : 'de-DE'; const v = this.voice(lang); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = rate || (P() ? P().set.rate : .85); u.pitch = 1.05;
    const starts = []; spoken.replace(/\S+/g, (m, i) => { starts.push(i); return m; });
    const words = spoken.split(/\s+/);
    let gotBoundary = false;
    if (onword) {
      u.onboundary = e => {
        if (my !== this.token || (e.name && e.name !== 'word')) return;
        gotBoundary = true; clearTimeout(this.timer);
        let k = 0; while (k + 1 < starts.length && starts[k + 1] <= e.charIndex) k++;
        onword(k);
      };
    }
    let started = false;
    const guard = setTimeout(() => { if (!started && my === this.token) { try { speechSynthesis.cancel(); } catch (e) { } end(); if (!quiet && !TTS.warned) { TTS.warned = true; toast('Vorlesen klappt auf diesem Gerät gerade nicht. Prüfe die Lautstärke oder die Sprachausgabe.'); } } }, 3000);
    u.onstart = () => {
      started = true; clearTimeout(guard);
      if (!onword || my !== this.token) return;
      onword(0);
      // Ersatz, falls die Stimme keine Wortgrenzen meldet: Wörter nach geschätzter Sprechdauer markieren
      let k = 0;
      const step = () => {
        if (gotBoundary || my !== this.token) return;
        onword(k);
        const ms = ((words[k] || '').length * 62 + 170) / u.rate;
        k++; if (k < words.length) this.timer = setTimeout(step, ms);
      };
      this.timer = setTimeout(() => { if (!gotBoundary) step(); }, 450);
    };
    let ended = false;
    const end = () => { if (ended) return; ended = true; clearTimeout(guard); clearTimeout(this.timer); if (my !== this.token) return; this.speaking = false; if (onend) onend(); };
    u.onend = end; u.onerror = end;
    this.speaking = true; this.u = u; // iOS: Referenz halten, sonst feuert onend manchmal nicht
    try { speechSynthesis.resume(); } catch (e) { }
    speechSynthesis.speak(u);
  }
};

// ---------- Silben-Darstellung ----------
function tokenize(page) {
  const toks = page.trim().split(/\s+/); let s = 0;
  const words = [], sentences = [[]];
  toks.forEach(t => {
    const m = /^([^\p{L}\d]*)([\p{L}\d](?:[\p{L}\d'’-]*[\p{L}\d])?)?(.*)$/u.exec(t);
    words.push({ raw: t, pre: m[1] || '', core: m[2] || '', post: m[3] || '', s });
    sentences[s].push(words.length - 1);
    if (/[.!?…][„“”"»«'’)]*$/.test(t)) { s++; sentences.push([]); }
  });
  if (!sentences[sentences.length - 1].length) sentences.pop();
  return { words, sentences };
}
function sylHTML(core, lang) {
  const sy = lang === 'en' ? [core] : silben(core);
  return { n: sy.length, html: sy.map((x, k) => `<span class="sy ${k % 2 ? 'b' : 'a'}">${esc(x)}</span>`).join('') };
}
function wordsHTML(tok, lang) {
  return tok.words.map((w, i) => {
    const s = sylHTML(w.core, lang);
    return `<span class="w${s.n < 2 ? ' one' : ''}" data-i="${i}" data-s="${w.s}">${esc(w.pre)}${s.html}${esc(w.post)}</span>`;
  }).join(' ');
}
const sylClass = () => 'syl-' + P().set.syl;
const textHTML = str => wordsHTML(tokenize(str));

// ---------- Leseeinstellungen ----------
const FONTS = [
  { id: 'Andika', css: "'Andika', sans-serif", d: 'Extra für Leseanfänger gemacht' },
  { id: 'Lexend', css: "'Lexend', sans-serif", d: 'Breit und luftig' },
  { id: 'Atkinson', css: "'Atkinson Hyperlegible', sans-serif", d: 'Buchstaben gut unterscheidbar' }
];
const SYLC = [['#1f5fd1', '#d0342c'], ['#1f5fd1', '#d97706'], ['#7c3aed', '#0f8a4f'], ['#24212f', '#8a8496']];
const BGS = { cream: '#fffaf0', white: '#ffffff', blue: '#eaf3ff', yellow: '#fff4c2', mint: '#e6f6ec', dark: '#2a2733' };
function applySettings() {
  const p = P(); if (!p) return; const s = p.set, r = document.documentElement.style;
  r.setProperty('--r-font', (FONTS.find(f => f.id === s.font) || FONTS[0]).css);
  r.setProperty('--r-size', s.size + 'px'); r.setProperty('--r-ls', s.ls + 'em'); r.setProperty('--r-ws', s.ws + 'em'); r.setProperty('--r-lh', s.lh);
  r.setProperty('--r-bg', BGS[s.bg] || BGS.cream);
  if (s.bg !== 'dark') { r.setProperty('--sylA', SYLC[s.sylc][0]); r.setProperty('--sylB', SYLC[s.sylc][1]); r.removeProperty('--r-ink'); }
  else { ['--sylA', '--sylB'].forEach(x => r.removeProperty(x)); }
  document.body.classList.toggle('rdark', s.bg === 'dark');
}

// ---------- Oberfläche: Grundgerüst ----------
let CUR = 'home', ARG = null, sessionSec = 0, lastInput = Date.now(), cleanup = null;
const ACTIVE = new Set(['reader', 'quiz', 'game', 'intro']);
const TABS = [['home', '🏠', 'Start'], ['library', '📚', 'Lernen'], ['games', '🎮', 'Spiele'], ['collection', '🥚', 'Sammlung'], ['me', '😊', 'Ich']];
function view(name, arg) {
  if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
  TTS.stop(); closePop();
  CUR = name; ARG = arg;
  const dk = $('#dock'); dk.hidden = true; dk.innerHTML = '';
  const tab = TABS.find(t => t[0] === name);
  const tb = $('#tabbar'); tb.hidden = !tab;
  if (tab) tb.innerHTML = TABS.map(t => `<button class="tab${t[0] === name ? ' on' : ''}" data-act="tab" data-v="${t[0]}"><span class="ti">${t[1]}</span>${t[2]}</button>`).join('');
  const main = $('#main'); main.scrollTop = 0;
  (VIEWS[name] || VIEWS.home)(main, arg);
}
function rerender() { const m = $('#main'), st = m.scrollTop; (VIEWS[CUR])(m, ARG); m.scrollTop = st; }

function toast(msg, ms = 2600) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
function confetti(n = 60) {
  const cols = ['#6c4ee3', '#ff8a3d', '#1fa463', '#ffb800', '#e5484d', '#4da3ff'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = pick(cols);
    c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; c.style.animationDelay = Math.random() * .4 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
  }
}
function floaty(txt, x, y, color = '#1fa463') {
  const f = document.createElement('div'); f.className = 'floaty'; f.textContent = txt; f.style.left = x + 'px'; f.style.top = y + 'px'; f.style.color = color;
  document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
}
function sheet(html, { mid = false, onclose } = {}) {
  closeSheet();
  const bg = document.createElement('div'); bg.className = 'sheet-bg' + (mid ? ' mid' : ''); bg.id = 'sheet';
  bg.innerHTML = `<div class="sheet${mid ? ' center-modal' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg) { closeSheet(); if (onclose) onclose(); } });
  document.body.appendChild(bg); return bg.firstElementChild;
}
function closeSheet() { const s = $('#sheet'); if (s) s.remove(); }
function ring(val, max, size = 92, stroke = 11, color = 'var(--ok)') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, f = clamp(val / max, 0, 1);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface2)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" style="transition:stroke-dashoffset .8s"/></svg>`;
}
const avatarHTML = (p, cls = '') => `<div class="avatar ${cls}">${p.hat ? `<span class="hat">${p.hat}</span>` : ''}${p.avatar}</div>`;

// Wort antippen: Silben groß zeigen und vorlesen
function closePop() { const p = $('#pop'); if (p) p.remove(); }
function wordPop(el, core, lang) {
  closePop(); if (!core) return;
  if (lang === 'en') return wordPopEn(el, core);
  const sy = silben(core);
  const r = el.getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'pop'; d.id = 'pop';
  d.innerHTML = `<div class="big">${sy.map((x, k) => `<span class="sy" style="color:${k % 2 ? 'var(--sylB)' : 'var(--sylA)'}">${esc(x)}</span>`).join('<span class="dot">·</span>')}</div>
    <div class="row" style="justify-content:center"><button class="btn sm" data-act="popword">🔊 Wort</button>${sy.length > 1 ? '<button class="btn sm" data-act="popsyl">👏 Silben</button>' : ''}</div>`;
  d.dataset.core = core;
  document.body.appendChild(d);
  const h = d.offsetHeight;
  let top = r.top - h - 10; if (top < 10) top = r.bottom + 10;
  d.style.top = top + 'px'; d.style.left = clamp(r.left + r.width / 2, d.offsetWidth / 2 + 8, innerWidth - d.offsetWidth / 2 - 8) + 'px';
  TTS.say(core, { rate: .7 });
}
function wordPopEn(el, core) {
  const r = el.getBoundingClientRect(), g = (window.EN_GLOSS || {})[core.toLowerCase()];
  const d = document.createElement('div'); d.className = 'pop'; d.id = 'pop';
  d.innerHTML = `<div class="big" lang="en">${esc(core)}</div>${g ? `<div class="gloss">🇩🇪 ${esc(g)}</div>` : ''}<div class="row" style="justify-content:center"><button class="btn sm" data-act="popen">🔊 Nochmal</button></div>`;
  d.dataset.core = core; document.body.appendChild(d);
  const h = d.offsetHeight; let top = r.top - h - 10; if (top < 10) top = r.bottom + 10;
  d.style.top = top + 'px'; d.style.left = clamp(r.left + r.width / 2, d.offsetWidth / 2 + 8, innerWidth - d.offsetWidth / 2 - 8) + 'px';
  TTS.say(core, { lang: 'en', rate: .75 });
}
function speakSyllables(core) {
  const sy = silben(core); let i = 0;
  const next = () => { if (i < sy.length) TTS.say(sy[i++], { rate: .7, onend: () => setTimeout(next, 120) }); else setTimeout(() => TTS.say(core, { rate: .75 }), 200); };
  next();
}

// ---------- Aktionen (Klicks mit data-act) ----------
const ACT = {
  tab: el => view(el.dataset.v),
  go: el => view(el.dataset.v, el.dataset.arg),
  text: el => { const t = getText(el.dataset.id); if (!t) return; if (isLocked(t)) { toast('🔒 Lies zuerst das Kapitel davor!'); SFX.play('bad'); return; } view('intro', t.id); },
  popen: () => { const d = $('#pop'); if (d) TTS.say(d.dataset.core, { lang: 'en', rate: .75 }); },
  popword: () => { const d = $('#pop'); if (d) TTS.say(d.dataset.core, { rate: .7 }); },
  popsyl: () => { const d = $('#pop'); if (d) speakSyllables(d.dataset.core); },
  say: el => TTS.say(el.dataset.say, { rate: P().set.rate }),
  settings: () => readSettings(),
  game: el => view('game', el.dataset.id),
  hideinstall: () => { DB.hideInstall = true; save(); rerender(); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) { if (!e.target.closest('#pop') && !e.target.closest('.w') && !e.target.closest('.tw')) closePop(); return; }
  const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el, e); }
});
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true }));

// ---------- Zeit, Tagesziel, Pausen ----------
setInterval(() => {
  const p = P();
  if (!p || !ACTIVE.has(CUR) || document.hidden || $('#pausebox')) return;
  if (Date.now() - lastInput > 75000 && !TTS.speaking) return; // niemand da
  const d = day(p); d.sec++; sessionSec++;
  if (p.egg && p.egg.sec < p.egg.need) { p.egg.sec++; if (p.egg.sec >= p.egg.need) toast('🥚 Dein Ei wackelt! Schau in deine Sammlung.', 3500); }
  if (!d.goal && d.sec >= p.cfg.goal * 60) { d.goal = true; goalReached(); }
  if (p.cfg.pause > 0 && sessionSec >= p.cfg.pause * 60 && CUR !== 'quiz') { sessionSec = 0; pauseBreak(); }
  if (d.sec % 10 === 0) save();
}, 1000);
function goalReached() {
  const p = P();
  if (p.streak.last !== today()) { p.streak.n = p.streak.last === yesterday() ? p.streak.n + 1 : 1; p.streak.last = today(); p.streak.best = Math.max(p.streak.best || 0, p.streak.n); }
  p.coins += 10; save(); confetti(70); SFX.play('win');
  toast(`🎯 Tagesziel geschafft! 🔥 ${plural(p.streak.n, 'Tag', 'Tage')} in Folge. +10 🪙`, 4000);
  setTimeout(checkBadges, 4200);
}
function pauseBreak() {
  TTS.stop();
  const idea = pick(PAUSE_IDEAS); let left = 30;
  const s = sheet(`<div id="pausebox"><div style="font-size:64px">🤸</div><h2 style="margin:6px 0">Zeit für eine kleine Pause!</h2>
    <p class="qbox" style="margin:8px 0 14px">${esc(idea)}</p>
    <div class="ring" style="margin:0 auto 14px"><div id="pring">${ring(0, 30)}</div><div class="lbl" id="pleft">30</div></div>
    <button class="btn go block" id="pdone" disabled>Fertig! +2 🪙</button>
    <button class="btn ghost block" id="pskip" style="margin-top:6px">Überspringen</button></div>`, { mid: true });
  TTS.say('Zeit für eine kleine Pause! ' + idea, { quiet: true });
  const iv = setInterval(() => {
    left--; const pl = $('#pleft'); if (!pl) { clearInterval(iv); return; }
    pl.textContent = Math.max(0, left); $('#pring').innerHTML = ring(30 - left, 30);
    if (left <= 0) { clearInterval(iv); $('#pdone').disabled = false; SFX.play('ok'); }
  }, 1000);
  $('#pdone', s).onclick = () => { clearInterval(iv); closeSheet(); award(0, 2); SFX.play('coin'); toast('Super! Jetzt geht es frisch weiter. +2 🪙'); };
  $('#pskip', s).onclick = () => { clearInterval(iv); closeSheet(); };
}
function levelUp(lvl) {
  const li = levelInfo(P().stars);
  confetti(90); SFX.play('level');
  sheet(`<div class="result-e">🎉</div><h2 style="margin:6px 0">Level ${lvl}!</h2><p class="qbox">Du bist jetzt <b>${esc(li.title)}</b>.</p><button class="btn primary block" onclick="closeSheet()">Juhu!</button>`, { mid: true });
  TTS.say(`Level ${lvl}! Du bist jetzt ${li.title}.`, { quiet: true });
}

// ---------- Ansichten ----------
const VIEWS = {};
const AVATARS = ['🦊', '🐼', '🐯', '🐸', '🐵', '🦁', '🐨', '🐰', '🐶', '🐱', '🦄', '🐲', '🐧', '🦉', '🐙'];

VIEWS.onboard = (m) => {
  const st = { name: '', avatar: '🦊', font: 'Andika', size: 26, step: 0 };
  const draw = () => {
    let h = '';
    if (st.step === 0) h = `<div style="font-size:72px" class="center">📚✨</div><h1 class="center">Willkommen bei den Lesehelden!</h1>
      <p class="center muted" style="font-size:18px">Hier wirst du Schritt für Schritt zum Lese-Profi. Mit Geschichten, Spielen und vielen Belohnungen.</p>
      <label class="field"><span class="lbl">Wie heißt du?</span><input class="inp" id="nm" maxlength="20" autocomplete="off" placeholder="Dein Vorname" value="${esc(st.name)}"></label>
      <button class="btn primary big block" id="nx">Weiter</button>`;
    if (st.step === 1) h = `<h1 class="center">Such dir deinen Lese-Begleiter aus!</h1><div class="avgrid">${AVATARS.map(a => `<button data-a="${a}" class="${a === st.avatar ? 'on' : ''}">${a}</button>`).join('')}</div>
      <button class="btn primary big block" id="nx">Weiter</button>`;
    if (st.step === 2) h = `<h1 class="center">Welche Schrift kannst du am besten lesen?</h1><div class="fontpick">${FONTS.map(f => `<button data-f="${f.id}" class="${f.id === st.font ? 'on' : ''}" style="font-family:${f.css}">Der Rabe fliegt zur Bücherei.<small>${f.d}</small></button>`).join('')}</div>
      <button class="btn primary big block" id="nx">Weiter</button>`;
    if (st.step === 3) h = `<h1 class="center">Wie groß soll die Schrift sein?</h1>
      <div class="page syl-color" style="min-height:0;font-family:${FONTS.find(f => f.id === st.font).css};font-size:${st.size}px">${textHTML('Mia und Can suchen die verlorenen Wörter.')}</div>
      <input type="range" id="sz" min="18" max="42" step="1" value="${st.size}" aria-label="Schriftgröße">
      <p class="muted small center">Die bunten Farben zeigen dir die Silben. Das kannst du später jederzeit ändern.</p>
      <button class="btn go big block" id="nx">Los geht's! 🚀</button>`;
    m.innerHTML = `<div class="onb">${h}</div>`;
    const nx = $('#nx', m);
    if (st.step === 0) { const i = $('#nm', m); i.focus(); i.oninput = () => st.name = i.value; i.onkeydown = e => { if (e.key === 'Enter') nx.click(); }; }
    $$('[data-a]', m).forEach(b => b.onclick = () => { st.avatar = b.dataset.a; SFX.play('tap'); draw(); });
    $$('[data-f]', m).forEach(b => b.onclick = () => { st.font = b.dataset.f; SFX.play('tap'); draw(); });
    const sz = $('#sz', m); if (sz) sz.oninput = () => { st.size = +sz.value; $('.page', m).style.fontSize = st.size + 'px'; };
    nx.onclick = () => {
      if (st.step === 0 && !st.name.trim()) { toast('Schreib bitte deinen Namen hinein.'); return; }
      if (st.step < 3) { st.step++; draw(); return; }
      const p = newProfile(st.name.trim(), st.avatar, { font: st.font, size: st.size });
      DB.profiles[p.id] = p; DB.current = p.id; save(); applySettings();
      view('home'); confetti(50); SFX.play('win');
      TTS.say(`Hallo ${p.name}! Schön, dass du da bist. Du bekommst 30 Münzen als Startgeschenk.`, { quiet: true });
      toast('🎁 Startgeschenk: 30 🪙');
    };
  };
  draw();
};

VIEWS.profiles = (m) => {
  const ps = Object.values(DB.profiles);
  m.innerHTML = `<div class="wrap onb"><h1 class="center">Wer liest heute?</h1><div class="stack">${ps.map(p => `<button class="card row" data-pid="${p.id}" style="text-align:left">${avatarHTML(p)}<div><h3>${esc(p.name)}</h3><div class="muted small">${esc(levelInfo(p.stars).title)} · ⭐ ${p.stars}</div></div></button>`).join('')}
    <button class="btn block" id="addp">➕ Neues Kind hinzufügen</button></div></div>`;
  $$('[data-pid]', m).forEach(b => b.onclick = () => { DB.current = b.dataset.pid; save(); applySettings(); sessionSec = 0; view('home'); });
  $('#addp', m).onclick = () => view('onboard');
};

VIEWS.home = (m) => {
  const p = P(), li = levelInfo(p.stars), d = day(p), mins = Math.floor(d.sec / 60), sn = streakNow(p);
  const nt = nextText(p);
  const week = []; const now = new Date(); const wd = (now.getDay() + 6) % 7;
  for (let i = 0; i < 7; i++) { const x = new Date(now); x.setDate(now.getDate() - wd + i); const k = dkey(x); week.push({ l: 'MDMDFSS'[i], ok: !!(p.days[k] && p.days[k].goal), t: k === today() }); }
  const gm = GAMES[(new Date().getDate()) % GAMES.length];
  const ser = TEXTS.filter(t => t.series === SERIES.id);
  m.innerHTML = `<div class="wrap">
    <div class="hello">${avatarHTML(p)}<div style="flex:1;min-width:0"><h1>Hallo, ${esc(p.name)}!</h1><div class="muted small">Level ${li.lvl} · ${esc(li.title)}</div><div class="lvlbar"><i style="width:${li.cur / li.need * 100}%"></i></div></div></div>
    <div class="stats" style="margin-bottom:14px"><span class="pill">⭐ ${p.stars}</span><span class="pill">🪙 ${p.coins}</span><span class="pill">🔥 ${plural(sn, 'Tag', 'Tage')}</span></div>
    <div class="card goal"><div class="ring">${ring(d.sec, p.cfg.goal * 60)}<div class="lbl"><div>${Math.min(mins, 99)}<small>von ${p.cfg.goal} Min.</small></div></div></div>
      <div style="flex:1;min-width:0"><h3>${d.goal ? 'Tagesziel geschafft! 🎉' : 'Dein Tagesziel'}</h3><p class="muted small" style="margin:4px 0 8px">${d.goal ? 'Super gemacht! Jede Minute extra macht dich noch stärker.' : `Noch ${Math.max(1, p.cfg.goal - mins)} Min. lesen oder spielen.`}</p>
      <div class="week">${week.map(w => `<div><div class="wd" style="background:${w.ok ? 'var(--flame)' : 'var(--surface2)'};${w.t ? 'outline:2px solid var(--primary);outline-offset:1px' : ''}">${w.ok ? '🔥' : ''}</div>${w.l}</div>`).join('')}</div></div></div>
    ${installHint()}
    <h2>Fächer</h2>
    <div class="subjects home">${(window.SUBJECTS || []).map(x => `<button class="subj" data-act="go" data-v="library" data-arg="${x.id}"><span class="se">${x.e}</span><span>${x.n}</span></button>`).join('')}</div>
    <h2>${nt.again ? 'Nochmal lesen & schneller werden' : 'Weiterlesen'}</h2>
    <button class="hero" style="width:100%;text-align:left" data-act="text" data-id="${nt.t.id}"><span class="e">${nt.t.emoji}</span><div><h3>${esc(nt.t.title)}</h3><p>${plural(nt.t.pages.length, 'kurze Seite', 'kurze Seiten')} · ca. ${Math.max(2, Math.round(wordCount(nt.t) / 40))} Min.</p></div><span style="margin-left:auto;font-size:30px">▶</span></button>
    <h2>Abenteuerkarte: ${esc(SERIES.title)}</h2>
    <div class="card map">${mapSVG(p, ser)}</div>
    <div class="grid2" style="margin-top:14px">
      <button class="card gcard" data-act="game" data-id="${gm.id}"><span class="e">${gm.e}</span><h3>Spiel des Tages</h3><p>${esc(gm.n)} · heute doppelte Münzen</p></button>
      <button class="card gcard" data-act="tab" data-v="collection"><span class="e ${p.egg && p.egg.sec >= p.egg.need ? 'egg wobble' : ''}">${p.egg ? '🥚' : '🛒'}</span><h3>${p.egg ? (p.egg.sec >= p.egg.need ? 'Dein Ei schlüpft!' : 'Dein Ei') : 'Lesewesen sammeln'}</h3><p>${p.egg ? (p.egg.sec >= p.egg.need ? 'Tippe hier, um es zu öffnen.' : `Noch ${Math.ceil((p.egg.need - p.egg.sec) / 60)} Min. lesen, dann schlüpft es.`) : `${p.creatures.length} von ${CREATURES.length} gesammelt. Hol dir ein Ei!`}</p></button>
    </div></div>`;
};
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const STANDALONE = window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
function installHint() {
  if (!IS_IOS || STANDALONE || DB.hideInstall) return '';
  return `<div class="card row" style="margin-top:14px;gap:12px;align-items:flex-start"><span style="font-size:30px">📲</span><div style="flex:1"><h3>Als App aufs iPhone</h3><p class="muted small" style="margin:4px 0 0">Tippe unten in Safari auf <b>Teilen</b> <span aria-hidden="true">⬆️</span> und dann auf <b>Zum Home-Bildschirm</b>. Dann startet Lesehelden wie eine echte App, im Vollbild und auch ohne Internet.</p></div><button class="iconbtn" style="width:36px;height:36px;font-size:16px;box-shadow:none;background:var(--surface2)" data-act="hideinstall" aria-label="Hinweis ausblenden">✕</button></div>`;
}
function mapSVG(p, ser) {
  const W = 680, H = 170, pts = ser.map((t, i) => [50 + i * (W - 100) / (ser.length - 1), i % 2 ? 50 : 120]);
  const path = pts.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join(' ');
  const cur = ser.findIndex(t => !(p.texts[t.id] && p.texts[t.id].done));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Abenteuerkarte"><path d="${path}" fill="none" stroke="#e5d9c2" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 18"/>
    ${ser.map((t, i) => {
      const done = p.texts[t.id] && p.texts[t.id].done, lock = isLocked(t, p), [x, y] = pts[i], isCur = i === cur;
      return `<g class="station" data-act="text" data-id="${t.id}" role="button" aria-label="${esc(t.title)}">${isCur ? `<circle cx="${x}" cy="${y}" r="38" fill="#6c4ee3" opacity=".18"><animate attributeName="r" values="30;40;30" dur="2s" repeatCount="indefinite"/></circle>` : ''}
      <circle cx="${x}" cy="${y}" r="29" fill="${done ? '#1fa463' : lock ? '#e9e2d4' : '#6c4ee3'}"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="26">${done ? '✅' : lock ? '🔒' : t.emoji}</text>
      <text x="${x}" y="${y + (i % 2 ? -40 : 50)}" text-anchor="middle" font-size="15" font-family="Lexend, sans-serif" fill="#6f6a7d">${SERIES.stations[i]}</text></g>`;
    }).join('')}</svg>`;
}

VIEWS.library = (m, f) => {
  const p = P(), subs = window.SUBJECTS || [];
  const sub = subs.some(x => x.id === f) ? f : f ? 'deutsch' : (DB.lastSub || 'deutsch');
  if (sub !== 'deutsch') f = 'all'; else f = f && f !== 'deutsch' ? f : 'all';
  DB.lastSub = sub;
  const lv = ['', 'leicht', 'mittel', 'schwerer'];
  const textCard = t => {
    const st = p.texts[t.id] || {}, lock = isLocked(t, p), att = (st.att || []).length;
    const best = att ? Math.max(...st.att.map(a => a.n ? a.q / a.n : 1)) : 0;
    return `<button class="card tcard${lock ? ' locked' : ''}" data-act="text" data-id="${t.id}"><span class="e">${lock ? '🔒' : t.emoji}</span><div style="min-width:0;flex:1"><h3>${esc(t.title)}</h3>
      <div class="meta"><span class="tag l${t.level || 1}">${lv[t.level || 1]}</span>${t.lang === 'en' ? '<span class="tag">🇬🇧 English</span>' : ''}<span>${plural(t.pages.length, 'Seite', 'Seiten')}</span>${att ? `<span class="stars">${'★'.repeat(Math.round(best * 3))}${'☆'.repeat(3 - Math.round(best * 3))}</span><span>✓ ${att}× gelesen</span>` : ''}</div></div></button>`;
  };
  const tabs = `<div class="subjects">${subs.map(x => `<button class="subj${x.id === sub ? ' on' : ''}" data-act="go" data-v="library" data-arg="${x.id}"><span class="se">${x.e}</span><span>${x.n}</span></button>`).join('')}</div>`;
  let body = '';
  if (sub === 'deutsch') {
    const filters = [['all', 'Alle'], ['series', '📖 Abenteuer'], ['story', '😄 Geschichten'], ['fact', '🔬 Sachtexte'], ['own', '✏️ Eigene']];
    let list = allTexts().filter(t => !t.subject || t.subject === 'deutsch');
    if (f === 'series') list = list.filter(t => t.series); else if (f === 'story') list = list.filter(t => t.type === 'story' && !t.series); else if (f !== 'all') list = list.filter(t => t.type === f);
    body = `<button class="card row" data-act="tab" data-v="games" style="width:100%;text-align:left;margin-bottom:14px"><span style="font-size:34px">🎮</span><div style="flex:1"><h3>Lese-Spiele</h3><div class="muted small">Blitzwörter, Silben-Baumeister, Stolpersätze und mehr</div></div><span style="font-size:22px">▶</span></button>
      <div class="chips">${filters.map(x => `<button class="chip${x[0] === f ? ' on' : ''}" data-act="go" data-v="library" data-arg="${x[0]}">${x[1]}</button>`).join('')}</div>
      <div class="stack" style="margin-top:6px">${list.length ? list.map(textCard).join('') : '<p class="muted center">Hier sind noch keine Texte. Eltern und Lehrkräfte können im Bereich „Ich“ eigene Texte hinzufügen.</p>'}</div>`;
  } else {
    const tps = TOPICS.filter(t => t.s === sub), texts = allTexts().filter(t => t.subject === sub);
    const sg = GAMES.filter(g => g.s === sub);
    body = `${sg.map(g => `<button class="card row" data-act="game" data-id="${g.id}" style="width:100%;text-align:left;margin-bottom:14px"><span style="font-size:34px">${g.e}</span><div style="flex:1"><h3>Spiel: ${esc(g.n)}</h3><div class="muted small">${esc(g.d)}</div></div><span style="font-size:22px">▶</span></button>`).join('')}<h2 style="margin-top:6px">Übungen</h2><div class="grid2 wide3">${tps.map(t => { const st = (p.topics || {})[t.id]; const pct = st && st.total ? Math.round(st.right / st.total * 100) : null;
      return `<button class="card gcard topic" data-act="topic" data-id="${t.id}"><span class="e">${t.e}</span><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p><span class="row" style="gap:6px;margin-top:auto;flex-wrap:wrap"><span class="tag">${lvlName(st ? st.lvl : 1)}</span>${pct !== null ? `<span class="tag ${pct >= 80 ? 'l1' : pct >= 50 ? 'l2' : 'l3'}">${pct} % richtig</span>` : ''}</span></button>`; }).join('')}</div>
      ${texts.length ? `<h2>Lesetexte</h2><div class="stack">${texts.map(textCard).join('')}</div>` : ''}`;
  }
  const cur = subs.find(x => x.id === sub);
  m.innerHTML = `<div class="wrap"><h1>Lernen</h1><p class="muted" style="margin-bottom:10px">${esc(cur ? cur.d : '')}. Tippe auf ein Wort, wenn du Hilfe brauchst.</p>${tabs}${body}</div>`;
};

// Vor dem Lesen: schwierige Wörter aufwärmen
VIEWS.intro = (m, id) => {
  const t = getText(id), p = P(), st = p.texts[id] || {};
  const seen = new Set(), hard = [], en = t.lang === 'en', G = window.EN_GLOSS || {};
  t.pages.forEach(pg => tokenize(pg).words.forEach(w => { const c = w.core, lc = c.toLowerCase(); if (!c || seen.has(lc)) return;
    if (en ? (c.length >= 4 && G[lc] && !/Name/.test(G[lc])) : (c.length >= 7 && silben(c).length >= 3)) { seen.add(lc); hard.push(c); } }));
  hard.sort((a, b) => en ? b.length - a.length : silben(b).length - silben(a).length || b.length - a.length);
  const warm = hard.slice(0, en ? 6 : 5);
  const back = t.subject && t.subject !== 'deutsch' ? `data-act="go" data-v="library" data-arg="${t.subject}"` : 'data-act="tab" data-v="library"';
  const att = st.att || [], bestW = att.reduce((a, x) => Math.max(a, x.wpm || 0), 0);
  m.innerHTML = `<div class="wrap"><div class="row"><button class="iconbtn" ${back} aria-label="Zurück">←</button></div>
    <div class="center" style="margin:6px 0 10px"><div style="font-size:76px">${t.emoji}</div><h1>${esc(t.title)}</h1>
    <p class="muted">${plural(t.pages.length, 'kurze Seite', 'kurze Seiten')} · ${wordCount(t)} Wörter${att.length ? ` · schon ${att.length}× gelesen` : ''}</p>
    ${bestW ? `<p class="pill" style="display:inline-flex">⚡ Dein Rekord: ${bestW} Wörter pro Minute</p>` : ''}</div>
    ${warm.length && en ? `<div class="card"><h3>🔥 Words to know: Wörter-Aufwärmen</h3><p class="muted small" style="margin:4px 0 12px">Diese englischen Wörter kommen gleich vor. Tippe sie an, hör sie dir an und sprich sie nach.</p>
      <div class="stack">${warm.map(w => `<button class="answer warm" data-w="${esc(w)}" data-en="1"><span><b lang="en">${esc(w)}</b> <span class="muted">= ${esc(G[w.toLowerCase()])}</span></span><span class="spk">🔊</span></button>`).join('')}</div></div>` : ''}
    ${warm.length && !en ? `<div class="card"><h3>🔥 Wörter-Aufwärmen</h3><p class="muted small" style="margin:4px 0 12px">Diese langen Wörter kommen gleich vor. Tippe sie an und lies sie Silbe für Silbe mit.</p>
      <div class="stack ${sylClass()}">${warm.map(w => `<button class="answer warm" data-w="${esc(w)}"><span>${sylHTML(w).html.replace(/<\/span><span/g, '</span><span class="dot muted">·</span><span')}</span><span class="spk">🔊</span></button>`).join('')}</div></div>` : ''}
    <button class="btn go big block" id="go" style="margin-top:18px">${att.length ? 'Nochmal lesen ⚡' : "Los geht's! 📖"}</button>
    ${att.length ? '<p class="muted small center">Wiederholtes Lesen macht dich flüssiger. Versuch, deinen Rekord zu knacken!</p>' : ''}</div>`;
  $$('.warm', m).forEach(b => b.onclick = () => { if (b.dataset.en) TTS.say(b.dataset.w, { lang: 'en', rate: .8 }); else speakSyllables(b.dataset.w); if (!b.classList.contains('right')) { b.classList.add('right'); SFX.play('tap'); } });
  $('#go', m).onclick = () => startReading(id);
};

// ---------- Lesen ----------
let R = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function startReading(id) {
  const t = getText(id);
  R = { t, page: 0, tok: t.pages.map(tokenize), selfSec: 0, selfWords: 0, counted: new Set(), heard: new Set(), paced: new Set(), pageStart: Date.now(), sent: 0, mode: null, mic: null, micPages: 0 };
  view('reader');
}
VIEWS.reader = (m) => {
  if (!R) { view('home'); return; }
  const p = P(), t = R.t, tok = R.tok[R.page], last = R.page === t.pages.length - 1;
  const micOK = p.cfg.mic && SR;
  m.innerHTML = `<div class="wrap">
    <div class="reader-top"><button class="iconbtn" id="close" aria-label="Schließen">✕</button><div class="progress"><i style="width:${(R.page + 1) / t.pages.length * 100}%"></i></div><span class="pill">${R.page + 1}/${t.pages.length}</span><button class="iconbtn" data-act="settings" aria-label="Leseeinstellungen">Aa</button></div>
    <div class="page ${sylClass()}${p.set.focus ? ' focus' : ''}${p.set.bg === 'dark' ? ' dark' : ''}" id="page" lang="${t.lang || 'de'}">${wordsHTML(tok, t.lang)}</div>
  </div>`;
  const dock = $('#dock'); dock.hidden = false;
  dock.innerHTML = `<div class="wrap"><div class="echo-hint" id="hint"></div>
    <div class="toolbar">
      <button class="tool" id="tRead"><span class="ti">🔊</span>Vorlesen</button>
      <button class="tool" id="tEcho"><span class="ti">🦜</span>Nachlesen</button>
      <button class="tool" id="tPace"><span class="ti">🐢</span>Mitlesen</button>
      <button class="tool${p.set.focus ? ' on' : ''}" id="tFocus"><span class="ti">🎯</span>Fokus</button>
      <button class="tool" id="tSyl"><span class="ti">🌈</span>${{ color: 'Farben', arc: 'Bögen', off: 'Silben aus' }[p.set.syl]}</button>
      ${micOK ? '<button class="tool" id="tMic"><span class="ti">🎤</span>Ich lese</button>' : ''}
    </div>
    <div class="nav"><button class="btn" id="prev" ${R.page === 0 ? 'disabled' : ''}>◀ Zurück</button><button class="btn ${last ? 'go' : 'primary'}" id="next">${last ? (t.questions && t.questions.length ? 'Fertig! Zum Quiz 🧠' : 'Fertig! 🎉') : 'Weiter ▶'}</button></div>
  </div>`;
  R.pageStart = R.pageStart || Date.now(); R.mode = null;
  const page = $('#page', m);
  setSentence(p.set.focus ? R.sent : -1);

  page.addEventListener('click', e => {
    const w = e.target.closest('.w'); if (!w) return;
    const i = +w.dataset.i, s = +w.dataset.s;
    if (p.set.focus && s !== R.sent && !R.mode) { R.sent = s; setSentence(s); SFX.play('tap'); return; }
    if (!R.mode) wordPop(w, tok.words[i].core, t.lang);
  });
  // Wischen zum Blättern
  let sx = null, sy0 = null;
  page.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy0 = e.touches[0].clientY; }, { passive: true });
  page.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy0; sx = null;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) { if (dx < 0) $('#next').click(); else if (R.page > 0) $('#prev').click(); }
  }, { passive: true });

  $('#close', m).onclick = () => { stopModes(); sheet(`<h2 style="margin-top:0">Lesen beenden?</h2><p class="muted">Dein Fortschritt bei diesem Text geht verloren. Gesammelte Lesezeit bleibt dir.</p><div class="nav"><button class="btn" onclick="closeSheet()">Weiterlesen</button><button class="btn orange" id="quit">Beenden</button></div>`, { mid: true }); $('#quit').onclick = () => { closeSheet(); R = null; view('library'); }; };
  $('#prev').onclick = () => { stopModes(); R.page--; R.sent = 0; R.pageStart = Date.now(); rerender(); };
  $('#next').onclick = () => {
    stopModes(); countPage();
    if (last) { finishReading(); return; }
    R.page++; R.sent = 0; R.pageStart = Date.now(); SFX.play('tap'); rerender();
  };
  $('#tRead').onclick = () => { if (R.mode === 'read') { stopModes(); return; } stopModes(); readAloud(); };
  $('#tEcho').onclick = () => { if (R.mode === 'echo') { stopModes(); return; } stopModes(); echo(0); };
  $('#tPace').onclick = () => { if (R.mode === 'pace') { stopModes(); return; } stopModes(); pacer(); };
  $('#tFocus').onclick = () => { p.set.focus = !p.set.focus; save(); stopModes(); rerender(); };
  $('#tSyl').onclick = () => { p.set.syl = { color: 'arc', arc: 'off', off: 'color' }[p.set.syl]; save(); stopModes(); rerender(); };
  if (micOK) $('#tMic').onclick = () => { if (R.mode === 'mic') { stopModes(); return; } stopModes(); micStart(); };
  showFocusNav();
  const key = e => { if (e.target.closest('input,textarea,select')) return; if (e.key === 'ArrowRight') $('#next').click(); if (e.key === 'ArrowLeft' && R.page > 0) $('#prev').click(); };
  addEventListener('keydown', key);
  cleanup = () => { removeEventListener('keydown', key); stopModes(); };
};
function setSentence(s) {
  $$('#page .w').forEach(w => w.classList.toggle('cur', +w.dataset.s === s));
}
function setTool(id) { $$('.tool').forEach(b => { if (b.id !== 'tFocus') b.classList.remove('on'); }); if (id) { const b = $('#' + id); if (b) b.classList.add('on'); } }
function hint(html) { const h = $('#hint'); if (h) h.innerHTML = html; }
function showFocusNav() {
  if (!P().set.focus || R.mode) { if (!R.mode) hint(''); return; }
  hint(`<div class="row" style="justify-content:center"><button class="btn sm" id="sPrev">◀ Satz</button><span class="muted small">Satz ${R.sent + 1} von ${R.tok[R.page].sentences.length}</span><button class="btn sm" id="sNext">Satz ▶</button></div>`);
  $('#sPrev').onclick = () => { R.sent = Math.max(0, R.sent - 1); setSentence(R.sent); showFocusNav(); };
  $('#sNext').onclick = () => { const n = R.tok[R.page].sentences.length; if (R.sent < n - 1) { R.sent++; setSentence(R.sent); showFocusNav(); } else $('#next').click(); };
}
function stopModes() {
  TTS.stop(); clearTimeout(R && R.paceT);
  if (R && R.mic) { R.mic.on = false; try { R.mic.rec.stop(); } catch (e) { } R.mic = null; }
  if (R) R.mode = null;
  $$('#page .w.speak').forEach(w => w.classList.remove('speak'));
  setTool(null); if (R) showFocusNav();
}
function sentenceText(tok, s) { return tok.sentences[s].map(i => tok.words[i].raw).join(' '); }
function hlWord(i) { $$('#page .w.speak').forEach(w => w.classList.remove('speak')); const w = $(`#page .w[data-i="${i}"]`); if (w) w.classList.add('speak'); }
function readAloud(from = 0) {
  const tok = R.tok[R.page]; R.mode = 'read'; setTool('tRead'); R.heard.add(R.page);
  hint('Hör gut zu und lies leise mit. 👀');
  const go = s => {
    if (R.mode !== 'read') return;
    if (s >= tok.sentences.length) { stopModes(); hint('Jetzt lies die Seite selbst einmal laut! 💪'); return; }
    if (P().set.focus) { R.sent = s; setSentence(s); }
    const idx = tok.sentences[s];
    TTS.say(sentenceText(tok, s), { lang: R.t.lang, onword: k => hlWord(idx[Math.min(k, idx.length - 1)]), onend: () => setTimeout(() => go(s + 1), 250) });
  };
  go(from);
}
function echo(s) {
  const tok = R.tok[R.page]; R.mode = 'echo'; setTool('tEcho'); R.heard.add(R.page);
  if (s >= tok.sentences.length) { stopModes(); hint('Toll nachgelesen! 🦜 Weiter geht’s.'); SFX.play('ok'); return; }
  $('#page').classList.add('focus'); R.sent = s; setSentence(s);
  const idx = tok.sentences[s];
  hint('🔊 Hör zu …');
  TTS.say(sentenceText(tok, s), { lang: R.t.lang,
    onword: k => hlWord(idx[Math.min(k, idx.length - 1)]),
    onend: () => {
      if (R.mode !== 'echo') return;
      $$('#page .w.speak').forEach(w => w.classList.remove('speak'));
      hint(`<div>Jetzt du! Lies den Satz laut nach.</div><button class="btn go sm" id="echoNext" style="margin-top:8px">✔ Gelesen${s < tok.sentences.length - 1 ? ' – nächster Satz' : ''}</button>`);
      $('#echoNext').onclick = () => { SFX.play('tap'); if (!P().set.focus) $('#page').classList.remove('focus'); echo(s + 1); };
    }
  });
}
function pacer() {
  const p = P(), tok = R.tok[R.page]; R.mode = 'pace'; setTool('tPace'); R.paced.add(R.page);
  let i = 0;
  const ui = () => hint(`<div class="row" style="justify-content:center"><button class="btn sm" id="pSl" aria-label="Langsamer">🐢 −</button><span class="pill">${p.set.pace} Wörter/Min.</span><button class="btn sm" id="pFa" aria-label="Schneller">🐇 +</button></div>`);
  ui();
  const bind = () => {
    $('#pSl').onclick = () => { p.set.pace = Math.max(20, p.set.pace - 10); save(); ui(); bind(); };
    $('#pFa').onclick = () => { p.set.pace = Math.min(200, p.set.pace + 10); save(); ui(); bind(); };
  };
  bind();
  const step = () => {
    if (R.mode !== 'pace') return;
    if (i >= tok.words.length) { stopModes(); hint('Geschafft! Willst du es etwas schneller versuchen? 🐇'); return; }
    hlWord(i); if (p.set.focus) { R.sent = tok.words[i].s; setSentence(R.sent); }
    const len = tok.words[i].core.length;
    const base = 60000 / p.set.pace; const ms = base * (0.6 + Math.min(len, 14) / 14 * 0.8) + (/[.!?]/.test(tok.words[i].post) ? base * .6 : /[,;:]/.test(tok.words[i].post) ? base * .3 : 0);
    i++; R.paceT = setTimeout(step, ms);
  };
  setTimeout(step, 600);
}
// Mikrofon: Das Kind liest laut, erkannte Wörter werden grün.
function micStart() {
  let rec; try { rec = new SR(); } catch (e) { toast('Spracherkennung ist hier nicht verfügbar.'); return; }
  rec.lang = R.t.lang === 'en' ? 'en-GB' : 'de-DE'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
  R.mode = 'mic'; setTool('tMic'); R.mic = { rec, on: true, p: R.mic ? R.mic.p : 0, p0: 0 };
  R.mic.p0 = R.mic.p;
  hint('👂 Ich höre zu! Lies die Seite laut vor.');
  rec.onresult = e => { let txt = ''; for (let i = 0; i < e.results.length; i++) txt += ' ' + e.results[i][0].transcript; micMatch(txt); };
  rec.onend = () => { if (R && R.mic && R.mic.on) { R.mic.p0 = R.mic.p; try { rec.start(); } catch (e) { } } };
  rec.onerror = e => { if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) { if (R && R.mic) R.mic.on = false; stopModes(); toast('Das Mikrofon ist nicht freigegeben. Bitte erlaube es im Browser.'); } };
  try { rec.start(); } catch (e) { stopModes(); }
}
function lev(a, b) {
  if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return m + n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const similar = (a, b) => a === b || (b.length >= 4 && lev(a, b) <= (b.length >= 8 ? 2 : 1)) || (b.length >= 6 && a.length >= 4 && b.startsWith(a.slice(0, -1)) && a.length >= b.length - 3);
function micMatch(txt) {
  if (!R || !R.mic) return;
  const W = R.tok[R.page].words, sp = txt.split(/\s+/).map(norm).filter(Boolean);
  let p = R.mic.p0;
  for (let i = 0; i < sp.length && p < W.length; i++) {
    for (let k = p; k < Math.min(W.length, p + 4); k++) {
      const target = norm(W[k].core); if (!target) { continue; }
      if (similar(sp[i], target) || (i + 1 < sp.length && similar(sp[i] + sp[i + 1], target) && ++i)) {
        for (let j = p; j < k; j++) { const el = $(`#page .w[data-i="${j}"]`); if (el && !el.classList.contains('ok')) el.classList.add('miss'); }
        const el = $(`#page .w[data-i="${k}"]`); if (el) { el.classList.remove('miss'); el.classList.add('ok'); }
        p = k + 1; break;
      }
    }
  }
  while (p < W.length && !norm(W[p].core)) p++;
  R.mic.p = Math.max(R.mic.p, p);
  if (R.mic.p >= W.length) {
    const ok = $$('#page .w.ok').length, pct = ok / W.length;
    stopModes();
    if (pct >= .75) {
      const p0 = P(); p0.flags.mic = true; R.micPages++; save(); SFX.play('win'); confetti(30);
      hint(`🎤 Super vorgelesen! ${ok} von ${W.length} Wörtern erkannt.${pct < 1 ? ' Die orange markierten Wörter kannst du antippen und üben.' : ''}`);
      checkBadges();
    } else { hint('Gut gemacht! Ein paar Wörter habe ich nicht verstanden. Tipp sie an und versuch es nochmal. 💪'); SFX.play('ok'); }
  }
}
function countPage() {
  const pg = R.page; if (R.counted.has(pg) || R.heard.has(pg) || R.paced.has(pg)) return;
  const n = R.tok[pg].words.length, secs = (Date.now() - R.pageStart) / 1000;
  if (secs < 2.5) return; // zu schnell weitergeblättert
  R.counted.add(pg); R.selfSec += Math.min(secs, n * 4); R.selfWords += n;
}
function finishReading() {
  const t = R.t;
  if (t.questions && t.questions.length) { R.quiz = { i: 0, correct: 0, tries: 0, order: shuffle(t.questions.map((q, i) => i)) }; view('quiz'); }
  else view('result');
}

// ---------- Quiz ----------
VIEWS.quiz = (m) => {
  if (!R || !R.quiz) { view('home'); return; }
  const t = R.t, Q = R.quiz, q = t.questions[Q.order[Q.i]];
  const answers = Q.cur && Q.cur.i === Q.i ? Q.cur.a : shuffle(q.a.map((a, k) => ({ a, k })));
  Q.cur = { i: Q.i, a: answers, first: true, tries: 0 };
  if (Q.i === 0) { FB.reset(); Q.wrongQ = []; }
  m.innerHTML = `<div class="wrap"><div class="reader-top"><span class="pill">🧠 Frage ${Q.i + 1} von ${t.questions.length}</span><div class="progress"><i style="width:${Q.i / t.questions.length * 100}%;background:var(--primary)"></i></div></div>
    <div class="page ${sylClass()}${P().set.bg === 'dark' ? ' dark' : ''}" style="min-height:0" id="qtext">${textHTML(q.q)}</div>
    <div class="row" style="justify-content:center;margin:10px 0 10px"><button class="btn sm" id="qsay">🔊 Frage vorlesen</button><button class="btn sm" id="look">📖 Im Text nachsehen</button></div>
    ${buddyHTML(Q.i === 0 ? 'Jetzt zeig, was du verstanden hast!' : 'Lies die Frage in Ruhe.')}
    <div class="stack ${sylClass()}" id="ans">${answers.map((x, j) => `<button class="answer" data-k="${x.k}"><span>${textHTML(x.a)}</span><span class="spk" data-j="${j}" aria-label="Antwort vorlesen">🔊</span></button>`).join('')}</div>
    <button class="btn primary big block" id="qnext" hidden style="margin-top:14px">${Q.i + 1 >= t.questions.length ? 'Fertig! 🎉' : 'Nächste Frage ▶'}</button></div>`;
  const goNext = () => { TTS.stop(); Q.i++; Q.cur = null; if (Q.i >= t.questions.length) view('result'); else rerender(); };
  $('#qnext', m).onclick = goNext;
  if (P().cfg.autoRead) setTimeout(() => { if (CUR === 'quiz') TTS.say(q.q, { quiet: true }); }, 300);
  $('#qsay', m).onclick = () => TTS.say(q.q);
  $('#qtext', m).onclick = e => { const w = e.target.closest('.w'); if (w) wordPop(w, w.textContent.replace(/[^\p{L}\d-]/gu, '')); };
  $('#look', m).onclick = () => {
    const s = sheet(`<div class="row"><h2 style="margin:0">Nachsehen</h2><span class="spacer"></span><button class="iconbtn" onclick="closeSheet()" aria-label="Schließen">✕</button></div><p class="muted small">Suche die Stelle im Text, die zur Frage passt.</p>
      <div class="stack">${t.pages.map(pg => `<div class="page ${sylClass()}" style="min-height:0;padding:16px 18px;font-size:calc(var(--r-size)*.85)">${textHTML(pg)}</div>`).join('')}</div>`);
    s.addEventListener('click', e => { const w = e.target.closest('.w'); if (w) wordPop(w, w.textContent.replace(/[^\p{L}\d-]/gu, '')); });
  };
  $$('.answer', m).forEach(b => b.onclick = e => {
    if (e.target.closest('.spk')) { TTS.say(answers[+e.target.closest('.spk').dataset.j].a); return; }
    if (Q.cur.done || b.classList.contains('right') || b.classList.contains('wrong')) return;
    const r = b.getBoundingClientRect();
    if (+b.dataset.k === 0) {
      b.classList.add('right'); SFX.play('ok'); Q.cur.done = true;
      if (Q.cur.first) { Q.correct++; floaty('+3 ⭐', r.right - 60, r.top); }
      $$('.answer', m).forEach(x => { if (x !== b) x.classList.add('dim'); });
      const msg = FB.right(Q.cur.first);
      const qi = Q.i;
      buddy(msg, 'ok', { then: () => { if (!Q.cur || Q.cur.i !== qi || !Q.cur.first) return; setTimeout(() => { if (CUR === 'quiz' && Q.cur && Q.cur.i === qi && Q.cur.done) goNext(); }, 500); } });
      $('#qnext', m).hidden = false;
    } else {
      b.classList.add('wrong'); SFX.play('bad'); Q.cur.first = false; Q.cur.tries++;
      if (Q.cur.tries >= 2) {
        Q.cur.done = true; Q.wrongQ.push(q.q);
        const c = $$('.answer', m).find(x => +x.dataset.k === 0); if (c) c.classList.add('right');
        $$('.answer', m).forEach(x => { if (x !== c) x.classList.add('dim'); });
        buddy('Schau mal, das ist die richtige Antwort: ' + q.a[0] + '. Lies die Stelle im Text ruhig noch einmal nach.', 'bad');
        $('#qnext', m).hidden = false;
      } else buddy(FB.wrong() + ' Tipp: Tippe auf „Im Text nachsehen“. Dort steht die Antwort.', 'bad');
    }
  });
};

// ---------- Ergebnis ----------
VIEWS.result = (m) => {
  if (!R) { view('home'); return; }
  const p = P(), t = R.t, st = p.texts[t.id] = p.texts[t.id] || { att: [] }; st.att = st.att || [];
  const nq = t.questions ? t.questions.length : 0, cq = R.quiz ? R.quiz.correct : 0;
  let wpm = R.selfSec >= 10 && R.selfWords >= 15 ? Math.round(R.selfWords / (R.selfSec / 60)) : 0;
  const skimmed = wpm > 260; if (skimmed) wpm = 0;
  const prevBest = st.att.reduce((a, x) => Math.max(a, x.wpm || 0), 0), lastW = [...st.att].reverse().find(x => x.wpm);
  const faster = wpm && lastW && wpm > lastW.wpm;
  const first = !st.done, perfect = nq && cq === nq;
  let stars = skimmed ? 3 : 10 + cq * 3 + (perfect ? 3 : 0) + (faster ? 5 : 0) + (R.micPages ? 2 * R.micPages : 0);
  let coins = skimmed ? 1 : 5 + cq + (faster ? 3 : 0) + (first ? 3 : 0);
  st.att.push({ d: Date.now(), wpm, q: cq, n: nq }); st.done = true; if (perfect) st.perfect = true;
  if (faster) p.flags.faster = true;
  day(p).texts++;
  if (!R.rewarded) { R.rewarded = true; award(stars, coins); } else { stars = 0; coins = 0; }
  const msg = skimmed ? 'Das ging aber schnell!' : perfect ? 'Alles richtig verstanden! Du bist ein echtes Lese-Ass.' : cq >= nq / 2 ? 'Toll gelesen! Du wirst immer besser.' : 'Gut, dass du drangeblieben bist!';
  const good = [], better = [], pages = t.pages.length;
  if (!skimmed) good.push(`Du hast alle ${pages} Seiten von „${t.title}“ gelesen.`);
  if (perfect) good.push('Du hast alle Fragen beim ersten Versuch richtig beantwortet. Du hast den Text super verstanden!');
  else if (nq && cq) good.push(`${cq} von ${nq} Fragen hast du beim ersten Versuch richtig beantwortet.`);
  if (faster) good.push(`Du liest jetzt ${wpm - lastW.wpm} Wörter pro Minute schneller als beim letzten Mal.`);
  if (R.micPages) good.push(`Du hast ${plural(R.micPages, 'Seite', 'Seiten')} laut ins Mikrofon gelesen.`);
  if (R.counted.size >= pages / 2 && !skimmed) good.push('Du hast die meisten Seiten selbst gelesen. Genau so wirst du flüssiger!');
  if (!good.length) good.push('Du hast den Text bis zum Ende geschafft.');
  if (skimmed) better.push('Lies jede Seite in Ruhe und Wort für Wort. Dann verstehst du mehr und bekommst mehr Sterne.');
  if (nq && cq < nq) better.push('Lies die Fragen ganz genau und schau im Text nach. Die Antwort steht fast immer im Text.');
  if (R.heard.size >= pages && !skimmed) better.push('Versuch beim nächsten Mal, ein paar Seiten selbst laut zu lesen, bevor du sie dir vorlesen lässt.');
  if (wpm && lastW && !faster) better.push('Lies den Text noch einmal. Mit jedem Mal wirst du flüssiger.');
  if (!lastW && wpm) better.push('Lies den Text an einem anderen Tag noch einmal und schau, ob du schneller wirst.');
  m.innerHTML = `<div class="wrap center"><div class="result-e">${perfect ? '🏆' : '🎉'}</div><h1>Geschafft!</h1><p class="qbox" style="margin:8px 0">${esc(msg)}</p>
    <div class="reward"><span class="pill">⭐ +${stars}</span><span class="pill">🪙 +${coins}</span>${nq ? `<span class="pill">🧠 ${cq}/${nq}</span>` : ''}</div>
    ${wpm ? `<div class="card" style="text-align:left"><h3>⚡ Dein Lesetempo</h3><p style="margin:6px 0 0;font-size:20px"><b>${wpm}</b> Wörter pro Minute</p>
      ${lastW ? `<p class="muted" style="margin:4px 0 0">${faster ? `Letztes Mal waren es ${lastW.wpm}. Du bist <b style="color:var(--ok)">${wpm - lastW.wpm} schneller</b> geworden! 🚀` : `Letztes Mal waren es ${lastW.wpm}. Lies den Text nochmal, dann wirst du flüssiger!`}</p>` : '<p class="muted small" style="margin:4px 0 0">Lies den Text an einem anderen Tag nochmal. Du wirst sehen, wie du schneller wirst!</p>'}
      ${prevBest && wpm > prevBest ? '<p style="margin:6px 0 0;font-weight:600;color:var(--primary)">🏅 Neuer Rekord!</p>' : ''}</div>` : ''}
    <div style="text-align:left;margin-top:12px">${fbCardHTML(good, better)}</div>
    <div class="stack" style="margin-top:18px"><button class="btn go big block" id="again">🔁 Nochmal lesen und schneller werden</button><button class="btn primary block" id="nextT">📖 Nächster Text</button><button class="btn block" data-act="tab" data-v="home">🏠 Zur Startseite</button></div></div>`;
  confetti(perfect ? 90 : 50); SFX.play('win');
  speakFb(msg, good, better);
  $('#again', m).onclick = () => startReading(t.id);
  $('#nextT', m).onclick = () => { const sub = t.subject && t.subject !== 'deutsch' ? t.subject : null; R = null; if (sub) view('library', sub); else view('intro', nextText(p).t.id); };
  save();
};

// ---------- Lernspiele ----------
const GAMES = [
  { id: 'blitz', e: '⚡', n: 'Blitzwörter', d: 'Ein Wort blitzt kurz auf. Welches war es? Trainiert schnelles Erkennen.', how: 'Schau genau hin! Gleich blitzt ein Wort ganz kurz auf. Tippe dann auf das Wort, das du gesehen hast.' },
  { id: 'silben', e: '🧱', n: 'Silben-Baumeister', d: 'Setze die Silben in der richtigen Reihenfolge zusammen.', how: 'Tippe die Silben in der richtigen Reihenfolge an, damit ein Wort entsteht. Mit dem Lautsprecher kannst du dir das Wort anhören.' },
  { id: 'stolper', e: '🪨', n: 'Stolpersätze', d: 'Finde das Wort, das nicht in den Satz passt.', how: 'In jedem Satz hat sich ein Wort versteckt, das nicht hineinpasst. Lies genau und tippe es an!' },
  { id: 'wahr', e: '🤔', n: 'Stimmt oder Quatsch?', d: 'Lies schnell und entscheide: Stimmt das oder ist es Quatsch?', how: 'Du hast eine Minute Zeit. Lies jeden Satz und entscheide: Stimmt das, oder ist es Quatsch?' },
  { id: 'trenner', e: '✂️', n: 'Wörter-Trenner', d: 'Alle Wörter kleben zusammen! Trenne sie wieder.', how: 'Die Wörter kleben aneinander. Tippe zwischen die Buchstaben, um die Wörter zu trennen. Dann tippe auf Prüfen.' }
];
VIEWS.games = (m) => {
  const p = P();
  const card = g => { const s = p.games[g.id] || {}; return `<button class="card gcard" data-act="game" data-id="${g.id}"><span class="e">${g.e}</span><h3>${g.n}</h3><p>${g.d}</p>${s.best ? `<span class="tag" style="align-self:flex-start">🏅 Rekord: ${s.best}</span>` : ''}</button>`; };
  m.innerHTML = `<div class="wrap"><h1>Lernspiele</h1><p class="muted">Kurze Runden von 1 bis 2 Minuten. Perfekt für zwischendurch!</p>
    ${(window.SUBJECTS || [{ id: 'deutsch', e: '📖', n: 'Deutsch' }]).map(sb => { const gs = GAMES.filter(g => (g.s || 'deutsch') === sb.id); return gs.length ? `<h2 class="gsub">${sb.e} ${esc(sb.n)}</h2><div class="grid2 wide3">${gs.map(card).join('')}</div>` : ''; }).join('')}</div>`;
};
VIEWS.game = (m, id) => {
  const g = GAMES.find(x => x.id === id);
  m.innerHTML = `<div class="wrap"><div class="row"><button class="iconbtn" data-act="tab" data-v="games" aria-label="Zurück">←</button></div>
    <div class="center"><div style="font-size:80px">${g.e}</div><h1>${g.n}</h1><p class="qbox" style="margin:12px 0">${esc(g.how)}</p>
    <div class="row" style="justify-content:center"><button class="btn" data-act="say" data-say="${esc(g.how)}">🔊 Erklär es mir</button><button class="btn go big" id="start">Start ▶</button></div></div></div>`;
  $('#start', m).onclick = () => { SFX.play('tap'); GAMEPLAY[id](m, g); };
};
function gameHead(g, extra = '') { return `<div class="reader-top"><button class="iconbtn" id="gq" aria-label="Beenden">✕</button><span class="pill">${g.e} ${g.n}</span><span class="spacer"></span>${extra}</div>`; }
function bindQuit(m) { const b = $('#gq', m); if (b) b.onclick = () => view('games'); }
const GAME_TIPS = {
  blitz: 'Schau genau auf den Anfang und das Ende des Wortes. Dort unterscheiden sich die Wörter meistens.',
  silben: 'Sprich das Wort langsam und klatsche dabei die Silben. Welche Silbe hörst du zuerst?',
  stolper: 'Lies den Satz ganz langsam bis zum Ende. Frag dich bei jedem Wort: Passt das hier hinein?',
  wahr: 'Lies jeden Satz bis zum Punkt, bevor du entscheidest. Genau lesen ist wichtiger als schnell sein.',
  trenner: 'Lies die Buchstaben halblaut vor. Sobald du ein Wort erkennst, setze einen Strich.'
};
function gameEnd(g, score, max, note = '', extra = {}) {
  const p = P(), s = p.games[g.id] = p.games[g.id] || { plays: 0, best: 0 };
  s.plays++; const rec = score > (s.best || 0); s.best = Math.max(s.best || 0, score); day(p).games++;
  const f = max ? score / max : 0;
  let stars = Math.round(f * 10) + 2, coins = Math.round(f * 4) + 1;
  const daily = GAMES[(new Date().getDate()) % GAMES.length].id === g.id && !day(p).daily;
  if (daily) { coins *= 2; day(p).daily = true; }
  award(stars, coins);
  const m = $('#main');
  const good = [], better = [];
  good.push(max ? `Du hast ${score} von ${max} Punkten geschafft.` : `Du hast ${score} Punkte geschafft.`);
  if (rec && s.plays > 1) good.push('Das ist dein neuer Rekord!');
  if (extra.good) good.push(...extra.good);
  if (f >= .9) good.push('Fast alles richtig. Super konzentriert!');
  if (extra.better) better.push(...extra.better);
  if (f < .8) better.push(GAME_TIPS[g.id]);
  if (f >= .8 && !extra.better) better.push('Spiel noch eine Runde und versuch, deinen Rekord zu knacken!');
  const head = f >= .8 ? 'Wahnsinn!' : f >= .5 ? 'Super gemacht!' : 'Gut geübt!';
  m.innerHTML = `<div class="wrap center"><div class="result-e">${f >= .8 ? '🏆' : f >= .5 ? '🎉' : '💪'}</div><h1>${f >= .8 ? 'Wahnsinn!' : f >= .5 ? 'Super gemacht!' : 'Gut geübt!'}</h1>
    <p class="score">${score} ${max ? 'von ' + max : 'Punkte'}</p>${note ? `<p class="muted">${note}</p>` : ''}${rec && s.plays > 1 ? '<p style="font-weight:600;color:var(--primary)">🏅 Neuer Rekord!</p>' : ''}
    <div class="reward"><span class="pill">⭐ +${stars}</span><span class="pill">🪙 +${coins}${daily ? ' (Spiel des Tages!)' : ''}</span></div>
    <div style="text-align:left">${fbCardHTML(good, better)}</div>
    <div class="stack" style="margin-top:14px"><button class="btn go big block" id="again">🔁 Nochmal spielen</button><button class="btn block" data-act="tab" data-v="games">🎮 Andere Spiele</button></div></div>`;
  confetti(f >= .5 ? 50 : 20); SFX.play('win');
  speakFb(head, good, better);
  $('#again', m).onclick = () => GAMEPLAY[g.id](m, g);
  save();
}
const GAMEPLAY = {};

GAMEPLAY.blitz = (m, g) => {
  const p = P(), st = p.games.blitz = p.games.blitz || { plays: 0, best: 0 }; st.ms = st.ms || 1000;
  const N = 10; let i = 0, score = 0;
  const groups = shuffle(BLITZ).slice(0, N);
  const round = () => {
    if (CUR !== 'game') return;
    if (i >= N) { gameEnd(g, score, N, `Anzeigezeit zuletzt: ${(st.ms / 1000).toFixed(2).replace('.', ',')} Sekunden`); return; }
    const grp = groups[i], target = pick(grp);
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}<div class="flash" id="fl">+</div><div class="opts" id="opts"></div>
      <p class="muted small center" style="margin-top:14px">Anzeigezeit: ${(st.ms / 1000).toFixed(2).replace('.', ',')} s · richtig: ${score}</p></div>`;
    bindQuit(m);
    const fl = $('#fl', m);
    setTimeout(() => { if (!fl.isConnected) return; fl.textContent = target; setTimeout(() => {
      if (!fl.isConnected) return; fl.textContent = '✱✱✱✱✱';
      $('#opts', m).innerHTML = shuffle(grp).map(w => `<button class="opt" data-w="${esc(w)}">${esc(w)}</button>`).join('');
      $$('.opt', m).forEach(b => b.onclick = () => {
        if ($('.opt.right', m)) return;
        const ok = b.dataset.w === target; const r = b.getBoundingClientRect();
        if (ok) { b.classList.add('right'); score++; SFX.play('ok'); floaty('+1', r.left + r.width / 2, r.top); st.ms = Math.max(200, Math.round(st.ms * .88)); }
        else { b.classList.add('wrong'); SFX.play('bad'); $$('.opt', m).forEach(x => { if (x.dataset.w === target) x.classList.add('right'); }); st.ms = Math.min(2000, Math.round(st.ms * 1.18)); }
        fl.textContent = target; save(); i++; setTimeout(round, ok ? 800 : 1500);
      });
    }, st.ms); }, 700);
  };
  round();
};

GAMEPLAY.silben = (m, g) => {
  const N = 8; let i = 0, score = 0;
  const words = shuffle(SILBEN).slice(0, N);
  const round = () => {
    if (i >= N) { gameEnd(g, score, N, 'Punkte gibt es für Wörter ohne Fehler.'); return; }
    const syl = words[i].split('|'), word = syl.join('');
    let tiles = shuffle(syl.map((s, k) => ({ s, k }))); let tries = 0;
    while (tiles.every((x, k) => x.k === k) && tries++ < 10) tiles = shuffle(tiles);
    let pos = 0, err = false;
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}<div class="slots" id="slots">${syl.map(() => '<span class="slot">&nbsp;</span>').join('')}</div>
      <div class="tiles">${tiles.map((x, j) => `<button class="tile" data-j="${j}">${esc(x.s)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:20px"><button class="btn" id="hear">🔊 Wort anhören</button></div></div>`;
    bindQuit(m);
    $('#hear', m).onclick = () => TTS.say(word, { rate: .75 });
    $$('.tile', m).forEach(b => b.onclick = () => {
      const x = tiles[+b.dataset.j];
      if (x.s === syl[pos] ) {
        const sl = $$('.slot', m)[pos]; sl.textContent = x.s; sl.classList.add('f', pos % 2 ? 'b' : 'a'); b.classList.add('used'); pos++; SFX.play('tap');
        if (pos === syl.length) { if (!err) score++; SFX.play('ok'); TTS.say(word, { rate: .8 }); i++; setTimeout(round, 1300); }
      } else { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); SFX.play('bad'); err = true; }
    });
  };
  round();
};

GAMEPLAY.stolper = (m, g) => {
  const N = 8; let i = 0, score = 0; const t0 = Date.now();
  const items = shuffle(STOLPER).slice(0, N);
  const round = () => {
    if (i >= N) { gameEnd(g, score, N, `Zeit: ${Math.round((Date.now() - t0) / 1000)} Sekunden`); return; }
    const [s, bad] = items[i]; const toks = s.split(' '); let err = false;
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}<p class="center muted">Welches Wort passt nicht in den Satz?</p>
      <div class="sent ${sylClass()}">${toks.map((w, j) => { const m2 = /^(.*?)([.,!?]*)$/.exec(w); return `<span class="tw" data-j="${j}" data-c="${esc(m2[1])}">${sylHTML(m2[1]).html}</span>${esc(m2[2])}`; }).join(' ')}</div></div>`;
    bindQuit(m);
    $$('.tw', m).forEach(b => b.onclick = () => {
      if ($('.tw.right', m)) return;
      if (b.dataset.c === bad) {
        b.classList.add('right'); b.style.textDecoration = 'line-through'; SFX.play('ok'); if (!err) score++;
        const fixed = toks.filter(w => w.replace(/[.,!?]/g, '') !== bad).join(' ');
        setTimeout(() => { $('.sent', m).innerHTML = textHTML(fixed); $('.sent', m).insertAdjacentHTML('beforebegin', '<p class="center" style="color:var(--ok);font-weight:600">Richtig! So heißt der Satz:</p>'); }, 700);
        i++; setTimeout(round, 2600);
      } else { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); SFX.play('bad'); err = true; }
    });
  };
  round();
};

GAMEPLAY.wahr = (m, g) => {
  const T = 60; let left = T, score = 0, wrong = 0, streak = 0;
  const pool1 = shuffle(WAHR.filter(x => x[2] === 1)), pool2 = shuffle(WAHR.filter(x => x[2] === 2));
  let cur = null;
  m.innerHTML = `<div class="wrap">${gameHead(g, '<span class="pill" id="sc">✅ 0</span>')}<div class="timer"><i id="tm" style="width:100%"></i></div>
    <div class="sent ${sylClass()}" id="ws" style="min-height:150px;display:grid;place-items:center"></div>
    <div class="grid2" style="margin-top:16px"><button class="btn go big" id="yes">👍 Stimmt</button><button class="btn orange big" id="no">👎 Quatsch</button></div>
    <p class="muted small center" style="margin-top:12px">Tipp: Tippe auf ein Wort, wenn du es nicht lesen kannst.</p></div>`;
  bindQuit(m);
  const next = () => {
    const pool = score >= 6 && pool2.length ? pool2 : (pool1.length ? pool1 : pool2);
    if (!pool.length) { pool1.push(...shuffle(WAHR.filter(x => x[2] === 1))); }
    cur = (score >= 6 && pool2.length ? pool2 : pool1).shift();
    $('#ws', m).innerHTML = `<div>${textHTML(cur[0])}</div>`;
  };
  $('#ws', m).onclick = e => { const w = e.target.closest('.w'); if (w) wordPop(w, w.textContent.replace(/[^\p{L}\d-]/gu, '')); };
  const answer = v => {
    if (left <= 0 || !cur) return;
    const ws = $('#ws', m);
    if (v === cur[1]) { score++; streak++; SFX.play('ok'); ws.style.background = 'var(--ok-soft)'; }
    else { wrong++; streak = 0; SFX.play('bad'); ws.style.background = 'var(--bad-soft)'; }
    $('#sc', m).textContent = '✅ ' + score;
    setTimeout(() => { if (ws.isConnected) ws.style.background = ''; }, 300);
    next();
  };
  $('#yes', m).onclick = () => answer(true); $('#no', m).onclick = () => answer(false);
  next();
  const iv = setInterval(() => {
    if (!$('#tm')) { clearInterval(iv); return; }
    left--; $('#tm').style.width = (left / T * 100) + '%';
    if (left <= 0) { clearInterval(iv); gameEnd(g, score, Math.max(15, score), `${wrong ? plural(wrong, 'Fehler', 'Fehler') : 'Kein einziger Fehler!'} In 60 Sekunden ${plural(score, 'Satz', 'Sätze')} richtig.`); }
  }, 1000);
  cleanup = () => clearInterval(iv);
};

GAMEPLAY.trenner = (m, g) => {
  const N = 6; let i = 0, score = 0;
  const items = shuffle(TRENNER).slice(0, N);
  const round = () => {
    if (i >= N) { gameEnd(g, score, N, 'Punkte gibt es für Sätze, die beim ersten Prüfen stimmen.'); return; }
    const sentence = items[i], words = sentence.replace(/[.,!?]/g, '').split(' ');
    const letters = words.join('').toUpperCase().split('');
    const truth = new Set(); let acc = 0; words.slice(0, -1).forEach(w => { acc += w.length; truth.add(acc); });
    const on = new Set(); let err = false;
    const draw = () => {
      $('#lt', m).innerHTML = letters.map((c, k) => `${k ? `<span class="gap${on.has(k) ? ' on' : ''}" data-k="${k}" role="button" aria-label="Trennen"></span>` : ''}<span class="lt">${esc(c)}</span>`).join('');
      $$('.gap', m).forEach(b => b.onclick = () => { const k = +b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); SFX.play('tap'); draw(); });
    };
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}<p class="center muted">Tippe zwischen die Buchstaben, um die Wörter zu trennen.</p>
      <div class="letters" id="lt"></div><p class="center muted small" id="fb" style="min-height:22px"></p>
      <div class="nav"><button class="btn" id="hear">🔊 Satz anhören</button><button class="btn go" id="chk">Prüfen ✔</button></div></div>`;
    bindQuit(m); draw();
    $('#hear', m).onclick = () => TTS.say(sentence, { rate: .8 });
    $('#chk', m).onclick = () => {
      const okAll = on.size === truth.size && [...truth].every(k => on.has(k));
      if (okAll) {
        SFX.play('ok'); if (!err) score++;
        $('#lt', m).innerHTML = `<div class="${sylClass()}">${textHTML(sentence)}</div>`; $('#fb', m).textContent = 'Richtig getrennt! 🎉'; TTS.say(sentence, { rate: .85 });
        i++; setTimeout(round, 2200);
      } else {
        err = true; SFX.play('bad');
        const wrongOn = [...on].filter(k => !truth.has(k)); wrongOn.forEach(k => on.delete(k));
        const miss = [...truth].find(k => !on.has(k));
        draw(); if (miss !== undefined && !wrongOn.length) { const el = $(`.gap[data-k="${miss}"]`, m); if (el) el.classList.add('hint'); }
        $('#fb', m).textContent = wrongOn.length ? 'Ein paar Trennstriche waren falsch. Ich habe sie entfernt.' : 'Fast! Der orange Strich zeigt dir eine Stelle, an der noch getrennt werden muss.';
      }
    };
  };
  round();
};

// ---------- Sammlung und Shop ----------
const HATS = [{ e: '🎀', p: 15, n: 'Schleife' }, { e: '🧢', p: 20, n: 'Kappe' }, { e: '🌸', p: 20, n: 'Blüte' }, { e: '🎩', p: 35, n: 'Zylinder' }, { e: '🎓', p: 50, n: 'Doktorhut' }, { e: '👑', p: 80, n: 'Krone' }];
const EGG_PRICE = 30;
VIEWS.collection = (m) => {
  const p = P(), ready = p.egg && p.egg.sec >= p.egg.need;
  m.innerHTML = `<div class="wrap"><div class="row"><h1>Sammlung</h1><span class="spacer"></span><span class="pill">🪙 ${p.coins}</span></div>
    <div class="card center" style="margin-top:14px">${p.egg ? `<button id="egg" class="egg ${ready ? 'wobble' : ''}" aria-label="Ei">🥚</button>
      <h3>${ready ? 'Dein Ei ist bereit! Tippe 3-mal darauf!' : 'Dein Ei wird ausgebrütet …'}</h3>
      ${ready ? '' : `<div class="lvlbar" style="margin:10px auto;max-width:280px"><i style="width:${p.egg.sec / p.egg.need * 100}%;background:var(--accent)"></i></div><p class="muted small">Noch ${Math.ceil((p.egg.need - p.egg.sec) / 60)} Min. lesen oder spielen, dann schlüpft dein Lesewesen.</p>`}`
      : `<div style="font-size:60px">🥚</div><h3>Hol dir ein Überraschungs-Ei!</h3><p class="muted small">Es schlüpft, nachdem du 5 Minuten gelesen oder gespielt hast. Welches Lesewesen wohl drin ist?</p>
      <button class="btn orange" id="buyegg" ${p.coins < EGG_PRICE ? 'disabled' : ''}>Ei kaufen für ${EGG_PRICE} 🪙</button>${p.coins < EGG_PRICE ? `<p class="muted small">Dir fehlen noch ${EGG_PRICE - p.coins} 🪙. Lies einen Text, dann klappt es!</p>` : ''}`}</div>
    <h2>Deine Lesewesen (${p.creatures.length}/${CREATURES.length})</h2>
    <div class="coll">${CREATURES.map(c => { const has = p.creatures.includes(c.id); return `<div class="cr r${c.r}${has ? '' : ' no'}" title="${has ? esc(c.n) : '???'}">${has ? c.e : '❔'}<small>${has ? esc(c.n) : '???'}</small></div>`; }).join('')}</div>
    <p class="muted small">Blauer Rand = selten, goldener Rand = sehr selten.</p>
    <h2>Shop: Hüte für deinen Begleiter</h2>
    <div class="stack">${HATS.map(h => { const own = p.hats.includes(h.e), on = p.hat === h.e; return `<div class="card shopitem"><span class="e">${h.e}</span><div style="flex:1"><b>${h.n}</b><div class="muted small">${own ? (on ? 'Trägst du gerade' : 'Gehört dir') : h.p + ' 🪙'}</div></div>
      <button class="btn sm ${own ? '' : 'orange'}" data-hat="${h.e}" ${!own && p.coins < h.p ? 'disabled' : ''}>${own ? (on ? 'Absetzen' : 'Aufsetzen') : 'Kaufen'}</button></div>`; }).join('')}</div></div>`;
  const be = $('#buyegg', m);
  if (be) be.onclick = () => { p.coins -= EGG_PRICE; p.egg = { sec: 0, need: 300, taps: 0 }; save(); SFX.play('coin'); toast('🥚 Ei gekauft! Jetzt lesen, damit es schlüpft.'); rerender(); };
  const egg = $('#egg', m);
  if (egg && ready) egg.onclick = () => {
    p.egg.taps = (p.egg.taps || 0) + 1; SFX.play('pop'); egg.classList.remove('crack'); void egg.offsetWidth; egg.classList.add('crack');
    if (p.egg.taps >= 3) hatch();
  };
  $$('[data-hat]', m).forEach(b => b.onclick = () => {
    const h = HATS.find(x => x.e === b.dataset.hat);
    if (!p.hats.includes(h.e)) { if (p.coins < h.p) return; p.coins -= h.p; p.hats.push(h.e); p.hat = h.e; SFX.play('coin'); toast(`${h.e} Gekauft und aufgesetzt!`); }
    else p.hat = p.hat === h.e ? '' : h.e;
    save(); rerender();
  });
};
function hatch() {
  const p = P();
  const left = CREATURES.filter(c => !p.creatures.includes(c.id));
  let c;
  if (left.length) { const w = left.map(x => x.r === 1 ? 6 : x.r === 2 ? 3 : 1); let r = Math.random() * w.reduce((a, b) => a + b, 0); c = left.find((x, k) => (r -= w[k]) < 0) || left[0]; p.creatures.push(c.id); }
  else c = pick(CREATURES);
  p.egg = null; save(); confetti(80); SFX.play('level');
  sheet(`<div class="hatch">${c.e}</div><h2 style="margin:4px 0">${esc(c.n)} ist geschlüpft!</h2><p class="muted">${['', 'Ein neues Lesewesen für deine Sammlung.', 'Wow, ein seltenes Lesewesen!', 'Unglaublich, ein sehr seltenes Lesewesen!'][c.r]}</p><button class="btn primary block" id="hok">Super!</button>`, { mid: true });
  TTS.say(`${c.n} ist geschlüpft!`, { quiet: true });
  $('#hok').onclick = () => { closeSheet(); rerender(); checkBadges(); };
}

// ---------- Ich (Profil) ----------
VIEWS.me = (m) => {
  const p = P(), li = levelInfo(p.stars);
  const bestW = Object.values(p.texts).reduce((a, t) => Math.max(a, ...(t.att || []).map(x => x.wpm || 0)), 0);
  m.innerHTML = `<div class="wrap"><div class="center" style="margin-top:20px">${avatarHTML(p, 'xl').replace('class="avatar xl"', 'class="avatar xl" style="margin:0 auto"')}<h1 style="margin-top:10px">${esc(p.name)}</h1><p class="muted" style="margin:4px 0">Level ${li.lvl} · ${esc(li.title)}</p>
    <div class="lvlbar" style="max-width:300px;margin:6px auto"><i style="width:${li.cur / li.need * 100}%"></i></div><p class="muted small">Noch ${li.need - li.cur} ⭐ bis zum nächsten Level</p></div>
    <div class="grid2" style="margin-top:10px">
      <div class="card center"><div style="font-size:26px">📚</div><b style="font-size:22px">${doneCount(p)}</b><div class="muted small">Texte gelesen</div></div>
      <div class="card center"><div style="font-size:26px">⏱️</div><b style="font-size:22px">${fmtMin(totalSec(p))}</b><div class="muted small">trainiert</div></div>
      <div class="card center"><div style="font-size:26px">🔥</div><b style="font-size:22px">${p.streak.best || 0}</b><div class="muted small">längste Serie (Tage)</div></div>
      <div class="card center"><div style="font-size:26px">⚡</div><b style="font-size:22px">${bestW || '–'}</b><div class="muted small">Rekord (Wörter/Min.)</div></div></div>
    <h2>Abzeichen (${Object.keys(p.badges).length}/${BADGES.length})</h2>
    <div class="grid3">${BADGES.map(b => `<div class="card badge${p.badges[b.id] ? '' : ' no'}"><div class="e">${b.e}</div><b>${b.n}</b><small>${b.d}</small></div>`).join('')}</div>
    <h2>Einstellungen</h2>
    <div class="stack"><button class="btn block" id="avatar">😊 Begleiter ändern</button><button class="btn block" data-act="settings">🔤 Schrift, Silben und Vorlesen</button>
      <button class="btn block" id="sound">${p.set.sound ? '🔊 Töne an' : '🔇 Töne aus'}</button>
      <button class="btn block" id="switch">👥 Profil wechseln</button><button class="btn block" id="parent">👩‍🏫 Für Eltern und Lehrkräfte</button></div>
    <p class="muted small center" style="margin-top:24px">Lesehelden · Alle Daten bleiben auf diesem Gerät.</p></div>`;
  $('#avatar', m).onclick = () => {
    const s = sheet(`<h2 style="margin-top:0">Wähle deinen Begleiter</h2><div class="avgrid">${AVATARS.map(a => `<button data-a="${a}" class="${a === p.avatar ? 'on' : ''}">${a}</button>`).join('')}</div><button class="btn block" style="margin-top:14px" onclick="closeSheet()">Fertig</button>`);
    $$('[data-a]', s).forEach(b => b.onclick = () => { p.avatar = b.dataset.a; save(); closeSheet(); rerender(); SFX.play('tap'); });
  };
  $('#sound', m).onclick = () => { p.set.sound = !p.set.sound; save(); rerender(); };
  $('#switch', m).onclick = () => view('profiles');
  $('#parent', m).onclick = parentGate;
};

// ---------- Leseeinstellungen (Blatt) ----------
function readSettings() {
  const p = P(), s = p.set;
  const html = () => `<div class="row"><h2 style="margin:0">Leseeinstellungen</h2><span class="spacer"></span><button class="iconbtn" id="sx" aria-label="Schließen">✕</button></div>
    <div class="page ${'syl-' + s.syl}${s.bg === 'dark' ? ' dark' : ''}" style="min-height:0;margin-top:12px">${textHTML('Der Rabe Kolja fliegt zur Bücherei.')}</div>
    <div class="field"><span class="lbl">Schrift</span><div class="seg">${FONTS.map(f => `<button data-font="${f.id}" class="${s.font === f.id ? 'on' : ''}" style="font-family:${f.css}">${f.id}</button>`).join('')}</div></div>
    <div class="field"><label for="r1">Schriftgröße</label><input id="r1" type="range" min="18" max="44" step="1" value="${s.size}"></div>
    <div class="field"><label for="r2">Abstand zwischen Buchstaben</label><input id="r2" type="range" min="0" max="0.16" step="0.01" value="${s.ls}"></div>
    <div class="field"><label for="r3">Abstand zwischen Wörtern</label><input id="r3" type="range" min="0" max="0.7" step="0.02" value="${s.ws}"></div>
    <div class="field"><label for="r4">Zeilenabstand</label><input id="r4" type="range" min="1.4" max="2.6" step="0.05" value="${s.lh}"></div>
    <div class="field"><span class="lbl">Silben zeigen</span><div class="seg">${[['color', 'Farben'], ['arc', 'Bögen'], ['off', 'Aus']].map(x => `<button data-syl="${x[0]}" class="${s.syl === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div></div>
    <div class="field"><span class="lbl">Silbenfarben</span><div class="swatches">${SYLC.map((c, k) => `<button class="sw${s.sylc === k ? ' on' : ''}" data-sylc="${k}" style="background:linear-gradient(135deg,${c[0]} 50%,${c[1]} 50%)" aria-label="Farbpaar ${k + 1}"></button>`).join('')}</div></div>
    <div class="field"><span class="lbl">Hintergrund</span><div class="swatches">${Object.entries(BGS).map(([k, c]) => `<button class="sw${s.bg === k ? ' on' : ''}" data-bg="${k}" style="background:${c}" aria-label="${k}"></button>`).join('')}</div></div>
    <div class="field"><label for="r5">Vorlese-Tempo</label><input id="r5" type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}"></div>
    ${TTS.voices.length > 1 ? `<div class="field"><label for="vc">Stimme</label><select id="vc" class="inp">${TTS.voices.map(v => `<option value="${esc(v.voiceURI)}" ${TTS.voice() === v ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>` : ''}
    ${TTS.en.length > 1 ? `<div class="field"><label for="vcen">Englische Stimme</label><select id="vcen" class="inp">${TTS.en.map(v => `<option value="${esc(v.voiceURI)}" ${TTS.voice('en') === v ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>` : ''}
    ${TTS.ok() ? '' : '<p class="muted small">Dieser Browser kann leider nicht vorlesen.</p>'}
    <button class="btn block" id="ttest">🔊 Probe hören</button><button class="btn primary block" id="sdone" style="margin-top:10px">Fertig</button>`;
  const sh = sheet(html(), { onclose: () => { if (CUR === 'reader' || CUR === 'quiz') rerender(); } });
  const bind = () => {
    const up = () => { save(); applySettings(); sh.innerHTML = html(); bind(); };
    $('#sx', sh).onclick = $('#sdone', sh).onclick = () => { closeSheet(); if (CUR === 'reader' || CUR === 'quiz') rerender(); };
    $$('[data-font]', sh).forEach(b => b.onclick = () => { s.font = b.dataset.font; up(); });
    $$('[data-syl]', sh).forEach(b => b.onclick = () => { s.syl = b.dataset.syl; up(); });
    $$('[data-sylc]', sh).forEach(b => b.onclick = () => { s.sylc = +b.dataset.sylc; up(); });
    $$('[data-bg]', sh).forEach(b => b.onclick = () => { s.bg = b.dataset.bg; up(); });
    [['r1', 'size'], ['r2', 'ls'], ['r3', 'ws'], ['r4', 'lh'], ['r5', 'rate']].forEach(([id, k]) => { $('#' + id, sh).oninput = e => { s[k] = +e.target.value; save(); applySettings(); }; });
    const vc = $('#vc', sh); if (vc) vc.onchange = () => { s.voice = vc.value; save(); };
    const vcen = $('#vcen', sh); if (vcen) vcen.onchange = () => { s.voiceEn = vcen.value; save(); TTS.say('Hello! Let us read together.', { lang: 'en' }); };
    $('#ttest', sh).onclick = () => TTS.say('Der Rabe Kolja fliegt zur Bücherei.');
  };
  bind();
}

// ---------- Eltern- und Lehrkräftebereich ----------
function parentGate() {
  const a = 3 + rnd(7), b = 3 + rnd(7);
  const s = sheet(`<h2 style="margin-top:0">Für Erwachsene</h2><p class="muted">Bitte löse die Aufgabe, um fortzufahren.</p><p style="font-size:26px;font-weight:600">${a} × ${b} = ?</p>
    <input class="inp" id="pg" inputmode="numeric" autocomplete="off" aria-label="Ergebnis"><div class="nav" style="margin-top:12px"><button class="btn" onclick="closeSheet()">Abbrechen</button><button class="btn primary" id="pgo">Weiter</button></div>`, { mid: true });
  const i = $('#pg', s); i.focus();
  const go = () => { if (+i.value === a * b) { closeSheet(); view('parent'); } else { i.value = ''; toast('Leider falsch.'); } };
  $('#pgo', s).onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); };
}
VIEWS.parent = (m) => {
  const p = P(), c = p.cfg;
  const days = []; for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = dkey(d); days.push({ l: d.getDate() + '.', sec: (p.days[key] || {}).sec || 0, goal: (p.days[key] || {}).goal }); }
  const maxS = Math.max(c.goal * 60, ...days.map(d => d.sec));
  const rows = allTexts().filter(t => p.texts[t.id] && (p.texts[t.id].att || []).length).map(t => {
    const att = p.texts[t.id].att, ws = att.filter(a => a.wpm).map(a => a.wpm), q = att.reduce((s, a) => s + a.q, 0), n = att.reduce((s, a) => s + a.n, 0);
    return `<tr><td>${t.emoji} ${esc(t.title)}</td><td class="n">${att.length}</td><td class="n">${ws.length ? ws[0] : '–'}</td><td class="n">${ws.length ? ws[ws.length - 1] : '–'}</td><td class="n">${n ? Math.round(q / n * 100) + ' %' : '–'}</td></tr>`;
  }).join('');
  const allQ = Object.values(p.texts).flatMap(t => t.att || []), qq = allQ.reduce((s, a) => s + a.q, 0), qn = allQ.reduce((s, a) => s + a.n, 0);
  const sw = (id, on, t, d) => `<div class="toggle"><div class="t">${t}<small>${d}</small></div><button class="switch${on ? ' on' : ''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${t}"></button></div>`;
  m.innerHTML = `<div class="wrap"><div class="row"><button class="iconbtn" data-act="tab" data-v="me" aria-label="Zurück">←</button><h1>Eltern & Lehrkräfte</h1></div>
    <p class="muted">Profil: <b>${esc(p.name)}</b></p>
    <h2>Fortschritt</h2>
    <div class="card"><h3>Trainingszeit der letzten 14 Tage</h3><div class="bars">${days.map(d => `<div class="b"><i class="${d.goal ? 'goal' : ''}" style="height:${d.sec / maxS * 100}%" title="${Math.round(d.sec / 60)} Min."></i><span>${d.l}</span></div>`).join('')}</div>
      <p class="muted small">Grün = Tagesziel erreicht. Gesamt: ${fmtMin(totalSec(p))} · ${doneCount(p)} Texte · Quiz: ${qn ? Math.round(qq / qn * 100) + ' % richtig' : 'noch keine Fragen'}</p></div>
    <div class="card" style="margin-top:12px;overflow-x:auto"><h3>Lesetempo pro Text</h3><p class="muted small">Wörter pro Minute auf den Seiten, die das Kind selbst gelesen hat (ohne Vorlesen). Am aussagekräftigsten, wenn das Kind laut liest. Steigt der Wert beim wiederholten Lesen, wird das Lesen flüssiger.</p>
      ${rows ? `<table class="t"><tr><th>Text</th><th>Mal</th><th>Erstes</th><th>Letztes</th><th>Quiz</th></tr>${rows}</table>` : '<p class="muted">Noch keine Texte gelesen.</p>'}</div>
    <div class="card" style="margin-top:12px;overflow-x:auto"><h3>Übungen in den Fächern</h3><p class="muted small">Anteil der Aufgaben, die beim ersten Versuch richtig gelöst wurden. Die Stufe passt sich automatisch an.</p>
      ${(() => { const r = TOPICS.filter(t => p.topics && p.topics[t.id] && p.topics[t.id].plays).map(t => { const st = p.topics[t.id]; return `<tr><td>${t.e} ${esc(t.n)}</td><td class="n">${st.plays}</td><td class="n">${lvlName(st.lvl).replace('Stufe ', '')}</td><td class="n">${st.total ? Math.round(st.right / st.total * 100) + ' %' : '–'}</td></tr>`; }).join(''); return r ? `<table class="t"><tr><th>Thema</th><th>Runden</th><th>Stufe</th><th>Richtig</th></tr>${r}</table>` : '<p class="muted">Noch keine Übungen gemacht.</p>'; })()}</div>
    <h2>Einstellungen für ${esc(p.name)}</h2>
    <div class="card"><div class="field" style="margin-top:0"><span class="lbl">Tagesziel</span><div class="seg">${[5, 10, 15, 20].map(v => `<button data-goal="${v}" class="${c.goal === v ? 'on' : ''}">${v} Min.</button>`).join('')}</div></div>
      <div class="field"><span class="lbl">Bewegungspause nach</span><div class="seg">${[[0, 'aus'], [8, '8 Min.'], [10, '10 Min.'], [15, '15 Min.']].map(v => `<button data-pause="${v[0]}" class="${c.pause === v[0] ? 'on' : ''}">${v[1]}</button>`).join('')}</div></div>
      ${sw('swMic', c.mic, 'Mikrofon-Modus „Ich lese“', SR ? 'Das Kind liest laut vor, erkannte Wörter werden grün markiert. Hinweis: Die Spracherkennung des Browsers schickt die Audiodaten an den Anbieter des Browsers (z. B. Google oder Apple). Nur mit Einverständnis der Eltern einschalten.' : 'Dieser Browser unterstützt keine Spracherkennung (am besten klappt es mit Chrome oder Safari).')}
      ${sw('swFb', c.fbVoice !== false, 'Lob und Tipps vorlesen', 'Der Lese-Begleiter sagt laut, was gut geklappt hat und was das Kind noch besser machen kann.')}
      ${sw('swAuto', !!c.autoRead, 'Aufgaben automatisch vorlesen', 'Fragen und Aufgaben werden sofort vorgelesen. Zum Lesetraining besser aus: Dann liest das Kind zuerst selbst und kann bei Bedarf auf 🔊 tippen.')}
      ${sw('swSound', p.set.sound, 'Töne', 'Kurze Klänge bei richtigen Antworten und Belohnungen.')}</div>
    <h2>Eigene Texte</h2>
    <div class="card"><p class="muted small" style="margin-top:0">Fügen Sie eigene Texte hinzu, zum Beispiel aus dem Unterricht. Die App teilt sie automatisch in kurze Seiten und zeigt die Silben. Die Texte stehen allen Profilen auf diesem Gerät zur Verfügung.</p>
      <div class="stack">${DB.custom.map(t => `<div class="row"><span style="flex:1">✏️ ${esc(t.title)} <span class="muted small">(${plural(t.pages.length, 'Seite', 'Seiten')}${t.questions.length ? ', ' + plural(t.questions.length, 'Frage', 'Fragen') : ''})</span></span><button class="btn sm" data-del="${t.id}">Löschen</button></div>`).join('') || '<p class="muted small">Noch keine eigenen Texte.</p>'}
      <button class="btn block" id="addT">➕ Text hinzufügen</button></div></div>
    <h2>Profile und Daten</h2>
    <div class="stack"><button class="btn block" id="exp">💾 Sicherung herunterladen</button><label class="btn block" style="cursor:pointer">📂 Sicherung laden<input type="file" id="imp" accept="application/json,.json" hidden></label>
      <button class="btn block" id="ren">✏️ Namen ändern</button><button class="btn block" id="delP" style="color:var(--bad)">🗑️ Profil von ${esc(p.name)} löschen</button></div>
    <h2>So hilft die App beim Lesenlernen</h2>
    <div class="card small" style="line-height:1.55">
      <p style="margin-top:0"><b>Kurze Häppchen:</b> Jede Seite hat nur zwei bis vier Sätze. Das hilft Kindern, die sich schwer lange konzentrieren können. Nach einigen Minuten schlägt die App eine Bewegungspause vor.</p>
      <p><b>Silben sichtbar machen:</b> Farbige Silben oder Silbenbögen helfen, lange Wörter in lesbare Teile zu zerlegen. Ein Tipp auf ein Wort zeigt es groß in Silben und liest es vor.</p>
      <p><b>Vorlesen, Nachlesen, Mitlesen:</b> Beim Vorlesen hört das Kind ein flüssiges Vorbild und liest mit den Augen mit. Beim Nachlesen liest es jeden Satz direkt danach selbst. Beim Mitlesen läuft eine Markierung im gewählten Tempo durch den Text.</p>
      <p><b>Wiederholtes Lesen:</b> Denselben Text mehrmals zu lesen, gilt als eine der wirksamsten Methoden für mehr Leseflüssigkeit. Die App misst das Tempo und belohnt jede Verbesserung.</p>
      <p><b>Verstehen:</b> Nach jedem Text gibt es Fragen. Das Kind darf im Text nachsehen. So lernt es, gezielt Informationen zu suchen.</p>
      <p><b>Spiele für die Wortebene:</b> Blitzwörter trainieren das schnelle Erkennen, der Silben-Baumeister die Silbenstruktur, Stolpersätze und „Stimmt oder Quatsch?“ das sinnentnehmende Lesen.</p>
      <p style="margin-bottom:0"><b>Ihre Rolle:</b> Am wirksamsten ist es, wenn ein Erwachsener zuhört, lobt und bei Fehlern ruhig hilft. Regelmäßig 10 bis 15 Minuten am Tag bringen mehr als selten lange Einheiten. Bei einer ausgeprägten Lese-Rechtschreib-Schwäche ersetzt die App keine Förderung durch Fachleute.</p></div>
  </div>`;
  $$('[data-goal]', m).forEach(b => b.onclick = () => { c.goal = +b.dataset.goal; save(); rerender(); });
  $$('[data-pause]', m).forEach(b => b.onclick = () => { c.pause = +b.dataset.pause; sessionSec = 0; save(); rerender(); });
  $('#swMic', m).onclick = () => { if (!SR) { toast('Dieser Browser unterstützt keine Spracherkennung.'); return; } c.mic = !c.mic; save(); rerender(); };
  $('#swSound', m).onclick = () => { p.set.sound = !p.set.sound; save(); rerender(); };
  $('#swFb', m).onclick = () => { c.fbVoice = c.fbVoice === false; save(); rerender(); };
  $('#swAuto', m).onclick = () => { c.autoRead = !c.autoRead; save(); rerender(); };
  $$('[data-del]', m).forEach(b => b.onclick = () => { const t = DB.custom.find(x => x.id === b.dataset.del); if (t && confirm(`„${t.title}“ löschen?`)) { DB.custom = DB.custom.filter(x => x !== t); save(); rerender(); } });
  $('#addT', m).onclick = addTextSheet;
  $('#exp', m).onclick = () => {
    const blob = new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `lesehelden-sicherung-${today()}.json`; document.body.appendChild(a); a.click(); a.remove();
  };
  $('#imp', m).onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => {
      try { const d = JSON.parse(r.result); if (!d || !d.profiles) throw 0; if (!confirm('Die Sicherung ersetzt alle Daten auf diesem Gerät. Fortfahren?')) return; localStorage.setItem(KEY, JSON.stringify(d)); loadDB(); if (!P()) DB.current = Object.keys(DB.profiles)[0]; save(); applySettings(); toast('Sicherung geladen.'); view('home'); }
      catch (err) { toast('Diese Datei ist keine gültige Sicherung.'); }
    }; r.readAsText(f);
  };
  $('#ren', m).onclick = () => { const n = prompt('Neuer Name:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 20); save(); rerender(); } };
  $('#delP', m).onclick = () => {
    if (!confirm(`Profil von ${p.name} mit allen Fortschritten löschen? Das kann nicht rückgängig gemacht werden.`)) return;
    delete DB.profiles[p.id]; DB.current = Object.keys(DB.profiles)[0] || null; save();
    if (DB.current) { applySettings(); view('profiles'); } else view('onboard');
  };
};
// Eigener Text: automatisch in Seiten mit ca. 35 Wörtern teilen
function splitPages(text) {
  const sents = text.replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]+[„“”"»«'’)]*|[^.!?…]+$/g) || [];
  const pages = []; let cur = '';
  sents.forEach(s => { s = s.trim(); if (!s) return; const n = (cur + ' ' + s).trim().split(' ').length; if (cur && n > 38) { pages.push(cur); cur = s; } else cur = (cur + ' ' + s).trim(); });
  if (cur) pages.push(cur); return pages;
}
function addTextSheet() {
  const s = sheet(`<h2 style="margin-top:0">Eigenen Text hinzufügen</h2>
    <div class="field"><label for="tt">Titel</label><input class="inp" id="tt" maxlength="60"></div>
    <div class="field"><span class="lbl">Schwierigkeit</span><div class="seg" id="tl">${[1, 2, 3].map(v => `<button data-l="${v}" class="${v === 1 ? 'on' : ''}">${['', 'leicht', 'mittel', 'schwerer'][v]}</button>`).join('')}</div></div>
    <div class="field"><label for="tx">Text</label><textarea class="inp" id="tx" placeholder="Text hier einfügen. Kurze Sätze sind am besten."></textarea></div>
    <div class="field"><label for="tq">Fragen (freiwillig)</label><textarea class="inp" id="tq" style="min-height:100px" placeholder="Eine Frage pro Zeile: Frage | richtige Antwort | falsche Antwort | falsche Antwort&#10;Wie heißt der Hund? | Bello | Max | Rex"></textarea></div>
    <div class="nav"><button class="btn" onclick="closeSheet()">Abbrechen</button><button class="btn primary" id="tsave">Speichern</button></div>`);
  let lvl = 1;
  $$('[data-l]', s).forEach(b => b.onclick = () => { lvl = +b.dataset.l; $$('[data-l]', s).forEach(x => x.classList.toggle('on', x === b)); });
  $('#tsave', s).onclick = () => {
    const title = $('#tt', s).value.trim(), pages = splitPages($('#tx', s).value);
    if (!title || !pages.length) { toast('Bitte Titel und Text eingeben.'); return; }
    const questions = $('#tq', s).value.split('\n').map(l => l.split('|').map(x => x.trim()).filter(Boolean)).filter(x => x.length >= 3).map(x => ({ q: x[0], a: x.slice(1, 5) }));
    DB.custom.push({ id: 'u' + Date.now().toString(36), title, level: lvl, pages, questions }); save(); closeSheet(); toast('Text gespeichert.'); rerender();
  };
}

// ---------- Start ----------
function boot() {
  loadDB(); TTS.init();
  if (!P()) { const ids = Object.keys(DB.profiles); DB.current = ids[0] || null; }
  if (!P()) { view('onboard'); return; }
  applySettings();
  if (Object.keys(DB.profiles).length > 1) view('profiles'); else view('home');
  setTimeout(checkBadges, 1500);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); TTS.stop(); } });
addEventListener('DOMContentLoaded', boot);
