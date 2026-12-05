// Zauberlehrling – das Zauberbuch: Ledereinband, vergilbte Seiten, Umblättern
'use strict';
let BOOKPG = 0;
const ALCH = ['☉', '☽', '☿', '♄', '♃', '♀', '♂', '△', '▽', '✶', '☊'].map(x => x + '\uFE0E'); // Alchemie-Zeichen, als Text (nicht als Emoji)
const ROMAN = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'][n] || String(n);
function bookPages() {
  const pages = [{ k: 'title' }, { k: 'toc' }];
  SUBJECTS.filter(s => s.ready).forEach(s => s.chapters.filter(c => c.book).forEach(c => pages.push({ k: 'spell', s, c })));
  pages.push({ k: 'end' });
  return pages;
}
// zufällige, aber pro Seite gleichbleibende Gebrauchsspuren
function wear(seed) {
  const r = i => ((Math.sin(seed * 97.3 + i * 13.1) + 1) / 2);
  return `--stain-x:${Math.round(r(1) * 70 + 10)}%;--stain-y:${Math.round(r(2) * 60 + 20)}%;--stain-s:${Math.round(r(3) * 60 + 70)}px;--ring-x:${Math.round(r(4) * 60 + 20)}%;--ring-y:${Math.round(r(5) * 50 + 40)}%;--rot:${(r(6) * 1.6 - .8).toFixed(2)}deg`;
}
function pageHTML(p, i, total) {
  const deco = `<span class="alch a1">${ALCH[i % ALCH.length]}</span><span class="alch a2">${ALCH[(i + 4) % ALCH.length]}</span>`;
  const foot = `<div class="pfoot">❧ ${ROMAN(i + 1)} ❧</div>`;
  let body = '';
  if (p.k === 'title') body = `<div class="ptitlepage"><div class="orn">✠</div><h1 class="goth">Zauberbuch</h1><p class="sub">der geheimen Rechenkünste</p>
      <div class="sigil"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="40"/><path d="M60 8 L105 86 L15 86 Z"/><path d="M60 112 L15 34 L105 34 Z"/><text x="60" y="68" text-anchor="middle">☿</text></svg></div>
      <p class="exlibris">Ex Libris</p><p class="owner">${esc(nameOf())}</p><p class="tiny2">Schüler der Zauberschule · Rang: ${RANKS[rankOf(DB.xp)][1]}</p></div>`;
  else if (p.k === 'toc') {
    const all = bookPages();
    body = `<h2 class="goth">Inhalt</h2><ol class="toc">${all.map((q, j) => q.k === 'spell' ? `<li><button data-act="bookgo" data-v="${j}"><span>${chs(q.c.id).learn ? esc(q.c.book.spruch) : '· · ·'}</span><i></i><b>${ROMAN(j + 1)}</b></button><small>${esc(q.s.n)} · ${esc(q.c.n)}</small></li>` : '').join('')}</ol>
      <p class="hint">Tippe auf einen Spruch, um dorthin zu blättern. Neue Seiten erscheinen, wenn du in einem Kapitel gelernt hast.</p>`;
  }
  else if (p.k === 'end') body = `<div class="ptitlepage"><div class="orn">✧</div><h2 class="goth">Leere Seiten …</h2><p>Hier ist noch Platz für neue Zaubersprüche.<br>Sie erscheinen, sobald neue Regionen der Zauberwelt erwachen.</p><div class="quill">🪶</div></div>`;
  else {
    const c = p.c, b = c.book, learned = chs(c.id).learn;
    if (!learned) body = `<div class="faded"><h2 class="goth">${esc(b.spruch)}</h2><p class="ghost">${esc(b.rule)}</p><div class="blot"></div><p class="lockmsg">Diese Seite ist noch verblasst.<br>Lerne in „${esc(c.n)}“, dann erscheint die Schrift wieder.</p></div>`;
    else {
      const letter = /^[A-Za-zÄÖÜäöü]/.test(b.rule), first = letter ? b.rule.charAt(0) : '', rest = letter ? b.rule.slice(1) : b.rule;
      body = `<div class="spellhead"><span class="ill">${c.e}</span><div><p class="kap">${esc(p.s.n)} · Kapitel ${p.s.chapters.indexOf(c) + 1}</p><h2 class="goth spr">${esc(b.spruch)}</h2></div>
          <button class="seal" data-act="booksay" aria-label="Vorlesen">🔊</button></div>
        <h3 class="ptitle2">${esc(b.title)}</h3>
        <p class="rule">${first ? `<span class="initial">${esc(first)}</span>` : ''}${esc(rest)}</p>
        <div class="formulabox"><span class="corner tl">❦</span><span class="corner br">❦</span>${esc(b.formula)}</div>
        <p class="exh">Beispiele</p><div class="exs">${b.ex.map(l => `<p>${esc(l)}</p>`).join('')}</div>
        <p class="warn">☠ ${esc(b.warn)}</p>`;
    }
  }
  return `<div class="bpage${p.k === 'spell' && !chs(p.c.id).learn ? ' locked' : ''}" style="${wear(i + 1)}" data-say="${p.k === 'spell' ? esc(`${p.c.book.spruch}. ${p.c.book.title}. ${p.c.book.rule} ${p.c.book.formula.replace(/\s{3}/g, '. ')}`) : ''}">
    <div class="stain"></div><div class="ring"></div>${i % 3 === 1 ? '<div class="splat"></div>' : ''}${deco}<div class="pcontent">${body}</div>${foot}</div>`;
}
VIEWS.book = (m, open) => {
  const pages = bookPages();
  if (open) { const j = pages.findIndex(p => p.c && p.c.id === open); if (j >= 0) BOOKPG = j; }
  BOOKPG = Math.max(0, Math.min(BOOKPG, pages.length - 1));
  const showCover = !open && !VIEWS.book.opened;
  m.innerHTML = `<div class="wrap bookwrap">
    <div class="tome${showCover ? ' closed' : ''}" id="tome">
      <div class="cover" id="cover" data-act="bookopen"><div class="cframe"><div class="ccorner c1"></div><div class="ccorner c2"></div><div class="ccorner c3"></div><div class="ccorner c4"></div>
        <div class="cgoth">Zauberbuch</div><div class="cmed"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><path d="M60 14 L100 84 L20 84 Z"/><path d="M60 106 L20 36 L100 36 Z"/><text x="60" y="70" text-anchor="middle">☉</text></svg></div>
        <div class="cname">${esc(nameOf())}</div><div class="ctap">Tippe zum Öffnen</div></div><div class="clasp"></div></div>
      <div class="leaves"><div class="ribbon"></div>
        <div class="pagestack" id="pstack">${pageHTML(pages[BOOKPG], BOOKPG, pages.length)}</div>
      </div>
    </div>
    <div class="booknav"${showCover ? ' hidden' : ''}><button class="bnav" data-act="bookprev" ${BOOKPG ? '' : 'disabled'} aria-label="Zurückblättern">☚</button><span class="bpos">Seite ${BOOKPG + 1} von ${pages.length}</span><button class="bnav" data-act="booknext" ${BOOKPG < pages.length - 1 ? '' : 'disabled'} aria-label="Weiterblättern">☛</button></div>
  </div>`;
  // Wischen zum Blättern
  const st = $('#pstack'); let x0 = null;
  st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  st.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (dx < -50) ACT.booknext(); else if (dx > 50) ACT.bookprev(); }, { passive: true });
};
ACT.bookopen = () => {
  const tome = $('#tome'); if (!tome || !tome.classList.contains('closed')) return;
  SFX.play('magic'); tome.classList.add('opening');
  setTimeout(() => { VIEWS.book.opened = true; tome.classList.remove('closed', 'opening'); const nav = $('.booknav'); if (nav) nav.hidden = false; }, 900);
};
function flipTo(j) {
  const pages = bookPages(); if (j < 0 || j >= pages.length || j === BOOKPG) return;
  const st = $('#pstack'); if (!st || st.querySelector('.flip')) return;
  const fwd = j > BOOKPG, oldHTML = st.innerHTML; BOOKPG = j;
  const newHTML = pageHTML(pages[j], j, pages.length);
  TTS.stop(); SFX.play('swap');
  if (fwd) { st.innerHTML = newHTML + `<div class="flip fwd">${oldHTML}</div>`; }
  else { st.innerHTML = oldHTML + `<div class="flip back">${newHTML}</div>`; }
  const f = st.querySelector('.flip'); void f.offsetWidth; f.classList.add('go');
  setTimeout(() => { st.innerHTML = newHTML; }, 760);
  const nav = $('.booknav');
  if (nav) { nav.querySelector('[data-act=bookprev]').disabled = !j; nav.querySelector('[data-act=booknext]').disabled = j >= pages.length - 1; nav.querySelector('.bpos').textContent = `Seite ${j + 1} von ${pages.length}`; }
}
ACT.booknext = () => flipTo(BOOKPG + 1);
ACT.bookprev = () => flipTo(BOOKPG - 1);
ACT.bookgo = v => flipTo(+v);
ACT.booksay = (v, b) => { const p = b.closest('.bpage'); if (p && p.dataset.say) say(p.dataset.say); };
document.addEventListener('keydown', e => { if (CUR[0] !== 'book') return; if (e.key === 'ArrowRight') ACT.booknext(); if (e.key === 'ArrowLeft') ACT.bookprev(); });
