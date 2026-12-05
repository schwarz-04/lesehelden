// Zauberlehrling – Weltkarte und Regionskarten
// Eine gezeichnete Landkarte (SVG) mit Wegpunkten. Der Zauberlehrling läuft auf den Wegen
// von Punkt zu Punkt. Antippen eines Punktes: hinlaufen. Nochmal antippen oder „Betreten“: hinein.
'use strict';

// ---------- Weg-Engine ----------
// Kurve zwischen zwei Punkten (quadratische Bézierkurve, seitlich ausgebeult)
function edgePath(a, b, bend = 0) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const cx = mx - dy / len * bend, cy = my + dx / len * bend;
  return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
}
function routeBFS(nodes, edges, from, to, canPass) {
  const prev = { [from]: null }, q = [from];
  while (q.length) {
    const cur = q.shift(); if (cur === to) break;
    edges.forEach((e, i) => {
      const nb = e[0] === cur ? e[1] : e[1] === cur ? e[0] : null;
      if (nb && !(nb in prev) && (nb === to || canPass(nb))) { prev[nb] = { from: cur, edge: i }; q.push(nb); }
    });
  }
  if (!(to in prev)) return null;
  const steps = []; let c = to;
  while (prev[c]) { steps.unshift({ edge: prev[c].edge, from: prev[c].from, to: c }); c = prev[c].from; }
  return steps;
}
// Baut eine Karte in el. cfg: { id, vb:[w,h], art, nodes:[{id,x,y,e,label,sub,locked,done,cls}], edges:[[a,b,bend,locked]], pos, onSelect, onEnter, canGo }
function pathMap(el, cfg) {
  const byId = Object.fromEntries(cfg.nodes.map(n => [n.id, n]));
  let pos = byId[cfg.pos] ? cfg.pos : cfg.nodes[0].id, moving = false, sel = pos;
  const [W, H] = cfg.vb;
  const roads = cfg.edges.map((e, i) => {
    const d = edgePath(byId[e[0]], byId[e[1]], e[2] || 0);
    return `<path class="road-bed" d="${d}"/><path class="road${e[3] ? ' locked' : ''}" id="${cfg.id}-e${i}" d="${d}"/>`;
  }).join('');
  const nodes = cfg.nodes.map(n => `<g class="mnode${n.locked ? ' locked' : ''}${n.done ? ' done' : ''}${n.cls ? ' ' + n.cls : ''}" data-node="${n.id}" transform="translate(${n.x} ${n.y})" role="button" tabindex="0" aria-label="${esc(n.label)}">
      <circle class="halo" r="30"/><circle class="disc" r="${n.r || 22}"/>${n.done ? '<circle class="ring" r="26"/>' : ''}
      <text class="ne" y="8" text-anchor="middle">${n.locked ? '🔒' : n.e}</text>
      ${n.label ? `<g class="plate" transform="translate(0 ${(n.r || 22) + 16})"><rect x="${-n.label.length * 4.1 - 8}" y="-11" width="${n.label.length * 8.2 + 16}" height="20" rx="8"/><text y="4" text-anchor="middle">${esc(n.label)}</text></g>` : ''}
      ${n.badge ? `<text class="badge" x="18" y="-16" text-anchor="middle">${n.badge}</text>` : ''}
    </g>`).join('');
  el.innerHTML = `<svg class="worldsvg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
    <defs>
      <filter id="${cfg.id}-rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .08"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
    </defs>
    ${cfg.art}<g class="roads">${roads}</g><g class="nodes">${nodes}</g>
    <g class="walker" id="${cfg.id}-walker"><ellipse class="shadow" cx="0" cy="2" rx="13" ry="4"/><g class="body"><g class="flip">${avatarSVG(DB.wear, 34).replace('<svg ', '<svg x="-17" y="-52" ')}</g></g></g>
  </svg>`;
  const svg = el.querySelector('svg'), walker = svg.querySelector('.walker'), flip = walker.querySelector('.flip');
  const place = (x, y) => walker.setAttribute('transform', `translate(${x} ${y - 14})`);
  place(byId[pos].x, byId[pos].y);
  const markSel = () => svg.querySelectorAll('.mnode').forEach(g => g.classList.toggle('sel', g.dataset.node === sel));
  markSel();
  function follow(y) { if (cfg.follow) cfg.follow(y / H); }
  function walk(to) {
    if (moving) return;
    if (to === pos) { cfg.onSelect(byId[to], true); return; }
    const steps = routeBFS(cfg.nodes, cfg.edges, pos, to, id => cfg.canGo(byId[id]));
    if (!steps) { cfg.onBlocked && cfg.onBlocked(byId[to]); return; }
    moving = true; sel = to; markSel(); walker.classList.add('walking'); SFX.play('swap');
    let k = 0;
    const next = () => {
      if (k >= steps.length) { moving = false; walker.classList.remove('walking'); pos = to; cfg.onArrive && cfg.onArrive(to); cfg.onSelect(byId[to], false); return; }
      const st = steps[k++], path = svg.getElementById ? svg.getElementById(`${cfg.id}-e${st.edge}`) : svg.querySelector(`#${cfg.id}-e${st.edge}`);
      const L = path.getTotalLength(), fwd = cfg.edges[st.edge][0] === st.from, dur = Math.max(260, L / .3);
      const t0 = performance.now(); let lastX = null;
      const tick = now => {
        const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const p = path.getPointAtLength((fwd ? e : 1 - e) * L);
        if (lastX !== null && Math.abs(p.x - lastX) > .2) flip.setAttribute('transform', p.x < lastX ? 'scale(-1 1)' : '');
        lastX = p.x; place(p.x, p.y); follow(p.y);
        if (t < 1) requestAnimationFrame(tick); else next();
      };
      requestAnimationFrame(tick);
    };
    next();
  }
  svg.addEventListener('click', e => { const g = e.target.closest('.mnode'); if (g) walk(g.dataset.node); });
  svg.addEventListener('keydown', e => { const g = e.target.closest('.mnode'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); walk(g.dataset.node); } });
  cfg.onSelect(byId[pos], false, true);
  return { walk, get pos() { return pos; } };
}

// ---------- Weltkarte (Regionen = Fächer) ----------
const REGION_POS = {
  hub: { x: 200, y: 300 },
  mathe: { x: 98, y: 150 },
  englisch: { x: 300, y: 128 },
  deutsch: { x: 92, y: 440 },
  nut: { x: 306, y: 452 }
};
const WORLD_ART = `
  <rect width="400" height="580" fill="#2d6fb3"/>
  <g class="waves">${Array.from({ length: 22 }, (_, i) => `<path d="M${(i * 53) % 380 + 6} ${(i * 97) % 560 + 12} q5 -4 10 0 t10 0" />`).join('')}</g>
  <path class="land" d="M40 70 Q70 30 150 42 Q200 20 236 48 Q262 70 250 110 Q246 150 282 182 Q330 200 362 236 Q392 290 372 360 Q392 420 380 480 Q360 548 286 552 Q220 566 170 548 Q100 560 52 520 Q14 470 30 410 Q10 350 34 300 Q12 240 34 190 Q14 120 40 70 Z"/>
  <path class="land-edge" d="M40 70 Q70 30 150 42 Q200 20 236 48 Q262 70 250 110 Q246 150 282 182 Q330 200 362 236 Q392 290 372 360 Q392 420 380 480 Q360 548 286 552 Q220 566 170 548 Q100 560 52 520 Q14 470 30 410 Q10 350 34 300 Q12 240 34 190 Q14 120 40 70 Z"/>
  <!-- Sprachenküste: Insel mit Leuchtturm im Meer -->
  <path class="land" d="M262 92 Q290 62 340 70 Q378 84 372 122 Q366 160 326 166 Q286 168 270 140 Q254 116 262 92 Z"/>
  <path class="land-edge" d="M262 92 Q290 62 340 70 Q378 84 372 122 Q366 160 326 166 Q286 168 270 140 Q254 116 262 92 Z"/>
  <path class="sand" d="M270 140 Q286 168 326 166 Q366 160 372 122 Q360 150 326 156 Q292 158 270 140 Z"/>
  <path class="bridge" d="M262 162 L282 186" />
  <text x="352" y="104" font-size="24">🗼</text><text x="232" y="98" font-size="20">⛵</text><text x="352" y="210" font-size="18">🐋</text><text x="300" y="98" font-size="14">🏠</text><text x="276" y="112" font-size="13">🎡</text>
  <!-- Rechengebirge -->
  <g class="mountains">
    <path d="M40 200 L78 120 L112 200 Z" fill="#7a6aa8"/><path d="M66 145 L78 120 L90 145 L82 140 L76 148 Z" fill="#fff"/>
    <path d="M90 196 L138 96 L184 196 Z" fill="#8f7cc4"/><path d="M122 130 L138 96 L154 130 L144 124 L136 134 Z" fill="#fff"/>
    <path d="M150 200 L190 140 L226 200 Z" fill="#6f5fa0"/><path d="M180 156 L190 140 L200 156 L193 152 Z" fill="#fff"/>
    <path d="M46 92 L70 56 L94 92 Z" fill="#6f5fa0"/>
  </g>
  <text x="128" y="96" font-size="26">🏰</text><text x="196" y="80" font-size="16">🦅</text><text x="58" y="250" font-size="14">🔢</text><text x="200" y="226" font-size="14">➕</text>
  <!-- Wörterwald -->
  <g class="forest">${[[44, 360], [70, 380], [40, 400], [120, 380], [146, 400], [60, 486], [36, 460], [132, 470], [154, 506], [112, 520], [80, 520], [160, 440]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="${i % 3 ? 22 : 26}">${i % 4 ? '🌲' : '🌳'}</text>`).join('')}</g>
  <text x="104" y="396" font-size="14">📜</text><text x="56" y="436" font-size="14">🦊</text><text x="134" y="432" font-size="14">✒️</text>
  <!-- Kräutersumpf -->
  <ellipse class="pond" cx="262" cy="498" rx="34" ry="14"/><ellipse class="pond" cx="352" cy="410" rx="22" ry="10"/><ellipse class="pond" cx="336" cy="520" rx="18" ry="8"/>
  ${[[228, 420, '🍄'], [350, 470, '🌿'], [250, 470, '🌱'], [368, 520, '🍄'], [222, 532, '🌾'], [286, 400, '🌸'], [340, 380, '🌿'], [262, 494, '🐸']].map(([x, y, e]) => `<text x="${x}" y="${y}" font-size="16">${e}</text>`).join('')}
  <text x="314" y="440" font-size="22">🏡</text><text x="230" y="380" font-size="16">🦋</text>
  <!-- Zauberschule in der Mitte -->
  <circle class="plaza" cx="200" cy="300" r="40"/><text x="200" y="262" font-size="30" text-anchor="middle">🏰</text>
  <!-- Wolken und Schriftzüge -->
  <g class="clouds"><text x="10" y="40" font-size="30">☁️</text><text x="250" y="30" font-size="24">☁️</text><text x="340" y="560" font-size="26">☁️</text></g>
  <g class="maplabels">
    <text x="140" y="262">Rechengebirge</text><text x="318" y="60">Sprachenküste</text><text x="96" y="556" >Wörterwald</text><text x="300" y="564">Kräutersumpf</text>
  </g>
  <g class="compass" transform="translate(358 300)"><circle r="16"/><text y="-4" text-anchor="middle">N</text><path d="M0 -12 L4 2 L0 0 L-4 2 Z"/></g>
`;
function fogFor(id) {
  const p = REGION_POS[id];
  return `<g class="fog"><circle cx="${p.x}" cy="${p.y}" r="70"/><circle cx="${p.x + 40}" cy="${p.y + 20}" r="46"/><circle cx="${p.x - 38}" cy="${p.y + 18}" r="44"/></g>`;
}
VIEWS.home = m => {
  if (!DB.name) return view('intro');
  const rk = rankOf(DB.xp);
  const ready = id => SUBJECTS.find(s => s.id === id).ready;
  const nodes = [{ id: 'hub', ...REGION_POS.hub, e: '✨', label: 'Zauberschule', r: 20 }, ...SUBJECTS.map(s => {
    const sp = s.ready ? s.chapters.filter(c => chs(c.id).boss).length : 0;
    return { id: s.id, ...REGION_POS[s.id], e: s.e, label: s.ready ? s.n : `${s.n} 🔒`, locked: false, cls: s.ready ? '' : 'soon', done: !!DB.done[s.id], badge: s.ready && sp ? `◆${sp}` : '' };
  })];
  const edges = [['hub', 'mathe', 26], ['hub', 'englisch', -30], ['hub', 'deutsch', -24], ['hub', 'nut', 28], ['mathe', 'deutsch', 40], ['englisch', 'nut', -40]];
  m.innerHTML = `<div class="wrap worldwrap">
    <div class="worldhead"><div class="who">${avatarSVG(DB.wear, 40)}<div><b>${esc(nameOf())}</b><small>${RANKS[rk][1]}</small></div></div>
      <div class="whstats"><span>💎 ${DB.crystals}</span><span>🔥 ${DB.streak}</span><button class="x" data-act="tab" data-v="more" aria-label="Einstellungen">⚙️</button></div></div>
    <div class="mapframe"><div id="world"></div></div>
    <div class="mappanel" id="wpanel"></div>
  </div>`;
  const art = WORLD_ART + SUBJECTS.filter(s => !s.ready).map(s => fogFor(s.id)).join('');
  pathMap($('#world'), { id: 'w', vb: [400, 580], art, nodes, edges, pos: DB.wpos || 'hub', canGo: () => true,
    onArrive: id => { DB.wpos = id; save(); },
    onSelect: (n, again, initial) => {
      const s = SUBJECTS.find(x => x.id === n.id), panel = $('#wpanel'); if (!panel) return;
      if (!s) { panel.innerHTML = `<div class="ptitle">🏰 Die Zauberschule</div><p>Von hier führen Wege in alle Regionen. Tippe auf eine Region, dann läuft ${esc(nameOf())} dorthin.</p>`; return; }
      const sp = s.ready ? s.chapters.filter(c => chs(c.id).boss).length : 0;
      panel.innerHTML = `<div class="ptitle">${s.e} ${esc(s.tower)} · ${esc(s.n)}</div>
        <p>${s.ready ? `<b>${esc(s.topic)}:</b> ` : ''}${esc(s.d)}</p>
        ${s.ready ? `<div class="pshards">${s.chapters.map((c, k) => `<span class="shard${k < sp ? ' on' : ''}">◆</span>`).join('')} <small>${sp} von ${s.chapters.length} Splittern</small></div><button class="btn big" data-act="subject" data-v="${s.id}">Region betreten ✨</button>` : '<p class="soonnote">🌫️ Diese Region liegt noch im Zaubernebel. Bald geht es hier los!</p>'}`;
      if (again && s.ready) ACT.subject(s.id);
    }
  });
  if (DB.dailyBonus) { DB.dailyBonus = false; save(); setTimeout(() => toast(`☀️ Willkommen zurück! Tagesbonus +5 💎${DB.streak > 1 ? `<br>🔥 ${DB.streak} Tage hintereinander!` : ''}`, 3200), 400); }
};

// ---------- Regionskarte: Abenteuerpfad durch die Kapitel ----------
// Landmarken pro Kapitel (Dekoration rund um den Wegpunkt)
const LANDMARKS = {
  k1: ['🧪', '🏰', '🍯'], k2: ['📚', '🕯️', '📖'], k3: ['🌲', '🌳', '🍄'], k4: ['⚗️', '🔥', '🫧'],
  k5: ['🌉', '🪨', '🌊'], k6: ['🏔️', '❄️', '⛄'], k7: ['🔭', '⭐', '🌙'], k8: ['🌋', '💎', '🦴']
};
VIEWS.map = m => {
  if (!DB.name) return view('intro');
  if (!DB.seen[SUBJ.id]) return view('story', 'prolog');
  const n = CH.length, W = 400, step = 118, H = 120 + n * step;
  const xs = [200, 300, 110, 290, 120, 280, 110, 210];
  const nodes = [{ id: 'gate', x: 200, y: 52, e: '🗺️', label: 'Zur Weltkarte', r: 18 }];
  CH.forEach((c, k) => {
    const st = chs(c.id), open = unlocked(k);
    nodes.push({ id: c.id, x: xs[k % xs.length], y: 120 + k * step + 40, e: c.e, label: c.n, locked: !open, done: st.boss, badge: st.best ? '★'.repeat(st.best) : '', r: c.final ? 26 : 22 });
  });
  const edges = []; for (let k = 0; k < nodes.length - 1; k++) edges.push([nodes[k].id, nodes[k + 1].id, (k % 2 ? 1 : -1) * 34, nodes[k + 1].locked]);
  // Hintergrund: eine Landschaftszone pro Kapitel in den Kapitelfarben
  const bands = CH.map((c, k) => {
    const y = 100 + k * step, lm = LANDMARKS[c.id] || [c.e], nx = xs[k % xs.length];
    const deco = lm.map((e, i) => { const x = nx > 200 ? 40 + i * 52 : 250 + i * 48; return `<text x="${x}" y="${y + 40 + (i % 2) * 34}" font-size="${i ? 22 : 30}" opacity=".9">${e}</text>`; }).join('');
    return `<rect x="0" y="${y}" width="${W}" height="${step + 2}" fill="${c.bg[0]}"/><rect x="0" y="${y}" width="${W}" height="${step + 2}" fill="url(#mshade)"/>${deco}
      <text class="zone" x="${nx > 200 ? 18 : W - 18}" y="${y + step - 10}" text-anchor="${nx > 200 ? 'start' : 'end'}">${esc(c.place)}</text>`;
  }).join('');
  const art = `<defs><linearGradient id="mshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="#2b2160"/><rect width="${W}" height="100" fill="#3a2a7a"/><text x="200" y="26" font-size="12" fill="#ffffffaa" text-anchor="middle">${esc(SUBJ.tower)}</text>${bands}`;
  const sp = splinters();
  m.innerHTML = `<div class="wrap regionwrap">
    <div class="subjbar"><button class="x" data-act="tab" data-v="home" aria-label="Zur Weltkarte">◀</button><div><small>${esc(SUBJ.tower)}</small><b>${SUBJ.e} ${esc(SUBJ.n)}: ${esc(SUBJ.topic)}</b></div><span class="gem">💎 ${DB.crystals}</span></div>
    <div class="crystal card slim"><div class="shards">${CH.map((c, k) => `<span class="shard${k < sp ? ' on' : ''}">◆</span>`).join('')}</div><p><b>${esc(SUBJ.crystal)}:</b> ${sp} von ${CH.length} Splittern</p></div>
    ${DB.mist.length ? `<button class="card row potionhint slim" data-act="tab" data-v="potion"><span class="big-e">🧪</span><div><b>Fehler-Trank brauen</b><p class="tiny">${DB.mist.length} Aufgabe${DB.mist.length > 1 ? 'n' : ''} zum Wiederholen.</p></div></button>` : ''}
    <div class="mapframe tall"><div id="region"></div></div>
  </div><div class="mappanel floating" id="rpanel"></div>`;
  const main = $('#main'), frame = $('#region');
  const firstOpen = CH.map((c, k) => unlocked(k) && !chs(c.id).boss ? c.id : null).find(Boolean) || CH[CH.length - 1].id;
  const start = DB.rpos && DB.rpos[SUBJ.id] && nodes.some(x => x.id === DB.rpos[SUBJ.id]) ? DB.rpos[SUBJ.id] : 'gate';
  pathMap(frame, { id: 'r', vb: [W, H], art, nodes, edges, pos: start, canGo: nd => !nd.locked,
    follow: f => { const r = frame.getBoundingClientRect(), top = main.scrollTop + r.top - main.getBoundingClientRect().top; main.scrollTop = top + f * r.height - main.clientHeight * .45; },
    onBlocked: () => toast('🔒 Besiege zuerst den Wächter im Kapitel davor.'),
    onArrive: id => { DB.rpos = DB.rpos || {}; DB.rpos[SUBJ.id] = id; save(); },
    onSelect: (nd, again, initial) => {
      const panel = $('#rpanel'); if (!panel) return;
      if (nd.id === 'gate') { panel.innerHTML = `<div class="ptitle">🗺️ Weg zur Weltkarte</div><div class="prow"><button class="btn ghost" data-act="walkto" data-v="${firstOpen}">Nächstes Abenteuer ▶</button><button class="btn" data-act="tab" data-v="home">Weltkarte</button></div>`; if (again) view('home'); return; }
      const k = CH.findIndex(c => c.id === nd.id), c = CH[k], st = chs(c.id);
      panel.innerHTML = `<div class="ptitle">${c.e} Kapitel ${k + 1}: ${esc(c.n)}</div><p class="tiny">${esc(c.place)} · ${esc(c.law)} · <span class="stars">${'★'.repeat(st.best)}${'☆'.repeat(3 - st.best)}</span>${st.boss ? ' · ◆ Splitter' : ''}</p>
        <div class="prow"><button class="btn" data-act="chapter" data-v="${c.id}">Abenteuer starten ▶</button></div>`;
      if (again) view('chapter', c.id);
    }
  });
  window._regionMap = null;
  // beim Öffnen zum Zauberlehrling scrollen
  requestAnimationFrame(() => { const w = frame.querySelector('.walker'); if (w) { const r = w.getBoundingClientRect(); main.scrollTop += r.top - main.clientHeight * .5; } });
};
ACT.walkto = id => { const g = document.querySelector(`.mnode[data-node="${id}"]`); if (g) g.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
