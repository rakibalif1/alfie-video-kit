// A modern UK university campus in ink line art. 15 seconds, deterministic.
import { el, pen, shape, blot, paint, f, run, PAPER } from '../lib/ink.ts';
import { pointerWind, smooth, lerp, clamp, seeded, ease } from '../lib/motion.ts';
import { palette, applyPalette, rgb, toRGB, mix } from '../lib/daynight.ts';
import { svg, defs, L, W, H, PS, PD, wash, tint, applyTints } from './ctx.ts';
import { label } from './buildings.ts';
import { createPerson, createSeated } from './people.ts';
import { createCyclist } from './vehicles.ts';
import { createPigeon } from './critters.ts';
import { createHero, kf } from './heroes.ts';
import { buildCardA, buildCardB, buildCardC } from './cards.ts';
import mouthData from '../mouth.json';
import lines from '../audio/lines.json';

declare const gsap: any;
const wind = pointerWind(svg, 0.4);
const R = seeded(77);
const BASE = 284;          // building base
const STRIP0 = 306, STRIP1 = 372; // campus path band
const HERO_Y = 466;
L.cards = el('g', {}, L.scene);

// ------------------------------------------------------------------ sky
const P = palette(0.44);
applyPalette(svg as any, P);
const skyGrad = el('linearGradient', { id: 'ls-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
el('stop', { offset: 0, 'stop-color': '#d9e7f1' }, skyGrad); el('stop', { offset: 1, 'stop-color': '#fbf7ea' }, skyGrad);
el('rect', { x: 0, y: 0, width: W, height: BASE + 6, fill: 'url(#ls-sky)' }, L.sky);
const clouds = [[40, 52, 1.1], [330, 24, 0.8], [620, 120, 1.0], [860, 40, 0.8]].map(([x, y, k]) => ({ n: el('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': PD, 'stroke-linecap': 'round', opacity: 0.45 }, L.sky), x, y, k }));
const flyers = [0, 1, 2].map((i) => ({ n: pen(L.sky, PS * 0.9), x: 120 + i * 90, y: 90 + i * 22 + (i % 2) * 14, v: 24 + i * 5, ph: i * 1.3 }));

// ------------------------------------------------------------------ ground
{
  const g = L.ground;
  const lawn = shape(g, PS); lawn.setAttribute('d', `M-4 ${BASE} L${W + 4} ${BASE} L${W + 4} ${H + 4} L-4 ${H + 4}Z`); wash(lawn, '#cfe4b4', 0.36);
  // pavement at the foot of the building
  const fp = shape(g, PS); fp.setAttribute('d', `M-4 ${BASE} L${W + 4} ${BASE} L${W + 4} ${BASE + 9} L-4 ${BASE + 9}Z`); wash(fp, '#e6dfd0', 0.3);
  // central path from the entrance, widening toward the viewer
  const cp = shape(g, PS); cp.setAttribute('d', `M404 ${BASE + 9} L462 ${BASE + 9} L${W - 300} ${H + 4} L330 ${H + 4}Z`); wash(cp, '#efe8d8', 0.3);
  let d = '';
  for (let k = 1; k < 14; k++) { const y = BASE + 9 + k * k * 1.15; if (y < H) { const u = (y - BASE - 9) / (H - BASE - 9); d += `M${f(lerp(404, 330, u))} ${f(y)} L${f(lerp(462, W - 300, u))} ${f(y)} `; } }
  pen(g, PD * 0.7).setAttribute('d', d);
  // cross path (the band the students walk along)
  const sp = shape(g, PS); sp.setAttribute('d', `M-4 ${STRIP0} L${W + 4} ${STRIP0} L${W + 4} ${STRIP1} L-4 ${STRIP1}Z`); wash(sp, '#ece5d5', 0.32);
  d = '';
  for (let x = -4; x < W + 40; x += 30) d += `M${x} ${STRIP0} L${x - 5} ${STRIP1} `;
  pen(g, PD * 0.6).setAttribute('d', d);
  pen(g, PS * 1.2).setAttribute('d', `M-4 ${STRIP0} L${W + 4} ${STRIP0} M-4 ${STRIP1} L${W + 4} ${STRIP1}`);
  // grass tufts
  d = '';
  for (let i = 0; i < 190; i++) {
    const x = R(0, W), y = R(STRIP1 + 6, H);
    if (y > 400 && x > 380 && x < 700) continue;
    const s = 2.2 + (y - STRIP1) * 0.012;
    d += `M${f(x)} ${f(y)} l${f(-s * 0.5)} ${f(-s * 1.6)} M${f(x)} ${f(y)} l${f(s * 0.1)} ${f(-s * 2)} M${f(x)} ${f(y)} l${f(s * 0.6)} ${f(-s * 1.5)} `;
  }
  pen(g, PD * 0.9).setAttribute('d', d);
  d = '';
  for (let i = 0; i < 40; i++) { const x = R(0, W), y = R(BASE + 12, STRIP0 - 2); d += `M${f(x)} ${f(y)} l-1.2 -3 M${f(x)} ${f(y)} l1.4 -2.6 `; }
  pen(g, PD * 0.9).setAttribute('d', d);
  // daisies
  for (let i = 0; i < 16; i++) { const x = R(0, W), y = R(STRIP1 + 20, H - 6); if (y > 400 && x > 380 && x < 700) continue; el('circle', { cx: x, cy: y, r: 1.1, fill: '#fff', stroke: 'currentColor', 'stroke-width': 0.4 }, g); }
}

// ------------------------------------------------------------------ buildings
const bricks = (g: any, x0: number, x1: number, y0: number, y1: number, col: string) => {
  const b = shape(g, PS); b.setAttribute('d', `M${x0} ${y1} L${x0} ${y0} L${x1} ${y0} L${x1} ${y1}Z`); wash(b, col, 0.55);
  let d = '';
  for (let y = y0 + 4, k = 0; y < y1; y += 4.4, k++) {
    d += `M${x0} ${f(y)} L${x1} ${f(y)} `;
    for (let x = x0 + (k % 2) * 4.5 + R(0, 6); x < x1; x += 9 + R(0, 7)) d += `M${f(x)} ${f(y)} l0 ${f(4.4)} `;
  }
  const p = pen(g, PD * 0.5); p.setAttribute('d', d); p.setAttribute('opacity', '0.5');
  return b;
};
const win = (g: any, cx: number, top: number, w: number, h: number, cols = 2, rows = 2) => {
  const x0 = cx - w / 2;
  shape(g, PS).setAttribute('d', `M${f(x0 - 2)} ${f(top - 2)} L${f(x0 + w + 2)} ${f(top - 2)} L${f(x0 + w + 2)} ${f(top + h + 2)} L${f(x0 - 2)} ${f(top + h + 2)}Z`);
  const pane = el('path', { d: `M${f(x0)} ${f(top)} L${f(x0 + w)} ${f(top)} L${f(x0 + w)} ${f(top + h)} L${f(x0)} ${f(top + h)}Z`, fill: '#cfdbe4' }, g);
  wash(pane, '#b8d0df', 0.55);
  let d = '';
  for (let i = 1; i < cols; i++) d += `M${f(x0 + (w * i) / cols)} ${f(top)} l0 ${h} `;
  for (let j = 1; j < rows; j++) d += `M${f(x0)} ${f(top + (h * j) / rows)} l${w} 0 `;
  pen(g, PD * 1.1).setAttribute('d', d);
  // reflected diagonal glints
  pen(g, PD * 0.7).setAttribute('d', `M${f(x0 + w * 0.15)} ${f(top + h * 0.8)} l${f(w * 0.2)} ${f(-h * 0.35)} M${f(x0 + w * 0.3)} ${f(top + h * 0.85)} l${f(w * 0.18)} ${f(-h * 0.3)}`);
  pen(g, PS * 1.2).setAttribute('d', `M${f(x0 - 3.5)} ${f(top + h + 3)} L${f(x0 + w + 3.5)} ${f(top + h + 3)}`);
};
const clockHands: any = {};
{
  const g = L.bldg;
  // main redbrick hall
  const T = 186;
  bricks(g, -4, 646, T, BASE, '#c2705a');
  pen(g, PS * 1.5).setAttribute('d', `M-6 ${T - 5} L648 ${T - 5} M-6 ${T - 1.5} L648 ${T - 1.5}`);
  const cop = shape(g, PS); cop.setAttribute('d', `M-8 ${T - 7} L650 ${T - 7} L650 ${T - 12} L-8 ${T - 12}Z`); wash(cop, '#e6dfd0', 0.3);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 15; c++) {
      const cx = 22 + c * 42;
      if (cx > 395 && cx < 470 && r === 2) continue;
      if (cx > 105 && cx < 200) continue;
      const top = T + 12 + r * 30;
      win(g, cx, top, 21, r === 2 ? 15 : 17, 2, 2);
    }
  }
  // stone string courses
  pen(g, PS).setAttribute('d', `M-4 ${T + 33} L646 ${T + 33} M-4 ${T + 63} L646 ${T + 63} M-4 ${BASE - 1} L646 ${BASE - 1}`);
  // entrance: glass doors under a flat canopy, steps
  const ex = 432;
  const can = shape(g, PS); can.setAttribute('d', `M${ex - 44} ${BASE - 40} L${ex + 44} ${BASE - 40} L${ex + 44} ${BASE - 44} L${ex - 44} ${BASE - 44}Z`); wash(can, '#e6dfd0', 0.3);
  const door = el('path', { d: `M${ex - 32} ${BASE} L${ex - 32} ${BASE - 38} L${ex + 32} ${BASE - 38} L${ex + 32} ${BASE}Z`, fill: '#cfdbe4' }, g); wash(door, '#b8d0df', 0.5);
  pen(g, PD * 1.2).setAttribute('d', `M${ex} ${BASE - 38} L${ex} ${BASE} M${ex - 16} ${BASE - 38} L${ex - 16} ${BASE} M${ex + 16} ${BASE - 38} L${ex + 16} ${BASE} M${ex - 32} ${BASE - 26} l64 0`);
  pen(g, PS).setAttribute('d', `M${ex - 36} ${BASE - 38} L${ex - 36} ${BASE} M${ex + 36} ${BASE - 38} L${ex + 36} ${BASE} M${ex - 44} ${BASE - 40} l0 -2`);
  pen(g, PD).setAttribute('d', `M${ex - 40} ${BASE + 3} L${ex + 40} ${BASE + 3} M${ex - 42} ${BASE + 6} L${ex + 42} ${BASE + 6}`);
  label(g, 'UNIVERSITY', ex, BASE - 49, 6.6, 700);
  // clock tower
  const tx = 152, tw = 60, tTop = 78;
  bricks(g, tx - tw / 2, tx + tw / 2, tTop, T - 6, '#b9644f');
  pen(g, PS).setAttribute('d', `M${tx - tw / 2 - 3} ${T - 8} L${tx + tw / 2 + 3} ${T - 8} M${tx - tw / 2 - 2} ${tTop + 36} L${tx + tw / 2 + 2} ${tTop + 36}`);
  const ledge = shape(g, PS); ledge.setAttribute('d', `M${tx - tw / 2 - 5} ${tTop} L${tx + tw / 2 + 5} ${tTop} L${tx + tw / 2 + 5} ${tTop - 5} L${tx - tw / 2 - 5} ${tTop - 5}Z`); wash(ledge, '#e6dfd0', 0.3);
  const cap = shape(g, PS); cap.setAttribute('d', `M${tx - tw / 2 - 2} ${tTop - 5} L${tx} ${tTop - 40} L${tx + tw / 2 + 2} ${tTop - 5}Z`); wash(cap, '#8fa59c', 0.45);
  pen(g, PD).setAttribute('d', `M${tx - 18} ${tTop - 5} L${tx - 4} ${tTop - 38} M${tx + 18} ${tTop - 5} L${tx + 4} ${tTop - 38} M${tx} ${tTop - 40} L${tx} ${tTop - 50} M${tx - 3} ${tTop - 46} l6 0`);
  const cy = tTop + 22;
  el('circle', { cx: tx, cy, r: 19, fill: PAPER, stroke: 'currentColor', 'stroke-width': PS * 1.4 }, g);
  el('circle', { cx: tx, cy, r: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': PD }, g);
  let d = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const r0 = i % 3 === 0 ? 12.5 : 14; d += `M${f(tx + r0 * Math.sin(a))} ${f(cy - r0 * Math.cos(a))} L${f(tx + 15.4 * Math.sin(a))} ${f(cy - 15.4 * Math.cos(a))} `; }
  pen(g, PS * 0.9).setAttribute('d', d);
  clockHands.h = pen(g, PS * 1.5); clockHands.m = pen(g, PS * 1.0); clockHands.c = [tx, cy];
  el('circle', { cx: tx, cy, r: 1.3, fill: 'currentColor' }, g);
  win(g, tx, tTop + 52, 14, 24, 1, 3);
  win(g, tx, T - 40, 14, 20, 1, 2);
  // modern glass library on the right
  const lx0 = 648, T2 = 214;
  const roof = shape(g, PS); roof.setAttribute('d', `M${lx0 - 6} ${T2 - 5} L${W + 6} ${T2 - 5} L${W + 6} ${T2 - 12} L${lx0 - 6} ${T2 - 12}Z`); wash(roof, '#e6dfd0', 0.3);
  const lib = shape(g, PS); lib.setAttribute('d', `M${lx0} ${BASE} L${lx0} ${T2 - 5} L${W + 4} ${T2 - 5} L${W + 4} ${BASE}Z`); wash(lib, '#bcd6e4', 0.5);
  d = '';
  for (let x = lx0 + 40; x < W; x += 40) d += `M${x} ${T2 - 5} L${x} ${BASE} `;
  for (let y = T2 + 14; y < BASE; y += 14) d += `M${lx0} ${y} L${W + 4} ${y} `;
  pen(g, PD * 1.1).setAttribute('d', d);
  d = '';
  for (let i = 0; i < 7; i++) { const x = lx0 + 10 + R(0, 290), y = T2 + R(2, 40); d += `M${f(x)} ${f(y + 18)} l${f(22)} ${f(-18)} `; }
  const gl = pen(g, PD * 0.7); gl.setAttribute('d', d); gl.setAttribute('opacity', '0.5');
  const plate = shape(g, PS); plate.setAttribute('d', `M${lx0 + 96} ${T2 + 10} L${lx0 + 204} ${T2 + 10} L${lx0 + 204} ${T2 + 30} L${lx0 + 96} ${T2 + 30}Z`); wash(plate, '#e6dfd0', 0.25);
  label(g, 'LIBRARY', lx0 + 150, T2 + 25, 14, 700);
  // low hedge line along the foot
  d = `M-4 ${BASE + 1}`;
  for (let x = -4; x < W + 8; x += 14) d += ` q7 ${-11 - R(0, 4)} 14 0`;
  const hedge = shape(g, PS); hedge.setAttribute('d', d + ` L${W + 8} ${BASE + 14} L-4 ${BASE + 14}Z`); wash(hedge, '#8db279', 0.5);
  d = '';
  for (let x = 2; x < W; x += 9) d += `M${x} ${BASE + 12} q2 -4 5 -1 `;
  pen(g, PD * 0.8).setAttribute('d', d);
}
const clockSet = (tm: number) => {
  const [cx, cy] = clockHands.c;
  const min = 52 + tm * 0.6; // minutes, ticking forward slowly
  const am = (min / 60) * Math.PI * 2, ah = ((10 + min / 60) / 12) * Math.PI * 2;
  clockHands.m.setAttribute('d', `M${cx} ${cy} L${f(cx + 13.5 * Math.sin(am))} ${f(cy - 13.5 * Math.cos(am))}`);
  clockHands.h.setAttribute('d', `M${cx} ${cy} L${f(cx + 9 * Math.sin(ah))} ${f(cy - 9 * Math.cos(ah))}`);
};

// ------------------------------------------------------------------ trees (canopies sway in the wind)
const trees: any[] = [];
function createTree(x: number, base: number, cy: number, r: number, seed: number) {
  const g = el('g', {}, L.smoke);
  const Rr = seeded(seed);
  const trunk = shape(g, PS);
  trunk.setAttribute('d', `M${x - 7} ${base} Q${x - 5} ${(base + cy) / 2} ${x - 3.4} ${cy + r * 0.3} L${x + 3.4} ${cy + r * 0.3} Q${x + 5.5} ${(base + cy) / 2} ${x + 7.5} ${base}Z`); wash(trunk, '#b99f84', 0.5);
  pen(g, PD).setAttribute('d', `M${x - 2} ${base - 4} q1 -22 -1 -44 M${x + 3} ${base - 6} q0 -20 1 -36 M${x - 6} ${base - 1} q-3 1 -6 1 M${x + 7} ${base - 1} q3 1 6 1`);
  pen(g, PS).setAttribute('d', `M${x} ${cy + r * 0.3} L${x - r * 0.45} ${cy + r * 0.05} M${x} ${cy + r * 0.35} L${x + r * 0.5} ${cy + r * 0.0}`);
  const N = 15, pts = Array.from({ length: N }, (_, i) => { const th = (i / N) * Math.PI * 2; const rr = r * (0.88 + Rr(0, 0.22)); return { th, x: x + rr * 1.1 * Math.cos(th), y: cy + rr * 0.86 * Math.sin(th) }; });
  const can = shape(g, PS); wash(can, '#a9ca8a', 0.5);
  const curls = Array.from({ length: 11 }, () => { const a = Rr(0, 6.28), rr = Rr(0.1, 0.78) * r; return { x: x + rr * 1.05 * Math.cos(a), y: cy + rr * 0.8 * Math.sin(a) - 4, p: Rr(0, 6) }; });
  const cp = pen(g, PD * 1.2);
  const shade = pen(g, PD * 0.8); shade.setAttribute('opacity', '0.6');
  trees.push({ g, can, cp, shade, pts, curls, x, cy, r });
}
createTree(34, BASE + 22, 205, 64, 5);
createTree(542, BASE + 20, 232, 44, 9);
createTree(902, BASE + 20, 196, 58, 13);
const sway = (t: number, wv: number, T: any) => {
  const P2 = T.pts.map((p: any, i: number) => {
    const k = (1 - Math.sin(p.th)) / 2;
    return [p.x + (wv * 3.4 + Math.sin(t * 2.3 + i * 1.7) * 0.7) * k, p.y + Math.sin(t * 1.9 + i * 2.1) * 0.7 * k];
  });
  const mid = (a: number[], b: number[]) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - T.x, dy = my - T.cy, l = Math.hypot(dx, dy) || 1; return [mx + (dx / l) * T.r * 0.18, my + (dy / l) * T.r * 0.18]; };
  let d = `M${f(P2[0][0])} ${f(P2[0][1])}`;
  for (let i = 1; i <= P2.length; i++) { const a = P2[i - 1], b = P2[i % P2.length], m = mid(a, b); d += ` Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}`; }
  T.can.setAttribute('d', d + 'Z');
  let cd = '';
  for (const c of T.curls) { const k = (T.cy - c.y) / T.r * 0.5 + 0.5; const ox = (wv * 3.4 + Math.sin(t * 2.6 + c.p) * 0.9) * clamp(k, 0, 1); cd += `M${f(c.x + ox)} ${f(c.y)} q4 -5 8 0 q-3 -1.5 -5.5 2 `; }
  T.cp.setAttribute('d', cd);
  let sd = '';
  for (let i = 0; i < 4; i++) sd += `M${f(T.x - T.r * 0.7 + i * 6 + wv)} ${f(T.cy + T.r * (0.5 - i * 0.04))} q${f(T.r * 0.5)} ${f(T.r * 0.2)} ${f(T.r * 1.0)} ${f(-T.r * 0.08)} `;
  T.shade.setAttribute('d', sd);
};
// falling leaves
const leaves = Array.from({ length: 7 }, (_, i) => ({ n: el('path', { fill: '#a9ca8a', stroke: 'currentColor', 'stroke-width': PD * 1.1, 'stroke-linejoin': 'round' }, L.air), x0: [60, 540, 905, 30, 880, 560, 100][i], y0: [190, 220, 180, 250, 230, 200, 215][i], ph: i * 0.37, sp: 0.09 + (i % 3) * 0.02 }));

// ------------------------------------------------------------------ benches, lamps
const actors: any[] = [];
const add = (a: any) => { actors.push(a); return a; };
function bench(x: number, y: number, backSide: number) {
  const g = el('g', {}, L.actors);
  const w = 54, sy = y - 20;
  const bk = shape(g, PS); bk.setAttribute('d', `M${f(backSide > 0 ? x + 14 : x - 18)} ${f(sy - 22)} l4 0 l0 22 l-4 0Z`); wash(bk, '#c9a77c', 0.5);
  pen(g, PD).setAttribute('d', `M${f(backSide > 0 ? x + 16 : x - 16)} ${f(sy - 21)} l0 20`);
  const seat = shape(g, PS); seat.setAttribute('d', `M${x - w / 2} ${sy} L${x + w / 2} ${sy} L${x + w / 2} ${sy + 3.6} L${x - w / 2} ${sy + 3.6}Z`); wash(seat, '#c9a77c', 0.5);
  pen(g, PD * 0.9).setAttribute('d', `M${x - w / 2 + 1} ${sy + 1.8} L${x + w / 2 - 1} ${sy + 1.8}`);
  pen(g, PS * 1.3).setAttribute('d', `M${x - w / 2 + 6} ${sy + 3.6} L${x - w / 2 + 6} ${y - 1} M${x + w / 2 - 6} ${sy + 3.6} L${x + w / 2 - 6} ${y - 1} M${x - w / 2 + 3} ${y - 1} l7 0 M${x + w / 2 - 9} ${y - 1} l7 0`);
  return add({ g, y: y - 2 });
}
bench(150, 440, -1);
bench(830, 424, 1);
function lamp(x: number, base: number) {
  const g = el('g', {}, L.smoke);
  pen(g, PS * 1.5).setAttribute('d', `M${x} ${base} L${x} ${base - 70} Q${x} ${base - 78} ${x + 8} ${base - 78}`);
  const hd = shape(g, PS); hd.setAttribute('d', `M${x + 3} ${base - 80} L${x + 16} ${base - 80} L${x + 14} ${base - 75} L${x + 5} ${base - 75}Z`); wash(hd, '#d9d6cc', 0.4);
  pen(g, PS).setAttribute('d', `M${x - 3} ${base} L${x + 3} ${base}`);
}
lamp(268, STRIP0 + 4); lamp(742, STRIP0 + 4);

// ------------------------------------------------------------------ people
const mk = (o: any) => add(createPerson({ clean: true, ...o }));
const walkers = [
  mk({ kind: 'woman', s: 0.74, dir: 1, x: -40, y: 336, coat: '#c4574f', hat: 'hair', hatCol: '#3a2a22', gopts: { period: 0.98 }, phase: 0.2, prop: 'case' }),
  mk({ kind: 'man', s: 0.7, dir: -1, x: 1020, y: 326, coat: '#4c7399', trousers: '#33363f', hat: 'hair', hatCol: '#1e1a1a', gopts: { period: 0.94 }, phase: 0.5 }),
  mk({ kind: 'man', s: 0.8, dir: -1, x: 1000, y: 350, coat: '#8a9a62', trousers: '#40434c', hat: 'hair', hatCol: '#6b4a2c', gopts: { period: 1.0, stride: 25 }, phase: 0.1 }),
  mk({ kind: 'woman', s: 0.78, dir: -1, x: 1052, y: 352, coat: '#e0a43e', hat: 'hair', hatCol: '#2a1f1c', gait: 'shuffle', gopts: { stride: 21, period: 0.9 }, phase: 0.6 }),
  mk({ kind: 'woman', s: 0.5, dir: -1, x: 760, y: 316, coat: '#7a6aa8', hat: 'hair', hatCol: '#2a1f1c', gopts: { period: 0.96 }, phase: 0.8 }),
  mk({ kind: 'man', s: 0.5, dir: -1, x: 800, y: 316, coat: '#5b5b60', trousers: '#33363f', hat: 'hair', hatCol: '#3a2a22', gopts: { period: 0.98 }, phase: 0.3 }),
];
// reader on the right-hand bench
add(createSeated({ x: 830, y: 424, s: 0.92, dir: -1, coat: '#6f9a8e', hat: 'hair', hatCol: '#2a1f1c', trousers: '#3b4256', read: true, ph: 1.3 }));
const cyclist = add(createCyclist({ x: -110, y: 364, s: 0.78, dir: 1, speed: 78, coat: '#d27a3a' }));
// pigeons on the lawn; they flush when the bike goes by and settle on the library roof
const pg = [
  createPigeon({ x: 735, y: 486, s: 0.72, dir: -1, seed: 3, peck0: 0.4, roostX: 700, roostY: 209, roostS: 0.34 }),
  createPigeon({ x: 762, y: 490, s: 0.72, dir: 1, seed: 8, peck0: 1.1, roostX: 760, roostY: 209, roostS: 0.34 }),
  createPigeon({ x: 790, y: 487, s: 0.72, dir: -1, seed: 12, peck0: 1.7, roostX: 820, roostY: 209, roostS: 0.34 }),
  createPigeon({ x: 215, y: 392, s: 0.62, dir: 1, seed: 6, peck0: 0.6, roostX: 260, roostY: 181, roostS: 0.3 }),
  createPigeon({ x: 238, y: 395, s: 0.62, dir: -1, seed: 9, peck0: 1.3, roostX: 300, roostY: 181, roostS: 0.3 }),
];
pg.forEach((p) => add(p));
pg.forEach((p, i) => p.setFlight([700, 760, 820, 260, 300][i], 0 + [209, 209, 209, 181, 181][i], i < 3 ? 0.34 : 0.3, 1.4 + i * 0.1));
[[500, 181, -1, 21], [512, 181, 1, 22], [596, 181, -1, 23]].forEach(([x, y, d, sd]) => add(createPigeon({ x, y, s: 0.34, dir: d, perched: true, roostX: x, roostY: y, roostS: 0.34, roostDir: d, seed: sd })));

// ------------------------------------------------------------------ Sam and Kiran
const SAMX = 350, KIRX = 610;
const mo = (t: number) => mouthData[Math.min(mouthData.length - 1, Math.floor(t * 100))] ?? 0;
const L0 = lines[0], L1 = lines[1], L2 = lines[2];
const talk = (line: any, ph: number) => (t: number) => {
  if (t < line.start - 0.04 || t > line.start + line.dur + 0.1) return 0;
  const cyc = 0.45 + 0.55 * Math.abs(Math.sin(t * Math.PI * 4.4 + ph));
  return clamp(mo(t) * 1.25, 0, 1) * cyc;
};
const samTalk = talk(L1, 0.4), kirTalk = talk(L2, 1.7);
const sam = add(createHero({
  who: 'sam', s: 2.4, dir: 1, x: SAMX, y: HERO_Y, blink0: 1.2,
  mouth: (t: number) => samTalk(t) + (t > 2.4 && t < 4.1 ? 0.42 * smooth(2.4, 2.9, t) * (1 - smooth(3.9, 4.1, t)) : 0),
  pose: (t: number) => {
    const n = kf(t, [[0, 57, 58], [1.3, 57, 55], [2.4, 59, 38], [3.2, 61, 22], [4, 61, 20], [7.2, 61, 21], [8.3, 57, 52], [10, 54, 60], [14.4, 54, 61]]);
    const fa = kf(t, [[0, 54, 60], [1.3, 54, 58], [2.4, 52, 40], [3.2, 34, 22], [6, 34, 23], [6.9, 57, 44], [8.3, 48, 70], [14.4, 47, 72]]);
    const brow = kf(t, [[0, 0.1], [1.5, 0.3], [2.6, 0.9], [7.2, 0.9], [8.8, 0.3], [11, 0]])[0];
    const trem = kf(t, [[0, 0.1], [2, 0.4], [3, 1], [7.2, 1], [8.5, 0.1], [10, 0]])[0];
    const w = t > 4 && t < 7.2 ? Math.sin(t * 13) * 1.6 + Math.sin(t * 7.7) * 1.2 : 0;
    return {
      near: [n[0], n[1] + w * (trem > 0.5 ? 1 : 0)], far: fa, brow, tremble: trem,
      tilt: kf(t, [[0, 7], [3, -4], [7.2, -6], [9, 2], [14.4, 0]])[0],
      smile: kf(t, [[0, -0.2], [3, -1], [7.5, -0.7], [10, 0.3], [13, 0.9]])[0],
      look: kf(t, [[0, 0.2], [4, 0.9], [14.4, 0.9]])[0],
      letter: { on: 1, rot: kf(t, [[0, -4], [3, 10], [7.2, 12], [9, -4]])[0] },
      wide: kf(t, [[0, 0.6], [3, 1], [7.5, 1], [9, 0]])[0],
      sway: kf(t, [[0, 0], [3, -0.8], [9, 0.6]])[0],
    };
  },
}));
const kir = add(createHero({
  who: 'kiran', s: 2.4, dir: -1, x: KIRX, y: HERO_Y, blink0: 2.4,
  mouth: kirTalk,
  pose: (t: number) => {
    const near = kf(t, [[0, 47, 76], [6.8, 47, 76], [7.5, 60, 56], [8.4, 62, 61], [9.4, 60, 56], [10.4, 61, 57], [11.1, 63, 49], [12.6, 63, 47], [13.6, 60, 56], [14.4, 52, 70]]);
    const bob = t > 7.7 && t < 10.3 ? Math.sin((t - 7.7) * 4.6) * 2.2 : t > 11 && t < 12.8 ? Math.sin((t - 11) * 9) * 0.8 : 0;
    return {
      near: [near[0], near[1] + bob], far: [47, 73],
      brow: kf(t, [[0, 0], [4, 0.25], [7, 0.1], [14, 0]])[0], tremble: 0,
      tilt: kf(t, [[0, 0], [4.1, -2.5], [7.5, 2], [14, 0]])[0],
      smile: kf(t, [[0, 0.5], [7, 0.4], [10, 0.8], [14, 0.9]])[0],
      look: 0.9, wide: 0, sway: kf(t, [[0, 0], [4, 0.4], [14, -0.2]])[0],
    };
  },
}));

// ------------------------------------------------------------------ overlay cards + GSAP timeline
const cardA = buildCardA(), cardB = buildCardB(), cardC = buildCardC();
const posA = { x: 392, y: 106 }, posB = { x: 690, y: 68 }, posC = { x: 742, y: 176 };
gsap.ticker.lagSmoothing(0);
const tl = gsap.timeline({ paused: true });
const st = (c: any, p: any, rot: number) => gsap.set(c.wrap, { x: p.x, y: p.y, rotation: rot, transformOrigin: '0 0' });
st(cardA, posA, -2); st(cardB, posB, 1.5); st(cardC, posC, -2);
const pop = (c: any, p: any, rot: number, at: number, wipe: number) => {
  tl.fromTo(c.wrap, { opacity: 0, y: p.y - 34, scale: 0.78, rotation: rot - 8 }, { opacity: 1, y: p.y, scale: 1, rotation: rot, duration: 0.5, ease: 'back.out(1.8)' }, at);
  tl.fromTo(c.clip, { attr: { width: 0 } }, { attr: { width: c.w + 12 }, duration: wipe, ease: 'power1.out' }, at + 0.15);
};
pop(cardA, posA, -2, 2.5, 1.1);
tl.to(cardA.wrap, { x: posA.x - 40, y: posA.y - 70, rotation: -24, scale: 0.55, opacity: 0, duration: 0.55, ease: 'power2.in' }, 7.3);
pop(cardB, posB, 1.5, 8.0, 1.0);
tl.fromTo(cardB.extras.tick, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration: 0.45, ease: 'power2.out' }, 10.1);
pop(cardC, posC, -2, 10.9, 1.1);
tl.to(cardB.wrap, { opacity: 0, duration: 0.45 }, 14.45);
tl.to(cardC.wrap, { opacity: 0, duration: 0.45 }, 14.45);
// the panic card trembles with Sam
const shakeA = (t: number) => { const a = smooth(2.9, 3.4, t) * (1 - smooth(7.0, 7.3, t)); cardA.extras.root.setAttribute('transform', `translate(${f(Math.sin(t * 29) * 1.6 * a)} ${f(Math.sin(t * 37 + 1) * 1.2 * a)}) rotate(${f(Math.sin(t * 23) * 0.9 * a)})`); };
const bobCard = (c: any, t: number, ph: number) => c.extras.root.setAttribute('transform', `translate(0 ${f(Math.sin(t * 1.3 + ph) * 1.3)}) rotate(${f(Math.sin(t * 0.9 + ph) * 0.4)})`);

// ------------------------------------------------------------------ captions + speaker tag
const capEl = document.getElementById('cap')!, tagEl = document.getElementById('tag')!;
const WHO: any = { N: ['NARRATOR', '#8a8f98'], C: ['SAM', '#e6853a'], K: ['KIRAN', '#4c7399'] };
interface Chunk { t0: number; t1: number; text: string; who: string }
const chunks: Chunk[] = [];
for (const ln of lines as any[]) {
  const sentences = (ln.text.match(/[^.!?]+[.!?]+/g) || [ln.text]).map((s: string) => s.trim());
  const parts: string[] = [];
  for (const s of sentences) {
    const w = s.split(/\s+/); const n = Math.max(1, Math.ceil(w.length / 5.5)); const per = Math.ceil(w.length / n);
    for (let i = 0; i < w.length; i += per) parts.push(w.slice(i, i + per).join(' '));
  }
  // split on commas too when the chunk is long
  const total = parts.reduce((a, p) => a + p.length + 4, 0);
  let acc = ln.start;
  parts.forEach((p, i) => { const d = ((p.length + 4) / total) * ln.dur; chunks.push({ t0: acc, t1: i === parts.length - 1 ? ln.start + ln.dur + 0.3 : acc + d, text: p, who: ln.who }); acc += d; });
}
let lastChunk = -2;
const setCaption = (t: number) => {
  const i = chunks.findIndex((c) => t >= c.t0 && t < c.t1);
  if (i === lastChunk) return; lastChunk = i;
  if (i < 0) { capEl.textContent = ''; tagEl.style.opacity = '0'; return; }
  const c = chunks[i];
  capEl.textContent = c.text; tagEl.textContent = WHO[c.who][0]; tagEl.style.setProperty('--dot', WHO[c.who][1]); tagEl.style.opacity = '1';
};
(window as any).__chunks = chunks;

// ------------------------------------------------------------------ tone + fades
const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fdfcf8', opacity: 0 }, L.tone);
applyTints(P);

run((t: number, dt: number) => {
  wind.step(t);
  const wv = wind.value + Math.sin(t * 0.8) * 0.25 + (t > 5 && t < 8 ? Math.sin((t - 5) / 3 * Math.PI) * 0.8 : 0);
  clouds.forEach((c, i) => { const x = c.x + t * (0.8 + i * 0.2), k = c.k; c.n.setAttribute('d', `M${f(x)} ${f(c.y)} q${f(18 * k)} ${f(-10 * k)} ${f(38 * k)} ${f(-4 * k)} q${f(14 * k)} ${f(-13 * k)} ${f(36 * k)} ${f(-2 * k)} q${f(20 * k)} ${f(-3 * k)} ${f(28 * k)} ${f(6 * k)} M${f(x + 10 * k)} ${f(c.y + 6 * k)} q${f(30 * k)} ${f(3 * k)} ${f(70 * k)} 0`); });
  flyers.forEach((b) => { const x = b.x + t * b.v, y = b.y + Math.sin(t * 1.1 + b.ph) * 6, fl = Math.sin(t * 9 + b.ph) * 4.2; b.n.setAttribute('d', `M${f(x - 9)} ${f(y + fl * 0.4)} Q${f(x - 4)} ${f(y - 3 - fl)} ${f(x)} ${f(y)} Q${f(x + 4)} ${f(y - 3 - fl)} ${f(x + 9)} ${f(y + fl * 0.4)}`); });
  trees.forEach((T) => sway(t, wv, T));
  leaves.forEach((l, i) => { const u = (t * l.sp + l.ph) % 1; const x = l.x0 + u * 120 + wv * 30 * u + Math.sin(t * 2 + i) * 8, y = l.y0 + u * (BASE + 120 - l.y0), a = t * 80 + i * 40; l.n.setAttribute('d', 'M-3.4 0 Q0 -2.6 3.4 0 Q0 2.6 -3.4 0Z'); l.n.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(a)})`); l.n.setAttribute('opacity', f(smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)))); });
  clockSet(t);
  for (const a of actors) if (a.draw) a.draw(t, dt, wv);
  const near = (p: any, who: any, r: number) => Math.abs(p.x - who.x) < r;
  pg.forEach((p, i) => { if (p.mode() === 0 && ((i < 3 && near(p, cyclist, 56 + i * 6)) || (i >= 3 && t > 5.2 + (i - 3) * 0.15 && t < 5.6 + (i - 3) * 0.2))) p.flush(t + i * 0.05); });
  const sorted = actors.filter((a) => a.g.parentNode === L.actors).sort((a, b) => a.y - b.y);
  sorted.forEach((a) => L.actors.appendChild(a.g));
  // cards
  tl.time(t);
  shakeA(t); bobCard(cardB, t, 1); bobCard(cardC, t, 2.4);
  setCaption(t);
  fade.setAttribute('opacity', f(Math.max(1 - t / 0.5, (t - 14.55) / 0.45, 0)));
});
