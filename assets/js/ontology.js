// The Ontology map. Layout, drawing and interaction follow the db-internals viewer
// (https://github.com/itayb-dt/db-internals). Data comes from window.ONTOLOGY, built in ontology.html.
(function () {
const G = window.ONTOLOGY;
const P = id => document.getElementById(id);
const mk = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };

const subjects = G.subjects.slice();
const subjByName = Object.fromEntries(subjects.map(s => [s.name, s]));
G.topics.forEach(t => { if (!subjByName[t.subject]) { const s = { name: t.subject, color: '#9db2ff', description: '' }; subjects.push(s); subjByName[t.subject] = s; } });
const SUBJ = Object.fromEntries(subjects.map(s => [s.name, s.color]));

const nodes = G.topics.map(t => ({ ...t, x: (Math.random() - .5) * 200, y: (Math.random() - .5) * 200, z: (Math.random() - .5) * 200, vx: 0, vy: 0, vz: 0 }));
const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

// links come from "related" lists; a pair listed on both sides is drawn once
const links = [], seen = new Set(), nb = {};
nodes.forEach(n => nb[n.id] = []);
nodes.forEach(n => (n.related || []).forEach(r => {
  const m = byId[r.id]; if (!m || m === n) return;
  nb[n.id].push({ m, reason: r.reason || '' });
  const key = n.id < m.id ? n.id + '|' + m.id : m.id + '|' + n.id;
  if (!seen.has(key)) { seen.add(key); links.push({ s: n, t: m, p: Math.random() }); }
}));
nodes.forEach(n => (n.related || []).forEach(r => {
  const m = byId[r.id]; if (!m || m === n) return;
  if (!nb[m.id].some(x => x.m === n)) nb[m.id].push({ m: n, reason: '' });
}));
// "is a" links: a member points to its category node, e.g. Apache Iceberg is a Open table format
nodes.forEach(n => {
  const m = n.is_a && byId[n.is_a]; if (!m || m === n) return;
  if (!nb[n.id].some(x => x.m === m)) nb[n.id].push({ m, reason: 'Is a ' + m.name.toLowerCase() });
  if (!nb[m.id].some(x => x.m === n)) nb[m.id].push({ m: n, reason: n.name + ' is one' });
  const key = n.id < m.id ? n.id + '|' + m.id : m.id + '|' + n.id;
  if (!seen.has(key)) { seen.add(key); links.push({ s: n, t: m, p: Math.random() }); }
});
const deg = n => nb[n.id].length;
const KINDS = [['concept', 'Concept'], ['architecture', 'Architecture'], ['format', 'Format'], ['technology', 'Technology']];
const KLABEL = Object.fromEntries(KINDS);
const offKind = new Set();
P('cap').textContent = (nodes.length + (nodes.length === 1 ? ' TERM' : ' TERMS') + ' \u00B7 ' + links.length + (links.length === 1 ? ' LINK' : ' LINKS') + ' \u00B7 ONE CONNECTED MAP');
P('sub').textContent = nodes.length + (nodes.length === 1 ? ' term and ' : ' terms and ') + links.length + (links.length === 1 ? ' link' : ' links');

const names = subjects.map(s => s.name), cluster = {};
names.forEach((k, i) => { const a = i / names.length * Math.PI * 2; cluster[k] = [Math.cos(a) * 150, Math.sin(a) * 150]; });
const off = new Set();
let sel = null, near = new Set(), alpha = 1;

function step() {
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i], b = nodes[j]; let dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    const d2 = dx * dx + dy * dy + dz * dz + 1, f = 9000 / d2 * alpha, d = Math.sqrt(d2);
    dx /= d; dy /= d; dz /= d;
    a.vx += dx * f; a.vy += dy * f; a.vz += dz * f; b.vx -= dx * f; b.vy -= dy * f; b.vz -= dz * f;
  }
  links.forEach(l => {
    const a = l.s, b = l.t; let dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) + .01, f = (d - 110) * .018 * alpha;
    dx /= d; dy /= d; dz /= d;
    a.vx += dx * f; a.vy += dy * f; a.vz += dz * f; b.vx -= dx * f; b.vy -= dy * f; b.vz -= dz * f;
  });
  nodes.forEach(n => {
    const c = cluster[n.subject];
    n.vx += (c[0] - n.x) * .015 * alpha; n.vz += (c[1] - n.z) * .015 * alpha; n.vy += -n.y * .03;
    n.vx *= .85; n.vy *= .85; n.vz *= .85; n.x += n.vx; n.y += n.vy; n.z += n.vz;
  });
  alpha = Math.max(.05, alpha * .985);
}

const cv = P('c'), ctx = cv.getContext('2d');
let W, H, dpr = 1, yaw = .6, pitch = .25, zoom = 1, auto = true, drag = null, hover = null, focusNode = null, cx = 0, cy = 0, cz = 0;
const hits = new Set();
function resize() { dpr = window.devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
addEventListener('resize', resize); resize();
// a diamond for a format, a circle for everything else
function shapePath(kind, x, y, r) {
  ctx.beginPath();
  if (kind === 'format') { const d = r * 1.25; ctx.moveTo(x, y - d); ctx.lineTo(x + d, y); ctx.lineTo(x, y + d); ctx.lineTo(x - d, y); ctx.closePath(); }
  else ctx.arc(x, y, r, 0, 7);
}
// mix a #rrggbb colour towards white by t (0 to 1)
function lighten(hex, t) {
  const n = parseInt(hex.slice(1), 16), m = v => Math.round(v + (255 - v) * t);
  return 'rgb(' + m(n >> 16) + ',' + m((n >> 8) & 255) + ',' + m(n & 255) + ')';
}
function proj(n) {
  const co = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const nx = n.x - cx, ny = n.y - cy, nz = n.z - cz;
  let x = nx * co - nz * sy, z = nx * sy + nz * co, y = ny * cp - z * sp; z = ny * sp + z * cp;
  const f = 520 / (520 + z + 300), s = f * zoom * Math.min(W, H) / 520;
  return { x: W / 2 + x * s, y: H / 2 + y * s, s, z };
}
const vis = n => !off.has(n.subject) && !offKind.has(n.kind);
const nodeR = n => (6 + Math.min(10, deg(n) * 1.8)) * n.p.s * 1.1;
let drawErrs = 0;
function draw(t) { try { drawFrame(t); } catch (e) { if (drawErrs++ < 3) console.error('draw failed', e); } requestAnimationFrame(draw); }
function drawFrame(t) {
  step(); if (auto && !drag) yaw += .0025;
  const tx = focusNode ? focusNode.x : 0, ty = focusNode ? focusNode.y : 0, tz = focusNode ? focusNode.z : 0;
  cx += (tx - cx) * .12; cy += (ty - cy) * .12; cz += (tz - cz) * .12;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const bg = ctx.createRadialGradient(W * .45, H * .5, 0, W * .45, H * .5, Math.max(W, H) * .8); bg.addColorStop(0, '#0a1230'); bg.addColorStop(1, '#040813'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  nodes.forEach(n => n.p = proj(n));
  links.forEach(l => {
    if (!vis(l.s) || !vis(l.t)) return;
    const a = l.s.p, b = l.t.p, on = sel && (l.s === sel || l.t === sel);
    ctx.strokeStyle = on ? 'rgba(255,200,60,.95)' : sel ? 'rgba(90,150,140,.07)' : 'rgba(90,170,150,.38)';
    ctx.lineWidth = on ? 1.8 : 1; ctx.setLineDash(on ? [2, 4] : []); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
    const k = (l.p + t * .00018) % 1;
    ctx.fillStyle = on ? '#ffd166' : sel ? 'rgba(80,220,150,.1)' : 'rgba(80,220,150,.9)';
    ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, on ? 2.4 : 1.7, 0, 7); ctx.fill();
  });
  nodes.filter(vis).sort((a, b) => b.p.z - a.p.z).forEach(n => {
    const p = n.p, c = SUBJ[n.subject], on = !sel || n === sel || near.has(n.id), r = nodeR(n);
    ctx.globalAlpha = on ? 1 : .2;
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.6); g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.6, 0, 7); ctx.fill();
    const sph = ctx.createRadialGradient(p.x - r * .35, p.y - r * .4, r * .1, p.x, p.y, r);
    sph.addColorStop(0, '#ffffff'); sph.addColorStop(.35, lighten(c, .55)); sph.addColorStop(1, lighten(c, .1));
    ctx.fillStyle = sph; shapePath(n.kind, p.x, p.y, r); ctx.fill();
    if (n.kind === 'architecture') { ctx.fillStyle = 'rgba(6,10,24,.9)'; ctx.beginPath(); ctx.arc(p.x, p.y, r * .5, 0, 7); ctx.fill(); }
    if (n === sel) { ctx.strokeStyle = '#ffc83c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, r + 5, 0, 7); ctx.stroke(); }
    else if (n === hover) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, r + 4, 0, 7); ctx.stroke(); }
    if (n.kind === 'technology') { ctx.strokeStyle = 'rgba(232,234,246,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p.x, p.y, r + 4 * p.s + 3, 0, 7); ctx.stroke(); }
    if (hits.has(n.id)) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, r + 9 * p.s + 4, 0, 7); ctx.stroke(); }
    ctx.globalAlpha = 1;
  });
  drawLabels();
}
// labels are placed greedily: the important ones first, and a label that would overlap one already placed is skipped
function drawLabels() {
  const cands = nodes.filter(vis).map(n => {
    const on = !sel || n === sel || near.has(n.id), r = nodeR(n);
    let pr = r + (on ? 0 : -100); if (n === sel || n === hover || hits.has(n.id)) pr = 1e6;
    return { n, r, on, pr };
  }).sort((a, b) => b.pr - a.pr);
  const placed = []; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  cands.forEach(c => {
    const p = c.n.p, fs = Math.min(14, Math.max(10, 12 * p.s));
    ctx.font = `${c.pr >= 1e6 ? '600 ' : ''}${fs}px -apple-system,sans-serif`;
    const w = ctx.measureText(c.n.name).width, x = p.x - w / 2, y = p.y + c.r + 5, box = [x - 3, y - 2, x + w + 3, y + fs + 3];
    if (c.pr < 1e6 && placed.some(b => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) return;
    placed.push(box);
    ctx.globalAlpha = c.on ? 1 : .3; ctx.fillStyle = 'rgba(6,10,24,.82)'; ctx.beginPath(); ctx.roundRect(box[0] - 3, box[1], box[2] - box[0] + 6, box[3] - box[1], 6); ctx.fill();
    ctx.fillStyle = c.pr >= 1e6 ? '#fff' : '#e6ebff'; ctx.fillText(c.n.name, p.x, y); ctx.globalAlpha = 1;
  });
  ctx.textBaseline = 'alphabetic';
}
cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId); });
function pick(e, max) { const rc = cv.getBoundingClientRect(), mx = e.clientX - rc.left, my = e.clientY - rc.top; let best = null, bd = max; nodes.filter(vis).forEach(n => { const d = Math.hypot(n.p.x - mx, n.p.y - my); if (d < bd) { bd = d; best = n; } }); return best; }
cv.addEventListener('pointermove', e => {
  if (!drag) { hover = pick(e, 20); cv.style.cursor = hover ? 'pointer' : 'grab'; return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
  yaw += dx * .008; pitch = Math.max(-1.4, Math.min(1.4, pitch + dy * .006)); drag.x = e.clientX; drag.y = e.clientY;
});
cv.addEventListener('pointerleave', () => { hover = null; });
cv.addEventListener('pointerup', e => { if (!drag) return; const m = drag.moved; drag = null; if (m) return; select(pick(e, 28)); });
cv.addEventListener('wheel', e => { e.preventDefault(); zoom = Math.max(.3, Math.min(3, zoom * (e.deltaY < 0 ? 1.1 : .9))); }, { passive: false });

// ---- panel ----
function setHash(id) { const h = id ? '#topic=' + id : ''; if (location.hash !== h) history.replaceState(null, '', location.pathname + location.search + h); }
function showView(topic) { P('homeview').style.display = topic ? 'none' : 'block'; P('topicview').style.display = topic ? 'block' : 'none'; P('bar').style.display = topic ? 'block' : 'none'; P('panel').scrollTop = 0; }
const bodyCache = {}; let bodyTok = 0;
function showBody(n) {
  const box = P('artbody'), tok = ++bodyTok; box.innerHTML = '';
  const put = h => { if (tok === bodyTok) box.innerHTML = h; };
  if (bodyCache[n.id] !== undefined) { put(bodyCache[n.id]); return; }
  box.innerHTML = '<div class="state">Loading…</div>';
  fetch(n.url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(h => {
    const el = new DOMParser().parseFromString(h, 'text/html').querySelector('.post-body');
    bodyCache[n.id] = el ? el.innerHTML : ''; put(bodyCache[n.id]);
  }).catch(() => put('<div class="state">Could not load the explanation. <a href="' + n.url + '">Open the page</a>.</div>'));
}
function nodeLi(m, reason) {
  const li = mk('li', 'link'); li.innerHTML = '<span class="dot" style="background:' + SUBJ[m.subject] + '"></span><b></b>';
  li.querySelector('b').textContent = m.name; li.onclick = () => pickTopic(m);
  if (reason) { const w = mk('span', 'why'); w.textContent = reason; li.appendChild(w); }
  return li;
}
function section(title, el) { const h = mk('h4'); h.textContent = title; const w = mk('div'); w.append(h, el); return w; }
function ext(href, text) { const a = mk('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = text; return a; }
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
function selectTopic(n) {
  sel = n;
  if (!n) { bodyTok++; showView(false); auto = true; focusNode = null; near = new Set(); setHash(''); return; }
  setHash(n.id); auto = false; near = new Set(nb[n.id].map(x => x.m.id)); showView(true);
  P('pm').textContent = [n.subject, KLABEL[n.kind], n.category].filter(Boolean).join(' \u00B7 ');
  P('pt').textContent = n.name; P('pd').textContent = n.summary || '';
  const facts = P('facts'); facts.innerHTML = ''; facts.style.display = 'none';
  if ((n.kind === 'technology' || n.kind === 'format') && (n.website || n.repo || n.license)) {
    const add = (k, v) => { const d = mk('div'), dt = mk('dt'), dd = mk('dd'); dt.textContent = k; if (typeof v === 'string') dd.textContent = v; else dd.appendChild(v); d.append(dt, dd); facts.appendChild(d); };
    if (n.website) add('Website', ext(n.website, host(n.website)));
    add('Open source', n.oss ? 'Yes' : 'No');
    if (n.license) add('License', n.license);
    if (n.repo) add('Repository', ext(n.repo, n.repo.replace(/^https?:\/\//, '')));
    facts.style.display = 'flex';
  }
  showBody(n);
  const rel = P('rel'); rel.innerHTML = '';
  if (nb[n.id].length) { const ul = mk('ul'); nb[n.id].forEach(x => ul.appendChild(nodeLi(x.m, x.reason))); rel.appendChild(section('Related terms', ul)); }
  const alt = P('alt'); alt.innerHTML = '';
  if ((n.alternatives || []).length) {
    const ul = mk('ul');
    n.alternatives.forEach(a => {
      const m = a.id && byId[a.id], li = mk('li');
      if (m) { li.className = 'link'; li.innerHTML = '<span class="dot" style="background:' + SUBJ[m.subject] + '"></span><b></b>'; li.querySelector('b').textContent = a.name; li.onclick = () => pickTopic(m); }
      else if (a.url) { const b = mk('b'); b.appendChild(ext(a.url, a.name)); li.appendChild(b); }
      else { const b = mk('b'); b.textContent = a.name; li.appendChild(b); }
      if (a.difference) { const w = mk('span', 'why'); w.textContent = a.difference; li.appendChild(w); }
      ul.appendChild(li);
    });
    alt.appendChild(section('Alternatives', ul));
  }
  const art = P('arts'); art.innerHTML = '';
  if ((n.articles || []).length) { const ul = mk('ul'); n.articles.forEach(a => { const li = mk('li'); li.appendChild(ext(a.url, a.title)); ul.appendChild(li); }); art.appendChild(section('Seen in articles', ul)); }
}
function select(n) { try { selectTopic(n); } catch (e) { console.error('select failed', n && n.id, e); showView(true); P('pt').textContent = n ? n.name : ''; P('pd').textContent = 'This topic could not be displayed (' + e.message + ').'; } }
function pickTopic(n) { if (offKind.has(n.kind)) { offKind.delete(n.kind); document.querySelectorAll('.leg.off').forEach(e => { if (e.querySelector('.nm') && e.querySelector('.nm').textContent === KLABEL[n.kind]) e.classList.remove('off'); }); } if (off.has(n.subject)) toggleSubject(n.subject); select(n); focusNode = n; }
P('homebtn').onclick = () => select(null);
// links inside an explanation that point to another term open that term on the map
P('panel').addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('#artbody a'); if (!a) return;
  const m = /\/ontology\/([a-z0-9-]+)\/?$/.exec(new URL(a.href, location.href).pathname);
  if (m && byId[m[1]]) { e.preventDefault(); pickTopic(byId[m[1]]); } else { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
});

// ---- legend ----
function topicList(subject) {
  const box = mk('div');
  nodes.filter(n => n.subject === subject).sort((a, b) => a.name.localeCompare(b.name)).forEach(n => {
    const r = mk('div', 'lt'); r.title = n.summary || ''; r.innerHTML = '<b></b>'; r.querySelector('b').textContent = n.name;
    r.onclick = e => { e.stopPropagation(); pickTopic(n); }; box.appendChild(r);
  });
  return box;
}
const legRows = {};
function toggleSubject(k) { off.has(k) ? off.delete(k) : off.add(k); legRows[k].classList.toggle('off', off.has(k)); if (sel && !vis(sel)) select(null); if (hover && !vis(hover)) hover = null; }
names.forEach(k => {
  const d = mk('div', 'leg'); legRows[k] = d;
  const total = nodes.filter(n => n.subject === k).length;
  d.innerHTML = '<span class="chev">▸</span><span class="dot" style="background:' + SUBJ[k] + '" title="Hide or show on the map"></span><span class="nm"></span><span style="margin-left:auto;opacity:.6;padding-left:14px"></span>';
  d.querySelector('.nm').textContent = k; d.lastChild.textContent = total;
  const wrap = mk('div'), list = topicList(k); list.style.display = 'none';
  d.querySelector('.dot').onclick = e => { e.stopPropagation(); toggleSubject(k); };
  d.onclick = () => { const open = list.style.display === 'none'; list.style.display = open ? 'block' : 'none'; d.querySelector('.chev').textContent = open ? '▾' : '▸'; };
  wrap.append(d, list); P('legbody').appendChild(wrap);
});
{
  const box = mk('div'); box.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.1)';
  const h = mk('h4'); h.textContent = 'Kinds'; box.appendChild(h);
  const icon = k => k === 'format' ? '<span style="display:inline-block;width:8px;height:8px;background:#cfd6ff;transform:rotate(45deg);margin:0 2px"></span>'
    : k === 'architecture' ? '<span class="dot" style="background:#cfd6ff;box-shadow:inset 0 0 0 2.5px #cfd6ff,inset 0 0 0 9px #0f1324"></span>'
    : k === 'technology' ? '<span class="dot" style="background:#cfd6ff;box-shadow:0 0 0 2px #0f1324,0 0 0 3.2px #e8eaf6"></span>'
    : '<span class="dot" style="background:#cfd6ff"></span>';
  KINDS.forEach(([k, label]) => {
    const n = nodes.filter(x => x.kind === k).length;
    const d = mk('div', 'leg'); d.title = 'Hide or show on the map';
    d.innerHTML = '<span class="chev"></span>' + icon(k) + '<span class="nm"></span><span style="margin-left:auto;opacity:.6;padding-left:14px"></span>';
    d.querySelector('.nm').textContent = label; d.lastChild.textContent = n;
    d.onclick = () => { offKind.has(k) ? offKind.delete(k) : offKind.add(k); d.classList.toggle('off', offKind.has(k)); if (sel && !vis(sel)) select(null); if (hover && !vis(hover)) hover = null; };
    box.appendChild(d);
  });
  P('legbody').appendChild(box);
}
{
  const set = h => { P('legend').style.display = h ? 'none' : 'block'; P('legpill').style.display = h ? 'block' : 'none'; try { localStorage.setItem('ontoLegendHidden', h ? '1' : ''); } catch (e) {} };
  P('legx').onclick = () => set(true); P('legpill').onclick = () => set(false);
  let h = false; try { h = !!localStorage.getItem('ontoLegendHidden'); } catch (e) {} set(h);
}
for (let i = 0; i < 250; i++) step();
{ const R = Math.max(1, ...nodes.map(n => Math.hypot(n.x, n.y, n.z))), fmax = 520 / Math.max(100, 820 - R); zoom = Math.max(.35, Math.min(1.5, 330 / (R * fmax))); }

// ---- home: one card per subject ----
(function () {
  const box = P('subjects'), h = mk('h4', 'sub-h'); h.textContent = 'Subjects'; box.appendChild(h);
  subjects.forEach(sj => {
    const n = nodes.filter(x => x.subject === sj.name).length;
    const c = mk('div', 'scard'); c.innerHTML = '<span class="dot" style="background:' + sj.color + '"></span>';
    const body = mk('div'); body.style.flex = '1';
    const nm = mk('b'), ch = mk('span', 'chev'); ch.textContent = '▸'; nm.append(ch, document.createTextNode(' ' + sj.name));
    const ct = mk('span', 'n'); ct.textContent = n + (n === 1 ? ' term' : ' terms');
    const p = mk('p'); p.textContent = sj.description || '';
    const list = mk('div', 'slist'); list.style.display = 'none'; list.appendChild(topicList(sj.name));
    c.onclick = () => { const open = list.style.display === 'none'; list.style.display = open ? 'block' : 'none'; ch.textContent = open ? '▾' : '▸'; };
    body.append(ct, nm, p, list); c.appendChild(body); box.appendChild(c);
  });
})();

// ---- search ----
const q = P('q'), res = P('res'); let results = [], act = -1;
function searchTopics(text) {
  const toks = text.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return [];
  return nodes.map(n => {
    const nm = n.name.toLowerCase(), meta = [n.subject, KLABEL[n.kind], n.category].filter(Boolean).join(' ').toLowerCase(), ds = (n.summary || '').toLowerCase(); let sc = 0;
    for (const t of toks) { if (nm.split(/[^a-z0-9]+/).some(w => w.startsWith(t))) sc += 0; else if (nm.includes(t) || n.id.includes(t)) sc += 1; else if (meta.includes(t)) sc += 2; else if (ds.includes(t)) sc += 3; else return null; }
    return { n, sc };
  }).filter(Boolean).sort((a, b) => a.sc - b.sc || a.n.name.localeCompare(b.n.name)).slice(0, 8).map(x => x.n);
}
function showResults() {
  hits.clear(); res.innerHTML = ''; const text = q.value.trim();
  if (!text) { res.style.display = 'none'; results = []; return; }
  results = searchTopics(text); act = results.length ? 0 : -1; results.forEach(n => hits.add(n.id)); res.style.display = 'block';
  if (!results.length) { const d = mk('div', 'rs none'); d.textContent = 'No term matches "' + text + '"'; res.appendChild(d); return; }
  results.forEach((n, i) => {
    const d = mk('div', 'rs' + (i === act ? ' on' : '')); d.setAttribute('role', 'option');
    d.innerHTML = '<span class="dot" style="background:' + SUBJ[n.subject] + '"></span><b></b><small></small>';
    d.querySelector('b').textContent = n.name; d.querySelector('small').textContent = [KLABEL[n.kind], n.category].filter(Boolean).join(' \u00B7 ') || n.subject;
    d.onmousedown = e => { e.preventDefault(); chooseResult(n); }; res.appendChild(d);
  });
}
function chooseResult(n) { q.value = ''; showResults(); q.blur(); pickTopic(n); }
function moveAct(d) { if (!results.length) return; act = (act + d + results.length) % results.length;[...res.children].forEach((c, i) => c.classList.toggle('on', i === act)); }
q.addEventListener('input', showResults); q.addEventListener('focus', showResults);
q.addEventListener('blur', () => { res.style.display = 'none'; hits.clear(); });
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moveAct(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); moveAct(-1); }
  else if (e.key === 'Enter' && results[act]) chooseResult(results[act]); else if (e.key === 'Escape') { q.value = ''; showResults(); q.blur(); }
});
addEventListener('keydown', e => { if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); q.focus(); } });

// deep links: #topic=<id>
const fromHash = () => { const m = /^#topic=([a-z0-9-]+)$/.exec(location.hash); if (m && byId[m[1]]) { if (sel !== byId[m[1]]) pickTopic(byId[m[1]]); } else if (sel) select(null); };
addEventListener('hashchange', fromHash); fromHash();
requestAnimationFrame(draw);
})();
