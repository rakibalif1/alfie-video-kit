// Hand-drawn paper cards for the overlay text: wobbly outline, tape, handwritten lettering, wipe-on reveal.
import { el, pen, f } from '../lib/ink.ts';
import { seeded } from '../lib/motion.ts';
import { L, defs } from './ctx.ts';

const FONT = '"Liberation Serif","DejaVu Serif",Georgia,serif';

export function wobblyRect(w: number, h: number, seed: number, j = 1.8): string {
  const R = seeded(seed);
  const c = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [x + R(-j, j), y + R(-j, j)]);
  let d = `M${f(c[0][0])} ${f(c[0][1])}`;
  for (let i = 1; i <= 4; i++) {
    const a = c[i - 1], b = c[i % 4];
    d += ` Q${f((a[0] + b[0]) / 2 + R(-j, j))} ${f((a[1] + b[1]) / 2 + R(-j, j))} ${f(b[0])} ${f(b[1])}`;
  }
  return d + 'Z';
}

/** lettering with a little per-letter tilt, like a quick felt-tip hand */
export function handText(parent: Element, str: string, x: number, y: number, size: number, fill: string, seed: number, extra: any = {}) {
  const R = seeded(seed);
  const rot = Array.from(str, () => f(R(-2.6, 2.6))).join(' ');
  const t = el('text', {
    x, y, 'font-size': size, 'text-anchor': 'middle', fill, 'font-family': FONT, 'font-weight': 700, 'font-style': 'italic',
    'letter-spacing': size * 0.04, rotate: rot, ...extra,
  }, parent);
  t.textContent = str;
  return t;
}

export interface Card { wrap: SVGGElement; inner: SVGGElement; clip: SVGRectElement; extras: Record<string, any>; w: number; h: number }

export function makeCard(id: string, w: number, h: number, seed: number, fill = '#fffbec'): Card {
  const wrap = el('g', { opacity: 0 }, L.cards);
  const inner = el('g', {}, wrap);
  // soft offset shadow, paper, outline
  el('path', { d: wobblyRect(w, h, seed), fill: '#1c1c1c', opacity: 0.12, transform: 'translate(4 5)' }, inner);
  const paper = el('path', { d: wobblyRect(w, h, seed), fill, stroke: '#1c1c1c', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, inner);
  // second pass of the pen, slightly off: hand-drawn double line
  el('path', { d: wobblyRect(w - 3, h - 3, seed + 5, 1.4), fill: 'none', stroke: '#1c1c1c', 'stroke-width': 0.6, opacity: 0.55 }, inner);
  // tape
  for (const sx of [-1, 1]) {
    el('path', { d: `M${f(sx * w * 0.36 - 15)} ${f(-h / 2 - 5)} L${f(sx * w * 0.36 + 13)} ${f(-h / 2 - 7)} L${f(sx * w * 0.36 + 16)} ${f(-h / 2 + 6)} L${f(sx * w * 0.36 - 12)} ${f(-h / 2 + 8)}Z`, fill: '#ead8a0', stroke: '#1c1c1c', 'stroke-width': 0.6, opacity: 0.85 }, inner);
  }
  const cp = el('clipPath', { id: `clip-${id}` }, defs);
  const clip = el('rect', { x: -w / 2 - 6, y: -h / 2 - 12, width: 0, height: h + 24 }, cp);
  const content = el('g', { 'clip-path': `url(#clip-${id})` }, inner);
  return { wrap, inner: content, clip, extras: { paper, root: inner }, w, h };
}

export function squiggle(parent: Element, x0: number, x1: number, y: number, col: string, wgt = 2.4, seed = 3) {
  const R = seeded(seed);
  const n = 6, dx = (x1 - x0) / n;
  let d = `M${f(x0)} ${f(y + R(-1, 1))}`;
  for (let i = 1; i <= n; i++) d += ` Q${f(x0 + dx * (i - 0.5))} ${f(y + R(-4, 4))} ${f(x0 + dx * i)} ${f(y + R(-1.2, 1.2))}`;
  return el('path', { d, fill: 'none', stroke: col, 'stroke-width': wgt, 'stroke-linecap': 'round' }, parent);
}

export function buildCardA(): Card {
  const c = makeCard('a', 360, 160, 11);
  const g = c.inner;
  // council crest
  el('path', { d: 'M-158 -64 q16 -2 30 0 l0 16 q-1 12 -15 18 q-14 -6 -15 -18Z', fill: '#fffbec', stroke: '#1c1c1c', 'stroke-width': 1.4 }, g);
  pen(g, 1.1).setAttribute('d', 'M-143 -62 L-143 -34 M-156 -50 L-130 -50');
  // faint letter lines
  squiggle(g, -112, 130, -64, '#1c1c1c', 1.1, 4).setAttribute('opacity', '0.45');
  squiggle(g, -112, 80, -50, '#1c1c1c', 1.1, 5).setAttribute('opacity', '0.45');
  handText(g, 'COUNCIL TAX BILL', 0, 10, 31, '#1c1c1c', 21);
  handText(g, '£900?', 0, 62, 62, '#d4542c', 22);
  squiggle(g, -92, 94, 72, '#d4542c', 2.6, 8);
  return c;
}

export function buildCardB(): Card {
  const c = makeCard('b', 470, 108, 31, '#fbfff2');
  const g = c.inner;
  handText(g, 'FULL-TIME STUDENT', 0, -8, 31, '#1c1c1c', 41);
  handText(g, '= EXEMPT', -22, 34, 44, '#2f8a55', 42);
  squiggle(g, -120, 80, 44, '#2f8a55', 2.4, 9);
  const tick = el('path', { d: 'M104 22 L122 40 L162 -4', fill: 'none', stroke: '#2f8a55', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, c.inner);
  c.extras.tick = tick;
  return c;
}

export function buildCardC(): Card {
  const c = makeCard('c', 380, 92, 51, '#fff6d8');
  const g = c.inner;
  // little envelope
  el('path', { d: 'M-170 -16 L-132 -16 L-132 12 L-170 12Z', fill: '#fffdf4', stroke: '#1c1c1c', 'stroke-width': 1.3 }, g);
  pen(g, 1.1).setAttribute('d', 'M-170 -16 L-151 0 L-132 -16');
  handText(g, 'ask your university for', 28, -6, 29, '#1c1c1c', 61);
  handText(g, 'a council tax letter', 30, 28, 29, '#1c1c1c', 62);
  squiggle(g, -60, 120, 36, '#e6853a', 2.2, 12);
  return c;
}
