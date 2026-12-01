// cast.ts: the two hosts and the extras kit. Every extra is the same parametric body with a different Look,
// so a new extra is one object literal (or `extra({...})` overriding a base).
import type { Look } from './figure';
import { seeded } from './core';

export const HOSTS: Record<string, Look> = {
  // ALIF: calm, dark short hair, glasses, dark blazer. Pronounced "Aleef", always spelled ALIF.
  alif: { id: 'alif', name: 'ALIF', top: { kind: 'blazer', color: '#2d303b', shirt: '#f4f1ea' }, trousers: '#35363e', shoes: '#1c1c1c', hair: { style: 'short', color: '#1e1a1a' }, glasses: 'round', sw: 7.4 },
  // SAM: curly dark hair, light jumper with an orange band.
  sam: { id: 'sam', name: 'SAM', top: { kind: 'jumper', color: '#efe8d6', accent: '#e6853a' }, trousers: '#3c4b66', shoes: '#1c1c1c', hair: { style: 'curly', color: '#2a1f1c' }, sw: 7.8 },
};

/** The extras kit. Add a variant by adding a key; override any field per scene with `extras[{kind:'...', look:{...}}]`. */
export const EXTRAS: Record<string, Look> = {
  uni_admin: { id: 'uni_admin', name: 'ADMIN', top: { kind: 'cardigan', color: '#8a7aa8', shirt: '#f4f1ea' }, trousers: '#4a4d57', hair: { style: 'bun', color: '#6b6b70' }, glasses: 'round', lanyard: '#4c7399', held: 'folder', hem: 1 },
  landlord: { id: 'landlord', name: 'LANDLORD', hgt: 1.0, sw: 8.6, hem: 2.2, top: { kind: 'polo', color: '#8a9a62' }, trousers: '#6b5a44', hair: { style: 'grey', color: '#b9b6ae' }, facial: 'beard', held: 'keys' },
  council_officer: { id: 'council_officer', name: 'COUNCIL', top: { kind: 'blazer', color: '#4c7399', shirt: '#f4f1ea' }, lower: 'skirt', trousers: '#3d5875', hair: { style: 'bob', color: '#3a2a22' }, lanyard: '#c4574f', held: 'tablet', sw: 6.8 },
  slick_sid: { id: 'slick_sid', name: 'SLICK SID', sw: 7.0, top: { kind: 'suit', color: '#4a3b66', shirt: '#f4f1ea' }, trousers: '#3a2f52', shoes: '#5a2424', hair: { style: 'slick', color: '#1a1a1a' }, glasses: 'shades', facial: 'stache', tie: '#c4574f', pocketSquare: '#e6853a', stripes: true, held: 'clipboard' },
  warehouse_supervisor: { id: 'warehouse_supervisor', name: 'SUPERVISOR', sw: 8.4, hem: 1.6, top: { kind: 'vest', color: '#e0a43e', accent: '#e8e8dc', shirt: '#f4f1ea' }, trousers: '#33363f', shoes: '#4a3a2a', hair: { style: 'short', color: '#3a2a22' }, hat: { kind: 'hardhat', color: '#f2d24a' }, facial: 'stubble', held: 'clipboard' },
  recruiter: { id: 'recruiter', name: 'RECRUITER', top: { kind: 'shirt', color: '#5f9ea0', shirt: '#f4f1ea' }, trousers: '#33363f', hair: { style: 'pony', color: '#7a4a2a' }, lanyard: '#e6853a', headset: true, held: 'tablet', sw: 6.9 },
  // plain background folk
  student_a: { id: 'student_a', name: '', top: { kind: 'jumper', color: '#c4574f' }, trousers: '#33363f', hair: { style: 'short', color: '#3a2a22' } },
  student_b: { id: 'student_b', name: '', top: { kind: 'jumper', color: '#4c7399' }, trousers: '#40434c', hair: { style: 'bun', color: '#2a1f1c' } },
  shopper: { id: 'shopper', name: '', top: { kind: 'coat', color: '#e0a43e' }, trousers: '#40434c', hair: { style: 'bob', color: '#2a1f1c' } },
};

const COATS = ['#c4574f', '#4c7399', '#8a9a62', '#e0a43e', '#7a6aa8', '#5b5b60', '#6f9a8e', '#d27a3a', '#9a5b7a'];
const TROUS = ['#33363f', '#40434c', '#3b4256', '#4a4d57', '#5a4a3a'];
const HAIRS = [['short', '#3a2a22'], ['curly', '#1e1a1a'], ['bun', '#2a1f1c'], ['bob', '#6b4a2c'], ['pony', '#2a1f1c'], ['grey', '#a8a6a0'], ['short', '#6b4a2c'], ['bald', '#1e1a1a']];
const KINDS: Look['top']['kind'][] = ['jumper', 'coat', 'shirt', 'cardigan', 'polo', 'blazer'];

/** a believable random pedestrian from a seed: same seed = same person */
export function randomExtra(seed: number): Look {
  const R = seeded(seed + 101); const pick = <T,>(a: T[]) => a[Math.floor(R(0, a.length - 0.001))];
  const h = pick(HAIRS);
  return { id: 'bg' + seed, name: '', hgt: R(0.9, 1.05), sw: R(6.8, 8.2), top: { kind: pick(KINDS), color: pick(COATS), shirt: '#f4f1ea' }, trousers: pick(TROUS), hair: { style: h[0], color: h[1] }, glasses: R() < 0.2 ? 'round' : null, held: R() < 0.25 ? pick(['phone', 'mug', 'folder']) : undefined };
}

export function resolveLook(key: string, override: Partial<Look> = {}): Look {
  const base = HOSTS[key] || EXTRAS[key];
  if (!base) throw new Error('unknown cast key: ' + key + ' (hosts: ' + Object.keys(HOSTS) + '; extras: ' + Object.keys(EXTRAS) + ')');
  return { ...base, ...override, top: { ...base.top, ...(override.top || {}) }, hair: { ...base.hair, ...(override.hair || {}) } };
}

/** speaker display names + caption tag colours */
export const TAGS: Record<string, string> = { alif: '#4c7399', sam: '#e6853a', narrator: '#8a8f98', slick_sid: '#7a3b66', landlord: '#8a9a62', council_officer: '#3d5875', uni_admin: '#8a7aa8', warehouse_supervisor: '#e0a43e', recruiter: '#5f9ea0' };
