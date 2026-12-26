// main.ts: boots one scene page from window.__DATA (written by build_lineart.py) and exposes window.renderAt(t).
// renderAt is a pure function of t: figures run on twos, springs are fixed-step sims replayed from t=0 if time jumps back.
import { el, pen, f, onTwos, lerp, clamp, smooth, ease, easeOut, hash, seeded, W, H, PAPER, V2, env } from './core';
import * as P from './props';
import { svg, L, cam, camA, camB, splitLine, veilRect, uiCaps, uiCards, ui, fade, flash, fx, hblur, mount, scene } from './stage';
import { createFigure, EXPRESSIONS, FigState, setFigureClock } from './figure';
import { HOSTS, resolveLook, TAGS } from './cast';
import { Actor, directCast, planCamera, Line, Act, CamKey, STRONG } from './acting';
import { BgFigure, Cyclist, makeStander, BgSpec } from './extras';
import { gait } from './gait';
import { LOCATIONS, HERO_Y, HERO_S, Loc, OUTDOOR } from './locations';
import { createOverlays, Beat, CAP_BAND } from './overlays';

declare const gsap: any;
const D: any = (window as any).__DATA;
mount();
const warnings: string[] = []; const warn = (s: string) => { warnings.push(s); console.warn(s); };
(window as any).__WARN = warnings;
gsap.ticker.lagSmoothing(0);

// ---------------------------------------------------------------- location
const mk = LOCATIONS[D.location]; if (!mk) throw new Error('unknown location ' + D.location + ' (have: ' + Object.keys(LOCATIONS).join(', ') + ')');
const loc: Loc = mk({ gags: JSON.parse(JSON.stringify(D.gags || [])), seed: D.seed || 1, tod: D.tod || 'day', weather: D.weather || 'clear' });

// ---------------------------------------------------------------- cast
interface CastE { a: Actor; base: { x: number; y: number; dir: 1 | -1; s: number }; spec: any; moves: any[]; gt: any; nEnter: number }
const cast: Record<string, CastE> = {};
const castSpec: any[] = D.cast || [];
castSpec.forEach((c, i) => {
  const look = resolveLook(c.key, { ...(c.look || {}), ...(c.variant ? { variant: c.variant } : {}) });
  const fig = createFigure(L.fgActors, look);
  const others = castSpec.filter((o) => o !== c);
  const nearest = others.length ? others.reduce((a, b) => (Math.abs(a.x - c.x) < Math.abs(b.x - c.x) ? a : b)) : null;
  const dir: 1 | -1 = c.flip !== undefined ? (c.flip ? -1 : 1) : nearest ? (nearest.x >= c.x ? 1 : -1) : 1;
  const A = new Actor({ key: c.key, fig, x: c.x, y: c.y ?? HERO_Y, dir, s: c.s ?? HERO_S, pose: c.pose || 'stand', rest: c.rest });
  if (c.held) A.alwaysHeld = c.held; else if (look.held && !(c.key in HOSTS)) A.alwaysHeld = look.held;
  A.baseExpr = look.baseExpr || '';
  const gt = gait({ kind: 'walk', period: 1.0, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
  // enter / moves -> list of {t0,t1,x0,x1}
  const moves: any[] = []; let cx = c.x;
  const nEnter = c.enter ? 1 : 0;
  if (c.enter) { const x0 = c.enter.from === 'right' ? W + 120 : -120; const v = gt.speed * A.s * 0.9; const dur = Math.abs(c.x - x0) / v + 0.3; moves.push({ t0: c.enter.at ?? 0, t1: (c.enter.at ?? 0) + dur, x0, x1: c.x }); cx = x0; }
  (c.moves || []).forEach((m: any) => { const v = gt.speed * A.s * 0.9; const startX = moves.length ? moves[moves.length - 1].x1 : c.x; const dur = Math.abs(m.x - startX) / v + 0.3; moves.push({ t0: m.t, t1: m.t + dur, x0: startX, x1: m.x }); });
  cast[c.key] = { a: A, base: { x: cx, y: A.y, dir, s: A.s }, spec: c, moves, gt, nEnter };
});
// seats: anybody with pose "sit" gets a chair under them unless the location already draws a seat at that x
for (const k in cast) {
  const E = cast[k]; if (E.spec.hide || E.spec.pose !== 'sit' || E.spec.seat === false) continue;
  if ((loc.seats || []).some((sx) => Math.abs(sx - E.spec.x) < 45)) continue;
  const cg = el('g', {}); L.fgActors.insertBefore(cg, L.fgActors.firstChild);
  P.chair(cg, E.base.x, E.base.y, E.base.dir, E.base.s * (E.a.fig.look.hgt ?? 1));
}
// birds (outdoors, default on) and wind
env.wind = D.wind ? 1 : 0;
const extraProps: P.Prop[] = [];
if (OUTDOOR.includes(D.location) && D.birds !== false) extraProps.push(P.birds(L.mid, D.seed || 1));
const actors: Record<string, Actor> = {}; for (const k in cast) actors[k] = cast[k].a;
const lines: Line[] = D.lines;
const acts: Act[] = D.acts || [];
const keepCast: Record<string, boolean> = {}; castSpec.forEach((c) => { keepCast[c.key] = !!c.keep || !c.held; });   // only a cast-level `held` auto-drops; a held that comes from the character look stays
directCast(actors, lines, acts, D.dur, keepCast);
for (const k in cast) { if (cast[k].spec.hide) continue; }

// ---------------------------------------------------------------- background: depth lanes, never crossing the cast
const zones: Array<[number, number]> = Object.values(cast).filter((c) => !c.spec.hide).map((c) => [c.spec.x - 72, c.spec.x + 72] as [number, number]).concat((D.keepOut || []) as any);
const bg: Array<{ draw: (t: number, tq: number) => void; y: number; g: any; x?: number }> = [];
const crowdMode = D.crowd || 'normal';
let specs: BgSpec[] = (crowdMode === 'none' ? [] : loc.crowd.filter((_, i) => crowdMode !== 'light' || i % 2 === 0)).concat(D.extras || []);
if (D.replaceCrowd) specs = D.extras || [];
specs.forEach((sp: BgSpec, i: number) => {
  try {
    if (sp.kind === 'walker') { const b = new BgFigure(L.bgActors, sp, loc.lanes, zones, i); bg.push({ draw: (t, tq) => b.draw(t, tq), y: b.y, g: b.g }); }
    else if (sp.kind === 'cyclist') { const c = new Cyclist(L.bgActors, sp, loc.lanes, zones, i); bg.push({ draw: (t, tq) => c.draw(t, tq), y: c.y, g: c.g }); }
    else { const A = makeStander(L.bgActors, sp, loc.lanes, i); const lane = loc.lanes[sp.lane || 'mid']; const y = A.y; bg.push({ draw: (t, tq) => { A.simTo(tq); setFigureClock(tq); A.fig.draw(A.state(t, tq, { x: A.x, y: A.y, dir: A.dir, s: A.s })); }, y, g: A.fig.g }); }
  } catch (e: any) { warn('extra failed: ' + e.message); }
});
loc.sortables.forEach((s) => bg.push({ draw() {}, y: s.y, g: s.g }));

// ---------------------------------------------------------------- overlays, captions, badge
const beats: Beat[] = (D.beats || []).map((b: any) => ({ ...b, until: b.until ?? 1e9 }));
let ov: any;
const tagOf = (l: Line) => ({ name: l.name || 'NARRATOR', col: TAGS[l.speaker || 'narrator'] || '#8a8f98' });
interface Chunk { t0: number; t1: number; words: any[]; line: Line }
const chunks: Chunk[] = [];
for (const l of lines) {
  let cur: any[] = [];
  const flush = () => { if (cur.length) { chunks.push({ t0: cur[0].t0 - 0.05, t1: cur[cur.length - 1].t1 + 0.28, words: cur, line: l }); cur = []; } };
  l.words.forEach((w, i) => { cur.push(w); const punct = /[.!?;:,]$/.test(w.w); if ((punct && cur.length >= 3) || cur.length >= 6 || /[.!?]$/.test(w.w)) flush(); });
  flush();
}
for (let i = 0; i < chunks.length - 1; i++) chunks[i].t1 = Math.min(chunks[i].t1, chunks[i + 1].t0 - 0.02 > chunks[i].t0 ? Math.max(chunks[i].t1, chunks[i].t0 + 0.2) : chunks[i].t1);
const capG = el('g', { opacity: 0 }, uiCaps);
const capText = el('text', { x: 480, y: 506, 'font-size': 27, 'text-anchor': 'middle', 'font-family': 'Kalam, "Patrick Hand", sans-serif', 'font-weight': 700, fill: '#1c1c1c', stroke: PAPER, 'stroke-width': 6, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, capG);
const tagG = el('g', { opacity: 0 }, uiCaps);
const tagBg = el('rect', { x: 0, y: 0, height: 17, rx: 8.5, fill: '#fdfcf8', stroke: '#1c1c1c', 'stroke-width': 1 }, tagG);
const tagDot = el('circle', { cy: 8.5, r: 4, fill: '#888' }, tagG); const tagTx = el('text', { y: 12.5, 'font-size': 11, 'font-family': 'Kalam, sans-serif', 'font-weight': 700, fill: '#1c1c1c', 'letter-spacing': 1 }, tagG);
let lastChunk = -2, lastHi = -2;
const tspans: any[] = [];
const setCaption = (t: number) => {
  const i = chunks.findIndex((c) => t >= c.t0 && t < c.t1);
  if (i !== lastChunk) {
    lastChunk = i; lastHi = -2; capText.textContent = ''; tspans.length = 0;
    if (i < 0) { capG.setAttribute('opacity', '0'); tagG.setAttribute('opacity', '0'); return; }
    const c = chunks[i];
    c.words.forEach((w, k) => { const ts = el('tspan', {}, capText); ts.textContent = (k ? ' ' : '') + w.w; tspans.push(ts); });
    capG.setAttribute('opacity', '1');
    const tg = tagOf(c.line); tagTx.textContent = tg.name; tagDot.setAttribute('fill', tg.col);
    const tw_ = tg.name.length * 8.4 + 28; tagBg.setAttribute('width', String(tw_)); tagDot.setAttribute('cx', '11'); tagTx.setAttribute('x', '20'); tagG.setAttribute('transform', `translate(${480 - tw_ / 2} 458)`); tagG.setAttribute('opacity', '1');
  }
  if (i >= 0) { const c = chunks[i]; let hh = -1; c.words.forEach((w, k) => { if (w.t0 <= t + 0.02) hh = k; }); if (hh !== lastHi) { lastHi = hh; tspans.forEach((ts, k) => { ts.setAttribute('fill', k === hh ? '#d4552b' : '#1c1c1c'); }); } }
};
if (D.badge) {
  const g = el('g', { transform: 'translate(18 16)' }, ui); el('path', { d: 'M0 0 L150 0 L150 22 L0 22Z', fill: '#fff', stroke: '#1c1c1c', 'stroke-width': 1.2 }, g);
  el('rect', { x: 0, y: 0, width: 22, height: 22, fill: '#1c1c1c' }, g); const t1 = el('text', { x: 11, y: 16, 'font-size': 12, fill: '#fff', 'text-anchor': 'middle', 'font-family': 'Kalam, sans-serif', 'font-weight': 700 }, g); t1.textContent = 'i';
  const t2 = el('text', { x: 28, y: 15.5, 'font-size': 11, fill: '#1c1c1c', 'font-family': 'Kalam, sans-serif', 'font-weight': 700 }, g); t2.textContent = 'Info as of ' + (D.month || '');
}
// tone for time of day
const TONES: Record<string, number[]> = { day: [255, 255, 255, 0], golden: [255, 170, 90, 0.22], night: [25, 40, 95, 0.42], cold: [110, 140, 230, 0.3], warm: [255, 190, 120, 0.2] };
const toneRect = el('rect', { x: 0, y: 0, width: W, height: H, fill: 'rgba(255,255,255,0)', style: 'mix-blend-mode:multiply;pointer-events:none' }); svg.insertBefore(toneRect, ui);
const toneKeys: Array<{ t: number; tod: string }> = [{ t: -1, tod: D.tod || 'day' }].concat((D.tones || []).slice().sort((a: any, b: any) => a.t - b.t));   // mid-scene light changes (warm -> cold ...)
const toneAt = (t: number) => { let i = 0; for (let j = 0; j < toneKeys.length; j++) if (toneKeys[j].t <= t) i = j; const a = TONES[toneKeys[Math.max(0, i - 1)].tod] || TONES.day, b = TONES[toneKeys[i].tod] || TONES.day; const u = i === 0 ? 1 : clamp((t - toneKeys[i].t) / 0.8, 0, 1); const m = a.map((v, k) => lerp(v, b[k], u)); return `rgba(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])},${m[3].toFixed(3)})`; };
if (D.tod === 'night' && D.glow) { const gl = el('radialGradient', { id: 'glow' }, svg.querySelector('defs')); el('stop', { offset: 0, 'stop-color': '#9ec8ff', 'stop-opacity': 0.55 }, gl); el('stop', { offset: 1, 'stop-color': '#9ec8ff', 'stop-opacity': 0 }, gl); const r = el('ellipse', { cx: D.glow[0], cy: D.glow[1], rx: 200, ry: 150, fill: 'url(#glow)', style: 'mix-blend-mode:screen;pointer-events:none' }); svg.insertBefore(r, ui); }

// ---------------------------------------------------------------- camera
const headY = (c: CastE) => c.base.y + c.base.s * (31.4 - 120) + (c.spec.pose === 'sit' ? 16 * c.base.s : 0);
const visible = Object.values(cast).filter((c) => !c.spec.hide);
// the x an actor stands at right now (the same maths the figure is drawn with); the camera ignores the walk-in so framing before an entrance stays as authored
const xAt = (E: CastE, tq: number, fromEnter = true) => { const mv = fromEnter ? E.moves : E.moves.slice(E.nEnter); let x = fromEnter ? E.base.x : E.spec.x; for (const m of mv) { if (tq < m.t0) break; const u = clamp((tq - m.t0) / (m.t1 - m.t0), 0, 1); x = lerp(m.x0, m.x1, ease(u)); } return x; };
const camX = (E: CastE, t: number) => xAt(E, t, false);
const camTarget = (k: CamKey, t: number): { cx: number; cy: number; z: number; B?: any } => {
  const on = k.on && typeof k.on === 'string' && cast[k.on] ? cast[k.on] : null;
  if ((k as any).shot === 'split') { const on2: string[] = (k as any).on || []; const a = camTarget({ ...k, shot: 'single', on: on2[0] } as any, t), bb = camTarget({ ...k, shot: 'single', on: on2[1] } as any, t); return { ...a, z: 1.55, B: { ...bb, z: 1.55 } } as any; }
  if (typeof k.on === 'object' && k.on) { const o: any = k.on; return { cx: o.x, cy: o.y, z: o.z ?? 2.5 }; }
  if (k.shot === 'wide' || visible.length === 0) return { cx: 480, cy: 270, z: D.wideZoom ?? 0.9 };
  const xs = visible.map((c) => camX(c, t)); const mid = (Math.min(...xs) + Math.max(...xs)) / 2, span = Math.max(...xs) - Math.min(...xs);
  if (k.shot === 'medium' || (!on && k.shot !== 'wide')) {
    const z = clamp(W * 0.8 / (span + 220), 1.0, 1.06); let cx = mid;
    if (on && !on.spec.hide) { const lim = W / 2 / z - 110, ox = camX(on, t); cx = clamp(cx, ox - lim, ox + lim); }   // a medium on one actor never lets that actor walk out of frame
    return { cx, cy: 292, z };
  }
  const dir = on!.base.dir, ox = camX(on!, t);
  if (k.shot === 'single') return { cx: ox + dir * 24, cy: 318, z: 1.8 };
  if (k.shot === 'ots') { const partner = visible.find((c) => c !== on); const px = partner ? camX(partner, t) : ox; const lim = W / 2 / 2.7 - 80; return { cx: clamp(ox * 0.4 + px * 0.6, ox - lim, ox + lim), cy: headY(on!) + 30, z: 2.7 }; }   // over-the-shoulder, but the target actor always stays in frame
  return { cx: ox + dir * 6, cy: headY(on!) + 22, z: D.closeZoom ?? 3.5 };    // close
};
const camKeys: CamKey[] = (D.camera && D.camera.length ? D.camera : planCamera(lines, visible.map((c) => c.a.key), D.dur, acts, D.fadeIn !== false, D.pace === 'fast')) as CamKey[];
camKeys.sort((a, b) => a.t - b.t);
(window as any).__CAMERA = camKeys;
const freezes: Array<{ t: number; dur: number }> = D.freezes || [];
const punches: Array<{ t: number; amt: number }> = (D.punches || []).concat(camKeys.filter((k: any) => k.punch && k.t > 0.05).map((k: any) => ({ t: k.t, amt: 0.13 })));
// follow-cam: the framing x chases the (moving) target with a critically damped spring (omega 14 -> ~0.14 s lag), replayed on a fixed grid from the shot's cut so renderAt stays a pure function of t
const FDT = 1 / 120, OMEGA = 14; const followCache = new Map<string, { x: number[]; v: number[] }>();
const follow = (id: string, t0: number, t: number, raw: (t: number) => number): number => {
  if (t <= t0) return raw(t);
  let c = followCache.get(id); if (!c) { c = { x: [raw(t0)], v: [(raw(t0 + 0.02) - raw(t0)) / 0.02] }; followCache.set(id, c); }
  const n = (t - t0) / FDT, ni = Math.ceil(n);
  while (c.x.length - 1 < ni) { const j = c.x.length; const x = c.x[j - 1], v = c.v[j - 1]; const nv = v + (OMEGA * OMEGA * (raw(t0 + j * FDT) - x) - 2 * OMEGA * v) * FDT; c.v.push(nv); c.x.push(x + nv * FDT); }
  const i0 = Math.floor(n); return lerp(c.x[i0], c.x[Math.min(c.x.length - 1, i0 + 1)], n - i0);
};
const camTargetF = (i: number, t: number) => {
  const k = camKeys[i]; const tg: any = camTarget(k, t);
  if (typeof k.on === 'object' && k.on && !Array.isArray(k.on)) return tg;
  tg.cx = follow(i + 'a', k.t, t, (tt) => camTarget(k, tt).cx);
  if (tg.B) tg.B = { ...tg.B, cx: follow(i + 'b', k.t, t, (tt) => (camTarget(k, tt) as any).B.cx) };
  return tg;
};
const camBase = (t: number) => {
  let i = 0; for (let j = 0; j < camKeys.length; j++) if (camKeys[j].t <= t + 1e-6) i = j;
  const k = camKeys[i], tg = camTargetF(i, t); const end = camKeys[i + 1] ? camKeys[i + 1].t : D.dur; const u = clamp((t - k.t) / Math.max(0.1, end - k.t), 0, 1);
  let { cx, cy, z } = tg;
  if (k.move === 'pan' && i > 0) { const pv = camTargetF(i - 1, t); const e = ease(clamp((t - k.t) / 0.9, 0, 1)); cx = lerp(pv.cx, cx, e); cy = lerp(pv.cy, cy, e); z = lerp(pv.z, z, e); }
  const dr = (k as any).drift as number[] | undefined;
  if (dr) { cx += dr[0] * u; cy += dr[1] * u; z *= 1 + dr[2] * u; }
  else if (k.move === 'push') z *= 1 + 0.06 * u;
  else if ((k.move as string) === 'pull') z *= 1 - 0.04 * u;
  else if ((k.move as string) === 'crane') { cy -= 30 * u; z *= 1 - 0.03 * u; }
  else if ((k.move as string) !== 'static') z *= 1 + 0.035 * u;                    // every shot gets a subtle slow push-in
  const tt = t;                                                                    // tiny handheld drift so the frame never freezes
  cx += Math.sin(tt * 0.55) * 1.6 / z; cy += Math.cos(tt * 0.41) * 1.1 / z;
  return { cx, cy, z, shot: k.shot, B: (tg as any).B };
};

// Gen Z moves layered on the base camera: zoom punches and whip pans (blur streak + sideways slide into the cut)
const camAt = (t: number) => {
  const r: any = camBase(t); r.blur = 0;
  for (let i = 1; i < camKeys.length; i++) {
    const k: any = camKeys[i]; if (!k.whip) continue; const a = k.t - 0.2, b = k.t + 0.14; const sg = k.whip === -1 ? -1 : 1;
    if (t >= a && t < b) { if (t < k.t) { const e = Math.pow((t - a) / 0.2, 2); r.cx += sg * e * W * 0.9 / r.z; } else { const e = 1 - easeOut((t - k.t) / 0.14); r.cx -= sg * e * W * 0.9 / r.z; } r.blur = 18 * Math.sin(Math.PI * (t - a) / (b - a)); }
  }
  for (const p of punches) { const u = (t - p.t) / 0.34; if (u >= 0 && u < 1) r.z *= 1 + p.amt * (1 - easeOut(u)); }
  return r;
};
(window as any).__screenOf = (key: string, t: number) => { const E = cast[key]; if (!E) return null; const c = camAt(ft(t)); return [W / 2 + (xAt(E, onTwos(ft(t))) - c.cx) * c.z, H / 2 + (headY(E) - 10 * E.base.s - c.cy) * c.z]; };    // just above the head, so arrows never cross a face

// overlays avoid the faces of the cast (screen rects at time t) as well as each other's text and the caption band
const ft = (rt: number) => { const fr = freezes.find((q) => rt >= q.t && rt < q.t + q.dur); return fr ? fr.t : rt; };    // the world time behind screen time rt (freeze frames)
const faceRects = (rt: number): number[][] => {   // head (+ hair) plus a 20% margin, in screen space, following the camera and the actors' walks
  const t = ft(rt), c = camAt(t), tq = onTwos(t); const out: number[][] = [];
  for (const E of visible) { const sx = (c.shot === 'split' ? W / 4 : W / 2) + (xAt(E, tq) - c.cx) * c.z, sy = H / 2 + (headY(E) - c.cy) * c.z, h = 8.5 * E.base.s * c.z * 1.2; out.push([sx - h, sy - h, sx + h, sy + h]); if (c.shot === 'split' && c.B) { const sxb = W * 0.75 + (xAt(E, tq) - c.B.cx) * c.B.z, syb = H / 2 + (headY(E) - c.B.cy) * c.B.z, hb = 8.5 * E.base.s * c.B.z * 1.2; out.push([sxb - hb, syb - hb, sxb + hb, syb + hb]); } }
  return out;
};
ov = createOverlays(beats, warn, faceRects, (k, t) => (window as any).__screenOf(k, t), D.dur);
(window as any).__faces = faceRects; (window as any).__uiCards = uiCards;

// ---------------------------------------------------------------- the frame function
const gt = gait({ kind: 'walk', period: 1.0, thigh: 24.2, shin: 24.2, stride: 24, ankleY: 118.4 });
const swingArm = (a: number): V2 => { const r = a * Math.PI / 180; return [41 + 31 * Math.sin(r), 46 + 31 * Math.cos(r)]; };
let lastOrder = '';
const sortLayer = (layer: any, items: Array<{ y: number; g: any }>) => { const key = items.slice().sort((a, b) => a.y - b.y).map((i) => i.g.__id ?? (i.g.__id = Math.random())).join(','); if (key !== lastOrder + layer.id) { items.slice().sort((a, b) => a.y - b.y).forEach((i) => layer.appendChild(i.g)); } };
const bgOrder = bg.slice().sort((a, b) => a.y - b.y); bgOrder.forEach((b) => L.bgActors.appendChild(b.g));
const CAMEO: Record<string, number> = { wide: 0, medium: 0.04, single: 0.14, ots: 0.2, close: 0.32 };

let lastTq = -1;
(window as any).renderAt = (rt: number) => {
  const fr = freezes.find((q) => rt >= q.t && rt < q.t + q.dur);          // freeze frame: the world holds, voice, captions and overlays carry on
  const t = fr ? fr.t : rt;
  const tq = onTwos(t);
  setFigureClock(tq);
  // camera (ones: smooth moves)
  const c = camAt(t);
  svg.style.setProperty('--k', f(Math.pow(c.z, -0.55)));
  if (c.shot === 'split' && c.B) {                           // split screen: two cameras on one world (left / right halves)
    camA.setAttribute('transform', `translate(${W / 4} ${H / 2}) scale(${f(c.z)}) translate(${f(-c.cx)} ${f(-c.cy)})`); camA.setAttribute('clip-path', 'url(#clipL)');
    camB.setAttribute('transform', `translate(${W * 0.75} ${H / 2}) scale(${f(c.B.z)}) translate(${f(-c.B.cx)} ${f(-c.B.cy)})`); camB.setAttribute('clip-path', 'url(#clipR)'); camB.style.display = ''; splitLine.setAttribute('opacity', '1');
  } else { camA.setAttribute('transform', `translate(${W / 2} ${H / 2}) scale(${f(c.z)}) translate(${f(-c.cx)} ${f(-c.cy)})`); camA.removeAttribute('clip-path'); camB.style.display = 'none'; splitLine.setAttribute('opacity', '0'); }
  toneRect.setAttribute('fill', toneAt(rt));
  veilRect.setAttribute('opacity', String(CAMEO[c.shot] ?? 0));
  const wd = (Math.sin(t * 0.8) * 0.4 + 0.3) * (env.wind ? 2.4 : 1) + (env.wind ? Math.sin(t * 1.9) * 0.25 : 0);
  loc.draw(t, wd); extraProps.forEach((p) => p.draw(t, wd));
  for (const k in cast) {
    const E = cast[k]; if (E.spec.hide) { E.a.fig.g.setAttribute('opacity', 0); continue; }
    E.a.simTo(tq);
    let base = E.base, st: FigState;
    const mv = E.moves.find((m) => tq >= m.t0 && tq <= m.t1), done = E.moves.filter((m) => tq > m.t1);
    if (E.moves.length) {
      let x = E.base.x; for (const m of E.moves) { if (tq < m.t0) break; const u = clamp((tq - m.t0) / (m.t1 - m.t0), 0, 1); x = lerp(m.x0, m.x1, ease(u)); }
      const m = mv; base = { ...E.base, x, dir: (mv ? (mv.x1 >= mv.x0 ? 1 : -1) : E.base.dir) as 1 | -1 };
      if (!mv && done.length) base.dir = E.base.dir;
      if (mv) { const dist = Math.abs(x - mv.x0); const phase = dist / ((gt.stride / gt.duty) * E.base.s); const go = Math.min(1, (tq - mv.t0) / 0.3, (mv.t1 - tq) / 0.3);
        st = E.a.state(t, tq, base); st.pose = 'walk'; st.walk = gt.pose(phase, clamp(go, 0, 1)); const sw = Math.sin(phase * Math.PI * 2) * clamp(go, 0, 1); st.near = E.a.heldAt_(tq) ? [56, 57] : swingArm(-sw * 30); st.far = swingArm(sw * 30); st.nearHand = 'rest'; st.farHand = 'rest'; st.lean = 2; E.a.fig.draw(st); continue; }
    }
    st = E.a.state(t, tq, base); E.a.fig.draw(st);
  }
  const tight = c.z >= 1.6;                                   // single / ots / close: background folk are culled so nobody huge blocks a speaker
  for (const b of bg) { if (tight) { b.g.setAttribute('opacity', '0'); continue; } b.g.setAttribute('opacity', '1'); b.draw(t, tq); }
  if (tq !== lastTq) { lastTq = tq; }
  ov.update(rt); setCaption(rt);
  fx.style.filter = fr ? 'grayscale(0.85) contrast(1.12)' : '';
  if (c.blur > 0.4) { hblur.setAttribute('stdDeviation', `${f(c.blur)} 0`); fx.setAttribute('filter', 'url(#hblur)'); } else fx.removeAttribute('filter');
  flash.setAttribute('opacity', f(fr ? 0.5 * (1 - clamp((rt - fr.t) / 0.14, 0, 1)) : 0));
  fade.setAttribute('opacity', f(Math.max(D.fadeIn === false ? 0 : 1 - rt / 0.35, D.fadeOut === false ? 0 : (rt - (D.dur - 0.35)) / 0.35, 0)));
};
(window as any).DUR = D.dur;
(window as any).READY = true;
document.fonts.ready.then(() => ((window as any).FONTS = true));
