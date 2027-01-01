// Horse and cart, tram, bicycle. Wheels roll without slipping; the horse's planted hooves stay put.
import { el, pen, shape, blot, paint, limb, solid, joint, shoe, place, f, pt, PAPER } from '../lib/ink.ts';
import { spring, pendulum, minJerk, ease, clamp, lerp, wobble } from '../lib/motion.ts';
import { PS, PD, L, tint, wash, wins, wins as W2 } from './ctx.ts';
import { label } from './buildings.ts';

// ------------------------------------------------------------------ horse + dray
export function createCart(o: any) {
  const { s, dir } = o;
  const pw = PS / s;
  const g = el('g', {}, L.actors);
  const S = 32, DUTY = 0.7, PERIOD = 1.2, speedU = S / (DUTY * PERIOD);
  const R = 17;
  // legs behind the body: far pair first
  const legDefs = [
    { c: 14, hip: [16, 76], off: 0.5, bend: -1, near: false }, // far hind
    { c: 56, hip: [58, 76], off: 0.75, bend: 1, near: false }, // far fore
    { c: 14, hip: [16, 76], off: 0.0, bend: -1, near: true },
    { c: 56, hip: [58, 76], off: 0.25, bend: 1, near: true },
  ];
  const legs = legDefs.map(() => limb(g, 5, pw));
  const hooves = legDefs.map(() => blot(g));
  // --- cart (behind horse in z)
  const cartG = el('g', {}, g);
  // barrels & sacks
  const loadG = el('g', {}, cartG);
  for (const bx of [-108, -88, -68]) {
    const bar = paint(loadG, '#a98760', pw); tint(bar, '#a98760');
    bar.setAttribute('d', `M${bx - 8} 50 Q${bx - 10.5} 62 ${bx - 8} 76 L${bx + 8} 76 Q${bx + 10.5} 62 ${bx + 8} 50Z`);
    pen(loadG, pw * 0.7).setAttribute('d', `M${bx - 9} 56 Q${bx} 59 ${bx + 9} 56 M${bx - 9.6} 66 Q${bx} 69 ${bx + 9.6} 66 M${bx - 8.8} 72 Q${bx} 74.4 ${bx + 8.8} 72`);
    pen(loadG, pw * 0.6).setAttribute('d', `M${bx - 8} 50 Q${bx} 47 ${bx + 8} 50`);
  }
  const sack = paint(loadG, '#cdbf9e', pw); tint(sack, '#cdbf9e');
  sack.setAttribute('d', 'M-60 76 Q-61 58 -54 56 Q-46 54 -44 60 Q-40 70 -42 76Z');
  pen(loadG, pw * 0.6).setAttribute('d', 'M-54 56 Q-52 60 -49 57');
  const bed = paint(cartG, '#8a6a4c', pw); tint(bed, '#8a6a4c');
  bed.setAttribute('d', 'M-122 76 L-24 76 L-24 84 L-122 84Z');
  pen(cartG, pw * 0.5).setAttribute('d', 'M-122 80 L-24 80 M-100 76 L-100 84 M-70 76 L-70 84 M-46 76 L-46 84');
  // seat box + driver bench
  const seat = paint(cartG, '#7a5d44', pw); tint(seat, '#7a5d44'); seat.setAttribute('d', 'M-54 62 L-28 62 L-28 76 L-54 76Z');
  // shafts
  pen(cartG, pw * 1.2).setAttribute('d', 'M-30 86 L66 72 M-30 82 L66 68');
  // wheel
  const wheel = el('g', {}, cartG);
  const wc = [-70, 103];
  const rim = el('circle', { cx: wc[0], cy: wc[1], r: R, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw * 1.3 }, wheel);
  el('circle', { cx: wc[0], cy: wc[1], r: R - 2.6, fill: 'none', stroke: 'currentColor', 'stroke-width': pw * 0.6 }, wheel);
  const spokes = el('g', {}, wheel);
  let sd = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; sd += `M${f(wc[0])} ${f(wc[1])} L${f(wc[0] + (R - 2.6) * Math.cos(a))} ${f(wc[1] + (R - 2.6) * Math.sin(a))} `; }
  pen(spokes, pw * 0.7).setAttribute('d', sd);
  blot(wheel).setAttribute('d', `M${wc[0] - 3} ${wc[1]} a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0Z`);
  // driver (seated on the bench)
  const driver = el('g', {}, g);
  const dLegs = [limb(driver, 4.2, pw), limb(driver, 4.2, pw)];
  dLegs.forEach((l) => { solid(l, '#5b5f66'); tint(l.g.querySelector('path'), '#5b5f66'); });
  const dShoes = [blot(driver), blot(driver)];
  const dBody = paint(driver, '#7b6f5e', pw); tint(dBody, '#7b6f5e');
  const dHead = el('ellipse', { rx: 3.6, ry: 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, driver);
  const dCap = paint(driver, '#43403f', pw); tint(dCap, '#43403f');
  const dStache = blot(driver);
  const dArm = limb(driver, 3.5, pw);
  const hip = [-38, 59];
  dLegs[0].draw([hip, [-18, 59], [-17, 78]], [0.3, 0.8]); shoe(dShoes[0], [-17, 77], 0);
  dLegs[1].draw([[-39, 58], [-20, 58.4], [-19, 77]], [0.3, 0.8]); shoe(dShoes[1], [-19, 76], 0);
  // horse upper body
  const upper = el('g', {}, g);
  const tail = pen(upper, pw * 1.1), mane = pen(upper, pw * 0.9);
  const horseBody = shape(upper, pw);
  horseBody.setAttribute('d', 'M10 42 Q30 36 50 42 L60 40 Q70 32 78 20 Q82 14 86 12 L90 14 Q100 26 108 38 Q112 44 106 46 L98 42 Q92 36 84 34 Q76 40 72 52 Q70 66 66 74 Q56 82 40 80 Q24 82 12 78 Q4 68 4 54 Q4 46 10 42Z');
  wash(horseBody, '#cbb9a2', 0.32);
  const hatch = pen(upper, pw * 0.5); hatch.setAttribute('d', 'M14 62 Q22 66 34 66 M12 68 Q22 72 36 72 M44 66 Q50 68 56 66 M16 52 Q24 56 30 56 M62 62 Q66 64 68 60');
  const ear = blot(upper); ear.setAttribute('d', 'M84.4 14 L86.6 3 L91.4 13Z');
  blot(upper).setAttribute('d', 'M94 22 a1.5 1.5 0 1 0 3 0 a1.5 1.5 0 1 0 -3 0Z');
  const harness = pen(upper, pw * 0.8); harness.setAttribute('d', 'M60 44 Q66 58 66 72 M34 43 Q36 60 34 79 M50 42 Q54 60 52 80 M96 38 Q100 42 103 44');
  const collar = paint(upper, '#7b4f3b', pw * 0.8); tint(collar, '#7b4f3b'); collar.setAttribute('d', 'M62 52 Q70 52 71 62 Q70 72 62 74 Q58 64 62 52Z');
  const pad = paint(upper, '#6a4a3a', pw * 0.8); tint(pad, '#6a4a3a'); pad.setAttribute('d', 'M38 41 Q46 38 52 42 L51 49 Q45 50 39 48Z');
  const reins = pen(g, pw * 0.6);
  const mSp = spring(25, 3.5), tailP = pendulum(7, 0.9);
  let phase = 0, x = o.x;
  const self: any = { g, y: o.y };
  const foot = (c: number, u: number): number[] => {
    u = ((u % 1) + 1) % 1;
    if (u < DUTY) return [c + S / 2 - (S * u) / DUTY, 117];
    const sw = (u - DUTY) / (1 - DUTY);
    return [c - S / 2 + S * minJerk(sw), 117 - 9 * Math.pow(Math.sin(Math.PI * sw), 1.2)];
  };
  self.draw = (t: number, dt: number, wind: number) => {
    phase += dt / PERIOD;
    const v = speedU * s;
    x += dir * v * dt;
    self.x = x;
    place(g, x, o.y, dir, s);
    legDefs.forEach((d, i) => {
      const a = foot(d.c, phase + d.off);
      const k = joint(d.hip, a, 21, 20.5, d.bend as 1 | -1);
      legs[i].draw([d.hip, k, a], [0.3, 0.6]);
      shoe(hooves[i], [a[0] - 1.5, a[1] + 1.5], 0);
    });
    // wheel rolls: angle = distance / radius
    wheelA += (speedU * dt) / R;
    spokes.setAttribute('transform', `rotate(${f((wheelA * 180) / Math.PI)} ${wc[0]} ${wc[1]})`);
    // body and head nod locked to the gait
    const bob = Math.sin(phase * Math.PI * 4 + 0.6) * 0.7;
    const nod = Math.sin(phase * Math.PI * 2 + 1.2) * 1.4;
    upper.setAttribute('transform', `translate(0 ${f(bob)}) rotate(${f(nod * 0.4)} 40 60)`);
    const tw = tailP.step(-wind * 0.5 + Math.cos(phase * Math.PI * 2) * 0.25, dt);
    tail.setAttribute('d', `M8 46 Q${f(0 + tw * 12)} 52 ${f(-1 + tw * 30)} 76 M9 47 Q${f(3 + tw * 10)} 56 ${f(2 + tw * 26)} 82 M7 47 Q${f(-4 + tw * 14)} 58 ${f(-6 + tw * 32)} 78`);
    const mw = mSp.step(-5 - wind * 3 - speedU * 0.05 + Math.sin(phase * Math.PI * 4) * 0.6, dt);
    let md = '';
    for (let i = 0; i < 6; i++) { const u = i / 5; const px = 62 + (78 - 62) * u, py = 38 + (20 - 38) * u; md += `M${f(px)} ${f(py)} q${f(-2 + mw * 0.3)} ${f(4)} ${f(-5 + mw * 0.7)} ${f(9 - u * 3)} `; }
    mane.setAttribute('d', md);
    // driver
    const br = Math.sin(phase * Math.PI * 4 + 0.2) * 0.6;
    const sh = [-38, 30 + br];
    dBody.setAttribute('d', `M${f(sh[0] - 6.4)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.4)} ${f(sh[0] + 5.6)} ${f(sh[1] + 1)} L${f(sh[0] + 6.4)} ${f(58)} L${f(sh[0] - 7.6)} ${f(58)}Z`);
    const hc = [sh[0] + 1.2, sh[1] - 9.4];
    dHead.setAttribute('cx', f(hc[0])); dHead.setAttribute('cy', f(hc[1]));
    dCap.setAttribute('d', `M${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)} Q${f(hc[0] - 6.4)} ${f(hc[1] - 9.4)} ${f(hc[0])} ${f(hc[1] - 10.2)} Q${f(hc[0] + 6)} ${f(hc[1] - 9.8)} ${f(hc[0] + 5.8)} ${f(hc[1] - 4.2)} L${f(hc[0] + 9.4)} ${f(hc[1] - 3.4)} L${f(hc[0] + 9.2)} ${f(hc[1] - 2)} Q${f(hc[0] + 2)} ${f(hc[1] - 3)} ${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)}Z`);
    dStache.setAttribute('d', `M${f(hc[0] + 2.6)} ${f(hc[1] + 1.4)} Q${f(hc[0] + 4.6)} ${f(hc[1] + 0.6)} ${f(hc[0] + 5)} ${f(hc[1] + 2.2)} Q${f(hc[0] + 3.6)} ${f(hc[1] + 2.8)} ${f(hc[0] + 2.6)} ${f(hc[1] + 1.4)}Z`);
    const hand = [-21 + Math.sin(phase * Math.PI * 2) * 0.8, 46 + br];
    const shN = [sh[0] + 1.6, sh[1] + 2.4];
    dArm.draw([shN, joint(shN, hand, 15, 14, -1), hand], [0.2, 0.4]);
    reins.setAttribute('d', `M${pt(hand)} Q${f(30)} ${f(58 + Math.sin(phase * Math.PI * 2 + 1) * 1.5)} ${f(97)} ${f(40 + nod * 0.6 + bob)}`);
    g.appendChild(driver); g.appendChild(upper); g.appendChild(reins);
    g.insertBefore(cartG, upper); g.insertBefore(driver, upper);
  };
  let wheelA = 0;
  return self;
}

// ------------------------------------------------------------------ tram
export function createTram(o: any) {
  const g = el('g', {}, L.actors);
  const Wd = 214;
  const lowerC = '#5f7a63', upperC = '#efe6cf';
  const wheels: any[] = [];
  const rrs = (x0: number, y0: number, x1: number, y1: number, r: number) => `M${f(x0 + r)} ${f(y0)} L${f(x1 - r)} ${f(y0)} Q${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + r)} L${f(x1)} ${f(y1 - r)} Q${f(x1)} ${f(y1)} ${f(x1 - r)} ${f(y1)} L${f(x0 + r)} ${f(y1)} Q${f(x0)} ${f(y1)} ${f(x0)} ${f(y1 - r)} L${f(x0)} ${f(y0 + r)} Q${f(x0)} ${f(y0)} ${f(x0 + r)} ${f(y0)}Z`;
  // undercarriage
  const under = shape(g, PS); under.setAttribute('d', `M14 -20 L${Wd - 14} -20 L${Wd - 14} -11 L14 -11Z`);
  for (const bx of [34, Wd - 42]) {
    for (const dx of [0, 20]) {
      const wg = el('g', {}, g);
      el('circle', { cx: bx + dx, cy: -7.5, r: 7, fill: PAPER, stroke: 'currentColor', 'stroke-width': PS * 1.1 }, wg);
      const sp = pen(wg, PD * 1.2); let d = ''; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; d += `M${f(bx + dx)} -7.5 L${f(bx + dx + 6 * Math.cos(a))} ${f(-7.5 + 6 * Math.sin(a))} `; }
      sp.setAttribute('d', d); wheels.push({ wg, cx: bx + dx });
    }
  }
  // lower body & upper body
  const lower = paint(g, lowerC, PS); lower.setAttribute('d', rrs(0, -60, Wd, -18, 5)); tint(lower, lowerC);
  const upper = paint(g, upperC, PS); upper.setAttribute('d', rrs(2, -118, Wd - 2, -58, 6)); tint(upper, upperC);
  pen(g, PD).setAttribute('d', `M0 -26 L${Wd} -26 M0 -54 L${Wd} -54`);
  // roof
  const roof = shape(g, PS); roof.setAttribute('d', `M-1 -118 Q${Wd / 2} -132 ${Wd + 1} -118 L${Wd + 1} -114 L-1 -114Z`); wash(roof, '#8a8f93', 0.4);
  pen(g, PD).setAttribute('d', `M14 -125 Q${Wd / 2} -137 ${Wd - 14} -125`);
  // windows with passengers
  const tw: any[] = [];
  const nW = 8, ww = 20, gap = 4.2, x0 = 18;
  const heads = [1, 3, 4, 6];
  for (let i = 0; i < nW; i++) {
    const cx = x0 + i * (ww + gap) + ww / 2;
    const fr = shape(g, PS); fr.setAttribute('d', `M${f(cx - ww / 2 - 1.8)} -110 L${f(cx + ww / 2 + 1.8)} -110 L${f(cx + ww / 2 + 1.8)} -68 L${f(cx - ww / 2 - 1.8)} -68Z`);
    const pane = el('path', { d: `M${f(cx - ww / 2)} -108 L${f(cx + ww / 2)} -108 L${f(cx + ww / 2)} -70 L${f(cx - ww / 2)} -70Z`, fill: '#cfd8e0' }, g);
    let pass: any = null;
    if (heads.includes(i)) {
      pass = el('path', { d: `M${f(cx - 5.5)} -70 Q${f(cx - 5.5)} -82 ${f(cx)} -82.5 Q${f(cx + 5.5)} -82 ${f(cx + 5.5)} -70Z M${f(cx + 3.3)} -88.5 a3.3 4 0 1 0 -6.6 0 a3.3 4 0 1 0 6.6 0Z`, fill: '#2e2420' }, g);
    }
    pen(g, PD).setAttribute('d', `M${f(cx)} -108 L${f(cx)} -70 M${f(cx - ww / 2)} -96 L${f(cx + ww / 2)} -96`);
    if (pass && i % 2 === 1) blot(g).setAttribute('d', `M${f(cx - 5.6)} -91.4 L${f(cx + 5.6)} -91.4 L${f(cx + 4)} -92.6 Q${f(cx + 3.6)} -97.6 ${f(cx)} -97.6 Q${f(cx - 3.6)} -97.6 ${f(cx - 4)} -92.6Z`);
    const glow = el('circle', { cx: 0, cy: 0, r: 30, fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
    tw.push({ pane, glow, pass, cx });
  }
  // end platforms, driver
  pen(g, PS).setAttribute('d', `M${Wd - 12} -118 L${Wd - 12} -58 M10 -118 L10 -58`);
  const drv = el('path', { d: `M${Wd - 7} -58 Q${Wd - 7} -74 ${Wd - 3} -75 Q${Wd + 0} -74 ${Wd + 0} -58Z`, fill: '#2e2420' }, g);
  // route board, advertising panel
  const board = shape(g, PS * 0.8); board.setAttribute('d', `M${Wd - 40} -128 L${Wd - 16} -128 L${Wd - 16} -119 L${Wd - 40} -119Z`);
  label(g, '7', Wd - 28, -120.4, 8.5, 700);
  const ad = shape(g, PD * 1.3); ad.setAttribute('d', 'M40 -50 L170 -50 L170 -30 L40 -30Z'); wash(ad, '#e6d9b3', 0.45);
  label(g, 'CHOCOLAT', 105, -36, 11, 700);
  // headlamp and steps
  const head = el('path', { d: `M${Wd} -42 l5 1.5 l0 6 l-5 1.5Z`, fill: '#cfd8e0', stroke: 'currentColor', 'stroke-width': PS }, g);
  const hglow = el('circle', { cx: 0, cy: 0, r: 34, fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
  // trolley pole and wire
  const pole = pen(g, PS * 1.4);
  const poleTip = pen(g, PS * 1.2);
  const WIRE_Y = o.wireY;
  const sway = spring(18, 3.2);
  let x = o.x;
  const self: any = { g, y: o.y, tw, hglow, head };
  self.draw = (t: number, dt: number, wind: number, P: any, lampL: number) => {
    x += o.speed * dt;
    self.x = x;
    g.setAttribute('transform', `translate(${f(x)} ${f(o.y)})`);
    for (const w of wheels) w.wg.setAttribute('transform', `rotate(${f(((x * 180) / Math.PI) / 7)} ${f(w.cx)} -7.5)`);
    // body sway: a tiny rock from track joints (spring driven)
    const rock = sway.step(Math.sin(x * 0.19) * 0.35 + (Math.sin(x * 0.043) > 0.98 ? 1 : 0), dt);
    const bodyOff = rock * 0.35;
    // pole: base on the roof, tip rides the wire; its lean lags with a spring
    const base = [58, -122 + bodyOff];
    const wy = WIRE_Y - o.y;
    const tipX = base[0] - 26 - rock * 2.5;
    pole.setAttribute('d', `M${f(base[0])} ${f(base[1])} L${f(tipX)} ${f(wy + 2)}`);
    poleTip.setAttribute('d', `M${f(tipX - 5)} ${f(wy + 1.4)} L${f(tipX + 3)} ${f(wy + 1.4)}`);
    // lights
    for (const w of tw) {
      const lit = clamp(lampL * 1.6 - (w.cx % 3) * 0.05 - 0.15, 0, 1);
      w.pane.style.fill = `rgb(${Math.round(lerp(207, 255, lit))},${Math.round(lerp(216, 218, lit))},${Math.round(lerp(224, 140, lit))})`;
      w.glow.setAttribute('opacity', f(lit * 0.55));
      w.glow.setAttribute('cx', f(x + w.cx)); w.glow.setAttribute('cy', f(o.y - 90));
      if (w.pass) w.pass.setAttribute('transform', `translate(${f(Math.sin(t * 1.3 + w.cx) * 0.5 + rock * 0.4)} ${f(Math.sin(x * 0.2 + w.cx) * 0.3)})`);
    }
    const hl = clamp(lampL * 1.8 - 0.3, 0, 1);
    head.style.fill = `rgb(${Math.round(lerp(207, 255, hl))},${Math.round(lerp(216, 235, hl))},${Math.round(lerp(224, 170, hl))})`;
    hglow.setAttribute('opacity', f(hl * 0.8)); hglow.setAttribute('cx', f(x + Wd + 8)); hglow.setAttribute('cy', f(o.y - 40));
  };
  return self;
}

// ------------------------------------------------------------------ cyclist
export function createCyclist(o: any) {
  const { s, dir } = o;
  const pw = PS / s;
  const g = el('g', {}, L.actors);
  const R = 20, axleY = 100, RA = [12, axleY], FA = [68, axleY], BB = [38, 104], CR = 8;
  const farLeg = limb(g, 4.2, pw), farShoe = blot(g), farCrank = pen(g, pw * 1.1), farPedal = blot(g);
  [farLeg].forEach((l) => { solid(l, '#46484f'); tint(l.g.querySelector('path'), '#46484f'); });
  // bike
  const bike = el('g', {}, g);
  const wheelsG: any[] = [];
  for (const c of [RA, FA]) {
    const wg = el('g', {}, bike);
    el('circle', { cx: c[0], cy: c[1], r: R, fill: 'none', stroke: 'currentColor', 'stroke-width': pw * 1.4 }, wg);
    el('circle', { cx: c[0], cy: c[1], r: R - 1.8, fill: 'none', stroke: 'currentColor', 'stroke-width': pw * 0.5 }, wg);
    const sp = pen(wg, pw * 0.45); let d = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; d += `M${c[0]} ${c[1]} L${f(c[0] + (R - 1.8) * Math.cos(a))} ${f(c[1] + (R - 1.8) * Math.sin(a))} `; }
    sp.setAttribute('d', d); blot(wg).setAttribute('d', `M${c[0] - 1.6} ${c[1]} a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0Z`);
    wheelsG.push({ wg, c });
  }
  const frame = pen(bike, pw * 1.5);
  frame.setAttribute('d', `M${RA[0]} ${RA[1]} L${BB[0]} ${BB[1]} L35 70 L${RA[0]} ${RA[1]} M${BB[0]} ${BB[1]} L62 74 M34 72 L62 66 L63 74 L${FA[0]} ${FA[1]} M62 66 L62 60 Q66 58 70 62`);
  blot(bike).setAttribute('d', 'M29 69 Q35 66 41 69 L40 71 Q35 70 30 71Z');
  pen(bike, pw * 1.2).setAttribute('d', `M${BB[0]} ${BB[1]} m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`);
  const guard = pen(bike, pw * 0.8); guard.setAttribute('d', `M${RA[0] - 18} ${axleY - 7} Q${RA[0]} ${axleY - 25} ${RA[0] + 19} ${axleY - 8}`);
  // rider
  const coat = paint(g, o.coat ?? '#5d6f84', pw); tint(coat, o.coat ?? '#5d6f84');
  const head = el('ellipse', { rx: 3.6, ry: 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, g);
  const cap = paint(g, '#4a4640', pw); tint(cap, '#4a4640');
  const scarf = paint(g, '#a8453d', pw * 0.8); tint(scarf, '#a8453d');
  const farArm = limb(g, 3.5, pw), nearArm = limb(g, 3.5, pw);
  const nearLeg = limb(g, 4.2, pw), nearShoe = blot(g), nearCrank = pen(g, pw * 1.1), nearPedal = blot(g);
  solid(nearLeg, '#46484f'); tint(nearLeg.g.querySelector('path'), '#46484f');
  const tailSp = spring(30, 4);
  let wheelA = 0, x = o.x;
  const hip = [36, 66];
  const self: any = { g, y: o.y };
  self.draw = (t: number, dt: number, wind: number) => {
    const vu = o.speed / s; // figure units per second
    x += dir * o.speed * dt;
    self.x = x;
    wheelA += (vu * dt) / R;
    place(g, x, o.y, dir, s);
    for (const w of wheelsG) w.wg.setAttribute('transform', `rotate(${f((wheelA * 180) / Math.PI)} ${w.c[0]} ${w.c[1]})`);
    const phi = wheelA / 2.3;
    const ped = (a: number) => [BB[0] + CR * Math.cos(a), BB[1] + CR * Math.sin(a)];
    const pN = ped(phi), pF = ped(phi + Math.PI);
    const bob = Math.sin(phi * 2 + 1) * 0.4;
    const hp = [hip[0], hip[1] + bob];
    const lean = 0.66;
    const sh = [hp[0] + 30 * Math.sin(lean), hp[1] - 30 * Math.cos(lean)];
    const ankN = [pN[0] - 1.4, pN[1] - 2.4], ankF = [pF[0] - 1.4, pF[1] - 2.4];
    farLeg.draw([hp, joint(hp, ankF, 23, 23, 1), ankF], [0.3, 0.8]); shoe(farShoe, ankF, 6);
    farCrank.setAttribute('d', `M${f(BB[0])} ${f(BB[1])} L${pt(pF)}`); farPedal.setAttribute('d', `M${f(pF[0] - 3)} ${f(pF[1] - 0.6)} l6 0 l0 1.4 l-6 0Z`);
    nearLeg.draw([hp, joint(hp, ankN, 23, 23, 1), ankN], [0.3, 0.8]); shoe(nearShoe, ankN, 6);
    nearCrank.setAttribute('d', `M${f(BB[0])} ${f(BB[1])} L${pt(pN)}`); nearPedal.setAttribute('d', `M${f(pN[0] - 3)} ${f(pN[1] - 0.6)} l6 0 l0 1.4 l-6 0Z`);
    coat.setAttribute('d', `M${f(hp[0] - 5)} ${f(hp[1] + 3)} Q${f(hp[0] + 2)} ${f(hp[1] - 12)} ${f(sh[0] - 5.5)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 3)} ${f(sh[0] + 4.6)} ${f(sh[1] + 1.6)} Q${f(hp[0] + 14)} ${f(hp[1] - 6)} ${f(hp[0] + 8)} ${f(hp[1] + 3)} L${f(hp[0] - 12 + Math.sin(phi * 2) * 0.4)} ${f(hp[1] + 11)}Z`);
    const hc = [sh[0] + 5.2, sh[1] - 7.4];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    cap.setAttribute('d', `M${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)} Q${f(hc[0] - 6.4)} ${f(hc[1] - 9.4)} ${f(hc[0])} ${f(hc[1] - 10.2)} Q${f(hc[0] + 6)} ${f(hc[1] - 9.8)} ${f(hc[0] + 5.8)} ${f(hc[1] - 4.2)} L${f(hc[0] + 9.4)} ${f(hc[1] - 3.4)} L${f(hc[0] + 9.2)} ${f(hc[1] - 2)} Q${f(hc[0] + 2)} ${f(hc[1] - 3)} ${f(hc[0] - 5.6)} ${f(hc[1] - 3.6)}Z`);
    const fl = tailSp.step(-5 - vu * 0.07 + Math.sin(t * 9) * 0.8, dt);
    scarf.setAttribute('d', `M${f(sh[0] - 1)} ${f(sh[1] + 0.4)} Q${f(sh[0] - 6 + fl * 0.3)} ${f(sh[1] + 1)} ${f(sh[0] - 8 + fl)} ${f(sh[1] + 4 + fl * 0.15)} L${f(sh[0] - 4 + fl * 0.9)} ${f(sh[1] + 6.4)} Q${f(sh[0] - 3)} ${f(sh[1] + 4)} ${f(sh[0] + 2)} ${f(sh[1] + 3)}Z`);
    const grip = [67, 62];
    const shF = [sh[0] - 1, sh[1] + 2], shN = [sh[0] + 1.6, sh[1] + 2.4];
    farArm.draw([shF, joint(shF, [grip[0] - 1, grip[1]], 17, 16, -1), [grip[0] - 1, grip[1]]], [0.2, 0.5]);
    nearArm.draw([shN, joint(shN, grip, 17, 16, -1), grip], [0.2, 0.4]);
  };
  return self;
}
