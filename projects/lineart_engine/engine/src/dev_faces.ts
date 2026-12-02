import { el, W, H, PAPER } from './core';
import { createFigure, EXPRESSIONS, FigState, setFigureClock } from './figure';
import { HOSTS, EXTRAS, resolveLook } from './cast';
const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: '100%' }); svg.style.color = '#1c1c1c';
document.body.appendChild(svg);
const q = new URLSearchParams(location.search);
const row = (keys: string[], names: string[], y: number, s: number, shape = 'A') => {
  keys.forEach((k, i) => {
    const fig = createFigure(svg, resolveLook(k));
    const ex = EXPRESSIONS[names[i % names.length]];
    const st: FigState = { x: 60 + i * (W - 120) / (keys.length - 1 || 1), y, dir: 1, s, expr: ex, tilt: 0, nod: 0, lookX: 0.5, lookY: 0, sway: 0, lean: 0, shLift: 0, breathe: 0, trem: 0, near: [46, 77], far: [37, 76], nearHand: 'rest', farHand: 'rest', mouth: shape, mouthOpen: 0.6, blink: 1, pose: 'stand', held: EXTRAS[k]?.held || 'none', heldRot: 0 };
    fig.draw(st);
  });
};
const mode = q.get('m') || 'expr';
if (mode === 'wardrobe') {
  const items: any[] = [['alif', {}], ['alif', { variant: 'b' }], ['sam', {}], ['sam', { variant: 'b' }], ['slick_sid', {}], ['fake_officer', {}], ['council_officer', {}], ['debt_collector', {}], ['uni_admin', {}], ['dan', {}], ['student_a', {}], ['student_b', {}], ['student_c', {}], ['recruiter', {}]];
  items.forEach(([k, o], i) => { const fig = createFigure(svg, resolveLook(k, o)); const poses = ['rest', 'open', 'point', 'fist', 'palm', 'hold'];
    fig.draw({ x: 45 + (i % 7) * 135, y: i < 7 ? 255 : 510, dir: 1, s: 1.9, expr: EXPRESSIONS[i % 3 ? 'neutral' : 'happy'], tilt: 0, nod: 0, lookX: 0.5, lookY: 0, sway: 0, lean: 0, shLift: 0, breathe: 0, trem: 0, near: [58, 56], far: [38, 74], nearHand: poses[i % 6], farHand: poses[(i + 2) % 6], mouth: 'A', mouthOpen: 0.5, blink: 1, pose: 'stand', held: '', heldRot: 0 } as FigState); });
  (window as any).READY = true;
} else
if (mode === 'zoom') {
  const names = Object.keys(EXPRESSIONS);
  names.forEach((n, i) => { const fig = createFigure(svg, resolveLook(i % 2 ? 'sam' : 'alif'));
    const sh = ['A','C','D','E','B','A','C','D','F'][i];
    fig.draw({ x: 55 + i * 106, y: 640, dir: 1, s: 5.5, expr: EXPRESSIONS[n], tilt: 0, nod: 0, lookX: 0.5, lookY: 0, sway: 0, lean: 0, shLift: 0, breathe: 0, trem: 0, near: [46, 77], far: [37, 76], nearHand: 'rest', farHand: 'rest', mouth: sh, mouthOpen: 0.7, blink: 1, pose: 'stand', held: 'none', heldRot: 0 } as FigState); });
  svg.setAttribute('viewBox', '0 0 960 270'); svg.style.setProperty('--k', '0.5');
} else
if (mode === 'expr') {
  const names = Object.keys(EXPRESSIONS);
  row(names.map((_, i) => i % 2 ? 'sam' : 'alif'), names, 300, 1.7);
  row(names.map(() => 'alif'), names, 500, 1.7, 'C');
} else {
  const ks = Object.keys(EXTRAS).slice(0, 6);
  row(['alif', 'sam', ...ks], ['neutral'], 300, 1.5);
  row(Object.keys(EXTRAS).slice(6), ['happy'], 500, 1.5, 'C');
}
(window as any).READY = true;
