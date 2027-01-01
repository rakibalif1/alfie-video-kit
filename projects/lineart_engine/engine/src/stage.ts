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

const hb = el('filter', { id: 'hblur', x: '-15%', y: '-5%', width: '130%', height: '110%' }, defs);
export const hblur = el('feGaussianBlur', { stdDeviation: '0 0' }, hb);
export const fx = el('g', {}, svg);                       // whip-pan blur / freeze-frame grade are applied here
export const scene = el('g', { filter: 'url(#ink-edge)' }, fx);
export const camA = el('g', {}, scene);                  // primary camera (clipped to the left half in a split screen)
export const cam = el('g', { id: 'camInner' }, camA);    // the world layers live here
export const camB = el('g', { style: 'display:none' }, scene);   // second camera = a <use> of the same world, clipped to the right half
el('use', { href: '#camInner' }, camB);
for (const [id, x] of [['clipL', 0], ['clipR', W / 2 + 3]] as const) el('rect', { x: x === 0 ? 0 : x, y: 0, width: W / 2 - 3, height: H }, el('clipPath', { id }, defs));
export const splitLine = el('rect', { x: W / 2 - 3, y: 0, width: 6, height: H, fill: '#fdfcf8', stroke: '#1c1c1c', 'stroke-width': 1.6, opacity: 0, 'pointer-events': 'none' }, svg);
export const L: Record<string, any> = {};
for (const k of ['sky', 'bg', 'ground', 'mid', 'bgActors', 'veil', 'fgActors', 'air']) L[k] = el('g', {}, cam);
export const veilRect = el('rect', { x: -400, y: -300, width: W + 800, height: H + 600, fill: PAPER, opacity: 0 }, L.veil);
export const ui = el('g', {}, svg);                        // screen-space overlays (no camera)
export const uiCards = el('g', {}, ui);
export const uiCollage = el('g', {}, ui);                  // full-frame collage cutaways: above the cards, below captions
export const uiTags = el('g', {}, ui);                      // stage tags stay above a collage cutaway
export const uiCaps = el('g', {}, ui);
export const flash = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff', opacity: 0, 'pointer-events': 'none' }, svg);
export const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: PAPER, opacity: 0, 'pointer-events': 'none' }, svg);

export function mount() { document.getElementById('stage')!.appendChild(svg); }
