// Zauberlehrling – die App: Speicher, Vorlesen, Ansichten, Aufgaben-Runner, Belohnungen
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Aktuelles Fach und seine Kapitel
const SUBJECTS = window.SUBJECTS;
let SUBJ = SUBJECTS[0], CH = SUBJ.chapters;
function setSubject(id) { const s = SUBJECTS.find(x => x.id === id && x.ready); if (!s) return false; SUBJ = s; CH = s.chapters; DB.subj = id; save(); return true; }
// Kapitel über alle Fächer finden (für Belohnungen in der Garderobe)
function chapterRef(id) { for (const s of SUBJECTS) { const k = (s.chapters || []).findIndex(c => c.id === id); if (k >= 0) return { s, k, c: s.chapters[k] }; } return null; }

// ---------- Speicher ----------
const KEY = 'zauberlehrling-v1';
const FRESH = () => ({ name: '', crystals: 0, xp: 0, ch: {}, owned: ['hat_blue', 'robe_blue', 'wand_basic'], wear: { hat: 'hat_blue', robe: 'robe_blue', wand: 'wand_basic', pet: null },
  mist: [], skills: {}, day: '', streak: 0, subj: 'mathe', seen: {}, done: {}, set: { sound: true, auto: false, rate: 1, voice: '', unlockAll: false }, log: {} });
let DB;
try { DB = Object.assign(FRESH(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { DB = FRESH(); }
DB.set = Object.assign(FRESH().set, DB.set || {});
if (!DB.set.rateV2) { DB.set.rate = 1; DB.set.rateV2 = true; } // neues Grundtempo für die natürlicheren Stimmen
// Umzug aus der ersten Version (nur Mathe): Prolog und Epilog gehören jetzt zum Fach Mathe
if (DB.prolog) { DB.seen.mathe = true; delete DB.prolog; }
if (DB.epilog) { DB.done.mathe = true; delete DB.epilog; }
if (DB.subj) { const s0 = SUBJECTS.find(x => x.id === DB.subj && x.ready); if (s0) { SUBJ = s0; CH = s0.chapters; } }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } };
const chs = id => (DB.ch[id] = DB.ch[id] || { learn: false, lvl: 1, best: 0, plays: 0, right: 0, total: 0, boss: false, bossTries: 0 });
const today = () => new Date().toISOString().slice(0, 10);
const nameOf = () => DB.name || 'Fips';
const N = t => String(t).replace(/\{N\}/g, nameOf());

// ---------- Töne ----------
const SFX = {
  ctx: null,
  play(type) {
    if (!DB.set.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx; if (c.state === 'suspended') c.resume();
      const seq = { ok: [[660, 0], [880, .09]], bad: [[260, 0], [200, .12]], coin: [[988, 0], [1319, .07]], tap: [[600, 0]], swap: [[500, 0], [700, .06]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]], magic: [[784, 0], [988, .07], [1175, .14], [1568, .21]], hit: [[180, 0], [120, .08]], level: [[392, 0], [523, .12], [659, .24], [784, .36], [1047, .5], [1319, .64]], blubb: [[220, 0], [180, .1], [240, .2]] }[type] || [[440, 0]];
      seq.forEach(([f, t]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type === 'bad' || type === 'blubb' || type === 'hit' ? 'triangle' : 'sine'; o.frequency.value = f;
        const s = c.currentTime + t;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(type === 'bad' ? .12 : .15, s + .015); g.gain.exponentialRampToValueAtTime(0.0001, s + .22);
        o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + .24);
      });
    } catch (e) { }
  }
};

// ---------- Vorlesen ----------
function speakable(text) {
  let t = String(text).replace(/<[^>]+>/g, ' ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ' ');
  t = t.replace(/\((\+|−|-)(\d+)\)/g, (m, s, d) => (s === '+' ? ' plus ' : ' minus ') + d)
    .replace(/(\d)\.(\d{3})/g, '$1$2')
    .replace(/[(\[]\s*(?=[\d−+(\[?]|[a-c]\s|[a-c]\))/g, ' Klammer auf ').replace(/(?<=[\d?)\]]|\b[a-c])\s*[)\]]/g, ' Klammer zu ')
    .replace(/(^|[\s(\[])\?/g, '$1 Lücke ').replace(/·/g, ' mal ').replace(/(\d)\s+:\s+(\d)/g, '$1 geteilt durch $2')
    .replace(/≠/g, ' ist nicht gleich ').replace(/\s=\s/g, ' gleich ').replace(/=/g, ' gleich ').replace(/[−]/g, ' minus ').replace(/(^|\s)-(\s|\d)/g, '$1 minus $2').replace(/\+/g, ' plus ')
    .replace(/\bz\. ?B\./g, 'zum Beispiel').replace(/°C/g, ' Grad').replace(/\s+/g, ' ').trim();
  return t;
}
// Stimmen bewerten: natürliche (neuronale) Stimmen zuerst, Roboter- und Effektstimmen nie automatisch
const ROBOT_VOICES = /eSpeak|Compact|Eddy|Flo\b|Grandma|Grandpa|Oma|Opa|Reed|Rocko|Sandy|Shelley|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Fred|Kathy/i;
function voiceScore(v) {
  let sc = 0; const n = v.name || '';
  if (/Natural|Neural|Online/i.test(n)) sc += 100;       // z. B. Microsoft Katja Online (Natural) in Edge
  if (/Premium/i.test(n)) sc += 90;                       // Apple: geladene Premium-Stimmen
  if (/Enhanced|Erweitert|Verbessert/i.test(n)) sc += 80; // Apple: erweiterte Stimmen
  if (/Google/i.test(n)) sc += 55;                        // Chrome/Android: Google Deutsch
  if (/Anna|Petra|Helena|Katja|Marlene|Vicki|Hedda|Seraphina|Amala|Conrad|Killian|Florian|Louisa|Martin|Markus|Yannick/i.test(n)) sc += 30;
  if (/^de-DE/i.test(v.lang)) sc += 10;
  if (ROBOT_VOICES.test(n)) sc -= 200;
  return sc;
}
const voiceQuality = v => { const sc = voiceScore(v); return sc >= 80 ? 'natürlich' : sc >= 40 ? 'gut' : sc < 0 ? 'Roboter' : 'einfach'; };
const TTS = {
  voices: [], token: 0, listeners: [],
  ok() { return 'speechSynthesis' in window; },
  init() { if (!this.ok()) return; const load = () => { this.voices = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)); this.listeners.forEach(f => f()); }; load(); speechSynthesis.onvoiceschanged = load; },
  // gewählte Stimme aus den Einstellungen, sonst die beste vorhandene
  voice() { const vs = this.voices; return vs.find(v => v.voiceURI === DB.set.voice) || vs[0] || null; },
  stop() { this.token++; try { speechSynthesis.cancel(); } catch (e) { } },
  // spricht mehrere Texte nacheinander, Satz für Satz (klingt natürlicher und ist stabiler auf dem iPhone)
  seq(texts, opts = {}) {
    if (!this.ok()) return; this.stop(); const my = this.token;
    const items = []; texts.filter(Boolean).forEach(t => speakable(t).replace(/([.!?:])\s+(?=[A-ZÄÖÜ„"\d])/g, '$1\n').split('\n').forEach(x => x.trim() && items.push(x.trim())));
    let k = 0;
    const next = () => {
      if (my !== this.token || k >= items.length) return;
      const text = items[k++], u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE';
      const v = opts.voice || this.voice(); if (v) { u.voice = v; u.lang = v.lang; }
      const natural = v && voiceScore(v) >= 80;
      // natürliche Stimmen klingen im normalen Tempo am besten, einfache Stimmen etwas langsamer
      u.rate = (DB.set.rate || 1) * (natural ? 1 : .92); u.pitch = 1;
      // nach einem Satz eine kurze Atempause, nach Fragen und Ausrufen etwas länger
      const pause = /[?!]$/.test(text) ? 380 : /[.:]$/.test(text) ? 300 : 160;
      u.onend = () => setTimeout(next, pause); u.onerror = () => setTimeout(next, 120);
      this.u = u; try { speechSynthesis.resume(); } catch (e) { } speechSynthesis.speak(u);
    };
    next();
    if (!this.hinted && this.voices.length && voiceScore(this.voice()) < 80 && !DB.set.voiceHint) { this.hinted = true; DB.set.voiceHint = true; save(); setTimeout(() => toast('🔊 Tipp: Unter ⚙️ Einstellungen findest du eine natürlichere Stimme.', 4000), 1500); }
  }
};
TTS.init();
const say = (...t) => TTS.seq(t);

// ---------- Toast, Funkeln ----------
function toast(msg, ms = 2600) {
  let box = document.getElementById('toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  while (box.children.length >= 2) box.firstChild.remove(); // höchstens zwei Hinweise gleichzeitig
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = msg; box.appendChild(d);
  requestAnimationFrame(() => d.classList.add('on')); setTimeout(() => { d.classList.remove('on'); setTimeout(() => d.remove(), 400); }, ms);
}
function sparkle(el, n = 14, chars = ['✨', '⭐', '💫', '🌟']) {
  if (!el) return; const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'spark'; s.textContent = pick(chars);
    s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 30 + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
  }
}

// ---------- Belohnungen ----------
const ITEMS = [
  { id: 'hat_blue', c: 'hat', n: 'Blauer Hut', col: '#3b5bdb', p: 0 },
  { id: 'hat_purple', c: 'hat', n: 'Lila Hut', col: '#7b3fd1', p: 25 },
  { id: 'hat_green', c: 'hat', n: 'Waldhut', col: '#2f9e44', p: 25 },
  { id: 'hat_red', c: 'hat', n: 'Kobold-Hut', col: '#e03131', p: 0, ch: 'k1' },
  { id: 'hat_night', c: 'hat', n: 'Sternennacht-Hut', col: '#1b1f4a', pat: 'stars', p: 40 },
  { id: 'hat_gold', c: 'hat', n: 'Goldhut', col: '#f2b705', pat: 'shine', p: 80 },
  { id: 'hat_rainbow', c: 'hat', n: 'Regenbogenhut', col: 'url(#rb)', p: 120 },
  { id: 'hat_master', c: 'hat', n: 'Meisterhut', col: '#4c1d95', pat: 'master', p: 0, ch: 'k8' },
  { id: 'robe_blue', c: 'robe', n: 'Blauer Umhang', col: '#4263eb', p: 0 },
  { id: 'robe_purple', c: 'robe', n: 'Lila Umhang', col: '#8e44ad', p: 25 },
  { id: 'robe_red', c: 'robe', n: 'Roter Umhang', col: '#c92a2a', p: 30 },
  { id: 'robe_green', c: 'robe', n: 'Bibliotheks-Umhang', col: '#2b8a3e', p: 0, ch: 'k2' },
  { id: 'robe_ice', c: 'robe', n: 'Eisumhang', col: '#74c0fc', p: 0, ch: 'k6' },
  { id: 'robe_night', c: 'robe', n: 'Nachtumhang', col: '#212529', pat: 'stars', p: 60 },
  { id: 'robe_gold', c: 'robe', n: 'Goldumhang', col: '#e8a500', p: 90 },
  { id: 'wand_basic', c: 'wand', n: 'Funkelstab', e: '✨', p: 0 },
  { id: 'wand_heart', c: 'wand', n: 'Herzstab', e: '💖', p: 30 },
  { id: 'wand_star', c: 'wand', n: 'Sternenstab', e: '⭐', p: 0, ch: 'k4' },
  { id: 'wand_fire', c: 'wand', n: 'Feuerstab', e: '🔥', p: 50 },
  { id: 'wand_crystal', c: 'wand', n: 'Kristallstab', e: '💎', p: 70 },
  { id: 'wand_rainbow', c: 'wand', n: 'Regenbogenstab', e: '🌈', p: 100 },
  { id: 'pet_hamster', c: 'pet', n: 'Hamster', e: '🐹', p: 35 },
  { id: 'pet_turtle', c: 'pet', n: 'Schildkröte', e: '🐢', p: 40 },
  { id: 'pet_frog', c: 'pet', n: 'Frosch', e: '🐸', p: 0, ch: 'k3' },
  { id: 'pet_cat', c: 'pet', n: 'Zauberkatze', e: '🐈‍⬛', p: 0, ch: 'k5' },
  { id: 'pet_bat', c: 'pet', n: 'Fledermaus', e: '🦇', p: 0, ch: 'k7' },
  { id: 'pet_fox', c: 'pet', n: 'Fuchs', e: '🦊', p: 80 },
  { id: 'pet_unicorn', c: 'pet', n: 'Einhorn', e: '🦄', p: 150 },
  { id: 'pet_dragon', c: 'pet', n: 'Babydrache', e: '🐲', p: 0, ch: 'k8' }
];
const item = id => ITEMS.find(x => x.id === id);
const RANKS = [[0, 'Zauberlehrling'], [150, 'Zauberschüler'], [400, 'Junger Magier'], [800, 'Magier'], [1300, 'Zaubermeister'], [2000, 'Erzmagier']];
const rankOf = xp => { let r = 0; RANKS.forEach((x, i) => { if (xp >= x[0]) r = i; }); return r; };
function addXP(n) {
  const before = rankOf(DB.xp); DB.xp += n; const after = rankOf(DB.xp);
  if (after > before) setTimeout(() => { SFX.play('level'); toast(`🎉 Neuer Rang: <b>${RANKS[after][1]}</b>!`, 3500); }, 900);
}
function addCrystals(n) { DB.crystals += n; }

// Avatar als SVG: Hut, Umhang, Zauberstab und Haustier lassen sich wechseln
function avatarSVG(w = DB.wear, size = 120) {
  const hat = item(w.hat) || ITEMS[0], robe = item(w.robe) || item('robe_blue'), wand = item(w.wand) || item('wand_basic'), pet = w.pet ? item(w.pet) : null;
  const stars = (x, y, n) => Array.from({ length: n }, (_, i) => `<text x="${x[i]}" y="${y[i]}" font-size="7" fill="#ffe066">★</text>`).join('');
  const hatDeco = hat.pat === 'stars' ? stars([50, 62, 70], [44, 30, 50], 3) : hat.pat === 'master' ? `<text x="54" y="44" font-size="13" fill="#ffd43b">☾</text>${stars([66, 58], [30, 22], 2)}` : hat.pat === 'shine' ? '<path d="M52 50 L58 22" stroke="#fff6" stroke-width="4"/>' : '';
  const robeDeco = robe.pat === 'stars' ? stars([40, 62, 78, 50], [118, 130, 112, 138], 4) : '';
  return `<svg viewBox="0 0 120 150" width="${size}" height="${size * 1.25}" class="avatar" aria-hidden="true">
    <defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".33" stop-color="#ffd43b"/><stop offset=".66" stop-color="#51cf66"/><stop offset="1" stop-color="#4dabf7"/></linearGradient></defs>
    <path d="M36 86 Q60 78 84 86 L102 146 L18 146 Z" fill="${robe.col}"/>${robeDeco}
    <path d="M52 86 L60 100 L68 86" fill="#fff3" />
    <line x1="88" y1="108" x2="110" y2="78" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round"/>
    <text x="104" y="78" font-size="17">${wand.e}</text>
    <circle cx="86" cy="110" r="7" fill="#ffd7b5"/>
    <circle cx="60" cy="68" r="19" fill="#ffd7b5"/>
    <circle cx="53" cy="68" r="2.6" fill="#2b2540"/><circle cx="67" cy="68" r="2.6" fill="#2b2540"/>
    <path d="M53 76 Q60 81 67 76" stroke="#2b2540" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="74" r="3" fill="#ff8fa3" opacity=".6"/><circle cx="72" cy="74" r="3" fill="#ff8fa3" opacity=".6"/>
    <path d="M34 55 Q50 40 56 10 Q60 4 66 10 L86 55 Z" fill="${hat.col}"/>${hatDeco}
    <ellipse cx="60" cy="55" rx="33" ry="7" fill="${hat.col}"/><ellipse cx="60" cy="53" rx="26" ry="3" fill="#0002"/>
    ${pet ? `<text x="0" y="146" font-size="32">${pet.e}</text>` : ''}
  </svg>`;
}
const WHO = { mira: { e: '🧙‍♀️', n: 'Meisterin Mirabella' }, pi: { e: '🦉', n: 'Eule Pi' } };

// ---------- Tagesbonus ----------
(function daily() {
  const d = today();
  if (DB.day === d) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  DB.streak = DB.day === y ? DB.streak + 1 : 1; DB.day = d;
  if (DB.name) { DB.dailyBonus = true; addCrystals(5); }
  save();
})();

// ---------- Navigation ----------
const VIEWS = {};
let CUR = ['map'];
function view(name, ...args) {
  TTS.stop(); CUR = [name, ...args];
  const m = $('#main'); m.scrollTop = 0;
  const nav = !['run', 'lesson', 'intro', 'story'].includes(name);
  $('#tabbar').hidden = !nav || !DB.name;
  if (nav) renderTabs(name);
  VIEWS[name](m, ...args);
}
function renderTabs(on) {
  const due = DB.mist.length;
  const tabs = [['home', '🏰', 'Fächer'], ['map', '🗺️', 'Karte'], ['book', '📖', 'Zauberbuch'], ['potion', '🧪', 'Trankküche'], ['shop', '🎩', 'Garderobe']];
  const alias = { chapter: 'map', cert: 'map', more: 'home' };
  $('#tabbar').innerHTML = tabs.map(([id, e, n]) => `<button class="tab${on === id || alias[on] === id ? ' on' : ''}" data-act="tab" data-v="${id}"><span class="ti">${e}${id === 'potion' && due ? `<i class="badge">${due}</i>` : ''}</span>${n}</button>`).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const act = b.dataset.act, v = b.dataset.v;
  if (ACT[act]) { if (!['opt', 'tile', 'key', 'check'].includes(act)) SFX.play('tap'); ACT[act](v, b, e); }
});
const ACT = {
  tab: v => view(v),
  go: (v, b) => view(v, b.dataset.arg),
  chapter: v => view('chapter', v),
  speak: (v, b) => { const el = b.closest('[data-say]') || document.querySelector(b.dataset.target || '[data-say]'); if (el) say(el.dataset.say); },
};

// ---------- Startbildschirm (Name) ----------
VIEWS.intro = m => {
  m.innerHTML = `<div class="wrap center intro">
    <div class="title-art">🏰</div>
    <h1 class="logo">Zauberlehrling</h1>
    <p class="sub">Willkommen in der Zauberschule!</p>
    <div class="card">
      <p>Wie soll dein Zauberlehrling heißen?</p>
      <input id="nm" maxlength="16" placeholder="z. B. Fips" autocomplete="off" value="${esc(DB.name)}">
      <button class="btn big" id="go">Abenteuer starten ✨</button>
    </div></div>`;
  const go = () => { DB.name = ($('#nm').value.trim() || 'Fips').slice(0, 16); save(); view('home'); };
  $('#go').onclick = go; $('#nm').onkeydown = e => { if (e.key === 'Enter') go(); };
};

// ---------- Szenen-Player (Prolog, Lernen, Epilog) ----------
function sceneSpeaker(sc, chap) {
  if (sc.who === 'boss' && chap) return { e: chap.boss.e, n: chap.boss.n };
  return WHO[sc.who] || WHO.pi;
}
function sceneHTML(sc, chap) {
  if (sc.k === 'story') {
    const sp = sceneSpeaker(sc, chap);
    return `<div class="scene story"><div class="portrait">${sp.e}</div><div class="bubble" data-say="${esc(N(sc.t))}"><b>${sp.n}</b><p>${esc(N(sc.t))}</p><button class="say" data-act="speak" aria-label="Vorlesen">🔊</button></div><div class="me">${avatarSVG(DB.wear, 70)}</div></div>`;
  }
  if (sc.k === 'card') return `<div class="scene paper" data-say="${esc(sc.title + '. ' + (sc.formula ? sc.formula + '. ' : '') + sc.html)}"><h2>${esc(sc.title)} <button class="say" data-act="speak" aria-label="Vorlesen">🔊</button></h2>${sc.formula ? `<div class="formula">${esc(sc.formula)}</div>` : ''}<div class="cardbody">${sc.html}</div></div>`;
  if (sc.k === 'compare') return `<div class="scene paper compare" data-say="${esc(sc.title + '. ' + sc.t)}"><h2>${esc(sc.title)} <button class="say" data-act="speak" aria-label="Vorlesen">🔊</button></h2>
    <div class="cols"><div class="col" id="cl">${sc.left.map((l, i) => `<div class="ln${i ? ' hid' : ''}">${esc(l)}</div>`).join('')}</div><div class="col" id="cr">${sc.right.map((l, i) => `<div class="ln${i ? ' hid' : ''}">${esc(l)}</div>`).join('')}</div></div>
    <div class="verdict hid ${sc.same ? 'ok' : 'bad'}">${sc.same ? '✅ Gleich!' : '❌ Nicht gleich!'}<p>${esc(sc.t)}</p></div>
    <button class="btn" id="reveal">Ausrechnen 🪄</button></div>`;
  if (sc.k === 'example') return `<div class="scene paper example" data-say="${esc(sc.title + '. ' + sc.t)}"><h2>${esc(sc.title)} <button class="say" data-act="speak" aria-label="Vorlesen">🔊</button></h2><p>${esc(sc.t)}</p>
    <div class="heft">${sc.steps.map((s, i) => `<div class="hl${i ? ' hid' : ''}"><span class="mt">${esc(s[0])}</span><span class="lab">${esc(s[1])}</span></div>`).join('')}</div>
    <button class="btn" id="reveal">Nächster Schritt ▶</button></div>`;
  return '';
}
// scenes: Liste, done: was passiert am Ende
function playScenes(m, { scenes, chap, title, onDone, doneLabel = 'Weiter' }) {
  let i = 0;
  const draw = () => {
    const sc = scenes[i], last = i === scenes.length - 1;
    const needReveal = sc.k === 'compare' || sc.k === 'example';
    m.innerHTML = `<div class="wrap lesson" style="--c1:${chap ? chap.bg[0] : '#3b2a7a'};--c2:${chap ? chap.bg[1] : '#6a4fc9'}">
      <div class="topbar"><button class="x" data-act="tab" data-v="${DB.seen[SUBJ.id] ? 'map' : 'home'}" aria-label="Schließen">✕</button><div class="dots">${scenes.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</div><span></span></div>
      ${title ? `<p class="kicker">${esc(title)}</p>` : ''}
      ${sceneHTML(sc, chap)}
      <div class="navrow"><button class="btn ghost" id="back" ${i ? '' : 'disabled'}>◀ Zurück</button><button class="btn" id="next" ${needReveal ? 'disabled' : ''}>${last ? doneLabel : 'Weiter ▶'}</button></div></div>`;
    $('#back').onclick = () => { i--; draw(); };
    $('#next').onclick = () => { if (last) onDone(); else { i++; draw(); } };
    const rv = $('#reveal');
    if (rv) rv.onclick = () => {
      const hid = m.querySelectorAll('.hid:not(.verdict)');
      if (sc.k === 'compare') {
        const L = $('#cl').querySelector('.hid'), R = $('#cr').querySelector('.hid');
        [L, R].forEach(x => x && x.classList.remove('hid'));
        if (!$('#cl').querySelector('.hid') && !$('#cr').querySelector('.hid')) { const v = m.querySelector('.verdict'); v.classList.remove('hid'); rv.hidden = true; $('#next').disabled = false; SFX.play(sc.same ? 'magic' : 'bad'); if (sc.same) sparkle(v, 10); }
        else SFX.play('swap');
      } else {
        if (hid[0]) { hid[0].classList.remove('hid'); SFX.play('swap'); say(hid[0].querySelector('.mt').textContent, hid[0].querySelector('.lab').textContent); }
        if (!m.querySelector('.hl.hid')) { rv.hidden = true; $('#next').disabled = false; }
      }
    };
    if (DB.set.auto) { const s = m.querySelector('[data-say]'); if (s) say(s.dataset.say); }
  };
  draw();
}
VIEWS.story = (m, which) => {
  if (which === 'prolog') playScenes(m, { scenes: SUBJ.prolog, title: `${SUBJ.e} ${SUBJ.tower} · Prolog`, doneLabel: 'Los geht\'s! ✨', onDone: () => { DB.seen[SUBJ.id] = true; save(); view('map'); } });
  else playScenes(m, { scenes: SUBJ.epilog, chap: CH[CH.length - 1], title: 'Das Ende … oder?', doneLabel: 'Zur Urkunde 🎓', onDone: () => { DB.done[SUBJ.id] = true; save(); view('cert'); } });
};
VIEWS.lesson = (m, id) => {
  const c = CH.find(x => x.id === id), st = chs(id);
  playScenes(m, { scenes: c.scenes, chap: c, title: `${c.e} ${c.n}`, doneLabel: 'Fertig gelernt ✔', onDone: () => {
    const first = !st.learn; st.learn = true;
    if (first) { addCrystals(5); addXP(20); save(); if (c.book) setTimeout(() => toast(`📖 Neue Seite im Zauberbuch: <b>${c.book.spruch}</b>`, 3200), 300); }
    save(); view('chapter', id);
  } });
};

// ---------- Fächer-Menü (Startseite) ----------
VIEWS.home = m => {
  if (!DB.name) return view('intro');
  const rk = rankOf(DB.xp), next = RANKS[rk + 1], pct = next ? Math.round((DB.xp - RANKS[rk][0]) / (next[0] - RANKS[rk][0]) * 100) : 100;
  m.innerHTML = `<div class="wrap">
    <div class="homehead"><div><p class="sub">Zauberschule</p><h1>Hallo, ${esc(nameOf())}!</h1></div><button class="x" data-act="tab" data-v="more" aria-label="Einstellungen">⚙️</button></div>
    <div class="hero card">
      <div class="hero-av">${avatarSVG(DB.wear, 84)}</div>
      <div class="hero-txt"><p class="rank">${RANKS[rk][1]}</p>
        <div class="bar"><i style="width:${pct}%"></i></div><p class="tiny">${next ? `Noch ${next[0] - DB.xp} Zauberpunkte bis „${next[1]}“` : 'Höchster Rang erreicht!'}</p>
        <div class="stats"><span>💎 ${DB.crystals}</span><span>🔥 ${DB.streak} ${DB.streak === 1 ? 'Tag' : 'Tage'}</span></div></div>
    </div>
    <h2 class="hometitle">Welchen Turm besuchst du heute?</h2>
    <div class="subjects">${SUBJECTS.map(sj => {
      const chs_ = sj.ready ? sj.chapters : [], sp = chs_.filter(c => chs(c.id).boss).length, started = chs_.some(c => chs(c.id).learn);
      return `<button class="subject${sj.ready ? '' : ' soon'}" data-act="subject" data-v="${sj.id}" style="--c1:${sj.bg[0]};--c2:${sj.bg[1]}">
        <span class="sue">${sj.e}</span><span class="sut"><small>${esc(sj.tower)}</small><b>${esc(sj.n)}</b><span class="sud">${sj.ready ? `<b>${esc(sj.topic)}</b> · ${esc(sj.d)}` : esc(sj.d)}</span>
        ${sj.ready ? `<span class="sup"><span class="shards small">${chs_.map((c, k) => `<span class="shard${k < sp ? ' on' : ''}">◆</span>`).join('')}</span>${DB.done[sj.id] ? '🎓' : started ? '' : '<i class="newtag">Neu</i>'}</span>` : '<span class="sup"><i class="soontag">🔒 Bald verfügbar</i></span>'}</span></button>`;
    }).join('')}</div>
    ${DB.mist.length ? `<button class="card row potionhint" data-act="tab" data-v="potion"><span class="big-e">🧪</span><div><b>Fehler-Trank brauen</b><p class="tiny">${DB.mist.length} Aufgabe${DB.mist.length > 1 ? 'n' : ''} zum Wiederholen.</p></div></button>` : ''}
  </div>`;
  if (DB.dailyBonus) { DB.dailyBonus = false; save(); setTimeout(() => toast(`☀️ Willkommen zurück! Tagesbonus +5 💎${DB.streak > 1 ? `<br>🔥 ${DB.streak} Tage hintereinander!` : ''}`, 3200), 400); }
};
ACT.subject = id => {
  const sj = SUBJECTS.find(x => x.id === id);
  if (!sj.ready) { toast(`${sj.e} Der ${esc(sj.tower)} wird gerade noch verzaubert. Bald geht es hier los!`); return; }
  setSubject(id); view('map');
};

// ---------- Karte ----------
const unlocked = k => DB.set.unlockAll || k === 0 || chs(CH[k - 1].id).boss;
const splinters = () => CH.filter(c => chs(c.id).boss).length;
VIEWS.map = m => {
  if (!DB.name) return view('intro');
  if (!DB.seen[SUBJ.id]) return view('story', 'prolog');
  const rk = rankOf(DB.xp), next = RANKS[rk + 1], pct = next ? Math.round((DB.xp - RANKS[rk][0]) / (next[0] - RANKS[rk][0]) * 100) : 100;
  const sp = splinters();
  m.innerHTML = `<div class="wrap">
    <div class="subjbar"><button class="x" data-act="tab" data-v="home" aria-label="Zu den Fächern">◀</button><div><small>${esc(SUBJ.tower)}</small><b>${SUBJ.e} ${esc(SUBJ.n)}: ${esc(SUBJ.topic)}</b></div></div>
    <div class="hero card">
      <div class="hero-av">${avatarSVG(DB.wear, 84)}</div>
      <div class="hero-txt"><h1>${esc(nameOf())}</h1><p class="rank">${RANKS[rk][1]}</p>
        <div class="bar"><i style="width:${pct}%"></i></div><p class="tiny">${next ? `Noch ${next[0] - DB.xp} Zauberpunkte bis „${next[1]}“` : 'Höchster Rang erreicht!'}</p>
        <div class="stats"><span>💎 ${DB.crystals}</span><span>🔥 ${DB.streak} ${DB.streak === 1 ? 'Tag' : 'Tage'}</span></div></div>
    </div>
    <div class="crystal card"><div class="shards">${CH.map((c, k) => `<span class="shard${k < sp ? ' on' : ''}" title="${esc(c.place)}">◆</span>`).join('')}</div><p><b>${esc(SUBJ.crystal)}:</b> ${sp} von ${CH.length} Splittern gefunden</p></div>
    ${DB.mist.length ? `<button class="card row potionhint" data-act="tab" data-v="potion"><span class="big-e">🧪</span><div><b>Fehler-Trank brauen</b><p class="tiny">${DB.mist.length} Aufgabe${DB.mist.length > 1 ? 'n' : ''} zum Wiederholen. Aus Fehlern lernt man am meisten!</p></div></button>` : ''}
    <div class="path">${CH.map((c, k) => {
      const st = chs(c.id), open = unlocked(k);
      return `<button class="node${open ? '' : ' locked'}${st.boss ? ' done' : ''}" data-act="${open ? 'chapter' : 'locked'}" data-v="${c.id}" style="--c1:${c.bg[0]};--c2:${c.bg[1]}">
        <span class="ne">${open ? c.e : '🔒'}</span><span class="nt"><small>Kapitel ${k + 1} · ${esc(c.place)}</small><b>${esc(c.n)}</b><small>${esc(c.law)}</small></span>
        <span class="ns">${st.boss ? '◆' : ''}<span class="stars">${'★'.repeat(st.best)}${'☆'.repeat(3 - st.best)}</span></span></button>`;
    }).join('')}</div>
  </div>`;
};
ACT.locked = () => toast('🔒 Besiege zuerst den Wächter im Kapitel davor.');

// ---------- Kapitel ----------
VIEWS.chapter = (m, id) => {
  const k = CH.findIndex(x => x.id === id), c = CH[k], st = chs(id);
  const canBoss = st.best >= 2 || DB.set.unlockAll;
  const pct = st.total ? Math.round(st.right / st.total * 100) : null;
  m.innerHTML = `<div class="wrap">
    <div class="chhead" style="--c1:${c.bg[0]};--c2:${c.bg[1]}"><button class="x" data-act="tab" data-v="map">◀</button><span class="che">${c.e}</span><div><small>Kapitel ${k + 1} · ${esc(c.place)}</small><h1>${esc(c.n)}</h1><p>${esc(c.law)}</p></div></div>
    <div class="stations">
      <button class="station card${st.learn ? ' done' : ''}" data-act="lesson" data-v="${id}"><span class="se">📜</span><div><b>1. Lernen</b><p>Geschichte, Erklärung und Beispiel${st.learn ? ' ✔' : ''}</p></div><span>▶</span></button>
      <button class="station card${st.learn ? '' : ' locked'}" data-act="${st.learn ? 'practice' : 'needlearn'}" data-v="${id}"><span class="se">✨</span><div><b>2. Üben</b><p>8 Aufgaben · ${['', 'Stufe 1', 'Stufe 2', 'Stufe 3'][st.lvl]}${pct !== null ? ` · ${pct} % richtig` : ''}</p><p class="stars">${'★'.repeat(st.best)}${'☆'.repeat(3 - st.best)}</p></div><span>${st.learn ? '▶' : '🔒'}</span></button>
      <button class="station card boss${canBoss && st.learn ? '' : ' locked'}" data-act="${canBoss && st.learn ? 'boss' : 'needstars'}" data-v="${id}"><span class="se">${c.boss.e}</span><div><b>3. Prüfung: ${esc(c.boss.n)}</b><p>${st.boss ? 'Besiegt! ◆ Kristallsplitter gefunden' : canBoss ? 'Bereit? Besiege den Wächter!' : 'Hol dir beim Üben mindestens ★★'}</p></div><span>${st.boss ? '🏆' : canBoss && st.learn ? '⚔️' : '🔒'}</span></button>
    </div>
    ${c.book && st.learn ? `<button class="card row" data-act="page" data-v="${id}"><span class="big-e">📖</span><div><b>Zauberbuch: ${esc(c.book.spruch)}</b><p class="tiny">Hier steht alles Wichtige zum Nachlesen.</p></div></button>` : ''}
  </div>`;
};
ACT.lesson = id => view('lesson', id);
ACT.needlearn = () => toast('📜 Lies zuerst die Lern-Geschichte.');
ACT.needstars = () => toast('✨ Übe zuerst, bis du mindestens ★★ hast.');
ACT.page = id => view('book', id);

// ---------- Aufgaben-Runner ----------
let R = null;
function genTask(g, L, chId) { const t = window.GEN[g](L); t.g = g; t.L = L; t.ch = chId; return t; }
function weighted(gens) { const sum = gens.reduce((a, g) => a + g[1], 0); let r = Math.random() * sum; for (const g of gens) { r -= g[1]; if (r <= 0) return g[0]; } return gens[0][0]; }
function startRun(kind, chId) {
  const c = CH.find(x => x.id === chId), st = chId ? chs(chId) : null;
  R = { kind, ch: c, tasks: [], i: 0, res: [], combo: 0, gain: 0, hearts: 3, hp: c ? c.boss.hp : 0 };
  if (kind === 'practice') {
    const used = new Set();
    // eine fällige Wiederholung aus diesem Kapitel einstreuen
    const due = DB.mist.find(x => x.ch === chId);
    let gs = []; c.gens.forEach(g => gs.push(g[0])); gs = shuffle(gs); // jede Aufgabenart mindestens einmal
    while (gs.length < 8) gs.push(weighted(c.gens));
    gs = gs.slice(0, 8);
    R.tasks = gs.map(g => genTask(g, st.lvl, chId));
    if (due) R.tasks[ri(3, 6)] = Object.assign(genTask(due.g, due.L, chId), { review: true });
    void used;
  } else if (kind === 'boss') { st.bossTries++; save(); }
  else if (kind === 'review') {
    R.tasks = DB.mist.slice(0, 6).map(x => Object.assign(genTask(x.g, x.L, x.ch), { review: true }));
    if (!R.tasks.length) return view('potion');
  }
  nextTask(true);
}
function bossTask() { const c = R.ch, st = chs(c.id); return genTask(weighted(c.gens), Math.max(2, Math.min(3, st.lvl + (R.res.length > 4 ? 1 : 0))), c.id); }
function nextTask(first) {
  if (!first) R.i++;
  if (R.kind === 'boss') { if (R.hp <= 0 || R.hearts <= 0) return endRun(); R.task = bossTask(); }
  else { if (R.i >= R.tasks.length) return endRun(); R.task = R.tasks[R.i]; }
  R.si = 0; R.prev = null; R.out = 'ok1'; R.tipUsed = false;
  startStage();
}
function startStage() {
  let st = R.task.stages[R.si];
  if (typeof st === 'function') st = st(R.prev);
  R.st = st; R.att = 0; R.inp = ''; R.done = false; R.soft = 0;
  if (st.type === 'kessel' || st.type === 'swap') { R.items = st.items.slice(); R.sel = null; R.lines = [[termText(R.items, st.mode, st.op), '']]; R.phase = 'pick'; R.group = null; R.swaps = 0; R.glow = null; }
  if (st.type === 'kessel' && R.items.length === 2) kesselAsk(0, 1);
  R.msg = R.task.review && R.si === 0 ? '🧪 Diese Aufgabe kam schon einmal dran. Jetzt klappt es bestimmt!' : null;
  drawRun();
  if (DB.set.auto) speakTask();
}
function speakTask() { const st = R.st; say(st.q, st.term || (st.type === 'kessel' || st.type === 'swap' ? termText(R.items, st.mode, st.op) : '')); }

function runHeader() {
  const c = R.ch;
  if (R.kind === 'boss') {
    return `<div class="topbar"><button class="x" data-act="quit">✕</button><div class="hearts">${'❤️'.repeat(R.hearts)}${'🖤'.repeat(3 - R.hearts)}</div><span class="gem">💎 ${DB.crystals}</span></div>
      <div class="bossbox"><div class="bosse" id="bosse">${c.boss.e}</div><div class="bossinfo"><b>${esc(c.boss.n)}</b><div class="hp"><i style="width:${Math.max(0, R.hp / c.boss.hp * 100)}%"></i></div><small>${R.hp > 0 ? `Noch ${R.hp} Treffer` : 'Besiegt!'}</small></div></div>`;
  }
  const n = R.tasks.length;
  return `<div class="topbar"><button class="x" data-act="quit">✕</button><div class="dots">${R.tasks.map((_, k) => `<i class="${k < R.i ? (R.res[k] === 'perfect' ? 'g' : R.res[k] === 'help' ? 'y' : 'r') : k === R.i ? 'c' : ''}"></i>`).join('')}</div><span class="gem">💎 ${DB.crystals}</span></div>
    ${R.combo >= 2 ? `<div class="combo">⚡ Zauberkraft ×${R.combo}</div>` : ''}<p class="kicker">${R.kind === 'review' ? '🧪 Trankküche' : `${c.e} ${esc(c.n)}`} · Aufgabe ${R.i + 1} von ${n}</p>`;
}
function piMsg() {
  const st = R.st;
  const m = R.msg || (R.kind === 'boss' && R.si === 0 && !R.res.length ? `${R.ch.boss.e} „${R.ch.boss.say}“` : st.type === 'kessel' ? (R.phase === 'value' ? 'Rechne die Klammer aus.' : 'Welche Zahlen passen zusammen?') : st.type === 'swap' ? 'Tippe auf zwei Zahlen zum Tauschen.' : 'Du schaffst das!');
  return `<div class="pi"><span class="pie">🦉</span><div class="pib">${m}</div></div>`;
}
function drawRun() {
  const st = R.st, m = $('#main');
  let body = '';
  if (st.type === 'mc') body = `${st.term ? `<div class="term">${esc(st.term)}</div>` : ''}<div class="opts">${st.opts.map((o, k) => `<button class="opt${o.dead ? ' dead' : ''}${R.done && o.ok ? ' right' : ''}" data-act="opt" data-v="${k}" ${R.done || o.dead ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>`;
  if (st.type === 'num') body = `<div class="term">${esc(st.term || '')}</div><div class="answer${R.done ? ' fixed' : ''}"><span>${esc(R.inp || '?')}</span></div>${R.done ? '' : numpad(st.neg || st.ans < 0)}`;
  if (st.type === 'kessel' || st.type === 'swap') body = kesselHTML(st);
  m.innerHTML = `<div class="wrap run${R.kind === 'boss' ? ' bossrun' : ''}">${runHeader()}${piMsg()}
    <div class="task card" data-say="${esc(st.q)}"><div class="q"><p>${esc(st.q)}</p><button class="say" data-act="sayTask" aria-label="Vorlesen">🔊</button></div>${body}
    <div id="fb">${R.fb || ''}</div>
    ${R.done ? `<button class="btn big" data-act="next" id="nextBtn">Weiter ▶</button>` : `<div class="helprow"><button class="btn ghost small" data-act="tip">💡 Tipp</button>${st.type !== 'mc' ? `<button class="btn ghost small" data-act="giveup">Lösung zeigen</button>` : ''}</div>`}
    </div></div>`;
  if (R.done) { const nb = $('#nextBtn'); if (nb) nb.focus({ preventScroll: true }); }
}
function numpad(neg) {
  return `<div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button data-act="key" data-v="${d}">${d}</button>`).join('')}
    <button data-act="key" data-v="±" ${neg ? '' : 'disabled class="off"'}>±</button><button data-act="key" data-v="0">0</button><button data-act="key" data-v="⌫">⌫</button></div>
    <button class="btn big check" data-act="check">Prüfen ✓</button>`;
}
// Kessel und Tauschen: Zahlenkacheln, Rechenweg im Heft
function tileLabel(v, k, st) {
  if (st.op === '·') return fmt(v);
  if (st.mode === 'vz') return ZL.vz(v);
  return k === 0 ? fmt(v) : (v < 0 ? `${MI} ${ZL.fmtAbs(-v)}` : `+ ${ZL.fmtAbs(v)}`);
}
function kesselHTML(st) {
  const sep = st.op === '·' ? '<span class="op">·</span>' : st.mode === 'vz' ? '<span class="op">+</span>' : '';
  const tiles = R.items.map((v, k) => `${k && sep ? sep : ''}<button class="tile${R.sel === k ? ' sel' : ''}${R.group && (R.group.i === k || R.group.j === k) ? ' grp' : ''}${R.glow && R.glow.includes(k) ? ' glow' : ''}${v < 0 ? ' neg' : ''}" data-act="tile" data-v="${k}" ${R.done || R.phase === 'value' ? 'disabled' : ''}>${esc(tileLabel(v, k, st))}</button>`).join('');
  const valueAsk = R.phase === 'value' && !R.done ? `<div class="ask"><p>Was ist <b>${esc(R.group.q.q)}</b>?</p><div class="answer"><span>${esc(R.inp || '?')}</span></div>${numpad(true)}</div>` : '';
  // beim Ausrechnen zeigt der Kessel den Term mit der gesetzten Klammer
  const grpTerm = R.phase === 'value' && R.group && R.lines.length > 1 && R.lines[R.lines.length - 1][1] ? `<div class="grpterm">${esc(R.lines[R.lines.length - 1][0].replace(/^= /, ''))}</div>` : '';
  return `<div class="kessel${st.type === 'swap' ? ' swap' : ''}">${grpTerm || `<div class="tiles">${tiles}</div>`}${st.type === 'kessel' && !R.done && R.phase === 'pick' ? '<div class="cauldron">⚗️</div>' : ''}</div>${valueAsk}
    <div class="heft small">${R.lines.map(l => `<div class="hl"><span class="mt">${esc(l[0])}</span>${l[1] ? `<span class="lab">${esc(l[1])}</span>` : ''}</div>`).join('')}</div>`;
}
ACT.sayTask = () => speakTask();
ACT.quit = () => { const c = R && R.ch; R = null; if (c) view('chapter', c.id); else view('potion'); };
ACT.key = v => {
  if (R.done) return;
  if (v === '⌫') R.inp = R.inp.slice(0, -1);
  else if (v === '±') R.inp = R.inp.startsWith(MI) ? R.inp.slice(1) : MI + R.inp;
  else if (R.inp.replace(MI, '').length < 6) R.inp += v;
  const a = $('.answer:not(.fixed) span'); if (a) a.textContent = R.inp || '?';
};
ACT.check = () => {
  if (!R.inp || R.inp === MI) { toast('Tippe zuerst eine Zahl ein.'); return; }
  const v = parseInt(R.inp.replace(MI, '-'), 10);
  if (R.st.type === 'num') checkNum(v); else kesselValue(v);
};
document.addEventListener('keydown', e => {
  if (!R || CUR[0] !== 'run') return;
  if (/^[0-9]$/.test(e.key)) ACT.key(e.key);
  else if (e.key === 'Backspace') ACT.key('⌫');
  else if (e.key === '-') ACT.key('±');
  else if (e.key === 'Enter') { if (R.done) { const b = $('#nextBtn'); if (b) b.click(); } else if ((R.st.type === 'num' || R.phase === 'value')) ACT.check(); }
});
ACT.tip = () => { R.tipUsed = true; R.msg = '💡 ' + esc(R.st.hint || 'Lies die Aufgabe noch einmal genau.'); if (R.st.type === 'kessel' || R.st.type === 'swap') R.glow = hintGlow(); drawRun(); say(R.st.hint); };
ACT.giveup = () => {
  const st = R.st;
  if (st.type === 'kessel') { R.out = 'shown'; finishKesselAuto(); return; }
  if (st.type === 'swap') { R.out = 'shown'; R.items = goalOrder(st); R.lines.push(['= ' + termText(R.items, st.mode, st.op), 'So stehen die Freunde nebeneinander.']); stageDone('shown'); return; }
  stageDone('shown');
};
function feedback(kind, html) { R.fb = `<div class="fb ${kind}">${html}</div>`; }
function solHTML(sol) { return sol ? `<div class="heft small">${sol.map(l => { const [a, b] = Array.isArray(l) ? l : [l, '']; return `<div class="hl"><span class="mt">${esc(a)}</span>${b ? `<span class="lab">${esc(b)}</span>` : ''}</div>`; }).join('')}</div>` : ''; }
ACT.opt = (v, b) => {
  const st = R.st, o = st.opts[+v];
  if (o.ok) { stageDone(R.att ? 'ok2' : 'ok1'); return; }
  R.att++; SFX.play('bad'); b.classList.add('shake');
  if (st.opts.length === 2 || R.att >= 2) { o.dead = true; stageDone('shown', o.fb); return; }
  o.dead = true; R.msg = '💡 ' + esc(st.hint || 'Versuch es noch einmal.');
  feedback('bad', `<b>Noch nicht.</b> ${esc(o.fb || 'Überlege noch einmal.')}`);
  setTimeout(drawRun, 250);
};
function checkNum(v) {
  const st = R.st;
  if (v === st.ans) { stageDone(R.att ? 'ok2' : 'ok1'); return; }
  R.att++; SFX.play('bad');
  const d = (st.diag && st.diag(v)) || null;
  if (R.att >= 2) { stageDone('shown', d); return; }
  R.inp = ''; R.msg = '💡 ' + esc(st.hint || 'Versuch es noch einmal.');
  feedback('bad', `<b>Das stimmt noch nicht.</b> ${esc(d || 'Versuch es noch einmal.')}`);
  drawRun(); const a = $('.answer'); if (a) a.classList.add('shake');
}
// Kessel: zwei Kacheln wählen
ACT.tile = v => {
  const k = +v, st = R.st;
  if (R.sel === null) { R.sel = k; R.fb = ''; drawRun(); return; }
  if (R.sel === k) { R.sel = null; drawRun(); return; }
  const i = Math.min(R.sel, k), j = Math.max(R.sel, k); R.sel = null;
  if (st.type === 'swap') return doSwap(i, j);
  if (st.adjOnly && j !== i + 1) {
    R.soft++; SFX.play('blubb'); feedback('bad', '<b>Halt!</b> Beim Klammerzauber bleiben alle Zahlen an ihrem Platz. Wähle zwei <b>Nachbarn</b>.'); if (R.soft >= 2) R.glow = hintGlow(); drawRun(); return;
  }
  const sp = smartPairs(R.items, st.op || '+', !!st.adjOnly);
  if (sp.length && !sp.some(p => p[0] === i && p[1] === j)) {
    R.soft++; SFX.play('blubb');
    const a = R.items[i], b = R.items[j], gq = groupQuestion(a, b, st.mode, st.op), r = gq.val;
    feedback('bad', `<b>Blubb …</b> Das darfst du zwar, aber ${esc(gq.q)} = ${esc(fmt(gq.ans))}${gq.neg ? `, also ${esc(fmt(r))}` : ''}. Das ist keine glatte Zahl. ${R.soft >= 2 ? 'Pi zeigt dir ein gutes Paar. ✨' : 'Such Zahlen, die zusammen glatt ergeben!'}`);
    if (R.soft >= 2) R.glow = hintGlow();
    drawRun(); return;
  }
  kesselAsk(i, j); drawRun();
};
function hintGlow() {
  const st = R.st;
  if (st.type === 'swap') { if (st.goal === 'sort') { const k = R.items.findIndex((x, idx) => x < 0 && R.items.slice(idx).some(y => y > 0)); const p = R.items.findIndex((x, idx) => idx > k && x > 0); return [k, p]; }
    // zeigt zwei Kacheln, deren Tausch einen Zahlenfreund neben seinen Partner bringt
    const pr = st.pairs.find(([x, y]) => Math.abs(R.items.indexOf(x) - R.items.indexOf(y)) !== 1); if (!pr) return null;
    const a = Math.min(R.items.indexOf(pr[0]), R.items.indexOf(pr[1])), b = Math.max(R.items.indexOf(pr[0]), R.items.indexOf(pr[1])); return [a + 1, b]; }
  const sp = smartPairs(R.items, st.op || '+', !!st.adjOnly); return sp[0] || null;
}
function kesselAsk(i, j) {
  const st = R.st, a = R.items[i], b = R.items[j];
  R.group = { i, j, q: groupQuestion(a, b, st.mode, st.op) }; R.phase = 'value'; R.inp = ''; R.att = 0; R.glow = null;
  if (R.items.length > 2) {
    const g = R.items.slice(); g.splice(j, 1); g[i] = { g: [a, b] };
    R.lines.push(['= ' + termText(g, st.mode, st.op), j === i + 1 ? 'Klammer setzen (Assoziativgesetz)' : 'Tauschen (Kommutativgesetz) und Klammer setzen (Assoziativgesetz)']);
    SFX.play('magic'); R.fb = ''; R.msg = j === i + 1 ? '✨ Klammerzauber! Jetzt rechne die Klammer aus.' : '✨ Tauschzauber und Klammerzauber! Jetzt rechne die Klammer aus.';
  } else { R.msg = 'Letzter Schritt: Rechne aus!'; }
}
function kesselValue(v) {
  const st = R.st, G = R.group;
  if (v !== G.q.ans) {
    R.att++; SFX.play('bad');
    if (R.att >= 2) { R.out = 'shown'; toast(`${esc(G.q.q)} = ${esc(fmt(G.q.ans))}`); mergeGroup(); return; }
    R.inp = ''; feedback('bad', `<b>Noch nicht.</b> ${esc(ZL.diagNum(v, G.q.ans) || `Rechne ${G.q.q} noch einmal.`)}`); drawRun(); return;
  }
  if (R.att) R.out = R.out === 'shown' ? 'shown' : 'ok2';
  SFX.play('ok'); mergeGroup();
}
function mergeGroup() {
  const st = R.st, { i, j, q } = R.group;
  R.items.splice(j, 1); R.items[i] = q.val; R.group = null; R.phase = 'pick'; R.inp = ''; R.att = 0; R.fb = '';
  R.lines.push(['= ' + termText(R.items, st.mode, st.op), R.items.length > 1 ? `${q.q} = ${fmt(q.ans)}` : '']);
  if (R.items.length === 1) { stageDone(R.out === 'shown' ? 'shown' : R.soft || R.out === 'ok2' ? 'ok2' : 'ok1'); return; }
  if (R.items.length === 2) kesselAsk(0, 1); else R.msg = 'Prima! Welche Zahlen fasst du als Nächstes zusammen?';
  drawRun(); const t = $('.tiles'); if (t) sparkle(t, 6);
}
function finishKesselAuto() {
  const st = R.st, sol = smartSolution(R.items, st.mode, st.op);
  sol.slice(1).forEach(l => R.lines.push(l)); R.items = [total(R.items, st.op || '+')];
  stageDone('shown');
}
// Tauschen
function goalReached(st) {
  if (st.goal === 'sort') { const f = R.items.findIndex(x => x < 0); return f === -1 || R.items.slice(f).every(x => x < 0); }
  return st.pairs.every(([x, y]) => Math.abs(R.items.indexOf(x) - R.items.indexOf(y)) === 1);
}
function goalOrder(st) {
  if (st.goal === 'sort') return [...R.items.filter(x => x > 0), ...R.items.filter(x => x < 0)];
  return st.pairs.flat().concat(R.items.filter(x => !st.pairs.flat().includes(x)));
}
function doSwap(i, j) {
  const st = R.st; [R.items[i], R.items[j]] = [R.items[j], R.items[i]]; R.swaps++; SFX.play('swap');
  if (st.goal === 'sort' && R.items[0] < 0) { [R.items[i], R.items[j]] = [R.items[j], R.items[i]]; R.swaps--; feedback('bad', 'Beginne mit einem Plusglied. Ein Minus ganz vorne macht es nur schwerer.'); drawRun(); return; }
  R.lines.push(['= ' + termText(R.items, st.mode, st.op), 'Tauschen (Kommutativgesetz)']); R.fb = '';
  if (goalReached(st)) { stageDone(R.soft || R.swaps > (st.goal === 'sort' ? 3 : st.pairs.length + 1) ? 'ok2' : 'ok1'); return; }
  if (R.swaps >= (st.goal === 'sort' ? 4 : 3)) { R.soft++; R.glow = hintGlow(); R.msg = '💡 ' + esc(st.hint); }
  drawRun();
}
// Abschluss einer Stufe
function stageDone(out, extraFb) {
  const st = R.st;
  if (out === 'shown') R.out = 'shown'; else if (out === 'ok2' && R.out === 'ok1') R.out = 'ok2';
  R.done = true; R.glow = null;
  if (st.type === 'swap' || st.type === 'kessel') R.prev = R.items.slice();
  if (out === 'shown') {
    SFX.play('bad');
    R.msg = 'Kein Problem! Schau dir den Rechenweg genau an. Die Aufgabe kommt im Fehler-Trank wieder. 🧪';
    feedback('show', `${extraFb ? `<p>${esc(extraFb)}</p>` : ''}<b>So geht es:</b>${st.type === 'kessel' || st.type === 'swap' ? ' Schau dir den Rechenweg im Heft an.' : solHTML(st.sol || [st.why || ''])}`);
    if (st.type === 'num') R.inp = fmt(st.ans);
  } else {
    SFX.play('ok');
    const praise = pick(out === 'ok1' ? ['Richtig! ✨', 'Super! 🌟', 'Zauberhaft! 🪄', 'Genau! ⭐', 'Klasse! 💫'] : ['Jetzt stimmt es! 👍', 'Geschafft! 💪', 'Gut korrigiert! ✨']);
    R.msg = praise;
    feedback('ok', `<b>${praise}</b> ${esc(st.why || '')}`);
  }
  drawRun();
  if (out !== 'shown') { sparkle($('.task .term') || $('.tiles') || $('.opts'), 12); }
}
ACT.next = () => {
  R.fb = '';
  if (R.si + 1 < R.task.stages.length && R.out !== 'shown') { R.si++; startStage(); return; }
  if (R.si + 1 < R.task.stages.length && R.out === 'shown') { R.si++; startStage(); return; }
  finishTask();
};
function finishTask() {
  const t = R.task, res = R.out === 'ok1' && !R.tipUsed ? 'perfect' : R.out === 'shown' ? 'shown' : 'help';
  R.res.push(res);
  // Statistik
  const sk = DB.skills[t.g] = DB.skills[t.g] || { r: 0, t: 0 }; sk.t++; if (res === 'perfect') sk.r++;
  const cst = chs(t.ch); cst.total++; if (res !== 'shown') cst.right += res === 'perfect' ? 1 : .5;
  // Fehler-Trank
  const mi = DB.mist.findIndex(x => x.g === t.g && x.L === t.L);
  if (res === 'perfect') { if (mi >= 0 && t.review) { DB.mist[mi].need--; if (DB.mist[mi].need <= 0) { DB.mist.splice(mi, 1); toast('🧪 Fehler-Trank geheilt! +3 💎'); addCrystals(3); } } }
  else if (res === 'shown' || R.out !== 'ok1') { if (mi >= 0) DB.mist[mi].need = 2; else DB.mist.push({ g: t.g, L: t.L, ch: t.ch, t: t.term, need: 2 }); }
  // Belohnung
  let gem = res === 'perfect' ? 3 : res === 'help' ? 1 : 0;
  if (res === 'perfect') { R.combo++; const cb = R.combo; if ([3, 5, 8].includes(cb)) { gem += 2; setTimeout(() => toast(`⚡ Zauberkraft ×${cb}! +2 💎`), 200); } } else R.combo = 0;
  addCrystals(gem); R.gain += gem; addXP(res === 'perfect' ? 10 : res === 'help' ? 5 : 1);
  DB.log[today()] = (DB.log[today()] || 0) + 1;
  save();
  if (R.kind === 'boss') return bossHit(res);
  nextTask();
}
function bossHit(res) {
  const dmg = res === 'perfect' ? 2 : res === 'help' ? 1 : 0;
  if (dmg) { R.hp = Math.max(0, R.hp - dmg); SFX.play('hit'); toast(dmg === 2 ? '💥 Volltreffer! −2' : '✨ Treffer! −1', 1400); }
  else { R.hearts--; toast('🛡️ Der Wächter hat abgewehrt. −1 ❤️', 1800); }
  nextTask();
  const be = $('#bosse'); if (be) { be.classList.add(dmg ? 'hurt' : 'laugh'); }
}
function endRun() {
  const r = R, c = r.ch;
  if (r.kind === 'boss') {
    const st = chs(c.id);
    if (r.hp <= 0) {
      const first = !st.boss; st.boss = true;
      if (first) { addCrystals(25); r.gain += 25; addXP(100); [].concat(c.reward || []).forEach(id => { if (!DB.owned.includes(id)) DB.owned.push(id); }); }
      save(); SFX.play('level'); return view('victory', c.id, first ? 1 : 0, r.gain);
    }
    save(); return view('defeat', c.id);
  }
  if (r.kind === 'review') { save(); return view('result', 'review', r.res.join(','), r.gain); }
  const st = chs(c.id), score = r.res.reduce((a, x) => a + (x === 'perfect' ? 1 : x === 'help' ? .5 : 0), 0);
  const stars = score >= 7 ? 3 : score >= 5.5 ? 2 : score >= 4 ? 1 : 0;
  const unlockBoss = st.best < 2 && stars >= 2;
  st.plays++; st.best = Math.max(st.best, stars);
  let lv = 0;
  if (score >= 7 && st.lvl < 3) { st.lvl++; lv = 1; } else if (score <= 3 && st.lvl > 1) { st.lvl--; lv = -1; }
  const bonus = stars * 2; addCrystals(bonus); r.gain += bonus;
  save();
  view('result', c.id, r.res.join(','), r.gain, stars, lv, unlockBoss ? 1 : 0, r.tasks.map(t => t.g).join(','));
}

// ---------- Ergebnis ----------
VIEWS.result = (m, id, resS, gain, stars, lv, unlockBoss, gensS) => {
  const res = resS.split(','), gens = (gensS || '').split(','), c = CH.find(x => x.id === id);
  const good = [], todo = [];
  gens.forEach((g, k) => { const n = window.SKILL[g]; if (!n) return; if (res[k] === 'perfect') { if (!good.includes(n)) good.push(n); } else if (!todo.includes(n)) todo.push(n); });
  const goodF = good.filter(x => !todo.includes(x));
  const right = res.filter(x => x === 'perfect').length;
  if (+stars >= 2) setTimeout(() => sparkle($('.bigstars'), 24), 200);
  m.innerHTML = `<div class="wrap center result">
    <h1>${id === 'review' ? '🧪 Trank gebraut!' : +stars >= 2 ? 'Großartig!' : +stars === 1 ? 'Gut gemacht!' : 'Weiter üben!'}</h1>
    ${id !== 'review' ? `<div class="bigstars">${'<span class="on">★</span>'.repeat(+stars)}${'<span>☆</span>'.repeat(3 - +stars)}</div>` : ''}
    <p>${right} von ${res.length} Aufgaben auf Anhieb richtig.</p>
    <div class="gainrow"><span>+${gain} 💎</span></div>
    ${+lv === 1 ? '<p class="pill up">⬆️ Nächste Stufe freigeschaltet! Die Aufgaben werden etwas kniffliger.</p>' : +lv === -1 ? '<p class="pill">Wir üben noch einmal etwas leichter. So wird es sicher!</p>' : ''}
    ${+unlockBoss ? `<p class="pill up">${c.boss.e} Die Prüfung ist freigeschaltet! Besiege ${esc(c.boss.n)}.</p>` : ''}
    ${goodF.length ? `<div class="card left"><h3>👍 Das kannst du schon</h3><ul>${goodF.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${todo.length ? `<div class="card left"><h3>💡 Das üben wir noch</h3><ul>${todo.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="tiny">Diese Aufgaben kommen im Fehler-Trank 🧪 wieder.</p></div>` : ''}
    <div class="btnrow">${id === 'review' ? `<button class="btn" data-act="tab" data-v="potion">Zur Trankküche</button>` : `<button class="btn ghost" data-act="practice" data-v="${id}">Nochmal üben</button>${(+stars >= 2 || chs(id).best >= 2) && !chs(id).boss ? `<button class="btn" data-act="boss" data-v="${id}">${c.boss.e} Zur Prüfung</button>` : `<button class="btn" data-act="chapter" data-v="${id}">Weiter</button>`}`}</div>
  </div>`;
  SFX.play(+stars >= 2 ? 'win' : 'ok');
};
VIEWS.victory = (m, id, first, gain) => {
  const k = CH.findIndex(x => x.id === id), c = CH[k], rw = [].concat(c.reward || []).map(item);
  m.innerHTML = `<div class="wrap center result victory" style="--c1:${c.bg[0]};--c2:${c.bg[1]}">
    <div class="defeated">${c.boss.e}</div><h1>Gewonnen!</h1><p>Du hast <b>${esc(c.boss.n)}</b> besiegt!</p>
    ${+first ? `<div class="shardbig">◆</div><p><b>Kristallsplitter ${splinters()} von 8</b> gefunden!</p>
    <div class="card"><p>Belohnung: +${gain} 💎 ${rw.map(x => `<br>🎁 <b>${esc(x.n)}</b> ${x.e || ''}`).join('')}</p>${rw.length ? '<p class="tiny">Zieh es in der Garderobe 🎩 an!</p>' : ''}</div>` : `<p>+${gain} 💎</p>`}
    <div class="btnrow">${c.final && +first ? '<button class="btn big" data-act="epilog">Weiter ✨</button>' : `${rw.length && +first ? '<button class="btn ghost" data-act="tab" data-v="shop">🎩 Garderobe</button>' : ''}<button class="btn" data-act="tab" data-v="map">Zur Karte 🗺️</button>`}</div></div>`;
  setTimeout(() => { sparkle($('.defeated'), 30); }, 150);
};
ACT.epilog = () => view('story', 'epilog');
VIEWS.defeat = (m, id) => {
  const c = CH.find(x => x.id === id);
  m.innerHTML = `<div class="wrap center result"><div class="defeated alive">${c.boss.e}</div><h1>Diesmal war ${esc(c.boss.n)} stärker.</h1>
    <p>Das ist nicht schlimm! Jeder Zauberer übt viel. Schau dir die Erklärung noch einmal an oder übe ein bisschen. Dann versuchst du es wieder.</p>
    <div class="btnrow col"><button class="btn" data-act="boss" data-v="${id}">⚔️ Nochmal versuchen</button><button class="btn ghost" data-act="practice" data-v="${id}">✨ Üben</button><button class="btn ghost" data-act="page" data-v="${id}">📖 Im Zauberbuch nachlesen</button></div></div>`;
};

// ---------- Zauberbuch ----------
VIEWS.book = (m, open) => {
  const pages = CH.filter(c => c.book);
  const pg = c => `<div class="page paper" id="p-${c.id}" data-say="${esc(`${c.book.title}. ${c.book.rule} ${c.book.formula.replace(/\s{3}/g, '. ')}`)}"><div class="spruch">${esc(c.e)} ${esc(c.book.spruch)} <button class="say" data-act="speak" aria-label="Vorlesen">🔊</button></div>
    <h2>${esc(c.book.title)}</h2><p>${esc(c.book.rule)}</p><div class="formula">${esc(c.book.formula)}</div>
    <div class="heft small">${c.book.ex.map(l => `<div class="hl"><span class="mt">${esc(l)}</span></div>`).join('')}</div>
    <p class="warnbox">⚠️ ${esc(c.book.warn)}</p></div>`;
  m.innerHTML = `<div class="wrap"><h1>📖 Zauberbuch</h1><p class="muted">Hier sammelst du alle Zaubersprüche. So steht es auch in deinem Heft.</p>
    ${pages.map(c => chs(c.id).learn ? pg(c) : `<div class="page locked card">🔒 <b>${esc(c.n)}</b><p class="tiny">Diese Seite erscheint, wenn du im Kapitel „${esc(c.n)}“ gelernt hast.</p></div>`).join('')}</div>`;
  if (open) setTimeout(() => { const el = $('#p-' + open); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
};

// ---------- Trankküche (Wiederholung) ----------
VIEWS.potion = m => {
  const n = DB.mist.length;
  m.innerHTML = `<div class="wrap center"><h1>🧪 Trankküche</h1>
    <div class="cauldron-big">${n ? '⚗️' : '🫙'}</div>
    <p>${n ? `Im Kessel warten <b>${n}</b> Aufgabe${n > 1 ? 'n' : ''}, bei denen du Hilfe gebraucht hast. Löst du eine zweimal auf Anhieb richtig, ist sie geheilt.` : 'Der Kessel ist leer. Super! Wenn du beim Üben Fehler machst, landen die Aufgaben hier zum Wiederholen.'}</p>
    ${n ? `<button class="btn big" data-act="review">Trank brauen (bis zu 6 Aufgaben) ✨</button>
    <div class="card left"><h3>Im Kessel</h3><ul>${DB.mist.map(x => `<li>${esc(window.SKILL[x.g] || x.g)} <span class="tiny">(${'💧'.repeat(x.need)})</span></li>`).join('')}</ul></div>` : ''}</div>`;
};

// ---------- Garderobe ----------
let SHOPCAT = 'hat';
VIEWS.shop = m => {
  const cats = [['hat', '🎩 Hüte'], ['robe', '🧥 Umhänge'], ['wand', '🪄 Stäbe'], ['pet', '🐾 Tiere']];
  const list = ITEMS.filter(x => x.c === SHOPCAT);
  m.innerHTML = `<div class="wrap"><h1>🎩 Garderobe</h1>
    <div class="shophead card"><div>${avatarSVG(DB.wear, 110)}</div><div><b>${esc(nameOf())}</b><p class="rank">${RANKS[rankOf(DB.xp)][1]}</p><p class="gem big">💎 ${DB.crystals}</p></div></div>
    <div class="chips">${cats.map(([id, n]) => `<button class="chip${SHOPCAT === id ? ' on' : ''}" data-act="cat" data-v="${id}">${n}</button>`).join('')}</div>
    <div class="items">${list.map(x => {
      const own = DB.owned.includes(x.id), on = DB.wear[x.c] === x.id, ref = x.ch ? chapterRef(x.ch) : null;
      const prev = x.c === 'hat' || x.c === 'robe' ? `<span class="sw" style="background:${x.col.startsWith('url') ? 'linear-gradient(135deg,#ff6b6b,#ffd43b,#51cf66,#4dabf7)' : x.col}">${x.pat === 'stars' ? '★' : x.pat === 'master' ? '☾' : ''}</span>` : `<span class="ie">${x.e}</span>`;
      return `<button class="it card${on ? ' on' : ''}${!own && x.ch ? ' locked' : ''}" data-act="item" data-v="${x.id}">${prev}<b>${esc(x.n)}</b><small>${on ? '✔ trägst du' : own ? 'Anziehen' : ref ? `🏆 Belohnung ${esc(ref.s.n)}, Kapitel ${ref.k + 1}` : `💎 ${x.p}`}</small></button>`;
    }).join('')}${SHOPCAT === 'pet' && DB.wear.pet ? `<button class="it card" data-act="unpet"><span class="ie">🚫</span><b>Kein Tier</b><small>ablegen</small></button>` : ''}</div></div>`;
};
ACT.cat = v => { SHOPCAT = v; view('shop'); };
ACT.unpet = () => { DB.wear.pet = null; save(); view('shop'); };
ACT.item = id => {
  const x = item(id);
  if (DB.owned.includes(id)) { DB.wear[x.c] = id; save(); SFX.play('magic'); view('shop'); sparkle($('.shophead svg'), 10); return; }
  if (x.ch) { const ref = chapterRef(x.ch); toast(`🏆 Diesen Gegenstand bekommst du, wenn du in ${esc(ref.s.n)} den Wächter in Kapitel ${ref.k + 1} besiegst.`); return; }
  if (DB.crystals < x.p) { toast(`Dir fehlen noch ${x.p - DB.crystals} 💎. Übe weiter, dann klappt es!`); return; }
  DB.crystals -= x.p; DB.owned.push(id); DB.wear[x.c] = id; save(); SFX.play('coin'); toast(`🎁 ${esc(x.n)} gekauft!`); view('shop'); sparkle($('.shophead svg'), 16);
};

// ---------- Urkunde ----------
VIEWS.cert = m => {
  const d = new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  m.innerHTML = `<div class="wrap center"><div class="cert paper"><div class="seal">🏅</div><h1>Urkunde</h1><p>Hiermit wird</p><h2 class="cname">${esc(nameOf())}</h2>
    <p>zum <b>${esc(SUBJ.cert.title)}</b> ernannt.</p><div>${avatarSVG(DB.wear, 90)}</div>
    <p class="small">${esc(SUBJ.cert.line)}</p><p class="small">${d}<br>gez. Meisterin Mirabella 🧙‍♀️</p></div>
    <div class="btnrow noprint"><button class="btn ghost" onclick="window.print()">🖨️ Drucken</button><button class="btn" data-act="tab" data-v="map">Zur Karte</button></div></div>`;
  setTimeout(() => sparkle($('.seal'), 30), 200);
};

// ---------- Mehr: Einstellungen und Elternbereich ----------
VIEWS.more = m => {
  const s = DB.set;
  const rows = SUBJECTS.filter(x => x.ready).map(sj => `<tr><th colspan="6">${sj.e} ${esc(sj.n)}: ${esc(sj.topic)}</th></tr>` + sj.chapters.map((c, k) => { const st = chs(c.id); const pct = st.total ? Math.round(st.right / st.total * 100) + ' %' : '–';
    return `<tr><td>${k + 1}. ${esc(c.n)}</td><td>${st.learn ? '✔' : '–'}</td><td>${st.lvl}</td><td>${pct}</td><td>${'★'.repeat(st.best) || '–'}</td><td>${st.boss ? '✔' : st.bossTries ? `${st.bossTries}×` : '–'}</td></tr>`; }).join('')).join('');
  const weak = Object.entries(DB.skills).filter(([, v]) => v.t >= 2).map(([g, v]) => [g, v.r / v.t, v.t]).sort((a, b) => a[1] - b[1]).slice(0, 5);
  const days = Array.from({ length: 14 }, (_, i) => new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10));
  m.innerHTML = `<div class="wrap"><h1>⚙️ Mehr</h1>
    <div class="card"><h3>Einstellungen</h3>
      <label class="sw-row"><span>Name</span><input id="nm" value="${esc(DB.name)}" maxlength="16"></label>
      <label class="sw-row"><span>Töne</span><input type="checkbox" id="snd" ${s.sound ? 'checked' : ''}></label>
      <label class="sw-row"><span>Texte automatisch vorlesen</span><input type="checkbox" id="auto" ${s.auto ? 'checked' : ''}></label>
      <div class="sw-row voicerow"><span>Stimme</span><div class="vsel"><select id="voice"></select><button class="btn ghost small" id="vtest">▶ Probehören</button></div></div>
      <label class="sw-row"><span>Vorlese-Tempo</span><input type="range" id="rate" min="0.7" max="1.2" step="0.05" value="${s.rate}"></label>
      <details class="voicehelp"><summary>💡 So klingt die Stimme noch natürlicher</summary>
        <p><b>iPhone und iPad:</b> Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch. Dort eine Stimme mit „Premium“ oder „Erweitert“ laden, z. B. <i>Anna (Premium)</i> oder <i>Helena (Erweitert)</i>. Danach die App neu öffnen und hier auswählen.</p>
        <p><b>Mac:</b> Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → Stimmen verwalten → Deutsch.</p>
        <p><b>Windows:</b> Im Browser Microsoft Edge gibt es sehr natürliche Stimmen wie <i>Katja (Natural)</i> oder <i>Seraphina (Natural)</i>.</p>
        <p><b>Android:</b> Einstellungen → Sprachausgabe → Google-Sprachausgabe → Sprachdaten für Deutsch laden.</p>
        <p>Stimmen mit dem Zeichen ⭐ klingen besonders menschlich.</p></details>
      <button class="btn ghost small" data-act="go" data-v="story" data-arg="prolog">📜 Prolog ${esc(SUBJ.n)} noch einmal ansehen</button>
      ${DB.done[SUBJ.id] ? '<button class="btn ghost small" data-act="tab" data-v="cert">🎓 Urkunde ansehen</button>' : ''}
    </div>
    <div class="card"><h3>👪 Für Eltern und Lehrkräfte</h3>
      <p class="tiny">Fortschritt pro Kapitel. „Stufe“ passt sich automatisch an: ab 7 von 8 richtig geht es eine Stufe hoch, bei 3 oder weniger eine zurück. Die Prüfung wird ab ★★ beim Üben frei, das nächste Kapitel nach der Prüfung.</p>
      <div class="tablewrap"><table><tr><th>Kapitel</th><th>Gelernt</th><th>Stufe</th><th>Richtig</th><th>Üben</th><th>Prüfung</th></tr>${rows}</table></div>
      ${weak.length ? `<h4>Am schwersten fällt gerade</h4><ul>${weak.map(([g, r, t]) => `<li>${esc(window.SKILL[g] || g)}: ${Math.round(r * 100)} % auf Anhieb richtig (${t} Aufgaben)</li>`).join('')}</ul>` : ''}
      <h4>Aufgaben der letzten 14 Tage</h4><div class="days">${days.map(d => `<div title="${d}"><i style="height:${Math.min(100, (DB.log[d] || 0) * 3)}%"></i><small>${d.slice(8)}</small></div>`).join('')}</div>
      <label class="sw-row"><span>Alle Kapitel freischalten</span><input type="checkbox" id="ua" ${s.unlockAll ? 'checked' : ''}></label>
      <button class="btn danger small" id="reset">Fortschritt löschen</button>
    </div>
    <p class="tiny center">Alle Daten bleiben auf diesem Gerät. <a href="../">Zurück zu Lesehelden</a></p></div>`;
  $('#nm').onchange = e => { DB.name = e.target.value.trim().slice(0, 16) || DB.name; save(); };
  $('#snd').onchange = e => { s.sound = e.target.checked; save(); };
  $('#auto').onchange = e => { s.auto = e.target.checked; save(); };
  $('#rate').onchange = e => { s.rate = +e.target.value; save(); say('So schnell lese ich vor.'); };
  const fillVoices = () => {
    const sel = $('#voice'); if (!sel) return;
    const vs = TTS.voices, cur = TTS.voice();
    sel.innerHTML = vs.length ? vs.map(v => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${voiceScore(v) >= 80 ? '⭐ ' : ''}${esc(v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*German.*$/i, ''))} (${voiceQuality(v)})</option>`).join('') : '<option>Keine deutsche Stimme gefunden</option>';
    sel.disabled = !vs.length;
  };
  fillVoices(); TTS.listeners = [fillVoices];
  $('#voice').onchange = e => { s.voice = e.target.value; save(); say(`Hallo ${nameOf()}! So klinge ich. Wollen wir zusammen zaubern?`); };
  $('#vtest').onclick = () => say(`Hallo ${nameOf()}! So klinge ich. Wollen wir zusammen zaubern?`);
  $('#ua').onchange = e => { s.unlockAll = e.target.checked; save(); };
  let armed = false;
  $('#reset').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Wirklich alles löschen? Nochmal tippen'; return; } localStorage.removeItem(KEY); DB = FRESH(); save(); view('intro'); };
};

// ---------- Start ----------
// Während einer Runde ist die Navigation ausgeblendet
function enterRun(kind, id) { TTS.stop(); CUR = ['run']; $('#tabbar').hidden = true; $('#main').scrollTop = 0; startRun(kind, id); }
ACT.practice = id => enterRun('practice', id);
ACT.boss = id => enterRun('boss', id);
ACT.review = () => enterRun('review', null);
window.addEventListener('load', () => { if (!DB.name) view('intro'); else view('home'); });
