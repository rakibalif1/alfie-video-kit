// Pedestrians (gait.ts), seated café guests, the lamp-lighter, the newspaper boy.
import { el, pen, shape, blot, paint, limb, solid, joint, shoe, place, f, pt, PAPER } from '../lib/ink.ts';
import { gait } from '../lib/gait.ts';
import { spring, pendulum, ease, clamp, lerp, smooth, wobble } from '../lib/motion.ts';
import { PS, PD, L, tint } from './ctx.ts';

const lerpP = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function hatPath(type: string, [cx, cy]: number[]) {
  switch (type) {
    case 'bowler': return `M${f(cx - 6.8)} ${f(cy - 3.2)} Q${f(cx - 6)} ${f(cy - 4.4)} ${f(cx - 4.6)} ${f(cy - 4.6)} Q${f(cx - 4.8)} ${f(cy - 11.4)} ${f(cx + 0.2)} ${f(cy - 11.4)} Q${f(cx + 5)} ${f(cy - 11.4)} ${f(cx + 4.8)} ${f(cy - 4.6)} Q${f(cx + 6.6)} ${f(cy - 4.4)} ${f(cx + 7.2)} ${f(cy - 3.2)} Q${f(cx)} ${f(cy - 1.8)} ${f(cx - 6.8)} ${f(cy - 3.2)}Z`;
    case 'boater': return `M${f(cx - 8)} ${f(cy - 3.6)} L${f(cx - 4.8)} ${f(cy - 4.6)} L${f(cx - 4.8)} ${f(cy - 9.6)} Q${f(cx)} ${f(cy - 10.6)} ${f(cx + 4.8)} ${f(cy - 9.6)} L${f(cx + 4.8)} ${f(cy - 4.6)} L${f(cx + 8.6)} ${f(cy - 3.6)} Q${f(cx)} ${f(cy - 1.4)} ${f(cx - 8)} ${f(cy - 3.6)}Z`;
    case 'cap': return `M${f(cx - 5.6)} ${f(cy - 3.6)} Q${f(cx - 6.4)} ${f(cy - 9.4)} ${f(cx)} ${f(cy - 10.2)} Q${f(cx + 6)} ${f(cy - 9.8)} ${f(cx + 5.8)} ${f(cy - 4.2)} L${f(cx + 9.4)} ${f(cy - 3.4)} L${f(cx + 9.2)} ${f(cy - 2)} Q${f(cx + 2)} ${f(cy - 3)} ${f(cx - 5.6)} ${f(cy - 3.6)}Z`;
    case 'wide': return `M${f(cx - 11)} ${f(cy - 3.6)} Q${f(cx - 6)} ${f(cy - 5.6)} ${f(cx - 5)} ${f(cy - 5.2)} Q${f(cx - 6)} ${f(cy - 13)} ${f(cx)} ${f(cy - 13)} Q${f(cx + 6)} ${f(cy - 13)} ${f(cx + 5)} ${f(cy - 5.2)} Q${f(cx + 7)} ${f(cy - 5.6)} ${f(cx + 11.4)} ${f(cy - 3.8)} Q${f(cx + 1)} ${f(cy - 1)} ${f(cx - 11)} ${f(cy - 3.6)}Z`;
    case 'hair': return `M${f(cx - 4.8)} ${f(cy - 0.6)} Q${f(cx - 5.6)} ${f(cy - 6.6)} ${f(cx)} ${f(cy - 6.8)} Q${f(cx + 5.4)} ${f(cy - 6.4)} ${f(cx + 4.8)} ${f(cy - 1.6)} Q${f(cx + 1)} ${f(cy - 4.4)} ${f(cx - 3.6)} ${f(cy - 1.8)}Z`;
    default: return '';
  }
}

export function createPerson(o: any) {
  const { s, dir, kind } = o;
  const pw = PS / s;
  const child = kind === 'boy';
  const g = el('g', {}, L.actors);
  const gt = gait({ kind: o.gait || 'walk', ...(o.gopts || {}) });
  const A1 = child ? 12.5 : 17, A2 = child ? 11.5 : 16;
  const farArm = limb(g, child ? 3 : 3.5, pw);
  const legs = [limb(g, child ? 3.6 : 4.2, pw), limb(g, child ? 3.6 : 4.2, pw)];
  if (kind !== 'woman') legs.forEach((l) => { solid(l, o.trousers ?? '#4a4d57'); tint(l.g.querySelector('path'), o.trousers ?? '#4a4d57'); });
  const shoes = [blot(g), blot(g)];
  const shY = child ? 55 : kind === 'woman' ? 42 : 41, waistY = child ? 72 : kind === 'woman' ? 66 : 70, hemY = child ? 84 : 92;
  const body = paint(g, o.coat, pw); tint(body, o.coat);
  const seam = pen(g, pw * 0.6);
  const hc0 = [42.6, shY - 9.4 - (child ? 0 : 0)];
  const head = el('ellipse', { rx: child ? 4.5 : 3.6, ry: child ? 5.5 : 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, g);
  const stache = kind === 'man' && !child && !o.clean ? blot(g) : null;
  const bun = kind === 'woman' ? blot(g) : null;
  const hat = o.hat ? paint(g, o.hatCol, pw) : null; if (hat) tint(hat, o.hatCol);
  const feather = o.hat === 'wide' ? pen(g, pw * 0.8) : null;
  const nearArm = limb(g, child ? 3 : 3.5, pw);
  const prop = o.prop || 'none';
  const propG = el('g', {}, g);
  let caseBody: any, caseHandle: any, paraG: any, paraCan: any, basketBody: any, loaf: any, poleP: any, hook: any, caneP: any, paperG: any, paperSheet: any, paperLines: any, bagB: any, strap: any, stack: any;
  if (prop === 'case') { caseBody = paint(propG, '#6b4a32', pw * 0.8); tint(caseBody, '#6b4a32'); caseHandle = pen(propG, pw * 0.7); }
  if (prop === 'cane') { caneP = pen(propG, pw * 1.3); }
  if (prop === 'parasol') {
    paraG = el('g', {}, propG);
    pen(paraG, pw * 0.8).setAttribute('d', 'M0 -4 L0 -56 M0 -4 Q-3 0 -6 -1');
    paraCan = paint(paraG, o.paraCol ?? '#b8706c', pw); tint(paraCan, o.paraCol ?? '#b8706c');
    paraCan.setAttribute('d', 'M-27 -52 Q-25 -66 0 -68 Q25 -66 27 -52 Q20 -55 13.5 -52 Q6.8 -55 0 -52 Q-6.8 -55 -13.5 -52 Q-20 -55 -27 -52Z');
    pen(paraG, pw * 0.5).setAttribute('d', 'M0 -68 L-13.5 -52 M0 -68 L13.5 -52 M0 -68 L0 -52 M0 -68 L0 -72');
  }
  if (prop === 'basket') {
    basketBody = paint(propG, '#b99a62', pw * 0.8); tint(basketBody, '#b99a62');
    loaf = paint(propG, '#d9b27a', pw * 0.7); tint(loaf, '#d9b27a');
  }
  if (prop === 'pole') { poleP = pen(propG, pw * 1.4); hook = pen(propG, pw * 1.1); }
  if (prop === 'paper') {
    bagB = paint(g, '#8a7a5c', pw); tint(bagB, '#8a7a5c'); strap = pen(g, pw * 0.8); stack = paint(g, '#efe9d6', pw * 0.8);
    paperG = el('g', {}, propG);
    paperSheet = shape(paperG, pw * 0.9);
    paperSheet.setAttribute('d', 'M-8 -22 L8 -22 L8 0 L-8 0Z');
    paperLines = pen(paperG, pw * 0.5);
    paperLines.setAttribute('d', 'M-6 -9 L6 -9 M-6 -6.5 L6 -6.5 M-6 -4 L3 -4 M-6 -1.8 L6 -1.8');
    pen(paperG, pw * 1.7).setAttribute('d', 'M-6 -19 L6 -19');
    pen(paperG, pw * 1.1).setAttribute('d', 'M-6 -15.5 L2 -15.5');
  }
  const ph = { v: o.phase ?? 0 };
  let x = o.x, y = o.y;
  const armSp = [spring(60, 9), spring(60, 9)], caseSw = pendulum(14, 1.8), paraSw = pendulum(12, 1.6), sway2 = spring(30, 4);
  const self: any = { g, y, x, done: false };
  let st = 0, tLift = -1, lit = false;

  self.draw = (t: number, dt: number, wind: number) => {
    // schedule
    let go = 1, raise = 0;
    if (o.lighter) {
      const Lf = o.lighter;
      const dist = Lf.stopX - x;
      if (st === 0) { go = clamp(dist / 26, 0, 1); if (go < 0.1 && dist < 3) { st = 1; tLift = 0; } }
      else { go = 0; tLift += dt; raise = tLift < 1.2 ? ease(tLift / 1.2) : tLift < 2.7 ? 1 : 1 - ease((tLift - 2.7) / 1.0); if (tLift > 1.05 && !lit) { lit = true; Lf.onLight(t); } if (tLift > 3.7) { st = 2; } }
      if (st === 2) go = clamp((tLift - 3.7) / 0.5, 0, 1);
      if (st === 2) tLift += dt;
    } else if (o.go) go = o.go(t);
    ph.v += (dt / gt.period) * go;
    x += dir * gt.speed * s * dt * go;
    self.x = x;
    place(g, x, y, dir, s);
    const p = gt.pose(ph.v, go);
    const b = p.bob;
    p.feet.forEach((fo: any, i: number) => { legs[i].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]); shoe(shoes[i], fo.ankle, fo.pitch); });
    g.insertBefore(legs[p.front].g, body); g.insertBefore(shoes[p.front], body);
    const kF = p.feet[p.front].knee, aF = p.feet[p.front].ankle, aR = p.feet[1 - p.front].ankle;
    const sh = [41, shY + b];
    // ---- body
    if (kind === 'woman') {
      const hF = Math.max(aF[0] + 1.5, 47.8), hB = Math.min(aR[0] - 2.5, 31.5), hy = 111.5 + (hemY - hemY);
      body.setAttribute('d', `M${f(sh[0] - 5.4)} ${f(sh[1] + 1)} Q${f(sh[0])} ${f(sh[1] - 2.4)} ${f(sh[0] + 5)} ${f(sh[1] + 1)} L${f(45.4)} ${f(waistY + b)} Q${f(hF - 5)} ${f(86)} ${f(hF)} ${f(hy)} Q${f((hF + hB) / 2)} ${f(hy + 3.2)} ${f(hB)} ${f(hy)} Q${f(hB - 4)} ${f(88)} ${f(34.4)} ${f(waistY + b - 2)} Q${f(33.4)} ${f(sh[1] + 8)} ${f(sh[0] - 5.4)} ${f(sh[1] + 1)}Z`);
      seam.setAttribute('d', `M${f(34.6)} ${f(waistY + b - 0.5)} L${f(45.4)} ${f(waistY + b)} M${f(hF - 1)} ${f(hy - 5)} Q${f((hF + hB) / 2)} ${f(hy - 2)} ${f(hB + 1)} ${f(hy - 5)}`);
    } else {
      const fx = Math.max(kF[0] + 2.4, 46.4);
      body.setAttribute('d', `M${f(sh[0] - 6)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.4)} ${f(sh[0] + 5)} ${f(sh[1] + 1)} L${f(fx - 0.6)} ${f(waistY + b)} Q${f(fx)} ${f(waistY + 12 + b * 0.5)} ${f(Math.max(fx, aF[0] - 4))} ${hemY} L${f(30.6)} ${hemY + 1} L${f(33.2)} ${f(waistY + b)}Z`);
      seam.setAttribute('d', `M${f(sh[0] + 2.6)} ${f(sh[1] + 4)} L${f(sh[0] + 3.8)} ${f(waistY - 4 + b)}`);
    }
    // ---- head, hat
    const hc = [hc0[0], hc0[1] + b];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    if (stache) stache.setAttribute('d', `M${f(hc[0] + 2.6)} ${f(hc[1] + 1.4)} Q${f(hc[0] + 4.6)} ${f(hc[1] + 0.6)} ${f(hc[0] + 5)} ${f(hc[1] + 2.2)} Q${f(hc[0] + 3.6)} ${f(hc[1] + 2.8)} ${f(hc[0] + 2.6)} ${f(hc[1] + 1.4)}Z`);
    if (bun) bun.setAttribute('d', `M${f(hc[0] - 2.4)} ${f(hc[1] - 3.2)} Q${f(hc[0] - 8.6)} ${f(hc[1] - 2)} ${f(hc[0] - 6.8)} ${f(hc[1] + 3.2)} Q${f(hc[0] - 4)} ${f(hc[1] + 4.6)} ${f(hc[0] - 2.4)} ${f(hc[1] + 2)}Z`);
    if (hat) hat.setAttribute('d', hatPath(o.hat, hc));
    if (feather) { const fl = sway2.step(-4 - wind * 4 + Math.sin(t * 7) * 0.5, dt); feather.setAttribute('d', `M${f(hc[0] + 3)} ${f(hc[1] - 11)} Q${f(hc[0] - 3)} ${f(hc[1] - 17 + fl * 0.1)} ${f(hc[0] - 9 + fl * 0.4)} ${f(hc[1] - 14 + fl * 0.3)}`); }
    // ---- arms
    const swing = (p.feet[0].ankle[0] - 40) / (gt.stride / 2);
    const amp = go;
    const farA = armSp[0].step(-swing * (child ? 15 : 16) * amp, dt) * Math.PI / 180;
    let nearAmp = amp;
    if (prop === 'basket' || prop === 'cane') nearAmp = amp * 0.45;
    const nearA = armSp[1].step(swing * (child ? 13 : 14) * nearAmp, dt) * Math.PI / 180;
    const shF = [sh[0] - 1, sh[1] + 2], shN = [sh[0] + 1.6, sh[1] + 2.4];
    const elbF = [shF[0] + A1 * Math.sin(farA), shF[1] + A1 * Math.cos(farA)];
    farArm.draw([shF, elbF, [elbF[0] + A2 * Math.sin(farA + 0.25), elbF[1] + A2 * Math.cos(farA + 0.25)]], [0.2, 0.5]);
    let elbN = [shN[0] + A1 * Math.sin(nearA), shN[1] + A1 * Math.cos(nearA)];
    let handN = [elbN[0] + A2 * Math.sin(nearA + 0.1), elbN[1] + A2 * Math.cos(nearA + 0.1)];
    if (prop === 'parasol') { elbN = [shN[0] + 4 + nearA * 3, shN[1] + A1 * 0.95]; handN = [elbN[0] + A2 * 0.8, elbN[1] - 4]; }
    if (prop === 'pole') { elbN = [shN[0] + 6, shN[1] + 12]; handN = [shN[0] + 15, shN[1] + 5]; }
    if (prop === 'paper') { elbN = [shN[0] + 6, shN[1] + 11]; handN = [shN[0] + 15, shN[1] + 4]; }
    if (o.raise) { const r = o.raise(t, raise); if (r.k > 0.001) { const el2 = joint(shN, r.target, A1, A2, -1); handN = lerpP(handN, r.target, r.k); elbN = lerpP(elbN, el2, r.k); } self.rk = r.k; }
    else if (o.lighter && raise > 0) {
      const tg = o.lighter.hand; const el2 = joint(shN, tg, A1, A2, -1);
      handN = lerpP(handN, tg, raise); elbN = lerpP(elbN, el2, raise);
    }
    nearArm.draw([shN, elbN, handN], [0.2, 0.4]);
    // ---- props
    if (prop === 'case') {
      const accel = Math.cos(2 * Math.PI * ph.v * 2) * 1.6 * go;
      const ca = caseSw.step(-accel - wind * 0.3, dt);
      propG.setAttribute('transform', `rotate(${f(ca * 57.3)} ${pt(handN)})`);
      caseHandle.setAttribute('d', `M${f(handN[0] - 2.4)} ${f(handN[1] + 2.4)} Q${pt(handN)} ${f(handN[0] + 2.4)} ${f(handN[1] + 2.4)}`);
      caseBody.setAttribute('d', `M${f(handN[0] - 7)} ${f(handN[1] + 2.4)} L${f(handN[0] + 7)} ${f(handN[1] + 2.4)} L${f(handN[0] + 7)} ${f(handN[1] + 12)} L${f(handN[0] - 7)} ${f(handN[1] + 12)}Z`);
    }
    if (prop === 'cane') {
      const a = 0.42 + nearA * 1.3;
      const tip = [handN[0] + 40 * Math.sin(a), handN[1] + 40 * Math.cos(a)];
      caneP.setAttribute('d', `M${f(handN[0] - 3 * Math.sin(a) - 1.6)} ${f(handN[1] - 3 * Math.cos(a) - 1.2)} Q${f(handN[0] - 3 * Math.sin(a) - 2.4)} ${f(handN[1] - 3 * Math.cos(a) - 4)} ${f(handN[0] - 3 * Math.sin(a) + 0.6)} ${f(handN[1] - 3 * Math.cos(a) - 3.4)} M${f(handN[0])} ${f(handN[1])} L${f(tip[0])} ${f(tip[1])}`);
    }
    if (prop === 'parasol') {
      const ta = paraSw.step(-wind * 0.25 + Math.cos(2 * Math.PI * ph.v * 2) * 0.35 * go * 0.3, dt);
      paraG.setAttribute('transform', `translate(${f(handN[0] - 1)} ${f(handN[1] + 5)}) rotate(${f(8 + ta * 57.3 * 0.8)})`);
    }
    if (prop === 'basket') {
      const ba = caseSw.step(-Math.cos(2 * Math.PI * ph.v * 2) * 1.0 * go - wind * 0.2, dt);
      const hx = handN[0], hy = handN[1];
      propG.setAttribute('transform', `rotate(${f(ba * 57.3)} ${f(hx)} ${f(hy)})`);
      basketBody.setAttribute('d', `M${f(hx - 7)} ${f(hy + 3)} L${f(hx + 7)} ${f(hy + 3)} Q${f(hx + 7.5)} ${f(hy + 12)} ${f(hx + 4)} ${f(hy + 13)} L${f(hx - 4)} ${f(hy + 13)} Q${f(hx - 7.5)} ${f(hy + 12)} ${f(hx - 7)} ${f(hy + 3)}Z`);
      loaf.setAttribute('d', `M${f(hx - 4)} ${f(hy + 3)} Q${f(hx - 2)} ${f(hy - 5)} ${f(hx + 1)} ${f(hy - 7)} Q${f(hx + 4.4)} ${f(hy - 5)} ${f(hx + 5)} ${f(hy + 3)}Z`);
    }
    if (prop === 'pole') {
      const Lf = o.lighter, dirv = (ang: number) => [Math.cos(ang), -Math.sin(ang)];
      const carry = (66 * Math.PI) / 180;
      const lampL = [40 + (Lf.lamp[0] - x) / (dir * s), 120 + (Lf.lamp[1] - y) / s];
      const hr = Lf.hand;
      const ang = lerp(carry, Math.atan2(handN[1] - lampL[1], lampL[0] - handN[0]), raise);
      const len = Math.hypot(lampL[0] - hr[0], lampL[1] - hr[1]);
      const dv = dirv(ang);
      const a0 = [handN[0] - 11 * dv[0], handN[1] - 11 * dv[1]], a1 = [handN[0] + len * dv[0], handN[1] + len * dv[1]];
      poleP.setAttribute('d', `M${pt(a0)} L${pt(a1)}`);
      hook.setAttribute('d', `M${pt(a1)} q${f(2.4 * dv[1] + 1)} ${f(-2.4 * dv[0])} ${f(-1.4 * dv[0] + 3 * dv[1])} ${f(1.4 * dv[1] + 3 * dv[0] * 0)}`);
    }
    if (prop === 'paper') {
      // calling out: hold the paper low, then raise and shake it
      const cyc = (t + (o.cyc ?? 0)) % 6.2;
      const up = cyc < 0.5 ? ease(cyc / 0.5) : cyc < 2.6 ? 1 : cyc < 3.2 ? 1 - ease((cyc - 2.6) / 0.6) : 0;
      const shake = up > 0.99 ? Math.sin(t * 9) * 0.1 : 0;
      const tgt = [shN[0] + 9, shN[1] - 22 + 0];
      const hand2 = lerpP(handN, tgt, up);
      const el3 = lerpP(elbN, joint(shN, tgt, A1, A2, -1), up);
      nearArm.draw([shN, el3, hand2], [0.2, 0.4]);
      const fl = sway2.step(-wind * 0.1 + shake, dt);
      paperG.setAttribute('transform', `translate(${f(hand2[0] + 1)} ${f(hand2[1] + 3)}) rotate(${f((fl + shake * 3) * 57.3 * 0.5)})`);
      // bag on far hip, strap across chest, a few papers under the far arm
      bagB.setAttribute('d', `M${f(sh[0] - 11)} ${f(waistY + 4 + b)} L${f(sh[0] - 1)} ${f(waistY + 4 + b)} L${f(sh[0] - 1)} ${f(waistY + 17 + b)} L${f(sh[0] - 11)} ${f(waistY + 17 + b)}Z`);
      strap.setAttribute('d', `M${f(sh[0] + 3)} ${f(sh[1] + 2)} L${f(sh[0] - 6)} ${f(waistY + 5 + b)}`);
      stack.setAttribute('d', `M${f(sh[0] - 10)} ${f(waistY + 4 + b)} l1 -5 l9 0 l1 5Z`);
      g.appendChild(bagB); g.appendChild(stack); g.appendChild(nearArm.g); g.appendChild(propG);
    }
    // keep the front leg's body above, arms above
    self.y = y;
  };
  self.remove = () => g.remove();
  return self;
}

// ------------------------------------------------------------------ seated café guest
export function createSeated(o: any) {
  const { s, dir } = o;
  const pw = PS / s;
  const g = el('g', {}, o.parent ?? L.actors);
  const legsB = limb(g, 4.2, pw), legsF = limb(g, 4.2, pw);
  const trs = o.trousers ?? '#4a4d57';
  for (const l of [legsB, legsF]) { solid(l, o.woman ? '#b7a98f' : trs); tint(l.g.querySelector('path'), o.woman ? '#b7a98f' : trs); }
  const shoeB = blot(g), shoeF = blot(g);
  const body = paint(g, o.coat, pw); tint(body, o.coat);
  const farArm = limb(g, 3.5, pw);
  const head = el('ellipse', { rx: 3.6, ry: 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': pw }, g);
  const hat = paint(g, o.hatCol, pw); tint(hat, o.hatCol);
  const nearArm = limb(g, 3.5, pw);
  const cup = paint(g, '#efe9d6', pw * 0.8);
  const paper = o.read ? shape(g, pw * 0.9) : null;
  const paperLn = o.read ? pen(g, pw * 0.5) : null;
  const sp = spring(20, 3);
  const hip = [38, 95], knee = [61, 94], ankle = [62, 117.5];
  shoe(shoeF, ankle, 0); shoe(shoeB, [ankle[0] - 3, ankle[1]], 0);
  legsF.draw([hip, [knee[0], knee[1] + 0.5], ankle], [0.3, 0.8]);
  legsB.draw([[hip[0] - 1, hip[1] - 1], [knee[0] - 3, knee[1] - 0.5], [ankle[0] - 3, ankle[1]]], [0.3, 0.8]);
  g.insertBefore(legsB.g, body); g.insertBefore(shoeB, body); g.insertBefore(legsF.g, body); g.insertBefore(shoeF, body);
  place(g, o.x, o.y, dir, s);
  return {
    g, y: o.y,
    draw(t: number, dt: number, wind: number) {
      const br = Math.sin(t * 1.7 + (o.ph ?? 0)) * 0.35;
      const sh = [40.4, 52 + br];
      const lean = o.read ? 3 : 0;
      body.setAttribute('d', `M${f(sh[0] - 6)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.4)} ${f(sh[0] + 5)} ${f(sh[1] + 1)} L${f(sh[0] + 5.4 + lean * 0.3)} ${f(86)} L${f(66)} ${f(88)} L${f(66)} ${f(97)} L${f(30)} ${f(97)} L${f(31)} ${f(88)} L${f(sh[0] - 6.4)} ${f(86)}Z`);
      const hc = [42 + lean * 0.5, 42.6 + br];
      head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
      hat.setAttribute('d', hatPath(o.hat, hc));
      const shF = [sh[0] - 1, sh[1] + 2], shN = [sh[0] + 1.6, sh[1] + 2.4];
      const rest = [63, 87], mouth = [hc[0] + 6.4, hc[1] + 4];
      const cyc = (t * 0.16 + (o.ph ?? 0) * 0.37) % 1;
      // sip cycle: rest -> lift -> hold -> rest
      const lift = o.read ? 0 : cyc < 0.08 ? ease(cyc / 0.08) : cyc < 0.14 ? 1 : cyc < 0.22 ? 1 - ease((cyc - 0.08 - 0.06) / 0.08) : 0;
      let hand = lerpP(rest, mouth, lift);
      let hand2 = [60, 84];
      if (o.read) {
        const pf = sp.step(wind * 1.4 + Math.sin(t * 5.3 + 1) * 0.15, dt);
        const base = [hc[0] + 16, 62 + br];
        hand = [base[0] - 1, base[1] + 12]; hand2 = [base[0] - 2, base[1] + 6];
        paper!.setAttribute('d', `M${f(base[0] - 6)} ${f(base[1] - 10)} L${f(base[0] + 5 + pf * 1.2)} ${f(base[1] - 11)} L${f(base[0] + 5)} ${f(base[1] + 14)} L${f(base[0] - 6)} ${f(base[1] + 14)}Z`);
        paperLn!.setAttribute('d', `M${f(base[0] - 4)} ${f(base[1] - 6)} L${f(base[0] + 3)} ${f(base[1] - 6)} M${f(base[0] - 4)} ${f(base[1] - 2.5)} L${f(base[0] + 3)} ${f(base[1] - 2.5)} M${f(base[0] - 4)} ${f(base[1] + 1)} L${f(base[0] + 3)} ${f(base[1] + 1)} M${f(base[0] - 4)} ${f(base[1] + 4.5)} L${f(base[0] + 3)} ${f(base[1] + 4.5)}`);
        cup.setAttribute('d', '');
        g.appendChild(paper!); g.appendChild(paperLn!);
      } else {
        cup.setAttribute('d', `M${f(hand[0] - 2.6)} ${f(hand[1] - 3)} L${f(hand[0] + 2.6)} ${f(hand[1] - 3)} L${f(hand[0] + 2)} ${f(hand[1] + 2)} L${f(hand[0] - 2)} ${f(hand[1] + 2)}Z`);
      }
      farArm.draw([shF, joint(shF, hand2, 17, 16, -1), hand2], [0.2, 0.5]);
      nearArm.draw([shN, joint(shN, hand, 17, 16, -1), hand], [0.2, 0.4]);
      if (o.read) { g.appendChild(nearArm.g); } else { g.appendChild(cup); g.appendChild(nearArm.g); }
      if (!o.read) g.appendChild(cup);
    },
  };
}
