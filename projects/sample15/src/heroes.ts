// Sam and Kiran: foreground characters drawn bigger, with small readable faces, posable arms and talking mouths.
import { el, pen, shape, blot, paint, limb, solid, joint, shoe, place, f, pt, PAPER } from '../lib/ink.ts';
import { spring, ease, clamp, lerp, smooth } from '../lib/motion.ts';
import { PS, L, tint } from './ctx.ts';

type P2 = number[];
const lp = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** keyframes [time, ...values]; smooth-stepped between keys */
export function kf(t: number, keys: number[][]): number[] {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i], u = ease((t - a[0]) / (b[0] - a[0]));
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u);
    }
  }
  return keys[keys.length - 1].slice(1);
}

export interface HeroPose {
  near: P2; far: P2;            // hand targets (figure space)
  brow: number;                 // 0 neutral .. 1 panic-raised
  tremble: number;              // 0..1
  tilt: number;                 // head tilt, degrees
  smile: number;                // -1 worry .. 1 smile
  look: number;                 // eye shift -1..1 (toward +x)
  letter?: { on: number; rot: number };  // letter in near hand
  wide: number;                 // mouth roundness when speaking (panic = wide open)
  sway: number;                 // body weight shift
}

export function createHero(o: any) {
  const { s, dir, who } = o;
  const sam = who === 'sam';
  const pw = PS / s;
  const g = el('g', {}, L.actors);
  const shadow = el('path', { d: 'M8 120 Q40 124 74 120 Q40 117 8 120Z', fill: '#1c1c1c', opacity: 0.16 }, g);
  const trCol = sam ? '#3c4b66' : '#35363e';
  const topCol = sam ? '#efe8d6' : '#2d303b';
  const farArm = limb(g, 3.8, pw); solid(farArm, topCol); tint(farArm.g.querySelector('path') as any, topCol);
  const legs = [limb(g, 4.6, pw), limb(g, 4.6, pw)];
  legs.forEach((l) => { solid(l, trCol); tint(l.g.querySelector('path') as any, trCol); });
  const shoes = [blot(g), blot(g)];
  const farHand = el('ellipse', { rx: 2.0, ry: 2.4, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, g);
  const neck = pen(g, pw);
  const body = paint(g, topCol, pw); tint(body, topCol);
  const bandPath = sam ? paint(g, '#e6853a', pw * 0.7) : null; if (bandPath) tint(bandPath, '#e6853a');
  const shirt = !sam ? shape(g, pw * 0.7) : null;
  const lapel = !sam ? pen(g, pw * 0.7) : null;
  const detail = pen(g, pw * 0.6);
  // head group
  const hg = el('g', {}, g);
  const hc0 = [42, 31.4];
  const hairB = blot(hg); hairB.setAttribute('fill', sam ? '#2a1f1c' : '#1e1a1a');
  const head = el('ellipse', { rx: 4.9, ry: 5.8, cx: hc0[0], cy: hc0[1], fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, hg);
  const ear = pen(hg, pw * 0.8);
  const hairF = blot(hg); hairF.setAttribute('fill', sam ? '#2a1f1c' : '#1e1a1a');
  const nose = pen(hg, pw * 0.8);
  const eyes = [blot(hg), blot(hg)];
  const brows = [pen(hg, pw * 1.35), pen(hg, pw * 1.35)];
  const glasses = !sam ? pen(hg, pw * 0.85) : null;
  const mouth = el('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': pw * 0.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, hg);
  const cheek = sam ? pen(hg, pw * 0.5) : null;
  const sweat = sam ? [0, 1].map(() => el('path', { fill: '#cfe6f2', stroke: 'currentColor', 'stroke-width': pw * 0.7, opacity: 0 }, g)) : [];
  const nearArm = limb(g, 3.8, pw); solid(nearArm, topCol); tint(nearArm.g.querySelector('path') as any, topCol);
  const nearHand = el('ellipse', { rx: 2.0, ry: 2.4, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, g);
  // letter in hand
  const letterG = el('g', {}, g);
  const lp0 = paint(letterG, '#fffdf4', pw * 0.8); lp0.setAttribute('d', 'M-6.5 -9 L6.5 -9 L6.5 6 L-6.5 6Z');
  pen(letterG, pw * 0.5).setAttribute('d', 'M-4.5 -6 L4.5 -6 M-4.5 -3.4 L4.5 -3.4 M-4.5 -0.8 L4.5 -0.8 M-4.5 1.8 L1 1.8');
  el('path', { d: 'M1.4 -9.4 l3.6 0 l0 3.6Z', fill: '#e6853a', stroke: 'none' }, letterG);
  const armSp = [spring(90, 12), spring(90, 12)];
  const sp = spring(50, 6);
  const A1 = 17, A2 = 16;
  const self: any = { g, y: o.y, x: o.x };
  let blinkT = o.blink0 ?? 1.5;

  const curlyHair = (hc: P2) => {
    let d = '';
    const n = 9;
    const pts: P2[] = [];
    for (let i = 0; i <= n; i++) {
      const th = (205 - i * (185 / n)) * Math.PI / 180;
      pts.push([hc[0] + 6.9 * Math.cos(th), hc[1] - 7.4 * Math.sin(th)]);
    }
    d = `M${pt(pts[0])}`;
    for (let i = 1; i < pts.length; i++) d += ` A2.6 2.6 0 0 1 ${pt(pts[i])}`;
    d += ` Q${f(hc[0] + 3.6)} ${f(hc[1] - 3.4)} ${f(hc[0] - 0.4)} ${f(hc[1] - 3.4)} Q${f(hc[0] - 4.2)} ${f(hc[1] - 2.4)} ${f(hc[0] - 4.4)} ${f(hc[1] + 2.4)}Z`;
    return d;
  };

  self.draw = (t: number, dt: number) => {
    const P: HeroPose = o.pose(t);
    const mo: number = o.mouth(t);
    place(g, o.x, o.y, dir, s);
    const trem = P.tremble;
    const tx = Math.sin(t * 41) * 0.45 * trem, ty = Math.sin(t * 53 + 1) * 0.3 * trem;
    const idle = Math.sin(t * 1.4 + (sam ? 0 : 2)) * 0.25;
    const sw = P.sway + idle * 0.4;
    // legs
    const hip = [40.5 + sw * 0.4 + tx * 0.3, 71.5];
    const ank = sam ? [[35.2, 118.4], [46.4, 118.4]] : [[33.8, 118.4], [44.6, 118.4]];
    for (let i = 0; i < 2; i++) {
      const k = joint(hip, ank[i], 24.5, 24.5, 1);
      legs[i].draw([hip, k, ank[i]], [0.3, 0.8]); shoe(shoes[i], ank[i], 0);
    }
    g.insertBefore(legs[1].g, body); g.insertBefore(shoes[1], body);
    g.insertBefore(legs[0].g, body); g.insertBefore(shoes[0], body);
    // body
    const sh = [41 + sw * 0.8 + tx, 43.5 + ty];
    const hemY = sam ? 83 : 88;
    const wL = sam ? 8.2 : 8, wR = sam ? 7.2 : 6.8;
    const hemL = 30.4 + sw * 0.5, hemR = 50.4 + sw * 0.5;
    const edgeL = (y: number) => lerp(sh[0] - wL, hemL, (y - sh[1]) / (hemY - sh[1]));
    const edgeR = (y: number) => lerp(sh[0] + wR, hemR, (y - sh[1]) / (hemY - sh[1]));
    body.setAttribute('d', `M${f(sh[0] - wL)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.8)} ${f(sh[0] + wR)} ${f(sh[1] + 1)} Q${f(edgeR(66) + 0.6)} ${f(66)} ${f(hemR)} ${f(hemY)} Q${f((hemL + hemR) / 2)} ${f(hemY + 1.6)} ${f(hemL)} ${f(hemY)} Q${f(edgeL(66) - 0.4)} ${f(66)} ${f(sh[0] - wL)} ${f(sh[1] + 1)}Z`);
    neck.setAttribute('d', `M${f(sh[0] - 1.8)} ${f(sh[1] - 3.2)} L${f(sh[0] - 1.8)} ${f(sh[1] + 0.6)} M${f(sh[0] + 2.6)} ${f(sh[1] - 3.2)} L${f(sh[0] + 2.6)} ${f(sh[1] + 0.8)}`);
    if (sam) {
      const y1 = 62, y2 = 68;
      bandPath!.setAttribute('d', `M${f(edgeL(y1) - 0.2)} ${y1} L${f(edgeR(y1) + 0.2)} ${y1} L${f(edgeR(y2) + 0.2)} ${y2} L${f(edgeL(y2) - 0.2)} ${y2}Z`);
      detail.setAttribute('d', `M${f(sh[0] - 3.4)} ${f(sh[1] + 1.2)} Q${f(sh[0] + 0.4)} ${f(sh[1] + 4)} ${f(sh[0] + 3.6)} ${f(sh[1] + 1.2)} M${f(edgeL(hemY - 2.4) + 0.4)} ${f(hemY - 2.4)} Q${f((hemL + hemR) / 2)} ${f(hemY - 0.8)} ${f(edgeR(hemY - 2.4) - 0.4)} ${f(hemY - 2.4)}`);
    } else {
      shirt!.setAttribute('d', `M${f(sh[0] - 2.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 1.4)} ${f(sh[1] + 19)}Z`); shirt!.setAttribute('fill', '#f4f1ea');
      lapel!.setAttribute('d', `M${f(sh[0] - 2.4)} ${f(sh[1] - 0.8)} L${f(sh[0] - 0.4)} ${f(sh[1] + 12)} L${f(sh[0] + 1.4)} ${f(sh[1] + 19)} M${f(sh[0] + 3.4)} ${f(sh[1] - 0.8)} L${f(sh[0] + 5.2)} ${f(sh[1] + 11)} L${f(sh[0] + 1.6)} ${f(sh[1] + 19)}`);
      detail.setAttribute('d', `M${f(sh[0] + 5.2)} ${f(76)} L${f(sh[0] + 8.6)} ${f(76.8)}`);
    }
    // head
    const hc = [hc0[0] + sw * 0.6 + tx * 1.4, hc0[1] + ty * 1.4 + idle * 0.3];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    hg.setAttribute('transform', `rotate(${f(P.tilt + Math.sin(t * 0.9 + (sam ? 1 : 0)) * 0.7)} ${f(sh[0])} ${f(sh[1] - 1)}) translate(${f(sh[0] + 0.5)} ${f(sh[1] - 3)}) scale(1.2) translate(${f(-(sh[0] + 0.5))} ${f(-(sh[1] - 3))})`);
    ear.setAttribute('d', `M${f(hc[0] - 1.2)} ${f(hc[1] - 0.4)} q-2.2 -0.4 -1.8 2.2 q0.4 1.4 1.8 1`);
    hairB.setAttribute('d', sam ? curlyHair(hc) : `M${f(hc[0] - 5.4)} ${f(hc[1] + 2)} Q${f(hc[0] - 6.4)} ${f(hc[1] - 6)} ${f(hc[0] + 0.4)} ${f(hc[1] - 6.6)} Q${f(hc[0] + 5.8)} ${f(hc[1] - 6.2)} ${f(hc[0] + 5.4)} ${f(hc[1] - 2.2)} Q${f(hc[0] + 2.6)} ${f(hc[1] - 4.6)} ${f(hc[0] - 0.6)} ${f(hc[1] - 4)} Q${f(hc[0] - 3.8)} ${f(hc[1] - 3.4)} ${f(hc[0] - 4.2)} ${f(hc[1] + 2.4)}Z`);
    hairF.setAttribute('d', sam ? `M${f(hc[0] - 1)} ${f(hc[1] - 6.4)} A2.2 2.2 0 0 1 ${f(hc[0] + 3.2)} ${f(hc[1] - 5.8)} A2 2 0 0 1 ${f(hc[0] + 5)} ${f(hc[1] - 4.2)} Q${f(hc[0] + 2.6)} ${f(hc[1] - 5.3)} ${f(hc[0] - 1)} ${f(hc[1] - 5.1)}Z` : '');
    nose.setAttribute('d', `M${f(hc[0] + 4.8)} ${f(hc[1] - 0.6)} Q${f(hc[0] + 6.4)} ${f(hc[1] + 1.4)} ${f(hc[0] + 4.6)} ${f(hc[1] + 2)}`);
    // blink
    blinkT -= dt;
    const bl = blinkT < 0 ? (blinkT > -0.11 ? 0.08 : (blinkT = 2.6 + ((Math.sin(t * 7.3) + 1) * 1.4), 1)) : 1;
    const eyeY = hc[1] - 0.2, ex = [hc[0] + 0.9 + P.look * 0.5, hc[0] + 3.7 + P.look * 0.6];
    const wide = sam ? 1 + P.brow * 0.35 : 1;
    eyes.forEach((e, i) => {
      const r = 0.82 * wide;
      e.setAttribute('d', `M${f(ex[i] - r)} ${f(eyeY)} a${r} ${f(r * bl)} 0 1 0 ${f(2 * r)} 0 a${r} ${f(r * bl)} 0 1 0 ${f(-2 * r)} 0Z`);
    });
    const bR = P.brow * 0.9, slant = sam ? P.brow * 0.9 : -0.2 * P.brow;
    brows[0].setAttribute('d', `M${f(ex[0] - 1.5)} ${f(eyeY - 1.9 - bR + slant)} Q${f(ex[0])} ${f(eyeY - 2.6 - bR)} ${f(ex[0] + 1.4)} ${f(eyeY - 2.0 - bR - slant * 0.4)}`);
    brows[1].setAttribute('d', `M${f(ex[1] - 1.4)} ${f(eyeY - 2.0 - bR - slant * 0.4)} Q${f(ex[1])} ${f(eyeY - 2.6 - bR)} ${f(ex[1] + 1.5)} ${f(eyeY - 1.8 - bR + slant)}`);
    if (glasses) {
      const gr = 2.2;
      const ring = (x: number) => `M${f(x - gr)} ${f(eyeY)} a${gr} ${gr} 0 1 0 ${f(2 * gr)} 0 a${gr} ${gr} 0 1 0 ${f(-2 * gr)} 0Z`;
      glasses.setAttribute('d', ring(ex[0]) + ' ' + ring(ex[1]) + ` M${f(ex[0] + gr)} ${f(eyeY - 0.3)} Q${f((ex[0] + ex[1]) / 2)} ${f(eyeY - 1)} ${f(ex[1] - gr)} ${f(eyeY - 0.3)} M${f(ex[0] - gr)} ${f(eyeY - 0.4)} L${f(hc[0] - 3.8)} ${f(eyeY - 0.8)}`);
    }
    if (cheek) cheek.setAttribute('d', P.brow > 0.5 ? `M${f(hc[0] + 0.6)} ${f(hc[1] + 2.8)} l1 0.4 M${f(hc[0] + 0.2)} ${f(hc[1] + 3.6)} l1 0.4` : '');
    // mouth
    const mx = hc[0] + 2.9, my = hc[1] + 2.9;
    const wd = 2.5 + mo * 0.5 - (P.wide > 0.5 ? mo * 0.5 : 0);
    if (mo > 0.12) {
      const h = mo * (1.3 + P.wide * 1.3);
      mouth.setAttribute('d', `M${f(mx - wd / 2)} ${f(my - 0.2)} Q${f(mx)} ${f(my - 0.9 + P.smile * -0.3)} ${f(mx + wd / 2)} ${f(my - 0.2)} Q${f(mx + wd * 0.3)} ${f(my + h)} ${f(mx)} ${f(my + h + 0.2)} Q${f(mx - wd * 0.3)} ${f(my + h)} ${f(mx - wd / 2)} ${f(my - 0.2)}Z`);
      mouth.setAttribute('fill', '#5a2424');
    } else {
      const sm = P.smile * 1.1;
      mouth.setAttribute('d', `M${f(mx - 1.4)} ${f(my - sm * 0.5)} Q${f(mx)} ${f(my + sm)} ${f(mx + 1.5)} ${f(my - sm * 0.5)}`);
      mouth.setAttribute('fill', 'none');
    }
    // arms
    const shF = [sh[0] - 1.6, sh[1] + 2.4], shN = [sh[0] + 2.0, sh[1] + 2.6];
    const nt = [armSp[0].step(P.near[0], dt), armSp[1].step(P.near[1], dt)];
    const ft = P.far;
    const elbN = joint(shN, nt, A1, A2, -1), elbF = joint(shF, ft, A1, A2, -1);
    farArm.draw([shF, elbF, ft], [0.2, 0.5]);
    nearArm.draw([shN, elbN, nt], [0.2, 0.4]);
    // hands sit on the sleeve ends
    const dFar = Math.hypot(ft[0] - elbF[0], ft[1] - elbF[1]) || 1, dNear = Math.hypot(nt[0] - elbN[0], nt[1] - elbN[1]) || 1;
    farHand.setAttribute('cx', f(ft[0] + (ft[0] - elbF[0]) / dFar * 1.2)); farHand.setAttribute('cy', f(ft[1] + (ft[1] - elbF[1]) / dFar * 1.2));
    nearHand.setAttribute('cx', f(nt[0] + (nt[0] - elbN[0]) / dNear * 1.2)); nearHand.setAttribute('cy', f(nt[1] + (nt[1] - elbN[1]) / dNear * 1.2));
    // letter
    if (P.letter && P.letter.on > 0.01) {
      const shk = Math.sin(t * 34) * 0.8 * trem;
      letterG.setAttribute('transform', `translate(${f(nt[0] + 2.2)} ${f(nt[1] - 5.5 + shk)}) rotate(${f(P.letter.rot + shk * 6)}) scale(${f(P.letter.on)})`);
      letterG.setAttribute('opacity', '1');
    } else letterG.setAttribute('opacity', '0');
    if (P.near[1] < 44) { g.insertBefore(nearArm.g, hg); g.insertBefore(nearHand, hg); } else { g.appendChild(nearArm.g); g.appendChild(nearHand); }
    g.appendChild(letterG);
    // sweat drops
    sweat.forEach((d, i) => {
      const k = trem > 0.4 ? 1 : 0;
      const ph = ((t * 1.3 + i * 0.5) % 1);
      const x0 = hc[0] - 5.4 + i * 1.5 - ph * 0.6, y0 = hc[1] - 6 + ph * 14 + i * 3;
      d.setAttribute('d', `M${f(x0)} ${f(y0 - 2.4)} Q${f(x0 + 1.5)} ${f(y0)} ${f(x0)} ${f(y0 + 1)} Q${f(x0 - 1.5)} ${f(y0)} ${f(x0)} ${f(y0 - 2.4)}Z`);
      d.setAttribute('opacity', f(k * Math.min(1, ph * 6) * (1 - smooth(0.7, 1, ph))));
    });
    shadow.setAttribute('opacity', '0.16');
  };
  return self;
}
