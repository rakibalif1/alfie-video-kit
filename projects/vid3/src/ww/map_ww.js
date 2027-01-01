// WW animated map layer. Spec beat: {t:'map', l, dt, until, dur, view:'world'|'europe'|'westfront'|'africa'|'asia'|'mediterranean'|'easteurope'|[x0,y0,w,h in map px],
//   groups: MAP1914 | {name:{countries:[ISO numeric|name], color}}, only:[group names], legend:true, title, counter:{from,to,sub},
//   arrows:[{from:[lon,lat], to:[lon,lat], color, label, dt, bend}], pins:[{at:[lon,lat], label, dt}], front:{pts:[[lon,lat]..], dt, label} or [[lon,lat]..],
//   zoom:[{dt, view, d}], inset:{x,y,w,h} (default full area 1280x590, bottom 130 px stay free for captions)}.
// Needs mapdata_ww.js (window.MAPDATA). Handled by wrapping buildSceneI (the base one ignores unknown beat types).
const MAP1914 = {
  'British Empire': { color: '#c4574a', countries: [826, 372, 124, 36, 554, 710, 356, 586, 50, 144, 104, 458, 818, 729, 728, 404, 800, 566, 288, 694, 270, 894, 716, 454, 72, 426, 748, 196, 238, 328, 84, 388, 780, 64] },
  'French Empire': { color: '#5b80b8', countries: [250, 12, 504, 788, 478, 466, 686, 562, 148, 854, 324, 384, 204, 266, 178, 140, 262, 450, 704, 418, 116, 254] },
  'German Empire': { color: '#8a8f86', countries: [276, 834, 516, 120, 768, 646, 108] },
  'Russian Empire': { color: '#6c9a58', countries: [643, 804, 112, 440, 428, 233, 616, 246, 268, 51, 31, 398, 860, 795, 762, 417, 498] },
  'Ottoman Empire': { color: '#dba43c', countries: [792, 760, 422, 376, 275, 400, 368, 682, 887, 414] },
  'Austro-Hungarian Empire': { color: '#9d75ab', countries: [40, 348, 203, 703, 705, 191, 70] },
  'Italy': { color: '#4fa59a', countries: [380, 434, 232, 706] },
  'Japan': { color: '#dc8aa2', countries: [392, 410, 408, 158] },
  'Belgium': { color: '#c9b24a', countries: [56, 180] },
  'Portugal': { color: '#b98558', countries: [620, 24, 508, 624] },
  'USA': { color: '#7aa6cf', countries: [840] },
};
window.MAP1914 = MAP1914;
window.BEATX = window.BEATX || {};
(function () {
  let MD, RAD = Math.PI / 180, PW = 1280, PH = 590;
  const raw = (l, p) => { const p2 = p * p, p4 = p2 * p2; return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))), p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))]; };
  const LL = (lon, lat) => { const r = raw(lon * RAD, lat * RAD); return [MD.tx + MD.S * r[0], MD.ty - MD.S * r[1]]; };
  window.MAPLL = LL;
  const BOX = { world: [-180, -57, 180, 84], europe: [-13, 35, 46, 61], africa: [-20, -36, 80, 50], westfront: [-5, 44.5, 14, 54], versailles: [3, 36, 50, 62], mediterranean: [-8, 28, 45, 48], easteurope: [8, 40, 60, 62], asia: [26, -12, 150, 62], cities: [-88, -14, 100, 44] };
  const fit = (cx, cy, w, h, A) => { if (w / h < A) w = h * A; else h = w / A; return [cx - w / 2, cy - h / 2, w, h]; };
  function viewOf(v, A) {
    if (Array.isArray(v)) return fit(v[0] + v[2] / 2, v[1] + v[3] / 2, v[2], v[3], A);
    const b = BOX[v || 'world']; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i <= 24; i++) for (const [lo, la] of [[b[0] + (b[2] - b[0]) * i / 24, b[1]], [b[0] + (b[2] - b[0]) * i / 24, b[3]], [b[0], b[1] + (b[3] - b[1]) * i / 24], [b[2], b[1] + (b[3] - b[1]) * i / 24]]) { const p = LL(lo, la); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    return fit((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, A);
  }
  const F = 'Georgia, "Times New Roman", serif', INK = '#4a3622', PAPER = '#f3e6c4';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let byKey = null;
  const findC = (c) => (byKey || (byKey = (() => { const o = {}; Object.keys(MD.c).forEach((id) => { o[String(+id || id)] = id; o[MD.c[id][0].toLowerCase()] = id; }); return o; })())) [typeof c === 'number' ? String(c) : (/^\d+$/.test(c) ? String(+c) : String(c).toLowerCase())];
  let UID = 0;
  function buildMap(name, b, sc) {
    MD = window.MAPDATA;
    const id = 'mp' + (UID++), w = win(name), L = LS(name), st = (i) => L[i].start, en = (i) => L[i].start + L[i].dur;
    const T = (b.l === undefined ? w.T : st(b.l)) + (b.dt || 0), out = b.until === undefined ? T + (b.dur || 8) : (b.until === 'end' ? w.T + w.D - 0.4 : en(b.until) + 0.4);
    const ins = Object.assign({ x: 0, y: 0, w: PW, h: PH }, b.inset || {}), A = ins.w / ins.h, vb = viewOf(b.view, A), k = vb[2] / ins.w;   // k = map px per screen px
    let groups = b.groups; if (typeof groups === 'string') groups = window[groups] || MAP1914; groups = groups || {};
    const gnames = (b.only || Object.keys(groups)).filter((n) => groups[n]);
    const used = {}; gnames.forEach((n) => (groups[n].countries || []).forEach((c) => { const f = findC(c); if (f !== undefined) used[f] = n; }));
    let svg = `<svg id="${id}" xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${ins.w}" height="${ins.h}" style="position:absolute;left:0;top:0">`;
    svg += `<defs><filter id="${id}w" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${(9 * k).toFixed(2)}"/></filter>`;
    svg += `<radialGradient id="${id}s" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#d9c79b"/><stop offset="1" stop-color="#b79f6e"/></radialGradient></defs>`;
    svg += `<rect x="${vb[0] - vb[2]}" y="${vb[1] - vb[3]}" width="${vb[2] * 3}" height="${vb[3] * 3}" fill="url(#${id}s)"/>`;
    svg += `<path d="${MD.sphere}" fill="#e9d9ad" opacity="0.35"/>`;
    // land (parchment) + ink coastline
    let land = '', fills = '';
    Object.keys(MD.c).forEach((cid) => { const d = MD.c[cid][1]; land += `<path d="${d}" fill="#eadbb0" stroke="${INK}" stroke-width="${(0.9 * k).toFixed(2)}" stroke-linejoin="round" stroke-opacity="0.75"/>`; });
    svg += `<g>${land}</g>`;
    gnames.forEach((n, gi) => { fills += `<g class="${id}g${gi}" filter="url(#${id}w)" style="mix-blend-mode:multiply">`; Object.keys(used).forEach((cid) => { if (used[cid] === n) fills += `<path class="${id}c" data-g="${gi}" d="${MD.c[cid][1]}" fill="${groups[n].color}" stroke="${groups[n].color}" stroke-width="${(1.2 * k).toFixed(2)}" opacity="0"/>`; }); fills += '</g>'; });
    svg += fills;
    let used2 = {}, g2 = [], groups2 = null; if (b.then) { groups2 = typeof b.then.groups === 'string' ? (window[b.then.groups] || MAP1914) : b.then.groups; g2 = Object.keys(groups2); g2.forEach((n) => (groups2[n].countries || []).forEach((c) => { const f = findC(c); if (f !== undefined) used2[f] = n; }));
      g2.forEach((n, gi) => { svg += `<g filter="url(#${id}w)" style="mix-blend-mode:multiply">`; Object.keys(used2).forEach((cid) => { if (used2[cid] === n) svg += `<path class="${id}t" data-g="${gi}" d="${MD.c[cid][1]}" fill="${groups2[n].color}" stroke="${groups2[n].color}" stroke-width="${(1.2 * k).toFixed(2)}" opacity="0"/>`; }); svg += '</g>'; }); }
    // borders drawn again lightly over fills
    let bord = ''; Object.keys(Object.assign({}, used, used2)).forEach((cid) => { bord += `<path d="${MD.c[cid][1]}" fill="none" stroke="${INK}" stroke-width="${(0.8 * k).toFixed(2)}" stroke-opacity="0.55"/>`; }); svg += `<g>${bord}</g>`;
    // front line
    let fr = b.front; if (fr && Array.isArray(fr)) fr = { pts: fr }; let frD = '';
    if (fr) { frD = fr.pts.map((q, i) => { const p = LL(q[0], q[1]); return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); svg += `<path id="${id}f0" d="${frD}" fill="none" stroke="${PAPER}" stroke-width="${(11 * k).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/><path id="${id}f" d="${frD}" fill="none" stroke="#7b2417" stroke-width="${(5.5 * k).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/><path id="${id}f2" d="${frD}" fill="none" stroke="${PAPER}" stroke-width="${(1.6 * k).toFixed(2)}" stroke-dasharray="${(6 * k).toFixed(1)} ${(7 * k).toFixed(1)}"/>`; if (fr.label) { const p = LL(fr.pts[Math.floor(fr.pts.length / 2)][0], fr.pts[Math.floor(fr.pts.length / 2)][1]); svg += `<text id="${id}fl" x="${(p[0] + 14 * k).toFixed(1)}" y="${(p[1] + 6 * k).toFixed(1)}" font-family='${F}' font-style="italic" font-weight="700" font-size="${(19 * k).toFixed(1)}" fill="#7b2417" stroke="${PAPER}" stroke-width="${(4 * k).toFixed(1)}" paint-order="stroke" opacity="0">${esc(fr.label)}</text>`; } }
    // arrows
    const AR = (b.arrows || []).map((a, i) => {
      const p0 = LL(a.from[0], a.from[1]), p1 = LL(a.to[0], a.to[1]), dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.hypot(dx, dy) || 1, bend = (a.bend === undefined ? 0.22 : a.bend);
      let nx = -dy / len, ny = dx / len; if (ny > 0) { nx = -nx; ny = -ny; }    // bulge towards the top of the screen
      const cx = (p0[0] + p1[0]) / 2 + nx * len * bend, cy = (p0[1] + p1[1]) / 2 + ny * len * bend, col = a.color || '#8b2a1e';
      const ang = Math.atan2(p1[1] - cy, p1[0] - cx) * 180 / Math.PI, hs = 15 * k;
      const mx = 0.25 * p0[0] + 0.5 * cx + 0.25 * p1[0], my = 0.25 * p0[1] + 0.5 * cy + 0.25 * p1[1];
      const d = `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
      svg += `<path id="${id}a${i}u" d="${d}" fill="none" stroke="${INK}" stroke-opacity="0.4" stroke-width="${(11 * k).toFixed(2)}" stroke-linecap="round"/><path id="${id}a${i}" d="${d}" fill="none" stroke="${col}" stroke-width="${(7 * k).toFixed(2)}" stroke-linecap="round"/>`;
      svg += `<g id="${id}a${i}h" transform="translate(${p1[0].toFixed(1)} ${p1[1].toFixed(1)}) rotate(${ang.toFixed(1)})" opacity="0"><polygon points="${(hs * 1.4).toFixed(1)},0 ${(-hs).toFixed(1)},${(-hs * 0.95).toFixed(1)} ${(-hs).toFixed(1)},${(hs * 0.95).toFixed(1)}" fill="${col}" stroke="${INK}" stroke-opacity="0.5" stroke-width="${(1.5 * k).toFixed(2)}" stroke-linejoin="round"/></g>`;
      if (a.label) svg += `<text id="${id}a${i}l" x="${mx.toFixed(1)}" y="${(my + ny * 14 * k - (ny < 0 ? 2 * k : 0)).toFixed(1)}" text-anchor="middle" font-family='${F}' font-style="italic" font-weight="700" font-size="${(19 * k).toFixed(1)}" fill="${INK}" stroke="${PAPER}" stroke-width="${(4.5 * k).toFixed(1)}" paint-order="stroke" opacity="0">${esc(a.label)}</text>`;
      return a; });
    // pins (optional per-pin: icon letter|load|hat|badge|medal fades in after the pin; dx,dy,anchor move the label; ix,iy move the icon)
    const ICONS = { letter: '<rect x="-8" y="-5.5" width="16" height="11" fill="#fff" stroke="#4a3622" stroke-width="1.3"/><polyline points="-8,-5.5 0,1 8,-5.5" fill="none" stroke="#4a3622" stroke-width="1.3"/>', load: '<path d="M-7 7 Q-10 -2 -3 -6 L3 -6 Q10 -2 7 7 Z" fill="#b98558" stroke="#4a3622" stroke-width="1.3"/><line x1="-4" y1="-3" x2="4" y2="-3" stroke="#4a3622" stroke-width="1.5"/>', hat: '<ellipse cx="0" cy="3.5" rx="10" ry="3.2" fill="#6c9a58" stroke="#4a3622" stroke-width="1.3"/><path d="M-6.5 3.5 Q-6.5 -6.5 0 -6.5 Q6.5 -6.5 6.5 3.5 Z" fill="#6c9a58" stroke="#4a3622" stroke-width="1.3"/>', badge: '<path d="M-6.5 -7 H6.5 V1 Q6.5 6.5 0 9 Q-6.5 6.5 -6.5 1 Z" fill="#5b80b8" stroke="#4a3622" stroke-width="1.3"/><circle cx="0" cy="-0.5" r="2.4" fill="#f3e6c4"/>', medal: '<rect x="-5.5" y="-9" width="4" height="9" fill="#c4574a"/><rect x="1.5" y="-9" width="4" height="9" fill="#5b80b8"/><circle cx="0" cy="3.5" r="5.2" fill="#dba43c" stroke="#4a3622" stroke-width="1.3"/>' };
    const PN = (b.pins || []).map((q, i) => { const p = LL(q.at[0], q.at[1]), r = 7 * k;
      svg += `<g id="${id}p${i}" opacity="0"><ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${(7 * k).toFixed(1)}" ry="${(2.6 * k).toFixed(1)}" fill="#000" opacity="0.25"/><line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${(p[1] - 22 * k).toFixed(1)}" stroke="#555" stroke-width="${(2 * k).toFixed(1)}"/><circle cx="${p[0].toFixed(1)}" cy="${(p[1] - 26 * k).toFixed(1)}" r="${(8 * k).toFixed(1)}" fill="#c0392b" stroke="${INK}" stroke-width="${(1.4 * k).toFixed(1)}"/><circle cx="${(p[0] - 2.5 * k).toFixed(1)}" cy="${(p[1] - 29 * k).toFixed(1)}" r="${(2.6 * k).toFixed(1)}" fill="#fff" opacity="0.7"/>`;
      if (q.label) svg += `<text x="${(p[0] + (q.dx === undefined ? 13 : q.dx) * k).toFixed(1)}" y="${(p[1] + (q.dy === undefined ? -22 : q.dy) * k).toFixed(1)}" text-anchor="${q.anchor || 'start'}" font-family='${F}' font-weight="700" font-size="${(18 * k).toFixed(1)}" fill="${INK}" stroke="${PAPER}" stroke-width="${(4.5 * k).toFixed(1)}" paint-order="stroke">${esc(q.label)}</text>`;
      svg += '</g>'; if (q.icon && ICONS[q.icon]) svg += `<g id="${id}pi${i}" opacity="0" transform="translate(${(p[0] + (q.ix || 0) * k).toFixed(1)} ${(p[1] - 62 * k + (q.iy || 0) * k).toFixed(1)}) scale(${(k * 1.15).toFixed(3)})"><circle r="14" fill="${PAPER}" stroke="${INK}" stroke-width="1.6"/>${ICONS[q.icon]}</g>`; return q; });
    svg += '</svg>';
    // HTML layer: root clip, svg, paper texture, frame, ui
    const root = box(sc, { left: ins.x, top: ins.y, width: ins.w, height: ins.h, overflow: 'hidden', zIndex: 55, opacity: 0, boxShadow: '0 4px 18px rgba(0,0,0,.45)', background: '#c9b48a', borderRadius: b.inset ? 10 : 0 }, svg);
    box(root, { left: 0, top: 0, width: ins.w, height: ins.h, mixBlendMode: 'multiply', opacity: 0.55, pointerEvents: 'none' }, `<svg xmlns="http://www.w3.org/2000/svg" width="${ins.w}" height="${ins.h}"><filter id="${id}pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.18  0 0 0 -1.25 0.8"/></filter><rect width="100%" height="100%" filter="url(#${id}pp)"/></svg>`);
    box(root, { left: 0, top: 0, width: ins.w, height: ins.h, pointerEvents: 'none', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(70,45,15,.5) 100%)', boxShadow: 'inset 0 0 0 5px #6b4e2a, inset 0 0 0 8px #e9d9ad, inset 0 0 0 10px #6b4e2a' });
    const uiF = `font-family:${F}`;
    box(root, { left: 20, top: Math.min(ins.h - 30, 560), color: INK, fontSize: 15, fontStyle: 'italic', textShadow: '0 0 4px #f3e6c4,0 0 4px #f3e6c4' }, 'Simplified map').style.cssText += `;${uiF}`;
    let ttl = null; if (b.title) { ttl = box(root, { left: ins.w / 2 - 250, top: 16, width: 500, textAlign: 'center', color: INK, fontSize: 26, fontWeight: 700, background: 'linear-gradient(#f6ebcb,#e6d4a3)', padding: '6px 0', border: '2px solid #6b4e2a', borderRadius: 4, boxShadow: '0 3px 6px rgba(0,0,0,.35)', opacity: 0 }, esc(b.title)); ttl.style.cssText += `;${uiF}`; }
    let cnt = null, cntN = null; if (b.counter) { cnt = box(root, { left: ins.w - 170, top: 14, width: 150, textAlign: 'center', background: 'linear-gradient(#f6ebcb,#e6d4a3)', border: '2px solid #6b4e2a', borderRadius: 4, boxShadow: '0 3px 6px rgba(0,0,0,.35)', padding: '4px 0 6px', opacity: 0, color: INK }, `<div style="font-size:44px;font-weight:700;line-height:1.05;${uiF}">${Math.round(b.counter.from)}</div>${b.counter.sub ? `<div style="font-size:14px;font-style:italic;${uiF}">${esc(b.counter.sub)}</div>` : ''}`); cntN = cnt.firstChild; }
    const LG = []; if (b.legend !== false && gnames.length && b.groups) { const lg = box(root, { left: 14, top: ttl || b.title ? 70 : 16, background: 'rgba(243,230,196,.88)', border: '2px solid #6b4e2a', borderRadius: 4, padding: '6px 10px 4px', color: INK, fontSize: 15, opacity: 0 }, ''); lg.style.cssText += `;${uiF}`;
      gnames.forEach((n, gi) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;align-items:center;margin:0 0 3px;opacity:0'; r.innerHTML = `<span style="display:inline-block;width:16px;height:12px;background:${groups[n].color};border:1px solid ${INK};margin-right:8px;opacity:.85"></span>${esc(n)}`; lg.appendChild(r); LG.push(r); }); LG.box = lg; }
    // ---- timeline ----
    tl.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' }, T); sfx('whoosh', T, 0.5);
    tl.to(root, { opacity: 0, duration: 0.45 }, out);
    if (ttl) tl.fromTo(ttl, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, T + 0.3);
    if (LG.box) tl.to(LG.box, { opacity: 1, duration: 0.3 }, T + 0.4);
    const svgEl = root.querySelector('svg');
    gnames.forEach((n, gi) => { const t0 = T + 0.2 + gi * Math.min(b.gstep || 0.55, 0.3), cs = root.querySelectorAll(`.${id}c[data-g="${gi}"]`); tl.to(cs, { opacity: 0.82, duration: 0.4, stagger: 0.012, ease: 'sine.out' }, t0); if (LG[gi]) tl.to(LG[gi], { opacity: 1, duration: 0.3 }, t0); if (gi < 6) sfx('pop', t0, 0.25); });
    const TC = T + (b.then ? b.then.dt : 0);
    if (b.cracks) { const cr = [[[0.30, 0.0], [0.34, 0.2], [0.29, 0.38], [0.36, 0.6], [0.32, 0.8], [0.37, 1.0]], [[0.0, 0.45], [0.2, 0.5], [0.4, 0.44], [0.62, 0.52], [0.8, 0.47], [1.0, 0.55]], [[0.66, 0.0], [0.62, 0.25], [0.68, 0.5], [0.63, 0.75], [0.7, 1.0]], [[0.12, 0.0], [0.16, 0.3], [0.1, 0.62], [0.17, 1.0]]];
      const c = box(root, { left: 0, top: 0, width: ins.w, height: ins.h, pointerEvents: 'none', opacity: 0 }, `<svg xmlns="http://www.w3.org/2000/svg" width="${ins.w}" height="${ins.h}">` + cr.map((p, i) => `<path class="${id}k" d="${p.map((q, j) => (j ? 'L' : 'M') + (q[0] * ins.w).toFixed(0) + ' ' + (q[1] * ins.h).toFixed(0)).join(' ')}" fill="none" stroke="#2a1608" stroke-width="5" stroke-linejoin="bevel"/><path class="${id}k" d="${p.map((q, j) => (j ? 'L' : 'M') + (q[0] * ins.w).toFixed(0) + ' ' + (q[1] * ins.h).toFixed(0)).join(' ')}" fill="none" stroke="#f3e6c4" stroke-width="1.6"/>`).join('') + '</svg>');
      tl.set(c, { opacity: 1 }, TC + 0.3); c.querySelectorAll('path').forEach((p, i) => { const Ln = p.getTotalLength(); p.style.strokeDasharray = Ln + ' ' + Ln; tl.fromTo(p, { strokeDashoffset: Ln }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, TC + 0.3 + (i >> 1) * 0.08); }); tl.to(c, { opacity: 0, duration: 0.5 }, TC + 1.5);
      for (let q = 0; q < 8; q++) tl.to(root, { x: (q % 2 ? 1 : -1) * (7 - q), duration: 0.05 }, TC + 0.3 + q * 0.05); tl.to(root, { x: 0, duration: 0.05 }, TC + 0.75); }
    if (b.then) { const tt = T + b.then.dt + 0.9; tl.to(root.querySelectorAll('.' + id + 'c'), { opacity: 0, duration: 0.7, stagger: 0.012 }, T + b.then.dt + 0.45); g2.forEach((n, gi) => tl.to(root.querySelectorAll(`.${id}t[data-g="${gi}"]`), { opacity: 0.82, duration: 0.55, stagger: 0.04, ease: 'sine.out' }, tt + gi * 0.35)); sfx('thud', T + b.then.dt + 0.3, 0.6); }
    const tFill = T + 0.7 + gnames.length * (b.gstep || 0.55);
    AR.forEach((a, i) => { const t0 = T + (a.dt === undefined ? 0.8 + i * 1.1 : a.dt), pa = root.querySelector(`#${id}a${i}`), pu = root.querySelector(`#${id}a${i}u`), Ln = pa.getTotalLength(), du = a.d || 1.5;
      [pa, pu].forEach((p) => { p.style.strokeDasharray = Ln + ' ' + Ln; tl.fromTo(p, { strokeDashoffset: Ln }, { strokeDashoffset: 0, duration: du, ease: 'power1.inOut' }, t0); });
      tl.fromTo(root.querySelector(`#${id}a${i}h`), { opacity: 0 }, { opacity: 1, duration: 0.15 }, t0 + du - 0.05); sfx('swish', t0, 0.35);
      if (a.label) tl.fromTo(root.querySelector(`#${id}a${i}l`), { opacity: 0 }, { opacity: 1, duration: 0.4 }, t0 + du * 0.5); });
    PN.forEach((q, i) => { const t0 = T + (q.dt === undefined ? 0.8 + i * 0.6 : q.dt), g = root.querySelector(`#${id}p${i}`); const gi = root.querySelector(`#${id}pi${i}`); if (gi) tl.fromTo(gi, { opacity: 0 }, { opacity: 1, duration: 0.5 }, t0 + 0.45); tl.fromTo(g, { opacity: 0, y: -40 * k }, { opacity: 1, y: 0, duration: 0.5, ease: 'bounce.out' }, t0); sfx('thud', t0 + 0.35, 0.3); });
    if (fr) { const t0 = T + (fr.dt === undefined ? 1.2 : fr.dt), du = fr.d || 3, fp = root.querySelector(`#${id}f`), f0 = root.querySelector(`#${id}f0`), f2 = root.querySelector(`#${id}f2`), Ln = fp.getTotalLength();
      [fp, f0].forEach((p) => { p.style.strokeDasharray = Ln + ' ' + Ln; tl.fromTo(p, { strokeDashoffset: Ln }, { strokeDashoffset: 0, duration: du, ease: 'none' }, t0); });
      tl.fromTo(f2, { opacity: 0 }, { opacity: 1, duration: 0.3 }, t0 + du); const fl = root.querySelector(`#${id}fl`); if (fl) tl.fromTo(fl, { opacity: 0 }, { opacity: 1, duration: 0.5 }, t0 + du * 0.6); sfx('tick', t0, 0.3); }
    if (cnt) { const o = { v: b.counter.from }, t0 = T + 0.5; tl.fromTo(cnt, { opacity: 0 }, { opacity: 1, duration: 0.4 }, t0);
      const upd = () => { cntN.textContent = Math.round(o.v); }; tl.to(o, { v: b.counter.to, duration: Math.max(1, out - T - 1.5), ease: 'none', onUpdate: upd }, t0 + 0.4); }
    (b.zoom || []).forEach((z) => { const v = viewOf(z.view, A); tl.to(svgEl, { attr: { viewBox: v.map((n) => n.toFixed(1)).join(' ') }, duration: z.d || 1.6, ease: 'power2.inOut' }, T + z.dt); sfx('whoosh', T + z.dt, 0.5); });
    return root;
  }
  window.BEATX.map = buildMap;
  const _orig = buildSceneI;
  buildSceneI = function (name, sp) { const r = _orig(name, sp); const sc = S(name); (sp.beats || []).forEach((b) => { if (b.t === 'map') buildMap(name, b, sc); else if (window.BEATX[b.t] && b.t !== 'map') window.BEATX[b.t](name, b, sc); }); return r; };
})();
