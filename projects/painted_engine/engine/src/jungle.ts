// jungle.ts (painted_engine): "jungle_garden" = a hidden clearing on Morotai: layered painted foliage, pepper plants on stakes, banana trees, taro, a palm-leaf hut,
// a rifle leaning on a tree with a lizard on the barrel, filtered light shafts, a plane's contrail. All fills are fill-only gouache shapes (no ink outline) except
// thin dark-green vein strokes, so the page-level watercolour filters (stage.ts pBG / pFG) give them wet edges and granulation.
import { el, f, setD, seeded, W, H, smooth, lerp, clamp } from './core';
import { L, defs } from './stage';
import type { Prop } from './props';

const blobD = (cx: number, cy: number, rx: number, ry: number, R: any, n = 12, j = 0.16) => {
  const P = Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832, k = 1 + R(-j, j); return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
  let d = `M${f((P[0][0] + P[n - 1][0]) / 2)} ${f((P[0][1] + P[n - 1][1]) / 2)}`;
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; d += ` Q${f(a[0])} ${f(a[1])} ${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`; }
  return d + 'Z';
};
const fill = (g: any, d: string, col: string, op = 1) => el('path', { d, fill: col, opacity: op }, g);
const vein = (g: any, d: string, col = '#24402f', w = 0.7, op = 0.55) => el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, g);
/** a leaf: base at (x,y), pointing along angle a (rad), length len, half-width wd, droop bends the tip down */
const leafD = (x: number, y: number, a: number, len: number, wd: number, droop = 0.25) => {
  const c = Math.cos(a), s = Math.sin(a), tx = x + c * len, ty = y + s * len + len * droop * 0.6, mx = x + c * len * 0.5, my = y + s * len * 0.5 - len * droop * 0.12;
  const nx = -s * wd, ny = c * wd; return `M${f(x)} ${f(y)} Q${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)} Q${f(mx - nx * 0.8)} ${f(my - ny * 0.8 + wd * 0.5)} ${f(x)} ${f(y)}Z`;
};
/** painted foliage mass: base blob + layered leaf clusters in 4 tones, light from the top-left */
function mass(g: any, cx: number, cy: number, rx: number, ry: number, tones: string[], seed: number, n = 26) {
  const R = seeded(seed); fill(g, blobD(cx, cy, rx, ry, R, 14, 0.14), tones[0]);
  for (let i = 0; i < n; i++) {
    const a = R(0, 6.28), rr = Math.sqrt(R(0.05, 1)), x = cx + Math.cos(a) * rx * rr * 0.92, y = cy + Math.sin(a) * ry * rr * 0.9;
    const lit = clamp(0.5 - (x - cx) / rx * 0.35 - (y - cy) / ry * 0.45 + R(-0.25, 0.25), 0, 0.999), tone = tones[1 + Math.floor(lit * (tones.length - 1))];
    const ang = R(-1.2, 1.2) + (x > cx ? 0.3 : -0.3) + 1.57 * (R() < 0.3 ? 1 : 0);
    fill(g, leafD(x, y, ang, R(10, 26) * (rx / 80 + 0.5), R(3.5, 7.5)), tone, R(0.75, 0.95));
    if (R() < 0.35) vein(g, `M${f(x)} ${f(y)} l${f(Math.cos(ang) * 12)} ${f(Math.sin(ang) * 12)}`, '#1f3a2a', 0.6, 0.4);
  }
}

/** visible brushwork: long, low-opacity wet strokes over a region (colour-jittered), the single biggest cue of hand painting */
function strokes(g: any, x0: number, y0: number, x1: number, y1: number, tones: string[], n: number, seed: number, ang = 0.1, len = 90, wd = 22, op = 0.16) {
  const R = seeded(seed);
  for (let i = 0; i < n; i++) { const x = R(x0, x1), y = R(y0, y1), a = ang + R(-0.12, 0.12), l = len * R(0.5, 1.4), w = wd * R(0.45, 1.3), dx = Math.cos(a) * l, dy = Math.sin(a) * l;
    el('path', { d: `M${f(x)} ${f(y)} q${f(dx * 0.5 + R(-8, 8))} ${f(dy * 0.5 + R(-6, 6))} ${f(dx)} ${f(dy)}`, fill: 'none', stroke: tones[Math.floor(R(0, tones.length - 0.01))], 'stroke-width': f(w), 'stroke-linecap': 'round', opacity: f(op * R(0.6, 1.3)) }, g); }
}
const GREEN = ['#25613f', '#3a8048', '#5fa44c', '#8cc25a', '#c4de7c'];
const FAR = ['#4f9a92', '#66ae9c', '#84c0a6', '#a8d6b4'];

export function jungleGarden(finish: any, o: any) {
  const R = seeded(77), props: Prop[] = [];
  const BASE = 300;
  // ---- sky: soft wash from pale green-blue to warm cream, with a brighter patch where the light comes in
  { const gr = el('linearGradient', { id: 'skyJ', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#9fd2d8' }, gr); el('stop', { offset: 0.7, 'stop-color': '#fbeeb8' }, gr); el('stop', { offset: 1, 'stop-color': '#f7edc9' }, gr);
    el('rect', { x: -400, y: -300, width: W + 800, height: BASE + 340, fill: 'url(#skyJ)' }, L.sky);
    const wt = el('radialGradient', { id: 'skyW', cx: '50%', cy: '50%', r: '50%' }, defs); el('stop', { offset: 0, 'stop-color': '#fff7d0', 'stop-opacity': 0.9 }, wt); el('stop', { offset: 1, 'stop-color': '#fff7d0', 'stop-opacity': 0 }, wt); el('ellipse', { cx: 700, cy: 70, rx: 260, ry: 120, fill: 'url(#skyW)' }, L.sky);
    for (let i = 0; i < 5; i++) fill(L.sky, blobD(380 + i * 120, 40 + R(0, 90), 90 + R(0, 40), 14 + R(0, 8), R, 10, 0.2), '#ffffff', 0.35); }
  strokes(L.sky, -20, -10, W + 20, BASE, ['#ffffff', '#cfeae6', '#fff3c4', '#8fcfd6'], 46, 901, -0.08, 160, 26, 0.2);
  // contrail (screen of the sky only): a thin white line that grows while a tiny plane crawls along it
  const ct = el('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0.85 }, L.sky), ct2 = el('path', { fill: 'none', stroke: '#fffbe8', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.25 }, L.sky), pl = el('path', { d: 'M-3 0 L4 0 M0 -2.4 L0 2.4 M-2.4 1.5 L-3 3', stroke: '#5a5a66', 'stroke-width': 1.3, fill: 'none', 'stroke-linecap': 'round' }, L.sky);
  props.push({ draw(t) { const u = clamp(t / 22, 0, 1), x0 = 520, y0 = 112, x1 = 905, y1 = 42, x = lerp(x0, x1, u), y = lerp(y0, y1, u); setD(ct, `M${f(x0)} ${f(y0)} L${f(x)} ${f(y)}`); setD(ct2, `M${f(x0)} ${f(y0)} L${f(x)} ${f(y)}`); pl.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(-10)`); } });
  // ---- far jungle bands (blue-green, hazy)
  const bg = L.bg;
  for (const [y, tones, n, rr, s] of [[250, FAR, 15, 62, 5], [272, [FAR[1], FAR[2], '#5aa38a', '#9bcfae'], 13, 54, 8]] as any) {
    const gB = el('g', {}, bg); for (let i = 0; i < n; i++) mass(gB, -40 + i * (W + 80) / (n - 1) + R(-20, 20), y + R(-24, 14), rr + R(0, 36), rr * 0.8 + R(0, 18), tones, s * 31 + i, 8);
  }
  strokes(bg, -20, 200, W + 20, 300, ['#3f8a88', '#79bfae', '#a8dcc0', '#2f7a74'], 50, 903, -0.05, 120, 22, 0.22);
  // distant tall palms / trees leaning out of the haze
  for (const [x, h] of [[300, 150], [610, 170], [860, 140]] as any) { vein(bg, `M${x} ${BASE - 20} q4 ${-h * 0.5} -3 ${-h}`, '#5f7a68', 4, 0.5); for (let k = 0; k < 6; k++) fill(bg, leafD(x - 3, BASE - 20 - h, -1.57 + (k - 2.5) * 0.55, 46, 6, 0.55), '#7aa58b', 0.7); }
  // haze between far and near
  { const hz = el('linearGradient', { id: 'hazeJ', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#dfeed6', 'stop-opacity': 0 }, hz); el('stop', { offset: 1, 'stop-color': '#dfeed6', 'stop-opacity': 0.28 }, hz); el('rect', { x: -400, y: 170, width: W + 800, height: 150, fill: 'url(#hazeJ)' }, bg); }
  // dark canopy framing the top: left mass and right mass, a gap in the middle for the sky
  const can = el('g', {}, bg);
  for (const [x, y, rx, ry, s] of [[40, -10, 190, 110, 1], [230, -30, 150, 90, 2], [-60, 90, 130, 120, 3], [935, 0, 150, 120, 4], [800, -40, 160, 90, 5], [1010, 120, 110, 110, 6]] as any) mass(can, x, y, rx, ry, GREEN, 200 + s, 30);
  // ---- ground: earth, grass patches, dappled light
  const gr = L.ground;
  { const g1 = el('linearGradient', { id: 'gndJ', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#6f9a52' }, g1); el('stop', { offset: 0.35, 'stop-color': '#8aa557' }, g1); el('stop', { offset: 1, 'stop-color': '#9c8454' }, g1);
    el('rect', { x: -400, y: BASE, width: W + 800, height: H + 400, fill: 'url(#gndJ)' }, gr); }
  strokes(gr, -20, BASE + 4, W + 20, H, ['#4f8a3f', '#9cc15c', '#c9d77a', '#6f9a4a', '#b09a5c'], 110, 902, 0.05, 110, 20, 0.2);
  fill(gr, `M120 ${H + 20} Q330 440 470 400 Q620 365 840 345 L900 352 Q640 400 600 ${H + 20}Z`, '#b09a62', 0.65);   // trodden earth path
  for (let i = 0; i < 70; i++) { const x = R(-20, W + 20), y = R(BASE + 6, H), s = 5 + (y - BASE) * 0.05; fill(gr, blobD(x, y, s * R(1.6, 3.4), s * R(0.4, 0.9), R, 7, 0.2), R() < 0.55 ? '#5f8f45' : '#a8bd6a', 0.55); }
  for (let i = 0; i < 26; i++) { const x = R(40, W - 40), y = R(BASE + 40, H - 30); fill(gr, blobD(x, y, R(18, 50), R(5, 12), R, 8, 0.2), '#fff3b0', 0.22); }       // dapples of sun
  for (let i = 0; i < 90; i++) { const x = R(-10, W + 10), y = R(BASE + 8, H), s = 2.4 + (y - BASE) * 0.02; vein(gr, `M${f(x)} ${f(y)} l${f(-s * 0.6)} ${f(-s * 2.2)} M${f(x)} ${f(y)} l${f(s * 0.3)} ${f(-s * 2.6)} M${f(x)} ${f(y)} l${f(s)} ${f(-s * 2)}`, '#3f6a34', 0.8, 0.6); }
  // ---- mid layer
  const mid = L.mid;
  // banana trees (behind the hut, right) with a hanging bunch
  const bananaTree = (g: any, x: number, base: number, h: number, seed: number, bunch: boolean) => {
    const Rb = seeded(seed), ge = el('g', {}, g); vein(ge, `M${x} ${base} q3 ${-h * 0.5} ${-2} ${-h}`, '#7a6a44', 9, 1); vein(ge, `M${x - 3} ${base} q3 ${-h * 0.5} -2 ${-h}`, '#a49a68', 3, 0.6);
    const lv: any[] = []; for (let k = 0; k < 7; k++) { const a = -1.57 + (k - 3) * 0.62 + Rb(-0.1, 0.1), len = 70 + Rb(0, 25); const p = fill(ge, leafD(x - 2, base - h, a, len, 17 + Rb(0, 5), 0.5), k % 2 ? '#5b9a46' : '#6fae52', 0.95); vein(ge, `M${x - 2} ${base - h} q${f(Math.cos(a) * len * 0.5)} ${f(Math.sin(a) * len * 0.5 - 6)} ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len + len * 0.3)}`, '#2f5d33', 1, 0.6); lv.push(p); }
    if (bunch) { const bg2 = el('g', {}, ge); vein(bg2, `M${x - 2} ${base - h + 6} q14 14 12 38`, '#6a5a38', 3, 1); for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - (r > 2 ? 1 : 0); c++) fill(bg2, `M${f(x + 6 + c * 4.5 - r)} ${f(base - h + 30 + r * 5)} q5 -3 10 3 q-5 4 -10 -3Z`, r % 2 ? '#c2c24a' : '#9fc04a', 1); fill(bg2, blobD(x + 14, base - h + 52, 6, 5, Rb, 6, 0.1), '#7a3f5a', 0.95); }
    return ge;
  };
  bananaTree(mid, 905, BASE + 40, 175, 31, true); bananaTree(mid, 70, BASE + 55, 150, 32, false); bananaTree(mid, 590, BASE + 26, 120, 33, false);
  // the palm-leaf hut (right)
  { const hg = el('g', {}, mid), x0 = 690, x1 = 890, yb = BASE + 62, pk = [790, 198];
    fill(hg, `M${x0 + 6} ${yb} L${x1 - 6} ${yb} L${x1 - 14} ${yb - 52} L${x0 + 14} ${yb - 52}Z`, '#8a6c46');
    fill(hg, `M${x0 + 58} ${yb} L${x0 + 108} ${yb} L${x0 + 104} ${yb - 46} L${x0 + 62} ${yb - 46}Z`, '#2b2a24', 0.9);
    for (const px of [x0 + 12, x1 - 16, x0 + 118]) vein(hg, `M${px} ${yb + 2} L${px} ${yb - 58}`, '#4d3a26', 4, 0.95);
    fill(hg, `M${x0 - 16} ${yb - 40} L${pk[0]} ${pk[1]} L${x1 + 16} ${yb - 40} L${x1 + 2} ${yb - 28} Q${pk[0]} ${yb - 50} ${x0 + 2} ${yb - 28}Z`, '#c8a45a');
    fill(hg, `M${pk[0]} ${pk[1]} L${x1 + 16} ${yb - 40} L${x1 + 2} ${yb - 28} Q${pk[0] + 20} ${yb - 52} ${pk[0]} ${pk[1] + 40}Z`, '#9c7a3e', 0.55);   // shaded right slope
    strokes(hg, x0, pk[1] + 20, x1, yb - 36, ['#e9c878', '#a8803a', '#d8b05a'], 30, 904, 1.2, 50, 9, 0.28);
    for (let i = 0; i < 46; i++) { const u = R(0, 1), side = R() < 0.5 ? -1 : 1, xs = pk[0] + side * u * (x1 - x0) / 2 * 1.05, ys = pk[1] + u * (yb - 40 - pk[1]); vein(hg, `M${f(xs)} ${f(ys)} l${f(side * 3)} ${f(16 + R(0, 10))}`, i % 3 ? '#8a6a30' : '#e6cc86', 1.3, 0.75); }
    for (let i = 0; i < 12; i++) { const xs = x0 + 6 + i * 17; vein(hg, `M${xs} ${yb - 36} l${R(-2, 2)} 14`, '#7a5a2a', 2.4, 0.7); } }
  // pepper plants: stakes with heart-shaped leaves and small red peppers (rows in the garden)
  const pepper = (g: any, x: number, y: number, h: number, seed: number) => {
    const Rp = seeded(seed), pg = el('g', {}, g); vein(pg, `M${x} ${y} L${x + Rp(-2, 2)} ${y - h}`, '#6a5434', 2.6, 1);
    for (let i = 0; i < 11; i++) { const yy = y - 6 - i * (h - 14) / 11, side = i % 2 ? 1 : -1, xx = x + side * Rp(2, 5); fill(pg, `M${f(xx)} ${f(yy)} q${side * 8} -7 ${side * 13} ${f(Rp(-1, 4))} q${-side * 6} 7 ${-side * 13} ${f(-Rp(-1, 3))}Z`, i % 3 ? '#3f8040' : '#5aa046', 0.97); }
    for (let i = 0; i < 4; i++) { const yy = y - 12 - Rp(0, h - 30); fill(pg, blobD(x + Rp(-7, 7), yy, 2.2, 3.2, Rp, 6, 0.1), Rp() < 0.55 ? '#c8372d' : '#7cae3f', 1); }
    return pg;
  };
  for (const [x, y, h, s] of [[130, 392, 98, 1], [196, 402, 104, 2], [262, 400, 100, 3], [600, 386, 94, 4], [664, 394, 100, 5], [724, 402, 96, 6], [790, 400, 94, 7], [356, 428, 112, 8]] as any) pepper(mid, x, y, h, 300 + s);
  // the plant he is tying (right in front of his hands, so the tie gesture reads)
  pepper(mid, 468, 458, 128, 399);
  // taro leaves (big heart shapes on long stalks, left foreground)
  for (const [x, y, s] of [[40, 470, 1.15], [110, 492, 1.3], [820, 500, 1.2], [900, 470, 1], [650, 505, 0.9]] as any) { const tg = el('g', {}, mid); vein(tg, `M${x} ${y} q${-8 * s} ${-40 * s} ${-2 * s} ${-70 * s}`, '#4a7a3a', 3, 0.9); const tx = x - 2 * s, ty = y - 70 * s; fill(tg, `M${f(tx)} ${f(ty)} q${-36 * s} ${-26 * s} ${-44 * s} ${12 * s} q${14 * s} ${40 * s} ${44 * s} ${44 * s} q${34 * s} ${-6 * s} ${44 * s} ${-44 * s} q${-8 * s} ${-38 * s} ${-44 * s} ${-12 * s}Z`, '#4d9a58'); fill(tg, `M${f(tx)} ${f(ty)} q${-30 * s} ${-18 * s} ${-38 * s} ${8 * s} q${12 * s} ${30 * s} ${36 * s} ${32 * s}Z`, '#79bd6a', 0.7); vein(tg, `M${f(tx)} ${f(ty)} l${f(2 * s)} ${f(44 * s)} M${f(tx)} ${f(ty + 10 * s)} l${f(-22 * s)} ${f(16 * s)} M${f(tx)} ${f(ty + 10 * s)} l${f(22 * s)} ${f(16 * s)}`, '#2d5a35', 1, 0.6); }
  // the tree with the rifle
  const rg = el('g', {}, mid), tx = 232;
  fill(rg, `M${tx - 22} ${BASE + 112} Q${tx - 16} 230 ${tx - 12} -40 L${tx + 16} -40 Q${tx + 14} 230 ${tx + 26} ${BASE + 112}Z`, '#7a6244'); fill(rg, `M${tx + 4} ${BASE + 112} Q${tx + 4} 230 ${tx + 6} -40 L${tx + 16} -40 Q${tx + 14} 230 ${tx + 26} ${BASE + 112}Z`, '#4d3c2a', 0.55);
  for (let i = 0; i < 40; i++) { const yy = R(-30, BASE + 100); vein(rg, `M${tx - 12 + R(0, 26)} ${f(yy)} q${R(-3, 3)} ${f(R(8, 22))} ${R(-2, 3)} ${f(R(16, 34))}`, '#3a2d20', 1.1, 0.5); }
  const rifle = el('g', { transform: `translate(${tx - 30} ${BASE + 108}) rotate(-5)` }, rg);
  fill(rifle, 'M-3 0 L3.5 0 L3 -62 Q2 -76 0 -78 Q-1 -76 -2 -62Z', '#8a5a34'); fill(rifle, 'M-1.4 -60 L1.8 -60 L1.4 -160 L-0.8 -160Z', '#3a3d44'); vein(rifle, 'M0.6 -60 L0.4 -160', '#c9ced6', 0.7, 0.8); fill(rifle, 'M-2 -52 L3 -52 L3 -40 L-2 -40Z', '#2f3138'); vein(rifle, 'M-1 -78 L-1 -2', '#c28a58', 0.8, 0.7);
  // the lizard sits still on the barrel and only breathes
  const liz = el('g', { transform: `translate(${tx - 31} ${BASE + 108 - 118}) rotate(-5)` }, rg);
  fill(liz, 'M-9 0 Q-5 -4 3 -3 Q8 -4 10 -1 Q8 2 3 2 Q-4 3 -9 0Z', '#6a9a3e'); fill(liz, 'M-9 0 Q-18 3 -22 -2 Q-16 2 -9 -1Z', '#5a8a35'); fill(liz, blobD(9.5, -1, 3.2, 2.5, R, 6, 0.1), '#7cb04a'); el('circle', { cx: 10.5, cy: -2, r: 0.7, fill: '#1c1c1c' }, liz); vein(liz, 'M-3 2 l-2 3 M2 2 l1 3 M-4 -3 l-2 -3 M3 -3 l2 -3', '#4a7a2e', 1, 0.9);
  props.push({ draw(t) { liz.children[0].setAttribute('transform', `scale(1 ${f(1 + Math.sin(t * 2.1) * 0.05)})`); } });
  // ---- swaying: the banana leaves and the big foreground leaves (slow, wind-light)
  // ---- foreground framing leaves (unfiltered layer gets its own filter) and light shafts
  const fgL = el('g', { filter: 'url(#pBG)' }, L.air);
  for (const [x, y, a, len, wd, c] of [[-10, 520, -0.5, 190, 40, '#245236'], [30, 560, -0.9, 170, 34, '#2c6340'], [980, 560, 3.6, 200, 42, '#245236'], [950, 40, 2.3, 170, 36, '#2c6340'], [10, -10, 0.9, 190, 36, '#245236'], [740, -20, 1.9, 150, 30, '#2c6340']] as any) { fill(fgL, leafD(x, y, a, len, wd, 0.2), c, 0.96); vein(fgL, `M${x} ${y} l${f(Math.cos(a) * len)} ${f(Math.sin(a) * len + len * 0.12)}`, '#14301f', 1.4, 0.6); }
  { const sg = el('g', { opacity: 1 }, L.air); const gl = el('linearGradient', { id: 'shaftJ', x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': '#fff6c0', 'stop-opacity': 0.5 }, gl); el('stop', { offset: 1, 'stop-color': '#fff6c0', 'stop-opacity': 0 }, gl);
    const sh = [[260, 70, 340, 600], [420, 70, 470, 560], [640, 60, 540, 560]] as any; sh.forEach(([x, w, x2, yb]: number[], i: number) => el('path', { d: `M${x} -20 L${x + w} -20 L${x2 + w * 1.6} ${yb} L${x2 - 40} ${yb}Z`, fill: 'url(#shaftJ)', opacity: 0.55, 'data-i': i }, sg)); props.push({ draw(t) { sg.setAttribute('opacity', f(0.85 + Math.sin(t * 0.5) * 0.12)); } }); }
  // drifting motes and two small birds
  const motes = Array.from({ length: 16 }, () => ({ x: R(0, W), y: R(40, 420), v: R(2, 6), ph: R(0, 6) })), mg = el('g', {}, L.air), mEl = motes.map(() => el('circle', { r: 1.5, fill: '#fff8c8', opacity: 0.7 }, mg));
  props.push({ draw(t) { motes.forEach((m, i) => { mEl[i].setAttribute('cx', f(((m.x + t * m.v) % (W + 40)) - 20)); mEl[i].setAttribute('cy', f(m.y + Math.sin(t * 0.7 + m.ph) * 14)); mEl[i].setAttribute('opacity', f(0.35 + 0.35 * Math.sin(t * 1.3 + m.ph))); }); } });
  const bd = [0, 1].map((i) => el('path', { fill: 'none', stroke: '#2a3a4a', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, L.sky));
  props.push({ draw(t) { bd.forEach((b, i) => { const x = (150 + i * 90 + t * (22 + i * 5)) % (W + 80) - 40, y = 60 + i * 26 + Math.sin(t * 1.3 + i) * 6, w = Math.sin(t * 9 + i * 2) * 4; setD(b, `M${f(x - 9)} ${f(y + w)} Q${f(x - 4)} ${f(y - 3)} ${f(x)} ${f(y)} Q${f(x + 4)} ${f(y - 3)} ${f(x + 9)} ${f(y + w)}`); }); } });
  // gentle sway of the whole mid group's banana leaves is skipped on purpose: the page filters re-run per frame, so only small props animate
  const lanes = { far: { y: 330, s: 2.55 * (330 - 250) / (468 - 250) }, mid: { y: 400, s: 2.55 * (400 - 250) / (468 - 250) } };
  return finish('jungle_garden', o, { lanes, horizon: 250, crowd: [], props, ambience: 'jungle_garden', seats: [] }, {});
}
