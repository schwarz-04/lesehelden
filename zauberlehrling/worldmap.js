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
    if (!cfg.canGo(byId[to])) { cfg.onBlocked && cfg.onBlocked(byId[to]); return; }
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

// ---------- Weltkarte: Inselwelt (jedes Fach = eigene Insel, verbunden über Brücken) ----------
// deterministischer Zufall, damit die Karte bei jedem Öffnen gleich aussieht
function seeded(seed) { let s = seed % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
// Inselumriss: zackig (Eis), weich (Wüste) oder gelappt (Wald, Sumpf)
function blobPath(I) {
  const r = seeded(I.seed), pts = [];
  for (let i = 0; i < I.n; i++) {
    const a = i / I.n * Math.PI * 2 - Math.PI / 2, k = 1 + I.amp * (r() * 2 - 1);
    pts.push([I.cx + Math.cos(a) * I.rx * k, I.cy + Math.sin(a) * I.ry * k]);
  }
  const f = v => v.toFixed(1);
  if (I.jag) return 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L') + ' Z';
  const P = i => pts[(i + pts.length) % pts.length];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + ' Z';
}
const ISLANDS = {
  hub: { cx: 200, cy: 302, rx: 64, ry: 54, n: 10, amp: .08, seed: 7, node: { x: 200, y: 318 },
    pal: { top: '#9fd36f', rim: '#c4ea92', cliff: '#7a5a34', shallow: '#7fc6e0' }, label: 'Zauberschule' },
  mathe: { cx: 100, cy: 138, rx: 84, ry: 90, n: 17, amp: .13, seed: 31, jag: true, node: { x: 100, y: 176 },
    pal: { top: '#eef6fc', rim: '#ffffff', cliff: '#7f9cbc', shallow: '#9fd6ec' }, label: 'Rechengebirge' },
  englisch: { cx: 304, cy: 140, rx: 82, ry: 84, n: 9, amp: .1, seed: 53, node: { x: 306, y: 176 },
    pal: { top: '#f3d38c', rim: '#fbe6b4', cliff: '#b8823e', shallow: '#86d4dc' }, label: 'Sprachenwüste' },
  deutsch: { cx: 96, cy: 458, rx: 82, ry: 90, n: 12, amp: .18, seed: 77, node: { x: 94, y: 440 },
    pal: { top: '#5fa54a', rim: '#85c467', cliff: '#4a3524', shallow: '#7cc2d8' }, label: 'Wörterwald' },
  nut: { cx: 306, cy: 460, rx: 82, ry: 88, n: 14, amp: .2, seed: 101, node: { x: 306, y: 440 },
    pal: { top: '#6f9566', rim: '#8db27f', cliff: '#3f4a33', shallow: '#78b9b0' }, label: 'Kräutersumpf' }
};
const REGION_POS = Object.fromEntries(Object.entries(ISLANDS).map(([k, I]) => [k, I.node]));
const WORLD_EDGES = [['hub', 'mathe', 10], ['hub', 'englisch', -10], ['hub', 'deutsch', -10], ['hub', 'nut', 10], ['mathe', 'englisch', -8], ['deutsch', 'nut', 8]];

// ---------- Kleine Zeichnungen (Ursprung = Fußpunkt) ----------
const G = (x, y, s, inner) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${inner}</g>`;
const SH = (rx = 8) => `<ellipse cy="1" rx="${rx}" ry="2.4" fill="#0003"/>`;
const ART = {
  pine: (snow, c = '#2f6b4a') => SH(8) + `<rect x="-1.5" y="-5" width="3" height="6" fill="#6b4a2a"/><path d="M0 -20 L12 -3 L-12 -3Z" fill="${c}"/><path d="M0 -30 L9 -14 L-9 -14Z" fill="${c}"/>`
    + (snow ? `<path d="M0 -30 L5 -21 L2 -22 L0 -19 L-2 -22 L-5 -21Z M-12 -3 L-8 -7 L-4 -4 L0 -7 L4 -4 L8 -7 L12 -3 L8 -2 L-8 -2Z" fill="#fff"/>` : `<path d="M0 -30 L9 -14 L4 -14Z M0 -20 L12 -3 L6 -3Z" fill="#0002"/>`),
  tree: (c1, c2) => SH(9) + `<rect x="-1.6" y="-9" width="3.2" height="10" fill="#6b4a2a"/><circle cx="-6" cy="-13" r="7" fill="${c1}"/><circle cx="6" cy="-13" r="7" fill="${c1}"/><circle cy="-19" r="8.5" fill="${c1}"/><circle cx="-3" cy="-21" r="4" fill="${c2}"/><circle cx="4" cy="-15" r="2.5" fill="${c2}"/>`,
  bush: c => `<circle cx="-4" cy="-3" r="4.5" fill="${c}"/><circle cx="4" cy="-3" r="4.5" fill="${c}"/><circle cy="-6" r="5" fill="${c}"/><circle cx="-1" cy="-8" r="2" fill="#fff4"/>`,
  palm: () => SH(7) + `<path d="M0 0 Q-3 -12 3 -24" stroke="#8a6034" stroke-width="3" fill="none"/>` + [-150, -110, -60, -20, 25].map(a => `<ellipse cx="9" cy="0" rx="10" ry="2.6" fill="#3f8f3a" transform="translate(3 -24) rotate(${a})"/>`).join('') + `<circle cx="3" cy="-23" r="2" fill="#7a4a1a"/>`,
  cactus: () => SH(5) + `<path d="M0 0 V-18" stroke="#4f8f3f" stroke-width="5.5" stroke-linecap="round"/><path d="M0 -8 H-6 V-14 M0 -11 H5 V-17" stroke="#4f8f3f" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-1 -2 V-16" stroke="#7bbf5a" stroke-width="1"/>`,
  pyramid: () => `<path d="M0 -28 L26 0 L-26 0Z" fill="#e6bd6a"/><path d="M0 -28 L26 0 L5 0Z" fill="#c4964a"/><path d="M-19 -7 H19 M-12 -14 H12 M-6 -21 H6" stroke="#b07c34" stroke-width=".8" opacity=".6"/><path d="M-3 0 V-5 H3 V0Z" fill="#6b4a22"/>`,
  dune: w => `<path d="M${-w} 0 Q${-w / 3} -${w / 3} ${w / 3} -3 Q${w * .7} 0 ${w} 0" fill="#e9bf6b" stroke="#d6a24c" stroke-width="1.2"/>`,
  tent: (c, d) => SH(12) + `<path d="M-12 0 L0 -16 L12 0Z" fill="${c}"/><path d="M0 -16 L12 0 L4 0Z" fill="${d}"/><path d="M-4 0 L0 -7 L1 0Z" fill="#3a2414"/><path d="M0 -16 V-21" stroke="#5a3a1a"/><path d="M0 -21 L6 -19 L0 -17Z" fill="#ffd24a"/>`,
  mountain: (w, h, c, d) => `<path d="M${-w / 2} 0 L0 ${-h} L${w / 2} 0Z" fill="${c}"/><path d="M0 ${-h} L${w / 2} 0 L${w * .08} 0Z" fill="${d}"/><path d="M${-w * .18} ${-h * .64} L0 ${-h} L${w * .18} ${-h * .64} L${w * .07} ${-h * .7} L0 ${-h * .6} L${-w * .08} ${-h * .7}Z" fill="#fff"/>`,
  castle: (wall, wall2, roof, flag) => SH(26) + `<rect x="-14" y="-24" width="28" height="24" fill="${wall}"/><rect x="-23" y="-32" width="10" height="32" fill="${wall2}"/><rect x="13" y="-32" width="10" height="32" fill="${wall2}"/>
      <path d="M-25 -32 L-18 -48 L-11 -32Z M11 -32 L18 -48 L25 -32Z" fill="${roof}"/><rect x="-7" y="-42" width="14" height="20" fill="${wall2}"/><path d="M-9 -42 L0 -62 L9 -42Z" fill="${roof}"/>
      <path d="M0 -62 V-71" stroke="#4a3a5a" stroke-width="1.2"/><path d="M0 -71 L9 -68 L0 -65Z" fill="${flag}"/><path d="M-18 -48 V-54 M18 -48 V-54" stroke="#4a3a5a"/><path d="M-18 -54 L-13 -52 L-18 -50Z M18 -54 L23 -52 L18 -50Z" fill="${flag}"/>
      <path d="M-4 0 V-8 A4 4 0 0 1 4 -8 V0Z" fill="#3a2a4a"/><rect x="-2" y="-35" width="4" height="5" rx="2" fill="#ffe08a"/><rect x="-20" y="-24" width="4" height="5" rx="2" fill="#ffe08a"/><rect x="16" y="-24" width="4" height="5" rx="2" fill="#ffe08a"/>
      <path d="M-14 -24 h4 v-3 h4 v3 h4 v-3 h4 v3 h4 v-3 h4 v3" stroke="${wall2}" stroke-width="0" fill="none"/>`,
  house: roof => SH(10) + `<rect x="-8" y="-10" width="16" height="10" fill="#f3e2c0"/><path d="M-10 -10 L0 -19 L10 -10Z" fill="${roof}"/><rect x="-2" y="-6" width="4" height="6" fill="#6b4a2a"/><rect x="3" y="-8" width="3" height="3" fill="#ffe08a"/>`,
  igloo: () => SH(11) + `<path d="M-11 0 A11 10 0 0 1 11 0Z" fill="#f7fcff" stroke="#b7cde2" stroke-width="1"/><path d="M-8 -5 H8 M-5 -8.5 H5 M-3 0 V-5 M4 -5 V-8.5" stroke="#b7cde2" stroke-width=".8"/><path d="M5 0 A4 4 0 0 1 13 0Z" fill="#dfeefa" stroke="#b7cde2"/><path d="M7 0 A2 2.4 0 0 1 11 0Z" fill="#4a6a8a"/>`,
  snowman: () => SH(5) + `<circle cy="-5" r="5" fill="#fff" stroke="#c9dced"/><circle cy="-13" r="3.6" fill="#fff" stroke="#c9dced"/><path d="M0 -13 L4 -12 L0 -12Z" fill="#f08a2a"/><path d="M-3 -16 H3 M-2 -16 V-19 H2 V-16" stroke="#333" stroke-width="1.2" fill="#333"/>`,
  rock: c => `<path d="M-7 0 Q-8 -6 -2 -7 Q4 -9 7 -3 Q8 0 6 0Z" fill="${c}"/><path d="M-2 -7 Q4 -9 7 -3" stroke="#fff5" fill="none"/>`,
  mushroom: () => `<rect x="-1.4" y="-6" width="2.8" height="6" fill="#f3e9d2"/><path d="M-6 -5 Q0 -14 6 -5Z" fill="#d0453a"/><circle cx="-2" cy="-8" r="1" fill="#fff"/><circle cx="2.5" cy="-7" r=".9" fill="#fff"/>`,
  glowshroom: () => `<rect x="-1.2" y="-5" width="2.4" height="5" fill="#d7e8d0"/><path d="M-5 -4 Q0 -11 5 -4Z" fill="#7fe0d0"/><circle cy="-6" r="7" fill="#7fe0d0" opacity=".18"/>`,
  reeds: () => `<path d="M-3 0 Q-4 -9 -5 -15 M0 0 V-17 M3 0 Q4 -8 6 -13" stroke="#5d7a3a" stroke-width="1.3" fill="none"/><rect x="-6.3" y="-18" width="2.6" height="6" rx="1.3" fill="#6b4226"/><rect x="-1.3" y="-21" width="2.6" height="6" rx="1.3" fill="#6b4226"/>`,
  willow: () => SH(10) + `<path d="M0 0 Q-2 -10 1 -18" stroke="#4a3624" stroke-width="3" fill="none"/><ellipse cy="-20" rx="13" ry="8" fill="#4f6f3f"/><path d="M-12 -18 V-8 M-7 -15 V-5 M-2 -14 V-6 M4 -15 V-4 M9 -16 V-7 M13 -19 V-11" stroke="#5f8248" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="-3" cy="-23" rx="5" ry="2.5" fill="#6f9455"/>`,
  deadtree: () => SH(6) + `<path d="M0 0 Q1 -9 -1 -18 M-1 -12 Q-6 -15 -8 -20 M0 -15 Q5 -18 6 -23 M-1 -18 Q-2 -22 0 -25" stroke="#4a3a2a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-6 -16 V-11 M5 -19 V-14" stroke="#8aa76a" stroke-width="1.2"/>`,
  stilthut: () => `<path d="M-8 0 V-8 M8 0 V-8 M0 0 V-8" stroke="#4a3624" stroke-width="1.6"/><ellipse cy="0" rx="12" ry="2" fill="#2f5a4e" opacity=".5"/><rect x="-10" y="-17" width="20" height="10" fill="#8a6a44"/><path d="M-12 -17 Q0 -29 12 -17Z" fill="#5d7a3a"/><rect x="-2" y="-13" width="4" height="6" fill="#2a1e14"/><rect x="4" y="-15" width="3" height="3" fill="#ffd86a"/><path d="M8 -26 q2 -4 0 -7" stroke="#ccc" fill="none" opacity=".7"/>`,
  lab: () => SH(13) + `<path d="M-12 0 V-12 Q0 -24 12 -12 V0Z" fill="#cfeee6" stroke="#7fb3a6" stroke-width="1.2" opacity=".95"/><path d="M-12 -12 Q0 -24 12 -12 M0 -18 V0 M-12 -6 H12" stroke="#7fb3a6" stroke-width=".9" fill="none"/><circle cx="-5" cy="-4" r="2" fill="#e06a8a"/><circle cx="5" cy="-8" r="2" fill="#7bbf5a"/>`,
  library: () => SH(14) + `<rect x="-12" y="-16" width="24" height="16" fill="#e8d2a6"/><path d="M-15 -16 L0 -28 L15 -16Z" fill="#8a3a2a"/><rect x="-9" y="-12" width="5" height="7" fill="#7a4a2a"/><rect x="4" y="-12" width="5" height="7" fill="#7a4a2a"/><rect x="-3" y="-9" width="6" height="9" fill="#4a2a1a"/><path d="M-6 -21 h12" stroke="#ffe08a" stroke-width="1.5"/>`,
  sign: (t, c = '#a8743a') => `<path d="M0 0 V-14" stroke="#6b4a2a" stroke-width="2"/><rect x="-13" y="-22" width="26" height="10" rx="2" fill="${c}" stroke="#6b4a2a" stroke-width="1"/><text y="-14.2" text-anchor="middle" font-size="7.5" fill="#fff8e6" font-weight="700">${t}</text>`,
  flower: c => `<path d="M0 0 V-4" stroke="#3f7a2a"/><circle cy="-5" r="1.8" fill="${c}"/>`,
  boat: () => `<path d="M-12 0 Q0 7 12 0Z" fill="#7a4a22"/><path d="M0 -1 V-20" stroke="#5a3a1a" stroke-width="1.2"/><path d="M1 -19 Q12 -10 1 -3Z" fill="#fff8e6"/><path d="M-1 -17 Q-9 -10 -1 -4Z" fill="#e8d8b8"/><path d="M0 -20 L5 -22 L0 -23Z" fill="#c8453a"/>`,
  cloud: () => `<ellipse cx="0" cy="0" rx="22" ry="8" fill="#fff" opacity=".9"/><circle cx="-8" cy="-5" r="8" fill="#fff" opacity=".9"/><circle cx="6" cy="-7" r="10" fill="#fff" opacity=".9"/>`,
  floe: () => `<path d="M-8 0 L-5 -4 L4 -5 L9 -1 L5 2 L-4 2Z" fill="#f4fbff" stroke="#bfe0f0"/>`,
  oasis: () => `<ellipse rx="16" ry="7" fill="#4fb0c6" stroke="#e9bf6b" stroke-width="2"/><ellipse cx="-4" cy="-2" rx="5" ry="1.5" fill="#fff6"/>`,
  lake: () => `<ellipse rx="18" ry="8" fill="#c4e9f7" stroke="#fff" stroke-width="2"/><path d="M-10 -2 L-3 1 L2 -3 L8 1 M-3 1 L-1 5" stroke="#fff" stroke-width=".9" fill="none"/>`,
  pond: () => `<ellipse rx="17" ry="7.5" fill="#3f6f62" stroke="#2f5a4e" stroke-width="1.5"/><path d="M-7 -2 a3 3 0 1 0 .1 0 M6 1 a2.6 2.6 0 1 0 .1 0" fill="#7bbf5a"/><circle cx="-1" cy="2" r="1.4" fill="#f3a6c8"/>`,
  stream: () => ''
};
// Punkt liegt auf einer Straße, auf einem Wegpunkt oder dessen Namensschild?
function distSeg(px, py, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - a.x - t * dx, py - a.y - t * dy);
}
function blocked(x, y, extra = []) {
  for (const k in ISLANDS) { const n = ISLANDS[k].node; if (Math.hypot(x - n.x, y - n.y) < 34 || (Math.abs(x - n.x) < 52 && y > n.y + 10 && y < n.y + 62)) return true; }
  if (WORLD_EDGES.some(e => distSeg(x, y + 3, ISLANDS[e[0]].node, ISLANDS[e[1]].node) < 15)) return true;
  return extra.some(([ex, ey, er]) => Math.hypot(x - ex, y - ey) < er);
}
// streut Dinge zufällig, aber gleichbleibend über eine Insel
function scatter(I, count, seed, draw, extra = [], spread = .8) {
  const r = seeded(seed), out = [];
  for (let t = 0; t < count * 8 && out.length < count; t++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * spread, x = I.cx + Math.cos(a) * I.rx * d, y = I.cy + Math.sin(a) * I.ry * d;
    if (blocked(x, y, extra) || out.some(o => Math.hypot(o[0] - x, o[1] - y) < 13)) continue;
    out.push([x, y, r()]);
  }
  return out.map(([x, y, v]) => ({ y, s: draw(x, y, v) }));
}
const depth = list => list.sort((a, b) => a.y - b.y).map(o => o.s).join('');
const P = (x, y, s, inner) => ({ y, s: G(x, y, s, inner) });

function islandDecor(id) {
  const I = ISLANDS[id];
  if (id === 'mathe') {
    const fixed = [[52, 112, 0], [148, 106, 0], [100, 96, 0]];
    return `${G(34, 112, 1, ART.mountain(60, 58, '#a9b8d6', '#8193b8'))}${G(166, 112, 1, ART.mountain(66, 62, '#a3b2d2', '#7c8db3'))}${G(128, 100, 1, ART.mountain(62, 52, '#b6c3de', '#8d9fc2'))}${G(74, 104, 1, ART.mountain(70, 64, '#b0bedb', '#8798bd'))}`
      + depth([P(100, 112, 1, ART.castle('#e3ecfa', '#c9d6f0', '#6f63b8', '#ffd24a')), P(150, 152, 1, ART.lake()), P(42, 160, 1, ART.igloo()), P(62, 214, 1, ART.snowman()), P(146, 200, .9, ART.sign('1+2=3', '#7a8fb8')),
        ...scatter(I, 16, 5, (x, y, v) => G(x, y, .7 + v * .35, ART.pine(true, v < .5 ? '#2f6b4a' : '#3a7a55')), [...fixed, [150, 152, 24], [42, 160, 16], [62, 214, 10], [146, 200, 16]], .86)])
      + `<g class="snow">${Array.from({ length: 16 }, (_, i) => `<circle cx="${(30 + i * 37 % 150).toFixed(0)}" cy="${(48 + i * 53 % 150).toFixed(0)}" r="${1 + i % 2}" style="animation-delay:${(i * .37 % 3).toFixed(2)}s"/>`).join('')}</g>`;
  }
  if (id === 'englisch') {
    const fixed = [[276, 92, 28], [330, 84, 30], [356, 136, 24], [254, 150, 18]];
    return depth([P(276, 98, 1, ART.pyramid()), P(332, 90, 1.25, ART.pyramid()), P(240, 120, 1, ART.dune(18)), P(300, 120, 1, ART.dune(22)), P(366, 190, 1, ART.dune(16)),
      P(356, 140, 1, ART.oasis()), P(346, 134, .9, ART.palm()), P(368, 140, 1, ART.palm()), P(252, 154, 1, ART.tent('#c8553d', '#a03f2c')), P(372, 178, .9, ART.sign('Hello!', '#b8823e')),
      ...scatter(I, 9, 9, (x, y, v) => G(x, y, .75 + v * .3, v < .65 ? ART.cactus() : ART.rock('#c9a066')), [...fixed, [372, 178, 16]], .84)])
      + `<text x="250" y="206" font-size="15">🐪</text>`;
  }
  if (id === 'deutsch') {
    const fixed = [[140, 404, 24], [46, 500, 18], [120, 516, 14]];
    const greens = [['#3f8f3a', '#6fbf5a'], ['#2f7a3a', '#5fae5a'], ['#4f9a3a', '#8acb6a'], ['#5a8f2a', '#a3cf5a']];
    return `<path d="M30 384 Q62 410 48 444 Q34 480 60 510 Q78 532 70 552" stroke="#7cc6e6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 384 Q62 410 48 444 Q34 480 60 510 Q78 532 70 552" stroke="#c9ecf7" stroke-width="1.5" fill="none" stroke-dasharray="4 6"/>`
      + depth([P(140, 410, 1, ART.library()), P(46, 504, 1, ART.house('#8a3a2a')), P(120, 520, .9, ART.sign('ABC', '#7a4a2a')),
        ...scatter(I, 26, 13, (x, y, v) => { const g = greens[Math.floor(v * 4)]; return v < .82 ? G(x, y, .75 + v * .4, ART.tree(g[0], g[1])) : G(x, y, .8, v < .9 ? ART.mushroom() : ART.bush('#4f8f3a')); }, fixed, .88)])
      + `<text x="66" y="472" font-size="13">🦊</text><text x="128" y="474" font-size="12">🦉</text>`;
  }
  if (id === 'nut') {
    const fixed = [[262, 500, 22], [350, 410, 18], [344, 516, 20], [270, 410, 16], [372, 470, 14]];
    return depth([P(262, 502, 1, ART.pond()), P(352, 412, .8, ART.pond()), P(346, 520, 1, ART.lab()), P(272, 414, 1, ART.stilthut()), P(372, 474, .9, ART.sign('H₂O', '#4a6a3a')),
      ...scatter(I, 22, 17, (x, y, v) => G(x, y, .8 + v * .3, v < .3 ? ART.willow() : v < .5 ? ART.reeds() : v < .62 ? ART.deadtree() : v < .8 ? ART.glowshroom() : ART.mushroom()), fixed, .88)])
      + `<text x="250" y="498" font-size="11">🐸</text><g class="flies">${[[240, 440], [290, 380], [360, 450], [330, 540], [280, 528], [370, 400]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" style="animation-delay:${(i * .45).toFixed(2)}s"/>`).join('')}</g>`;
  }
  // Insel der Zauberschule
  return depth([P(200, 288, 1, ART.castle('#efe6ff', '#d8c9f5', '#7a4fc9', '#ffd24a')), P(150, 296, .8, ART.tree('#3f8f3a', '#6fbf5a')), P(252, 300, .8, ART.tree('#4f9a3a', '#8acb6a')),
    P(160, 330, 1, ART.flower('#ff8ab0')), P(166, 334, 1, ART.flower('#ffd24a')), P(238, 334, 1, ART.flower('#9a8aff')), P(244, 330, 1, ART.flower('#ff8ab0')), P(174, 270, .8, ART.bush('#4f9a3a')), P(228, 268, .8, ART.bush('#3f8f3a'))]);
}
function worldArt() {
  const isl = Object.entries(ISLANDS).map(([k, I]) => [k, I, blobPath(I)]);
  const bridges = WORLD_EDGES.map(e => edgePath(ISLANDS[e[0]].node, ISLANDS[e[1]].node, e[2])).map(d => `<path d="${d}" stroke="#0003" stroke-width="16" fill="none" transform="translate(2 6)"/><path d="${d}" stroke="#5a3a1a" stroke-width="16" fill="none"/><path d="${d}" stroke="#c08a50" stroke-width="11" fill="none" stroke-dasharray="3 1.6"/><path d="${d}" stroke="#7a4a22" stroke-width="16" fill="none" stroke-dasharray="1.6 14" opacity=".9"/>`).join('');
  const extras = [[[360, 52], 'floe', .9], [[22, 232], 'floe', 1], [[190, 60], 'floe', .8], [[200, 520], 'boat', 1.1], [[44, 300], 'boat', .9]];
  return `<defs>
      <radialGradient id="seaG" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#3f8fcf"/><stop offset="1" stop-color="#1f4f8f"/></radialGradient>
      <mask id="w-sea"><rect width="400" height="580" fill="#fff"/>${isl.map(([, , d]) => `<path d="${d}" fill="#000"/>`).join('')}</mask>
      <filter id="w-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <rect width="400" height="580" fill="url(#seaG)"/>
    <g class="waves">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 53) % 380 + 6} ${(i * 97) % 560 + 12} q5 -4 10 0 t10 0" />`).join('')}</g>
    ${isl.map(([, I, d]) => `<path d="${d}" fill="${I.pal.shallow}" stroke="${I.pal.shallow}" stroke-width="26" stroke-linejoin="round" opacity=".55"/>`).join('')}
    ${extras.map(([[x, y], k, s]) => G(x, y, s, ART[k]())).join('')}
    ${isl.map(([, I, d]) => `<g class="island"><path d="${d}" fill="${I.pal.cliff}" transform="translate(0 9)"/><path d="${d}" fill="none" stroke="#ffffffaa" stroke-width="2.5" transform="translate(0 11)"/><path d="${d}" fill="${I.pal.top}"/><path d="${d}" fill="none" stroke="${I.pal.rim}" stroke-width="5" opacity=".7"/></g>`).join('')}
    <g class="bridges" mask="url(#w-sea)">${bridges}</g>
    ${isl.map(([k]) => islandDecor(k)).join('')}
    <g class="clouds">${G(40, 34, 1, ART.cloud())}${G(250, 26, .8, ART.cloud())}${G(350, 560, .9, ART.cloud())}</g>
    <g class="maplabels">${isl.filter(([k]) => k !== 'hub').map(([, I]) => `<text x="${I.cx}" y="${I.cy < 300 ? I.cy - I.ry - 4 : I.cy + I.ry + 18}">${I.label}</text>`).join('')}</g>
    <g class="compass" transform="translate(368 300)"><circle r="17"/><path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z" fill="#c9a86a"/><path d="M0 -14 L3 -3 L-3 -3Z" fill="#8a2a2a"/><text y="-19" text-anchor="middle">N</text></g>`;
}
function fogFor(id) {
  const I = ISLANDS[id];
  return `<g class="fog" filter="url(#w-blur)"><ellipse cx="${I.cx}" cy="${I.cy}" rx="${I.rx * .85}" ry="${I.ry * .7}"/><ellipse cx="${I.cx + 30}" cy="${I.cy + 30}" rx="${I.rx * .5}" ry="${I.ry * .4}"/></g>`;
}
VIEWS.home = m => {
  if (!DB.name) return view('intro');
  const rk = rankOf(DB.xp);
  const ready = id => SUBJECTS.find(s => s.id === id).ready;
  const nodes = [{ id: 'hub', ...REGION_POS.hub, e: '✨', label: 'Zauberschule', r: 20 }, ...SUBJECTS.map(s => {
    const sp = s.ready ? s.chapters.filter(c => chs(c.id).boss).length : 0;
    return { id: s.id, ...REGION_POS[s.id], e: s.e, label: s.ready ? s.n : `${s.n} 🔒`, locked: false, cls: s.ready ? '' : 'soon', done: !!DB.done[s.id], badge: s.ready && sp ? `◆${sp}` : '' };
  })];
  const edges = WORLD_EDGES;
  m.innerHTML = `<div class="wrap worldwrap">
    <div class="worldhead"><div class="who">${avatarSVG(DB.wear, 40)}<div><b>${esc(nameOf())}</b><small>${RANKS[rk][1]}</small></div></div>
      <div class="whstats"><span>💎 ${DB.crystals}</span><span>🔥 ${DB.streak}</span><button class="x" data-act="tab" data-v="more" aria-label="Einstellungen">⚙️</button></div></div>
    <div class="mapframe"><div id="world"></div></div>
    <div class="mappanel" id="wpanel"></div>
  </div>`;
  const art = worldArt() + SUBJECTS.filter(s => !s.ready).map(s => fogFor(s.id)).join('');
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
// Bereichs-Übersicht (z. B. Englisch: Vokabeln, Grammatik, Lesen) als kleine Karte der Region
const AREA_POS = { gate: { x: 200, y: 64 }, vok: { x: 96, y: 262 }, gram: { x: 304, y: 262 }, read: { x: 200, y: 448 } };
function areaArt() {
  const cactus = [[40, 140], [352, 150], [150, 360], [262, 372], [40, 420], [366, 430], [120, 520], [300, 520], [210, 170]];
  return `<defs><linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc9c"/><stop offset="1" stop-color="#e7b862"/></linearGradient></defs>
    <rect width="400" height="560" fill="url(#sandG)"/>
    ${[[60, 110, 40], [300, 100, 46], [200, 230, 34], [80, 380, 44], [330, 360, 40], [200, 540, 60], [40, 540, 30], [370, 540, 34]].map(([x, y, w]) => G(x, y, 1, ART.dune(w))).join('')}
    <circle cx="350" cy="40" r="18" fill="#ffd86a" opacity=".9"/>
    <!-- Wörter-Oase -->
    ${G(96, 300, 3.2, ART.oasis())}${G(52, 270, 1.4, ART.palm())}${G(140, 266, 1.25, ART.palm())}${G(70, 332, 1.1, ART.palm())}${G(124, 334, 1, ART.palm())}
    <!-- Grammatik-Pyramide -->
    ${G(304, 226, 3, ART.pyramid())}${G(250, 250, 1.2, ART.pyramid())}${G(356, 250, 1.1, ART.pyramid())}
    <!-- Lesezelt -->
    ${G(200, 420, 3, ART.tent('#b84f6f', '#7a2f4f'))}${G(140, 470, 1.4, ART.tent('#3d7ac8', '#2c5aa0'))}${G(262, 470, 1.4, ART.tent('#e0a030', '#b07a1a'))}
    ${cactus.map(([x, y], i) => G(x, y, .9 + (i % 3) * .2, i % 4 === 3 ? ART.rock('#c9a066') : ART.cactus())).join('')}
    <text x="96" y="372" class="arealab">Wörter-Oase</text><text x="304" y="128" class="arealab">Grammatik-Pyramide</text><text x="200" y="540" class="arealab">Lesezelt</text>
    <text x="330" y="470" font-size="22">🐪</text><text x="40" y="200" font-size="18">🦂</text><text x="250" y="140" font-size="18">🦅</text>`;
}
function areaOverview(m) {
  const areas = SUBJ.areas, inA = a => CH.filter(c => c.area === a);
  const nodes = [{ id: 'gate', ...AREA_POS.gate, e: '🗺️', label: 'Zur Weltkarte', r: 18 }, ...areas.map(a => { const l = inA(a.id), b = l.filter(c => chs(c.id).boss).length;
    return { id: a.id, ...AREA_POS[a.id], e: a.e, label: a.n, r: 26, done: l.length && b === l.length, badge: b ? `◆${b}` : '' }; })];
  const edges = [['gate', 'vok', -20], ['gate', 'gram', 20], ['vok', 'read', -20], ['gram', 'read', 20], ['vok', 'gram', 18]];
  const sp = splinters();
  m.innerHTML = `<div class="wrap regionwrap">
    <div class="subjbar"><button class="x" data-act="tab" data-v="home" aria-label="Zur Weltkarte">◀</button><div><small>${esc(SUBJ.tower)}</small><b>${SUBJ.e} ${esc(SUBJ.n)}: ${esc(SUBJ.topic)}</b></div><span class="gem">💎 ${DB.crystals}</span></div>
    <div class="crystal card slim"><div class="shards">${CH.map((c, k) => `<span class="shard${k < sp ? ' on' : ''}">◆</span>`).join('')}</div><p><b>${esc(SUBJ.crystal)}:</b> ${sp} von ${CH.length} Splittern</p></div>
    ${DB.mist.length ? `<button class="card row potionhint slim" data-act="tab" data-v="potion"><span class="big-e">🧪</span><div><b>Fehler-Trank brauen</b><p class="tiny">${DB.mist.length} Aufgabe${DB.mist.length > 1 ? 'n' : ''} zum Wiederholen.</p></div></button>` : ''}
    <div class="mapframe"><div id="areas"></div></div>
    <div class="mappanel" id="apanel"></div></div>`;
  const key = SUBJ.id + ':areas';
  pathMap($('#areas'), { id: 'a', vb: [400, 560], art: areaArt(), nodes, edges, pos: (DB.rpos && DB.rpos[key]) || 'gate', canGo: () => true,
    onArrive: id => { DB.rpos = DB.rpos || {}; DB.rpos[key] = id; save(); },
    onSelect: (n, again) => {
      const panel = $('#apanel'); if (!panel) return;
      if (n.id === 'gate') { panel.innerHTML = `<div class="ptitle">🗺️ Weg zur Weltkarte</div><p>Tippe auf einen Ort in der Wüste, dann läuft ${esc(nameOf())} dorthin.</p><div class="prow"><button class="btn ghost" data-act="tab" data-v="home">Zur Weltkarte</button></div>`; if (again) view('home'); return; }
      const a = areas.find(x => x.id === n.id), l = inA(a.id), b = l.filter(c => chs(c.id).boss).length, units = [...new Set(l.map(c => c.unit))].length;
      panel.innerHTML = `<div class="ptitle">${a.e} ${esc(a.place)} · ${esc(a.n)}</div><p>${esc(a.d)}</p>
        <p class="tiny">${l.length} Kapitel · ${b} Wächter besiegt${a.soon && a.soon.length ? ` · bald: ${esc(a.soon.join(', '))}` : ''}</p>
        <div class="prow"><button class="btn" data-act="go" data-v="map" data-arg="${a.id}">${esc(a.n)} betreten ▶</button></div>`;
      void units;
      if (again) view('map', a.id);
    }
  });
}

VIEWS.map = (m, area) => {
  if (!DB.name) return view('intro');
  if (!DB.seen[SUBJ.id]) return view('story', 'prolog');
  if (SUBJ.areas && !SUBJ.areas.some(a => a.id === area)) return areaOverview(m);
  const A = SUBJ.areas ? SUBJ.areas.find(a => a.id === area) : null;
  const list = A ? CH.filter(c => c.area === A.id) : CH, soon = A && A.soon ? A.soon : [];
  const n = list.length + soon.length, W = 400, step = 118, H = 120 + n * step;
  const xs = [200, 300, 110, 290, 120, 280, 110, 210];
  const nodes = [{ id: 'gate', x: 200, y: 52, e: A ? '🏜️' : '🗺️', label: A ? 'Zur Wüste' : 'Zur Weltkarte', r: 18 }];
  list.forEach((c, k) => {
    const st = chs(c.id), open = unlocked(CH.indexOf(c));
    nodes.push({ id: c.id, x: xs[k % xs.length], y: 120 + k * step + 40, e: c.e, label: c.n, locked: !open, done: st.boss, badge: st.best ? '★'.repeat(st.best) : '', r: c.final ? 26 : 22 });
  });
  soon.forEach((s, j) => { const k = list.length + j; nodes.push({ id: 'soon' + j, x: xs[k % xs.length], y: 120 + k * step + 40, e: '🌫️', label: `${s} · bald`, locked: true, soon: true, cls: 'soon' }); });
  const edges = []; for (let k = 0; k < nodes.length - 1; k++) edges.push([nodes[k].id, nodes[k + 1].id, (k % 2 ? 1 : -1) * 34, nodes[k + 1].locked]);
  // Hintergrund: eine Landschaftszone pro Kapitel in den Kapitelfarben, Unit-Wechsel als Schild
  let lastUnit = null;
  const bands = [...list, ...soon.map(s => ({ soon: s }))].map((c, k) => {
    const y = 100 + k * step, nx = xs[k % xs.length], lm = c.soon ? ['🌫️', '🌫️'] : LANDMARKS[c.id] || c.lm || [c.e];
    const deco = lm.map((e, i) => { const x = nx > 200 ? 40 + i * 52 : 250 + i * 48; return `<text x="${x}" y="${y + 40 + (i % 2) * 34}" font-size="${i ? 22 : 30}" opacity="${c.soon ? .5 : .9}">${e}</text>`; }).join('');
    const unitSign = A && !c.soon && c.unit !== lastUnit ? `<g class="unitsign" transform="translate(${nx > 200 ? 70 : 330} ${y + 10})"><rect x="-44" y="0" width="88" height="22" rx="6"/><text y="15" text-anchor="middle">${c.unit === 1.5 ? 'Pick-up B' : 'Unit ' + c.unit}</text></g>` : '';
    if (!c.soon) lastUnit = c.unit;
    const bg = c.soon ? '#6b6478' : c.bg[0];
    return `<rect x="0" y="${y}" width="${W}" height="${step + 2}" fill="${bg}"/><rect x="0" y="${y}" width="${W}" height="${step + 2}" fill="url(#mshade)"/>${deco}${unitSign}
      <text class="zone" x="${nx > 200 ? 18 : W - 18}" y="${y + step - 10}" text-anchor="${nx > 200 ? 'start' : 'end'}">${esc(c.soon ? c.soon + ' · kommt bald' : c.place)}</text>`;
  }).join('');
  const art = `<defs><linearGradient id="mshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="#2b2160"/><rect width="${W}" height="100" fill="${A ? '#8a5a2b' : '#3a2a7a'}"/><text x="200" y="26" font-size="12" fill="#ffffffaa" text-anchor="middle">${esc(A ? A.place : SUBJ.tower)}</text>${bands}`;
  const done = list.filter(c => chs(c.id).boss).length;
  m.innerHTML = `<div class="wrap regionwrap">
    <div class="subjbar"><button class="x" data-act="${A ? 'go' : 'tab'}" data-v="${A ? 'map' : 'home'}" aria-label="Zurück">◀</button><div><small>${esc(A ? SUBJ.tower + ' · ' + A.place : SUBJ.tower)}</small><b>${A ? `${A.e} ${esc(SUBJ.n)}: ${esc(A.n)}` : `${SUBJ.e} ${esc(SUBJ.n)}: ${esc(SUBJ.topic)}`}</b></div><span class="gem">💎 ${DB.crystals}</span></div>
    <div class="crystal card slim"><div class="shards">${list.map(c => `<span class="shard${chs(c.id).boss ? ' on' : ''}">◆</span>`).join('')}</div><p><b>${esc(SUBJ.crystal)}:</b> ${done} von ${list.length} Splittern${A ? ' in diesem Bereich' : ''}</p></div>
    ${DB.mist.length ? `<button class="card row potionhint slim" data-act="tab" data-v="potion"><span class="big-e">🧪</span><div><b>Fehler-Trank brauen</b><p class="tiny">${DB.mist.length} Aufgabe${DB.mist.length > 1 ? 'n' : ''} zum Wiederholen.</p></div></button>` : ''}
    <div class="mapframe tall"><div id="region"></div></div>
  </div><div class="mappanel floating" id="rpanel"></div>`;
  const main = $('#main'), frame = $('#region');
  const firstOpen = list.map(c => unlocked(CH.indexOf(c)) && !chs(c.id).boss ? c.id : null).find(Boolean) || list[list.length - 1].id;
  const key = A ? `${SUBJ.id}:${A.id}` : SUBJ.id;
  const start = DB.rpos && DB.rpos[key] && nodes.some(x => x.id === DB.rpos[key]) ? DB.rpos[key] : 'gate';
  pathMap(frame, { id: 'r', vb: [W, H], art, nodes, edges, pos: start, canGo: nd => !nd.locked,
    follow: f => { const r = frame.getBoundingClientRect(), top = main.scrollTop + r.top - main.getBoundingClientRect().top; main.scrollTop = top + f * r.height - main.clientHeight * .45; },
    onBlocked: nd => toast(nd.soon ? '🌫️ Diese Unit kommt bald. Sobald die Vokabeln da sind, geht es hier weiter!' : '🔒 Besiege zuerst den Wächter im Kapitel davor.'),
    onArrive: id => { DB.rpos = DB.rpos || {}; DB.rpos[key] = id; save(); },
    onSelect: (nd, again) => {
      const panel = $('#rpanel'); if (!panel) return;
      if (nd.id === 'gate') {
        panel.innerHTML = `<div class="ptitle">${A ? '🏜️ Zurück in die Wüste' : '🗺️ Weg zur Weltkarte'}</div><div class="prow"><button class="btn ghost" data-act="walkto" data-v="${firstOpen}">Nächstes Abenteuer ▶</button><button class="btn" data-act="${A ? 'go' : 'tab'}" data-v="${A ? 'map' : 'home'}">${A ? 'Wüste' : 'Weltkarte'}</button></div>`;
        if (again) { if (A) view('map'); else view('home'); } return;
      }
      const c = CH.find(x => x.id === nd.id), k = CH.indexOf(c), st = chs(c.id);
      panel.innerHTML = `<div class="ptitle">${c.e} ${c.kap ? esc(c.n) : `Kapitel ${k + 1}: ${esc(c.n)}`}</div><p class="tiny">${esc(c.kap || c.place)} · ${esc(c.law)} · <span class="stars">${'★'.repeat(st.best)}${'☆'.repeat(3 - st.best)}</span>${st.boss ? ' · ◆ Splitter' : ''}</p>
        <div class="prow"><button class="btn" data-act="chapter" data-v="${c.id}">Abenteuer starten ▶</button></div>`;
      if (again) view('chapter', c.id);
    }
  });
  // beim Öffnen zum Zauberlehrling scrollen
  requestAnimationFrame(() => { const w = frame.querySelector('.walker'); if (w) { const r = w.getBoundingClientRect(); main.scrollTop += r.top - main.clientHeight * .5; } });
};
ACT.walkto = id => { const g = document.querySelector(`.mnode[data-node="${id}"]`); if (g) g.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
