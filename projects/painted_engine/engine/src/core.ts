// core.ts: DOM/SVG helpers, easing, keyframes, deterministic springs, tapered ink strokes.
// Everything here is a pure function of time or a fixed-step simulation, so renderAt(t) is reproducible.

export const NS = 'http://www.w3.org/2000/svg';
export const PAPER = '#fdfcf8';
export const INK = '#1c1c1c';
export const ACCENT = '#e6853a';
export type V2 = [number, number];

export const W = 960, H = 540;          // world / frame units; rendered 1920x1080 or 1280x720

export function el(tag: string, attrs: Record<string, any> = {}, parent?: Element | null): any {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(n);
  return n;
}
export const f = (n: number): string => (Math.round(n * 100) / 100).toString();
export const pt = (p: readonly number[]): string => `${f(p[0])} ${f(p[1])}`;
/** set d only when it changed (cheap holds on twos) */
export function setD(n: any, d: string) { if (n.__d !== d) { n.setAttribute('d', d); n.__d = d; } }
export function setA(n: any, k: string, v: string | number) { const key = '__' + k; const s = String(v); if (n[key] !== s) { n.setAttribute(k, s); n[key] = s; } }

/** line weight scales with the camera (--k on the svg root) so close-ups keep a pen-like weight */
export const sw = (w: number) => `stroke-width:calc(var(--k,1)*var(--ps,1)*${w}px)`;
export const pen = (parent: Element, w = 0.8, col = 'currentColor'): any =>
  el('path', { fill: 'none', stroke: col, style: sw(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
export const shape = (parent: Element, w = 0.8, fill = PAPER): any =>
  el('path', { fill, stroke: 'currentColor', style: sw(w), 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, parent);
export const paint = (parent: Element, colour: string, w = 0.8): any => shape(parent, w, colour);
export const blot = (parent: Element, col = 'currentColor'): any => el('path', { fill: col }, parent);

// ---------------------------------------------------------------- maths
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (e0: number, e1: number, x: number) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t: number) => smooth(0, 1, t);
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const backOut = (t: number, s = 1.7) => { t = clamp(t, 0, 1) - 1; return t * t * ((s + 1) * t + s) + 1; };
export function seeded(seed = 11): (a?: number, b?: number) => number {
  let s = (seed * 9301 + 49297) % 2147483647 || 7;
  return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + ((s - 1) / 2147483646) * (b - a); };
}
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100000; };

/** anime "on twos": figure time is held for two frames at 24 fps */
export const TWOS = 12;
export const onTwos = (t: number) => Math.floor(t * TWOS + 1e-6) / TWOS;

/** keyframes [time, ...values], smoothstep between keys. Missing before/after = clamp. */
export function kf(t: number, keys: number[][]): number[] {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i], u = ease((t - a[0]) / (b[0] - a[0] || 1));
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u);
    }
  }
  return keys[keys.length - 1].slice(1);
}

// ---------------------------------------------------------------- deterministic spring (fixed-step)
export class Spring {
  x: number; v = 0;
  constructor(public k = 60, public c = 9, x = 0) { this.x = x; }
  step(target: number, dt: number) { this.v += (this.k * (target - this.x) - this.c * this.v) * dt; this.x += this.v * dt; return this.x; }
  reset(x: number) { this.x = x; this.v = 0; }
}

/** variable-width ink stroke along a polyline: w0 at the start, widest in the middle (bulge), w1 at the end */
export function taperPath(P: V2[], w0: number, w1: number, bulge = 1.0): string {
  const n = P.length;
  if (n < 2) return '';
  const L: V2[] = [], R: V2[] = [];
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const u = i / (n - 1);
    const w = (lerp(w0, w1, u) + Math.sin(Math.PI * u) * bulge * Math.max(w0, w1) * 0.5) / 2;
    L.push([P[i][0] - dy * w, P[i][1] + dx * w]); R.push([P[i][0] + dy * w, P[i][1] - dx * w]);
  }
  return 'M' + L.map(pt).join('L') + 'L' + R.reverse().map(pt).join('L') + 'Z';
}
export function quad(a: V2, c: V2, b: V2, n = 8): V2[] {
  const o: V2[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
  return o;
}

// ---------------------------------------------------------------- limbs (open double stroke, the skill's signature)
export interface Limb { g: any; draw(j: readonly number[][], endGap?: [number, number]): void; fillNode: any }
export function limb(parent: Element, width: number, w = 0.8): Limb {
  const g = el('g', {}, parent);
  const fill = el('path', { fill: PAPER }, g);
  const a = pen(g, w), b = pen(g, w);
  const half = width / 2;
  return {
    g, fillNode: fill,
    draw(joints, endGap = [0.4, 0.9]) {
      const s = joints[0], e = joints[joints.length - 1];
      let c: V2 = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
      if (joints.length === 3) { const m = joints[1]; c = [m[0] + 0.55 * (m[0] - c[0]), m[1] + 0.55 * (m[1] - c[1])]; }
      const P = quad(s as V2, c, e as V2, 14);
      const side = (sg: number): V2[] => P.map((p, i) => {
        const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)];
        const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
        return [p[0] - (dy / l) * half * sg, p[1] + (dx / l) * half * sg];
      });
      const Lf = side(1), Rt = side(-1);
      setD(fill, 'M' + Lf.map(pt).join('L') + 'L' + Rt.slice().reverse().map(pt).join('L') + 'Z');
      const cut = (arr: V2[], gap: number) => arr.slice(0, arr.length - Math.round(gap * 2));
      setD(a, 'M' + cut(Lf, endGap[0]).map(pt).join('L'));
      setD(b, 'M' + cut(Rt, endGap[1]).map(pt).join('L'));
    },
  };
}
export function solid(l: Limb, colour: string) { l.fillNode.setAttribute('fill', colour); return l; }

export function joint(a: number[], b: number[], l1: number, l2: number, bend: 1 | -1 = 1): V2 {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 0.01;
  const th = Math.atan2(dy, dx);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const c1: V2 = [a[0] + l1 * Math.cos(th - al), a[1] + l1 * Math.sin(th - al)];
  const c2: V2 = [a[0] + l1 * Math.cos(th + al), a[1] + l1 * Math.sin(th + al)];
  return (c1[0] - c2[0]) * bend > 0 ? c1 : c2;
}
export function shoe(node: any, ankle: number[], toe = 0) {
  const r = (toe * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const S = (x: number, y: number): V2 => [ankle[0] + x * c - y * s, ankle[1] + x * s + y * c];
  setD(node, `M${pt(S(-1.6, -0.6))} L${pt(S(4.6, -0.2))} Q${pt(S(6.6, 0.4))} ${pt(S(5.6, 1.6))} L${pt(S(-1.4, 1.5))} Q${pt(S(-2.2, 0.5))} ${pt(S(-1.6, -0.6))}Z`);
}

// ---------------------------------------------------------------- colour helpers (restrained palette, paper-relative washes)
export const toRGB = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const hex = (c: number[]) => '#' + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
export const mixHex = (a: string, b: string, t: number) => { const A = toRGB(a), B = toRGB(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
/** paper-relative wash: a muted tint of an accent colour on warm paper */
export const PAINTED = true;   // painted_engine: washes are much richer than the line-art engine's pale tints
export const wash = (n: any, colour: string, k = 0.3) => { n.setAttribute('fill', mixHex(PAPER, colour, PAINTED ? Math.min(0.96, 0.5 + k * 0.95) : k)); return n; };

/** world pen weights (screen units at zoom 1) */
export const PS = 0.82, PD = 0.5;

/** per-scene switches set by main.ts from the spec (wind: true sways trees, grass, hair) */
export const env = { wind: 0 };
