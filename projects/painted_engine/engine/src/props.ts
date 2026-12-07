// props.ts: ink props and small animated "life details" shared by all locations. Each builder returns {draw(t)}.
import { el, pen, shape, paint, blot, setD, setA, f, pt, wash, PS, PD, W, H, seeded, lerp, smooth, clamp, taperPath, quad, V2, PAPER } from './core';

export type Prop = { draw: (t: number, wind?: number) => void; g?: any };
const R = seeded(31);
export const rectD = (x0: number, y0: number, x1: number, y1: number) => `M${f(x0)} ${f(y0)} L${f(x1)} ${f(y0)} L${f(x1)} ${f(y1)} L${f(x0)} ${f(y1)}Z`;
export const box = (g: any, x0: number, y0: number, x1: number, y1: number, col: string, k = 0.4, w = PS) => { const n = shape(g, w); n.setAttribute('d', rectD(x0, y0, x1, y1)); wash(n, col, k); return n; };
export const label = (g: any, txt: string, x: number, y: number, size: number, weight = 700, col = '#1c1c1c', anchor = 'middle') => {
  const t = el('text', { x, y, 'font-size': size, 'text-anchor': anchor, fill: col, 'font-family': 'Kalam, "Patrick Hand", sans-serif', 'font-weight': weight }, g); t.textContent = txt; return t;
};
const still = (g: any): Prop => ({ draw() {}, g });

export const bricks = (g: any, x0: number, x1: number, y0: number, y1: number, col: string, r = R) => {
  const b = box(g, x0, y0, x1, y1, col, 0.55);
  let d = '';
  for (let y = y0 + 4, k = 0; y < y1; y += 4.4, k++) { d += `M${x0} ${f(y)} L${x1} ${f(y)} `; for (let x = x0 + (k % 2) * 4.5 + r(0, 6); x < x1; x += 9 + r(0, 7)) d += `M${f(x)} ${f(y)} l0 4.4 `; }
  const p = pen(g, PD * 0.5); setD(p, d); p.setAttribute('opacity', '0.5'); return b;
};
export const windowP = (g: any, cx: number, top: number, w: number, h: number, cols = 2, rows = 2) => {
  const x0 = cx - w / 2;
  shape(g, PS).setAttribute('d', rectD(x0 - 2, top - 2, x0 + w + 2, top + h + 2));
  const pane = el('path', { d: rectD(x0, top, x0 + w, top + h) }, g); wash(pane, '#b8d0df', 0.55);
  let d = ''; for (let i = 1; i < cols; i++) d += `M${f(x0 + (w * i) / cols)} ${f(top)} l0 ${h} `; for (let j = 1; j < rows; j++) d += `M${f(x0)} ${f(top + (h * j) / rows)} l${w} 0 `;
  pen(g, PD * 1.1).setAttribute('d', d);
  pen(g, PD * 0.7).setAttribute('d', `M${f(x0 + w * 0.15)} ${f(top + h * 0.8)} l${f(w * 0.2)} ${f(-h * 0.35)} M${f(x0 + w * 0.3)} ${f(top + h * 0.85)} l${f(w * 0.18)} ${f(-h * 0.3)}`);
  pen(g, PS * 1.2).setAttribute('d', `M${f(x0 - 3.5)} ${f(top + h + 3)} L${f(x0 + w + 3.5)} ${f(top + h + 3)}`);
};
export const doorP = (g: any, x: number, base: number, w = 34, h = 62, col = '#8a5a3c') => {
  box(g, x - w / 2, base - h, x + w / 2, base, col, 0.55);
  pen(g, PD).setAttribute('d', `M${x - w / 2 + 5} ${base - h + 6} l${w - 10} 0 l0 ${h * 0.4} l${-(w - 10)} 0Z M${x - w / 2 + 5} ${base - h * 0.45} l${w - 10} 0 l0 ${h * 0.38} l${-(w - 10)} 0Z`);
  el('circle', { cx: x + w / 2 - 6, cy: base - h * 0.45, r: 1.6, fill: '#c9a24a', stroke: '#1c1c1c', 'stroke-width': 0.4 }, g);
};

// ---------------------------------------------------------------- animated bits
export function steam(g: any, x: number, y: number, n = 3, big = 1): Prop {
  const ps = Array.from({ length: n }, () => pen(g, PD * 1.1));
  return { draw(t) { ps.forEach((p, i) => { const u = ((t * 0.5 + i / n) % 1); const yy = y - u * 26 * big, xx = x + Math.sin(u * 6 + i * 2) * 3 * big + (i - 1) * 4; setD(p, `M${f(xx)} ${f(yy)} q${f(3 * big)} ${f(-4)} 0 ${f(-8)} q${f(-3 * big)} ${f(-4)} 0 ${f(-8)}`); p.setAttribute('opacity', f(Math.sin(u * Math.PI) * 0.8)); }); } };
}
export function plant(g: any, x: number, base: number, s = 1, col = '#8db279'): Prop {
  const pot = paint(g, '#c9704f', PS); setD(pot, `M${x - 7 * s} ${base - 14 * s} L${x + 7 * s} ${base - 14 * s} L${x + 5 * s} ${base} L${x - 5 * s} ${base}Z`); wash(pot, '#c9704f', 0.6);
  const lv = Array.from({ length: 6 }, (_, i) => { const p = paint(g, col, PS * 0.9); wash(p, col, 0.6); return p; });
  return { draw(t, wd = 0) { lv.forEach((p, i) => { const a = -60 + i * 24 + Math.sin(t * 1.2 + i) * 2.5 + wd * 2, r = a * Math.PI / 180, L = (26 + (i % 2) * 8) * s; const tx = x + Math.sin(r) * L, ty = base - 14 * s - Math.cos(r) * L; setD(p, `M${f(x)} ${f(base - 14 * s)} Q${f(x + Math.sin(r) * L * 0.4 + 6 * s * (i % 2 ? 1 : -1))} ${f(ty + L * 0.3)} ${f(tx)} ${f(ty)} Q${f(x + Math.sin(r) * L * 0.5 - 5 * s * (i % 2 ? 1 : -1))} ${f(ty + L * 0.5)} ${f(x)} ${f(base - 14 * s)}Z`); }); } };
}
export function clock(g: any, x: number, y: number, r = 11, stuckAt?: string): Prop {
  el('circle', { cx: x, cy: y, r, fill: PAPER, stroke: '#1c1c1c', 'stroke-width': PS * 1.2 }, g);
  let d = ''; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; d += `M${f(x + (r - 2.2) * Math.sin(a))} ${f(y - (r - 2.2) * Math.cos(a))} L${f(x + (r - 0.8) * Math.sin(a))} ${f(y - (r - 0.8) * Math.cos(a))} `; }
  pen(g, PD).setAttribute('d', d);
  const hh = pen(g, PS * 1.3), mh = pen(g, PS);
  if (stuckAt) label(g, stuckAt, x, y + r + 8, 7, 700);
  return { draw(t) { const m = stuckAt ? 0 : 52 + t * 0.6; const am = m / 60 * Math.PI * 2, ah = (10 + m / 60) / 12 * Math.PI * 2; setD(mh, `M${x} ${y} L${f(x + (r - 3) * Math.sin(am))} ${f(y - (r - 3) * Math.cos(am))}`); setD(hh, `M${x} ${y} L${f(x + (r - 5.5) * Math.sin(ah))} ${f(y - (r - 5.5) * Math.cos(ah))}`); } };
}
export function cat(g: any, x: number, base: number, s = 1, sleeping = false): Prop {
  const body = shape(g, PS * 0.9, '#e8c9a0'); const head = shape(g, PS * 0.9, '#e8c9a0'); const tail = pen(g, PS * 2.2, '#c9996a'); const face = pen(g, PD);
  return { draw(t) {
    const br = Math.sin(t * 1.6) * 0.7 * s;
    setD(body, `M${f(x - 14 * s)} ${f(base)} Q${f(x - 15 * s)} ${f(base - 14 * s + br)} ${f(x)} ${f(base - 15 * s + br)} Q${f(x + 15 * s)} ${f(base - 14 * s)} ${f(x + 14 * s)} ${f(base)}Z`);
    const hx = x + 12 * s, hy = base - 15 * s + br; setD(head, `M${f(hx - 6 * s)} ${f(hy + 4 * s)} Q${f(hx - 7 * s)} ${f(hy - 5 * s)} ${f(hx - 4 * s)} ${f(hy - 8 * s)} L${f(hx - 2 * s)} ${f(hy - 5 * s)} Q${f(hx + 1 * s)} ${f(hy - 6 * s)} ${f(hx + 3 * s)} ${f(hy - 5 * s)} L${f(hx + 5 * s)} ${f(hy - 8 * s)} Q${f(hx + 8 * s)} ${f(hy - 3 * s)} ${f(hx + 6 * s)} ${f(hy + 4 * s)}Z`);
    setD(face, sleeping ? `M${f(hx - 2 * s)} ${f(hy)} q1.4 1 2.8 0 M${f(hx + 2 * s)} ${f(hy)} q1.4 1 2.8 0` : `M${f(hx - 1 * s)} ${f(hy)} l0.1 0 M${f(hx + 3.4 * s)} ${f(hy)} l0.1 0`);
    const sw = sleeping ? Math.sin(t * 0.9) * 1.5 : Math.sin(t * 2.4) * 7; setD(tail, `M${f(x - 13 * s)} ${f(base - 2 * s)} Q${f(x - 24 * s)} ${f(base - 4 * s)} ${f(x - 26 * s)} ${f(base - 14 * s + sw * s)}`);
  } };
}
export function zzz(g: any, x: number, y: number): Prop {
  const ps = [0, 1, 2].map(() => el('text', { 'font-family': 'Kalam, sans-serif', 'font-weight': 700, fill: '#1c1c1c', 'text-anchor': 'middle' }, g));
  ps.forEach((p) => (p.textContent = 'z'));
  return { draw(t) { ps.forEach((p, i) => { const u = (t * 0.4 + i / 3) % 1; p.setAttribute('x', f(x + u * 14 + i * 2)); p.setAttribute('y', f(y - u * 26)); p.setAttribute('font-size', f(6 + u * 6)); p.setAttribute('opacity', f(Math.sin(u * Math.PI))); }); } };
}
export function bird(g: any, x: number, y: number, s = 1, dir: 1 | -1 = 1, seed = 1, mode: 'peck' | 'sit' = 'peck'): Prop {
  const body = paint(g, '#a7a9b0', PS * 0.8), head = paint(g, '#8f9199', PS * 0.8), legs = pen(g, PS * 0.7), beak = blot(g, '#e6853a'), eye = blot(g);
  return { draw(t) {
    const pk = mode === 'peck' ? Math.max(0, Math.sin(t * 4.2 + seed * 2.1)) ** 3 : 0, wob = Math.sin(t * 3 + seed) * 0.6;
    const X = (v: number) => x + dir * v * s, Y = (v: number) => y + v * s;
    setD(body, `M${f(X(-8))} ${f(Y(-6))} Q${f(X(-2))} ${f(Y(-13))} ${f(X(7))} ${f(Y(-8))} Q${f(X(8))} ${f(Y(-2))} ${f(X(0))} ${f(Y(-1))} Q${f(X(-8))} ${f(Y(-1))} ${f(X(-8))} ${f(Y(-6))}Z`);
    const hx = 7 + pk * 3, hy = -10 + pk * 7; setD(head, `M${f(X(hx - 3))} ${f(Y(hy))} a${f(3 * s)} ${f(3 * s)} 0 1 1 ${f(dir * 6 * s)} 0 a${f(3 * s)} ${f(3 * s)} 0 1 1 ${f(-dir * 6 * s)} 0Z`);
    setD(beak, `M${f(X(hx + 2.6))} ${f(Y(hy - 0.6))} L${f(X(hx + 6.4))} ${f(Y(hy + 0.6))} L${f(X(hx + 2.6))} ${f(Y(hy + 1.4))}Z`); setD(eye, `M${f(X(hx + 1))} ${f(Y(hy - 1))} a0.7 0.7 0 1 0 0.1 0Z`);
    setD(legs, `M${f(X(-1))} ${f(Y(-1))} l${f(-wob)} 0 ${f(0)} ${f(1)} M${f(X(2))} ${f(Y(-1))} l0 1.8`);
  } };
}
export function toaster(g: any, x: number, base: number): Prop {
  box(g, x - 13, base - 14, x + 13, base, '#c9ccd2', 0.55);
  const toast = paint(g, '#d9b27a', PS * 0.8); const sl = pen(g, PD);
  setD(sl, `M${x - 8} ${base - 14} l16 0`);
  return { draw(t) { const c = t % 6, up = c > 4.6 ? Math.sin(Math.min(1, (c - 4.6) / 0.25) * Math.PI / 2) : c < 0.6 ? 1 - c / 0.6 : 0; setD(toast, `M${f(x - 7)} ${f(base - 14 - up * 12)} q0 -4 3.5 -4 q3.5 0 3.5 4 l0 ${f(8 + (1 - up) * 0)} l-7 0Z M${f(x + 1)} ${f(base - 14 - up * 12)} q0 -4 3.5 -4 q3.5 0 3.5 4 l0 8 l-7 0Z`); toast.setAttribute('opacity', f(up > 0.02 ? 1 : 0)); } };
}
export function kettle(g: any, x: number, base: number): Prop {
  const k = paint(g, '#c9ccd2', PS); setD(k, `M${x - 9} ${base} L${x - 8} ${base - 16} Q${x} ${base - 22} ${x + 8} ${base - 16} L${x + 9} ${base}Z`); wash(k, '#b8bcc6', 0.7);
  pen(g, PS).setAttribute('d', `M${x + 9} ${base - 12} q8 -2 6 -9 M${x - 9} ${base - 14} q-6 -1 -9 -6 l4 -3`);
  const lid = pen(g, PS * 1.3); const st = steam(g, x - 17, base - 24, 3, 1);
  return { draw(t) { const r = Math.sin(t * 22) * (t % 7 > 5 ? 0.9 : 0); setD(lid, `M${f(x - 3)} ${f(base - 20.4 + r)} l6 0`); st.draw(t); } };
}
export function noteBoard(g: any, x: number, y: number, w = 70, h = 50, notes: string[] = ['milk?', 'RENT', 'bins!']): Prop {
  box(g, x - w / 2, y - h / 2, x + w / 2, y + h / 2, '#c9a77c', 0.5);
  const cols = ['#fff1a8', '#ffd1c1', '#c9e7c0'];
  const ns = notes.map((tx, i) => { const gg = el('g', {}, g); const px = x - w / 2 + 6 + (i % 2) * (w / 2 - 2), py = y - h / 2 + 5 + Math.floor(i / 2) * (h / 2 - 2); paint(gg, cols[i % 3], PD).setAttribute('d', rectD(0, 0, w / 2 - 8, h / 2 - 8)); label(gg, tx, (w / 2 - 8) / 2, (h / 2 - 8) / 2 + 3, 7, 700); return { gg, px, py, i }; });
  return { draw(t, wd = 0) { ns.forEach((n) => setA(n.gg, 'transform', `translate(${f(n.px)} ${f(n.py)}) rotate(${f(Math.sin(t * 1.1 + n.i) * 1.2 + (n.i % 2 ? 2 : -2))})`)); } };
}
export function sandwichBoard(g: any, x: number, base: number, txt: string[]): Prop {
  const gg = el('g', {}, g);
  paint(gg, '#f4efe0', PS).setAttribute('d', `M-14 0 L-11 -34 L11 -34 L14 0Z`);
  pen(gg, PS * 1.2).setAttribute('d', 'M-12 0 l-4 5 M12 0 l4 5');
  txt.forEach((s, i) => label(gg, s, 0, -24 + i * 8, 6.4 - i * 0.2, 700));
  return { draw(t, wd = 0) { setA(gg, 'transform', `translate(${x} ${base}) rotate(${f(Math.sin(t * 2.3) * 1.4 + wd * 1.5)} 0 0)`); } };
}
export function dog(g: any, x: number, base: number, s = 1, dir: 1 | -1 = 1): Prop {
  const body = paint(g, '#d9b27a', PS), head = paint(g, '#d9b27a', PS), ear = paint(g, '#a6783f', PS * 0.8), tail = pen(g, PS * 1.8, '#a6783f'), legs = pen(g, PS * 1.3), eye = blot(g), nose = blot(g);
  return { draw(t) {
    const X = (v: number) => x + dir * v * s, Y = (v: number) => base + v * s, wag = Math.sin(t * 11) * 6, pant = Math.sin(t * 2.2) * 0.8;
    setD(body, `M${f(X(-14))} ${f(Y(-12))} Q${f(X(0))} ${f(Y(-20 + pant))} ${f(X(12))} ${f(Y(-14))} L${f(X(12))} ${f(Y(-4))} L${f(X(-14))} ${f(Y(-4))}Z`);
    setD(head, `M${f(X(10))} ${f(Y(-20))} Q${f(X(16))} ${f(Y(-26))} ${f(X(22))} ${f(Y(-20))} L${f(X(27))} ${f(Y(-16))} L${f(X(21))} ${f(Y(-11))} Q${f(X(12))} ${f(Y(-9))} ${f(X(10))} ${f(Y(-20))}Z`);
    setD(ear, `M${f(X(13))} ${f(Y(-24))} q${f(dir * -4 * s)} ${f(8 * s)} ${f(dir * 1 * s)} ${f(10 * s)}`);
    setD(tail, `M${f(X(-14))} ${f(Y(-12))} q${f(dir * -8 * s)} ${f(-4 * s + wag * 0.2)} ${f(dir * -9 * s)} ${f(-12 * s + wag * s * 0.4)}`);
    setD(legs, `M${f(X(-10))} ${f(Y(-4))} L${f(X(-10))} ${f(Y(0))} M${f(X(-5))} ${f(Y(-4))} L${f(X(-5))} ${f(Y(0))} M${f(X(6))} ${f(Y(-4))} L${f(X(6))} ${f(Y(0))} M${f(X(10))} ${f(Y(-4))} L${f(X(10))} ${f(Y(0))}`);
    setD(eye, `M${f(X(19))} ${f(Y(-19))} a0.9 0.9 0 1 0 0.1 0Z`); setD(nose, `M${f(X(26))} ${f(Y(-17))} a1.4 1.2 0 1 0 0.1 0Z`);
  } };
}
export function bus(g: any, lane: number, dur = 26, sc = 0.9): Prop {
  const gg = el('g', {}, g); gg.style.setProperty('--ps', String(1 / sc));   // pen weight stays the same however big the bus is
  paint(gg, '#c4574f', PS).setAttribute('d', 'M0 0 L0 -44 Q0 -48 4 -48 L96 -48 Q100 -48 100 -44 L100 0Z'); wash(gg.lastChild, '#c4574f', 0.75);
  pen(gg, PS).setAttribute('d', 'M0 -22 L100 -22 M0 -3 L100 -3');
  for (let i = 0; i < 5; i++) { const wx = 6 + i * 15; const r = shape(gg, PD); r.setAttribute('d', rectD(wx, -44, wx + 11, -27)); wash(r, '#b8d0df', 0.6); const r2 = shape(gg, PD); r2.setAttribute('d', rectD(wx, -20, wx + 11, -6)); wash(r2, '#b8d0df', 0.6); }
  { const dr = shape(gg, PS); dr.setAttribute('d', rectD(82, -35, 95, -2)); wash(dr, '#b8d0df', 0.6); pen(gg, PD).setAttribute('d', 'M88.5 -35 L88.5 -2'); }   // door: 33 units tall = one person (bus is 1.6 persons)
  [18, 80].forEach((wx) => { el('circle', { cx: wx, cy: 0, r: 6, fill: '#2d303b', stroke: '#1c1c1c', 'stroke-width': 0.6 / sc }, gg); });
  label(gg, '23 TOWN CENTRE', 50, -49.5, 5.5, 700);
  return { draw(t) { const u = ((t + lane) % dur) / dur, x = -130 + u * (W + 260); setA(gg, 'transform', `translate(${f(x)} ${lane}) scale(${f(sc)})`); gg.setAttribute('opacity', f(1)); } };
}
export function lampPost(g: any, x: number, base: number, h = 70): void {
  pen(g, PS * (1.5 + Math.max(0, h - 90) / 160)).setAttribute('d', `M${x} ${base} L${x} ${base - h} Q${x} ${base - h - 8} ${x + 8} ${base - h - 8}`);
  const hd = shape(g, PS); hd.setAttribute('d', `M${x + 3} ${base - h - 10} L${x + 16} ${base - h - 10} L${x + 14} ${base - h - 5} L${x + 5} ${base - h - 5}Z`); wash(hd, '#d9d6cc', 0.4);
  pen(g, PS).setAttribute('d', `M${x - 3} ${base} L${x + 3} ${base}`);
}
export function tree(g: any, x: number, base: number, cy: number, r: number, seed: number, col = '#a9ca8a'): Prop {
  const Rr = seeded(seed), gg = el('g', {}, g);
  const trunk = shape(gg, PS); setD(trunk, `M${x - 7} ${base} Q${x - 5} ${(base + cy) / 2} ${x - 3.4} ${cy + r * 0.3} L${x + 3.4} ${cy + r * 0.3} Q${x + 5.5} ${(base + cy) / 2} ${x + 7.5} ${base}Z`); wash(trunk, '#b99f84', 0.5);
  pen(gg, PD).setAttribute('d', `M${x - 2} ${base - 4} q1 -22 -1 -44 M${x + 3} ${base - 6} q0 -20 1 -36`);
  const N = 15, pts = Array.from({ length: N }, (_, i) => { const th = i / N * Math.PI * 2, rr = r * (0.88 + Rr(0, 0.22)); return { th, x: x + rr * 1.1 * Math.cos(th), y: cy + rr * 0.86 * Math.sin(th) }; });
  const can = shape(gg, PS); wash(can, col, 0.5);
  const curls = Array.from({ length: 11 }, () => { const a = Rr(0, 6.28), rr = Rr(0.1, 0.78) * r; return { x: x + rr * 1.05 * Math.cos(a), y: cy + rr * 0.8 * Math.sin(a) - 4, p: Rr(0, 6) }; });
  const cp = pen(gg, PD * 1.2);
  return { g: gg, draw(t, wv = 0) {
    const P2 = pts.map((p, i) => { const k = (1 - Math.sin(p.th)) / 2; return [p.x + (wv * 3.4 + Math.sin(t * 2.3 + i * 1.7) * 0.7) * k, p.y + Math.sin(t * 1.9 + i * 2.1) * 0.7 * k]; });
    const mid = (a: number[], b: number[]) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - x, dy = my - cy, l = Math.hypot(dx, dy) || 1; return [mx + dx / l * r * 0.18, my + dy / l * r * 0.18]; };
    let d = `M${f(P2[0][0])} ${f(P2[0][1])}`; for (let i = 1; i <= P2.length; i++) { const a = P2[i - 1], b = P2[i % P2.length], m = mid(a, b); d += ` Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}`; }
    setD(can, d + 'Z');
    let cd = ''; for (const c of curls) { const k = clamp((cy - c.y) / r * 0.5 + 0.5, 0, 1); cd += `M${f(c.x + (wv * 3.4 + Math.sin(t * 2.6 + c.p) * 0.9) * k)} ${f(c.y)} q4 -5 8 0 q-3 -1.5 -5.5 2 `; } setD(cp, cd);
  } };
}
export function bench(g: any, x: number, y: number, back = 1): void {
  const w = 54, sy = y - 20;
  box(g, back > 0 ? x + 14 : x - 18, sy - 22, back > 0 ? x + 18 : x - 14, sy, '#c9a77c', 0.5, PS);
  box(g, x - w / 2, sy, x + w / 2, sy + 3.6, '#c9a77c', 0.5);
  pen(g, PS * 1.3).setAttribute('d', `M${x - w / 2 + 6} ${sy + 3.6} L${x - w / 2 + 6} ${y - 1} M${x + w / 2 - 6} ${sy + 3.6} L${x + w / 2 - 6} ${y - 1}`);
}
export function shelf(g: any, x0: number, x1: number, y: number, rows = 3, rowH = 26, seed = 4): Prop {
  const r = seeded(seed); const cols = ['#c4574f', '#4c7399', '#8a9a62', '#e0a43e', '#7a6aa8', '#6f9a8e', '#d27a3a'];
  box(g, x0, y - rows * rowH, x1, y, '#b99f84', 0.45);
  for (let k = 0; k < rows; k++) { const by = y - k * rowH - 2; let x = x0 + 3; while (x < x1 - 6) { const w = r(3.2, 6.4), h = r(14, 22); const b = paint(g, cols[Math.floor(r(0, 6.99))], PD * 1.1); wash(b, cols[Math.floor(r(0, 6.99))], 0.7); setD(b, rectD(x, by - h, x + w, by)); x += w + 0.6; if (r() < 0.12) x += 7; } pen(g, PS).setAttribute('d', `M${x0} ${by + 2} L${x1} ${by + 2}`); }
  return still(g);
}
export function rain(g: any, n = 70): Prop {
  const p = pen(g, 0.5, '#7a8a9a'); const r = seeded(9); const D = Array.from({ length: n }, () => [r(0, W), r(0, H), r(0.7, 1.3)]);
  return { draw(t) { let d = ''; for (const [x, y, k] of D) { const yy = (y + t * 520 * k) % (H + 30) - 15, xx = (x - t * 90 * k + W * 2) % (W + 20); d += `M${f(xx)} ${f(yy)} l-3 10 `; } setD(p, d); p.setAttribute('opacity', '0.55'); } };
}

/** 2 to 4 small line-art birds ("v" wings) drifting slowly across the sky band */
export function birds(g: any, seed = 1, n = 0): Prop {
  const r = seeded(seed * 7 + 3); const N = n || 2 + Math.floor(r(0, 2.99));
  const B = Array.from({ length: N }, (_, i) => ({ x0: r(0, W + 120), y: 44 + r(0, 80), v: 11 + r(0, 9), s: 1.15 + r(0, 0.6), ph: r(0, 6.28), fl: 3.2 + r(0, 1.2), dir: 1 }));
  const p = pen(g, PS * 1.5);
  return { draw(t) {
    let d = '';
    for (const b of B) {
      const x = ((b.x0 + t * b.v) % (W + 120)) - 60, y = b.y + Math.sin(t * 0.7 + b.ph) * 5, w = 8 * b.s, up = Math.sin(t * b.fl * 2 + b.ph);   // up: -1 wings down .. +1 wings up
      const tip = -up * 5.5 * b.s;
      d += `M${f(x - w)} ${f(y + tip)} Q${f(x - w * 0.45)} ${f(y + tip * 0.3 - 1.5 * b.s)} ${f(x)} ${f(y)} Q${f(x + w * 0.45)} ${f(y + tip * 0.3 - 1.5 * b.s)} ${f(x + w)} ${f(y + tip)} `;
    }
    setD(p, d);
  } };
}
/** a plain wooden chair, side view, in world coordinates. (x, y) = floor under the hips, dir = facing, s = figure scale. */
export function chair(g: any, x: number, y: number, dir: 1 | -1, s: number): void {
  const X = (lx: number) => x + dir * (lx - 40) * s, Y = (ly: number) => y + (ly - 120) * s;
  const x0 = Math.min(X(25), X(53)), x1 = Math.max(X(25), X(53));
  pen(g, PS * 1.2).setAttribute('d', `M${f(X(28))} ${f(Y(96))} L${f(X(28))} ${f(Y(119))} M${f(X(50))} ${f(Y(96))} L${f(X(50))} ${f(Y(119))} M${f(X(26.5))} ${f(Y(96))} L${f(X(26))} ${f(Y(60))}`);
  const bk = shape(g, PS); setD(bk, `M${f(X(24.5))} ${f(Y(62))} L${f(X(27.5))} ${f(Y(62))} L${f(X(28.2))} ${f(Y(84))} L${f(X(25.2))} ${f(Y(84))}Z`); wash(bk, '#c9a77c', 0.5);
  const st = shape(g, PS); setD(st, `M${f(x0)} ${f(Y(96))} L${f(x1)} ${f(Y(96))} L${f(x1)} ${f(Y(99.2))} L${f(x0)} ${f(Y(99.2))}Z`); wash(st, '#c9a77c', 0.5);
}
