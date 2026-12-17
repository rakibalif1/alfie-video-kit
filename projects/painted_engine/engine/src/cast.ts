// cast.ts: the two hosts (each with two colour palettes) and the extras kit. Every extra is the same parametric body with a
// different Look, so a new extra is one object literal. Clothing is a UK student wardrobe: hoodies, zip-ups, puffers, beanies,
// jeans, trainers, backpack / tote, lanyards, takeaway cups, phones.
import type { Look } from './figure';
import { seeded } from './core';

export const HOSTS: Record<string, Look> = {
  // ALIF: calm, dark short hair, glasses, dark puffer (palette a) or dark blazer (palette b), plain trainers. Pronounced "Aleef", always spelled ALIF.
  alif: {
    id: 'alif', name: 'ALIF', hgt: 1.03, sw: 8.1, hem: 1.6, top: { kind: 'puffer', color: '#2b3140' }, trousers: '#394560', shoes: '#f2efe6', shoeStyle: 'trainer',
    hair: { style: 'short', color: '#1e1a1a' }, glasses: 'round',
    variants: { b: { sw: 7.3, hem: 0, top: { kind: 'blazer', color: '#2d303b', shirt: '#f4f1ea' }, trousers: '#4a4d57' } },
  },
  // SAM: curly dark hair, light hoodie with an orange stripe, a tote bag, jeans, white trainers.
  sam: {
    id: 'sam', name: 'SAM', hgt: 0.96, sw: 8.4, hem: 1.8, top: { kind: 'hoodie', color: '#efe8d6', accent: '#e6853a' }, trousers: '#3c5a8a', shoes: '#fbfaf5', shoeStyle: 'trainer',
    hair: { style: 'curly', color: '#2a1f1c' }, bag: { kind: 'tote', color: '#d9c9a0' },
    variants: { b: { top: { kind: 'hoodie', color: '#a9c1a8', accent: '#e6853a' }, trousers: '#2f3a52', bag: { kind: 'tote', color: '#f0d9a8' } } },
  },
};

/** The extras kit. Add a variant by adding a key; override any field per scene with the cast/extras `look` field. */
export const EXTRAS: Record<string, Look> = {
  // SID: the fake benefits agent: sharp pinstripe suit, shades, slick hair, clipboard.
  slick_sid: { id: 'slick_sid', name: 'SLICK SID', sw: 7.0, top: { kind: 'suit', color: '#4a3b66', shirt: '#f4f1ea' }, trousers: '#3a2f52', shoes: '#5a2424', hair: { style: 'slick', color: '#1a1a1a' }, glasses: 'shades', facial: 'stache', tie: '#c4574f', pocketSquare: '#e6853a', stripes: true, held: 'clipboard' },
  // FAKE OFFICER: hi-vis vest, cap, clipboard, a scowl of authority.
  fake_officer: { id: 'fake_officer', name: 'FAKE OFFICER', sw: 8.5, hem: 1.8, top: { kind: 'vest', color: '#e8d23a', accent: '#e8e8dc', shirt: '#f4f1ea' }, trousers: '#33363f', shoes: '#2d303b', shoeStyle: 'trainer', hair: { style: 'short', color: '#3a2a22' }, hat: { kind: 'cap', color: '#1c3d6b' }, facial: 'stubble', held: 'clipboard' },
  // COUNCIL OFFICER: the real one: council lanyard, ID card, calm.
  council_officer: { id: 'council_officer', name: 'COUNCIL', sw: 6.9, top: { kind: 'blazer', color: '#4c7399', shirt: '#f4f1ea' }, lower: 'skirt', trousers: '#3d5875', shoes: '#2d303b', hair: { style: 'bob', color: '#3a2a22' }, lanyard: '#1f7a8c', held: 'idcard', baseExpr: 'neutral' },
  // DEBT COLLECTOR: polite smile, folder, lanyard.
  debt_collector: { id: 'debt_collector', name: 'COLLECTOR', hgt: 1.02, sw: 7.6, top: { kind: 'blazer', color: '#55627a', shirt: '#f4f1ea' }, trousers: '#3a4050', shoes: '#3a2a22', hair: { style: 'short', color: '#5a4a3a' }, tie: '#8a5a3c', lanyard: '#e0a43e', held: 'folder', baseExpr: 'polite' },
  // UNI ADMIN: cardigan, bun, glasses, lanyard, rubber stamp.
  uni_admin: { id: 'uni_admin', name: 'ADMIN', sw: 7.4, hem: 1, top: { kind: 'cardigan', color: '#8a7aa8', shirt: '#f4f1ea' }, trousers: '#4a4d57', hair: { style: 'bun', color: '#6b6b70' }, glasses: 'round', lanyard: '#4c7399', held: 'stamp' },
  // DAN: the working housemate, zip-up and jeans, a mug.
  dan: { id: 'dan', name: 'DAN', sw: 8.0, hem: 1.4, top: { kind: 'zip', color: '#6f9a8e' }, trousers: '#33425e', shoes: '#e8e4da', shoeStyle: 'trainer', hair: { style: 'short', color: '#6b4a2c' }, facial: 'stubble', held: 'mug' },
  landlord: { id: 'landlord', name: 'LANDLORD', sw: 8.8, hem: 2.2, top: { kind: 'polo', color: '#8a9a62' }, trousers: '#6b5a44', hair: { style: 'grey', color: '#b9b6ae' }, facial: 'beard', held: 'keys' },
  warehouse_supervisor: { id: 'warehouse_supervisor', name: 'SUPERVISOR', sw: 8.4, hem: 1.6, top: { kind: 'vest', color: '#e0a43e', accent: '#e8e8dc', shirt: '#f4f1ea' }, trousers: '#33363f', shoes: '#4a3a2a', hair: { style: 'short', color: '#3a2a22' }, hat: { kind: 'hardhat', color: '#f2d24a' }, facial: 'stubble', held: 'clipboard' },
  recruiter: { id: 'recruiter', name: 'RECRUITER', sw: 6.9, top: { kind: 'shirt', color: '#5f9ea0', shirt: '#f4f1ea' }, trousers: '#33363f', hair: { style: 'pony', color: '#7a4a2a' }, lanyard: '#e6853a', headset: true, held: 'tablet' },
  // NAKAMURA (real person, stylised, silent): about 55, thin, calm, worn farmer's clothes, bare feet, grey stubble.
  nakamura: { id: 'nakamura', name: 'NAKAMURA', hgt: 0.95, sw: 6.0, hem: 0, top: { kind: 'jumper', color: '#7f93a8', shirt: '#9fb0bf' }, trousers: '#6a5640', shoes: '#c98f5e', skin: '#d19a66', hair: { style: 'short', color: '#8f8c88' }, facial: 'stubble', browCol: '#5a5048' },
  // plain background folk
  student_a: { id: 'student_a', name: '', sw: 8.2, hem: 1.6, top: { kind: 'hoodie', color: '#c4574f' }, trousers: '#3c5a8a', shoes: '#f2efe6', shoeStyle: 'trainer', hair: { style: 'short', color: '#3a2a22' }, bag: { kind: 'backpack', color: '#33425e' } },
  student_b: { id: 'student_b', name: '', sw: 8.0, hem: 1.5, top: { kind: 'puffer', color: '#4c7399' }, trousers: '#2f3a52', shoes: '#e8e4da', shoeStyle: 'trainer', hair: { style: 'bun', color: '#2a1f1c' }, hat: { kind: 'beanie', color: '#e6853a' }, held: 'cup' },
  student_c: { id: 'student_c', name: '', sw: 7.6, top: { kind: 'zip', color: '#5b5b60' }, trousers: '#40434c', shoes: '#f2efe6', shoeStyle: 'trainer', hair: { style: 'curly', color: '#1e1a1a' }, bag: { kind: 'tote', color: '#cfe0c8' }, held: 'phone' },
  shopper: { id: 'shopper', name: '', top: { kind: 'coat', color: '#e0a43e' }, trousers: '#40434c', hair: { style: 'bob', color: '#2a1f1c' } },
};

const COATS = ['#c4574f', '#4c7399', '#8a9a62', '#e0a43e', '#7a6aa8', '#5b5b60', '#6f9a8e', '#d27a3a', '#9a5b7a', '#2f3a52'];
const JEANS = ['#3c5a8a', '#2f3a52', '#33425e', '#40434c', '#5a4a3a'];
const HAIRS = [['short', '#3a2a22'], ['curly', '#1e1a1a'], ['bun', '#2a1f1c'], ['bob', '#6b4a2c'], ['pony', '#2a1f1c'], ['grey', '#a8a6a0'], ['short', '#6b4a2c'], ['bald', '#1e1a1a']];
const KINDS: Look['top']['kind'][] = ['hoodie', 'hoodie', 'zip', 'puffer', 'puffer', 'jumper', 'coat'];

/** a believable random UK student/pedestrian from a seed: same seed = same person */
export function randomExtra(seed: number): Look {
  const R = seeded(seed + 101); const pick = <T,>(a: T[]) => a[Math.floor(R(0, a.length - 0.001))];
  const h = pick(HAIRS); const kind = pick(KINDS);
  const look: Look = { id: 'bg' + seed, name: '', hgt: R(0.92, 1.05), sw: R(7.0, 8.4), hem: kind === 'puffer' || kind === 'hoodie' ? 1.6 : 0, top: { kind, color: pick(COATS) }, trousers: pick(JEANS), shoes: pick(['#f2efe6', '#e8e4da', '#2d303b']), shoeStyle: 'trainer', hair: { style: h[0], color: h[1] }, glasses: R() < 0.2 ? 'round' : null };
  if (R() < 0.22 && h[0] !== 'bald') look.hat = { kind: 'beanie', color: pick(COATS) };
  const r = R(); if (r < 0.28) look.bag = { kind: 'backpack', color: pick(JEANS) }; else if (r < 0.5) look.bag = { kind: 'tote', color: '#d9c9a0' };
  if (R() < 0.3) look.held = pick(['phone', 'cup', 'folder']);
  if (kind === 'jumper') look.top.accent = undefined;
  return look;
}

export function resolveLook(key: string, override: Partial<Look> & { variant?: string } = {}): Look {
  const base = HOSTS[key] || EXTRAS[key];
  if (!base) throw new Error('unknown cast key: ' + key + ' (hosts: ' + Object.keys(HOSTS) + '; extras: ' + Object.keys(EXTRAS) + ')');
  const v = override.variant && base.variants ? base.variants[override.variant] || {} : {};
  const { variant, ...rest } = override as any;
  const merged: any = { ...base, ...v, ...rest };
  merged.top = { ...base.top, ...(v.top || {}), ...(rest.top || {}) };
  merged.hair = { ...base.hair, ...(v.hair || {}), ...(rest.hair || {}) };
  return merged as Look;
}

/** speaker display names + caption tag colours */
export const TAGS: Record<string, string> = { nakamura: '#8c8a5a', alif: '#4c7399', sam: '#e6853a', narrator: '#8a8f98', slick_sid: '#7a3b66', landlord: '#8a9a62', council_officer: '#1f7a8c', uni_admin: '#8a7aa8', warehouse_supervisor: '#e0a43e', recruiter: '#5f9ea0', fake_officer: '#b89a12', debt_collector: '#5f6b86', dan: '#6f9a8e' };
