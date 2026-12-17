// acting.ts: the "director" for the cast. Turns lines (emotion, real word times, Rhubarb cues) + optional spec acts into
// per-character tracks: expression, key-pose gestures held on twos, head tilts, brow lifts on stressed words, blinks,
// breathing, glances during the pauses (ma), reactions of the listener, and a cheeky shrug.
// Everything is a pure function of time (or a fixed-step spring sim), so renderAt(t) is reproducible.
import { Spring, kf, onTwos, clamp, lerp, smooth, seeded, hash, V2 } from './core';
import { EXPRESSIONS, blendExpr, Expr, FigState } from './figure';

export interface Word { w: string; t0: number; t1: number; ti: number }
export interface Cue { t: number; shape: string; s?: number }
export interface Line { i: number; who: string; speaker: string | null; name: string; emotion: string; text: string; start: number; end: number; pause: number; words: Word[]; cues: Cue[] }

// ---------------------------------------------------------------- vocabulary
/** emotion tag in episode.json -> face */
export const EMO_FACE: Record<string, string> = {
  calm: 'neutral', story: 'neutral', hush: 'neutral', cheer: 'happy', excited: 'happy', happy: 'happy', surprised: 'shocked', shocked: 'shocked',
  worried: 'worried', panic: 'worried', sad: 'sad', angry: 'angry', sly: 'sly', relieved: 'relieved', thinking: 'thinking', neutral: 'neutral',
};
/** how a listener reacts to what the speaker feels */
const REACT: Record<string, string> = { worried: 'worried', panic: 'shocked', angry: 'worried', surprised: 'shocked', shocked: 'shocked', excited: 'happy', cheer: 'happy', sad: 'sad', sly: 'thinking', happy: 'happy', calm: 'neutral', story: 'neutral', relieved: 'happy' };
export const STRONG = new Set(['worried', 'panic', 'angry', 'surprised', 'shocked', 'excited', 'cheer', 'happy', 'sly', 'relieved', 'sad']);

interface PoseDef { near: V2; far: V2; nh: string; fh: string; tilt?: number; nod?: number; lift?: number; lean?: number }
export const POSES: Record<string, PoseDef> = {
  down: { near: [46.5, 77], far: [37.5, 76], nh: 'rest', fh: 'rest' },
  clasp: { near: [47, 67], far: [43, 68], nh: 'rest', fh: 'rest' },
  hold: { near: [56, 57], far: [38, 72], nh: 'rest', fh: 'rest' },
  crossed: { near: [47, 58], far: [36, 60], nh: 'rest', fh: 'rest' },
  hip: { near: [52, 69], far: [38, 74], nh: 'rest', fh: 'rest' },
  open: { near: [61, 58], far: [39, 71], nh: 'open', fh: 'rest', tilt: -2 },
  open2: { near: [62, 60], far: [24, 61], nh: 'open', fh: 'open', tilt: -3 },
  point: { near: [67, 46], far: [38, 72], nh: 'point', fh: 'rest', tilt: -3, nod: 0.5 },
  count: { near: [58, 52], far: [40, 64], nh: 'point', fh: 'open' },
  up: { near: [57, 29], far: [26, 31], nh: 'open', fh: 'open', tilt: 4, lift: 1.2 },
  head: { near: [48, 30], far: [34, 32], nh: 'open', fh: 'open', tilt: 6, nod: 0.8 },
  chin: { near: [50, 38.5], far: [40, 62], nh: 'rest', fh: 'rest', tilt: 5 },
  shrug: { near: [58, 62], far: [26, 62], nh: 'open', fh: 'open', tilt: 8, lift: 2.6, nod: 0.4 },
  wave: { near: [59, 33], far: [38, 74], nh: 'palm', fh: 'rest' },
  fist: { near: [59, 54], far: [38, 70], nh: 'fist', fh: 'rest', tilt: -4, lean: 2 },
  stop: { near: [68, 40], far: [38, 72], nh: 'palm', fh: 'rest', tilt: -2, nod: 0.3 },
  present: { near: [64, 61], far: [18, 61], nh: 'open', fh: 'open', lift: 0.6 },
  facepalm: { near: [47, 30], far: [38, 74], nh: 'open', fh: 'rest', tilt: 8, nod: 1.4 },
  tremble_hold: { near: [57, 31], far: [33, 34], nh: 'fist', fh: 'fist', tilt: -4 },
};
export const REST: Record<string, string> = { alif: 'clasp', sam: 'down' };

/** gestures: key poses relative to the stressed word. [dt, pose] with anticipation (a small pull-back) before the stroke. */
const GESTURES: Record<string, Array<[number, string]>> = {
  explain: [[-0.34, 'clasp'], [-0.04, 'open'], [0.5, 'open'], [0.95, 'rest']],
  point: [[-0.36, 'clasp'], [-0.04, 'point'], [0.55, 'point'], [1.0, 'rest']],
  count: [[-0.3, 'hold'], [-0.02, 'count'], [0.6, 'count'], [1.0, 'rest']],
  big: [[-0.36, 'open'], [-0.04, 'open2'], [0.55, 'open2'], [1.0, 'rest']],
  panic: [[-0.3, 'hold'], [-0.04, 'up'], [0.9, 'up'], [1.3, 'rest']],
  headhold: [[-0.3, 'hold'], [-0.04, 'head'], [1.1, 'head'], [1.5, 'rest']],
  fist: [[-0.32, 'hold'], [-0.04, 'fist'], [0.6, 'fist'], [1.0, 'rest']],
  stop: [[-0.3, 'hold'], [-0.04, 'stop'], [1.0, 'stop'], [1.4, 'rest']],
  think: [[-0.4, 'down'], [0, 'chin'], [1.0, 'chin'], [1.4, 'rest']],
  shrug: [[-0.34, 'hold'], [-0.05, 'shrug'], [0.7, 'shrug'], [1.1, 'rest']],
  present: [[-0.35, 'clasp'], [-0.04, 'present'], [0.7, 'present'], [1.1, 'rest']],
  facepalm: [[-0.3, 'hold'], [-0.04, 'facepalm'], [1.2, 'facepalm'], [1.6, 'rest']],
  wave: [[-0.3, 'hold'], [-0.04, 'wave'], [0.4, 'wave'], [0.8, 'rest']],
  hold: [[-0.3, 'down'], [0, 'hold'], [10, 'hold']],
};
const PERSONA: Record<string, { calm: string[]; strong: Record<string, string[]>; gapMin: number }> = {
  alif: { calm: ['explain', 'point', 'count'], strong: { sly: ['shrug'], worried: ['explain'], angry: ['fist'], happy: ['present'], relieved: ['present'], excited: ['present'], sad: ['think'] }, gapMin: 1.5 },
  sam: { calm: ['explain', 'big'], strong: { worried: ['panic', 'headhold'], panic: ['panic', 'headhold'], angry: ['fist'], happy: ['big', 'present'], excited: ['big', 'present'], cheer: ['big'], sly: ['shrug'], surprised: ['panic'], sad: ['headhold'], relieved: ['present'] }, gapMin: 1.1 },
  default: { calm: ['explain', 'point'], strong: { sly: ['shrug'], worried: ['panic'], angry: ['fist'], happy: ['big'], excited: ['big'] }, gapMin: 1.4 },
};

interface PKey { t: number; pose: string; tilt?: number }
export interface Act { t: number; who: string; expr?: string; dur?: number; gesture?: string; hold?: string; held?: string; keep?: boolean; look?: string }
export interface Seg { t0: number; t1: number; name: string; ri: number; ro: number; k?: number }

export class Actor {
  key: string; fig: any; x: number; y: number; dir: 1 | -1; s: number; pose: 'stand' | 'sit' | 'walk';
  segs: Seg[] = []; pulses: number[] = []; nods: number[] = []; pkeys: PKey[] = []; blinks: number[] = []; glances: Array<[number, number, number, number]> = [];
  speakLines: Line[] = []; rest: string; held = ''; heldAt: Array<[number, string, number?]> = []; alwaysUntil = 1e9; trembleSpans: Array<[number, number]> = [];
  sp = { nx: new Spring(70, 9), ny: new Spring(70, 9), fx: new Spring(70, 9), fy: new Spring(70, 9), tilt: new Spring(80, 10), lift: new Spring(90, 10), sway: new Spring(14, 5), nod: new Spring(120, 11) };
  simN = 0; alwaysHeld = ''; baseExpr = '';
  constructor(o: any) { Object.assign(this, o); this.rest = o.rest || REST[o.key] || 'down'; }

  // ---- pure functions of (quantised) time
  exprAt(t: number): Expr {
    let cur = EXPRESSIONS[this.baseExpr || 'neutral'] || EXPRESSIONS.neutral;
    for (const sg of this.segs) {
      const w = smooth(sg.t0, sg.t0 + sg.ri, t) * (1 - smooth(sg.t1, sg.t1 + sg.ro, t)) * (sg.k ?? 1);
      if (w > 0.001) cur = blendExpr(cur, EXPRESSIONS[sg.name] || EXPRESSIONS.neutral, w);
    }
    // brow lifts on stressed words
    let p = 0; for (const pt of this.pulses) { const u = t - pt; if (u >= 0 && u < 0.5) p = Math.max(p, Math.sin(Math.PI * Math.min(1, u / 0.5)) ** 0.8); }
    if (p > 0) cur = { ...cur, bL: cur.bL + 0.45 * p, bR: cur.bR + 0.45 * p };
    return cur;
  }
  blinkAt(t: number): number {
    for (const b of this.blinks) { const u = t - b; if (u >= 0 && u < 0.26) return [1, 0.45, 0.05, 0.05, 0.45, 1][Math.min(5, Math.floor(u * 24 / 1))] ?? 1; }
    return 1;
  }
  poseAt(t: number): { near: V2; far: V2; nh: string; fh: string; tilt: number; nod: number; lift: number; lean: number } {
    // interpolate between the surrounding pose keys
    const K = this.pkeys;
    const rest = POSES[this.rest] || POSES.down;
    const P = (n: string) => (n === 'rest' ? rest : POSES[n] || rest);
    let a: PoseDef = rest, b: PoseDef = rest, u = 0, ta = -1e9, tb = 1e9;
    for (let i = 0; i < K.length; i++) { if (K[i].t <= t) { a = P(K[i].pose); ta = K[i].t; if (K[i + 1]) { b = P(K[i + 1].pose); tb = K[i + 1].t; } else { b = a; tb = 1e9; } } }
    if (ta < -1e8 && K.length) { a = rest; b = P(K[0].pose); ta = K[0].t - 0.4; tb = K[0].t; }
    u = tb >= 1e9 ? 0 : smooth(ta, tb, t);
    const m = (p: V2, q: V2): V2 => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    return { near: m(a.near, b.near), far: m(a.far, b.far), nh: u > 0.5 ? b.nh : a.nh, fh: u > 0.5 ? b.fh : a.fh, tilt: lerp(a.tilt || 0, b.tilt || 0, u), nod: lerp(a.nod || 0, b.nod || 0, u), lift: lerp(a.lift || 0, b.lift || 0, u), lean: lerp(a.lean || 0, b.lean || 0, u) };
  }
  mouthAt(t: number): { shape: string; energy: number } {
    for (const L of this.speakLines) {
      if (t < L.start - 0.05 || t > L.end + 0.25) continue;
      let cur = 'A', en = 0.55;
      for (const c of L.cues) { if (c.t <= t) { cur = c.shape; en = c.s ? 1 : 0.6; } else break; }
      if (t > L.end + 0.05) cur = 'A';
      return { shape: cur, energy: en };
    }
    return { shape: 'A', energy: 0 };
  }
  lookAt(t: number): [number, number] {
    for (const [a, b, lx, ly] of this.glances) if (t >= a && t < b) { const k = Math.min(smooth(a, a + 0.12, t), 1 - smooth(b - 0.12, b, t)); return [lerp(0.5, lx, k), ly * k]; }
    return [0.5, 0];
  }
  nodAt(t: number): number { let n = 0; for (const nt of this.nods) { const u = t - nt; if (u >= 0 && u < 0.45) n = Math.max(n, Math.sin(Math.PI * u / 0.45) * 1.2); } return n; }
  swayTarget(t: number): number { return Math.sin(t * 0.37 + hash(this.key) % 7) * 0.9; }
  tremAt(t: number): number { for (const [a, b] of this.trembleSpans) if (t >= a - 0.2 && t <= b + 0.2) return smooth(a - 0.2, a + 0.2, t) * (1 - smooth(b, b + 0.2, t)); return 0; }
  heldAt_(t: number): string { let h = t < this.alwaysUntil ? this.alwaysHeld : ''; for (const [a, n, u] of this.heldAt) if (t >= a) h = (u !== undefined && t >= u) ? '' : n; return h; }   // props from acts auto-drop at [2]=until

  /** advance the follow-through springs by fixed 1/48 s steps up to time t (deterministic) */
  simTo(t: number) {
    const target = Math.round(t * 48);
    if (target < this.simN) this.simReset();
    while (this.simN < target) {
      const ts = onTwos(this.simN / 48);
      const p = this.poseAt(ts);
      const dt = 1 / 48;
      this.sp.nx.step(p.near[0], dt); this.sp.ny.step(p.near[1], dt); this.sp.fx.step(p.far[0], dt); this.sp.fy.step(p.far[1], dt);
      this.sp.tilt.step(p.tilt + this.exprTilt(ts), dt); this.sp.lift.step(p.lift, dt); this.sp.sway.step(this.swayTarget(ts), dt);
      this.sp.nod.step(p.nod + this.nodAt(ts), dt);
      this.simN++;
    }
  }
  exprTilt(t: number): number { const e = this.exprAt(t); return (e.skew > 0.5 ? 5 : 0) + (e.ang > 0.5 ? -3 : 0) + (e.ang < -0.5 ? -2 : 0) + e.happy * 2; }
  simReset() {
    const p = this.poseAt(0);
    this.sp.nx.reset(p.near[0]); this.sp.ny.reset(p.near[1]); this.sp.fx.reset(p.far[0]); this.sp.fy.reset(p.far[1]);
    this.sp.tilt.reset(0); this.sp.lift.reset(0); this.sp.sway.reset(0); this.sp.nod.reset(0); this.simN = 0;
  }

  state(t: number, tq: number, base: { x: number; y: number; dir: 1 | -1; s: number }): FigState {
    const p = this.poseAt(tq);
    const m = this.mouthAt(t);
    const e = this.exprAt(tq);
    const [lx, ly] = this.lookAt(tq);
    const trem = this.tremAt(tq);
    const ph = hash(this.key) % 5; const breathe = Math.sin(tq * 2 * Math.PI * 0.27 + ph) * 1.6; const bob = Math.sin(tq * 2 * Math.PI * 0.62 + ph * 1.7) * 0.28 + Math.sin(tq * 2 * Math.PI * 0.23 + ph) * 0.2;
    const tw = Math.sin(tq * 41) * 0.7 * trem;
    return {
      ...base, expr: e, tilt: this.sp.tilt.x, nod: this.sp.nod.x * 0.5 + bob, lookX: lx, lookY: ly,
      sway: this.sp.sway.x, lean: p.lean, shLift: this.sp.lift.x, breathe, trem,
      near: [this.sp.nx.x + tw, this.sp.ny.x], far: [this.sp.fx.x, this.sp.fy.x], nearHand: p.nh, farHand: p.fh,
      nearVel: [this.sp.nx.v, this.sp.ny.v], farVel: [this.sp.fx.v, this.sp.fy.v],
      mouth: m.shape, mouthOpen: m.energy, blink: this.blinkAt(tq),
      pose: this.pose, held: this.heldAt_(tq), heldRot: (this.heldAt_(tq) === 'letter' ? 8 + Math.sin(tq * 34) * 6 * trem : 0),
    };
  }
}

// ---------------------------------------------------------------- the director: builds the tracks
export function directCast(actors: Record<string, Actor>, lines: Line[], acts: Act[], dur: number, keepCast: Record<string, boolean> = {}) {
  const keys = Object.keys(actors);
  const R = seeded(77);
  for (const k of keys) { actors[k].speakLines = lines.filter((l) => l.speaker === k); }
  // blinks: seeded gaps, plus a blink at the end of each sentence/line
  for (const k of keys) {
    const A = actors[k], r = seeded(hash(k) + 5);
    let t = r(0.6, 2.2); while (t < dur) { A.blinks.push(+t.toFixed(3)); t += r(2.3, 4.8); }
    for (const l of lines) { A.blinks.push(l.end + 0.18); if (r() < 0.5) A.blinks.push(l.start - 0.05); }
    A.blinks.sort((a, b) => a - b);
  }
  const speakerKeys = (l: Line) => (l.speaker && actors[l.speaker] ? [l.speaker] : []);
  for (const l of lines) {
    const face = EMO_FACE[l.emotion] || 'neutral';
    const sk = speakerKeys(l)[0];
    if (sk) {
      const A = actors[sk];
      A.segs.push({ t0: l.start - 0.2, t1: l.end + 0.3, name: face, ri: 0.22, ro: 0.6, k: face === 'neutral' ? 1 : 1 });
      if (l.emotion === 'panic' || l.emotion === 'worried' || l.emotion === 'surprised') A.trembleSpans.push([l.start + 0.3, l.end]);
      // stress pulses: Rhubarb stressed cues else phrase starts
      const stress = l.cues.filter((c) => c.s).map((c) => c.t);
      const pts = stress.length ? stress : l.words.filter((w, i) => i === 0 || (w.t0 - l.words[i - 1].t1) > 0.18).map((w) => w.t0);
      for (const tt of pts) { A.pulses.push(tt); if (R() < 0.6) A.nods.push(tt + 0.02); }
      // beat gestures
      const pers = PERSONA[sk] || PERSONA.default;
      const strong = STRONG.has(l.emotion);
      let last = -9;
      const cand = pts.concat(l.words.filter((w) => /[0-9]|£|pounds|nine|hundred|exempt|never|always|only|free|must|stop/i.test(w.w)).map((w) => w.t0)).sort((a, b) => a - b);
      let n = 0;
      for (const tt of cand) {
        if (tt - last < pers.gapMin || tt > l.end - 0.35) continue;
        const pool = strong ? (pers.strong[l.emotion] || pers.calm) : pers.calm;
        const g = pool[Math.floor(R(0, pool.length - 0.001))];
        addGesture(A, g, tt); last = tt; n++;
      }
      // a line that ends sly gets the cheeky shrug on its last word
      if (l.emotion === 'sly' && !A.pkeys.some((p) => p.pose === 'shrug' && Math.abs(p.t - (l.end - 0.5)) < 0.8)) addGesture(A, 'shrug', Math.max(l.start + 0.6, l.end - 0.55));
      // glance away during the pause that follows (ma)
      if (l.pause >= 0.4 || true) { const g0 = l.end + 0.15; A.glances.push([g0, g0 + 0.7 + R(0, 0.4), -0.3, 0.6]); }
    }
    // listeners react (after hearing the first stressed word), reaction shot material
    const react = REACT[l.emotion] || 'neutral';
    for (const k of keys) {
      if (k === sk) continue;
      if (react !== 'neutral') {
        const dly = 0.55 + (hash(k + l.i) % 20) / 100;
        const A = actors[k];
        A.segs.push({ t0: l.start + dly, t1: l.end + 0.1, name: react, ri: 0.25, ro: 0.6, k: react === 'worried' && l.emotion === 'worried' ? 0.7 : 0.85 });
        A.nods.push(l.end - 0.1);
      } else if (sk) { actors[k].nods.push(l.start + 1.1, l.end - 0.2); }
    }
  }
  // spec acts: explicit expression / gesture / held prop changes
  for (const a of acts) {
    const A = actors[a.who]; if (!A) continue;
    if (a.expr) A.segs.push({ t0: a.t - 0.1, t1: a.t + (a.dur ?? 1.6), name: a.expr, ri: 0.2, ro: 0.5 });
    if (a.gesture) addGesture(A, a.gesture, a.t);
    if (a.held !== undefined) {   // a prop from an act drops 0.3 s after the line being spoken (or, if it is nearly over, the next one) ends, unless keep:true
      const nm = a.held === 'none' ? '' : a.held; const ln = lines.find((l) => l.end > a.t + 0.8);
      A.heldAt.push([a.t, nm, nm && !a.keep && ln ? ln.end + 0.3 : undefined]);
    }
    if (a.expr === 'worried' || a.expr === 'shocked') A.trembleSpans.push([a.t, a.t + (a.dur ?? 1.6)]);
  }
  // a cast-level held prop (scene start) drops when the second line starts, unless the cast entry has keep:true
  for (const k of keys) if (actors[k].alwaysHeld && !keepCast[k] && lines.length > 1) actors[k].alwaysUntil = lines[1].start;
  for (const k of keys) { actors[k].pkeys.sort((a, b) => a.t - b.t); actors[k].segs.sort((a, b) => a.t0 - b.t0); actors[k].heldAt.sort((a, b) => a[0] - b[0]); actors[k].simReset(); }
}

export function addGesture(A: Actor, name: string, at: number) {
  const g = GESTURES[name] || GESTURES.explain;
  const keys = g.map(([dt, pose]) => ({ t: at + dt, pose }));
  // drop anything that would overlap an existing gesture
  const t0 = keys[0].t - 0.1, t1 = keys[keys.length - 1].t + 0.1;
  if (A.pkeys.some((p) => p.t > t0 && p.t < t1)) return;
  A.pkeys.push(...keys);
}

// ---------------------------------------------------------------- shot planner (auto director) --------------------
export interface CamKey { t: number; shot: 'wide' | 'medium' | 'single' | 'close'; on: string | null; move: 'cut' | 'push' | 'pan' }
export function planCamera(lines: Line[], cast: string[], dur: number, acts: Act[], establish = true, fast = false): CamKey[] {
  const keys = planCamera0(lines, cast, dur, acts, establish);
  return fast ? fastSplit(keys, lines, cast, dur) : keys;
}

/** Gen Z pace: no shot longer than ~3.4 s; extra cuts land on phrase starts, rotate single / medium / close / over-the-shoulder, each with a zoom punch */
function fastSplit(keys: CamKey[], lines: Line[], cast: string[], dur: number, maxLen = 3.4): CamKey[] {
  const out: any[] = []; const cycle = ['single', 'medium', 'close', 'ots']; let ci = 0;
  const speakerAt = (t: number) => { const l = lines.find((x) => t >= x.start - 0.1 && t <= x.end + 0.3); return l && l.speaker && cast.includes(l.speaker) ? l.speaker : null; };
  const starts = lines.flatMap((l) => l.words.filter((w, j) => j > 0 && (w.t0 - l.words[j - 1].t1 > 0.1 || /[.,;!?]$/.test(l.words[j - 1].w))).map((w) => w.t0));
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i]; const end = keys[i + 1] ? keys[i + 1].t : dur; out.push(k); let t0 = k.t;
    while (end - t0 > maxLen + 0.9) {
      const c = starts.filter((t) => t > t0 + 1.7 && t < t0 + maxLen + 0.4); const ct = c.length ? c[Math.floor(c.length / 2)] : t0 + maxLen;
      const sp = speakerAt(ct + 0.2); let shot = cycle[ci++ % 4] as any; if (!sp && shot !== 'medium') shot = 'medium';
      if (out[out.length - 1].shot === shot && out[out.length - 1].on === (shot === 'medium' ? null : sp)) shot = shot === 'single' ? 'medium' : 'single';
      out.push({ t: ct, shot, on: shot === 'medium' ? null : sp, move: 'cut', punch: true }); t0 = ct;
    }
  }
  return out.sort((a, b) => a.t - b.t);
}

function planCamera0(lines: Line[], cast: string[], dur: number, acts: Act[], establish = true): CamKey[] {
  // the default shot is the medium two-shot; a wide is only used to establish a new location (first ~2 s)
  const out: CamKey[] = [{ t: 0, shot: establish ? 'wide' : 'medium', on: null, move: 'push' }];
  const hosts = cast.filter((k) => k === 'alif' || k === 'sam');
  const partner = (k: string) => cast.find((c) => c !== k) || k;
  let lastCut = 0, closeRun = 0;
  const push = (t: number, shot: CamKey['shot'], on: string | null, move: CamKey['move'] = 'cut') => {
    const prev = out[out.length - 1];
    if (t - prev.t < 1.25 && out.length > 1) return;
    if (prev.shot === shot && prev.on === on) return;
    out.push({ t, shot, on, move }); lastCut = t; closeRun = shot === 'close' ? closeRun + 1 : 0;
  };
  for (const l of lines) {
    const sk = l.speaker && cast.includes(l.speaker) ? l.speaker : null;
    const strong = STRONG.has(l.emotion);
    const len = l.end - l.start;
    if (!sk) {
      if (establish && out.length === 1 && l.end > 2.6) push(2.0, 'medium', null, 'pan');
      // narrator: establish or two-shot
      if (l.start > 1.8 || !establish) push(Math.max(l.start, establish ? 2.0 : 0), 'medium', null, 'pan');
      continue;
    }
    if (strong && closeRun < 2) {
      push(l.start + 0.25, 'close', sk);
      if (len > 4.2) push(l.start + len * 0.62, 'medium', null);
    } else if (len > 4.5) {
      push(l.start, 'medium', null);
      push(l.start + len * 0.45, 'single', sk, 'push');
    } else push(l.start, len > 2.2 ? 'single' : 'medium', len > 2.2 ? sk : null);
    // reaction shot on the listener
    const other = partner(sk);
    if (strong && other !== sk && len > 1.6 && l.pause >= 0.3 && closeRun < 3) push(Math.max(l.start + 0.4, l.end - 0.35), 'close', other);
    if (closeRun >= 2) closeRun = 0;
  }
  const last = lines[lines.length - 1];
  if (last) push(Math.max(last.end + 0.2, dur - 1.4), 'medium', null, 'push');
  return out;
}
