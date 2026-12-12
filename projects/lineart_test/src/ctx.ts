// Shared scene context: svg, layers, tint registries.
import { el, inkDefs } from '../lib/ink.ts';
import { toRGB, mix, rgb, nightTint } from '../lib/daynight.ts';
import { seeded } from '../lib/motion.ts';

export const W = 960, H = 540;
export const GY = 350;        // building base / far pavement top
export const FAR_KERB = 388;  // far kerb
export const NEAR_KERB = 492; // near kerb
export const PS = 0.82;       // scene pen
export const PD = 0.5;        // detail pen
export const rand = seeded(23);

export const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid slice' });
export const ink = inkDefs(svg, 'ls');
export const defs = ink.defs;
document.getElementById('stage')!.appendChild(svg);

const layer = (parent: any, attrs: any = {}) => el('g', attrs, parent);
export const L: any = {};
L.sky = layer(svg);
L.scene = layer(svg, { filter: ink.filter });
for (const k of ['far', 'bldg', 'ground', 'smoke', 'wires', 'actors', 'air']) L[k] = layer(L.scene);
L.tone = layer(svg, { style: 'pointer-events:none' });
L.glow = layer(svg, { style: 'mix-blend-mode:screen;pointer-events:none' });

const g = el('radialGradient', { id: 'ls-glow' }, defs);
el('stop', { offset: 0, 'stop-color': '#ffc66e', 'stop-opacity': 0.85 }, g);
el('stop', { offset: 0.4, 'stop-color': '#ffb25a', 'stop-opacity': 0.32 }, g);
el('stop', { offset: 1, 'stop-color': '#ff9a40', 'stop-opacity': 0 }, g);
const sg = el('radialGradient', { id: 'ls-sunglow' }, defs);
el('stop', { offset: 0, 'stop-color': '#ffd9a0', 'stop-opacity': 0.9 }, sg);
el('stop', { offset: 1, 'stop-color': '#ffb070', 'stop-opacity': 0 }, sg);

export const washes: any[] = [];
export const paints: any[] = [];
export const wins: any[] = [];
/** paper-relative wash: follows the day/night paper colour so buildings never glare at night */
export const wash = (n: any, hex: string, k = 0.15) => { washes.push({ n, acc: toRGB(hex), k }); return n; };
/** flat colour that darkens toward night */
export const tint = (n: any, hex: string) => { paints.push({ n, hex }); n.setAttribute('fill', hex); return n; };
export function applyTints(P: any) {
  for (const w of washes) w.n.style.fill = rgb(mix(P.paper, w.acc, w.k));
  for (const p of paints) p.n.style.fill = nightTint(p.hex, P);
}
