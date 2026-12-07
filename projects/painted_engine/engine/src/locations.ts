// locations.ts: the ink locations library. FULL: campus_quad, lecture_hall, kitchen, high_street.
// STUBS (a shared room/street base with different props + 3 life details each): student_house, student_house_street,
// council_office, library, job_fair, cafe_workplace, bus_stop, bedroom_laptop, bank, doorstep.
// Every location: depth lanes (far, mid; the cast stand in the foreground lane at HERO_Y), a default background crowd,
// three funny life details ("gags") and an ambience tag for the audio step.
import { el, pen, shape, paint, blot, setD, setA, f, wash, mixHex, PS, PD, W, H, seeded, lerp, smooth, clamp, V2, PAPER, env } from './core';
import { L, defs } from './stage';
import * as P from './props';
import { label, box, rectD, Prop } from './props';
import type { BgSpec, Lane } from './extras';
import { jungleGarden } from './jungle';

export const HERO_Y = 468, HERO_S = 2.55;
export interface Loc {
  name: string; stub: boolean; lanes: Record<string, Lane>; horizon: number; crowd: BgSpec[]; props: Prop[];
  ambience: string; gagSlots: Record<string, any>; sortables: Array<{ g: any; y: number }>; sitY?: number; tod?: string; seats?: number[];   // seats: x of seats the location already draws (benches) so a sitting actor there gets no extra chair
 
  draw(t: number, wd: number): void;
}
export type Opts = { gags: any[]; seed: number; tod: string; weather: string };
export const laneS = (y: number, horizon: number) => HERO_S * (y - horizon) / (HERO_Y - horizon);
/** a person's height (feet to head top) on the lane at screen y, in world units */
export const personH = (y: number, horizon: number) => 104 * laneS(y, horizon);
const mkLanes = (horizon: number, far: number, mid: number): Record<string, Lane> => ({ far: { y: far, s: laneS(far, horizon) }, mid: { y: mid, s: laneS(mid, horizon) } });

// ---------------------------------------------------------------- gag registry (generic life details)
type GagB = (g: any, o: any, loc: Loc) => Prop | null;
export const GAGS: Record<string, GagB> = {
  cat: (g, o) => P.cat(g, o.x, o.y, o.s ?? 1, true),
  cat_awake: (g, o) => P.cat(g, o.x, o.y, o.s ?? 1, false),
  plant: (g, o) => P.plant(g, o.x, o.y, o.s ?? 1),
  clock: (g, o) => P.clock(g, o.x, o.y, o.r ?? 11, o.stuck),
  clock_tea: (g, o) => P.clock(g, o.x, o.y, o.r ?? 11, 'TEA'),
  kettle: (g, o) => P.kettle(g, o.x, o.y),
  toaster: (g, o) => P.toaster(g, o.x, o.y),
  notes: (g, o) => P.noteBoard(g, o.x, o.y, o.w ?? 70, o.h ?? 50, o.notes),
  sandwich_board: (g, o) => P.sandwichBoard(g, o.x, o.y, o.text ?? ['SALE!', 'everything', 'must go']),
  dog: (g, o) => P.dog(g, o.x, o.y, o.s ?? 1, o.dir ?? 1),
  pigeon: (g, o) => P.bird(g, o.x, o.y, o.s ?? 1, o.dir ?? 1, o.seed ?? 3, 'peck'),
  pigeons: (g, o) => { const bs = [0, 1, 2].map((i) => P.bird(g, o.x + i * 26, o.y + (i % 2) * 4, o.s ?? 1, i % 2 ? 1 : -1, i + 2, 'peck')); return { draw: (t, w) => bs.forEach((b) => b.draw(t, w)) }; },
  sleeper_zzz: (g, o) => P.zzz(g, o.x, o.y),
  bus: (g, o, loc) => P.bus(g, o.y ?? 400, o.dur ?? 26, personH(o.y ?? 400, loc.horizon) / 30),   // bus = 1.6 persons tall (48 units)
  steam: (g, o) => P.steam(g, o.x, o.y, 3, o.s ?? 1),
  squirrel: (g, o) => squirrel(g, o.x, o.y, o.s ?? 1),
  frisbee: (g, o) => frisbee(g, o.x, o.y),
  banana_mark: (g, o) => { const p = paint(g, '#f2d24a', PD * 1.2); setD(p, `M${o.x} ${o.y} q8 -2 14 -10 q-2 8 -14 12Z`); return { draw() {} }; },
  fishbowl: (g, o) => fishbowl(g, o.x, o.y),
  party_hat: (g, o) => { const p = paint(g, '#e6853a', PD * 1.2); setD(p, `M${o.x - 5} ${o.y} L${o.x} ${o.y - 12} L${o.x + 5} ${o.y}Z`); el('circle', { cx: o.x, cy: o.y - 13, r: 1.6, fill: '#c4574f' }, g); return { draw() {} }; },
};

const T = (g: any, str: string, x: number, y: number, size: number, col = '#1c1c1c', anchor = 'middle') => label(g, str, x, y, size, 700, col, anchor);
Object.assign(GAGS, {
  letterbox_pigeon: (g, o) => { const b = P.bird(g, o.x, o.y, o.s ?? 0.55, 1, 5, 'sit'); return { draw: (t, w) => { const k = Math.max(0, Math.sin(t * 1.4)); b.draw(t, w); } }; },
  doormat: (g, o) => { box(g, o.x - 50, o.y - 12, o.x + 50, o.y, '#8a6a4a', 0.6, PS); T(g, 'Welcome (probably)', o.x, o.y - 4, 6.4, '#fffbec'); return { draw() {} }; },
  cat_window: (g, o) => P.cat(g, o.x, o.y, o.s ?? 0.9, true),
  frosted_shadow: (g, o) => { const sh = paint(g, '#4a5560', 0); sh.setAttribute('opacity', '0.55'); return { draw(t) { const x = o.x + Math.sin(t * 0.7) * 4, y = o.y + Math.sin(t * 1.3) * 1.2; setD(sh, `M${f(x - 14)} ${f(o.y + 56)} Q${f(x - 15)} ${f(y + 8)} ${f(x - 6)} ${f(y + 4)} Q${f(x - 10)} ${f(y - 6)} ${f(x)} ${f(y - 8)} Q${f(x + 10)} ${f(y - 6)} ${f(x + 6)} ${f(y + 4)} Q${f(x + 15)} ${f(y + 8)} ${f(x + 14)} ${f(o.y + 56)}Z`); } }; },
  shoe_lonely: (g, o) => { const a = blot(g); setD(a, `M${o.x} ${o.y} l16 0 q5 0 5 -5 l-5 -3 l-8 -9 l-8 3Z`); return { draw() {} }; },
  post_pile: (g, o) => { for (let i = 0; i < 5; i++) { const c = paint(g, ['#fffdf4', '#f4e4c4', '#cfe0f0', '#fffdf4', '#e8c9c0'][i], PD); setD(c, `M${o.x + i * 4 - 14} ${o.y} l22 ${-i * 0.6 - 1} l1 -10 l-22 1Z`); } return { draw() {} }; },
  forms_stack: (g, o) => { const st = pen(g, PS); const bx = box(g, o.x - 16, o.y - 40, o.x + 16, o.y, '#e8dfc4', 0.6); let d = ''; for (let i = 1; i < 8; i++) d += `M${o.x - 16} ${o.y - i * 5} l32 0 `; pen(g, PD).setAttribute('d', d); return { draw(t) { bx.setAttribute('transform', `rotate(${f(Math.sin(t * 0.8) * 1.0)} ${o.x} ${o.y})`); } }; },
  number_display: (g, o) => { box(g, o.x - 42, o.y - 22, o.x + 42, o.y + 12, '#26302c', 0.85, PS * 1.2); T(g, 'NOW SERVING', o.x, o.y - 12, 6, '#c9e7c0'); const n = T(g, '0041', o.x, o.y + 6, 15, '#e0a43e'); return { draw(t) { n.textContent = String(41 + Math.floor(t / 7)).padStart(4, '0'); } }; },
  plant_label: (g, o) => { const p = P.plant(g, o.x, o.y, o.s ?? 1.3); const lab = paint(g, '#fff1a8', PD); setD(lab, rectD(o.x - 20, o.y + 3, o.x + 20, o.y + 13)); T(g, 'Council property', o.x, o.y + 10.4, 5.2); return p; },
  basket_cat: (g, o) => { const bk = paint(g, '#c9a77c', PS); setD(bk, `M${o.x - 18} ${o.y - 18} L${o.x + 18} ${o.y - 18} L${o.x + 14} ${o.y} L${o.x - 14} ${o.y}Z`); pen(g, PD).setAttribute('d', `M${o.x - 16} ${o.y - 12} l32 0 M${o.x - 15} ${o.y - 6} l30 0`); const c = P.cat(g, o.x, o.y - 17, 0.8, true); return { draw: (t, w) => c.draw(t, w) }; },
  pizza_tower: (g, o) => { for (let i = 0; i < 5; i++) { const b = paint(g, '#e8dfc4', PD); setD(b, rectD(o.x - 14 + (i % 2) * 2, o.y - 5 * (i + 1), o.x + 14 + (i % 2) * 2, o.y - 5 * i)); } return { draw() {} }; },
  tv_static: (g, o) => { box(g, o.x - 52, o.y - 60, o.x + 52, o.y, '#1c1c1c', 0.9, PS * 1.3); const sc = pen(g, PD * 1.2, '#9db7d8'); return { draw(t) { let d = ''; for (let i = 0; i < 10; i++) { const yy = o.y - 56 + i * 5.6 + ((t * 40) % 5.6); d += `M${o.x - 48} ${f(yy)} l${f(30 + Math.sin(t * 9 + i) * 14)} 0 `; } setD(sc, d); } }; },
  sock_lamp: (g, o) => { const sk = paint(g, '#e8e2d2', PD * 1.2); const st = pen(g, PD, '#c4574f'); return { draw(t) { const sw = Math.sin(t * 1.6) * 2.2; setD(sk, `M${f(o.x)} ${f(o.y)} l5 0 l0 14 q${f(sw)} 9 ${f(7 + sw)} 12 q-6 3 -9 -2 q-2 -6 -3 -12Z`); setD(st, `M${f(o.x)} ${f(o.y + 6)} l5 0`); } }; },
  cat_poster: (g, o) => { box(g, o.x - 34, o.y - 46, o.x + 34, o.y + 20, '#f4efe0', 0.5, PS); const c = P.cat(g, o.x, o.y - 6, 0.9, false); T(g, 'Hang in there,', o.x, o.y + 8, 5.4); T(g, 'exam week', o.x, o.y + 15, 5.4); return { draw: (t, w) => c.draw(t, w) }; },
  laundry_pile: (g, o) => { ['#c4574f', '#4c7399', '#e0a43e', '#6f9a8e'].forEach((c, i) => { const l = paint(g, c, PD); setD(l, `M${o.x - 16 + i * 9} ${o.y} q${3 + i} ${-10 - i * 2} 12 ${-4 - i} q4 4 -2 ${4 + i}Z`); wash(l, c, 0.6); }); return { draw() {} }; },
  duck: (g, o) => { const b = paint(g, '#f4efe0', PS * 0.8), h = paint(g, '#4a7a52', PS * 0.8), bk = blot(g, '#e6853a'); return { draw(t) { const x = o.x + Math.sin(t * 0.5) * 22, bob = Math.sin(t * 2.4) * 0.8, y = o.y + bob; setD(b, `M${f(x - 9)} ${f(y)} Q${f(x - 7)} ${f(y - 10)} ${f(x + 3)} ${f(y - 8)} Q${f(x + 10)} ${f(y - 4)} ${f(x + 9)} ${f(y)}Z`); setD(h, `M${f(x + 4)} ${f(y - 8)} a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0Z`); setD(bk, `M${f(x + 11)} ${f(y - 9)} l5 1.4 l-5 1.4Z`); } }; },
  crisp_packet: (g, o) => { const c = paint(g, '#e0a43e', PD * 1.2); const sp = pen(g, PD, '#c4574f'); return { draw(t) { const at = o.at ?? 0, fall = o.fall ? Math.min(1, Math.max(0, (t - at) / (o.fallDur ?? 3.2))) : 1, e = fall * fall * (3 - 2 * fall), yy = o.y - (1 - e) * (o.drop ?? 150), xx = o.x + Math.sin(fall * 9) * (o.fall ? 14 * (1 - fall) : 0), r = o.fall ? fall * 300 + Math.sin(t * 3) * 10 : Math.sin(t * 1.4) * 4; c.setAttribute('opacity', o.fall && t < at ? '0' : '1'); setA(c, 'transform', `translate(${f(xx)} ${f(yy)}) rotate(${f(r)}) translate(${f(-o.x)} ${f(-o.y)})`); setD(c, `M${o.x - 6} ${o.y - 2} q3 -4 6 -2 q3 -2 6 2 l-1 7 q-5 2 -10 0Z`); setD(sp, `M${o.x - 2} ${o.y} q2 -2 4 0`); sp.setAttribute('transform', c.getAttribute('transform') || ''); } }; },
  kite_tree: (g, o) => { const k = paint(g, '#c4574f', PS); const s = pen(g, PD); return { draw(t) { const w = Math.sin(t * 2.2) * 2; setD(k, `M${f(o.x)} ${f(o.y - 12)} L${f(o.x + 9 + w)} ${f(o.y)} L${f(o.x)} ${f(o.y + 12)} L${f(o.x - 9 + w)} ${f(o.y)}Z`); setD(s, `M${f(o.x)} ${f(o.y + 12)} q${f(8 + w)} 10 ${f(2 + w)} 22 q-8 6 -3 14`); } }; },
  onion_trolley: (g, o) => { const tr = pen(g, PS * 1.3, '#6c7076'); const on = paint(g, '#d9a064', PS * 0.8); return { draw(t) { setD(tr, `M${o.x - 28} ${o.y - 36} L${o.x - 20} ${o.y - 36} L${o.x - 14} ${o.y - 6} L${o.x + 30} ${o.y - 6} L${o.x + 36} ${o.y - 36} L${o.x - 20} ${o.y - 36} M${o.x - 12} ${o.y - 6} l0 0 M${o.x - 14} ${o.y - 20} L${o.x + 33} ${o.y - 20} M${o.x - 8} ${o.y - 36} L${o.x - 11} ${o.y - 6} M${o.x + 8} ${o.y - 36} L${o.x + 8} ${o.y - 6} M${o.x + 24} ${o.y - 36} L${o.x + 26} ${o.y - 6}`); setD(on, `M${o.x + 2} ${o.y - 7} q-7 -2 -4 -9 q4 -3 8 0 q4 7 -4 9Z`); } }; },
  reduced_sticker: (g, o) => { const s2 = paint(g, '#f2d24a', PD * 1.2); const tx = T(g, '-60%', o.x, o.y + 3, 7, '#c4574f'); return { draw(t) { const k = 1 + Math.max(0, Math.sin(t * 3)) * 0.1; setD(s2, `M${o.x - 14 * k} ${o.y - 6 * k} L${o.x + 14 * k} ${o.y - 6 * k} L${o.x + 14 * k} ${o.y + 8 * k} L${o.x - 14 * k} ${o.y + 8 * k}Z`); } }; },
  wet_floor: (g, o) => { const a = paint(g, '#e8d23a', PS); setD(a, `M${o.x - 12} ${o.y} L${o.x - 7} ${o.y - 30} L${o.x + 7} ${o.y - 30} L${o.x + 12} ${o.y}Z`); T(g, 'WET', o.x, o.y - 18, 6.4); T(g, 'FLOOR', o.x, o.y - 10, 5.4); return { draw() {} }; },
  umbrella: (g, o) => { const can = paint(g, o.color || '#c4574f', PS); const hd = pen(g, PS * 1.3); return { draw(t) { const w = o.w ?? 150, sway = Math.sin(t * 1.1) * 1.2; setD(can, `M${f(o.x - w / 2)} ${f(o.y)} Q${f(o.x - w / 2 + 6)} ${f(o.y - 46)} ${f(o.x + sway)} ${f(o.y - 50)} Q${f(o.x + w / 2 - 6)} ${f(o.y - 46)} ${f(o.x + w / 2)} ${f(o.y)} Q${f(o.x + w / 4)} ${f(o.y - 8)} ${f(o.x)} ${f(o.y)} Q${f(o.x - w / 4)} ${f(o.y - 8)} ${f(o.x - w / 2)} ${f(o.y)}Z`); wash(can, o.color || '#c4574f', 0.75); setD(hd, `M${o.x} ${o.y} L${o.x} ${o.y + 70} q0 8 -6 8`); } }; },
  timetable: (g, o) => { box(g, o.x - 26, o.y - 40, o.x + 26, o.y + 16, '#f4efe0', 0.5, PS); let d = ''; for (let i = 0; i < 6; i++) d += `M${o.x - 20} ${o.y - 30 + i * 7} l${20 + (i % 3) * 4} 0 `; pen(g, PD).setAttribute('d', d); el('circle', { cx: o.x + 12, cy: o.y - 6, r: 6, fill: 'none', stroke: '#1c1c1c', 'stroke-width': 0.7 }, g); pen(g, PD).setAttribute('d', `M${o.x + 9.5} ${o.y - 8} l0 0 M${o.x + 14.5} ${o.y - 8} l0 0 M${o.x + 8.5} ${o.y - 4} q3.5 4 7 0`); return { draw() {} }; },
  bus_cycle: (g, o, loc) => { const bsc = personH(o.y, loc.horizon) / 30; const gg = el('g', {}, g); gg.style.setProperty('--ps', String(1 / bsc)); paint(gg, '#c4574f', PS).setAttribute('d', 'M0 0 L0 -44 Q0 -48 4 -48 L96 -48 Q100 -48 100 -44 L100 0Z'); wash(gg.lastChild, '#c4574f', 0.75); pen(gg, PS).setAttribute('d', 'M0 -22 L100 -22 M0 -3 L100 -3'); for (let i = 0; i < 5; i++) { const r = shape(gg, PD); r.setAttribute('d', rectD(6 + i * 15, -44, 17 + i * 15, -27)); wash(r, '#b8d0df', 0.6); } { const dr = shape(gg, PS); dr.setAttribute('d', rectD(82, -35, 95, -2)); wash(dr, '#b8d0df', 0.6); pen(gg, PD).setAttribute('d', 'M88.5 -35 L88.5 -2'); } [18, 80].forEach((wx) => el('circle', { cx: wx, cy: 0, r: 6, fill: '#2d303b', stroke: '#1c1c1c', 'stroke-width': 0.6 / bsc }, gg)); T(gg, '23', 50, -49.5, 6);
    // arrives, waits, leaves, then comes back again (the joke), 22 s cycle
    return { draw(t) { const c = t % 22; let x: number; if (c < 3) x = -130 + (c / 3) ** 0.6 * (o.stop + 130); else if (c < 6) x = o.stop; else if (c < 9) x = o.stop + ((c - 6) / 3) ** 2 * 1100; else if (c < 13) x = -200; else if (c < 15) x = -130 + ((c - 13) / 2) ** 0.6 * (o.stop + 130); else x = o.stop + (c < 17 ? 0 : ((c - 17) / 3) ** 2 * 1100); setA(gg, 'transform', `translate(${f(x)} ${o.y}) scale(${f(bsc)})`); } }; },
});
function squirrel(g: any, x: number, y: number, s: number): Prop {
  const body = paint(g, '#b9825a', PS * 0.8), tail = paint(g, '#b9825a', PS * 0.8), head = paint(g, '#b9825a', PS * 0.8), book = paint(g, '#4c7399', PD), eye = blot(g);
  return { draw(t) {
    const hop = Math.abs(Math.sin(t * 5)) * 3 * s * (t % 6 < 3 ? 1 : 0), X = (v: number) => x + v * s - ((t % 6 < 3 ? (t % 6) : 3) * 14) % 60, Y = (v: number) => y + v * s - hop;
    setD(body, `M${f(X(0))} ${f(Y(0))} Q${f(X(-2))} ${f(Y(-10))} ${f(X(8))} ${f(Y(-12))} Q${f(X(14))} ${f(Y(-8))} ${f(X(12))} ${f(Y(0))}Z`);
    setD(tail, `M${f(X(0))} ${f(Y(-3))} Q${f(X(-14))} ${f(Y(-8))} ${f(X(-8))} ${f(Y(-24))} Q${f(X(0))} ${f(Y(-18))} ${f(X(3))} ${f(Y(-8))}Z`);
    setD(head, `M${f(X(9))} ${f(Y(-10))} a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0Z`); setD(eye, `M${f(X(14))} ${f(Y(-11))} a0.8 0.8 0 1 0 0.1 0Z`);
    setD(book, rectD(X(6), Y(-9), X(14), Y(-3)));
  } };
}
function frisbee(g: any, x: number, y: number): Prop {
  const d = paint(g, '#e6853a', PS * 0.8); return { draw(t) { setD(d, `M${f(x - 9)} ${f(y)} Q${f(x)} ${f(y - 4 + Math.sin(t * 1.3) * 0.6)} ${f(x + 9)} ${f(y)} Q${f(x)} ${f(y + 3)} ${f(x - 9)} ${f(y)}Z`); } };
}
function fishbowl(g: any, x: number, y: number): Prop {
  const b = paint(g, '#cfe6f2', PS); setD(b, `M${x - 9} ${y - 12} Q${x - 12} ${y} ${x} ${y} Q${x + 12} ${y} ${x + 9} ${y - 12}Z`); b.setAttribute('opacity', '0.8');
  const fish = paint(g, '#e6853a', PD); return { draw(t) { const fx = x + Math.sin(t * 0.9) * 4; setD(fish, `M${f(fx - 3)} ${f(y - 6)} q3 -3 6 0 q-3 3 -6 0Z M${f(fx - 3)} ${f(y - 6)} l-3 -2 l0 4Z`); } };
}

// ---------------------------------------------------------------- shared drawing
const clouds = (g: any) => { const cs = [[40, 52, 1.1], [330, 24, 0.8], [620, 100, 1.0], [860, 40, 0.8]].map(([x, y, k]) => ({ n: pen(g, PD, '#1c1c1c'), x, y, k })); cs.forEach((c) => c.n.setAttribute('opacity', '0.45')); return { draw(t: number) { cs.forEach((c, i) => { const x = c.x + t * (0.8 + i * 0.2), k = c.k; setD(c.n, `M${f(x)} ${f(c.y)} q${f(18 * k)} ${f(-10 * k)} ${f(38 * k)} ${f(-4 * k)} q${f(14 * k)} ${f(-13 * k)} ${f(36 * k)} ${f(-2 * k)} q${f(20 * k)} ${f(-3 * k)} ${f(28 * k)} ${f(6 * k)} M${f(x + 10 * k)} ${f(c.y + 6 * k)} q${f(30 * k)} ${f(3 * k)} ${f(70 * k)} 0`); }); } } as Prop; };
const sky = (top = '#d9e7f1', bot = '#fbf7ea', h = 292) => { const gr = el('linearGradient', { id: 'sky' + top.slice(1), x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': top }, gr); el('stop', { offset: 1, 'stop-color': bot }, gr); el('rect', { x: -400, y: -300, width: W + 800, height: h + 300, fill: `url(#sky${top.slice(1)})` }, L.sky); };
const groundRect = (y0: number, col: string, k = 0.36) => { const n = shape(L.ground, PS); setD(n, `M-400 ${y0} L${W + 400} ${y0} L${W + 400} ${H + 300} L-400 ${H + 300}Z`); wash(n, col, k); return n; };
const tufts = (g: any, R: any, y0: number, y1: number, n: number, skipX?: [number, number]): Prop => {
  const T: number[][] = [];
  for (let i = 0; i < n; i++) { const x = R(0, W), y = R(y0, y1); if (skipX && x > skipX[0] && x < skipX[1] && y > 400) continue; T.push([x, y, 2.2 + (y - y0) * 0.012]); }
  const p = pen(g, PD * 0.9);
  const build = (t: number, wv: number) => { let d = ''; T.forEach(([x, y, s], i) => { const w = env.wind ? (wv * 2.4 + Math.sin(t * 3.1 + i * 1.3) * 0.5) * s * 0.45 : 0; d += `M${f(x)} ${f(y)} l${f(-s * 0.5 + w)} ${f(-s * 1.6)} M${f(x)} ${f(y)} l${f(s * 0.1 + w)} ${f(-s * 2)} M${f(x)} ${f(y)} l${f(s * 0.6 + w)} ${f(-s * 1.5)} `; }); return d; };
  p.setAttribute('d', build(0, 0)); let still = true;
  return { draw(t, wv = 0) { if (!env.wind) { if (!still) { p.setAttribute('d', build(0, 0)); still = true; } return; } still = false; p.setAttribute('d', build(t, wv)); } };
};

export function finish(name: string, o: Opts, base: Partial<Loc> & { props?: Prop[] }, slots: Record<string, any>, stub = false): Loc {
  const props: Prop[] = base.props || [];
  const loc: Loc = { name, stub, lanes: base.lanes!, horizon: base.horizon!, crowd: base.crowd || [], props, ambience: base.ambience || 'room', gagSlots: slots, sortables: base.sortables || [], sitY: base.sitY, seats: base.seats, draw(t, wd) { props.forEach((p) => p.draw(t, wd)); } };
  for (const gg of o.gags) {
    const nm = typeof gg === 'string' ? gg : gg.name, over = typeof gg === 'string' ? {} : gg;
    const slot = { ...(slots[nm] || {}), ...over }; const b = GAGS[nm];
    if (!b) { console.warn('unknown gag', nm); continue; }
    if (slot.x === undefined && slot.y === undefined) { console.warn('gag has no slot here, give x,y:', nm, 'at', name); continue; }
    const p = b(L.mid, slot, loc); if (p) props.push(p);
  }
  return loc;
}

// ================================================================ CAMPUS QUAD (full)
function campus(o: Opts): Loc {
  const R = seeded(23); const BASE = 284, S0 = 306, S1 = 372; const props: Prop[] = [];
  const golden = o.tod === 'golden';
  sky(golden ? '#f3d9b8' : '#d9e7f1', golden ? '#fbeedd' : '#fbf7ea', BASE + 6);
  props.push(clouds(L.sky));
  groundRect(BASE, '#cfe4b4'); const g = L.ground;
  box(g, -4, BASE, W + 4, BASE + 9, '#e6dfd0', 0.3);
  const cp = shape(g, PS); setD(cp, `M404 ${BASE + 9} L462 ${BASE + 9} L${W - 300} ${H + 40} L330 ${H + 40}Z`); wash(cp, '#efe8d8', 0.3);
  box(g, -4, S0, W + 4, S1, '#ece5d5', 0.32);
  let d = ''; for (let x = -4; x < W + 40; x += 30) d += `M${x} ${S0} L${x - 5} ${S1} `; pen(g, PD * 0.6).setAttribute('d', d);
  pen(g, PS * 1.2).setAttribute('d', `M-4 ${S0} L${W + 4} ${S0} M-4 ${S1} L${W + 4} ${S1}`);
  props.push(tufts(g, R, S1 + 6, H, 190, [380, 700]));
  const b = L.bg, T = 186;
  P.bricks(b, -70, 646, T, BASE, '#c2705a', R);
  box(b, -74, T - 12, 650, T - 7, '#e6dfd0', 0.3);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 15; c++) { const cx = 22 + c * 42; if (cx > 395 && cx < 470 && r === 2) continue; if (cx > 105 && cx < 200) continue; P.windowP(b, cx, T + 12 + r * 30, 21, r === 2 ? 15 : 17); }
  pen(b, PS).setAttribute('d', `M-4 ${T + 33} L646 ${T + 33} M-4 ${T + 63} L646 ${T + 63}`);
  const ex = 432; box(b, ex - 44, BASE - 44, ex + 44, BASE - 40, '#e6dfd0', 0.3); box(b, ex - 32, BASE - 38, ex + 32, BASE, '#b8d0df', 0.5);
  pen(b, PD * 1.2).setAttribute('d', `M${ex} ${BASE - 38} L${ex} ${BASE} M${ex - 16} ${BASE - 38} L${ex - 16} ${BASE} M${ex + 16} ${BASE - 38} L${ex + 16} ${BASE}`);
  label(b, 'UNIVERSITY', ex, BASE - 49, 6.6);
  const tx = 152, tw = 60, tT = 78; P.bricks(b, tx - tw / 2, tx + tw / 2, tT, T - 6, '#b9644f', R);
  const cap = shape(b, PS); setD(cap, `M${tx - tw / 2 - 2} ${tT - 5} L${tx} ${tT - 40} L${tx + tw / 2 + 2} ${tT - 5}Z`); wash(cap, '#8fa59c', 0.45);
  props.push(P.clock(b, tx, tT + 22, 17));
  P.windowP(b, tx, tT + 52, 14, 24, 1, 3);
  const lx0 = 648, T2 = 214; const lib = shape(b, PS); setD(lib, rectD(lx0, T2 - 5, W + 90, BASE)); wash(lib, '#bcd6e4', 0.5);
  d = ''; for (let x = lx0 + 40; x < W + 90; x += 40) d += `M${x} ${T2 - 5} L${x} ${BASE} `; for (let y = T2 + 14; y < BASE; y += 14) d += `M${lx0} ${y} L${W + 90} ${y} `; pen(b, PD * 1.1).setAttribute('d', d);
  box(b, lx0 + 96, T2 + 10, lx0 + 204, T2 + 30, '#e6dfd0', 0.25); label(b, 'LIBRARY', lx0 + 150, T2 + 25, 14);
  d = `M-4 ${BASE + 1}`; for (let x = -4; x < W + 8; x += 14) d += ` q7 ${-11 - R(0, 4)} 14 0`;
  const hedge = shape(b, PS); setD(hedge, d + ` L${W + 8} ${BASE + 14} L-4 ${BASE + 14}Z`); wash(hedge, '#8db279', 0.5);
  const trees = [P.tree(L.mid, 34, BASE + 22, 205, 64, 5), P.tree(L.mid, 542, BASE + 20, 232, 44, 9), P.tree(L.mid, 902, BASE + 20, 196, 58, 13)];
  props.push(...trees);
  P.bench(L.mid, 150, 440, -1); P.bench(L.mid, 830, 424, 1); [268, 742].forEach((lx) => P.lampPost(L.mid, lx, S0 + 4, 2.2 * personH(S0 + 4, 210)));
  const slots: Record<string, any> = { pigeons: { x: 720, y: 492, s: 0.9 }, pigeon: { x: 250, y: 395, s: 0.7 }, squirrel: { x: 590, y: 500, s: 1.3 }, frisbee: { x: 520, y: 215 }, cat: { x: 0, y: 0 } };
  delete slots.cat;
  const crowd: BgSpec[] = [
    { kind: 'walker', lane: 'mid', from: -60, at: 0, seed: 11 }, { kind: 'walker', lane: 'far', from: W + 60, at: 0.3, seed: 12 },
    { kind: 'walker', lane: 'far', from: 520, to: W + 90, at: 0, seed: 13 }, { kind: 'chat', lane: 'far', x: 790, dir: -1, seed: 14 }, { kind: 'chat', lane: 'far', x: 822, dir: 1, seed: 15 },
    { kind: 'cyclist', lane: 'mid', from: -160, at: 2.2, seed: 16 }, { kind: 'sitter', lane: 'mid', x: 838, y: 430 - 366, seed: 17, held: 'folder', dir: -1 },
  ];
  const lanes: Record<string, Lane> = { far: { y: 322, s: laneS(322, 210) }, mid: { y: 366, s: laneS(366, 210) } };
  return finish('campus_quad', o, { lanes, horizon: 210, crowd, props, ambience: 'outdoor', seats: [150, 830] }, slots);
}

// ================================================================ LECTURE HALL (full)
function lecture(o: Opts): Loc {
  const R = seeded(41); const props: Prop[] = [];
  const g = L.bg; box(g, -400, -300, W + 400, 330, '#e8dfcf', 0.35); const fl = groundRect(330, '#cdb89a', 0.4);
  let d = ''; for (let i = 0; i < 12; i++) { const y = 330 + i * i * 1.9; d += `M-4 ${f(y)} L${W + 4} ${f(y)} `; } pen(L.ground, PD * 0.6).setAttribute('d', d);
  // stepped seating tiers at the back (rows of chair backs), a board and a projector screen
  box(g, 60, 36, 900, 232, '#26302c', 0.82, PS * 1.4);                     // blackboard
  box(g, 54, 232, 906, 238, '#c9a77c', 0.55);
  let ch = ''; for (let k = 0; k < 7; k++) ch += `M${130 + k * 82} 232 l0 6 `; pen(g, PD).setAttribute('d', ch);
  box(g, 320, 14, 640, 30, '#d9d2c0', 0.55);                                // rail
  const scr = shape(g, PS); setD(scr, rectD(620, 44, 860, 190)); scr.setAttribute('fill', '#f8f6ee');
  label(g, 'WEEK 7: MONEY, LAW', 740, 64, 11, 700); pen(g, PS * 1.4).setAttribute('d', 'M650 78 L830 78');
  const chartLines = pen(g, PD * 1.2); setD(chartLines, 'M650 175 L650 95 M650 175 L840 175 M660 160 L690 140 L720 150 L760 112 L800 124 L836 100');
  // chalk-ish scribbles on the board, a door, windows
  const chalk = pen(g, PD * 1.4, '#e8e6dc'); setD(chalk, 'M90 70 q20 -10 40 0 M90 100 l120 0 M90 130 q30 -14 60 0 q30 14 60 0 M90 190 l80 0');
  box(g, 14, 118, 52, 232 + 6, '#8a5a3c', 0.55); el('circle', { cx: 44, cy: 190, r: 1.6, fill: '#c9a24a' }, g);
  // seating tiers: three rows of benches behind the cast, each a long desk top in front of sitters
  const tiers = [{ y: 392, h: 8 }, { y: 356, h: 7 }];
  const slots: Record<string, any> = { sleeper_zzz: { x: 318, y: 332 }, plant: { x: 930, y: 332, s: 1.5 }, cat: { x: 0, y: 0 }, clock: { x: 470, y: 12, r: 10 } };
  delete slots.cat;
  const mug = { x: 884, y: 322 };
  const mugG = el('g', {}, g); box(mugG, mug.x - 5, mug.y - 9, mug.x + 4, mug.y, '#e8e2d2', 0.8, PD * 1.2); label(mugG, "WORLD'S OKAYEST", mug.x - 1, mug.y - 12, 3.6, 700); label(mugG, 'LECTURER', mug.x - 1, mug.y - 8, 3.6, 700);
  const pr = box(g, 862, 322, 906, 329, '#b99f84', 0.5);
  const proj = el('g', {}, g); const beam = pen(proj, PD * 0.8, '#b8c6d0'); setD(beam, 'M470 -6 L720 190 M470 -6 L862 150'); beam.setAttribute('opacity', '0.35');
  const fly = el('circle', { r: 1.1, fill: '#1c1c1c' }, proj);
  props.push({ draw(t) { const u = (t * 0.17) % 1; setA(fly, 'cx', f(500 + u * 330 + Math.sin(t * 9) * 3)); setA(fly, 'cy', f(20 + u * 150 + Math.cos(t * 7) * 3)); setA(fly, 'opacity', f(Math.sin(u * Math.PI) > 0.1 ? 1 : 0)); } });
  const sortables: any[] = [];
  const crowd: BgSpec[] = [];
  const rowsY = [{ y: 372, k: 'far' }];
  const seats = [60, 150, 240, 330, 420, 510, 600, 690, 780, 870];
  seats.forEach((x, i) => { if (i === 4 || i === 5) return; crowd.push({ kind: 'sitter', lane: 'far', x, dir: i % 3 === 0 ? 1 : -1, seed: 100 + i, held: i % 4 === 1 ? 'tablet' : undefined }); });
  crowd.push({ kind: 'walker', lane: 'far', from: 90, to: 130, at: 3.0, seed: 301, wait: 1.5 });
  // desk fronts in front of the sitters (drawn above the veil, below the cast)
  const lanes: Record<string, Lane> = { far: { y: 372, s: laneS(372, 240) }, mid: { y: 412, s: laneS(412, 240) } };
  const frontDesk = el('g', {}, L.veil);
  box(frontDesk, -10, 362, W + 10, 372, '#c9a77c', 0.5); pen(frontDesk, PS).setAttribute('d', 'M-10 372 L' + (W + 10) + ' 372'); for (let x = 30; x < W; x += 120) pen(frontDesk, PS * 1.3).setAttribute('d', `M${x} 372 l0 20`);
  return finish('lecture_hall', o, { lanes, horizon: 240, crowd, props, ambience: 'hall', sitY: 372 }, slots);
}

// ================================================================ KITCHEN (shared house) (full)
function kitchen(o: Opts): Loc {
  const props: Prop[] = []; const R = seeded(52);
  const g = L.bg; const morning = o.tod !== 'night';
  box(g, -400, -300, W + 400, 340, '#e9e1c8', 0.4); groundRect(340, '#b99f84', 0.4);
  let d = ''; for (let x = -40; x < W + 80; x += 62) d += `M${x} 340 L${x - (x - 480) * 0.4} ${H + 40} `; pen(L.ground, PD * 0.7).setAttribute('d', d);
  // tiles + upper cupboards + window
  let td = ''; for (let y = 150; y < 260; y += 16) td += `M-4 ${y} L${W + 4} ${y} `; for (let x = 0; x < W; x += 16) td += `M${x} 150 L${x} 260 `; const tl = pen(g, PD * 0.5); setD(tl, td); tl.setAttribute('opacity', '0.4');
  box(g, 130, 36, 460, 134, '#c9a77c', 0.55, PS * 1.1); let cd = 'M210 36 l0 98 M295 36 l0 98 M380 36 l0 98'; pen(g, PD).setAttribute('d', cd);
  [[170, 80], [252, 80], [337, 80], [420, 80]].forEach(([x, y]) => el('circle', { cx: x + 14, cy: y, r: 1.4, fill: '#1c1c1c' }, g));
  P.windowP(g, 650, 70, 120, 100, 3, 2); const curt = paint(g, '#e0a43e', PS * 0.8); setD(curt, 'M582 62 Q600 120 590 176 L606 176 Q614 120 606 62Z M718 62 Q700 120 710 176 L694 176 Q686 120 694 62Z'); wash(curt, '#e0a43e', 0.55);
  // counter + sink along the back wall
  box(g, -4, 262, 560, 340, '#c9c2b0', 0.45, PS * 1.1); box(g, -4, 250, 560, 264, '#7a8a95', 0.5, PS); pen(g, PS).setAttribute('d', 'M120 262 l0 78 M240 262 l0 78 M360 262 l0 78 M480 262 l0 78');
  const sink = shape(g, PS); setD(sink, 'M300 252 L380 252 L372 262 L308 262Z'); wash(sink, '#b8bcc6', 0.7); pen(g, PS * 1.2).setAttribute('d', 'M340 252 l0 -14 q8 0 8 6');
  // fridge with notes
  box(g, 800, 70, 910, 340, '#dfe3e6', 0.65, PS * 1.2); pen(g, PS).setAttribute('d', 'M800 150 L910 150 M810 100 l0 28 M810 170 l0 40');
  props.push(P.noteBoard(g, 855, 215, 70, 50, ['NAMES ON MILK!!', 'BINS = TUES', 'sorry about the pan']));
  const mg = paint(g, '#c4574f', PD); setD(mg, 'M880 190 a3 3 0 1 0 0.1 0Z'); const mg2 = paint(g, '#4c7399', PD); setD(mg2, 'M822 182 l7 0 l0 6 l-7 0Z');
  label(g, 'I ♥ DIRECT DEBIT', 855, 266, 4.8, 700);
  const slots: Record<string, any> = { kettle: { x: 60, y: 250 }, toaster: { x: 190, y: 250 }, cat_awake: { x: 855, y: 66, s: 1.1 }, steam: { x: 70, y: 226 }, clock_tea: { x: 600, y: 24, r: 11 }, plant: { x: 760, y: 340, s: 1.2 } };
  // table in the right foreground band (behind the cast)
  const lanes: Record<string, Lane> = { far: { y: 345, s: laneS(345, 220) }, mid: { y: 385, s: laneS(385, 220) } };
  const crowd: BgSpec[] = [{ kind: 'walker', lane: 'mid', from: 910, to: 40, at: 4.0, seed: 61, wait: 1 }];
  const gagDefault = ['kettle', 'toaster', 'cat_awake'];
  if (!o.gags.length) o.gags = gagDefault;
  return finish('kitchen', o, { lanes, horizon: 220, crowd, props, ambience: 'kitchen' }, slots);
}

// ================================================================ HIGH STREET (full)
function highStreet(o: Opts): Loc {
  const R = seeded(63); const props: Prop[] = []; const rainy = o.weather === 'rain';
  sky(rainy ? '#c9d3dc' : '#d9e7f1', rainy ? '#e8ebec' : '#fbf7ea', 300); props.push(clouds(L.sky));
  groundRect(296, '#d9d4c6', 0.4); const g = L.ground;
  box(g, -4, 296, W + 4, 372, '#e6dfd0', 0.35); box(g, -4, 372, W + 4, 436, '#8f949c', 0.3);            // far pavement, road
  let rd = ''; for (let x = -10; x < W + 40; x += 60) rd += `M${x} 404 l30 0 `; pen(g, PS * 1.2, '#f2efe4').setAttribute('d', rd);
  pen(g, PS * 1.2).setAttribute('d', `M-4 372 L${W + 4} 372 M-4 436 L${W + 4} 436`);
  box(g, -4, 436, W + 4, H + 300, '#e6dfd0', 0.35);                                                      // near pavement (cast stand here)
  let sl = ''; for (let x = 0; x < W + 60; x += 70) sl += `M${x} 436 l-10 120 `; pen(g, PD * 0.6).setAttribute('d', sl);
  const shops = [{ x0: -80, x1: 230, col: '#c2705a', name: 'BOOKS & BEANS', aw: '#4c7399' }, { x0: 230, x1: 470, col: '#8fa59c', name: 'UMBRELLAS', aw: '#c4574f' }, { x0: 470, x1: 720, col: '#d9b27a', name: 'CHIP SHOP', aw: '#e0a43e' }, { x0: 720, x1: 1060, col: '#9aa7c0', name: 'PHONE FIX', aw: '#6f9a8e' }];
  shops.forEach((s, i) => {
    const top = 120 + (i % 2) * 14; P.bricks(L.bg, s.x0, s.x1, top, 296, s.col, R); box(L.bg, s.x0 - 4, top - 8, s.x1 + 4, top, '#e6dfd0', 0.3);
    for (let k = 0; k < 3; k++) P.windowP(L.bg, s.x0 + 40 + k * ((s.x1 - s.x0 - 80) / 2), top + 18, 24, 26);
    box(L.bg, s.x0 + 20, 214, s.x1 - 20, 296, '#b8d0df', 0.5); pen(L.bg, PD * 1.2).setAttribute('d', `M${(s.x0 + s.x1) / 2} 214 l0 82 M${s.x0 + 20} 255 l${s.x1 - s.x0 - 40} 0`);
    const aw = shape(L.bg, PS); setD(aw, `M${s.x0 + 10} 214 L${s.x1 - 10} 214 L${s.x1 - 2} 196 L${s.x0 + 2} 196Z`); wash(aw, s.aw, 0.7);
    let st = ''; for (let x = s.x0 + 6; x < s.x1 - 4; x += 20) st += `M${x} 196 L${x - 3} 214 `; pen(L.bg, PD).setAttribute('d', st);
    box(L.bg, (s.x0 + s.x1) / 2 - 50, 172, (s.x0 + s.x1) / 2 + 50, 192, '#f4efe0', 0.4); label(L.bg, s.name, (s.x0 + s.x1) / 2, 187, 11);
  });
  label(L.bg, 'Umbrellas: 3 for 1, rain not included', 350, 284, 6, 700);
  [[232, 372], [700, 372], [470, 440]].forEach(([lx, ly]) => P.lampPost(L.mid, lx, ly, Math.min(2.2 * personH(ly, 215), ly - 30)));
  const slots: Record<string, any> = { dog: { x: 150, y: 462, s: 1.5, dir: 1 }, sandwich_board: { x: 860, y: 470, text: ['SALE!', 'everything', 'must go*', '*not stairs'] }, bus: { y: 424, dur: 24 }, pigeon: { x: 600, y: 440, s: 1.1 }, pigeons: { x: 600, y: 444, s: 1.1 } };
  const sortables: any[] = [];
  const lanes: Record<string, Lane> = { far: { y: 332, s: laneS(332, 215) }, mid: { y: 358, s: laneS(358, 215) } };
  const crowd: BgSpec[] = [{ kind: 'walker', lane: 'mid', from: -60, at: 0, seed: 71 }, { kind: 'walker', lane: 'far', from: W + 60, at: 0.5, seed: 72 }, { kind: 'chat', lane: 'far', x: 580, dir: 1, seed: 73 }, { kind: 'chat', lane: 'far', x: 612, dir: -1, seed: 74 }, { kind: 'walker', lane: 'far', from: 300, to: W + 90, at: 0, seed: 75 }];
  if (!o.gags.length) o.gags = ['dog', 'sandwich_board', 'bus'];
  if (rainy) props.push(P.rain(L.air));
  const loc = finish('high_street', o, { lanes, horizon: 215, crowd, props, ambience: 'street' }, slots);
  return loc;
}

// ================================================================ STUBS (shared bases, different props)
interface StubDef { kind: 'room' | 'street'; wall: string; floor: string; sky?: string; features: string[]; slots: Record<string, any>; amb: string; sign?: string; defaultGags: string[]; horizon?: number }
function stubBuilder(name: string, d: StubDef) {
  return (o: Opts): Loc => {
    const props: Prop[] = []; const R = seeded(name.length * 13);
    const g = L.bg;
    if (d.kind === 'room') {
      box(g, -400, -300, W + 400, 340, d.wall, 0.4); groundRect(340, d.floor, 0.45);
      let dd = ''; for (let x = -40; x < W + 80; x += 62) dd += `M${x} 340 L${x - (x - 480) * 0.4} ${H + 40} `; pen(L.ground, PD * 0.7).setAttribute('d', dd);
      pen(g, PS * 1.5).setAttribute('d', `M-4 340 L${W + 4} 340`); box(g, -4, 328, W + 4, 340, '#e6dfd0', 0.3);
    } else { sky(d.sky || '#d9e7f1'); props.push(clouds(L.sky)); groundRect(300, d.floor, 0.4); box(L.ground, -4, 300, W + 4, 380, '#e6dfd0', 0.35); pen(L.ground, PS).setAttribute('d', `M-4 380 L${W + 4} 380`); }
    for (const ft of d.features) {
      if (ft === 'window') P.windowP(g, 700, 80, 150, 120, 3, 2);
      if (ft === 'door') P.doorP(g, 90, 340, 50, 110);
      if (ft === 'counter') { box(g, 120, 250, 840, 346, '#c9a77c', 0.5, PS * 1.2); box(g, 110, 240, 850, 254, '#8a6a4a', 0.5); }
      if (ft === 'glass') { box(g, 300, 150, 700, 250, '#b8d0df', 0.4); pen(g, PD).setAttribute('d', 'M400 150 l0 100 M500 150 l0 100 M600 150 l0 100'); }
      if (ft === 'shelves') { props.push(P.shelf(g, 20, 300, 340, 4)); props.push(P.shelf(g, 660, 940, 340, 4, 9)); }
      if (ft === 'desk') { box(g, 560, 262, 900, 276, '#8a6a4a', 0.55); pen(g, PS * 1.3).setAttribute('d', 'M580 276 l0 64 M880 276 l0 64'); }
      if (ft === 'bed') { box(g, 560, 258, 940, 340, '#9aa7c0', 0.5, PS * 1.2); box(g, 560, 236, 640, 262, '#f4efe0', 0.5); }
      if (ft === 'laptop') { const lp = shape(g, PS); setD(lp, 'M640 262 L700 262 L706 226 L646 226Z'); wash(lp, '#9db7d8', 0.8); box(g, 636, 262, 712, 266, '#8a8f98', 0.7); }
      if (ft === 'lamp') { pen(g, PS * 1.3).setAttribute('d', 'M780 262 L780 228 L800 214'); const sh = paint(g, '#e0a43e', PS); setD(sh, 'M794 210 L812 218 L806 230 L788 222Z'); }
      if (ft === 'shelter') { box(g, 140, 150, 460, 160, '#8a8f98', 0.5); pen(g, PS * 1.6).setAttribute('d', 'M150 160 L150 380 M450 160 L450 380'); box(g, 150, 160, 450, 290, '#b8d0df', 0.3); box(g, 160, 330, 440, 340, '#c9a77c', 0.5); box(g, 577, 130, 583, 380, '#6b6f78', 0.6); box(g, 552, 92, 608, 140, '#c4574f', 0.8); label(g, 'BUS', 580, 112, 9); label(g, 'STOP', 580, 128, 9); }
      if (ft === 'houses') { for (let i = -1; i < 5; i++) { const x0 = i * 250 - 10; P.bricks(g, x0, x0 + 240, 110, 300, ['#c2705a', '#b9644f', '#d29a7a', '#a8624f', '#c2705a', '#b9644f'][i + 1], R); P.windowP(g, x0 + 60, 140, 28, 34); P.windowP(g, x0 + 180, 140, 28, 34); P.doorP(g, x0 + 120, 300, 36, 70, ['#4c7399', '#c4574f', '#6f9a8e', '#e0a43e', '#4c7399', '#c4574f'][i + 1]); P.windowP(g, x0 + 60, 230, 28, 36); P.windowP(g, x0 + 180, 230, 28, 36); } }
      if (ft === 'doorstep') { P.bricks(g, -4, W + 4, 60, 300, '#c2705a', R); P.doorP(g, 480, 330, 130, 250, '#4c7399'); box(g, 420, 330, 540, 344, '#e6dfd0', 0.3); const pb = paint(g, '#c4574f', PS); setD(pb, rectD(740, 250, 780, 340)); wash(pb, '#c4574f', 0.8); pen(g, PS).setAttribute('d', 'M748 275 l24 0'); box(g, 440, 340, 520, 352, '#b99f84', 0.5); label(g, 'Welcome (probably)', 480, 349, 6, 700); }
      if (ft === 'banners') { ['#4c7399', '#e6853a', '#6f9a8e', '#c4574f'].forEach((c, i) => { const bn = paint(g, c, PS); setD(bn, `M${100 + i * 220} 20 l80 0 l0 120 l-40 -16 l-40 16Z`); wash(bn, c, 0.7); label(g, ['CAREERS', 'JOBS', 'PLACEMENTS', 'HIRING'][i], 140 + i * 220, 70, 11, 700, '#fff'); }); }
      if (ft === 'stalls') { [160, 480, 800].forEach((x, i) => { box(g, x - 90, 250, x + 90, 340, ['#e0a43e', '#6f9a8e', '#7a6aa8'][i], 0.6, PS * 1.2); box(g, x - 100, 228, x + 100, 250, ['#c4574f', '#4c7399', '#e6853a'][i], 0.7); label(g, ['CAREERS', 'FREE PENS', 'GRAD JOBS'][i], x, 244, 11, 700); }); }
      if (ft === 'ticket') { box(g, 870, 190, 920, 290, '#4c7399', 0.7); label(g, 'TAKE A', 895, 215, 6, 700, '#fff'); label(g, 'TICKET', 895, 224, 6, 700, '#fff'); }
      if (ft === 'pillars') { [100, 330, 630, 860].forEach((x) => { box(g, x - 16, 60, x + 16, 340, '#e6dfd0', 0.5, PS * 1.2); }); box(g, -4, 40, W + 4, 62, '#d9d2c0', 0.5); }
      if (ft === 'menu') { box(g, 120, 80, 340, 170, '#26302c', 0.85, PS * 1.2); label(g, 'MENU', 230, 104, 12, 700, '#f4efe0'); label(g, 'Soup of the day:', 230, 128, 7.5, 700, '#f4efe0'); label(g, 'ask nicely', 230, 140, 7.5, 700, '#f4efe0'); }
      if (ft === 'sign') box(g, 400, 36, 560, 70, '#f4efe0', 0.4), label(g, d.sign || '', 480, 60, 12);
      if (ft === 'terrace') { P.bricks(g, -70, W + 70, 30, 330, '#c2705a', R); box(g, -70, 30, W + 70, 40, '#e6dfd0', 0.3); [150, 810].forEach((x) => { P.windowP(g, x, 70, 52, 62, 2, 3); P.windowP(g, x, 200, 52, 62, 2, 3); }); P.windowP(g, 480, 64, 52, 62, 2, 3); pen(g, PS * 1.8).setAttribute('d', 'M900 30 L900 330 M906 30 L906 330');
        P.doorP(g, 480, 330, 96, 196, '#3f6f9a'); box(g, 450, 170, 510, 228, '#dfe9ee', 0.6, PS); let fr = ''; for (let i = 0; i < 6; i++) fr += `M${454 + i * 10} 172 l${(i % 2 ? 4 : -4)} 54 `; pen(g, PD * 0.6).setAttribute('d', fr); box(g, 432, 124, 528, 148, '#c9ccd2', 0.5, PS); T(g, '14', 480, 143, 15); const lb = shape(g, PS); setD(lb, rectD(462, 252, 498, 262)); lb.setAttribute('fill', '#2d303b'); pen(g, PD).setAttribute('d', 'M464 257 l32 0'); box(g, 410, 330, 550, 344, '#e6dfd0', 0.3); }
      if (ft === 'hallway') { box(g, -400, -300, W + 400, 340, '#e8dcc8', 0.45); let wp = ''; for (let x = -40; x < W + 60; x += 38) wp += `M${x} 0 L${x} 335 `; pen(g, PD * 0.5, '#c9b99a').setAttribute('d', wp); box(g, -4, 326, W + 4, 342, '#e6dfd0', 0.3);
        box(g, 410, 30, 550, 338, '#3f6f9a', 0.6, PS * 1.5); box(g, 436, 80, 524, 214, '#dfe9ee', 0.7, PS); let fr = ''; for (let i = 0; i < 9; i++) fr += `M${440 + i * 10} 82 l${(i % 2 ? 4 : -4)} 130 `; pen(g, PD * 0.6).setAttribute('d', fr);
        pen(g, PS * 1.2).setAttribute('d', 'M560 150 l30 0 M560 150 q8 -8 16 0'); const ch = pen(g, PS * 1.4); setD(ch, 'M538 150 q10 -2 14 8 q4 -14 14 -8'); el('circle', { cx: 480, cy: 250, r: 3, fill: '#c9a24a' }, g);
        [90, 150, 210].forEach((x, i) => { pen(g, PS * 1.3).setAttribute('d', `M${x} 130 l0 10`); const c = paint(g, ['#c4574f', '#4c7399', '#e0a43e'][i], PS); setD(c, `M${x - 14} 140 L${x + 14} 140 L${x + 18} 250 L${x - 18} 250Z`); wash(c, ['#c4574f', '#4c7399', '#e0a43e'][i], 0.7); }); box(g, 30, 300, 270, 340, '#8a6a4a', 0.5); box(g, 700, 190, 900, 330, '#d9d6cc', 0.5); let rd = ''; for (let x = 706; x < 900; x += 14) rd += `M${x} 196 l0 128 `; pen(g, PD).setAttribute('d', rd); }
      if (ft === 'sofa') { box(g, 40, 210, 400, 330, '#7a8aa8', 0.7, PS * 1.3); box(g, 20, 250, 70, 335, '#6a7a98', 0.7); box(g, 370, 250, 420, 335, '#6a7a98', 0.7); let cu = ''; for (let x = 120; x < 380; x += 90) cu += `M${x} 250 l0 80 `; pen(g, PD).setAttribute('d', cu); const rg = el('ellipse', { cx: 480, cy: 410, rx: 300, ry: 38, fill: '#c9b3a0', stroke: '#1c1c1c', 'stroke-width': PS }, L.ground); wash(rg, '#b9654f', 0.4); }
      if (ft === 'whiteboard') { box(g, 540, 50, 900, 232, '#f8f6ee', 0.2, PS * 1.5); box(g, 536, 232, 904, 238, '#8a8f98', 0.6); T(g, "CAN'T", 720, 82, 22, '#c4574f'); pen(g, PS * 1.2, '#c4574f').setAttribute('d', 'M672 92 l96 0'); for (let i = 0; i < 5; i++) { const cx = 580 + i * 70; box(g, cx - 28, 110, cx + 28, 210, '#fffdf4', 0.3, PD * 1.4); } const ic = pen(g, PS * 1.1); setD(ic, 'M566 168 l28 0 l0 22 l-28 0Z M572 168 l0 -6 l16 0 l0 6 M636 130 l0 36 M636 176 l0 0 M698 150 q14 -18 28 0 q0 14 -14 14 q-14 0 -14 -14 M770 138 l28 0 l0 28 l-28 0Z M776 174 l16 0 M836 146 l24 0 l0 20 l-24 0Z M840 150 l16 12'); }
      if (ft === 'tvunit') { box(g, 660, 270, 850, 336, '#8a6a4a', 0.55, PS); }
      if (ft === 'aisle') { box(g, -400, -300, W + 400, 340, '#eef0ea', 0.5); for (let x = 60; x < W; x += 180) { box(g, x - 30, 6, x + 30, 16, '#fffbec', 0.2, PD); } [[-20, 150, 40, 330], [330, 630, 80, 300]].forEach(([x0, x1, yT, yB], rI) => { box(g, x0, yT, x1, yB, '#d9d4c6', 0.4, PS * 1.2); for (let r = 0; r < 4; r++) { const ry = yT + 14 + r * ((yB - yT - 20) / 4); pen(g, PS).setAttribute('d', `M${x0} ${ry + 38} L${x1} ${ry + 38}`); const cols = ['#c4574f', '#4c7399', '#8a9a62', '#e0a43e', '#7a6aa8', '#6f9a8e', '#d27a3a']; for (let x = x0 + 4; x < x1 - 8; x += 16) { const c = cols[Math.floor(R(0, 6.99))], h = R(18, 34); const bx = paint(g, c, PD * 1.1); setD(bx, rectD(x, ry + 38 - h, x + 12, ry + 38)); wash(bx, c, 0.65); } } }); [[-20, 150], [330, 630]].forEach(([x0, x1], k) => { for (let x = x0 + 10; x < x1; x += 52) { const tg = paint(g, '#fff1a8', PD); setD(tg, rectD(x, 108 + (k * 4), x + 20, 116 + (k * 4))); } }); box(g, 700, 60, 940, 330, '#cfe3ea', 0.5, PS * 1.2); for (let x = 760; x < 940; x += 60) pen(g, PS).setAttribute('d', `M${x} 60 l0 270`); T(g, 'AISLE 7: BEANS & REGRET', 480, 28, 9, '#c4574f'); pen(g, PD).setAttribute('d', 'M470 14 l0 6 M520 14 l0 6'); let ck = ''; for (let i = 0; i < 20; i++) ck += `M${i * 50 - 60} 340 L${i * 50 - 60 - (i * 50 - 60 - 480) * 0.5} ${H + 40} `; pen(L.ground, PD * 0.6).setAttribute('d', ck); }
      if (ft === 'pond') { const pd = el('ellipse', { cx: 760, cy: 360, rx: 120, ry: 26, fill: '#bcd6e4', stroke: '#1c1c1c', 'stroke-width': PS }, L.ground); pen(L.ground, PD).setAttribute('d', 'M700 360 q10 -4 20 0 M780 366 q10 -4 20 0'); }
      if (ft === 'parktrees') { [60, 330, 560, 900].forEach((x, i) => props.push(P.tree(L.mid, x, 330, 170 - (i % 2) * 22, 62 - (i % 2) * 10, 5 + i))); const pt_ = shape(L.ground, PS); setD(pt_, `M400 330 L470 330 L720 ${H + 40} L260 ${H + 40}Z`); wash(pt_, '#efe8d8', 0.3); P.bench(L.mid, 160, 400, -1); const hd = shape(g, PS); setD(hd, `M-70 330 ${Array.from({ length: 72 }, (_, i) => `q7 -11 14 0`).join(' ')} L${W + 70} 342 L-70 342Z`); wash(hd, '#8db279', 0.5); }
      if (ft === 'bin') { const bn = paint(L.mid, '#5a6d5a', PS * 1.2); setD(bn, 'M40 470 L50 410 L92 410 L102 470Z'); wash(bn, '#5a6d5a', 0.7); box(L.mid, 44, 402, 98, 410, '#4a5b4a', 0.8); pen(L.mid, PD).setAttribute('d', 'M52 420 l-2 40 M71 420 l0 40 M90 420 l2 40'); label(L.mid, 'BIN', 71, 442, 11); }
      if (ft === 'moon') { const mn = el('circle', { cx: 120, cy: 90, r: 26, fill: '#f6f1d8', stroke: '#1c1c1c', 'stroke-width': PS }, g); box(g, 70, 40, 180, 150, '#2f3a62', 0.9, PS * 1.5); el('circle', { cx: 140, cy: 84, r: 16, fill: '#f6f1d8', stroke: '#1c1c1c', 'stroke-width': 0.8 }, g); pen(g, PS * 1.5).setAttribute('d', 'M125 40 l0 110 M70 95 l110 0'); }
      if (ft === 'office_counter') { box(g, -40, 250, W + 40, 344, '#c9a77c', 0.5, PS * 1.3); box(g, -50, 238, W + 50, 254, '#8a6a4a', 0.55); for (let k = 0; k < 3; k++) { const x0 = 70 + k * 300; box(g, x0, 130, x0 + 220, 238, '#bcd6e4', 0.35, PS * 1.2); box(g, x0 + 80, 232, x0 + 140, 240, '#2d303b', 0.8); T(g, ['ENQUIRIES', 'PAYMENTS', 'HELP DESK'][k], x0 + 110, 120, 10); } pen(g, PS).setAttribute('d', 'M150 254 l0 90 M450 254 l0 90 M750 254 l0 90'); for (let x = 40; x < 420; x += 62) { box(g, x, 306, x + 40, 316, '#4c7399', 0.7); pen(g, PS * 1.3).setAttribute('d', `M${x + 6} 316 l0 22 M${x + 34} 316 l0 22`); } }
      if (ft === 'vault') { const vd = el('circle', { cx: 850, cy: 190, r: 70, fill: '#cfd3d8', stroke: '#1c1c1c', 'stroke-width': PS * 1.5 }, g); el('circle', { cx: 850, cy: 190, r: 50, fill: 'none', stroke: '#1c1c1c', 'stroke-width': PS }, g); let sp = ''; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sp += `M850 190 L${f(850 + 40 * Math.cos(a))} ${f(190 + 40 * Math.sin(a))} `; } pen(g, PS * 1.2).setAttribute('d', sp); el('circle', { cx: 850, cy: 190, r: 8, fill: '#c9a24a', stroke: '#1c1c1c', 'stroke-width': 0.8 }, g); }
      if (ft === 'poster') { box(g, 780, 70, 860, 150, '#c9e7c0', 0.7); label(g, 'Hang in there,', 820, 120, 5.4, 700); label(g, 'exam week', 820, 128, 5.4, 700); }
    }
    const horizon = d.horizon ?? (d.kind === 'room' ? 240 : 215);
    const lanes = d.kind === 'room' ? mkLanes(horizon, 372, 408) : mkLanes(horizon, 336, 366);
    const crowd: BgSpec[] = d.kind === 'street' ? [{ kind: 'walker', lane: 'mid', from: -60, at: 0, seed: 91 }, { kind: 'walker', lane: 'far', from: W + 60, at: 0.4, seed: 92 }] : [];
    if (!o.gags.length) o.gags = d.defaultGags;
    return finish(name, o, { lanes, horizon, crowd, props, ambience: d.amb, seats: d.features.includes('parktrees') ? [160] : undefined }, d.slots, true);
  };
}

export const LOCATIONS: Record<string, (o: Opts) => Loc> = {
  jungle_garden: (o: Opts) => jungleGarden(finish, o), campus_quad: campus, lecture_hall: lecture, kitchen, high_street: highStreet,
  student_house: stubBuilder('student_house', { kind: 'room', wall: '#e3d6b8', floor: '#b8a07c', features: ['window', 'sofa', 'whiteboard', 'tvunit'], slots: { basket_cat: { x: 470, y: 340 }, tv_static: { x: 755, y: 276 }, pizza_tower: { x: 450, y: 400 } }, amb: 'room', defaultGags: ['basket_cat', 'tv_static', 'pizza_tower'] }),
  student_house_street: stubBuilder('student_house_street', { kind: 'street', wall: '', floor: '#cfe4b4', features: ['houses'], slots: { pigeon: { x: 700, y: 420, s: 1 }, dog: { x: 200, y: 450, s: 1.4 }, sandwich_board: { x: 860, y: 470 } }, amb: 'street', defaultGags: ['pigeon', 'dog', 'sandwich_board'] }),
  council_office: stubBuilder('council_office', { kind: 'room', wall: '#dfe6e8', floor: '#aab3b8', features: ['office_counter', 'ticket'], slots: { plant_label: { x: 880, y: 340 }, clock_tea: { x: 480, y: 66, r: 16 }, forms_stack: { x: 330, y: 238 }, number_display: { x: 480, y: 28 } }, amb: 'office', defaultGags: ['plant_label', 'clock_tea', 'forms_stack'] }),
  library: stubBuilder('library', { kind: 'room', wall: '#e8dcc2', floor: '#b8a07c', features: ['shelves', 'window', 'desk'], slots: { banana_mark: { x: 300, y: 300 }, plant: { x: 480, y: 340, s: 1.2 }, cat: { x: 800, y: 276 } }, amb: 'library', defaultGags: ['plant', 'banana_mark', 'cat'] }),
  job_fair: stubBuilder('job_fair', { kind: 'room', wall: '#e8e2d2', floor: '#b8b0a0', features: ['banners', 'stalls'], slots: { plant: { x: 40, y: 340, s: 1.2 }, pigeon: { x: 900, y: 440, s: 1 }, party_hat: { x: 480, y: 232 } }, amb: 'hall', defaultGags: ['plant', 'pigeon', 'party_hat'] }),
  cafe_workplace: stubBuilder('cafe_workplace', { kind: 'room', wall: '#ead9bd', floor: '#9a7c5c', features: ['counter', 'menu', 'window'], slots: { steam: { x: 500, y: 238 }, plant: { x: 60, y: 340, s: 1.2 }, party_hat: { x: 700, y: 238 } }, amb: 'cafe', defaultGags: ['steam', 'plant', 'party_hat'] }),
  bus_stop: stubBuilder('bus_stop', { kind: 'street', wall: '', floor: '#cdd2d6', sky: '#c9d3dc', features: ['shelter'], slots: { timetable: { x: 300, y: 250 }, bus_cycle: { y: 410, stop: 380 }, pigeon: { x: 700, y: 440, s: 1.1 }, umbrella: { x: 470, y: 250, w: 170 } }, amb: 'street', defaultGags: ['timetable', 'bus_cycle', 'pigeon'] }),
  bedroom_laptop: stubBuilder('bedroom_laptop', { kind: 'room', wall: '#c9d0e0', floor: '#8a7a68', features: ['moon', 'bed', 'desk', 'laptop', 'lamp'], slots: { sock_lamp: { x: 798, y: 224 }, cat_poster: { x: 320, y: 110 }, laundry_pile: { x: 460, y: 346 } }, amb: 'night_room', defaultGags: ['sock_lamp', 'cat_poster', 'laundry_pile'] }),
  park: stubBuilder('park', { kind: 'street', wall: '', floor: '#cfe4b4', sky: '#d9e7f1', horizon: 215, features: ['parktrees', 'pond', 'bin'], slots: { duck: { x: 760, y: 362 }, squirrel: { x: 560, y: 505, s: 1.5 }, crisp_packet: { x: 520, y: 500 }, kite_tree: { x: 330, y: 120 } }, amb: 'outdoor', defaultGags: ['duck', 'squirrel', 'kite_tree'] }),
  supermarket: stubBuilder('supermarket', { kind: 'room', wall: '#eef0ea', floor: '#cfd3cf', horizon: 230, features: ['aisle'], slots: { onion_trolley: { x: 850, y: 470 }, reduced_sticker: { x: 480, y: 214 }, wet_floor: { x: 220, y: 372 } }, amb: 'office', defaultGags: ['onion_trolley', 'reduced_sticker', 'wet_floor'] }),
  bank: stubBuilder('bank', { kind: 'room', wall: '#e3e6df', floor: '#a9afa0', features: ['pillars', 'counter', 'glass', 'ticket', 'vault'], slots: { fishbowl: { x: 150, y: 150 }, plant: { x: 60, y: 340, s: 1.4 }, party_hat: { x: 895, y: 188 } }, amb: 'office', defaultGags: ['fishbowl', 'plant', 'party_hat'] }),
  doorstep: stubBuilder('doorstep', { kind: 'street', wall: '', floor: '#d9d4c6', features: ['terrace'], slots: { letterbox_pigeon: { x: 480, y: 252, s: 0.5 }, doormat: { x: 480, y: 356 }, cat_window: { x: 150, y: 128, s: 0.6 } }, amb: 'street', defaultGags: ['letterbox_pigeon', 'doormat', 'cat_window'] }),
  doorstep_inside: stubBuilder('doorstep_inside', { kind: 'room', wall: '#e8dcc8', floor: '#9a8468', features: ['hallway'], slots: { frosted_shadow: { x: 480, y: 120 }, shoe_lonely: { x: 100, y: 345 }, post_pile: { x: 430, y: 372 } }, amb: 'room', defaultGags: ['frosted_shadow', 'shoe_lonely', 'post_pile'] }),
};
LOCATIONS.post_box_doorstep = LOCATIONS.doorstep;
LOCATIONS.student_house_street = LOCATIONS.student_house_street;
/** locations under open sky: they get birds unless the spec says "birds": false */
export const OUTDOOR = ['bus_stop', 'campus_quad', 'high_street', 'park', 'student_house_street'];
export const STUBS = ['student_house_street', 'library', 'job_fair', 'cafe_workplace'];   // everything else is now fully drawn
