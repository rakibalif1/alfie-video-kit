// extras.ts: background people assigned to DEPTH LANES. Planned paths never enter a keep-out zone around a foreground
// character: a walker stops at the edge (checks the phone), turns round and leaves; a cyclist brakes, rings the bell and U-turns.
import { el, pen, shape, paint, blot, setD, setA, f, pt, joint, PS, W, V2, hash, seeded, clamp, lerp } from './core';
import { createFigure, FigState, EXPRESSIONS, Look } from './figure';
import { gait } from './gait';
import { Actor, addGesture } from './acting';
import { EXTRAS, randomExtra, resolveLook } from './cast';

export interface Lane { y: number; s: number }
export interface BgSpec {
  kind: 'walker' | 'cyclist' | 'sitter' | 'stander' | 'chat';
  look?: string | number; lookOverride?: Partial<Look>; lane?: string; from?: number; to?: number; at?: number; x?: number; y?: number; dir?: 1 | -1;
  speed?: number; seed?: number; held?: string; wait?: number; with?: string | number;
}
interface Seg { kind: 'walk' | 'stand'; x0: number; x1: number; ta: number; tb: number; dir: 1 | -1; ri: number; ro: number; look?: string }
const CYCLE = (S: number, duty: number) => S / duty;   // figure units per full gait cycle

function plan(x0: number, x1: number, t0: number, v: number, zones: Array<[number, number]>, ri0 = 0, wait = 1.1): Seg[] {
  const segs: Seg[] = []; let pos = x0, t = t0, dirv: 1 | -1 = x1 >= x0 ? 1 : -1, target = x1, ri = ri0;
  const exitFor = (d: 1 | -1) => (d > 0 ? W + 90 : -90);
  for (let iter = 0; iter < 3; iter++) {
    // relocate out of any zone we start inside
    for (const [a, b] of zones) if (pos > a && pos < b) { pos = dirv > 0 ? a - 4 : b + 4; }
    let stop: number | null = null;
    for (const [a, b] of zones) {
      if (dirv > 0 && a >= pos - 0.5 && a < target) stop = stop === null ? a : Math.min(stop, a);
      if (dirv < 0 && b <= pos + 0.5 && b > target) stop = stop === null ? b : Math.max(stop, b);
    }
    const end = stop === null ? target : stop;
    const D = Math.abs(end - pos);
    if (D > 1) { const ro = stop === null ? 0 : 0.3; const T = D / v + (ri + ro) / 2; segs.push({ kind: 'walk', x0: pos, x1: end, ta: t, tb: t + T, dir: dirv, ri, ro }); t += T; pos = end; }
    if (stop === null) break;
    segs.push({ kind: 'stand', x0: pos, x1: pos, ta: t, tb: t + wait, dir: dirv }); t += wait;
    dirv = (dirv > 0 ? -1 : 1) as 1 | -1; target = exitFor(dirv); ri = 0.3; wait = 1.0;
  }
  return segs;
}

const handsFor = (look: Look) => (look.held ? 'hold' : 'swing');

export class BgFigure {
  fig: any; y: number; g: any; segs: Seg[] = []; gt: any; s: number; phase0: number; look: Look; lane: Lane; spec: BgSpec; actor: Actor | null = null; v = 62; yBase: number;
  constructor(parent: Element, spec: BgSpec, lanes: Record<string, Lane>, zones: Array<[number, number]>, idx: number) {
    this.spec = spec; this.lane = lanes[spec.lane || 'mid'] || lanes.mid;
    const seed = typeof spec.look === 'number' ? spec.look : spec.seed ?? idx * 7 + 3;
    this.look = typeof spec.look === 'string' ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra(seed), ...(spec.lookOverride || {}) } as Look;
    if (spec.held) this.look = { ...this.look, held: spec.held };
    this.s = this.lane.s * (this.look.hgt ?? 1); this.y = this.lane.y + (spec.y ?? 0); this.yBase = this.y;
    this.fig = createFigure(parent, this.look); this.g = this.fig.g;
    this.phase0 = (hash(String(seed)) % 100) / 100;
    const r = seeded(seed + 9);
    const period = 0.92 + r(0, 0.28);
    this.gt = gait({ kind: 'walk', period, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
    this.v = this.gt.speed * this.lane.s * 0.95;
    const halfW = 12 * this.s + 4;
    const zn = zones.map(([a, b]) => [a - halfW, b + halfW] as [number, number]);
    if (spec.kind === 'walker') {
      const x0 = spec.from ?? (r() < 0.5 ? -60 : W + 60), x1 = spec.to ?? (x0 < W / 2 ? W + 90 : -90);
      this.segs = plan(x0, x1, spec.at ?? 0, this.v, zn, x0 < 0 || x0 > W ? 0.3 : 0, spec.wait ?? 1.1);
    }
  }
  private posAt(t: number) {
    const S = this.segs;
    if (!S.length) return { x: this.spec.x ?? 0, dir: this.spec.dir ?? 1, go: 0, dist: 0 };
    let dist = 0;
    for (const sg of S) {
      if (sg.kind === 'walk') {
        if (t < sg.ta) return { x: sg.x0, dir: sg.dir, go: 0, dist };
        const T = sg.tb - sg.ta, u = Math.min(t - sg.ta, T);
        const ri = Math.max(1e-6, sg.ri), ro = Math.max(1e-6, sg.ro);
        let G: number;
        if (sg.ri > 0 && u < ri) G = (u * u) / (2 * ri);
        else if (sg.ro > 0 && u > T - ro) G = (T - (sg.ri + sg.ro) / 2) - ((T - u) * (T - u)) / (2 * ro) + (sg.ro > 0 ? 0 : 0);
        else G = u - sg.ri / 2;
        const d = this.v * G;
        const go = sg.ri > 0 && u < ri ? u / ri : sg.ro > 0 && u > T - ro ? (T - u) / ro : 1;
        if (t <= sg.tb) return { x: sg.x0 + sg.dir * d, dir: sg.dir, go: t >= sg.tb ? 0 : go, dist: dist + d };
        dist += this.v * (T - (sg.ri + sg.ro) / 2);
      } else {
        if (t <= sg.tb) return { x: sg.x0, dir: sg.dir, go: 0, dist };
      }
    }
    const last = S[S.length - 1];
    return { x: last.x1, dir: last.dir, go: 0, dist };
  }
  draw(t: number, tq: number) {
    const p = this.posAt(tq);
    const cyc = CYCLE(this.gt.stride, this.gt.duty) * this.lane.s;
    const phase = this.phase0 + p.dist / cyc;
    const pose = this.gt.pose(phase, p.go);
    const holds = !!this.look.held;
    const sw = Math.sin((phase) * Math.PI * 2) * p.go;
    const sh: V2 = [41, 46];
    const swing = (a: number): V2 => { const r = (a * Math.PI) / 180; return [sh[0] + 31 * Math.sin(r), sh[1] + 31 * Math.cos(r)]; };
    const standing = p.go < 0.05;
    const st: FigState = {
      x: p.x, y: this.y, dir: p.dir, s: this.lane.s, expr: EXPRESSIONS.neutral, tilt: standing ? 3 : 0, nod: 0, lookX: 0.5, lookY: standing ? 0.4 : 0,
      sway: 0, lean: 1.5 * p.go, shLift: 0, breathe: Math.sin(tq * 1.7), trem: 0,
      near: holds ? (standing && this.look.held === 'phone' ? [53, 41] : [56, 57]) : swing(-sw * 32), far: swing(sw * 32), nearHand: 'rest', farHand: 'rest',
      mouth: 'A', mouthOpen: 0, blink: blinkOf(tq, this.phase0), pose: 'walk', walk: pose, held: this.look.held || '', heldRot: 0,
    };
    this.fig.draw(st);
    this.x = p.x;
  }
  x = 0;
}
const blinkOf = (t: number, ph: number) => { const c = (t + ph * 3.1) % 3.7; return c < 0.16 ? [1, 0.4, 0.05, 0.4][Math.floor(c / 0.04)] ?? 1 : 1; };

// ---------------------------------------------------------------- cyclist
export class Cyclist {
  g: any; y: number; segs: Seg[] = []; v: number; s: number; look: Look; fig: any; bike: any; wheels: any[] = []; spokes: any[] = []; frame: any; bells: number[] = []; x = 0;
  rings: any;
  constructor(parent: Element, spec: BgSpec, lanes: Record<string, Lane>, zones: Array<[number, number]>, idx: number) {
    const lane = lanes[spec.lane || 'mid'] || lanes.mid;
    this.s = lane.s * 0.95; this.y = lane.y + (spec.y ?? 0);
    this.look = typeof spec.look === 'string' ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra((spec.seed ?? idx * 11 + 5)), top: { kind: 'jumper', color: '#d27a3a' } as any };
    this.v = 80 * lane.s; const halfW = 36 * this.s;
    const zn = zones.map(([a, b]) => [a - halfW, b + halfW] as [number, number]);
    const x0 = spec.from ?? -140, x1 = spec.to ?? W + 160;
    this.segs = plan(x0, x1, spec.at ?? 0, this.v, zn, 0.0, 1.2);
    this.g = el('g', {}, parent);
    this.bike = el('g', {}, this.g);
    this.fig = createFigure(this.g, this.look); this.g.appendChild(this.fig.g);
    // bike parts (figure space, same transform as the rider)
    const bg = this.bike;
    this.wheels = [0, 1].map(() => pen(bg, 0.9)); this.spokes = [0, 1].map(() => pen(bg, 0.35)); this.frame = pen(bg, 1.1);
    const tire = (k: number) => this.wheels[k];
    this.rings = pen(bg, 0.5);
    // bell glint
    this.bellG = el('path', { fill: 'none', stroke: '#e6853a', 'stroke-width': 0.6, opacity: 0 }, bg);
  }
  bellG: any;
  draw(t: number, tq: number) {
    // reuse BgFigure position logic through a tiny local copy
    const tmp = this as any;
    const S = this.segs; let x = S[0]?.x0 ?? 0, dir: 1 | -1 = S[0]?.dir ?? 1, go = 0, dist = 0, braking = 0, stillT = 0;
    for (const sg of S) {
      if (sg.kind === 'walk') {
        if (tq < sg.ta) break;
        const T = sg.tb - sg.ta, u = Math.min(tq - sg.ta, T), ri = Math.max(1e-6, sg.ri), ro = Math.max(1e-6, sg.ro);
        let G: number;
        if (sg.ri > 0 && u < ri) G = (u * u) / (2 * ri); else if (sg.ro > 0 && u > T - ro) G = (T - (sg.ri + sg.ro) / 2) - ((T - u) * (T - u)) / (2 * ro); else G = u - sg.ri / 2;
        const d = this.v * G; x = sg.x0 + sg.dir * d; dir = sg.dir; dist += d;
        go = sg.ri > 0 && u < ri ? u / ri : sg.ro > 0 && u > T - ro ? (T - u) / ro : 1;
        braking = sg.ro > 0 && u > T - ro ? 1 : 0;
        if (tq <= sg.tb) break;
        dist += this.v * (T - (sg.ri + sg.ro) / 2) - d; go = 0;
      } else { x = sg.x0; dir = sg.dir; go = 0; if (tq <= sg.tb) { stillT = tq - sg.ta; break; } }
    }
    const sc = this.s;
    const wr = 12.5, bx0 = 28, bx1 = 66, by = 120 - wr;
    const rot = (dist / (wr * sc)) * 1;       // wheel angle (radians) from distance, figure units -> px
    const wheel = (k: number, cx: number) => {
      setD(this.wheels[k], `M${f(cx - wr)} ${by} a${wr} ${wr} 0 1 0 ${f(2 * wr)} 0 a${wr} ${wr} 0 1 0 ${f(-2 * wr)} 0Z`);
      let d = ''; for (let i = 0; i < 6; i++) { const a = rot + (i * Math.PI) / 3; d += `M${f(cx)} ${by} L${f(cx + wr * Math.cos(a))} ${f(by + wr * Math.sin(a))} `; } setD(this.spokes[k], d);
    };
    wheel(0, bx0); wheel(1, bx1);
    const seat: V2 = [36, 84], bars: V2 = [60, 80], crank: V2 = [46, 106];
    setD(this.frame, `M${pt([bx0, by])} L${pt(crank)} L${pt(seat)} L${pt([bx0, by])} M${pt(seat)} L${pt([bars[0] - 2, bars[1] + 2])} L${pt(crank)} M${pt([bx1, by])} L${pt([bars[0] + 2, bars[1] + 6])} L${pt([bars[0] - 1, bars[1] - 3])} l5 -1 M${pt([seat[0] - 2, seat[1] - 1.5])} l6 0`);
    const pa = rot * 0.9;
    const ped = (a: number): V2 => [crank[0] + 7 * Math.cos(a), crank[1] + 7 * Math.sin(a)];
    const hip: V2 = [seat[0], seat[1] - 2];
    const f0 = ped(pa), f1 = ped(pa + Math.PI);
    const feet = [f0, f1].map((a) => ({ ankle: a, knee: joint(hip, a, 23, 23, 1), pitch: 0, stance: true })) as any;
    const near: V2 = [bars[0] - 1, bars[1] - 3], far: V2 = [bars[0] - 3, bars[1] - 2];
    const st: FigState = { x, y: this.y, dir, s: sc, expr: EXPRESSIONS.neutral, tilt: 0, nod: 0, lookX: 0.6, lookY: 0, sway: 0, lean: 8, shLift: 0, breathe: 0, trem: 0, near, far, nearHand: 'rest', farHand: 'rest', mouth: 'A', mouthOpen: 0, blink: 1, pose: 'walk', walk: { hip, feet, front: 0 }, held: '', heldRot: 0 };
    this.fig.draw(st);
    // the bike shares the rider's transform
    const tr = `translate(${f(x)} ${f(this.y)}) scale(${f(dir * sc)} ${f(sc)}) translate(-40 -120)`;
    setA(this.bike, 'transform', tr);
    this.bike.style.setProperty('--ps', String(1 / sc));
    // the bell: only when braking at a keep-out zone
    const ring = braking || (stillT > 0 && stillT < 0.5);
    setA(this.bellG, 'opacity', ring ? 1 : 0);
    setD(this.bellG, ring ? `M${pt([bars[0] + 5, bars[1] - 6])} l2 -2 M${pt([bars[0] + 7, bars[1] - 3])} l3 0 M${pt([bars[0] + 4, bars[1] - 8])} l0.6 -3` : '');
    this.g.insertBefore(this.bike, this.fig.g);
    this.x = x;
    // let the figure group be drawn over the bike
  }
  rings2 = 0;
}

// ---------------------------------------------------------------- sitters / standers / chatting pairs (Actor-driven, so they gesture)
export function makeStander(parent: Element, spec: BgSpec, lanes: Record<string, Lane>, idx: number, partner?: { key: string }) {
  const lane = lanes[spec.lane || 'mid'] || lanes.mid;
  const seed = typeof spec.look === 'number' ? spec.look : spec.seed ?? idx * 5 + 2;
  const look = typeof spec.look === 'string' ? resolveLook(spec.look, spec.lookOverride || {}) : { ...randomExtra(seed), ...(spec.lookOverride || {}) } as Look;
  const fig = createFigure(parent, spec.held ? { ...look, held: spec.held } : look);
  const key = 'bg_' + idx;
  const A = new Actor({ key, fig, x: spec.x ?? 100, y: lane.y + (spec.y ?? 0), dir: spec.dir ?? 1, s: lane.s * (look.hgt ?? 1), pose: spec.kind === 'sitter' ? 'sit' : 'stand', rest: look.held ? 'hold' : 'down' });
  if (look.held) A.alwaysHeld = look.held;
  const r = seeded(seed + 3);
  // chat: periodic beat gestures with random offsets; blinks; the odd glance
  let t = r(0.3, 1.5); while (t < 120) { if (spec.kind === 'chat' && !look.held) addGesture(A, ['explain', 'point', 'big'][Math.floor(r(0, 2.99))] as any, t); A.nods.push(t + 0.3); t += r(2.2, 4.2); }
  A.blinks = []; let b = r(0.5, 2.5); while (b < 120) { A.blinks.push(b); b += r(2.4, 4.6); }
  A.pkeys.sort((a, b2) => a.t - b2.t); A.simReset();
  return A;
}
