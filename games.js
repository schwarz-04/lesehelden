// Fach-Spiele: Mathe, Englisch, Natur und Technik, Kunst. Wird nach learn.js geladen.

GAMES.forEach(g => { g.s = g.s || 'deutsch'; });
GAMES.push(
  { id: 'rakete', s: 'mathe', e: '🚀', n: 'Rechen-Rakete', d: 'Rechne so schnell du kannst! Die Aufgaben werden immer schwerer.', how: 'Du hast eine Minute Zeit. Rechne im Kopf und tippe auf das richtige Ergebnis. Je mehr du schaffst, desto schwerer werden die Aufgaben.' },
  { id: 'memory', s: 'englisch', e: '🃏', n: 'Word-Memory', d: 'Finde das englische Wort und seine deutsche Bedeutung.', how: 'Decke immer zwei Karten auf. Finde das englische Wort und das passende deutsche Wort mit Bild. Englische Wörter werden vorgelesen.' },
  { id: 'sortierer', s: 'nut', e: '🧪', n: 'Forscher-Sortierer', d: 'Ordne Tiere, Stoffe und Sinne der richtigen Gruppe zu.', how: 'Lies, was auf der Karte steht. Tippe dann auf die Gruppe, zu der es gehört.' },
  { id: 'mischer', s: 'kunst', e: '🎨', n: 'Farben-Mischer', d: 'Welche zwei Farben ergeben die Farbe im Kreis?', how: 'Oben siehst du eine Farbe. Tippe auf die zwei Farbtöpfe, aus denen du sie mischen kannst.' }
);
Object.assign(GAME_TIPS, {
  rakete: 'Rechne in Schritten: erst die Zehner, dann die Einer. Beim Einmaleins hilft dir die Umkehraufgabe.',
  memory: 'Merke dir, wo welche Karte liegt. Sprich die englischen Wörter leise nach, dann merkst du sie dir besser.',
  sortierer: 'Lies jede Karte bis zum Ende. Überlege dann: Welches Merkmal passt zu welcher Gruppe?',
  mischer: 'Grundfarben sind Rot, Gelb und Blau. Mit Weiß wird eine Farbe heller, mit Schwarz dunkler.'
});

// ---------- Mathe: Rechen-Rakete ----------
GAMEPLAY.rakete = (m, g) => {
  const TOT = 60; let left = TOT, score = 0, wrong = 0, cur = null, lock = false;
  const task = () => {
    const lv = score < 5 ? 0 : score < 10 ? 1 : score < 15 ? 2 : 3; let q, a;
    if (lv === 0) { const plus = Math.random() < .5; const x = ri(12, 80), y = plus ? ri(5, 99 - x) : ri(5, x - 2); q = `${x} ${plus ? '+' : '−'} ${y}`; a = plus ? x + y : x - y; }
    else if (lv === 1) { const x = ri(3, 10), y = ri(3, 10); if (Math.random() < .6) { q = `${x} · ${y}`; a = x * y; } else { q = `${x * y} : ${x}`; a = y; } }
    else if (lv === 2) { const plus = Math.random() < .5; const x = ri(120, 800), y = ri(12, 99); q = `${x} ${plus ? '+' : '−'} ${y}`; a = plus ? x + y : x - y; }
    else { const x = ri(2, 9) * 10, y = ri(3, 9); if (Math.random() < .5) { q = `${x} · ${y}`; a = x * y; } else { const n = -ri(2, 15), y = ri(3, 20); q = `${fmt(n)} + ${y}`; a = n + y; } }
    const off = uniq(shuffle([a + 1, a - 1, a + 10, a - 10, a + 2, a - 2].filter(v => v !== a)), 2);
    return { q, a, opts: shuffle([a, ...off]) };
  };
  m.innerHTML = `<div class="wrap">${gameHead(g, '<span class="pill" id="sc">✅ 0</span>')}<div class="timer"><i id="tm" style="width:100%"></i></div>
    <div class="flash rocket" id="rq"></div><div class="opts three" id="ro"></div>
    <p class="muted small center" style="margin-top:12px" id="rl">🚀 Startstufe</p></div>`;
  bindQuit(m);
  const show = () => {
    cur = task(); lock = false;
    $('#rq', m).textContent = cur.q + ' = ?';
    $('#ro', m).innerHTML = cur.opts.map(v => `<button class="opt" data-v="${v}">${fmt(v)}</button>`).join('');
    $('#rl', m).textContent = ['🚀 Startstufe: Plus und Minus', '🚀🚀 Stufe 2: Einmaleins', '🚀🚀🚀 Stufe 3: Große Zahlen', '🌟 Profi-Stufe'][score < 5 ? 0 : score < 10 ? 1 : score < 15 ? 2 : 3];
    $$('.opt', m).forEach(b => b.onclick = () => {
      if (lock || left <= 0) return; lock = true;
      const r = b.getBoundingClientRect();
      if (+b.dataset.v === cur.a) { score++; b.classList.add('right'); SFX.play('ok'); floaty('+1', r.left + r.width / 2, r.top); }
      else { wrong++; b.classList.add('wrong'); SFX.play('bad'); $$('.opt', m).forEach(x => { if (+x.dataset.v === cur.a) x.classList.add('right'); }); }
      $('#sc', m).textContent = '✅ ' + score;
      setTimeout(() => { if ($('#rq')) show(); }, +b.dataset.v === cur.a ? 350 : 1100);
    });
  };
  show();
  const iv = setInterval(() => {
    if (!$('#tm')) { clearInterval(iv); return; }
    left--; $('#tm').style.width = (left / TOT * 100) + '%';
    if (left <= 0) { clearInterval(iv); const extra = {};
      if (score >= 10) extra.good = ['Du hast das Einmaleins-Level erreicht!'];
      if (wrong > score / 2) extra.better = ['Lieber etwas langsamer rechnen und dafür richtig. Fehler kosten Zeit.'];
      gameEnd(g, score, Math.max(15, score), `${plural(score, 'Aufgabe', 'Aufgaben')} in 60 Sekunden${wrong ? ', ' + plural(wrong, 'Fehler', 'Fehler') : ', kein einziger Fehler'}.`, extra); }
  }, 1000);
  cleanup = () => clearInterval(iv);
};

// ---------- Englisch: Word-Memory ----------
GAMEPLAY.memory = (m, g) => {
  const seen = new Set(), pool = shuffle(VOCAB.filter(v => v[2] && !/[ ]/.test(v[0]) && v[0].length <= 9)).filter(v => !seen.has(v[2]) && seen.add(v[2])).slice(0, 6);
  const cards = shuffle(pool.flatMap((v, k) => [{ k, en: true, t: v[0] }, { k, en: false, t: `${v[2]} ${v[1]}` }]));
  let open = [], found = 0, moves = 0, busy = false; const t0 = Date.now();
  m.innerHTML = `<div class="wrap">${gameHead(g, '<span class="pill" id="mv">🔄 0</span>')}<p class="center muted" style="margin:0 0 10px">Finde die Paare: Englisch und Deutsch</p>
    <div class="memgrid">${cards.map((c, j) => `<button class="mem" data-j="${j}" aria-label="Karte ${j + 1}"><span class="back">❓</span><span class="face"${c.en ? ' lang="en"' : ''}>${esc(c.t)}</span></button>`).join('')}</div></div>`;
  bindQuit(m);
  $$('.mem', m).forEach(b => b.onclick = () => {
    const j = +b.dataset.j, c = cards[j];
    if (busy || b.classList.contains('up')) return;
    b.classList.add('up'); SFX.play('tap'); open.push(j);
    if (c.en) TTS.say(c.t, { lang: 'en', quiet: true });
    if (open.length < 2) return;
    moves++; $('#mv', m).textContent = '🔄 ' + moves;
    const [a, bb] = open.map(x => cards[x]); const els = open.map(x => $(`.mem[data-j="${x}"]`, m)); open = [];
    if (a.k === bb.k && a.en !== bb.en) {
      found++; els.forEach(e => e.classList.add('done')); SFX.play('ok');
      const v = pool[a.k]; setTimeout(() => TTS.say(v[0], { lang: 'en', quiet: true }), 500);
      if (found === pool.length) setTimeout(() => {
        const sc = Math.max(1, Math.min(12, 18 - moves)), extra = {};
        extra.good = [`Du hast alle ${pool.length} Paare in ${moves} Zügen gefunden.`];
        extra.better = sc < 9 ? ['Merke dir genau, wo die Karten liegen. Dann brauchst du weniger Züge.'] : ['Sag die englischen Wörter laut, wenn du sie aufdeckst.'];
        gameEnd(g, sc, 12, `${moves} Züge in ${Math.round((Date.now() - t0) / 1000)} Sekunden. Neue Wörter: ${pool.map(v => v[0]).join(', ')}`, extra);
      }, 1300);
    } else { busy = true; setTimeout(() => { els.forEach(e => e.classList.remove('up')); busy = false; }, 1100); }
  });
};

// ---------- Natur und Technik: Forscher-Sortierer ----------
GAMEPLAY.sortierer = (m, g) => {
  const p = P(), st = p.games.sortierer = p.games.sortierer || { plays: 0, best: 0 };
  const set = NUT_SORT[(st.plays || 0) % NUT_SORT.length], N = Math.min(10, set.items.length);
  const items = shuffle(set.items).slice(0, N); let i = 0, score = 0; const misses = [];
  const round = () => {
    if (CUR !== 'game') return;
    if (i >= N) { const extra = {}; if (misses.length) extra.better = ['Schau dir diese Karten nochmal an: ' + misses.slice(0, 4).join('; ') + '.'];
      gameEnd(g, score, N, `Thema: ${set.n}`, extra); return; }
    const [t, k] = items[i];
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}<p class="center muted" style="margin:0 0 8px">${esc(set.n)}</p>
      <div class="sortcard ${sylClass()}" id="sc"><div>${textHTML(t)}</div></div>
      <div class="buckets${set.b.length > 3 ? ' many' : ''}">${set.b.map((b, j) => `<button class="btn bucket" data-j="${j}">${esc(b)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn sm" id="hear">🔊 Vorlesen</button></div></div>`;
    bindQuit(m);
    $('#hear', m).onclick = () => TTS.say(t);
    $('#sc', m).onclick = e => { const w = e.target.closest('.w'); if (w) wordPop(w, w.textContent.replace(/[^\p{L}\d-]/gu, '')); };
    let done = false;
    $$('.bucket', m).forEach(b => b.onclick = () => {
      if (done) return; done = true;
      const ok = +b.dataset.j === k;
      if (ok) { score++; b.classList.add('rightb'); SFX.play('ok'); }
      else { b.classList.add('wrongb'); SFX.play('bad'); $(`.bucket[data-j="${k}"]`, m).classList.add('rightb'); misses.push(`${t.replace(/^\S*\p{Extended_Pictographic}\S*\s/u, '')} → ${set.b[k]}`); }
      i++; setTimeout(round, ok ? 700 : 1600);
    });
  };
  round();
};

// ---------- Kunst: Farben-Mischer ----------
GAMEPLAY.mischer = (m, g) => {
  const N = 8; const targets = shuffle(MIXES.slice(0, 3)).concat(shuffle(MIXES.slice(3))).slice(0, N); let i = 0, score = 0;
  const keys = Object.keys(PAINTS);
  const round = () => {
    if (CUR !== 'game') return;
    if (i >= N) { gameEnd(g, score, N, 'Punkte gibt es für richtige Mischungen beim ersten Versuch.'); return; }
    const x = targets[i]; let sel = [], tries = 0;
    m.innerHTML = `<div class="wrap">${gameHead(g, `<span class="pill">${i + 1}/${N}</span>`)}
      <div class="center"><div class="swatch big" id="tg" style="background:${x.c}"></div><h2 style="margin:8px 0 2px">${esc(x.n)}</h2><p class="muted" style="margin:0 0 12px" id="mx">Welche zwei Farben brauchst du?</p></div>
      <div class="pots">${keys.map(k => `<button class="pot" data-k="${k}"><span class="swatch" style="background:${PAINTS[k].c}"></span><span>${PAINTS[k].n}</span></button>`).join('')}</div></div>`;
    bindQuit(m);
    $$('.pot', m).forEach(b => b.onclick = () => {
      if (sel.length >= 2) return;
      const k = b.dataset.k; if (sel.includes(k)) { sel = sel.filter(z => z !== k); b.classList.remove('on'); return; }
      sel.push(k); b.classList.add('on'); SFX.play('tap');
      if (sel.length < 2) return;
      const ok = x.p.every(z => sel.includes(z));
      if (ok) {
        if (!tries) score++; SFX.play('ok'); $('#mx', m).innerHTML = `<b style="color:var(--ok)">✅ ${esc(x.x)}</b>`; $('#tg', m).classList.add('pop2');
        TTS.say(x.x, { quiet: true }); i++; setTimeout(round, 1900);
      } else {
        tries++; SFX.play('bad');
        $('#mx', m).innerHTML = tries >= 2 ? `<b>💡 ${esc(x.x)}</b>` : `Fast! ${x.p.includes('weiss') ? 'Hellere Farben brauchen Weiß.' : x.p.includes('schwarz') ? 'Dunklere Farben brauchen Schwarz.' : 'Denk an die Grundfarben Rot, Gelb und Blau.'}`;
        setTimeout(() => { if (!$('.pot', m)) return; sel = []; $$('.pot', m).forEach(z => z.classList.remove('on'));
          if (tries >= 2) { x.p.forEach(z => $(`.pot[data-k="${z}"]`, m).classList.add('on')); i++; setTimeout(round, 1800); } }, 900);
      }
    });
  };
  round();
};
