// Summer 1914 — a European street, late afternoon into dusk. 15 seconds, deterministic.
import { el, pen, shape, blot, f, run, PAPER } from '../lib/ink.ts';
import { pointerWind, smooth, lerp, clamp, wobble, seeded, ease } from '../lib/motion.ts';
import { palette, applyPalette, mix, rgb, toRGB } from '../lib/daynight.ts';
import { svg, defs, L, W, H, GY, FAR_KERB, NEAR_KERB, PS, PD, washes, wash, tint, wins, applyTints, rand } from './ctx.ts';
import { building, awning, hangLamp, chimneys, windowAt } from './buildings.ts';
import { buildGround, wires, createLamp, createTable, createChair, o_rail } from './props.ts';
import { createPerson, createSeated } from './people.ts';
import { createCart, createTram, createCyclist } from './vehicles.ts';
import { createPigeon, createSmoke } from './critters.ts';

const q = new URLSearchParams(location.search);
const wind = pointerWind(svg, 0.35);

// ------------------------------------------------------------------ time of day
const TAU: Array<[number, number]> = [[0, 0.665], [8, 0.72], [15, 0.775]];
const tauAt = (t: number) => { for (let i = 1; i < TAU.length; i++) if (t <= TAU[i][0]) { const [a, b] = [TAU[i - 1], TAU[i]]; return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } return TAU[TAU.length - 1][1]; };

// ------------------------------------------------------------------ sky
const skyGrad = el('linearGradient', { id: 'ls-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
const sTop = el('stop', { offset: 0 }, skyGrad), sBot = el('stop', { offset: 1 }, skyGrad);
el('rect', { x: 0, y: 0, width: W, height: GY + 4, fill: 'url(#ls-sky)' }, L.sky);
const starsG = el('g', {}, L.sky);
const stars = Array.from({ length: 22 }, () => ({ x: rand(8, 950), y: rand(6, 58), p: rand(0, 6), n: el('path', {}, starsG) }));
stars.forEach((s) => s.n.setAttribute('d', `M${f(s.x - 2)} ${f(s.y)} L${f(s.x + 2)} ${f(s.y)} M${f(s.x)} ${f(s.y - 2)} L${f(s.x)} ${f(s.y + 2)}`));
stars.forEach((s) => { s.n.setAttribute('stroke', '#efe6cf'); s.n.setAttribute('stroke-width', 0.7); s.n.setAttribute('stroke-linecap', 'round'); });
const sunGlow = el('circle', { cx: 770, cy: 214, r: 150, fill: 'url(#ls-sunglow)', opacity: 0 }, L.sky);
const sun = el('circle', { cx: 770, cy: 214, r: 13, fill: '#f6d8a4', stroke: 'currentColor', 'stroke-width': PS }, L.sky);
const moon = el('path', { d: 'M882 44 a15 15 0 1 0 12 24 a12 12 0 1 1 -12 -24Z', fill: '#efe6cf', opacity: 0 }, L.sky);
const clouds = [[60, 52, 1], [400, 30, 0.8], [690, 66, 1.1], [880, 28, 0.7]].map(([x, y, k]) => {
  const n = el('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': PD, 'stroke-linecap': 'round', opacity: 0.45 }, L.sky);
  return { n, x, y, k };
});

// ------------------------------------------------------------------ far backdrop: spire, side-street skyline
const farG = L.far;
// church tower behind the middle of the street
{
  const tx = 410;
  const tw = shape(farG, PS); tw.setAttribute('d', `M${tx - 14} 170 L${tx - 14} 62 L${tx + 14} 62 L${tx + 14} 170Z`); wash(tw, '#e2d7c3', 0.3);
  const sp = shape(farG, PS); sp.setAttribute('d', `M${tx - 16} 62 L${tx} 6 L${tx + 16} 62Z`); wash(sp, '#7a828c', 0.4);
  pen(farG, PD).setAttribute('d', `M${tx - 14} 80 L${tx + 14} 80 M${tx - 14} 116 L${tx + 14} 116 M${tx - 7} 62 L${tx} 12 M${tx + 7} 62 L${tx} 12`);
  const arch = (cx: number) => `M${cx - 4} 112 L${cx - 4} 92 A4 4 0 0 1 ${cx + 4} 92 L${cx + 4} 112Z`;
  const ar = el('path', { d: arch(tx - 7) + ' ' + arch(tx + 7), fill: '#2a2522' }, farG);
  const clock = el('circle', { cx: tx, cy: 98 + 18, r: 0.01 }, farG);
  el('circle', { cx: tx, cy: 130, r: 0.01 }, farG);
  pen(farG, PS * 1.2).setAttribute('d', `M${tx} 6 L${tx} 0 M${tx - 2.4} 3 L${tx + 2.4} 3`);
  const ck = el('circle', { cx: tx, cy: 71, r: 5, fill: PAPER, stroke: 'currentColor', 'stroke-width': PS }, farG);
  pen(farG, PD * 1.2).setAttribute('d', `M${tx} 71 L${tx} 67.4 M${tx} 71 L${tx + 2.6} 72.4`);
}
// side street opening (x 740..800): hazy far buildings, a factory chimney
{
  const g = el('g', { opacity: 0.62 }, farG);
  const bk = shape(g, PD * 1.4); bk.setAttribute('d', 'M735 350 L735 288 L752 288 L752 270 L772 270 L772 292 L788 292 L788 276 L806 276 L806 350Z'); wash(bk, '#d7cdbf', 0.3);
  const ch = shape(g, PD * 1.4); ch.setAttribute('d', 'M758 270 L759 196 L765 196 L766 270Z'); wash(ch, '#cfc2b0', 0.3);
  let d = ''; for (let x = 740; x < 804; x += 7) for (let y = 296; y < 340; y += 11) d += `M${x} ${y} l3.4 0 l0 5 l-3.4 0Z `;
  pen(g, PD * 0.8).setAttribute('d', d);
  const sm = pen(g, PD); sm.setAttribute('d', 'M762 192 q-8 -10 2 -18 q10 -8 0 -18');
}

// ------------------------------------------------------------------ buildings
const defsB = [
  { x: -10, w: 128, floors: 4, roof: 'mansard', ground: 'shop', name: 'MODES', tint: '#f0e4d0', shutters: true, flowers: true, chimneys: [0.22, 0.72], sil: [2, 1] },
  { x: 118, w: 108, floors: 3, roof: 'flat', ground: 'door', tint: '#f2e7d2', balcony: true, doorCol: '#4d5f58', ped2: true },
  { x: 226, w: 126, floors: 4, roof: 'gable', ground: 'shop', name: 'TABAC', tint: '#e5e7de', archTop: true, balcony: true, doorCol: '#6b3f38' },
  { x: 352, w: 120, floors: 3, roof: 'mansard', ground: 'door', tint: '#ecdcc9', shutters: true, doorCol: '#51483f', chimneys: [0.8], sil: [1, 2] },
  { x: 472, w: 176, floors: 4, roof: 'mansard', ground: 'cafe', tint: '#f4e9d3', balcony: true, chimneys: [0.15, 0.55, 0.85], sil: [3, 3] },
  { x: 648, w: 92, floors: 3, roof: 'flat', ground: 'shop', name: 'PHARMACIE', tint: '#e8e3d6', flowers: true, ped2: true, doorCol: '#4b5e57' },
  { x: 800, w: 170, floors: 4, roof: 'mansard', ground: 'arch', tint: '#eadfcd', shutters: true, chimneys: [0.3, 0.7], archTop: true, balcony: true, sil: [2, 3] },
];
defsB.forEach((b) => building(b));
const aw = awning(476, 644, GY - 66, GY - 38);
const hl = hangLamp(481, GY - 78);
{
  // a few little extras on the café front: menu board
}
buildGround();
const WIRE_Y = 258;
wires(WIRE_Y);
const smoke = createSmoke(chimneys.map((c, i) => ({ x: c.x, y: c.y, on: 1 })));

// ------------------------------------------------------------------ actors
const actors: any[] = [];
const add = (a: any) => { actors.push(a); return a; };

const LAMPX = 330;
const lamp = add(createLamp(LAMPX, FAR_KERB + 2));
let lampOnT = 1e9;
const lamplighter = add(createPerson({
  kind: 'man', s: 0.56, dir: 1, x: 84, y: 382, coat: '#5a564d', trousers: '#3d3d44', hat: 'cap', hatCol: '#3f3d3a', prop: 'pole',
  gopts: { period: 0.92 }, phase: 0.3,
  lighter: { stopX: LAMPX - 46, lamp: [LAMPX, lamp.top[1]], hand: [58, 42], onLight: (t: number) => { lampOnT = t; } },
}));

// café guests, tables, chairs
const cafeY = 379;
[[486, 1], [536, -1]].forEach(([tx, d]) => {
  add(createTable(tx, cafeY + 1));
  add(createChair(tx + (d === 1 ? -29 : 29), cafeY - 2, d));
});
add(createSeated({ x: 486 - 20, y: cafeY, s: 0.56, dir: 1, woman: true, coat: '#8d6f78', hat: 'wide', hatCol: '#5c4a4f', ph: 0.4 }));
add(createSeated({ x: 536 + 20, y: cafeY, s: 0.56, dir: -1, coat: '#6f7480', hat: 'bowler', hatCol: '#2d2c30', read: true, ph: 1.3 }));
add(createTable(620, cafeY + 1));
add(createChair(620 - 29, cafeY - 2, 1));
add(createSeated({ x: 620 - 20, y: cafeY, s: 0.56, dir: 1, coat: '#7a6b57', hat: 'boater', hatCol: '#e5d6a4', ph: 2.4 }));

// pedestrians — near pavement
const gentleman = add(createPerson({ kind: 'man', s: 0.85, dir: 1, x: 230, y: 531, coat: '#5b6068', trousers: '#3b3d45', hat: 'bowler', hatCol: '#2d2c30', prop: 'cane', gopts: { period: 1.04 }, phase: 0.1 }));
const parasolLady = add(createPerson({ kind: 'woman', s: 0.8, dir: 1, x: 110, y: 508, coat: '#7e9aa0', hat: 'wide', hatCol: '#5c4a4f', prop: 'parasol', paraCol: '#b8706c', gait: 'shuffle', gopts: { stride: 20, period: 0.98 }, phase: 0.55 }));
const briefcase = add(createPerson({ kind: 'man', s: 0.82, dir: 1, x: -20, y: 518, coat: '#85796a', trousers: '#aaa497', hat: 'boater', hatCol: '#e5d6a4', prop: 'case', gopts: { period: 0.96, stride: 25 }, phase: 0.8 }));
const mother = add(createPerson({ kind: 'woman', s: 0.82, dir: 1, x: 360, y: 522, coat: '#6c7d92', hat: 'wide', hatCol: '#4f3b37', prop: 'basket', gait: 'shuffle', gopts: { stride: 21, period: 0.88 }, phase: 0.2 }));
const motherSpeed = 21 / (0.64 * 0.88) * 0.82;
// the boy keeps pace with his mother: same px/s from a shorter, quicker step
const boyPeriod = 20 / (0.62 * (motherSpeed / 0.54));
const boy = add(createPerson({ kind: 'boy', s: 0.54, dir: 1, x: 398, y: 526, coat: '#7f6a52', trousers: '#4a4d57', hat: 'cap', hatCol: '#6d5b3e', gopts: { thigh: 17, shin: 17, stride: 20, period: boyPeriod, lift: 3, ankleY: 118.4 }, phase: 0.45 }));
// pedestrians — far pavement
const farMan = add(createPerson({ kind: 'man', s: 0.52, dir: -1, x: 960, y: 374, coat: '#6c6a6e', trousers: '#45464d', hat: 'bowler', hatCol: '#2d2c30', gopts: { period: 0.98 }, phase: 0.3 }));
const farLady = add(createPerson({ kind: 'woman', s: 0.54, dir: 1, x: 676, y: 378, coat: '#9a7f8a', hat: 'wide', hatCol: '#4f3b37', gait: 'shuffle', gopts: { stride: 19, period: 0.92 }, phase: 0.7 }));
// newspaper boy at the right-hand corner, calling out
const newsboy = add(createPerson({ kind: 'boy', s: 0.62, dir: -1, x: 918, y: 527, coat: '#6f7b6a', trousers: '#4a4d57', hat: 'cap', hatCol: '#5a4a3a', prop: 'paper', go: () => 0, cyc: 0.4, phase: 0 }));

// vehicles
const tram = add(createTram({ x: -175, y: o_rail, speed: 85, wireY: WIRE_Y }));
const cart = add(createCart({ x: 868, y: 474, s: 0.78, dir: -1 }));
const cyclist = add(createCyclist({ x: 1030, y: 487, s: 0.78, dir: -1, speed: 82 }));

// pigeons
const roofs = { b4: [[548, 78.5], [596, 78.5], [512, 78.5]], b6: [[868, 78.5], [900, 78.5]], b5: [[690, 145]], b2: [[287, 54]], b3: [[386, 132], [430, 132]], b1: [[170, 144], [205, 144]] };
const mkPig = (o: any) => add(createPigeon(o));
// group A: on the near pavement, right of centre; the cyclist startles them
const groupA = [
  mkPig({ x: 640, y: 536, s: 0.8, dir: -1, seed: 3, peck0: 0.4, roostX: 868, roostY: 78.5, roostS: 0.34 }),
  mkPig({ x: 664, y: 539, s: 0.8, dir: 1, seed: 8, peck0: 1.1, roostX: 900, roostY: 78.5, roostS: 0.34 }),
  mkPig({ x: 612, y: 538, s: 0.8, dir: 1, seed: 12, peck0: 1.7, roostX: 596, roostY: 78.5, roostS: 0.34 }),
  mkPig({ x: 690, y: 537, s: 0.8, dir: -1, seed: 5, peck0: 0.9, roostX: 690, roostY: 145, roostS: 0.34 }),
];
// group B: by the lamp; they rise when the lamp-lighter lights it
const groupB = [
  mkPig({ x: 376, y: 383, s: 0.38, dir: 1, seed: 6, peck0: 0.6, roostX: 386, roostY: 132, roostS: 0.3 }),
  mkPig({ x: 392, y: 385, s: 0.38, dir: -1, seed: 9, peck0: 1.3, roostX: 430, roostY: 132, roostS: 0.3 }),
  mkPig({ x: 405, y: 383, s: 0.38, dir: -1, seed: 2, peck0: 2.0, roostX: 287, roostY: 54, roostS: 0.3 }),
];
// roost sitters
mkPig({ x: 548, y: 78.5, s: 0.34, dir: -1, perched: true, roostX: 548, roostY: 78.5, roostS: 0.34, roostDir: -1, seed: 21 });
mkPig({ x: 170, y: 144, s: 0.34, dir: 1, perched: true, roostX: 170, roostY: 144, roostS: 0.34, roostDir: 1, seed: 22 });
mkPig({ x: 205, y: 144, s: 0.34, dir: -1, perched: true, roostX: 205, roostY: 144, roostS: 0.34, roostDir: -1, seed: 23 });
groupA.forEach((p) => p.setFlight(0, 0, 0.34, 1.6));
groupA.forEach((p, i) => p.setFlight(([868, 900, 596, 690] as number[])[i], ([78.5, 78.5, 78.5, 145] as number[])[i], 0.34, 1.5 + i * 0.12));
groupB.forEach((p, i) => p.setFlight(([386, 430, 287] as number[])[i], ([132, 132, 54] as number[])[i], 0.3, 1.3 + i * 0.15));

// ------------------------------------------------------------------ tone overlay
const tone = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f2a35a', opacity: 0 }, L.tone);
const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000', opacity: 0 }, L.tone);

let P: any = palette(tauAt(0));
const WARM = toRGB('#ffd58a'), WARM2 = toRGB('#f3a850');
const glassDay = toRGB('#c9d3dc'), glassNight = toRGB('#1d2440'), glassGold = toRGB('#f1cfa4');
let lampLit = 0;

run((t: number, dt: number) => {
  const tau = tauAt(t);
  P = palette(tau);
  applyPalette(svg as any, P);
  applyTints(P);
  wind.step(t);
  const wv = wind.value + (t > 5.5 && t < 8.5 ? Math.sin((t - 5.5) / 3 * Math.PI) * 0.7 : 0); // one small gust mid-way

  // sky
  sTop.setAttribute('stop-color', rgb(P.top)); sBot.setAttribute('stop-color', rgb(P.bottom));
  const sy = 205 + 3.8 * t;
  sun.setAttribute('cy', f(sy)); sunGlow.setAttribute('cy', f(sy));
  sun.style.fill = rgb(mix(toRGB('#f9ecc8'), toRGB('#f2a368'), P.sunset));
  sunGlow.setAttribute('opacity', f(0.35 + P.sunset * 0.65));
  sun.setAttribute('opacity', f(clamp(1 - P.night * 1.2, 0, 1)));
  moon.setAttribute('opacity', f(P.night * 0.9));
  stars.forEach((s) => s.n.setAttribute('opacity', f(P.night * (0.5 + 0.5 * Math.sin(t * 2.3 + s.p)))));
  clouds.forEach((c, i) => {
    const x = c.x + t * (0.5 + i * 0.12), k = c.k;
    c.n.setAttribute('d', `M${f(x)} ${f(c.y)} q${f(18 * k)} ${f(-10 * k)} ${f(38 * k)} ${f(-4 * k)} q${f(14 * k)} ${f(-13 * k)} ${f(36 * k)} ${f(-2 * k)} q${f(20 * k)} ${f(-3 * k)} ${f(28 * k)} ${f(6 * k)} M${f(x + 10 * k)} ${f(c.y + 6 * k)} q${f(30 * k)} ${f(3 * k)} ${f(70 * k)} 0`);
  });
  tone.setAttribute('opacity', f(P.sunset * 0.12));

  // lamps and windows
  const glass = mix(mix(glassDay, glassNight, P.inkT), glassGold, P.sunset * 0.5 * (1 - P.night));
  for (const w of wins) {
    const target = Math.max(w.base, smooth(w.thr, w.thr + 0.22, P.lamp));
    w.lit = lerp(w.lit, target, 0.1);
    w.pane.style.fill = rgb(mix(glass, mix(WARM, WARM2, (w.thr * 7) % 1), w.lit * 0.95));
    w.glow.setAttribute('opacity', f(w.lit * 0.62));
    if (w.sil) w.sil.setAttribute('opacity', f(0.35 + 0.65 * w.lit));
  }
  lampLit = lerp(lampLit, t > lampOnT ? 1 : 0, 0.07);
  lamp.pane.style.fill = rgb(mix(glass, toRGB('#fff0c4'), lampLit));
  lamp.glow.setAttribute('opacity', f(lampLit * 0.95));
  lamp.pool.setAttribute('opacity', f(lampLit * (0.35 + P.night * 0.35)));

  // things in the wind
  aw.draw(t, dt, wv);
  hl.draw(t, dt, wv);
  smoke.draw(t, dt, wv * 0.8, P);

  // actors
  for (const a of actors) {
    if (a.draw) a === tram ? a.draw(t, dt, wv, P, P.lamp) : a.draw(t, dt, wv);
  }
  // pigeons react
  const near = (p: any, who: any, r: number) => Math.abs(p.x - who.x) < r;
  groupA.forEach((p, i) => { if (p.mode() === 0 && (near(p, cyclist, 70 + i * 6) || near(p, mother, 40))) p.flush(t + i * 0.06); });
  groupB.forEach((p, i) => { if (p.mode() === 0 && t > lampOnT + 0.35 + i * 0.09) p.flush(t); });
  // z-order by ground line (airborne pigeons live above)
  const sorted = actors.filter((a) => a.g.parentNode === L.actors).sort((a, b) => a.y - b.y);
  sorted.forEach((a) => L.actors.appendChild(a.g));
  // fade in / out of the film
  const total = 15;
  fade.setAttribute('opacity', f(Math.max(1 - t / 0.6, (t - (total - 0.8)) / 0.8, 0)));
});
