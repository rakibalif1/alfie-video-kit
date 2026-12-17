// Townhouses, café, awning, hanging lamp. Everything is a street elevation, drawn once.
import { el, pen, shape, blot, paint, f } from '../lib/ink.ts';
import { spring, pendulum, wobble } from '../lib/motion.ts';
import { PS, PD, GY, L, defs, wash, tint, wins, rand } from './ctx.ts';

export const FH = 54, GFH = 82;
export const chimneys: any[] = [];

const rp = (x0: number, y0: number, x1: number, y1: number, r = 0) => r > 0
  ? `M${f(x0)} ${f(y1)} L${f(x0)} ${f(y0 + r)} A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y0 + r)} L${f(x1)} ${f(y1)}Z`
  : `M${f(x0)} ${f(y0)} L${f(x1)} ${f(y0)} L${f(x1)} ${f(y1)} L${f(x0)} ${f(y1)}Z`;

export const label = (g: any, txt: string, x: number, y: number, size: number, weight = 600) => {
  const t = el('text', { x, y, 'font-size': size, 'text-anchor': 'middle', fill: 'currentColor', 'font-family': 'Georgia, "DejaVu Serif", serif', 'font-weight': weight, 'letter-spacing': size * 0.14 }, g);
  t.textContent = txt; return t;
};

export function windowAt(g: any, cx: number, top: number, w: number, h: number, o: any = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2, y1 = top + h, r = o.arch ? w / 2 : 0;
  if (!o.bare) shape(g, PS).setAttribute('d', rp(x0 - 2.2, top - 2.2, x1 + 2.2, y1 + 1.2, r ? r + 2.2 : 0));
  const pane = el('path', { d: rp(x0, top, x1, y1, r), fill: '#cfd8e0' }, g);
  let sil = null;
  if (o.sil) sil = el('path', { d: `M${f(cx - 5.5)} ${f(y1)} Q${f(cx - 5.5)} ${f(y1 - 9)} ${f(cx)} ${f(y1 - 9.5)} Q${f(cx + 5.5)} ${f(y1 - 9)} ${f(cx + 5.5)} ${f(y1)}Z M${f(cx + 2.8)} ${f(y1 - 13)} a3 3.6 0 1 0 -5.6 0 a3 3.6 0 1 0 5.6 0Z`, fill: '#2e2420' }, g);
  const mu = pen(g, PD);
  mu.setAttribute('d', `M${f(cx)} ${f(top)} L${f(cx)} ${f(y1)} M${f(x0)} ${f(top + h * 0.4)} L${f(x1)} ${f(top + h * 0.4)}`);
  if (!o.bare) {
    pen(g, PS).setAttribute('d', `M${f(x0 - 3.6)} ${f(y1 + 2.4)} L${f(x1 + 3.6)} ${f(y1 + 2.4)}`);
    if (o.ped) pen(g, PD * 1.2).setAttribute('d', `M${f(x0 - 4)} ${f(top - 2.4)} L${f(cx)} ${f(top - 7.5)} L${f(x1 + 4)} ${f(top - 2.4)}`);
  }
  const glow = el('circle', { cx, cy: top + h / 2, r: Math.max(w, h) * (o.gr ?? 1.15), fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
  wins.push({ pane, glow, sil, thr: o.thr ?? rand(0.08, 0.75), base: o.base ?? 0, lit: 0 });
  return pane;
}

function door(g: any, cx: number, col: string, w = 24, h = 66) {
  const x0 = cx - w / 2;
  shape(g, PS).setAttribute('d', rp(x0 - 3.2, GY - h - 3.5, x0 + w + 3.2, GY, w / 2 + 3.2));
  const d = paint(g, col, PS); d.setAttribute('d', rp(x0, GY - h, x0 + w, GY, w / 2)); tint(d, col);
  pen(g, PD).setAttribute('d', `M${f(cx)} ${f(GY - h + w / 2 + 6)} L${f(cx)} ${f(GY)} M${f(x0 + 3)} ${f(GY - 34)} L${f(cx - 2)} ${f(GY - 34)} L${f(cx - 2)} ${f(GY - 6)} L${f(x0 + 3)} ${f(GY - 6)}Z M${f(cx + 2)} ${f(GY - 34)} L${f(x0 + w - 3)} ${f(GY - 34)} L${f(x0 + w - 3)} ${f(GY - 6)} L${f(cx + 2)} ${f(GY - 6)}Z`);
  blot(g).setAttribute('d', `M${f(cx - 4)} ${f(GY - 30)} a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0Z`);
  windowAt(g, cx, GY - h + 3, w - 8, 13, { arch: true, bare: true, thr: 0.3 });
  pen(g, PS).setAttribute('d', `M${f(x0 - 6)} ${f(GY - 0.6)} L${f(x0 + w + 6)} ${f(GY - 0.6)}`);
}

function ironBalcony(g: any, x0: number, x1: number, y: number) {
  let d = `M${f(x0)} ${f(y)} L${f(x1)} ${f(y)} M${f(x0)} ${f(y + 10)} L${f(x1)} ${f(y + 10)} `;
  for (let x = x0 + 2; x < x1; x += 4) d += `M${f(x)} ${f(y)} L${f(x)} ${f(y + 10)} `;
  pen(g, PD * 1.1).setAttribute('d', d);
  pen(g, PS * 1.2).setAttribute('d', `M${f(x0 - 2)} ${f(y + 11.5)} L${f(x1 + 2)} ${f(y + 11.5)}`);
}

export function building(o: any) {
  const { x, w, floors } = o;
  const g = el('g', {}, L.bldg);
  const top = GY - GFH - (floors - 1) * FH;
  const body = shape(g, PS); body.setAttribute('d', `M${x} ${GY} L${x} ${top} L${x + w} ${top} L${x + w} ${GY}Z`); wash(body, o.tint, 0.22);
  // string courses
  let d = '';
  for (let i = 1; i <= floors; i++) { const y = GY - GFH - (i - 1) * FH; d += `M${x} ${f(y)} L${x + w} ${f(y)} M${x} ${f(y - 2.4)} L${x + w} ${f(y - 2.4)} `; }
  pen(g, PD).setAttribute('d', d);
  // quoins
  d = '';
  for (let y = top + 4, k = 0; y < GY - 2; y += 7, k++) { const a = k % 2 ? 5 : 3.4; d += `M${x} ${f(y)} L${f(x + a)} ${f(y)} M${f(x + w)} ${f(y)} L${f(x + w - a)} ${f(y)} `; }
  pen(g, PD * 0.8).setAttribute('d', d);
  // drainpipe
  pen(g, PS).setAttribute('d', `M${f(x + w - 7)} ${f(top + 2)} L${f(x + w - 7)} ${f(GY - 6)} Q${f(x + w - 7)} ${f(GY - 2)} ${f(x + w - 3)} ${f(GY - 1)}`);

  const n = Math.max(2, Math.round(w / 34)), step = w / n;
  // upper floors
  for (let i = 1; i <= floors - 1; i++) {
    const bt = GY - GFH - i * FH;
    const tall = i === 1 && o.balcony;
    for (let c = 0; c < n; c++) {
      const cx = x + (c + 0.5) * step;
      const h = tall ? 40 : 30, wt = bt + (tall ? 3 : (FH - 30) / 2 + 1);
      const arch = i === floors - 1 && o.archTop;
      if (o.shutters && !tall) for (const sgn of [-1, 1]) {
        const sx = cx + sgn * (8.5 + 2.2);
        const sh = paint(g, '#7d907f', PD * 1.2); sh.setAttribute('d', rp(sx - 3.4, wt - 1.5, sx + 3.4, wt + h + 1.5)); tint(sh, '#7d907f');
        let sd = ''; for (let yy = wt + 2; yy < wt + h; yy += 2.6) sd += `M${f(sx - 3.4)} ${f(yy)} L${f(sx + 3.4)} ${f(yy)} `;
        pen(g, PD * 0.5).setAttribute('d', sd);
      }
      windowAt(g, cx, wt, 17, h, { arch, ped: i === 1 || (i === 2 && o.ped2), sil: o.sil && o.sil[0] === i && o.sil[1] === c, thr: rand(0.1, 0.78) });
      if (o.flowers && i === 2 && c % 2 === 0) {
        const fb = paint(g, '#8f6a4a', PD * 1.2); fb.setAttribute('d', rp(cx - 10, wt + h + 3, cx + 10, wt + h + 8)); tint(fb, '#8f6a4a');
        let fd = ''; for (let k = -8; k <= 8; k += 3.2) fd += `M${f(cx + k)} ${f(wt + h + 3)} q${f(rand(-1.5, 1.5))} -4 ${f(rand(-2, 2))} -${f(rand(5, 8))} `;
        const fp = pen(g, PD * 1.1); fp.setAttribute('d', fd); fp.setAttribute('stroke', '#5f7d57');
        const fl = el('path', { d: Array.from({ length: 6 }, (_, k) => `M${f(cx - 7 + k * 2.9)} ${f(wt + h - 3 + rand(-1.5, 1.5))} a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0Z`).join(' '), fill: '#c4605a' }, g);
        tint(fl, '#c4605a');
      }
    }
    if (tall) {
      const bt1 = bt;
      ironBalcony(g, x + 6, x + w - 6, bt1 + 34);
    }
  }
  // roof
  if (o.roof === 'mansard') {
    const rh = 27, rx = x - 3, ry = top;
    const chs: number[] = o.chimneys ?? [0.25];
    for (const cu of chs) {
      const cx = x + w * cu;
      shape(g, PS).setAttribute('d', rp(cx - 5, ry - rh - 18, cx + 5, ry - rh + 6));
      pen(g, PD).setAttribute('d', `M${f(cx - 5)} ${f(ry - rh - 12)} L${f(cx + 5)} ${f(ry - rh - 12)} M${f(cx - 5)} ${f(ry - rh - 6)} L${f(cx + 5)} ${f(ry - rh - 6)} M${f(cx - 5)} ${f(ry - rh)} L${f(cx + 5)} ${f(ry - rh)}`);
      blot(g).setAttribute('d', `M${f(cx - 4)} ${f(ry - rh - 18)} l0 -3.5 l2.6 0 l0 3.5Z M${f(cx + 1.4)} ${f(ry - rh - 18)} l0 -3.5 l2.6 0 l0 3.5Z`);
      chimneys.push({ x: cx, y: ry - rh - 22 });
    }
    const slate = shape(g, PS);
    slate.setAttribute('d', `M${f(rx)} ${f(ry)} Q${f(x + 3)} ${f(ry - 16)} ${f(x + 11)} ${f(ry - rh)} L${f(x + w - 11)} ${f(ry - rh)} Q${f(x + w - 3)} ${f(ry - 16)} ${f(x + w + 3)} ${f(ry)}Z`);
    wash(slate, '#5d6572', 0.5);
    d = '';
    for (let r = 1; r <= 4; r++) {
      const yy = ry - r * 6.2; const inset = 3 + (r * 6.2 / rh) * 8;
      d += `M${f(rx + inset)} ${f(yy)} L${f(x + w + 3 - inset)} ${f(yy)} `;
      for (let xx = rx + inset + ((r % 2) * 3.5); xx < x + w + 3 - inset; xx += 7) d += `M${f(xx)} ${f(yy)} L${f(xx)} ${f(yy - 6.2)} `;
    }
    pen(g, PD * 0.7).setAttribute('d', d);
    pen(g, PS * 1.2).setAttribute('d', `M${f(x + 11)} ${f(ry - rh)} L${f(x + w - 11)} ${f(ry - rh)}`);
    // dormers
    for (let c = 0; c < n; c += 2) {
      const cx = x + (c + 0.5) * step + (n % 2 === 1 ? 0 : 0);
      if (c === 0 && n > 2 && false) continue;
      shape(g, PS).setAttribute('d', `M${f(cx - 8)} ${f(ry - 2)} L${f(cx - 8)} ${f(ry - 17)} L${f(cx)} ${f(ry - 23)} L${f(cx + 8)} ${f(ry - 17)} L${f(cx + 8)} ${f(ry - 2)}Z`);
      windowAt(g, cx, ry - 16, 9, 12, { bare: true, thr: rand(0.1, 0.7), gr: 1.6 });
    }
  } else if (o.roof === 'flat') {
    const ry = top;
    const cor = shape(g, PS); cor.setAttribute('d', `M${f(x - 3)} ${f(ry)} L${f(x - 3)} ${f(ry - 5)} L${f(x + w + 3)} ${f(ry - 5)} L${f(x + w + 3)} ${f(ry)}Z`); wash(cor, '#e5dcc8', 0.3);
    d = ''; for (let xx = x - 1; xx < x + w + 2; xx += 4) d += `M${f(xx)} ${f(ry)} L${f(xx)} ${f(ry - 5)} `;
    pen(g, PD * 0.8).setAttribute('d', d);
    // balustrade
    d = `M${f(x - 1)} ${f(ry - 15)} L${f(x + w + 1)} ${f(ry - 15)} `;
    for (let xx = x + 1; xx < x + w; xx += 5) d += `M${f(xx)} ${f(ry - 15)} L${f(xx)} ${f(ry - 5)} `;
    pen(g, PD * 1.1).setAttribute('d', d);
    pen(g, PS).setAttribute('d', `M${f(x - 1)} ${f(ry - 5)} L${f(x - 1)} ${f(ry - 16)} M${f(x + w + 1)} ${f(ry - 5)} L${f(x + w + 1)} ${f(ry - 16)}`);
    const cx = x + w * 0.7;
    shape(g, PS).setAttribute('d', rp(cx - 5, ry - 33, cx + 5, ry - 14));
    pen(g, PD).setAttribute('d', `M${f(cx - 5)} ${f(ry - 27)} L${f(cx + 5)} ${f(ry - 27)} M${f(cx - 5)} ${f(ry - 21)} L${f(cx + 5)} ${f(ry - 21)}`);
    blot(g).setAttribute('d', `M${f(cx - 4)} ${f(ry - 33)} l0 -3 l2.4 0 l0 3Z M${f(cx + 1.6)} ${f(ry - 33)} l0 -3 l2.4 0 l0 3Z`);
    chimneys.push({ x: cx, y: ry - 37 });
  } else if (o.roof === 'gable') {
    const ry = top, mx = x + w / 2;
    const gs = shape(g, PS);
    gs.setAttribute('d', `M${f(x - 2)} ${f(ry)} L${f(x - 2)} ${f(ry - 9)} Q${f(x + 8)} ${f(ry - 11)} ${f(x + 9)} ${f(ry - 21)} Q${f(x + 9)} ${f(ry - 32)} ${f(mx - 8)} ${f(ry - 36)} Q${f(mx - 3)} ${f(ry - 38)} ${f(mx - 2)} ${f(ry - 46)} L${f(mx)} ${f(ry - 52)} L${f(mx + 2)} ${f(ry - 46)} Q${f(mx + 3)} ${f(ry - 38)} ${f(mx + 8)} ${f(ry - 36)} Q${f(x + w - 9)} ${f(ry - 32)} ${f(x + w - 9)} ${f(ry - 21)} Q${f(x + w - 8)} ${f(ry - 11)} ${f(x + w + 2)} ${f(ry - 9)} L${f(x + w + 2)} ${f(ry)}Z`);
    wash(gs, '#ebe1cc', 0.25);
    windowAt(g, mx, ry - 31, 12, 14, { arch: true, thr: 0.45 });
    pen(g, PD).setAttribute('d', `M${f(x + 14)} ${f(ry - 6)} L${f(x + w - 14)} ${f(ry - 6)}`);
    const cx = x + w * 0.2;
    shape(g, PS).setAttribute('d', rp(cx - 5, ry - 40, cx + 5, ry - 14));
    blot(g).setAttribute('d', `M${f(cx - 4)} ${f(ry - 40)} l0 -3 l2.4 0 l0 3Z M${f(cx + 1.6)} ${f(ry - 40)} l0 -3 l2.4 0 l0 3Z`);
    chimneys.push({ x: cx, y: ry - 44 });
  }
  // ground floor
  const gt = o.ground;
  if (gt === 'door') {
    const doorC = Math.floor(n / 2);
    for (let c = 0; c < n; c++) {
      const cx = x + (c + 0.5) * step;
      if (c === doorC) { door(g, x + c * step, o.doorCol ?? '#5d4a3c'); continue; }
      windowAt(g, cx, GY - 62, 20, 38, { thr: rand(0.1, 0.6) });
      let bd = ''; for (let xx = cx - 7; xx <= cx + 7; xx += 3.5) bd += `M${f(xx)} ${f(GY - 62)} L${f(xx)} ${f(GY - 24)} `;
      pen(g, PD * 0.9).setAttribute('d', bd);
    }
  } else if (gt === 'shop') {
    const band = shape(g, PS); band.setAttribute('d', rp(x + 6, GY - GFH + 3, x + w - 6, GY - GFH + 17)); wash(band, '#cdbf9b', 0.5);
    label(g, o.name, x + w / 2, GY - GFH + 14, 9);
    windowAt(g, x + (w - 36) / 2 + 7, GY - GFH + 22, w - 46, 48, { thr: 0.3, base: 0.08, gr: 0.9 });
    pen(g, PD).setAttribute('d', `M${f(x + 16)} ${f(GY - GFH + 62)} L${f(x + 30)} ${f(GY - GFH + 30)} M${f(x + 22)} ${f(GY - GFH + 62)} L${f(x + 36)} ${f(GY - GFH + 30)}`);
    door(g, x + w - 20, o.doorCol ?? '#4b5e57', 22, 62);
  } else if (gt === 'cafe') {
    const band = shape(g, PS); band.setAttribute('d', rp(x + 5, GY - GFH + 2, x + w - 5, GY - GFH + 19)); wash(band, '#d8c9a4', 0.5);
    label(g, 'CAFÉ DU COIN', x + w / 2, GY - GFH + 15, 11.5, 700);
    // arched windows and a glass door
    for (const [cx, ww] of [[x + 27, 34], [x + w - 27, 34]] as any) windowAt(g, cx, GY - 54, ww, 50, { arch: true, thr: 0.04, base: 0.35, sil: cx < x + w / 2, gr: 1.0 });
    door(g, x + w / 2, '#6c3c36', 26, 62);
  } else if (gt === 'arch') {
    const ax = x + w * 0.55, aw = 40;
    shape(g, PS).setAttribute('d', rp(ax - aw / 2 - 4, GY - 80, ax + aw / 2 + 4, GY, aw / 2 + 4));
    el('path', { d: rp(ax - aw / 2, GY - 74, ax + aw / 2, GY, aw / 2), fill: '#2a2522' }, g);
    pen(g, PD).setAttribute('d', `M${f(ax - aw / 2 - 4)} ${f(GY - 60)} L${f(ax - aw / 2)} ${f(GY - 60)} M${f(ax + aw / 2)} ${f(GY - 60)} L${f(ax + aw / 2 + 4)} ${f(GY - 60)}`);
    for (const cx of [x + 22, x + w - 22]) { windowAt(g, cx, GY - 62, 20, 38, { thr: rand(0.1, 0.6) }); }
    windowAt(g, x + w * 0.2 + 28, GY - 62, 20, 38, { thr: rand(0.1, 0.6) });
  }
  return { top, g };
}

// ---------------------------------------------------------------- awning (spring-driven valance)
const pat = el('pattern', { id: 'ls-awn', width: 12, height: 10, patternUnits: 'userSpaceOnUse' }, defs);
tint(el('rect', { width: 12, height: 10 }, pat), '#f3ead8');
tint(el('rect', { width: 6, height: 10 }, pat), '#a8453d');

export function awning(x0: number, x1: number, yTop: number, yBot: number) {
  const g = el('g', {}, L.bldg);
  const slope = el('path', { fill: 'url(#ls-awn)', stroke: 'currentColor', 'stroke-width': PS, 'stroke-linejoin': 'round' }, g);
  slope.setAttribute('d', `M${x0} ${yTop} L${x1} ${yTop} L${x1 + 5} ${yBot - 11} L${x0 - 5} ${yBot - 11}Z`);
  pen(g, PS * 1.3).setAttribute('d', `M${x0 - 1} ${yTop - 1} L${x1 + 1} ${yTop - 1}`);
  const val = el('path', { fill: 'url(#ls-awn)', stroke: 'currentColor', 'stroke-width': PS, 'stroke-linejoin': 'round' }, g);
  const sp = spring(16, 2.0), N = Math.round((x1 - x0 + 10) / 12), xa = x0 - 5, yb = yBot - 11;
  return {
    draw(t: number, dt: number, wind: number) {
      const sway = sp.step(wind * 1.6 + wobble(t * 0.8) * 0.5, dt);
      let d = `M${f(xa)} ${f(yb)} L${f(xa + N * 12)} ${f(yb)}`;
      for (let i = N - 1; i >= 0; i--) {
        const off = 0.7 * wobble(t * 1.6 + i * 0.55) * (0.5 + Math.abs(wind)) + sway * 0.6;
        d += ` Q${f(xa + i * 12 + 6 + sway * 0.8)} ${f(yb + 13 + off)} ${f(xa + i * 12)} ${f(yb)}`;
      }
      val.setAttribute('d', d + 'Z');
    },
  };
}

// ---------------------------------------------------------------- hanging café lantern on a pendulum
export function hangLamp(x: number, y: number) {
  const g = el('g', {}, L.bldg);
  pen(g, PS * 1.2).setAttribute('d', `M${f(x)} ${f(y)} L${f(x + 14)} ${f(y)} Q${f(x + 14)} ${f(y + 5)} ${f(x + 10)} ${f(y + 5)} M${f(x)} ${f(y + 8)} L${f(x + 12)} ${f(y)}`);
  const sw = el('g', {}, g);
  pen(sw, PD).setAttribute('d', `M0 0 L0 7`);
  const body = shape(sw, PS); body.setAttribute('d', 'M-3.6 7 L3.6 7 L4.4 17 L-4.4 17Z');
  const pane = el('path', { d: 'M-2.4 9 L2.4 9 L3 15.4 L-3 15.4Z', fill: '#cfd8e0' }, sw);
  blot(sw).setAttribute('d', 'M-3 6 L3 6 L0 3Z');
  const glow = el('circle', { cx: x + 10, cy: y + 14, r: 26, fill: 'url(#ls-glow)', opacity: 0 }, L.glow);
  wins.push({ pane, glow, sil: null, thr: 0.12, base: 0, lit: 0 });
  const pd = pendulum(9, 0.5);
  return { draw(t: number, dt: number, wind: number) {
    const a = pd.step(wind * 0.5 + wobble(t * 0.7) * 0.15, dt);
    sw.setAttribute('transform', `translate(${f(x + 10)} ${f(y + 5)}) rotate(${f(a * 57.3)})`);
    glow.setAttribute('transform', `translate(${f(a * 14)} 0)`);
  } };
}
