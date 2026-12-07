// stage.ts: the one svg a scene page owns. Layer order (back to front):
//   sky, bg (buildings, walls), ground, mid (trees, furniture), bgActors (depth-lane extras), veil (paper wash that
//   calms the background in close-ups), fgActors (the cast), air (leaves, steam), then screen-space overlays + captions.
import { el, W, H, PAPER } from './core';

export const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet' });
svg.style.color = '#1c1c1c';
svg.style.setProperty('--k', '1');
export const defs = el('defs', {}, svg);
const flt = el('filter', { id: 'ink-edge', x: '-1%', y: '-1%', width: '102%', height: '102%' }, defs);
el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.55', numOctaves: 1, seed: 7, result: 'n' }, flt);
el('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: 0.55, xChannelSelector: 'R', yChannelSelector: 'G' }, flt);


// ---- painted_engine: watercolour / gouache filters (wobbly wet edges, granulation, pigment pooling at edges, inner shade, paper tooth)
const F = (id: string, kids: Array<[string, any]>, box = '-4%') => { const fl = el('filter', box === '0%' ? { id, x: '0%', y: '0%', width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' } : { id, filterUnits: 'userSpaceOnUse', x: -90, y: -60, width: W + 180, height: H + 120, 'color-interpolation-filters': 'sRGB' }, defs); for (const [t, a] of kids) el(t, a, fl); return fl; };
const wetEdges = (big: number, fine: number, fb: number, ff: number): Array<[string, any]> => [
  ['feTurbulence', { type: 'fractalNoise', baseFrequency: fb, numOctaves: 2, seed: 3, result: 'n1' }], ['feDisplacementMap', { in: 'SourceGraphic', in2: 'n1', scale: big, xChannelSelector: 'R', yChannelSelector: 'G', result: 'd1' }],
  ['feTurbulence', { type: 'fractalNoise', baseFrequency: ff, numOctaves: 2, seed: 5, result: 'n2' }], ['feDisplacementMap', { in: 'd1', in2: 'n2', scale: fine, xChannelSelector: 'G', yChannelSelector: 'B', result: 'd2' }]];
const granulate = (src: string, lo: number, lowfreq: number): Array<[string, any]> => [
  ['feTurbulence', { type: 'fractalNoise', baseFrequency: '0.55 0.7', numOctaves: 2, seed: 9, result: 'g' }],
  ['feColorMatrix', { in: 'g', type: 'matrix', values: `0.5 0 0 0 ${lo} 0.5 0 0 0 ${lo} 0.5 0 0 0 ${lo} 0 0 0 0 1`, result: 'gg' }], ['feComposite', { in: 'gg', in2: src, operator: 'in', result: 'gm' }], ['feBlend', { in: src, in2: 'gm', mode: 'multiply', result: 'gr' }],
  ['feTurbulence', { type: 'fractalNoise', baseFrequency: lowfreq, numOctaves: 2, seed: 21, result: 'b' }],
  ['feColorMatrix', { in: 'b', type: 'matrix', values: `0.5 0 0 0 0.74 0.5 0 0 0 0.74 0.5 0 0 0 0.72 0 0 0 0 1`, result: 'bb' }], ['feComposite', { in: 'bb', in2: 'gr', operator: 'in', result: 'bm' }], ['feBlend', { in: 'gr', in2: 'bm', mode: 'multiply', result: 'wash' }]];
const pool = (src: string, r: number): Array<[string, any]> => [
  ['feMorphology', { in: src, operator: 'erode', radius: r, result: 'er' }], ['feComposite', { in: src, in2: 'er', operator: 'out', result: 'rim' }], ['feBlend', { in: src, in2: 'rim', mode: 'multiply', result: 'pooled' }]];
F('pBG', [...wetEdges(9, 3.2, 0.016, 0.085), ...granulate('d2', 0.78, 0.007), ...pool('wash', 1.1)]);
F('pFG', [...wetEdges(2.6, 1.4, 0.03, 0.12), ...granulate('d2', 0.84, 0.012), ...pool('wash', 0.9),
  ['feGaussianBlur', { in: 'SourceAlpha', stdDeviation: 4.5, result: 'ba' }], ['feOffset', { in: 'ba', dx: -5.5, dy: -4.5, result: 'bo' }],
  ['feComposite', { in: 'SourceAlpha', in2: 'bo', operator: 'out', result: 'sh' }], ['feFlood', { 'flood-color': '#7d73a6', 'flood-opacity': 1, result: 'fl' }], ['feComposite', { in: 'fl', in2: 'sh', operator: 'in', result: 'sc' }],
  ['feComposite', { in: 'sc', in2: 'pooled', operator: 'in', result: 'scm' }], ['feBlend', { in: 'pooled', in2: 'scm', mode: 'multiply' }]]);
F('pSKY', [...wetEdges(14, 4, 0.01, 0.05), ...granulate('d2', 0.8, 0.005)]);
F('paper', [['feTurbulence', { type: 'fractalNoise', baseFrequency: '0.9 0.8', numOctaves: 3, seed: 2, result: 't' }], ['feColorMatrix', { in: 't', type: 'matrix', values: '0.16 0 0 0 0.9 0.16 0 0 0 0.89 0.16 0 0 0 0.86 0 0 0 0 1', result: 't1' }],
  ['feTurbulence', { type: 'fractalNoise', baseFrequency: '0.006 0.03', numOctaves: 2, seed: 14, result: 'f' }], ['feColorMatrix', { in: 'f', type: 'matrix', values: '0.14 0 0 0 0.92 0.14 0 0 0 0.91 0.14 0 0 0 0.88 0 0 0 0 1', result: 'f1' }], ['feBlend', { in: 't1', in2: 'f1', mode: 'multiply' }]], '0%');

const hb = el('filter', { id: 'hblur', x: '-15%', y: '-5%', width: '130%', height: '110%' }, defs);
export const hblur = el('feGaussianBlur', { stdDeviation: '0 0' }, hb);
export const fx = el('g', {}, svg);                       // whip-pan blur / freeze-frame grade are applied here
export const scene = el('g', {}, fx);
export const camA = el('g', {}, scene);                  // primary camera (clipped to the left half in a split screen)
export const cam = el('g', { id: 'camInner' }, camA);    // the world layers live here
export const camB = el('g', { style: 'display:none' }, scene);   // second camera = a <use> of the same world, clipped to the right half
el('use', { href: '#camInner' }, camB);
for (const [id, x] of [['clipL', 0], ['clipR', W / 2 + 3]] as const) el('rect', { x: x === 0 ? 0 : x, y: 0, width: W / 2 - 3, height: H }, el('clipPath', { id }, defs));
export const splitLine = el('rect', { x: W / 2 - 3, y: 0, width: 6, height: H, fill: '#fdfcf8', stroke: '#1c1c1c', 'stroke-width': 1.6, opacity: 0, 'pointer-events': 'none' }, svg);
export const L: Record<string, any> = {};
const world = el('g', { filter: 'url(#pBG)' }, cam);          // sky + bg + ground + mid are washed by ONE filter pass (cost)
for (const k of ['sky', 'bg', 'ground', 'mid', 'bgActors', 'veil', 'fgActors', 'air']) L[k] = el('g', k === 'fgActors' ? { filter: 'url(#pFG)' } : {}, ['sky', 'bg', 'ground', 'mid'].includes(k) ? world : cam);
export const veilRect = el('rect', { x: -400, y: -300, width: W + 800, height: H + 600, fill: PAPER, opacity: 0 }, L.veil);
// paper tooth + vignette multiply over the painted world only (cards and captions stay crisp above)
el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff', filter: 'url(#paper)', style: 'mix-blend-mode:multiply', 'pointer-events': 'none' }, svg);
{ const vg = el('radialGradient', { id: 'vgn', cx: '50%', cy: '50%', r: '72%' }, defs); el('stop', { offset: 0.6, 'stop-color': '#fff', 'stop-opacity': 0 }, vg); el('stop', { offset: 1, 'stop-color': '#8a6f58', 'stop-opacity': 0.3 }, vg); el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#vgn)', style: 'mix-blend-mode:multiply', 'pointer-events': 'none' }, svg); }
export const ui = el('g', {}, svg);                        // screen-space overlays (no camera)
export const uiCards = el('g', {}, ui);
export const uiCaps = el('g', {}, ui);
export const flash = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff', opacity: 0, 'pointer-events': 'none' }, svg);
export const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: PAPER, opacity: 0, 'pointer-events': 'none' }, svg);

export function mount() { document.getElementById('stage')!.appendChild(svg); }
