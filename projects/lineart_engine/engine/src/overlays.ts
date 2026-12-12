// overlays.ts: ink-style screen overlays (no camera): card, letter, note, list (hand-drawn ticks/crosses, also 'stack' recap),
// stamp (placed so it never covers text), number (count-up), arrow, map (UK sketch + pins), search bar (typing), chat bubbles
// (word by word), strip (week / timeline / flow), doc (payslip, CV, certificate with callouts), banner, tag, tick/cross.
// Pop-in/out tweens run on a paused GSAP timeline driven by tl.time(t); progressive reveals are pure functions of t.
import { el, pen, f, clamp, lerp, smooth, easeOut, backOut, seeded, taperPath, W, H } from './core';
import { uiCards, uiTags } from './stage';
import { buildCollage, tornPath, toneImage, collageDefs } from './collage';

declare const gsap: any;
const FONT = 'Kalam, "Patrick Hand", "Comic Sans MS", cursive';
const INK = '#1c1c1c';
export interface Beat { t: number; type: string; x?: number; y?: number; until: number; [k: string]: any }
export interface Item { b: Beat; wrap: any; rect: [number, number, number, number]; text: boolean; update: (t: number) => void; t0: number; t1: number }

const wob = (w: number, h: number, seed: number, j = 1.6) => {
  const R = seeded(seed); const c = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [x + R(-j, j), y + R(-j, j)]);
  let d = `M${f(c[0][0])} ${f(c[0][1])}`; for (let i = 1; i <= 4; i++) { const a = c[i - 1], b = c[i % 4]; d += ` Q${f((a[0] + b[0]) / 2 + R(-j, j))} ${f((a[1] + b[1]) / 2 + R(-j, j))} ${f(b[0])} ${f(b[1])}`; } return d + 'Z';
};
const text = (p: any, s: string, x: number, y: number, size: number, fill = INK, anchor = 'middle', extra: any = {}) => { const t = el('text', { x, y, 'font-size': size, 'text-anchor': anchor, fill, 'font-family': FONT, 'font-weight': 700, ...extra }, p); t.textContent = s; return t; };
export const wrapText = (s: string, max: number) => { const out: string[] = []; let cur = ''; for (const w of s.split(/\s+/)) { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) out.push(cur); return out; };
const tw = (s: string, size: number) => s.length * size * 0.6;
const prog = (t: number, t0: number, d: number) => clamp((t - t0) / d, 0, 1);
let uid = 0;
const paper = (g: any, w: number, h: number, seed: number, fill = '#fffbec', tape = true) => {
  el('path', { d: wob(w, h, seed), fill: INK, opacity: 0.12, transform: 'translate(3.5 4.5)' }, g);
  el('path', { d: wob(w, h, seed), fill, stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, g);
  el('path', { d: wob(w - 3, h - 3, seed + 5, 1.2), fill: 'none', stroke: INK, 'stroke-width': 0.5, opacity: 0.5 }, g);
  if (tape) for (const sx of [-1, 1]) el('path', { d: `M${f(sx * w * 0.36 - 14)} ${f(-h / 2 - 4)} L${f(sx * w * 0.36 + 12)} ${f(-h / 2 - 6)} L${f(sx * w * 0.36 + 15)} ${f(-h / 2 + 6)} L${f(sx * w * 0.36 - 11)} ${f(-h / 2 + 8)}Z`, fill: '#ead8a0', stroke: INK, 'stroke-width': 0.5, opacity: 0.85 }, g);
};
const clipRev = (g: any, w: number, h: number) => { const id = 'cl' + uid++; const defs = g.ownerSVGElement.querySelector('defs'); const cp = el('clipPath', { id }, defs); const r = el('rect', { x: -w / 2 - 8, y: -h / 2 - 14, width: 0, height: h + 28 }, cp); const c = el('g', { 'clip-path': `url(#${id})` }, g); return { c, set: (u: number) => r.setAttribute('width', f((w + 16) * u)) }; };
const squig = (p: any, x0: number, x1: number, y: number, col: string, wd = 2.2) => { let d = `M${f(x0)} ${f(y)}`; const n = 6, dx = (x1 - x0) / n; for (let i = 1; i <= n; i++) d += ` Q${f(x0 + dx * (i - 0.5))} ${f(y + (i % 2 ? 3 : -3))} ${f(x0 + dx * i)} ${f(y)}`; return el('path', { d, fill: 'none', stroke: col, 'stroke-width': wd, 'stroke-linecap': 'round' }, p); };
const drawn = (n: any, len = 1) => { n.setAttribute('pathLength', '1'); n.setAttribute('stroke-dasharray', '1'); n.setAttribute('stroke-dashoffset', '1'); return (u: number) => n.setAttribute('stroke-dashoffset', f(1 - u)); };
const tick = (p: any, x: number, y: number, s: number, col = '#3a9a5c') => el('path', { d: `M${f(x - 5 * s)} ${f(y)} L${f(x - 1.5 * s)} ${f(y + 4.5 * s)} L${f(x + 6 * s)} ${f(y - 6 * s)}`, fill: 'none', stroke: col, 'stroke-width': 3 * Math.max(0.6, s * 0.9), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
const cross = (p: any, x: number, y: number, s: number, col = '#c4574f') => el('path', { d: `M${f(x - 5 * s)} ${f(y - 5 * s)} L${f(x + 5 * s)} ${f(y + 5 * s)} M${f(x + 5 * s)} ${f(y - 5 * s)} L${f(x - 5 * s)} ${f(y + 5 * s)}`, fill: 'none', stroke: col, 'stroke-width': 3 * Math.max(0.6, s * 0.9), 'stroke-linecap': 'round' }, p);

// UK sketch: [lat, lon] outline (rough, recognisable) projected to map units
const GB: number[][] = [[50.07, -5.72], [50.35, -4.2], [50.6, -2.45], [50.72, -1.3], [50.77, 0.28], [51.13, 1.35], [51.4, 1.4], [51.5, 0.6], [51.8, 1.15], [52.45, 1.75], [52.95, 1.3], [52.95, 0.4], [53.3, 0.3], [53.6, 0.1], [54.1, -0.08], [54.5, -0.6], [54.7, -1.2], [55.0, -1.4], [55.6, -1.65], [56.0, -2.5], [56.0, -3.2], [56.4, -2.8], [56.7, -2.45], [57.15, -2.05], [57.65, -1.8], [57.7, -3.3], [58.6, -3.0], [58.62, -5.0], [57.9, -5.2], [57.3, -5.7], [56.7, -5.9], [56.4, -5.5], [55.3, -5.7], [55.6, -4.9], [54.63, -4.85], [54.9, -3.5], [54.1, -3.2], [53.8, -3.05], [53.4, -3.1], [53.3, -4.6], [52.8, -4.6], [52.1, -4.7], [51.9, -5.3], [51.6, -4.0], [51.5, -3.2], [51.7, -2.6], [51.2, -3.3], [51.2, -4.2], [50.8, -4.5], [50.4, -5.0]];
const IE: number[][] = [[51.5, -9.7], [52.2, -10.4], [53.5, -10.1], [54.3, -10.0], [55.2, -7.4], [55.0, -6.2], [54.6, -5.6], [53.8, -6.1], [53.3, -6.1], [52.2, -6.4], [51.8, -8.3]];
export const CITIES: Record<string, [number, number]> = { london: [51.5, -0.12], manchester: [53.48, -2.24], birmingham: [52.48, -1.9], edinburgh: [55.95, -3.19], cardiff: [51.48, -3.18], leeds: [53.8, -1.55], glasgow: [55.86, -4.25], belfast: [54.6, -5.93], bristol: [51.45, -2.59] };
const proj = (lat: number, lon: number, k: number): [number, number] => [(lon + 11) * k * 0.58, (59 - lat) * k];

// ---------------------------------------------------------------- builders
function build(b: Beat): Item {
  const wrap = el('g', { opacity: 0 }, b.type === 'tag' ? uiTags : uiCards);
  const inner = el('g', {}, wrap);
  const T = b.type; const seed = Math.round(b.t * 100) + 7;
  let rect: [number, number, number, number] = [0, 0, 0, 0], upd = (t: number) => {}, isText = true, wrapPos = true;
  const at = (cx: number, cy: number, w: number, h: number) => { rect = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]; };
  const X = b.x ?? 480, Y = b.y ?? 140;
  const col = b.color || '#fffbec';

  if (T === 'card') {
    const size = b.size ?? 24; const lines = wrapText(b.text || '', b.wrap ?? Math.max(14, Math.floor((b.w ?? 300) / (size * 0.52))));
    const hasSub = !!b.sub; let subSize = b.subSize ?? size * 1.5; if (hasSub) subSize = Math.min(subSize, Math.max(size, (W * 0.5 - 50) / (b.sub.length * 0.6)));   // a long sub line shrinks instead of spilling out
    const contentH = lines.length * size * 1.22 + (hasSub ? subSize * 1.35 : 0);
    const markW = b.mark ? 44 : 0; const fitW = Math.max(...lines.map((l) => tw(l, size))) + 50, subW = hasSub ? tw(b.sub, subSize) + 50 : 0; const w = Math.min(W - 60, Math.max(b.w ?? Math.max(160, Math.min(560, fitW)), subW, Math.min(560, fitW))) + markW;; const h = b.h ?? contentH + 34;
    paper(inner, w, h, seed, col);
    const cl = clipRev(inner, w, h);
    lines.forEach((l, i) => text(cl.c, l, 0, -contentH / 2 + size * 0.95 + i * size * 1.22, size));
    if (hasSub) { const sy = -contentH / 2 + lines.length * size * 1.22 + subSize * 0.95; text(cl.c, b.sub, 0, sy, subSize, b.subColor || '#d4552b'); squig(cl.c, -tw(b.sub, subSize) / 2, tw(b.sub, subSize) / 2, sy + 7, b.subColor || '#d4552b'); }
    let markRun: any = null;
    if (b.mark) { const mk = b.mark === 'cross' ? cross(inner, w / 2 - 28, 0, 1.6) : tick(inner, w / 2 - 28, 0, 1.6); markRun = drawn(mk); }
    at(X, Y, w, h);
    upd = (t) => { if (markRun) markRun(easeOut(prog(t, b.markAt ?? b.t + 1.2, 0.4))); cl.set(easeOut(prog(t, b.t + 0.15, b.wipe ?? 0.9))); if (b.shake) { const a = smooth(b.t + 0.4, b.t + 0.8, t) * (1 - smooth(b.until - 0.5, b.until, t)); setT(inner, Math.sin(t * 29) * 1.6 * a, Math.sin(t * 37) * 1.2 * a, Math.sin(t * 23) * 0.9 * a); } else setT(inner, 0, Math.sin(t * 1.3 + seed) * 1.2, Math.sin(t * 0.9 + seed) * 0.4); };
  } else if (T === 'note') {
    const size = b.size ?? 19; const lines = wrapText(b.text || '', b.wrap ?? 16); const w = b.w ?? Math.max(120, Math.max(...lines.map((l) => tw(l, size))) + 36), h = b.h ?? lines.length * size * 1.25 + 30;
    paper(inner, w, h, seed, '#fff1a8'); const cl = clipRev(inner, w, h); lines.forEach((l, i) => text(cl.c, l, 0, -h / 2 + 26 + i * size * 1.25, size));
    at(X, Y, w, h); upd = (t) => { cl.set(easeOut(prog(t, b.t + 0.1, 0.7))); setT(inner, 0, Math.sin(t * 1.2) * 1, Math.sin(t) * 0.5); };
  } else if (T === 'letter') {
    const w = b.w ?? 250, h = b.h ?? 300; paper(inner, w, h, seed, '#fffdf4', false);
    el('path', { d: `M${w / 2 - 34} ${-h / 2} l34 0 l0 34Z`, fill: '#e6853a', stroke: INK, 'stroke-width': 0.8 }, inner);
    text(inner, b.head || 'CITY COUNCIL', -w / 2 + 20, -h / 2 + 34, 18, INK, 'start'); pen(inner, 1.4).setAttribute('d', `M${-w / 2 + 20} ${-h / 2 + 44} l${w - 70} 0`);
    const lines = b.lines || wrapText(b.text || '', b.wrap ?? 22); const cl = clipRev(inner, w, h);
    lines.forEach((l: string, i: number) => text(cl.c, l, -w / 2 + 20, -h / 2 + 78 + i * 24, b.size ?? 16, INK, 'start', { 'font-weight': 400 }));
    if (b.sub) text(cl.c, b.sub, 0, h / 2 - 50, b.subSize ?? 40, '#d4552b');
    at(X, Y, w, h); upd = (t) => { cl.set(easeOut(prog(t, b.t + 0.2, 1.1))); setT(inner, 0, Math.sin(t * 1.2) * 1.2, (b.rot ?? -2) + Math.sin(t * 0.8) * 0.4 + (b.shake ? Math.sin(t * 31) * 1.2 * smooth(b.t + 0.5, b.t + 0.9, t) : 0)); };
  } else if (T === 'list') {
    const items: any[] = (b.items || []).map((it: any) => (typeof it === 'string' ? { text: it, mark: 'tick' } : it)); const size = b.size ?? 22; const stack = b.style === 'stack';
    if (stack) {
      const w = b.w ?? 420, rh = size * 2.1, h = items.length * rh + 24; const rows = items.map((it, i) => { const g = el('g', { opacity: 0 }, inner); const y = -h / 2 + 12 + i * rh + rh / 2; el('path', { d: wob(w, rh - 8, seed + i, 1.2).replace(/^M/, 'M'), fill: ['#fffbec', '#eaf4e0', '#e6eef6', '#f9e8dc'][i % 4], stroke: INK, 'stroke-width': 1.1, transform: `translate(0 ${f(y)})` }, g); text(g, it.text, 0, y + size * 0.35, size); return { g, y, t: it.t ?? b.t + 0.2 + i * (b.step ?? 0.9) }; });
      at(X, Y, w, h); upd = (t) => rows.forEach((r) => { const u = prog(t, r.t, 0.45); r.g.setAttribute('opacity', f(u > 0 ? 1 : 0)); r.g.setAttribute('transform', `translate(0 ${f((1 - backOut(u)) * -60)}) rotate(${f((1 - u) * -5)})`); });
    } else {
      const rh = size * 1.6, w = b.w ?? Math.max(240, Math.max(...items.map((i) => tw(i.text, size))) + 90), h = items.length * rh + (b.title ? size * 1.8 : 0) + 30;
      paper(inner, w, h, seed, col); let y0 = -h / 2 + 22; if (b.title) { text(inner, b.title, 0, y0 + size * 0.7, size * 1.1); squig(inner, -tw(b.title, size) / 2, tw(b.title, size) / 2, y0 + size * 0.95, '#d4552b', 1.8); y0 += size * 1.7; }
      const marks = items.map((it, i) => { const y = y0 + i * rh + rh * 0.6; const row = el('g', {}, inner); text(row, it.text, -w / 2 + 52, y, size, INK, 'start'); el('rect', { x: -w / 2 + 16, y: y - size * 0.8, width: size * 0.9, height: size * 0.9, fill: 'none', stroke: INK, 'stroke-width': 1.3, rx: 2 }, row); const m = it.mark === 'cross' ? cross(row, -w / 2 + 16 + size * 0.45, y - size * 0.35, size / 18) : it.mark === 'none' ? null : tick(row, -w / 2 + 16 + size * 0.45, y - size * 0.3, size / 18); return { m, run: m ? drawn(m) : null, t: it.t ?? b.t + 0.7 + i * (b.step ?? 0.7), row, t0: b.t + 0.25 + i * 0.12 }; });
      at(X, Y, w, h); upd = (t) => marks.forEach((m) => { m.row.setAttribute('opacity', f(prog(t, m.t0, 0.3))); if (m.run) m.run(easeOut(prog(t, m.t, 0.4))); });
    }
  } else if (T === 'stamp') {
    const size = b.size ?? 34, w = (b.text || 'STAMP').length * size * 0.7 + 36, h = size * 1.5; const c = b.color || '#c4574f'; isText = false;
    if (b.round) { const r = Math.max(w, h) * 0.5; el('circle', { r, fill: 'none', stroke: c, 'stroke-width': 4 }, inner); el('circle', { r: r - 7, fill: 'none', stroke: c, 'stroke-width': 1.4 }, inner); } else { el('path', { d: wob(w, h, seed, 1.2), fill: 'rgba(255,255,255,0.0)', stroke: c, 'stroke-width': 4 }, inner); el('path', { d: wob(w - 10, h - 10, seed + 1, 1), fill: 'none', stroke: c, 'stroke-width': 1.2 }, inner); }
    text(inner, b.text, 0, size * 0.36, size, c, 'middle', { 'letter-spacing': size * 0.06 }); at(X, Y, w, h);
    upd = (t) => { const u = prog(t, b.t, 0.28); const s = lerp(1.4, 1, easeOut(Math.min(1, u))); setT(inner, 0, 0, (b.rot ?? -8) * (0.4 + 0.6 * u), s); };
  } else if (T === 'number') {
    const size = b.size ?? 96; const from = b.from ?? 0, to = b.to ?? 0, dec = b.dec ?? 0; const n = text(inner, '', 0, 0, size, b.color || '#d4552b', 'middle', { stroke: INK, 'stroke-width': 1.2, 'paint-order': 'stroke' });
    const w = tw(`${b.prefix || ''}${to.toFixed(dec)}${b.comma ? ',,' : ''}${b.suffix || ''}`, size) + 30, h = size * 1.3; if (b.label) text(inner, b.label, 0, size * 0.62, size * 0.28);
    const un = squig(inner, -w / 2 + 10, w / 2 - 10, size * 0.18, '#d4552b', 3); { const top = -size * 1.0, bot = b.label ? size * 0.85 : size * 0.3; at(X, Y + (top + bot) / 2, w, bot - top); }   // the text baseline sits at the item origin, so the glyph box is above it
    upd = (t) => { const u = easeOut(prog(t, b.t + 0.1, b.count ?? 0.9)); n.textContent = `${b.prefix ?? ''}${(from + (to - from) * u).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, b.comma ? ',' : '')}${b.suffix ?? ''}`; setT(inner, 0, 0, b.rot ?? -3, 0.9 + 0.1 * backOut(prog(t, b.t, 0.4))); };
  } else if (T === 'arrow') {
    isText = false; const x2 = b.x2 ?? X + 120, y2 = b.y2 ?? Y + 60, cx = (X + x2) / 2 + (b.bend ?? -40), cy = (Y + y2) / 2 + (b.bend2 ?? -30);
    const shaft = el('path', { d: `M${X} ${Y} Q${cx} ${cy} ${x2} ${y2}`, fill: 'none', stroke: b.color || INK, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, wrap); const run = drawn(shaft);
    const ang = Math.atan2(y2 - cy, x2 - cx); const head = el('path', { d: `M${f(x2 - 15 * Math.cos(ang - 0.5))} ${f(y2 - 15 * Math.sin(ang - 0.5))} L${x2} ${y2} L${f(x2 - 15 * Math.cos(ang + 0.5))} ${f(y2 - 15 * Math.sin(ang + 0.5))}`, fill: 'none', stroke: b.color || INK, 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, wrap);
    if (b.label) text(wrap, b.label, cx, cy - 6, b.size ?? 20, b.color || INK); wrapPos = false;
    rect = [Math.min(X, x2) - 6, Math.min(Y, y2) - 6, Math.max(X, x2) + 6, Math.max(Y, y2) + 6];
    upd = (t) => { run(easeOut(prog(t, b.t, b.dur ?? 0.6))); head.setAttribute('opacity', f(prog(t, b.t + 0.45, 0.15))); };
  } else if (T === 'tick' || T === 'cross') {
    isText = false; const s = (b.size ?? 60) / 12; el('circle', { r: 7.5 * s, fill: '#fffbec', stroke: INK, 'stroke-width': 1.2 }, inner); const m = T === 'tick' ? tick(inner, 0, 0, s) : cross(inner, 0, 0, s); const run = drawn(m); at(X, Y, 12 * s, 12 * s); upd = (t) => run(easeOut(prog(t, b.t, 0.4)));
  } else if (T === 'tag') {
    const size = b.size ?? 15, w = tw(b.text, size) + 24, h = size * 1.8; el('path', { d: wob(w, h, seed, 1), fill: b.color || '#fff1a8', stroke: INK, 'stroke-width': 1.1 }, inner); text(inner, b.text, 0, size * 0.35, size); at(X, Y, w, h); upd = (t) => setT(inner, 0, 0, b.rot ?? 1);
  } else if (T === 'banner') {
    const size = b.size ?? 28, w = tw(b.text, size) + 70, h = size * 2; const c = b.color || '#4c7399'; el('path', { d: `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2 - 18} 0 L${w / 2} ${h / 2} L${-w / 2} ${h / 2} L${-w / 2 + 18} 0Z`, fill: c, stroke: INK, 'stroke-width': 1.4 }, inner); text(inner, b.text, 0, size * 0.35, size, '#fffbec'); at(X, Y, w, h);
    upd = (t) => { const g = b.glow ? 0.5 + 0.5 * Math.sin(t * 5) : 0; setT(inner, 0, 0, (b.rot ?? -2) + Math.sin(t * 1.5) * 1, 1 + g * 0.02); };
  } else if (T === 'search') {
    const size = b.size ?? 22, full = b.text || '', w = b.w ?? Math.max(300, tw(full, size) + 90), h = size * 2.1; el('path', { d: wob(w, h, seed, 1), fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, inner);
    el('circle', { cx: -w / 2 + 26, cy: -2, r: 7, fill: 'none', stroke: INK, 'stroke-width': 2 }, inner); pen(inner, 2).setAttribute('d', `M${-w / 2 + 31} 3 l8 8`);
    const tx = text(inner, '', -w / 2 + 52, size * 0.3, size, INK, 'start'); const cur = el('rect', { width: 2, height: size, fill: INK }, inner); at(X, Y, w, h);
    upd = (t) => { const n = Math.floor(clamp((t - b.t - 0.2) / (b.type_dur ?? Math.max(0.8, full.length * 0.055)), 0, 1) * full.length); tx.textContent = full.slice(0, n); cur.setAttribute('x', f(-w / 2 + 54 + n * size * 0.49)); cur.setAttribute('y', f(-size * 0.55)); cur.setAttribute('opacity', f(Math.floor(t * 3) % 2 ? 0.2 : 1)); };
  } else if (T === 'chat') {
    const size = b.size ?? 17, msgs: any[] = b.items || []; const w = b.w ?? 330; let y = 0; const rows = msgs.map((m, i) => { const lines = wrapText(m.text, Math.floor((w - 60) / (size * 0.5))); const hh = lines.length * size * 1.2 + 16; const r = { m, lines, y, hh, t: m.t ?? b.t + 0.2 + i * (b.step ?? 1.8), g: el('g', { opacity: 0 }, inner) }; y += hh + 10; return r; }); const H0 = y;
    rows.forEach((r) => { const left = r.m.from !== 'me'; const bx = left ? -w / 2 : w / 2 - (w - 40), bw = w - 40; el('path', { d: wob(bw, r.hh, seed + 3, 1), fill: left ? '#fff' : '#cfe8c6', stroke: INK, 'stroke-width': 1.3, transform: `translate(${f(bx + bw / 2)} ${f(r.y - H0 / 2 + r.hh / 2)})` }, r.g); if (left && r.m.name) text(r.g, r.m.name, bx + 8, r.y - H0 / 2 - 2, 11, '#7a3b66', 'start'); r.words = r.lines.map((l: string, i: number) => text(r.g, '', bx + 12, r.y - H0 / 2 + 22 + i * size * 1.2, size, INK, 'start')); });
    at(X, Y, w, H0 + 10); upd = (t) => rows.forEach((r) => { const u = prog(t, r.t, 0.25); r.g.setAttribute('opacity', f(u > 0 ? 1 : 0)); r.g.setAttribute('transform', `translate(0 ${f((1 - u) * 14)})`); const words = r.lines.join(' ').split(' '); const n = Math.floor(clamp((t - r.t - 0.15) / (r.m.dur ?? words.length * 0.16), 0, 1) * words.length + 0.0001); let k = 0; r.lines.forEach((l: string, i: number) => { const lw = l.split(' ').length; r.words[i].textContent = words.slice(k, Math.min(n, k + lw)).join(' '); k += lw; }); });
  } else if (T === 'strip') {
    const items: any[] = (b.items || []).map((i: any) => (typeof i === 'string' ? { text: i } : i)); const size = b.size ?? 19, n = items.length, bw = b.bw ?? Math.max(...items.map((i) => tw(i.text, size))) + 28, bh = b.bh ?? size * 2.2, gap = b.style === 'week' ? 6 : 38; const w = n * bw + (n - 1) * gap, h = bh + 20; const flow = b.style === 'flow' || b.style === 'timeline';
    const cells = items.map((it, i) => { const g = el('g', { opacity: 0 }, inner); const cx = -w / 2 + bw / 2 + i * (bw + gap); el('path', { d: wob(bw, bh, seed + i, 1), fill: it.hi ? '#fff1a8' : '#fffbec', stroke: INK, 'stroke-width': 1.4, transform: `translate(${f(cx)} 0)` }, g); text(g, it.text, cx, size * 0.34, size); let ar: any = null; if (flow && i < n - 1) { ar = pen(g, 2.2); ar.setAttribute('d', `M${f(cx + bw / 2 + 4)} 0 L${f(cx + bw / 2 + gap - 8)} 0 M${f(cx + bw / 2 + gap - 14)} -6 L${f(cx + bw / 2 + gap - 8)} 0 L${f(cx + bw / 2 + gap - 14)} 6`); } return { g, t: it.t ?? b.t + 0.2 + i * (b.step ?? 0.6), hiT: it.hiAt, cx, it }; });
    at(X, Y, w, h); upd = (t) => cells.forEach((c) => { const u = prog(t, c.t, 0.3); c.g.setAttribute('opacity', f(u > 0 ? 1 : 0)); c.g.setAttribute('transform', `translate(0 ${f((1 - backOut(u)) * 16)})`); });
  } else if (T === 'doc') {
    const w = b.w ?? 300, h = b.h ?? 360, size = b.size ?? 14; paper(inner, w, h, seed, '#fffdf4', false); text(inner, b.title || 'DOCUMENT', 0, -h / 2 + 30, b.titleSize ?? 22); pen(inner, 1.3).setAttribute('d', `M${-w / 2 + 16} ${-h / 2 + 42} l${w - 32} 0`);
    const rows: string[][] = b.lines || []; rows.forEach((r, i) => { const y = -h / 2 + 72 + i * (size * 1.7); text(inner, r[0], -w / 2 + 20, y, size, INK, 'start', { 'font-weight': 400 }); if (r[1]) text(inner, r[1], w / 2 - 20, y, size, INK, 'end'); });
    const calls: any[] = (b.callouts || []).map((c: any, i: number) => { const g = el('g', { opacity: 0 }, wrap); const ax = X + (c.ax - 0.5) * w, ay = Y + (c.ay - 0.5) * h, tx = X + c.dx, ty = Y + c.dy; const ln = el('path', { d: `M${f(ax)} ${f(ay)} Q${f((ax + tx) / 2)} ${f(ay - 14)} ${f(tx)} ${f(ty)}`, fill: 'none', stroke: '#d4552b', 'stroke-width': 2, 'stroke-linecap': 'round' }, g); const run = drawn(ln); const lines = wrapText(c.text, c.wrap ?? 18); const tw_ = Math.max(...lines.map((l) => tw(l, 16))) + 20; el('path', { d: wob(tw_, lines.length * 19 + 12, seed + i, 1), fill: '#fff1a8', stroke: INK, 'stroke-width': 1.1, transform: `translate(${f(tx)} ${f(ty)})` }, g); lines.forEach((l, k) => text(g, l, tx, ty - lines.length * 9.5 + 15 + k * 19, 16)); return { g, run, t: c.t ?? b.t + 0.8 + i * 0.7, rect: [tx - tw_ / 2, ty - lines.length * 10 - 6, tx + tw_ / 2, ty + lines.length * 10 + 6] }; });
    at(X, Y, w, h); wrapPos = false; wrap.setAttribute('data-docpos', '1'); inner.setAttribute('transform', `translate(${X} ${Y})`);
    upd = (t) => { calls.forEach((c) => { const u = prog(t, c.t, 0.5); c.g.setAttribute('opacity', f(u > 0.05 ? 1 : 0)); c.run(easeOut(u)); }); };
    (wrap as any).__extra = calls; (wrap as any).__subs = calls;
  } else if (T === 'map') {
    const k = (b.size ?? 300) / 16, w = 11.2 * k, h = 15.2 * k; paper(inner, w * 1.05, h * 1.04, seed, '#f6f1e0', false); const g = el('g', { transform: `translate(${f(-w / 2)} ${f(-h / 2 + 4)})` }, inner);
    const path = (pts: number[][]) => 'M' + pts.map(([la, lo]) => proj(la, lo, k).map(f).join(' ')).join('L') + 'Z';
    const gb = el('path', { d: path(GB), fill: '#e8dfc4', stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g); const ie = el('path', { d: path(IE), fill: '#dfe8cf', stroke: INK, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, g); const r1 = drawn(gb), r2 = drawn(ie);
    const pins = (b.pins || []).map((p: any, i: number) => { const [lat, lon] = p.city ? CITIES[p.city] : [p.lat, p.lon]; const [px, py] = proj(lat, lon, k); const pg = el('g', { opacity: 0 }, g); el('circle', { cx: px, cy: py, r: 5, fill: p.color || '#c4574f', stroke: INK, 'stroke-width': 1.2 }, pg); if (p.label) text(pg, p.label, px + 9, py + 4, p.size ?? 14, INK, 'start'); if (p.q) text(pg, '?', px - 1, py + 5, 18, '#d4552b'); return { pg, t: p.t ?? b.t + 0.9 + i * 0.6 }; });
    at(X, Y, w, h); upd = (t) => { r1(easeOut(prog(t, b.t + 0.1, 1.0))); r2(easeOut(prog(t, b.t + 0.3, 0.8))); pins.forEach((p: any) => { const u = prog(t, p.t, 0.3); p.pg.setAttribute('opacity', f(u > 0 ? 1 : 0)); p.pg.setAttribute('transform', `translate(0 ${f((1 - backOut(u)) * -20)})`); }); };
  } else if (T === 'meme') {
    // bold meme-style ink caption (cream fill, thick ink outline) + a hand-drawn arrow that tracks a cast member (on) or a point (x2,y2)
    const size = b.size ?? 34; const lines = wrapText((b.text || '').toUpperCase() === b.text ? b.text : b.text, b.wrap ?? 18); const w = Math.max(...lines.map((l) => tw(l, size))) + 24, h = lines.length * size * 1.05 + 12;
    lines.forEach((l, i) => { text(inner, l, 0, -h / 2 + size * 0.88 + i * size * 1.05 + 4, size, '#fffbec', 'middle', { stroke: INK, 'stroke-width': size * 0.22, 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'letter-spacing': size * 0.03 }); });
    const shaft = el('path', { fill: 'none', stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, wrap); const head = el('path', { fill: 'none', stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, wrap);
    at(X, Y, w, h); wrapPos = true;
    upd = (t) => {
      const u = backOut(prog(t, b.t, 0.3)); setT(inner, 0, 0, (b.rot ?? -2) + (1 - u) * -6, 0.6 + 0.4 * u);
      const ox = X + ((item as any).dx || 0), oy = Y + ((item as any).dy || 0); let tx = b.x2 ?? X, ty = b.y2 ?? Y + 100;
      if (b.on && (window as any).__screenOf) { const p = (window as any).__screenOf(b.on, t); if (p) { tx = p[0]; ty = p[1]; } }
      const sx = ox + clamp(tx - ox, -w * 0.3, w * 0.3) - ox, sy = h / 2 + 4, ex = tx - ox, ey = ty - oy - (b.gap ?? 30);
      const cx = (sx + ex) / 2 + (b.bend ?? 28), cy = (sy + ey) / 2;
      const vis = prog(t, b.t + 0.25, 0.4); const px = (a: number) => sx + (ex - sx) * a;
      const ex2 = lerp(sx, ex, easeOut(vis)), ey2 = lerp(sy, ey, easeOut(vis));
      shaft.setAttribute('d', `M${f(sx)} ${f(sy)} Q${f(lerp(sx, cx, easeOut(vis)))} ${f(lerp(sy, cy, easeOut(vis)))} ${f(ex2)} ${f(ey2)}`);
      const ang = Math.atan2(ey2 - lerp(sy, cy, easeOut(vis)), ex2 - lerp(sx, cx, easeOut(vis)));
      head.setAttribute('d', vis > 0.8 ? `M${f(ex2 - 13 * Math.cos(ang - 0.5))} ${f(ey2 - 13 * Math.sin(ang - 0.5))} L${f(ex2)} ${f(ey2)} L${f(ex2 - 13 * Math.cos(ang + 0.5))} ${f(ey2 - 13 * Math.sin(ang + 0.5))}` : '');
    };
  } else if (T === 'price') {
    // price tag with a hole and string; a number pop; optional red strike-through (strikeAt)
    const size = b.size ?? 40, w = tw(b.text, size) + 60, h = size * 1.7;
    el('path', { d: `M${-w / 2 + 26} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2 + 26} ${h / 2} L${-w / 2} 0Z`, fill: b.color || '#fff1a8', stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, inner);
    el('circle', { cx: -w / 2 + 24, cy: 0, r: 5, fill: '#fdfcf8', stroke: INK, 'stroke-width': 1.4 }, inner); pen(inner, 1.6).setAttribute('d', `M${-w / 2 + 24} 0 Q${-w / 2 - 14} -26 ${-w / 2 - 34} -30`);
    text(inner, b.text, 14, size * 0.34, size, b.textColor || INK);
    const s1 = el('path', { d: `M${-w / 2 + 40} ${h / 2 - 6} L${w / 2 - 8} ${-h / 2 + 6}`, fill: 'none', stroke: '#c4574f', 'stroke-width': 6, 'stroke-linecap': 'round' }, inner); const s2 = el('path', { d: `M${-w / 2 + 40} ${-h / 2 + 6} L${w / 2 - 8} ${h / 2 - 6}`, fill: 'none', stroke: '#c4574f', 'stroke-width': 6, 'stroke-linecap': 'round' }, inner);
    const r1 = drawn(s1), r2 = drawn(s2); at(X, Y, w + 40, h + 20);
    upd = (t) => { const u = backOut(prog(t, b.t, 0.35)); setT(inner, 0, 0, (b.rot ?? -6) + (1 - u) * 10, 0.5 + 0.5 * u); const sk = b.strike || b.strikeAt !== undefined; if (sk) { const t0 = b.strikeAt ?? b.t + 1.3; r1(easeOut(prog(t, t0, 0.18))); r2(easeOut(prog(t, t0 + 0.14, 0.18))); } else { r1(0); r2(0); } };
  } else if (T === 'clapper') {
    const w = b.w ?? 230, h = b.h ?? 150; el('path', { d: wob(w, h, seed, 1), fill: '#2d303b', stroke: INK, 'stroke-width': 2 }, inner);
    text(inner, b.line1 || 'TAKE 1:', 0, -4, 20, '#fffbec'); text(inner, b.text || '', 0, 40, b.size ?? 36, '#e0a43e');
    const stick = el('g', {}, inner); el('path', { d: `M${-w / 2} ${-h / 2 - 28} L${w / 2} ${-h / 2 - 28} L${w / 2} ${-h / 2 - 4} L${-w / 2} ${-h / 2 - 4}Z`, fill: '#fffbec', stroke: INK, 'stroke-width': 2 }, stick);
    for (let i = 0; i < 6; i++) el('path', { d: `M${-w / 2 + i * w / 6} ${-h / 2 - 28} l${w / 12} 0 l-${w / 24} 24 l-${w / 12} 0Z`, fill: INK }, stick);
    at(X, Y - 12, w, h + 40); upd = (t) => { const u = prog(t, b.t + 0.3, 0.14); const open = (1 - backOut(u, 2.2)) * -24; stick.setAttribute('transform', `rotate(${f(open)} ${-w / 2} ${-h / 2 - 4})`); setT(inner, 0, 0, b.rot ?? -4, 1); };
  } else if (T === 'house') {
    // doll's-house cross-section with little faces; rooms light up one by one; badges: "NOT COUNTED" / BILL
    const w = b.w ?? 330, h = b.h ?? 250; const rooms: any[] = b.rooms || []; const rw = w / 2, rh = (h - 50) / 2;
    el('path', { d: `M${-w / 2 - 14} ${-h / 2 + 50} L0 ${-h / 2} L${w / 2 + 14} ${-h / 2 + 50}Z`, fill: '#c4574f', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }, inner);
    const rs = rooms.slice(0, 4).map((rm, i) => { const g = el('g', {}, inner); const cx = -w / 2 + (i % 2) * rw + rw / 2, cy = -h / 2 + 50 + Math.floor(i / 2) * rh + rh / 2; const lit = el('rect', { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, fill: '#fff1a8', opacity: 0 }, g); el('rect', { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, fill: 'none', stroke: INK, 'stroke-width': 2 }, g);
      text(g, rm.name || '', cx, cy - rh / 2 + 15, 13); const fy = cy + 6; el('circle', { cx, cy: fy, r: 15, fill: '#fffdf4', stroke: INK, 'stroke-width': 1.5 }, g); el('circle', { cx: cx - 5, cy: fy - 3, r: 1.8, fill: INK }, g); el('circle', { cx: cx + 5, cy: fy - 3, r: 1.8, fill: INK }, g); pen(g, 1.4).setAttribute('d', `M${cx - 5} ${fy + 5} q5 ${rm.face === 'worried' ? -3 : 4} 10 0`); if (rm.hair) pen(g, 2.4).setAttribute('d', `M${cx - 13} ${fy - 8} q13 -16 26 0`);
      let bd: any = null; if (rm.badge) { bd = el('g', { opacity: 0 }, g); if (rm.badge === 'BILL') { el('path', { d: `M${cx + 14} ${fy - 8} l22 0 l0 28 l-22 0Z`, fill: '#fffdf4', stroke: INK, 'stroke-width': 1.2 }, bd); text(bd, '£', cx + 25, fy + 12, 17, '#c4574f'); } else { el('path', { d: wob(78, 20, 5 + i, 1), fill: '#cfe8c6', stroke: '#2f8f55', 'stroke-width': 1.6, transform: `translate(${cx} ${cy + rh / 2 - 14})` }, bd); text(bd, rm.badge, cx, cy + rh / 2 - 9, 11, '#2f8f55'); } }
      return { lit, bd, t: rm.t ?? b.t + 0.4 + i * 0.8, bt: rm.badgeAt ?? (rm.t ?? b.t + 0.4 + i * 0.8) + 1.0 }; });
    at(X, Y, w + 28, h); upd = (t) => rs.forEach((r) => { r.lit.setAttribute('opacity', f(0.7 * prog(t, r.t, 0.3))); if (r.bd) r.bd.setAttribute('opacity', f(prog(t, r.bt, 0.25))); });
  } else if (T === 'videocall') {
    const w = b.w ?? 300, h = b.h ?? 190; el('path', { d: `M${-w / 2 - 20} ${h / 2 + 6} L${w / 2 + 20} ${h / 2 + 6} L${w / 2 + 6} ${h / 2 + 18} L${-w / 2 - 6} ${h / 2 + 18}Z`, fill: '#c9ccd2', stroke: INK, 'stroke-width': 2 }, inner); el('path', { d: wob(w, h, seed, 1), fill: '#e8f0f6', stroke: INK, 'stroke-width': 3 }, inner);
    const fy = -6; el('circle', { cx: 0, cy: fy, r: 38, fill: '#fffdf4', stroke: INK, 'stroke-width': 2 }, inner); el('path', { d: `M-38 ${fy - 8} Q-30 ${fy - 46} 0 ${fy - 46} Q30 ${fy - 46} 38 ${fy - 8} Q20 ${fy - 24} 0 ${fy - 22} Q-20 ${fy - 24} -38 ${fy - 8}Z`, fill: b.hair || '#6b6b70', stroke: INK, 'stroke-width': 1.5 }, inner); el('circle', { cx: -14, cy: fy - 2, r: 3, fill: INK }, inner); el('circle', { cx: 14, cy: fy - 2, r: 3, fill: INK }, inner);
    pen(inner, 1.6).setAttribute('d', `M-24 ${fy - 2} a9 9 0 1 0 0.1 0 M6 ${fy - 2} a9 9 0 1 0 0.1 0`); const mo = el('path', { fill: '#5a2424', stroke: INK, 'stroke-width': 1.4 }, inner);
    el('rect', { x: -w / 2 + 8, y: h / 2 - 28, width: 100, height: 20, rx: 4, fill: '#fffbec', stroke: INK, 'stroke-width': 1 }, inner); text(inner, b.name || 'UNI ADMIN', -w / 2 + 58, h / 2 - 14, 12); el('circle', { cx: w / 2 - 22, cy: h / 2 - 18, r: 9, fill: '#c4574f', stroke: INK, 'stroke-width': 1 }, inner);
    at(X, Y, w + 40, h + 30); upd = (t) => { const on = t >= b.t + 0.3 && t < (b.talkUntil ?? b.until); const o = on ? 3 + Math.abs(Math.sin(t * 13)) * 7 : 1; mo.setAttribute('d', `M-8 ${fy + 16} Q0 ${fy + 16 + o} 8 ${fy + 16} Q0 ${fy + 14} -8 ${fy + 16}Z`); setT(inner, 0, Math.sin(t * 1.2) * 1.2, 0, 1); };
  } else if (T === 'throw') {
    // an object flies from (x,y) to (x2,y2) in an arc with spin (clipboard / letter / crisp)
    isText = false; const g = inner; const it = b.item || 'clipboard';
    if (it === 'clipboard') { el('path', { d: 'M-16 -22 L16 -22 L16 22 L-16 22Z', fill: '#c9a77c', stroke: INK, 'stroke-width': 2 }, g); el('path', { d: 'M-12 -17 L12 -17 L12 18 L-12 18Z', fill: '#fffdf4', stroke: INK, 'stroke-width': 1 }, g); pen(g, 1).setAttribute('d', 'M-8 -9 l16 0 M-8 -3 l16 0 M-8 3 l16 0'); }
    else if (it === 'letter') { el('path', { d: 'M-20 -13 L20 -13 L20 13 L-20 13Z', fill: '#fffdf4', stroke: INK, 'stroke-width': 1.6 }, g); pen(g, 1.4).setAttribute('d', 'M-20 -13 L0 3 L20 -13'); }
    else { el('path', { d: 'M-12 -5 q6 -8 12 -4 q6 -4 12 4 l-2 14 q-10 4 -20 0Z', fill: '#e0a43e', stroke: INK, 'stroke-width': 1.6 }, g); }
    const x2 = b.x2 ?? X + 200, y2 = b.y2 ?? Y + 60, dur = b.dur ?? 0.7; at(X, Y, 1, 1); wrapPos = false; rect = [-99, -99, -99, -99];
    upd = (t) => { const u = prog(t, b.t, dur); const x = lerp(X, x2, u), y = lerp(Y, y2, u) - Math.sin(u * Math.PI) * (b.arc ?? 90); g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(u * (b.spin ?? 540))}) scale(${f(b.scale ?? 1)})`); g.setAttribute('opacity', f(u > 0 ? 1 - prog(t, b.t + dur, 0.3) : 0)); };   // lands, then fades out in 0.3 s (the catcher's own held prop takes over)
  } else if (T === 'calendar') {
    // desk calendar: the top page flips to the next one on every step ({month, n} items)
    const items: any[] = b.items || [{ month: 'DEC', n: 1 }]; const w = b.w ?? 190, h = b.h ?? 210; paper(inner, w + 16, h + 20, seed, '#f4efe0'); for (let i = 0; i < 5; i++) el('circle', { cx: -w / 2 + 20 + i * (w - 40) / 4, cy: -h / 2 - 4, r: 4, fill: '#fdfcf8', stroke: INK, 'stroke-width': 1.5 }, inner);
    const pages = items.map((it, i) => { const g = el('g', {}, inner); g.setAttribute('data-i', String(i)); el('rect', { x: -w / 2, y: -h / 2 + 8, width: w, height: 40, fill: '#c4574f', stroke: INK, 'stroke-width': 1.5 }, g); text(g, it.month, 0, -h / 2 + 38, 26, '#fffbec'); el('rect', { x: -w / 2, y: -h / 2 + 48, width: w, height: h - 56, fill: '#fffdf4', stroke: INK, 'stroke-width': 1.5 }, g); text(g, String(it.n), 0, 28, 84, INK); if (it.note) text(g, it.note, 0, h / 2 - 8, 15, '#d4552b'); return g; });
    for (let i = pages.length - 1; i >= 0; i--) inner.appendChild(pages[i]);
    at(X, Y, w + 24, h + 40); upd = (t) => pages.forEach((g, i) => { const ft = (items[i].t ?? b.t + 1.0 + i * (b.step ?? 1.0)); const u = i < pages.length - 1 ? prog(t, ft, 0.28) : 0; g.setAttribute('opacity', f(u >= 1 ? 0 : 1)); g.setAttribute('transform', `translate(0 ${f(-h / 2 + 8)}) rotate(${f(-u * 18)}) scale(1 ${f(1 - u * 0.9)}) translate(0 ${f(h / 2 - 8)})`); });
  } else if (T === 'grin') {
    // Sid's grin icon that grows with every text
    const r = 40; el('circle', { r, fill: '#fffdf4', stroke: INK, 'stroke-width': 2.4 }, inner); el('path', { d: `M${-r + 4} -10 Q-34 ${-r - 6} 0 ${-r + 2} Q34 ${-r - 6} ${r - 4} -10 Q20 -26 0 -24 Q-20 -26 ${-r + 4} -10Z`, fill: '#1a1a1a' }, inner);
    el('path', { d: 'M-26 -6 L-4 -6 L-6 8 L-24 8Z M4 -6 L26 -6 L24 8 L6 8Z', fill: 'rgba(20,20,20,0.9)', stroke: INK, 'stroke-width': 1.5 }, inner); pen(inner, 1.6).setAttribute('d', 'M-4 0 L4 0'); el('path', { d: 'M-22 18 Q0 38 22 14 L18 16 Q0 26 -18 16Z', fill: '#fff', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }, inner); pen(inner, 1).setAttribute('d', 'M-12 22 l2 -4 M-4 24 l1 -5 M4 23 l-1 -5 M12 21 l-2 -5');
    const st: Array<[number, number]> = (b.steps || [{ t: b.t, s: 0.5 }, { t: b.t + 6, s: 1.7 }]).map((q: any) => [q.t, q.s]); at(X, Y, r * 2.4, r * 2.4);
    upd = (t) => { let s2 = st[0][1]; for (let i = 1; i < st.length; i++) { if (t >= st[i][0]) s2 = st[i][1]; else if (t > st[i - 1][0]) { s2 = lerp(st[i - 1][1], st[i][1], backOut((t - st[i - 1][0]) / Math.max(0.01, st[i][0] - st[i - 1][0]), 1.2)); break; } else break; } setT(inner, 0, 0, Math.sin(t * 2) * 3, s2); };
  } else if (T === 'photo') {
    // real photo sticker: white border + ink outline, drop shadow, 2 tape bits, credit line inside the border. Needs b.img (relative url) and b.iw/b.ih (set by build_lineart.py)
    const asp = (b.ih || 3) / (b.iw || 4), bd = 10, cs = 12, pw = Math.min(b.w ?? 300, (b.maxH ?? 210) / asp + bd * 2), iw = pw - bd * 2, ih = iw * asp, ph = ih + bd + 24;   // tall photos shrink so they stay a sticker, not a poster
    const cr = b.credit ? `Photo: ${b.credit}` : ''; const crSize = Math.max(8, Math.min(cs, (pw - 16) / Math.max(1, cr.length * 0.5)));
    const col = b.style === 'collage'; const href = b.img || `img/${b.src}.jpg`;
    if (col) {   // torn-paper edge, soft shadow, optional halftone/duotone (tone), 1-2 tape bits
      collageDefs(); const cid = 'pc' + uid++; el('path', { d: tornPath(pw + 4, ph + 4, seed, 3.2, 10), fill: '#fff', filter: 'url(#cg-shadow)' }, inner);
      el('clipPath', { id: cid }, inner.ownerSVGElement.querySelector('defs')).appendChild(el('path', { d: tornPath(iw, ih, seed + 3, 1.2, 60), transform: `translate(0 ${f(-ph / 2 + bd + ih / 2)})` }));
      if (b.tone) { const tg = el('g', { transform: `translate(0 ${f(-ph / 2 + bd + ih / 2)})` }, inner); toneImage(tg, href, iw, ih, b.tone, b.tint || '#F3EEE4', cid); }
      else { const im = el('image', { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${cid})` }, inner); im.setAttribute('href', href); }
      if (cr) text(inner, cr, 0, ph / 2 - 7, crSize, '#444', 'middle', { 'font-weight': 400 });
      const R2 = seeded(seed + 8); const tapes = b.tape ?? (R2() < 0.5 ? 1 : 2);
      for (let i = 0; i < tapes; i++) { const sx = tapes === 1 ? 0 : i ? 1 : -1, tx = sx * pw * 0.36, ty = -ph / 2 + 2; el('path', { d: `M-22 -8 L22 -10 L23 8 L-21 10Z`, fill: '#ead8a0', stroke: 'none', opacity: 0.88, transform: `translate(${f(tx)} ${f(ty)}) rotate(${f(R2(-22, 22) + (tapes === 1 ? 0 : -sx * 28))})` }, inner); }
    } else {
    el('path', { d: wob(pw, ph, seed, 1), fill: INK, opacity: 0.18, transform: 'translate(4 5)' }, inner);
    el('path', { d: wob(pw, ph, seed, 0.8), fill: '#fff', stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, inner);
    const im = el('image', { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, preserveAspectRatio: 'xMidYMid slice' }, inner); im.setAttribute('href', href);
    el('rect', { x: -iw / 2, y: -ph / 2 + bd, width: iw, height: ih, fill: 'none', stroke: INK, 'stroke-width': 0.7, opacity: 0.6 }, inner);
    if (cr) text(inner, cr, 0, ph / 2 - 7, crSize, '#444', 'middle', { 'font-weight': 400 });
    for (const sx of [-1, 1]) el('path', { d: `M${f(sx * pw * 0.34 - 16)} ${f(-ph / 2 - 3)} L${f(sx * pw * 0.34 + 13)} ${f(-ph / 2 - 7)} L${f(sx * pw * 0.34 + 16)} ${f(-ph / 2 + 7)} L${f(sx * pw * 0.34 - 12)} ${f(-ph / 2 + 10)}Z`, fill: '#ead8a0', stroke: INK, 'stroke-width': 0.8, opacity: 0.92 }, inner);
    }
    at(X, Y, pw + 8, ph + 8); isText = false;
    upd = (t) => { const u = backOut(prog(t, b.t, 0.35)), o = easeOut(prog(t, b.until, 0.4)); setT(inner, (1 - u) * 60, (1 - u) * -20, (b.rot ?? -3) + (1 - u) * 8, 0.6 + 0.4 * u); };
  } else if (T === 'sfx') { isText = false; rect = [-99, -99, -99, -99]; wrapPos = false;
  } else { console.warn('unknown beat type', T); }

  const item: Item = { b, wrap, rect, text: isText, update: upd, t0: b.t, t1: b.until };
  (item as any).inner = inner; (item as any).wrapPos = wrapPos; (item as any).setPos = (dx: number, dy: number) => { (item as any).dx = dx; (item as any).dy = dy; };
  function setT(g: any, dx: number, dy: number, rot = 0, s = 1) { g.setAttribute('transform', `translate(${f(dx)} ${f(dy)}) rotate(${f(rot)}) scale(${f(s)})`); }
  (item as any).X = X; (item as any).Y = Y;
  if (!b.rot && T !== 'stamp') { /* keep position stable */ }
  return item;
}

// ---------------------------------------------------------------- layout: stamps never over text; cards never on each other; nothing in the caption band
const hit = (a: number[], r: number[], m = 14) => a[0] < r[2] + m && a[2] > r[0] - m && a[1] < r[3] + m && a[3] > r[1] - m;
export const CAP_BAND = [0, 452, W, H];
export function layout(items: Item[], warn: (s: string) => void, faces: (t: number) => number[][] = () => []) {
  const placed: Item[] = [];
  for (const it of items) {
    const w = it.rect[2] - it.rect[0], h = it.rect[3] - it.rect[1];
    const others = placed.filter((o) => o.t0 < it.t1 && it.t0 < o.t1 && (it.b.type === 'stamp' || it.b.type === 'tick' || it.b.type === 'cross' ? true : o.text && it.text));
    const inflate = it.b.type === 'stamp' ? Math.max(w, h) * 0.2 : 0;
    const bad = (rc0: number[]) => { const rc = [rc0[0] - inflate, rc0[1] - inflate, rc0[2] + inflate, rc0[3] + inflate]; return badRc(rc); };
    const badRc = (rc: number[]) => others.some((o) => hit(rc, o.rect)) || (it.b.type !== 'arrow' && (() => { const tEnd = Math.min(it.t1 + 0.4, it.t0 + ((it as any)._faceSpan ?? 8)); for (let tt = it.t0; tt <= tEnd; tt += 0.25) for (const fr of faces(tt)) if (hit(rc, fr, 10)) return true; return false; })()) || (it.b.type !== 'arrow' && rc[3] > CAP_BAND[1] && it.b.type !== 'doc') || rc[0] < 10 || rc[2] > W - 10 || rc[1] < 10;
    if (it.b.type !== 'arrow' && it.b.type !== 'doc' && !it.b.pin && !it.b.follow && bad(it.rect)) {
      let done = false, best: number[] | null = null, bs = 1e9;
      for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) {
        const th = (a / 24) * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8; const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy];
        if (bad(rc)) continue; const cy = (rc[1] + rc[3]) / 2; const sc = r + 0.9 * Math.max(0, cy - 180);       // nearest free spot, but prefer the clear sky band at the top
        if (sc < bs) { bs = sc; best = [dx, dy]; }
      }
      if (!best) {                                                  // crowded moment: allow touching another overlay, but still never a face, the caption band or the screen edge
        const keep = others.slice(); others.length = 0; (it as any)._faceSpan = 1.2;
        for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) { const th = (a / 24) * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8; const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy]; if (bad(rc)) continue; const sc = r + 0.9 * Math.max(0, (rc[1] + rc[3]) / 2 - 180); if (sc < bs) { bs = sc; best = [dx, dy]; } }
        others.push(...keep); if (!best) { (it as any)._faceSpan = 0.3; others.length = 0; for (let r = 12; r <= 420; r += 12) for (let a = 0; a < 24; a++) { const th = (a / 24) * Math.PI * 2, dx = Math.cos(th) * r, dy = Math.sin(th) * r * 0.8; const rc = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy]; if (bad(rc)) continue; const sc = r + 0.9 * Math.max(0, (rc[1] + rc[3]) / 2 - 180); if (sc < bs) { bs = sc; best = [dx, dy]; } } others.push(...keep); }
        if (best) warn(`overlay ${it.b.type} at ${it.b.t.toFixed(1)}s overlaps another overlay (crowded)`);
      }
      if (best) { shift(it, best[0], best[1]); done = true; }
      if (!done) warn(`overlay ${it.b.type} at ${it.b.t.toFixed(1)}s has no free spot`);
    }
    placed.push(it);
  }
}
function shift(it: Item, dx: number, dy: number) {
  it.rect = [it.rect[0] + dx, it.rect[1] + dy, it.rect[2] + dx, it.rect[3] + dy]; (it as any).dx = dx; (it as any).dy = dy;
  const calls = (it.wrap as any).__extra; if (calls) calls.forEach((c: any) => c.g.setAttribute('transform', `translate(${f(dx)} ${f(dy)})`));
  (it as any).shifted = true;
}

// ---------------------------------------------------------------- dynamic face avoidance
// Every overlay keeps clear of EVERY visible actor's face rect (head + 20%, in screen space, moving with the camera) on every frame.
// A per-item timeline (24 Hz) picks an offset (nearest free spot, sticky so it does not jitter), then an optional 0.8 scale, else the item is hidden for those frames.
// At render time the interpolated state is re-checked against the exact faces of that frame; if it is not clear, a sampled state that is, or nothing, is shown.
const ROT0: Record<string, number> = { stamp: 8, number: 3, letter: 2, banner: 2, photo: 3, price: 6, clapper: 4 };
const SKIP_DYN = new Set(['arrow', 'throw', 'sfx']);
interface St { dx: number; dy: number; s: number; hide: boolean }
const SR = 24;
function planDynamic(items: Item[], faces: (t: number) => number[][], screenOf: (k: string, t: number) => number[] | null, dur: number) {
  const fcache = new Map<number, number[][]>(); const facesK = (k: number) => { let v = fcache.get(k); if (!v) { v = faces(k / SR); fcache.set(k, v); } return v; };
  const basePos = (it: any, t: number): [number, number] => {
    if (it.b.follow && it.b.on) { const p = screenOf(it.b.on, t); if (p) return [p[0] + (it.b.ox ?? 0), p[1] + (it.b.oy ?? -26)]; }
    return [it.X + (it.wrapPos ? it.sdx : 0), it.Y + (it.wrapPos ? it.sdy : 0)];
  };
  const rectsAt = (it: any, t: number, st: St): number[][] => {
    const [bx, by] = basePos(it, t), px = bx + st.dx, py = by + st.dy; const P = 9, rot = Math.abs((it.b.rot ?? ROT0[it.b.type] ?? 1.5) + 2) * Math.PI / 180; const map = (r: number[]) => { const hw = (r[2] - r[0]) / 2 * st.s, hh = (r[3] - r[1]) / 2 * st.s; return [px + (r[0] - it.X) * st.s - P - Math.sin(rot) * hh, py + (r[1] - it.Y) * st.s - P - Math.sin(rot) * hw, px + (r[2] - it.X) * st.s + P + Math.sin(rot) * hh, py + (r[3] - it.Y) * st.s + P + Math.sin(rot) * hw]; };   // the tilt (+ a little wobble) grows the box   // +9: tape, drop shadow, wobble and tilt stick out of the nominal rect
    const out = [map(it.r0)]; if (it.subs) for (const c of it.subs) if (t >= c.t + 0.05) out.push(map(c.rect)); return out;
  };
  const isDoc = (it: any) => it.b.type === 'doc';
  const okEdges = (it: any, rs: number[][]) => isDoc(it) || rs.every((r) => r[0] >= 10 && r[2] <= W - 10 && r[1] >= 10 && r[3] <= CAP_BAND[1]);
  const clearFaces = (rs: number[][], fs: number[][], m: number) => rs.every((r) => fs.every((fr) => !hit(r, fr, m)));
  const dyn = items.filter((it) => !SKIP_DYN.has(it.b.type) && it.rect[0] > -90);
  for (const it of dyn as any[]) { it.sdx = it.dx || 0; it.sdy = it.dy || 0; it.r0 = [it.rect[0] - it.sdx, it.rect[1] - it.sdy, it.rect[2] - it.sdx, it.rect[3] - it.sdy]; it.subs = (it.wrap as any).__subs; }
  const placed: any[] = [];
  for (const it of dyn as any[]) {
    const k0 = Math.floor(it.t0 * SR), k1 = Math.ceil(Math.min(it.t1 + 0.45, dur + 0.5) * SR); it.k0 = k0; it.tl = [] as St[];
    const others = placed.filter((o) => o.t0 < it.t1 && it.t0 < o.t1 && (['stamp', 'tick', 'cross'].includes(it.b.type) ? true : o.text && it.text));
    const pin = !!it.b.pin; let prev: St = { dx: 0, dy: 0, s: 1, hide: false };
    const free = (st: St, k: number, m: number, useOthers: boolean) => {
      const t = k / SR, rs = rectsAt(it, t, st); if (!okEdges(it, rs) || !clearFaces(rs, facesK(k), m)) return false;
      if (useOthers) for (const o of others) { const os = o.tl[k - o.k0]; if (!os || os.hide) continue; if (rs.some((r) => rectsAt(o, t, os).some((q) => hit(r, q, 6)))) return false; }
      return true;
    };
    for (let k = k0; k <= k1; k++) {
      const base: St = { dx: 0, dy: 0, s: 1, hide: false };
      let cur: St | null = null;
      if (free(base, k, 14, true)) cur = base;                                          // back home as soon as it is comfortably clear
      else if (!prev.hide && free(prev, k, 2, true)) cur = prev;                       // else stay where we were (sticky)
      else if (!prev.hide && free(prev, k, 2, false) && !free(base, k, 2, false)) cur = prev;
      if (!cur) {
        const variants: Array<[number, boolean]> = pin ? [[1, true], [0.8, true], [1, false], [0.8, false]] : [[1, false], [0.8, false]];   // [scale, x-only]: a pinned item keeps its y band if it can
        for (const useOthers of [true, false]) { for (const [sc, xOnly] of variants) {
          let best: St | null = null, bs = 1e9;
          for (let r = 8; r <= 640; r += 8) { const na = xOnly ? 2 : 32; for (let a = 0; a < na; a++) {
            const th = xOnly ? (a ? Math.PI : 0) : (a / na) * Math.PI * 2; const dx = Math.cos(th) * r, dy = xOnly ? 0 : Math.sin(th) * r * 0.8;
            const c = { dx, dy, s: sc, hide: false }; const score = Math.hypot(dx - (prev.hide ? 0 : prev.dx), dy - (prev.hide ? 0 : prev.dy)) * 0.6 + Math.hypot(dx, dy) * 0.4 + (sc < 1 ? 60 : 0);
            if (score < bs && free(c, k, 2, useOthers)) { bs = score; best = c; } } }
          if (best) { cur = best; break; } } if (cur) break; }
      }
      if (!cur) cur = { dx: 0, dy: 0, s: 1, hide: true };
      it.tl.push(cur); prev = cur;
    }
    placed.push(it);
  }
  // render-time resolver
  return (it: any, t: number): St | null => {
    if (!it.tl) return null;
    const kf = t * SR, k = Math.floor(kf), u = kf - k, a = it.tl[k - it.k0], b = it.tl[k + 1 - it.k0];
    if (!a || !b) return a || b ? { ...(a || b) } : null;
    if (a.hide || b.hide) return { dx: 0, dy: 0, s: 1, hide: true };
    const e = u * u * (3 - 2 * u); const fs = faces(t); const ok = (st: St) => okEdges(it, rectsAt(it, t, st)) && clearFaces(rectsAt(it, t, st), fs, 0);
    const m: St = { dx: lerp(a.dx, b.dx, e), dy: lerp(a.dy, b.dy, e), s: lerp(a.s, b.s, e), hide: false };
    if (ok(m)) return m; if (ok(a)) return a; if (ok(b)) return b;
    const fsOnly = (st: St) => clearFaces(rectsAt(it, t, st), fs, 0); if (fsOnly(m)) return m; if (fsOnly(a)) return a; if (fsOnly(b)) return b;
    return { dx: 0, dy: 0, s: 1, hide: true };
  };
}

export function createOverlays(beats: Beat[], warn: (s: string) => void, faces: (t: number) => number[][] = () => [], screenOf: (k: string, t: number) => number[] | null = () => null, dur = 120) {
  const collages = beats.filter((b) => b.type === 'collage').map((b) => buildCollage(b)); beats = beats.filter((b) => b.type !== 'collage');   // cutaways sit outside the layout / face-avoidance (they cover everything)
  const items = beats.map((b) => build(b)); layout(items, warn, faces);
  const resolve = planDynamic(items, faces, screenOf, dur);
  const tl = gsap.timeline({ paused: true });
  for (const it of items) {
    const T = it.b.type;
    const inT = it.b.t, outT = it.b.until;
    if (T === 'stamp') { tl.set(it.wrap, { opacity: 0 }, 0); tl.set(it.wrap, { opacity: 1 }, inT); }
    else tl.fromTo(it.wrap, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power1.out' }, inT);
    if (outT < 1e8) tl.to(it.wrap, { opacity: 0, duration: 0.4 }, outT);
  }
  return { items, update(t: number) {
    tl.time(t); for (const c of collages) c.update(t);
    for (const it of items as any[]) {
      const live = t >= it.t0 - 0.05 && t <= it.t1 + 0.45; const st: St | null = live && it.tl ? resolve(it, t) : null;
      if (st && st.hide) { it.wrap.style.visibility = 'hidden'; it.update(t); continue; }
      it.wrap.style.visibility = '';
      if (it.wrapPos) {
        let px = it.X + (it.dx || 0), py = it.Y + (it.dy || 0);
        if (it.b.follow && it.b.on) { const p = screenOf(it.b.on, t); if (p) { px = p[0] + (it.b.ox ?? 0); py = p[1] + (it.b.oy ?? -26); } }
        if (st) { if (it.b.follow && it.b.on) { px += st.dx; py += st.dy; } else { px = it.X + it.sdx + st.dx; py = it.Y + it.sdy + st.dy; } }
        it.dx = px - it.X; it.dy = py - it.Y;
        it.wrap.setAttribute('transform', `translate(${f(px)} ${f(py)})` + (st && st.s !== 1 ? ` scale(${f(st.s)})` : ''));
      } else if (st && it.tl) it.wrap.setAttribute('transform', `translate(${f(it.X + st.dx)} ${f(it.Y + st.dy)}) scale(${f(st.s)}) translate(${f(-it.X)} ${f(-it.Y)})`);
      it.update(t);
    }
  } };
}
