// Pigeons (peck, waddle, flush when the cyclist passes, settle on the roofs) and chimney smoke.
import { el, pen, shape, blot, f } from '../lib/ink.ts';
import { ease, lerp, minJerk, clamp, seeded, wobble } from '../lib/motion.ts';
import { PS, PD, L, wash } from './ctx.ts';

export function createPigeon(o: any) {
  // local space: facing +x, feet at y = 0, ~22 long
  const g = el('g', {}, L.actors);
  const ps = o.s;
  const pw = PS / 0.6; // pigeons are drawn big in local units and scaled down
  const legs = pen(g, pw * 0.8);
  const body = shape(g, pw); body.setAttribute('d', 'M-12 -8 Q-6 -15 3 -13 Q8 -12 10 -9 Q13 -5 6 -2.4 Q-3 -0.6 -9 -3Z');
  wash(body, '#aab0b8', 0.5);
  const wingL = pen(g, pw * 0.9); wingL.setAttribute('d', 'M3 -11 Q-4 -10.4 -10 -6.4 M2 -9 Q-3 -8 -8 -5');
  const tail = shape(g, pw * 0.8); tail.setAttribute('d', 'M-11 -7.6 L-17.5 -9 L-17 -4.4 L-10 -3.8Z');
  const headG = el('g', {}, g);
  const neck = shape(headG, pw); neck.setAttribute('d', 'M5 -12 Q10 -17 12 -17 Q15 -17 15.4 -14.4 Q14 -12 11 -10.6 L7.4 -8Z');
  wash(neck, '#7d8896', 0.6);
  blot(headG).setAttribute('d', 'M15 -15.6 L19 -14.8 L15.2 -14Z');
  blot(headG).setAttribute('d', 'M12.6 -15.8 a0.9 0.9 0 1 0 1.8 0 a0.9 0.9 0 1 0 -1.8 0Z');
  const wings = [pen(g, pw * 1.1), pen(g, pw * 1.1)];
  let x = o.x, y = o.y, dir = o.dir ?? 1, mode = 0; // 0 ground, 1 flying, 2 perched
  let tf = 0, from: number[] = [0, 0], to: number[] = [o.roostX, o.roostY], dur = 1.4, sFrom = ps, sTo = o.roostS ?? 0.3;
  let peckT = o.peck0 ?? 0.5, peckLen = 0.5, nextPeck = 1.2, stepX = 0, walkSpeed = 0, walkLeft = 0, lookT = 0;
  const R = seeded(o.seed ?? 4);
  const self: any = { g, y: o.y, mode: () => mode };
  const flush = (t: number) => { if (mode === 0 || (mode === 2 && o.perchFlush)) { mode = 1; tf = t; from = [x, y]; L.air.appendChild(g); } };
  self.flush = flush;
  if (o.perched) { mode = 2; L.air.appendChild(g); }
  self.draw = (t: number, dt: number) => {
    let sc = ps, hx = 0, hy = 0, tilt = 0;
    legs.setAttribute('d', '');
    let flap = 0;
    if (mode === 0 || mode === 2) {
      // peck cycle
      peckT -= dt;
      if (peckT < -peckLen) { peckT = nextPeck = R(0.8, 2.8); peckLen = R(0.35, 0.6); if (R() < 0.35) { walkLeft = R(3, 8); dir = R() < 0.5 ? 1 : -1; } }
      const pk = peckT < 0 ? Math.sin(Math.PI * clamp(-peckT / peckLen, 0, 1)) : 0;
      hx = 3 * pk; hy = 8 * pk * (mode === 0 ? 1 : 0.4);
      // waddle: planted feet, distance-locked legs
      let stepping = 0;
      if (mode === 0 && walkLeft > 0 && peckT > 0) { const d = Math.min(walkLeft, 7 * dt / ps * 0.5); walkLeft -= d; x += dir * d * ps; stepX += d; stepping = 1; hx += Math.sin(stepX * 0.9) * 1.2; }
      const ph = stepX * 0.55;
      const l0 = stepping ? Math.sin(ph) * 3 : 0, l1 = stepping ? -Math.sin(ph) * 3 : 0;
      const l0y = stepping ? Math.max(0, Math.cos(ph)) * 1.5 : 0, l1y = stepping ? Math.max(0, -Math.cos(ph)) * 1.5 : 0;
      legs.setAttribute('d', `M0 -3.4 L${f(l0 + 0.6)} ${f(-l0y)} M${f(l0 - 1.6)} ${f(-l0y)} L${f(l0 + 2.4)} ${f(-l0y)} M2.4 -3.4 L${f(2.4 + l1 + 0.6)} ${f(-l1y)} M${f(2.4 + l1 - 1.6)} ${f(-l1y)} L${f(2.4 + l1 + 2.4)} ${f(-l1y)}`);
      if (mode === 2) { sc = o.roostS ?? 0.3; x = o.roostX; y = o.roostY; dir = o.roostDir ?? -1; }
      wings.forEach((w) => w.setAttribute('d', ''));
      wingL.style.opacity = '1';
    } else {
      const u = clamp((t - tf) / dur, 0, 1);
      const e = minJerk(u);
      const ctrl = [(from[0] + to[0]) / 2 + (to[0] - from[0]) * 0.1, Math.min(from[1], to[1]) - 70];
      const q = (a: number, c: number, b: number) => (1 - e) * (1 - e) * a + 2 * (1 - e) * e * c + e * e * b;
      const nx = q(from[0], ctrl[0], to[0]), ny = q(from[1], ctrl[1], to[1]);
      const dx = nx - x;
      if (Math.abs(dx) > 0.01) dir = dx > 0 ? 1 : -1;
      x = nx; y = ny; sc = lerp(sFrom, sTo, e);
      tilt = -18 * (1 - u) ;
      flap = Math.sin((t - tf) * 2 * Math.PI * 7.5) * (1 - 0.7 * smoothEnd(u));
      wingL.style.opacity = '0';
      const wa = flap;
      wings[0].setAttribute('d', `M3 -11 Q${f(-2)} ${f(-11 - 12 * wa)} ${f(-12)} ${f(-11 - 20 * wa)}`);
      wings[1].setAttribute('d', `M3 -11 Q${f(2)} ${f(-11 - 10 * wa)} ${f(-5)} ${f(-11 - 17 * wa)}`);
      if (u >= 1) { mode = 2; o.roostDir = dir; }
    }
    headG.setAttribute('transform', `translate(${f(hx)} ${f(hy)}) rotate(${f(hy * 2)} 6 -10)`);
    g.setAttribute('transform', `translate(${f(x)} ${f(y)}) scale(${f(dir * sc)} ${f(sc)}) rotate(${f(tilt)}) translate(0 0)`);
    self.y = y; self.x = x;
  };
  self.setFlight = (rx: number, ry: number, rs: number, d: number) => { to = [rx, ry]; sTo = rs; dur = d; };
  return self;
}
const smoothEnd = (u: number) => clamp((u - 0.7) / 0.3, 0, 1);

export function createSmoke(sources: any[]) {
  const g = el('g', { opacity: 0.75 }, L.smoke);
  const puffs: any[] = [];
  const R = seeded(9);
  sources.forEach((src, si) => {
    for (let i = 0; i < 6; i++) {
      const c = el('circle', { fill: 'none', stroke: 'currentColor', 'stroke-width': PD }, g);
      puffs.push({ c, src, off: i / 6, life: 9 + R(0, 2), jx: R(-1, 1), sz: R(0.8, 1.3), si });
    }
  });
  return {
    draw(t: number, dt: number, wind: number, P: any) {
      for (const p of puffs) {
        const u = (((t / p.life + p.off) % 1) + 1) % 1;
        const x = p.src.x + wind * 48 * u * u + p.jx * 3 * u + Math.sin(u * 5 + p.si) * 2.2 * u;
        const y = p.src.y - 46 * u;
        p.c.setAttribute('cx', f(x)); p.c.setAttribute('cy', f(y));
        p.c.setAttribute('r', f((2.4 + 8 * u) * p.sz));
        p.c.setAttribute('opacity', f(Math.sin(Math.PI * u) * 0.8 * (p.src.on ?? 1)));
      }
    },
  };
}
