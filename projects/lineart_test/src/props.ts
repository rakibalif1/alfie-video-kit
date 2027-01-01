// Street lamp, café tables and chairs, paving, wires and overhead line.
import { el, pen, shape, blot, paint, f } from '../lib/ink.ts';
import { smooth } from '../lib/motion.ts';
import { PS, PD, W, H, GY, FAR_KERB, NEAR_KERB, L, wash, tint, wins, rand } from './ctx.ts';

export function buildGround() {
  const g = L.ground;
  // far pavement
  const far = shape(g, PS); far.setAttribute('d', `M-4 ${GY} L${W + 4} ${GY} L${W + 4} ${FAR_KERB} L-4 ${FAR_KERB}Z`); wash(far, '#e9e0cf', 0.22);
  let d = '';
  for (let x = -4; x < W; x += 26) d += `M${x} ${GY} L${x - 6} ${FAR_KERB} `;
  for (let y = GY + 13; y < FAR_KERB; y += 13) d += `M-4 ${y} L${W + 4} ${y} `;
  pen(g, PD * 0.7).setAttribute('d', d);
  // road
  const road = shape(g, PS); road.setAttribute('d', `M-4 ${FAR_KERB} L${W + 4} ${FAR_KERB} L${W + 4} ${NEAR_KERB} L-4 ${NEAR_KERB}Z`); wash(road, '#cfc6b6', 0.2);
  pen(g, PS * 1.3).setAttribute('d', `M-4 ${FAR_KERB} L${W + 4} ${FAR_KERB} M-4 ${FAR_KERB + 3} L${W + 4} ${FAR_KERB + 3}`);
  // setts in staggered rows, rows widen toward the viewer
  const sd: string[] = [];
  let y = FAR_KERB + 6, k = 0;
  while (y < NEAR_KERB - 4) {
    const h = 4.4 + (y - FAR_KERB) * 0.035, wcell = 9 + (y - FAR_KERB) * 0.1;
    let x = -((k % 2) * wcell * 0.5) - rand(0, wcell * 0.4);
    let row = '';
    for (; x < W + 8; x += wcell + rand(-1.2, 1.2)) { const ww = wcell - 0.8; row += `M${f(x)} ${f(y + h)} L${f(x)} ${f(y + 1.6)} Q${f(x)} ${f(y)} ${f(x + 1.6)} ${f(y)} L${f(x + ww - 1.6)} ${f(y)} Q${f(x + ww)} ${f(y)} ${f(x + ww)} ${f(y + 1.6)} L${f(x + ww)} ${f(y + h)} `; }
    sd.push(row); y += h + 0.6; k++;
  }
  const sp = pen(g, PD * 0.75); sp.setAttribute('d', sd.join('')); sp.setAttribute('opacity', '0.65');
  // tram rails (elevation: two lines at the wheel contact, plus a worn bright strip)
  pen(g, PS * 1.1).setAttribute('d', `M-4 ${o_rail} L${W + 4} ${o_rail} M-4 ${o_rail + 2.6} L${W + 4} ${o_rail + 2.6}`);
  pen(g, PD).setAttribute('d', `M-4 ${o_rail + 5} L${W + 4} ${o_rail + 5}`);
  // near pavement
  const near = shape(g, PS); near.setAttribute('d', `M-4 ${NEAR_KERB} L${W + 4} ${NEAR_KERB} L${W + 4} ${H + 4} L-4 ${H + 4}Z`); wash(near, '#e9e0cf', 0.25);
  pen(g, PS * 1.5).setAttribute('d', `M-4 ${NEAR_KERB} L${W + 4} ${NEAR_KERB} M-4 ${NEAR_KERB + 3.2} L${W + 4} ${NEAR_KERB + 3.2}`);
  d = '';
  for (let yy = NEAR_KERB + 14; yy < H + 14; yy += 17) d += `M-4 ${yy} L${W + 4} ${yy} `;
  for (let x = -20, r = 0; x < W + 20; x += 42, r++) for (let yy = NEAR_KERB + 3.2, kk = 0; yy < H; yy += 17, kk++) d += `M${x + (kk % 2) * 21} ${yy} L${x + (kk % 2) * 21} ${yy + 17} `;
  pen(g, PD * 0.9).setAttribute('d', d);
}
export const o_rail = 432;

export function wires(wireY: number) {
  const g = L.wires;
  // overhead tram wire with sag between rosettes
  let d = '';
  const sag = (x: number) => wireY + 3.2 * Math.sin(Math.PI * (((x % 170) + 170) % 170) / 170);
  d += `M-4 ${f(sag(-4))}`; for (let x = 0; x <= W + 4; x += 6) d += ` L${f(x)} ${f(sag(x))}`;
  pen(g, PS * 0.9).setAttribute('d', d);
  let r = '';
  for (let x = 0; x < W + 170; x += 170) r += `M${x} ${f(sag(x))} L${x} ${f(sag(x) - 26)} m-2.6 0 l5.2 0 m-2.6 0 `;
  pen(g, PD).setAttribute('d', r);
  return { sag };
}

export function createLamp(x: number, base: number) {
  const g = el('g', {}, L.actors);
  const ph = 124;
  shape(g, PS).setAttribute('d', `M${x - 6} ${base} Q${x - 4} ${base - 6} ${x - 2.4} ${base - 10} L${x - 1.8} ${base - ph + 14} L${x + 1.8} ${base - ph + 14} L${x + 2.4} ${base - 10} Q${x + 4} ${base - 6} ${x + 6} ${base}Z`);
  pen(g, PD * 1.1).setAttribute('d', `M${x - 3.4} ${base - 30} L${x + 3.4} ${base - 30} M${x - 3} ${base - 60} L${x + 3} ${base - 60} M${x - 2.4} ${base - ph + 24} L${x + 2.4} ${base - ph + 24} M${x - 2} ${base - 7} Q${x} ${base - 11} ${x + 2} ${base - 7}`);
  const topY = base - ph;
  // lantern: four-sided glass lamp on a collar
  shape(g, PS).setAttribute('d', `M${x - 4.2} ${topY + 17} L${x + 4.2} ${topY + 17} L${x + 3.2} ${topY + 13} L${x - 3.2} ${topY + 13}Z`);
  const body = shape(g, PS); body.setAttribute('d', `M${x - 6.4} ${topY + 3} L${x + 6.4} ${topY + 3} L${x + 4.4} ${topY + 13} L${x - 4.4} ${topY + 13}Z`);
  const pane = el('path', { d: `M${x - 5} ${topY + 4.2} L${x + 5} ${topY + 4.2} L${x + 3.6} ${topY + 11.6} L${x - 3.6} ${topY + 11.6}Z`, fill: '#cfd8e0' }, g);
  pen(g, PD).setAttribute('d', `M${x} ${topY + 4} L${x} ${topY + 12}`);
  const cap = shape(g, PS); cap.setAttribute('d', `M${x - 8} ${topY + 3} L${x} ${topY - 4} L${x + 8} ${topY + 3}Z`);
  blot(g).setAttribute('d', `M${x - 1.2} ${topY - 4} l1.2 -4.6 l1.2 4.6Z`);
  // ladder bar
  pen(g, PS).setAttribute('d', `M${x - 5} ${topY + 28} L${x + 5} ${topY + 28}`);
  const glow = el('circle', { cx: x, cy: topY + 9, r: 62, fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
  const pool = el('ellipse', { cx: x, cy: base + 6, rx: 70, ry: 14, fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
  return { g, y: base + 2, pane, glow, pool, top: [x, topY + 9], set(v: number) { this.v = v; }, v: 0 };
}

export function createTable(x: number, y: number) {
  const g = el('g', {}, L.actors);
  const top = y - 26;
  const t = shape(g, PS); t.setAttribute('d', `M${x - 11} ${top} Q${x} ${top - 3} ${x + 11} ${top} Q${x} ${top + 3} ${x - 11} ${top}Z`);
  pen(g, PS).setAttribute('d', `M${x} ${top + 1.6} L${x} ${y - 3} M${x - 6} ${y} Q${x} ${y - 4} ${x + 6} ${y}`);
  const cup = paint(g, '#efe9d6', PD * 1.4); tint(cup, '#efe9d6'); cup.setAttribute('d', `M${x - 5} ${top - 4} l3.4 0 l-0.4 3 l-2.6 0Z`);
  const cup2 = paint(g, '#efe9d6', PD * 1.4); tint(cup2, '#efe9d6'); cup2.setAttribute('d', `M${x + 3} ${top - 3.6} l3.4 0 l-0.4 3 l-2.6 0Z`);
  return { g, y: y + 1 };
}

export function createChair(x: number, y: number, dir: number) {
  const g = el('g', {}, L.actors);
  const sx = x, sy = y - 15;
  pen(g, PS).setAttribute('d', `M${sx - 5 * dir} ${sy} L${sx + 5 * dir} ${sy} M${sx - 4.4 * dir} ${sy} L${sx - 5.6 * dir} ${y} M${sx + 4.4 * dir} ${sy} L${sx + 5.4 * dir} ${y} M${sx - 5 * dir} ${sy} Q${sx - 8.4 * dir} ${sy - 8} ${sx - 6 * dir} ${sy - 17}`);
  pen(g, PD).setAttribute('d', `M${sx - 5.6 * dir} ${y - 6} L${sx + 5 * dir} ${y - 6}`);
  return { g, y: y - 2 };
}
