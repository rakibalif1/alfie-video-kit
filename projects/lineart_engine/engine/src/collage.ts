// collage.ts: the "collage" beat = a FULL-FRAME paper cutaway (crumpled paper ground, photo stickers with a scissor-cut white edge,
// ransom-letter word, flat paper shape, pencil grid, newspaper scrap, doodles) that slams in (scale 1.15 -> 1 in 0.18 s) and slides away.
// Also exports the torn-edge / halftone helpers the 'photo' beat uses for style:"collage". Everything is a pure function of t.
import { el, f, clamp, lerp, easeOut, backOut, seeded, W, H } from './core';
import { defs, uiCollage } from './stage';

const INK = '#151311';
const PAL = { red: '#C8302B', blue: '#2343A8', yellow: '#E9B43A', cream: '#F3EEE4', ink: INK, green: '#3a8f5c', pink: '#e98fa0' };
const TILE_COL = [['#F3EEE4', INK], ['#C8302B', '#F3EEE4'], ['#2343A8', '#F3EEE4'], ['#E9B43A', INK], ['#151311', '#F3EEE4'], ['#D9D5CE', INK], ['#F3EEE4', '#C8302B'], ['#e98fa0', INK]];
const TILE_FONT = ['"Liberation Serif","DejaVu Serif",Georgia,serif', '"Liberation Sans","DejaVu Sans",Arial,sans-serif', '"Liberation Mono","DejaVu Sans Mono","Courier New",monospace', '"DejaVu Serif",Georgia,serif', 'Kalam,"Comic Sans MS",cursive'];
const prog = (t: number, t0: number, d: number) => clamp((t - t0) / d, 0, 1);
let cid = 0; let shared = false;

/** ragged outline around a w x h rectangle centred on 0,0: a vertex every ~step px, each pushed out/in by up to amp (scissor cut: big step; torn: small step) */
export function tornPath(w: number, h: number, seed: number, amp = 3, step = 30): string {
  const R = seeded(seed), pts: number[][] = [], per = [[-w / 2, -h / 2, w / 2, -h / 2], [w / 2, -h / 2, w / 2, h / 2], [w / 2, h / 2, -w / 2, h / 2], [-w / 2, h / 2, -w / 2, -h / 2]];
  per.forEach(([x0, y0, x1, y1], si) => { const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(len / step)); const nx = si === 0 ? [0, -1] : si === 1 ? [1, 0] : si === 2 ? [0, 1] : [-1, 0]; for (let i = 0; i < n; i++) { const u = i / n + R(-0.15, 0.15) / n * (i ? 1 : 0), k = R(-amp, amp); pts.push([lerp(x0, x1, u) + nx[0] * k, lerp(y0, y1, u) + nx[1] * k]); } });
  return 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
}

function shareDefs() {
  if (shared) return; shared = true;
  const mk = (tag: string, a: any, p: any = defs) => el(tag, a, p);
  // crumpled paper light/shade + fine grain
  const cr = mk('filter', { id: 'cg-crumple', x: 0, y: 0, width: W, height: H, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
  mk('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.006 0.009', numOctaves: 4, seed: 9, result: 'n' }, cr);
  const dl = mk('feDiffuseLighting', { in: 'n', surfaceScale: 7, diffuseConstant: 1.05, 'lighting-color': '#fff', result: 'l' }, cr); mk('feDistantLight', { azimuth: 235, elevation: 46 }, dl);
  mk('feColorMatrix', { in: 'l', type: 'matrix', values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.5 0 0 0 1.25' }, cr);
  const gr = mk('filter', { id: 'cg-grain', x: 0, y: 0, width: W, height: H, filterUnits: 'userSpaceOnUse' });
  mk('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.85, numOctaves: 2, seed: 4 }, gr); mk('feColorMatrix', { values: '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.38 0' }, gr);
  // drop shadow for stickers
  const sh = mk('filter', { id: 'cg-shadow', x: '-20%', y: '-20%', width: '140%', height: '140%' }); mk('feDropShadow', { dx: 3, dy: 5, stdDeviation: 4, 'flood-color': '#000', 'flood-opacity': 0.38 }, sh);
  // halftone: gray + dot field, then threshold -> ink dots on transparent
  const gy = mk('filter', { id: 'cg-gray', 'color-interpolation-filters': 'sRGB' }); mk('feColorMatrix', { type: 'saturate', values: 0 }, gy);
  const ct = mk('feComponentTransfer', {}, gy); mk('feFuncR', { type: 'linear', slope: 1.3, intercept: -0.02 }, ct); mk('feFuncG', { type: 'linear', slope: 1.3, intercept: -0.02 }, ct); mk('feFuncB', { type: 'linear', slope: 1.3, intercept: -0.02 }, ct);
  const th = mk('filter', { id: 'cg-thr', 'color-interpolation-filters': 'sRGB' }); const t2 = mk('feComponentTransfer', {}, th);
  for (const c of ['feFuncR', 'feFuncG', 'feFuncB']) mk(c, { type: 'linear', slope: 14, intercept: -13.6 }, t2);
  mk('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.08  0 0 0 0 0.07  0 0 0 0 0.07  -1 0 0 0 1' }, th);
  const rg = mk('radialGradient', { id: 'cg-dotg', cx: 0.5, cy: 0.5, r: 0.7071 }); mk('stop', { offset: 0, 'stop-color': '#000' }, rg); mk('stop', { offset: 1, 'stop-color': '#fff' }, rg);
  const pt = mk('pattern', { id: 'cg-dots', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }); mk('rect', { width: 6, height: 6, fill: 'url(#cg-dotg)' }, pt);
  const sg = mk('linearGradient', { id: 'cg-edge', x1: 0, x2: 1, y1: 0, y2: 0 }); mk('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0 }, sg); mk('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': 0.4 }, sg);
}
export const collageDefs = shareDefs;

/** photo drawn as a halftone / duotone print (centred, w x h); returns the group */
export function toneImage(p: any, href: string, w: number, h: number, tone: string, tint: string, clip?: string) {
  shareDefs();
  const g = el('g', clip ? { 'clip-path': `url(#${clip})` } : {}, p);
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, fill: tint }, g);
  if (tone === 'halftone') {
    const hg = el('g', { filter: 'url(#cg-thr)' }, g);
    const im = el('image', { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid slice', filter: 'url(#cg-gray)' }, hg); im.setAttribute('href', href);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, fill: 'url(#cg-dots)', style: 'mix-blend-mode:plus-lighter' }, hg);
  } else { const im = el('image', { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid slice', filter: tone === 'duotone' ? 'url(#cg-gray)' : '' }, g); im.setAttribute('href', href); if (tone === 'duotone') { im.style.mixBlendMode = 'multiply'; } }
  return g;
}

const doodle = (p: any, kind: string, x: number, y: number, s: number, col: string, rot: number) => {
  const g = el('g', { transform: `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})`, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  const d: Record<string, string> = {
    spark: 'M0 -22 L5 -6 L22 0 L5 6 L0 22 L-5 6 L-22 0 L-5 -6Z', star: 'M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 10 L-14 19 L-9 3 L-22 -7 L-6 -7Z',
    arrow: 'M-24 8 Q-4 -22 22 -6 M10 -18 L23 -5 L8 4', spiral: 'M0 0 Q6 -2 6 4 Q4 12 -6 10 Q-16 6 -12 -6 Q-4 -20 12 -14 Q26 -6 22 10', loop: 'M-26 6 Q-14 -18 0 -4 Q14 14 24 -8 M-8 -10 Q4 -22 10 -8',
    cross: 'M-14 -14 L14 14 M14 -14 L-14 14', under: 'M-26 4 Q-12 -4 0 4 T26 4 M-22 12 Q-8 6 4 12 T26 10', circle: 'M-20 0 Q-22 -22 4 -22 Q26 -18 22 4 Q18 24 -6 22 Q-26 18 -22 -6',
  };
  el('path', { d: d[kind] || d.spark }, g); return g;
};

export interface CollageItem { b: any; update: (t: number) => void; t0: number; t1: number; wrap: any }

export function buildCollage(b: any): CollageItem {
  shareDefs(); const id = ++cid, seed = Math.round(b.t * 100) + 31 * id, R = seeded(seed);
  const wrap = el('g', { opacity: 0 }, uiCollage); const root = el('g', {}, wrap);
  const dir = b.out === 'left' ? -1 : 1, base = b.paper || '#e9e4d8';
  // ---- ground: ragged-edged paper (white fibre rim), crumple shading, grain
  const gw = W + 40, gh = H + 40; const edge = tornPath(gw, gh, seed + 3, 5, 14), gp = tornPath(gw - 8, gh - 8, seed + 5, 3, 16);
  const ground = el('g', { transform: `translate(${W / 2} ${H / 2})` }, root);
  el('path', { d: edge, fill: '#fbfaf5' }, ground); el('path', { d: gp, fill: base }, ground);
  const tex = el('g', { 'clip-path': `url(#cgc${id})` }, root); el('clipPath', { id: 'cgc' + id }, defs).appendChild(el('path', { d: gp, transform: `translate(${W / 2} ${H / 2})` }));
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000', filter: 'url(#cg-crumple)', opacity: 0.5 }, tex); el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000', filter: 'url(#cg-grain)', opacity: 0.35 }, tex);
  const parts: Array<{ g: any; t: number; kind: string; rot: number }> = [];
  const add = (kind: string, t: number, rot = 0) => { const g = el('g', {}, root); parts.push({ g, t, kind, rot }); return g; };
  // ---- items (photos) first so the hero position is known
  const its: any[] = (b.items || []).map((it: any, i: number) => ({ ...it }));
  const dflt = [[480, 235, 400], [190, 190, 230], [775, 200, 230], [210, 365, 200], [760, 370, 210]];
  its.forEach((it, i) => { const d = dflt[i % dflt.length]; it.x = it.x ?? d[0]; it.y = it.y ?? d[1]; it.w = it.w ?? d[2]; it.rot = it.rot ?? (R(-7, 7)); it.t = it.t ?? b.t + 0.05 + i * 0.16; });
  const hero = its[0] || { x: 480, y: 235, w: 300 };
  // ---- flat paper shape behind the hero
  if (b.shape && b.shape !== 'none') {
    const g = add('shape', b.t + 0.04, 0); const col = b.shapeColor || PAL.red, r = b.shapeR ?? Math.max(120, hero.w * 0.55);
    if (b.shape === 'half') el('path', { d: `M${f(hero.x - r)} ${f(hero.y + r * 0.55)} A${r} ${r} 0 0 1 ${f(hero.x + r)} ${f(hero.y + r * 0.55)}Z`, fill: col }, g);
    else el('circle', { cx: hero.x + 24, cy: hero.y + 14, r, fill: col }, g);
  }
  // ---- pencil grid + newspaper scrap
  if (b.doodles || b.grid) {
    const g = add('grid', b.t + 0.05, 0); const gx = 520, gy = 40, gw2 = 400, gh2 = 300, st = 36; let d = '';
    for (let x = 0; x <= gw2; x += st) d += `M${gx + x + R(-0.8, 0.8)} ${gy}V${gy + gh2}`; for (let y = 0; y <= gh2; y += st) d += `M${gx} ${gy + y + R(-0.8, 0.8)}H${gx + gw2}`;
    el('path', { d, stroke: '#3b3b3b', 'stroke-width': 0.9, opacity: 0.32, fill: 'none', transform: `rotate(-3 ${gx} ${gy})` }, g);
  }
  if (b.doodles || b.news) {
    const g = add('news', b.t + 0.08, 0), nx = 80, ny = 330, nw = 210, nh = 120; const ng = el('g', { transform: `translate(${nx} ${ny}) rotate(-5)` }, g);
    el('path', { d: tornPath(nw, nh, seed + 12, 3.5, 9), fill: '#e2dccb', transform: `translate(${nw / 2} ${nh / 2})`, filter: 'url(#cg-shadow)' }, ng);
    const h = el('text', { x: 14, y: 30, 'font-size': 24, 'font-family': TILE_FONT[0], 'font-weight': 900, fill: INK }, ng); h.textContent = b.news || 'EXTRA! EXTRA!';
    for (let i = 0; i < 6; i++) el('rect', { x: 14, y: 44 + i * 11.5, width: (i % 3 === 2 ? 110 : 180) - R(0, 20), height: 4.5, fill: '#444', opacity: 0.55 }, ng);
  }
  // ---- stickers
  const itG: any[] = [];
  its.forEach((it, i) => {
    const g = add('sticker', it.t, it.rot), asp = (it.ih || 3) / (it.iw || 4), maxH = it.maxH ?? 340, w = Math.min(it.w, maxH / asp), h = w * asp, pad = 9, k = `${id}_${i}`;
    const inner = el('g', { filter: 'url(#cg-shadow)' }, g);
    el('path', { d: tornPath(w + pad * 2, h + pad * 2, seed + 40 + i, 3.5, 44), fill: '#fff' }, inner);
    el('clipPath', { id: 'cgi' + k }, defs).appendChild(el('path', { d: tornPath(w, h, seed + 60 + i, 1.5, 70) }));
    const href = it.img || `img/${it.src}.jpg`; const tone = it.tone || b.tone || '';
    if (tone) toneImage(inner, href, w, h, tone, it.tint || PAL.cream, 'cgi' + k);
    else { const im = el('image', { x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#cgi${k})` }, inner); im.setAttribute('href', href); }
    itG.push({ g, x: it.x, y: it.y, rot: it.rot });
  });
  // ---- ransom word
  const word: string = (b.word || '').toString(); const tiles: any[] = []; const wt = b.wordAt ?? b.t + 0.7;
  if (word) {
    const size = b.wordSize ?? 74, adv = size * 0.82, wc = 0.5; const letters = word.split(''); const total = letters.length * adv; const x0 = (b.wordX ?? 480) - total / 2 + adv / 2, y0 = b.wordY ?? 372;
    letters.forEach((ch, i) => {
      if (ch === ' ') return; const [bg, fg] = TILE_COL[Math.floor(R(0, TILE_COL.length))], fnt = TILE_FONT[Math.floor(R(0, TILE_FONT.length))]; const rot = R(-9, 9), tw_ = adv * R(0.92, 1.08), th = size * R(1.0, 1.18);
      const g = add('tile', wt + i * 0.09, rot); const ii = el('g', { filter: 'url(#cg-shadow)' }, g);
      el('path', { d: tornPath(tw_, th, seed + 100 + i, 2.2, 16), fill: bg }, ii);
      const tx = el('text', { x: 0, y: size * 0.34, 'text-anchor': 'middle', 'font-size': size * (bg === '#151311' ? 0.86 : 0.9), 'font-family': fnt, 'font-weight': 900, fill: fg }, ii); tx.textContent = ch;
      tiles.push({ g, x: x0 + i * adv + R(-3, 3), y: y0 + R(-7, 7), rot, t: wt + i * 0.09 });
    });
  }
  // ---- doodles + credit
  const dds: any[] = [];
  if (b.doodles) {
    const spots: Array<[string, number, number, number, string]> = [['spark', 880, 410, 1.4, PAL.red], ['loop', 70, 80, 1.2, INK], ['star', 905, 70, 1.1, PAL.blue], ['arrow', 330, 480, 1.3, INK], ['under', 640, 485, 1.3, PAL.red], ['circle', 120, 215, 1.3, INK]];
    spots.forEach(([k, x, y, s, c], i) => { const g = add('doodle', b.t + 0.3 + i * 0.12, 0); doodle(g, k, x, y, s, c, R(-20, 20)); dds.push(g); });
  }
  if (b.credit) { const g = add('credit', b.t + 0.3, 0); const tx = el('text', { x: 14, y: 16, 'font-size': 9.5, 'font-family': TILE_FONT[1], fill: '#555', opacity: 0.9 }, g); tx.textContent = `Photos: ${b.credit}`; }

  const cx = W / 2, cy = H / 2, tIn = b.t, tOut = b.until - 0.34;
  const update = (t: number) => {
    const live = t >= tIn - 0.01 && t <= b.until + 0.02; wrap.setAttribute('opacity', live ? '1' : '0'); wrap.style.visibility = live ? '' : 'hidden'; if (!live) return;
    const u = prog(t, tIn, 0.18), s = lerp(1.15, 1, easeOut(u)), v = prog(t, tOut, 0.34), ox = dir * (W + 70) * v * v * (3 - 2 * v) * 1.0, rr = dir * v * 4;
    root.setAttribute('transform', `translate(${f(cx + ox)} ${f(cy + (1 - easeOut(u)) * 5)}) rotate(${f(rr)}) scale(${f(s)}) translate(${-cx} ${-cy})`);
    for (const p of parts) {
      const a = prog(t, p.t, p.kind === 'tile' ? 0.14 : p.kind === 'shape' ? 0.25 : 0.22), vis = a > 0;
      p.g.setAttribute('opacity', vis ? '1' : '0'); if (!vis) continue;
      if (p.kind === 'sticker') { const it = itG.find((q) => q.g === p.g)!; const e = backOut(a, 2.0); p.g.setAttribute('transform', `translate(${f(it.x)} ${f(it.y)}) rotate(${f(it.rot + (1 - e) * 12)}) scale(${f(0.55 + 0.45 * e)})`); }
      else if (p.kind === 'tile') { const it = tiles.find((q) => q.g === p.g)!; const e = easeOut(a); p.g.setAttribute('transform', `translate(${f(it.x)} ${f(it.y - (1 - e) * 46)}) rotate(${f(it.rot + (1 - e) * 14)}) scale(${f(1 + 0.55 * (1 - e))})`); }
      else if (p.kind === 'shape') { p.g.setAttribute('transform', `translate(${f(cx)} ${f(cy)}) scale(${f(0.3 + 0.7 * backOut(a, 1.4))}) translate(${-cx} ${-cy})`); }
      else if (p.kind === 'doodle') { p.g.setAttribute('opacity', f(a)); }
    }
  };
  return { b, update, t0: b.t, t1: b.until, wrap };
}
