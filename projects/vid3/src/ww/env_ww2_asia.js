// WW2 add-on: Asia/Pacific sets. jungle_garden (variant 'dawn'), guam_jungle, lubang_jungle, burma_jungle, kohima_hill (variant 'after'),
// tokyo_radio_room (indoor), tokyo_street_1945, shumshu_shore, missouri_deck, singapore_municipal, indian_recruit_town, colombo_street, bombay_harbour_1946.
// Variant = window.SPVAR. Uses helpers from world3d.js and env_africa.js (af*). Deterministic (rnd3 seeded, animation = f(t)). No flags, no weapons aimed.
const w2V = () => window.SPVAR || '';
const w2Grid = (base, dark, light, n) => cv(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < (n || 300); i++) { c.fillStyle = i % 3 ? dark : light; c.globalAlpha = 0.1 + rnd3() * 0.22; c.fillRect(rnd3() * w, rnd3() * h, 3 + rnd3() * 14, 2 + rnd3() * 3); } c.globalAlpha = 1; });
const w2Plaster = (c1, c2) => cv(256, 256, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = c2; c.globalAlpha = 0.05 + rnd3() * 0.12; c.beginPath(); c.ellipse(rnd3() * w, rnd3() * h, 6 + rnd3() * 24, 3 + rnd3() * 10, rnd3() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; });
const w2Tile = (c1, c2) => cv(128, 128, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); c.strokeStyle = c2; c.lineWidth = 3; for (let x = 0; x < w; x += 12) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } });
const w2Steel = () => cv(256, 256, (c, w, h) => { c.fillStyle = '#8c949b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { c.fillStyle = i % 2 ? '#6e767d' : '#a6aeb4'; c.globalAlpha = 0.12; c.fillRect(rnd3() * w, rnd3() * h, 10 + rnd3() * 30, 2); } c.globalAlpha = 1; c.strokeStyle = 'rgba(40,46,52,.5)'; c.lineWidth = 3; for (let x = 0; x <= w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.fillStyle = 'rgba(40,46,52,.55)'; for (let x = 8; x < w; x += 32) for (let y of [6, 70, 134, 198]) c.fillRect(x, y, 3, 3); });
const w2Deck = () => cv(256, 256, (c, w, h) => { c.fillStyle = '#b79a68'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(70,45,20,.5)'; c.lineWidth = 3; for (let y = 0; y <= h; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.globalAlpha = 0.15; c.fillStyle = '#000'; for (let i = 0; i < 60; i++) c.fillRect(rnd3() * w, rnd3() * h, 12 + rnd3() * 40, 1); c.globalAlpha = 1; });
// ---- people helpers
function w2Man(seed, o = {}) { return folk(seed, Object.assign({ skin: [0xd9a074, 0xe6b88e, 0xc99063, 0xefc7a0][seed % 4], kind: 'none', sc: 1 }, o)); }
function w2Hat(P, col, kind) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.1, 12), toon({ color: col }), [0, 0, 0], false)); if (kind === 'peak') g.add(mesh(new THREE.BoxGeometry(0.2, 0.02, 0.1), toon({ color: 0x1c1c22 }), [0, -0.04, 0.1], false)); P.head.add(g); g.position.set(0, 0.2, 0); return g; }
function w2HatInHand(P, col) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), toon({ color: col }), [0, 0, 0], false)); g.position.set(0, -0.12, 0.06); P.arms[0].wr.add(g); return g; }
function w2Still(P, t, ph, o = {}) { const b = Math.sin(t * 1.5 + ph); P.torso.scale.y = 1 + 0.008 * b; P.hips.rotation.z = Math.sin(t * 0.3 + ph) * 0.012; P.arms.forEach((A) => { A.sh.rotation.z = A.s * 0.08; A.sh.rotation.x = 0; A.el.rotation.x = -0.1; }); P.legs.forEach((L) => { L.hp.rotation.x = 0; L.kn.rotation.x = 0.03; }); P.head.rotation.x = o.bow || 0; P.head.rotation.y = (o.look || 0) + Math.sin(t * 0.4 + ph) * (o.sway ?? 0.05); }
function w2Mist(n, x0, x1, y0, y1, z0, z1, col, op) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * rnd3(), y = y0 + (y1 - y0) * rnd3(), z = z0 + (z1 - z0) * rnd3(), s = spr3(col, op, 14 + rnd3() * 14, 4 + rnd3() * 4, x, y, z); const ph = rnd3() * 6, sp = 0.05 + rnd3() * 0.07; A3((t) => { s.position.x = x + Math.sin(t * sp + ph) * 3; s.material.opacity = op * (0.8 + 0.2 * Math.sin(t * 0.3 + ph)); }); } }
function w2Motes(n, x0, x1, y0, y1, z0, z1, col) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * rnd3(), y = y0 + (y1 - y0) * rnd3(), z = z0 + (z1 - z0) * rnd3(), s = spr3(col ?? 0xfff2c8, 0.55, 0.07, 0.07, x, y, z, true), ph = rnd3() * 6; A3((t) => { s.position.set(x + Math.sin(t * 0.3 + ph) * 0.4, y + Math.sin(t * 0.22 + ph * 1.7) * 0.3 - ((t * 0.04) % 0.5) * 0.3, z); s.material.opacity = 0.25 + 0.3 * Math.abs(Math.sin(t * 0.8 + ph)); }); } }
function w2Beam(x, y, z, w, h, col, op, rz) { const s = spr3(col, op, w, h, x, y, z, true); s.material.rotation = rz || 0; const ph = rnd3() * 6; A3((t) => { s.material.opacity = op * (0.85 + 0.15 * Math.sin(t * 0.5 + ph)); }); return s; }
function w2Hut(x, z, s, ry) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; g.scale.setScalar(s); const lf = afLeaf('#6a8a3a', '#8aa84a', '#4a6a2a'), bark = afBark('#6b4a30'); for (const [px, pz] of [[-1.3, -1], [1.3, -1], [-1.3, 1], [1.3, 1]]) Y3(0.07, 0.09, 1.8, bark, px, 0.9, pz, g, true, 6); B3(2.8, 0.06, 2.2, afPlank('#8a6a40'), 0, 0.5, 0, g, false); for (const sd of [-1, 1]) { const r = B3(3.1, 0.1, 1.7, lf, 0, 2.2, sd * 0.85, g); r.rotation.x = -sd * 0.55; } for (let k = 0; k < 7; k++) { const dr = B3(0.08, 0.9, 0.04, 0x6a8a3a, -1.4 + k * 0.45, 1.6, 1.15, g, false); dr.rotation.z = Math.sin(k) * 0.1; } B3(2.8, 1.1, 0.06, tx(afThatch(), 2, 1), 0, 1.0, -1.0, g, false); SCN.add(g); return g; }
// ---- plants
function w2Banana(x, z, s, ripe) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); const lf = afLeaf('#4f9a3c', '#7ac04a', '#2f6b34'); Y3(0.14, 0.2, 2.8, 0x6f8a3a, 0, 1.4, 0, g, true, 8); for (let k = 0; k < 7; k++) { const p = new THREE.Group(); p.position.y = 2.7; p.rotation.y = k * 0.9; const l = B3(0.7, 0.03, 2.4, lf, 0, 0, 1.2, p, false); l.rotation.x = 0.25 + (k % 3) * 0.28; l.position.y = -0.1 - (k % 3) * 0.18; g.add(p); afSway(p, 0.04, 0.8); } if (ripe) { for (let k = 0; k < 5; k++) { const b = Y3(0.05, 0.05, 0.4, 0xc9d94a, 0.22 + (k % 2) * 0.05, 2.35 - k * 0.04, (k - 2) * 0.08, g, false, 5); b.rotation.z = 0.15; } S3(0.08, 0x6a2a3a, 0.2, 2.0, 0, g, false); } SCN.add(g); return g; }
function w2Taro(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); const lf = afLeaf('#3f8a4a', '#6ab060', '#2a6a38'); for (let k = 0; k < 4; k++) { const st = Y3(0.02, 0.03, 0.9 + k * 0.1, 0x4a7a3a, Math.cos(k * 1.6) * 0.25, 0.45, Math.sin(k * 1.6) * 0.25, g, false, 4); st.rotation.z = Math.cos(k * 1.6) * 0.3; const l = S3(0.42, lf, Math.cos(k * 1.6) * 0.45, 0.95 + k * 0.08, Math.sin(k * 1.6) * 0.45, g, false); l.scale.set(1, 0.08, 1.2); l.rotation.y = k; } SCN.add(g); afSway(g, 0.03, 0.9); return g; }
function w2Pepper(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); Y3(0.03, 0.03, 1.5, 0x6b4a30, 0, 0.75, 0, g, false, 5); const lf = afLeaf('#2f7a3a', '#5aa04a', '#1f5a2a'); for (let k = 0; k < 6; k++) { const l = S3(0.2, lf, Math.sin(k * 2.1) * 0.22, 0.4 + k * 0.17, Math.cos(k * 2.1) * 0.2, g, false); l.scale.set(1, 0.7, 0.5); l.rotation.y = k; } for (let k = 0; k < 4; k++) S3(0.04, k % 2 ? 0xd62828 : 0x3a8a2a, Math.sin(k * 1.3) * 0.2, 0.5 + k * 0.25, Math.cos(k * 1.3) * 0.18 + 0.1, g, false); SCN.add(g); return g; }
function w2Fern(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); const lf = afLeaf('#3f8a3a', '#6fb04a', '#2a6a30'); for (let k = 0; k < 6; k++) { const p = new THREE.Group(); p.rotation.y = k * 1.05; const l = B3(0.28 * s, 0.02, 1.4 * s, lf, 0, 0, 0.7 * s, p, false); l.rotation.x = -0.5; l.position.y = 0.5 * s; g.add(p); } SCN.add(g); afSway(g, 0.03, 0.9); return g; }
function w2Vines(x, z, n, h) { for (let i = 0; i < n; i++) { const v = Y3(0.025, 0.025, h * (0.6 + rnd3() * 0.4), 0x3f6a2a, x + (rnd3() - 0.5) * 5, h * 0.75, z + (rnd3() - 0.5) * 2, SCN, false, 4); afSway(v, 0.05, 0.7 + rnd3() * 0.4); } }
function w2Gecko(g, x, y, z, s) { const l = new THREE.Group(); S3(0.04 * s, 0x7a8a3a, 0, 0, 0, l, false).scale.set(1.8, 0.6, 0.8); S3(0.03 * s, 0x7a8a3a, 0.09 * s, 0, 0, l, false); B3(0.1 * s, 0.01, 0.015, 0x6a7a30, -0.1 * s, 0, 0, l, false); l.position.set(x, y, z); g.add(l); return l; }
function w2Rifle(x, z, ry) {   // old bolt-action rifle leaning on a tree, butt on the ground (y = up along the gun), no aiming
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(0, ry || 0, 0.18);
  const W = 0x6b4424, WD = 0x4e3018, M = 0x3a3a40, ML = 0x5a5a62, SL = 0x5a4a2a;
  const butt = B3(0.05, 0.34, 0.12, W, 0, 0.17, 0.01, g, false); butt.rotation.x = 0.06;   // wide butt stock
  B3(0.055, 0.02, 0.13, WD, 0, 0.01, 0.01, g, false);                                    // butt plate
  B3(0.045, 0.16, 0.07, W, 0, 0.41, -0.005, g, false);                                   // thin wrist
  B3(0.05, 0.16, 0.06, M, 0, 0.56, 0.0, g, false);                                       // metal receiver
  const bh = B3(0.09, 0.018, 0.018, ML, 0.05, 0.55, 0.0, g, false); bh.rotation.z = -0.4; // bolt handle sticking out
  S3(0.016, ML, 0.095, 0.53, 0.0, g, false);                                             // bolt knob
  B3(0.012, 0.06, 0.03, M, 0, 0.47, 0.04, g, false);                                     // trigger guard
  B3(0.04, 0.48, 0.05, W, 0, 0.88, 0.0, g, false);                                       // long wooden fore-stock
  Y3(0.012, 0.012, 0.72, M, 0, 1.0, -0.012, g, false, 8);                                // barrel
  Y3(0.026, 0.026, 0.025, ML, 0, 0.82, 0.0, g, false, 8); Y3(0.026, 0.026, 0.025, ML, 0, 1.06, 0.0, g, false, 8);   // barrel bands
  B3(0.008, 0.03, 0.008, M, 0, 1.36, -0.012, g, false);                                  // front sight
  const s1 = B3(0.012, 0.42, 0.006, SL, 0, 0.66, 0.065, g, false); s1.rotation.x = 0.1;  // canvas sling, slack and sagging forward
  const s2 = B3(0.012, 0.3, 0.006, SL, 0, 0.32, 0.075, g, false); s2.rotation.x = -0.12;
  SCN.add(g); return g;
}
// ---------- shared jungle builder. kind: 'morotai' | 'guam' | 'lubang'
function w2Jungle(kind) {
  const dawn = w2V() === 'dawn', mor = kind === 'morotai', lub = kind === 'lubang';
  const early = dawn || !mor;
  SCN.background = egSky(early ? '#7fb0b8' : '#6ab0c8', early ? '#d9e6c8' : '#cfe6c0', early ? '#f6e6b8' : '#f4eeb8'); SCN.fog = new THREE.Fog(early ? 0xcfe2c4 : 0xc2dcb8, 22, 90);
  afLights({ sun: early ? 0xffe0a0 : 0xfff0c0, si: early ? 1.9 : 2.1, sx: -8, hi: 0.95, sk: 0xcfe8c8, gd: 0x7a8a5a });
  B3(360, 0.2, 240, tx(w2Grid('#4f7a34', '#2f5a24', '#7aa04a', 500), 40, 28), 0, -0.1, -80, SCN, false);
  const clr = S3(1, tx(afEarth('#8a6a3a', '#5a4220', '#b08a50'), 3, 2), 0, -0.01, -3, SCN, false); clr.scale.set(11, 0.03, 4.8);
  // tall jungle ring: trunks + canopy walls
  const R = R3(kind.length * 97 + 5);
  const ring = [[-9, -5.5, 1.1], [9, -5.5, 1.15], [-14, -8, 1.4], [14, -8.5, 1.4], [-4, -10, 1.4], [5, -10.5, 1.5], [-20, -12, 1.6], [20, -12, 1.6], [0, -16, 1.8], [-10, -17, 1.8], [11, -17, 1.8], [-26, -17, 1.8], [26, -17, 1.8], [-6, -26, 2.1], [8, -26, 2.1], [-18, -28, 2.0], [20, -28, 2.0]];
  ring.forEach(([x, z, s], i) => afTree(x, z, s, { vines: i % 2 === 0, cn: 6, c1: lub ? '#3f7a34' : '#2a6a32', c2: lub ? '#6aa844' : '#4a9a3c', c3: '#1a4a26' }));
  if (lub) [[-16, -6], [-7, -12], [4, -13], [15, -6], [23, -10], [-23, -9]].forEach(([x, z]) => palm3(x, z, 1.2 + R() * 0.5));
  for (let i = 0; i < 14; i++) w2Fern(-22 + i * 3.4 + R() * 2, -5.5 - R() * 4, 1.2 + R() * 0.6);
  for (let i = 0; i < 10; i++) afBroad(-20 + i * 4.4 + R() * 2, -7 - R() * 3, 1.0 + R() * 0.6);
  w2Vines(0, -5, 14, 8);
  // cloud-ish distance + hills
  afHills(['#6f9a80', '#86b09a'], -120);
  // filtered light: long soft green-gold shafts and dapples on the ground
  const shaft = early ? 0xfff0b0 : 0xe8f6b0; [[-6, 6, -7, 2.4, 14, 0.18, 0.22], [2, 6.5, -8, 3.0, 15, 0.16, 0.2], [8, 6, -6.5, 2.2, 13, 0.15, 0.25]].forEach(([x, y, z, w, h, op, rz]) => w2Beam(x, y, z, w, h, shaft, op, rz));
  for (let i = 0; i < 16; i++) { const d = spr3(0xfff4b8, 0.22, 1.2 + R() * 1.2, 0.5 + R() * 0.4, -9 + R() * 18, 0.05, -2 - R() * 3, true), ph = R() * 6; A3((t) => { d.material.opacity = 0.14 + 0.1 * Math.sin(t * 0.7 + ph); }); }
  w2Motes(18, -10, 10, 0.6, 5, -7, -1.5, 0xfff6c0);
  // birds
  afFlock(early ? 3 : 4, [[0x2aa84a, 0xe8a020], [0xd62828, 0x2a7ad6], [0xffd23a, 0x14101c]], 6, 11, [-8, -20]);
  if (dawn || !mor) w2Mist(10, -26, 26, 0.5, 2.6, -2, -22, 0xe8f2e8, dawn ? 0.34 : 0.26);
  if (mor) {
    // clearing camp: palm-leaf hut, pepper rows, bananas, taro, tree with rifle
    w2Hut(-7.2, -4.2, 1.15, 0.35);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) w2Pepper(0.8 + i * 1.0, -3.2 - r * 1.4, 1.1 + (i % 2) * 0.1);
    const bn = [[-3.2, -4.4, 1.0, 1], [5.2, -5.4, 1.2, 1], [8.8, -4.0, 1.0, 0], [-10.5, -6.6, 1.2, 0]]; bn.forEach(([x, z, s, rp]) => w2Banana(x, z, s, rp));
    for (let i = 0; i < 7; i++) w2Taro(-5.2 + i * 0.55, -1.2 - (i % 3) * 0.5, 0.9 + (i % 2) * 0.2);
    for (let i = 0; i < 5; i++) { S3(0.28, 0x6a6a5a, -3.8 + i * 0.4, 0.15, -1.0, SCN, false).scale.set(1, 0.5, 1); }
    // the tree with the rifle leaning on it (hidden when dawn)
    const tr = afTree(2.9, -1.7, 0.75, { cn: 5 });
    if (!dawn) { const rf = w2Rifle(2.15, -1.05, 3.14 + 0.9); rf.scale.setScalar(1.45); const gk = w2Gecko(rf, 0, 1.22, 0.04, 1.3); A3((t) => { gk.position.y = 1.22 + Math.sin(t * 2.2) * 0.003; }); }
    // thin white plane trail high in the sky (visible through a canopy gap)
    const tail = spr3(0xffffff, 0.55, 26, 0.35, 4, 21, -60, false); tail.material.rotation = 0.12; const tl2 = spr3(0xffffff, 0.35, 12, 0.3, -6, 21.9, -60, false); tl2.material.rotation = 0.12; A3((t) => { tail.position.x = -10 + t * 0.35; tl2.position.x = -22 + t * 0.35; });
    if (!dawn) { const sun = spr3(0xfff0b0, 0.25, 30, 22, 8, 12, -50, true); }
  } else {
    // small camp: lean-to, dead fire ring, tin cup, hanging vines, stack of palm leaves
    w2Hut(-6.0, -4.0, 0.95, 0.4);
    for (let k = 0; k < 8; k++) S3(0.12, 0x6a6a62, 2.6 + Math.cos(k * 0.785) * 0.45, 0.1, -3.0 + Math.sin(k * 0.785) * 0.3, SCN, false).scale.y = 0.7;
    S3(0.18, 0x2a2420, 2.6, 0.06, -3.0, SCN, false).scale.y = 0.4; B3(0.14, 0.12, 0.14, 0x9aa0a6, 3.5, 0.06, -2.4, SCN, false);
    for (let i = 0; i < 4; i++) afBroad(-3 + i * 2.6, -3.8 - (i % 2), 0.9);
    for (let i = 0; i < 3; i++) w2Taro(5 + i * 0.5, -3.6 - i * 0.3, 0.9);
    if (lub) { for (let i = 0; i < 3; i++) { const hl = S3(1, afLeaf('#5a8a3a', '#7aa84a', '#3a6a28'), -30 + i * 34, 0, -60 - i * 6, SCN, false); hl.scale.set(24, 9 + i * 2, 12); } }
    else { for (let i = 0; i < 3; i++) { const v = Y3(0.04, 0.04, 6, 0x3a5a28, -2 + i * 3, 4.6, -4.4, SCN, false, 4); afSway(v, 0.04, 0.6); } }
  }
}
ENVX.jungle_garden = () => w2Jungle('morotai');
ENVX.morotai_garden = () => w2Jungle('morotai');
ENVX.guam_jungle = () => w2Jungle('guam');
ENVX.lubang_jungle = () => w2Jungle('lubang');
// ---------- terrain helper: smooth value noise by sines
const w2H = (x, z, a, b) => Math.sin(x * 0.11 + a) * 1.6 + Math.sin(z * 0.17 + x * 0.05 + b) * 1.2 + Math.sin(x * 0.31 + z * 0.23) * 0.5;
// =========================================================== BURMA JUNGLE
ENVX.burma_jungle = function () {
  SCN.background = egSky('#7a9aa8', '#c4d6cc', '#ecebd0'); SCN.fog = new THREE.Fog(0xcad8cc, 18, 100);
  afLights({ sun: 0xfff0c8, si: 1.7, sx: -10, hi: 1.0, sk: 0xc8dcd0, gd: 0x6a7a50 });
  B3(360, 0.2, 240, tx(w2Grid('#4a6e30', '#2c4c20', '#78a048', 500), 40, 28), 0, -0.1, -80, SCN, false);
  // steep hills behind (heightfield rising away from the action strip)
  const gr = tx(afLeaf('#3f6a34', '#5f8a44', '#2a4a24'), 14, 6); const tm = afTerrain(160, 90, 0, -62, 80, 40, (x, z) => { const u = Math.max(0, (-z - 12) / 40); return u * u * 18 + Math.max(0, w2H(x, z, 1, 2)) * u * 5 + u * 3; }, gr);
  for (let i = 0; i < 46; i++) { const x = -70 + rnd3() * 140, z = -24 - rnd3() * 60, u = Math.max(0, (-z - 12) / 40), y = u * u * 18 + Math.max(0, w2H(x, z, 1, 2)) * u * 5 + u * 3; afTree(x, z, 0.55 + rnd3() * 0.5, { cn: 4 }).position.y = y - 0.1; }
  // layered mist bands on the hills
  w2Mist(14, -40, 40, 3, 12, -16, -46, 0xeaf2ec, 0.38);
  // mud track in front with puddles
  const mud = tx(afEarth('#7a5a38', '#4a3220', '#9a7a52'), 30, 1); B3(360, 0.05, 4.2, mud, 0, 0.012, -2.2, SCN, false);
  for (let i = 0; i < 7; i++) { const p = S3(0.8 + rnd3() * 0.6, 0x8aa0a4, -9 + i * 3 + rnd3(), 0.03, -1.6 - rnd3() * 1.6, SCN, false); p.scale.y = 0.04; }
  for (let i = 0; i < 8; i++) for (const sd of [-1, 1]) B3(0.2, 0.01, 8, 0x4a3420, -12 + i * 3.5, 0.03, -2.2 + sd * 0.6, SCN, false);
  // camp: olive tents, a stack of crates, cookfire smoke (thin)
  const tent = (x, z, s, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); const cl = tx(w2Plaster('#6f7a4a', '#4a5a30'), 2, 1); for (const sd of [-1, 1]) { const r = B3(3.2, 0.06, 2.0, cl, 0, 1.0, sd * 0.72, g); r.rotation.x = -sd * 0.88; } B3(3.2, 0.1, 0.06, 0x3a3f26, 0, 1.78, 0, g, false); SCN.add(g); };
  tent(-9.0, -7.0, 1.2, 0.25); tent(-4.4, -9.0, 1.1, -0.1); tent(9, -7.4, 1.15, -0.3); tent(13.5, -9.5, 1.1, 0.1);
  [[5.2, -6.2], [5.9, -6.0], [5.5, -6.1, 1]].forEach(([x, z, up], i) => B3(0.9, 0.7, 0.7, afCrate(), x, 0.35 + (up ? 0.7 : 0), z, SCN).rotation.y = i * 0.3);
  afColSmoke(1.0, -7.4, 0.5, 6, 1.2, 0xc8c8c0, 8); S3(0.3, 0x2a2420, 1.0, 0.1, -7.4, SCN, false).scale.y = 0.4;
  [-14, -1, 7.5, 16].forEach((x, i) => afTree(x, -5.6 - (i % 2) * 2, 0.9 + (i % 3) * 0.2, { vines: i % 2 === 0, cn: 5 }));
  for (let i = 0; i < 12; i++) afBroad(-20 + i * 3.6 + rnd3() * 2, -4.6 - rnd3() * 2, 0.9 + rnd3() * 0.4);
  // supply parachutes drifting down (looping, deterministic)
  const cols = [0xf4efe0, 0x9ab06a, 0xe0b44a, 0xf4efe0, 0xc8553a];
  for (let i = 0; i < 5; i++) { const g = new THREE.Group(); const cn = mesh(new THREE.SphereGeometry(1.1, 14, 8, 0, 6.2832, 0, 1.45), toon({ color: cols[i], side: THREE.DoubleSide }), [0, 1.4, 0], false); cn.scale.set(1, 0.7, 1); g.add(cn); for (let k = 0; k < 6; k++) { const a = k * 1.047; const ln = Y3(0.008, 0.008, 1.6, 0x3a3a32, Math.cos(a) * 0.5, 0.65, Math.sin(a) * 0.5, g, false, 3); ln.rotation.z = Math.cos(a) * 0.3; ln.rotation.x = -Math.sin(a) * 0.3; } B3(0.4, 0.3, 0.4, afCrate(), 0, -0.1, 0, g, false); SCN.add(g);
    const x0 = -16 + i * 8.5, z0 = -10 - (i % 3) * 5, per = 22 + i * 2, ph = i * 4.3, sc = 0.8 + (i % 3) * 0.25; g.scale.setScalar(sc);
    A3((t) => { const u = afWrap(t + ph, per) / per; g.position.set(x0 + Math.sin(u * 6 + i) * 1.2 + u * 3, 17 - u * 16.5, z0); g.rotation.z = Math.sin(t * 0.7 + i) * 0.1; }); }
  // birds
  afFlock(3, [[0xd62828, 0x2a7ad6], [0x2aa84a, 0xe8a020]], 7, 12, [-8, -20]);
};
// =========================================================== KOHIMA HILL (variant 'after')
ENVX.kohima_hill = function () {
  const after = w2V() === 'after';
  SCN.background = after ? egSky('#5aa3e0', '#cfe6f0', '#f6f0d0') : egSky('#8a9aa2', '#c4cccc', '#e4e0cc'); SCN.fog = new THREE.Fog(after ? 0xdbe8dc : 0xc4ccca, 30, 130);
  afLights(after ? { sun: 0xfff0c8, si: 2.4, sx: -8, hi: 1.1 } : { sun: 0xdde0d8, si: 1.3, sx: -6, hi: 1.05, sk: 0xc8d0d4, gd: 0x8a8a6a });
  const gcol = after ? ['#5f9a3a', '#3f7a2a', '#9ac85a'] : ['#7a7a4a', '#5a5a34', '#9a9a62'];
  B3(360, 0.2, 240, tx(w2Grid(gcol[0], gcol[1], gcol[2], 500), 40, 28), 0, -0.1, -80, SCN, false);
  // distant ridge and the main hill: a ridge whose top is a flat terrace
  afHills(after ? ['#7aa0b0', '#8fb6b8'] : ['#8a98a0', '#9aa8ae'], -125);
  const gr = tx(afLeaf(after ? '#5f9a3a' : '#7a7a4a', after ? '#7ab84a' : '#9a9a62', after ? '#3f7a2a' : '#5a5a34'), 14, 8);
  const KH = (x, z) => { const dx = x / 20, dz = (z + 22) / 11, r = Math.sqrt(dx * dx + dz * dz); return Math.min(4.6, Math.max(0, 1 - r * r) * 7.5) + Math.sin(x * 0.3) * 0.06; };
  const hill = afTerrain(70, 46, 0, -24, 70, 40, KH, gr);
  // the flat terrace on top (tennis-court sized, seen from afar), painted grass floor
  const court = mesh(new THREE.BoxGeometry(11, 0.12, 5.4), toon({ map: tx(w2Grid(after ? '#7ab04a' : '#8a8a5a', after ? '#5f9a3a' : '#6a6a40', after ? '#a8d060' : '#a8a876', 300), 2, 1) }), [0, KH(0, -22) + 0.04, -22], false); court.receiveShadow = true; SCN.add(court);
  // trench lines: dark zig-zag strips cut into the slope (no figures, no bodies), height follows the terrain
  const tr = (pts) => { for (let k = 0; k < pts.length - 1; k++) { const [a, b] = [pts[k], pts[k + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; const m = B3(d, 0.18, 0.55, after ? 0x4a6a2a : 0x3a3222, mx, KH(mx, mz) + 0.1, mz, SCN, false); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); } };
  tr([[-9, -27], [-6, -26], [-4, -27.5], [-1, -26], [2, -27.6], [5, -26], [9, -27]]); tr([[-13, -19], [-9, -19.8], [-5, -18.8], [-1, -19.8], [3, -18.8], [7, -19.8], [12, -19]]); tr([[-6.5, -26.5], [-7, -22.5], [-9, -19.8]]); tr([[6, -26.5], [6.4, -22.5], [3, -18.8]]); tr([[-16, -14.5], [-9, -15.4], [-2, -14.4], [5, -15.4], [14, -14.6]]);
  if (!after) { for (let i = 0; i < 16; i++) { const x = -12 + i * 1.6, sb = B3(0.7, 0.3, 0.35, 0x9a8a62, x, 5.1, -34.3, SCN, false); } for (let i = 0; i < 10; i++) { const x = -9 + i * 1.7, sb = B3(0.6, 0.28, 0.32, 0x8a7c5a, x, 2.3, -23.4, SCN, false); } }
  // trees: bare/broken before, green and flowering after
  const tcol = after ? { c1: '#4f8a3a', c2: '#7ab04a', c3: '#2a6a30' } : { c1: '#5a6a3a', c2: '#7a8a4a', c3: '#3a4a28' };
  [[-20, -18, 0.7], [-16, -14, 0.6], [18, -16, 0.7], [22, -20, 0.8], [-24, -26, 0.8], [26, -28, 0.8], [-30, -34, 0.9]].forEach(([x, z, s]) => { const o = afTree(x, z, s, Object.assign({ cn: after ? 5 : 2 }, tcol)); o.position.y = KH(x, z) - 0.1; });
  // road at the front and a stone wall
  B3(360, 0.05, 4.2, tx(afEarth(after ? '#b09470' : '#8a7a5a', '#6a5a40', '#cdb48a'), 40, 1), 0, 0.012, -1.8, SCN, false);
  for (let i = 0; i < 14; i++) S3(0.5 + rnd3() * 0.4, 0x8a8478, -18 + i * 2.8 + rnd3(), 0.22, -4.4 - rnd3() * 0.4, SCN, false).scale.y = 0.55;
  if (after) { for (let i = 0; i < 90; i++) { const x = -26 + rnd3() * 52, z = -4.8 - rnd3() * 12; const f = S3(0.07, [0xffd23a, 0xffffff, 0xf4a6c0, 0xf0f060][i % 4], x, 0.12, z, SCN, false); } for (let i = 0; i < 24; i++) afTuft(-26 + rnd3() * 52, -4 - rnd3() * 14, 1.3, 0x8ac04a); cloudSprites(false, 6, 18, 34, -60); afFlock(4, [[0xd62828, 0x2a7ad6], [0xffd23a, 0x14101c]], 7, 12, [-10, -24]); }
  else { cloudSprites(true, 6, 16, 30, -55); w2Mist(8, -40, 40, 1, 5, -10, -26, 0xd8dcd6, 0.3); afColSmoke(-10, -36, 5.5, 8, 2.2, 0x8a8a84, 18); }
  for (let i = 0; i < 8; i++) afBroad(-22 + i * 6 + rnd3() * 2, -4.2 - rnd3() * 1.5, 0.7);
};
// =========================================================== TOKYO RADIO ROOM (indoor)
ENVX_IN.push('tokyo_radio_room');
ENVX.tokyo_radio_room = function () {
  SCN.background = new THREE.Color(0x4a4338); SCN.fog = null; envLights(false, true);
  B3(46, 0.2, 22, tx(afPlank('#8a6a42'), 14, 6), 0, -0.1, 4, SCN, false);
  const wall = tx(w2Plaster('#c9bfa0', '#8a7a5a'), 6, 2); const wl = (w, x, y, z, ry) => { const m = mesh(new THREE.BoxGeometry(w, 10, 0.3), toon({ map: wall }), [x, y, z], false); m.rotation.y = ry; SCN.add(m); }; wl(46, 0, 5, -5.4, 0); wl(22, -18, 5, 4, Math.PI / 2); wl(22, 18, 5, 4, Math.PI / 2);
  B3(46, 0.9, 0.2, 0x5a4a30, 0, 0.45, -5.2, SCN, false); B3(46, 0.3, 0.2, 0x4a3a24, 0, 8.2, -5.2, SCN, false); B3(46, 0.3, 22, 0xd8cfb4, 0, 10.2, 4, SCN, false);
  // big window with a blind half up, sunlight shaft and dust
  const wx = -6, wy = 5.2; B3(5.4, 4.2, 0.1, 0x9ad0e8, wx, wy, -5.15, SCN, false); B3(5.8, 0.25, 0.3, 0x4a3a24, wx, wy + 2.2, -5.1, SCN, false); B3(5.8, 0.25, 0.3, 0x4a3a24, wx, wy - 2.2, -5.1, SCN, false); B3(0.2, 4.4, 0.3, 0x4a3a24, wx, wy, -5.1, SCN, false); for (const sd of [-1, 1]) B3(0.25, 4.4, 0.3, 0x4a3a24, wx + sd * 2.8, wy, -5.1, SCN, false); B3(5.2, 0.2, 0.1, 0x4a3a24, wx, wy, -5.05, SCN, false);
  const bl = B3(5.4, 1.4, 0.06, tx(afPlank('#d8c890'), 1, 1), wx, wy + 1.5, -5.0, SCN, false);
  const sunbeam = spr3(0xfff0c0, 0.26, 5.5, 14, wx + 3.5, 3.0, -2.5, true); sunbeam.material.rotation = -0.6; const sb2 = spr3(0xfff0c0, 0.2, 3.5, 10, wx + 1.5, 3.6, -3.5, true); sb2.material.rotation = -0.6;
  const patch = spr3(0xffe8a8, 0.3, 5, 2.4, wx + 7.5, 0.04, -1.5, true);
  w2Motes(55, wx - 1, wx + 8, 0.6, 7, -5, 0, 0xfff6d0);
  // big radio set on a sturdy table (wooden cabinet, round speaker cloth, glowing dial, knobs)
  const tbl = new THREE.Group(); tbl.position.set(3.4, 0, -3.6); SCN.add(tbl); B3(4.2, 0.18, 1.8, tx(afPlank('#6a4a2a'), 2, 1), 0, 1.5, 0, tbl); for (const sx of [-1.9, 1.9]) for (const sz of [-0.75, 0.75]) B3(0.18, 1.5, 0.18, 0x4a3320, sx, 0.75, sz, tbl, false);
  const cab = B3(2.2, 1.6, 0.9, tx(afPlank('#7a5430'), 1, 1), 0, 2.4, 0, tbl); B3(2.3, 0.1, 1.0, 0x4a3320, 0, 3.25, 0, tbl, false);
  const cloth = P3(1.3, 1.1, cv(128, 128, (c) => { c.fillStyle = '#c4a870'; c.fillRect(0, 0, 128, 128); c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 2; for (let i = 0; i < 128; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 128); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(128, i); c.stroke(); } }, false), -0.45, 2.4, 0.46, tbl);
  const dial = P3(0.5, 0.36, cv(128, 96, (c) => { c.fillStyle = '#f2e2a0'; c.fillRect(0, 0, 128, 96); c.strokeStyle = '#3a2a14'; c.lineWidth = 3; c.strokeRect(2, 2, 124, 92); for (let x = 12; x < 120; x += 10) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x, 36); c.stroke(); } c.beginPath(); c.moveTo(60, 10); c.lineTo(60, 76); c.stroke(); }, false), 0.62, 2.8, 0.46, tbl); for (const [kx, ky] of [[0.4, 2.15], [0.85, 2.15]]) { const k = Y3(0.1, 0.1, 0.1, 0x14101c, kx, ky, 0.5, tbl, false, 12); k.rotation.x = Math.PI / 2; }
  const glow = spr3(0xffd070, 0.3, 1.6, 1.3, 0.62, 2.8, 0.7, true, null); A3((t) => { glow.material.opacity = 0.25 + 0.08 * Math.sin(t * 3.1) + 0.05 * Math.sin(t * 7.3); });
  const aer = Y3(0.02, 0.02, 1.7, 0x8a8a92, 0.8, 4.1, -0.2, tbl, false, 4); B3(0.9, 0.02, 0.02, 0x8a8a92, 0.8, 4.9, -0.2, tbl, false);
  // desk with papers and a lamp, chairs, shelves, hanging bulb, wall clock, sofa-less plain office
  const dk = new THREE.Group(); dk.position.set(-3.2, 0, -2.6); SCN.add(dk); B3(3.0, 0.14, 1.4, tx(afPlank('#5a3d22'), 2, 1), 0, 1.3, 0, dk); for (const sx of [-1.35, 1.35]) B3(0.14, 1.3, 1.2, 0x4a3320, sx, 0.65, 0, dk, false); for (let i = 0; i < 4; i++) B3(0.55, 0.02, 0.4, 0xf1ead2, -0.8 + i * 0.45, 1.39 + i * 0.015, 0.1, dk, false).rotation.y = 0.2 * i - 0.2; Y3(0.04, 0.05, 0.5, 0x2a2a30, 1.0, 1.65, -0.3, dk, false, 6); const sh = Y3(0.05, 0.22, 0.2, 0x3a7a5a, 1.0, 2.0, -0.3, dk, false, 10); const lamp = spr3(0xffe0a0, 0.3, 1.5, 1.5, 1.0, 1.9, -0.2, true);
  const chair = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; B3(0.7, 0.1, 0.7, 0x5a3d22, 0, 0.8, 0, g); B3(0.7, 0.8, 0.08, 0x5a3d22, 0, 1.2, -0.34, g, false); for (const sx of [-0.3, 0.3]) for (const sz of [-0.3, 0.3]) B3(0.07, 0.8, 0.07, 0x3a2a18, sx, 0.4, sz, g, false); SCN.add(g); }; chair(-3.3, -1.0, Math.PI); chair(0.2, -2.3, 0.3);
  for (let r = 0; r < 4; r++) B3(3.2, 0.1, 0.7, 0x4a3320, 11.5, 1.3 + r * 1.6, -4.6, SCN, false); B3(0.14, 7.6, 0.7, 0x4a3320, 9.9, 3.8, -4.6, SCN, false); B3(0.14, 7.6, 0.7, 0x4a3320, 13.1, 3.8, -4.6, SCN, false); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) B3(0.3, 0.9, 0.5, [0x7a2a2a, 0x2a4a7a, 0x4a6a3a, 0x8a7a4a][(r + k) % 4], 10.4 + k * 0.46, 1.8 + r * 1.6, -4.6, SCN, false);
  const cord = Y3(0.01, 0.01, 2.2, 0x14101c, 0, 9.1, -1.4, SCN, false, 4); const bulb = S3(0.2, 0xfff0b8, 0, 7.9, -1.4, SCN, false); const bg = spr3(0xffe8a8, 0.35, 3.2, 3.2, 0, 7.9, -1.4, true); A3((t) => { cord.parent && (cord.rotation.z = Math.sin(t * 0.5) * 0.01); bg.material.opacity = 0.3 + 0.04 * Math.sin(t * 6); });
  const clk = Y3(0.6, 0.6, 0.12, 0xf4efe0, 4, 7.2, -5.05, SCN, false, 24); clk.rotation.x = Math.PI / 2; const h1 = B3(0.04, 0.4, 0.04, 0x14101c, 4, 7.3, -4.98, SCN, false); h1.position.y = 7.4; const h2 = B3(0.04, 0.28, 0.04, 0x14101c, 4.14, 7.2, -4.98, SCN, false); h2.rotation.z = -1.4;
  B3(2.2, 3.0, 0.08, 0xd8cfb0, -13, 5.5, -5.1, SCN, false); B3(2.0, 2.8, 0.04, tx(w2Plaster('#8aa090', '#6a8070'), 1, 1), -13, 5.5, -5.03, SCN, false);
};
// =========================================================== TOKYO STREET 1945
ENVX.tokyo_street_1945 = function () {
  SCN.background = egSky('#9ab0bc', '#d8d8cc', '#efe6c8'); SCN.fog = new THREE.Fog(0xdcd8c8, 28, 120);
  afLights({ sun: 0xfff0d0, si: 2.0, sx: -9, hi: 1.05, sk: 0xd4dce4, gd: 0xb8a888 });
  B3(360, 0.2, 240, tx(afEarth('#9a8a6a', '#6a5a40', '#bca888'), 50, 30), 0, -0.1, -80, SCN, false);
  B3(360, 0.06, 7, tx(afEarth('#a89a7a', '#7a6a50', '#c8b898'), 30, 2), 0, 0.01, -2.6, SCN, false);
  // wooden buildings with grey tile roofs, shop with a plain navy curtain and a counter
  const wood = tx(afPlank('#6a5236'), 3, 1), tile = tx(w2Tile('#4a4e56', '#2a2c32'), 3, 2), plas = tx(w2Plaster('#d8ccaa', '#a89870'), 2, 1);
  const house = (x, z, w, h, s, o = {}) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s || 1); B3(w, h, 4.2, o.plas ? plas : wood, 0, h / 2, 0, g); B3(w + 1.0, 0.16, 4.8, tile, 0, h + 0.1, 0, g); for (const sd of [-1, 1]) { const r = B3(w + 1, 0.14, 2.8, tile, 0, h + 0.7, sd * 1.1, g); r.rotation.x = -sd * 0.42; } for (let k = 0; k < Math.floor(w / 2); k++) { B3(1.0, 1.1, 0.08, 0xe8e0c0, -w / 2 + 1.1 + k * 2, h * 0.6, 2.12, g, false); B3(1.0, 0.05, 0.1, 0x4a3a24, -w / 2 + 1.1 + k * 2, h * 0.6, 2.14, g, false); } SCN.add(g); return g; };
  house(-14, -9, 6, 3.4, 1, { plas: 1 }); house(-5, -10, 7, 3.0, 1.0); house(14, -9.6, 7, 3.6, 1.1); house(21, -12, 6, 3.2, 1, { plas: 1 });
  // the shop (centre-left): open front, counter, curtain strips, plain shop board
  const shop = new THREE.Group(); shop.position.set(-3.4, 0, -6.5); SCN.add(shop); B3(7.6, 3.4, 0.4, plas, 0, 1.7, -2, shop); B3(8.6, 0.16, 5, tile, 0, 3.6, 0, shop); for (const sd of [-1, 1]) { const r = B3(8.6, 0.14, 3.2, tile, 0, 4.2, sd * 1.4, shop); r.rotation.x = -sd * 0.4; } B3(7.2, 0.12, 2.4, 0x5a3d22, 0, 0.1, -0.7, shop, false); B3(7.0, 0.95, 0.5, wood, 0, 0.5, 0.4, shop); B3(7.4, 0.08, 0.7, 0x3a2a18, 0, 1.0, 0.4, shop, false); for (let k = 0; k < 7; k++) B3(0.95, 0.9, 0.04, [0x24345a, 0x2c3c66][k % 2], -3.0 + k * 1.0, 2.5, 0.85, shop, false); B3(7.2, 0.1, 0.1, 0x3a2a18, 0, 3.0, 0.88, shop, false); P3(3.6, 0.6, T3('商', 3.6, 0.6, '#e8dcc0', '#2a2a2a'), 0, 3.35, 0.9, shop); for (let k = 0; k < 4; k++) S3(0.22, [0xb0463a, 0xd9b04a, 0x6a8a4a, 0xc07a3a][k], -2.4 + k * 0.7, 1.22, 0.3, shop, false);
  // utility poles and wires, a haze of far low roofs and a chimney
  [-18, -6, 6, 18].forEach((x) => { Y3(0.12, 0.16, 8.5, 0x4a3a28, x, 4.2, -5.0, SCN, true, 7); B3(2.0, 0.12, 0.12, 0x3a2a1c, x, 7.9, -5.0, SCN, false); });
  for (let i = 0; i < 3; i++) for (const dz of [-0.6, 0.6]) { const x0 = -18 + i * 12, x1 = x0 + 12, N = 8; for (let k = 0; k < N; k++) { const f0 = k / N, f1 = (k + 1) / N, sg = (f) => 7.9 - 0.8 * 4 * f * (1 - f); afWire([x0 + 12 * f0, sg(f0), -5 + dz * 0.4], [x0 + 12 * f1, sg(f1), -5 + dz * 0.4], 0x23232b, 0.014); } }
  for (let i = 0; i < 14; i++) { const x = -42 + i * 6.4, b = B3(4 + rnd3() * 2, 1.8 + rnd3() * 1.4, 4, tx(w2Plaster('#9a9a94', '#7a7a76'), 1, 1), x, 1.2, -42 - rnd3() * 12, SCN, false); }
  Y3(0.5, 0.7, 14, 0x8a6a58, 28, 7, -30, SCN, false, 10); afColSmoke(28, -30, 14, 10, 2.4, 0xb8b8b4, 16);
  // radio set on a small table outside the shop and the listeners: hats off, heads bowed
  const rt = new THREE.Group(); rt.position.set(0.6, 0, -2.6); SCN.add(rt); B3(1.5, 0.1, 0.9, 0x5a3d22, 0, 1.1, 0, rt); for (const sx of [-0.65, 0.65]) for (const sz of [-0.35, 0.35]) B3(0.08, 1.1, 0.08, 0x3a2a18, sx, 0.55, sz, rt, false); B3(0.95, 0.65, 0.5, tx(afPlank('#7a5430'), 1, 1), 0, 1.5, 0, rt); P3(0.5, 0.45, cv(64, 64, (c) => { c.fillStyle = '#c4a870'; c.fillRect(0, 0, 64, 64); c.strokeStyle = 'rgba(80,50,20,.6)'; for (let i = 0; i < 64; i += 5) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 64); c.stroke(); } }, false), -0.15, 1.5, 0.26, rt); Y3(0.01, 0.01, 1.2, 0x8a8a92, 0.3, 2.4, -0.1, rt, false, 4);
  const crowd = [[-2.6, -1.3, 0.8, 0], [-1.6, -0.5, 0.5, 1], [-0.5, -0.4, 0.2, 2], [1.7, -0.4, -0.2, 3], [2.8, -1.1, -0.6, 4], [3.8, -2.0, -0.9, 5], [-3.7, -2.2, 1.0, 6], [-4.8, -0.8, 0.9, 7], [4.9, -0.9, -1.0, 8]];
  crowd.forEach(([x, z, ry, i]) => { const wom = i % 3 === 1; const P = w2Man(5200 + i, { top: wom ? [0x3a3a4a, 0x5a4a3a][i % 2] : [0x7a7a5a, 0x5a5a4a, 0x8a7a5a, 0x3a3a3a][i % 4], legsCol: wom ? 0x2a2a34 : [0x6a6a4a, 0x4a4a3a][i % 2], kind: wom ? 'bob' : 'none', sc: wom ? 0.95 : 1.0 }); P.root.position.set(x, 0, z); P.root.rotation.y = ry; SCN.add(P.root); if (!wom) w2HatInHand(P, [0x5a5a4a, 0x2a2a30, 0x6a5a40][i % 3]); const ph = i * 1.3; A3((t) => { w2Still(P, t, ph, { bow: 0.32, sway: 0.02 }); if (!wom) { P.arms[0].sh.rotation.x = -0.45; P.arms[0].el.rotation.x = -1.2; } }); });
  // a child and a bicycle leaning on a pole, stray cat
  const bk = new THREE.Group(); bk.position.set(-9, 0, -4.2); bk.rotation.y = 0.2; for (const sx of [-0.45, 0.45]) { const w = Y3(0.4, 0.4, 0.04, 0x1a1a1e, sx, 0.4, 0, bk, false, 18); w.rotation.x = Math.PI / 2; } B3(1.0, 0.04, 0.04, 0x3a3a42, 0, 0.7, 0, bk, false); B3(0.04, 0.5, 0.04, 0x3a3a42, -0.35, 0.65, 0, bk, false); SCN.add(bk);
  const cat = new THREE.Group(); S3(0.14, 0x3a3a3a, 0, 0.14, 0, cat, false).scale.set(1.5, 0.9, 0.9); S3(0.09, 0x3a3a3a, 0.22, 0.2, 0, cat, false); const ct = B3(0.04, 0.3, 0.04, 0x3a3a3a, -0.25, 0.22, 0, cat, false); cat.position.set(8, 0, -1.4); SCN.add(cat); A3((t) => { ct.rotation.z = 0.5 + Math.sin(t * 1.6) * 0.4; });
  cloudSprites(false, 4, 18, 30, -60);
};
// =========================================================== SHUMSHU SHORE
ENVX.shumshu_shore = function () {
  SCN.background = egSky('#8a98a4', '#c6ced0', '#e6e6dc'); SCN.fog = new THREE.Fog(0xcdd2d2, 14, 90);
  afLights({ sun: 0xe8ecec, si: 1.2, sx: -4, hi: 1.15, sk: 0xcdd8de, gd: 0x7a7870 });
  // sand, wet sand band, sea plane with drifting foam lines
  B3(360, 0.2, 80, tx(afEarth('#8e8a7a', '#6a6a5e', '#aeaa98'), 60, 8), 0, -0.1, 6, SCN, false); B3(360, 0.05, 6, tx(afEarth('#6e6e66', '#4a4a44', '#8a8a82'), 40, 1), 0, 0.01, -11, SCN, false);
  const sea = B3(360, 0.2, 140, 0x6a7e8a, 0, -0.15, -90, SCN, false); const seaTex = cv(256, 64, (c, w, h) => { c.fillStyle = 'rgba(0,0,0,0)'; for (let i = 0; i < 14; i++) { c.strokeStyle = 'rgba(235,240,240,.5)'; c.lineWidth = 2; c.beginPath(); const y = 4 + i * 4; c.moveTo(rnd3() * 40, y); c.bezierCurveTo(60, y - 3, 120, y + 3, 200 + rnd3() * 50, y); c.stroke(); } }, false);
  for (let i = 0; i < 7; i++) { const f = P3(60, 2.2, seaTex, 0, 0.05, -14 - i * 7, SCN, { transparent: true, opacity: 0.35 }); f.rotation.x = -Math.PI / 2; const ph = i * 1.4; A3((t) => { f.position.x = Math.sin(t * 0.2 + ph) * 3; f.material.opacity = 0.2 + 0.15 * Math.sin(t * 0.5 + ph); }); }
  for (let i = 0; i < 6; i++) { const f = P3(18, 1.0, seaTex, 0, 0.04, -9.6 + i * 0.01, SCN, { transparent: true, opacity: 0.5 }); f.rotation.x = -Math.PI / 2; f.position.x = -24 + i * 9; const ph = i * 1.1; A3((t) => { f.position.z = -10.4 + Math.sin(t * 0.5 + ph) * 0.7; f.material.opacity = 0.2 + 0.3 * Math.max(0, Math.sin(t * 0.5 + ph)); }); }
  // low grey-green hills on the left and right, mist banks
  [[-34, -20, 22, 7], [-12, -34, 26, 5], [30, -26, 24, 8], [48, -40, 30, 6]].forEach(([x, z, sx, sy], i) => { const h = S3(1, tx(afLeaf('#6a7a58', '#8a9a72', '#4a5a40'), 3, 2), x, 0, z, SCN, false); h.scale.set(sx, sy, 12); h.rotation.y = i * 0.5; });
  w2Mist(12, -40, 40, 0.8, 4.5, -8, -45, 0xe4e8e8, 0.38);
  // grass tufts and driftwood on the dunes behind the action, plain stakes
  for (let i = 0; i < 24; i++) afTuft(-24 + i * 2.2 + rnd3(), 3 + rnd3() * 2, 0.5, 0x8a9a5a); for (let i = 0; i < 4; i++) { const lg = Y3(0.1, 0.12, 2.6 + rnd3(), 0x7a6a56, -10 + i * 7, 0.12, -3.5 - rnd3() * 2, SCN, false, 6); lg.rotation.z = Math.PI / 2; lg.rotation.y = rnd3() * 2; }
  for (let i = 0; i < 18; i++) S3(0.15 + rnd3() * 0.2, 0x7a786e, -20 + rnd3() * 40, 0.08, -3 - rnd3() * 4, SCN, false).scale.y = 0.6;
  // small landing boats far out (bobbing, no figures), hulls only
  [[-14, -30], [-3, -38], [10, -33], [22, -42]].forEach(([x, z], i) => { const g = new THREE.Group(); B3(3.6, 0.6, 1.3, 0x4a525a, 0, 0.3, 0, g); B3(1.2, 0.5, 1.0, 0x5a626a, -0.9, 0.8, 0, g, false); const bw = B3(0.6, 0.6, 1.2, 0x4a525a, 2.0, 0.3, 0, g, false); bw.rotation.z = 0.5; g.position.set(x, 0.1, z); g.scale.setScalar(1.3); SCN.add(g); const ph = i * 2; A3((t) => { g.position.y = 0.1 + Math.sin(t * 0.7 + ph) * 0.12; g.rotation.z = Math.sin(t * 0.55 + ph) * 0.04; g.position.x = x + Math.sin(t * 0.08 + ph) * 1.2; }); });
  // gulls
  afFlock(5, [[0xf0f0f0, 0xcfd4d8]], 6, 12, [-10, -26]);
  cloudSprites(true, 6, 16, 30, -55);
};
// =========================================================== USS-STYLE BATTLESHIP DECK
ENVX.missouri_deck = function () {
  SCN.background = egSky('#5aa3e0', '#cfe6f0', '#fbf0d0'); SCN.fog = new THREE.Fog(0xe2eef2, 40, 160);
  afLights({ sun: 0xfff4dc, si: 2.7, sx: -6, hi: 1.15 });
  const steel = tx(w2Steel(), 12, 4);
  B3(60, 0.3, 14, tx(w2Deck(), 14, 3), 0, -0.15, -2, SCN, false);
  // sea beyond the deck edge with soft glints
  B3(400, 0.2, 260, tx(cv(64, 64, (c) => { c.fillStyle = '#5a8aa8'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 20; i++) c.fillRect(rnd3() * 60, rnd3() * 60, 8, 1); }), 60, 40), 0, -3.2, -120, SCN, false);
  B3(60, 3.0, 0.3, steel, 0, -1.6, -9.2, SCN, false); B3(60, 3.2, 0.3, steel, 0, -1.7, 5.2, SCN, false);
  // rails, stanchions, a rope
  for (let i = 0; i < 20; i++) { B3(0.07, 1.1, 0.07, 0xdad6c8, -28 + i * 3, 0.55, -9.0, SCN, false); } B3(60, 0.06, 0.06, 0xdad6c8, 0, 1.1, -9.0, SCN, false); B3(60, 0.06, 0.06, 0xdad6c8, 0, 0.6, -9.0, SCN, false);
  // superstructure behind: grey tiers, bridge windows, funnel, mast
  const ss = new THREE.Group(); ss.position.set(14, 0, -14); SCN.add(ss); [[10, 3.2, 7, 1.6], [8, 3.0, 6, 4.8], [6, 2.8, 5, 7.8], [4, 2.6, 4, 10.6]].forEach(([w, h, d, y]) => B3(w, h, d, steel, 0, y, 0, ss)); for (let k = 0; k < 5; k++) for (const y of [4.8, 7.8]) B3(0.9, 0.5, 0.06, 0x9ad0e8, -3 + k * 1.5, y + 0.3, 3.1, ss, false); Y3(1.2, 1.5, 6, 0x6e767d, -8, 6, -1, ss, true, 16); Y3(0.08, 0.14, 11, 0x6e767d, 1, 18, 0, ss, false, 6); B3(3.6, 0.1, 0.1, 0x6e767d, 1, 20.5, 0, ss, false);
  // big gun turret shown covered and pointing away along the ship (not aimed at anyone)
  const gt = new THREE.Group(); gt.position.set(-16, 0, -16); gt.rotation.y = 0; SCN.add(gt); Y3(3.2, 3.6, 2.4, steel, 0, 1.2, 0, gt, true, 18); B3(4.4, 1.4, 4.2, steel, 0, 3.1, 0, gt); for (const sz of [-0.9, 0, 0.9]) { const br = Y3(0.28, 0.32, 6.4, 0x6e767d, 0, 3.0, sz, gt, false, 10); br.rotation.z = Math.PI / 2; br.position.x = -3.7; br.rotation.z = Math.PI / 2 - 0.0; }
  // other grey ships and gentle haze at the horizon
  [[-40, -80], [26, -100], [-8, -120]].forEach(([x, z], i) => { const g = new THREE.Group(); B3(20, 3, 5, 0x8a9298, 0, 1.2, 0, g); B3(6, 3, 4, 0x9aa2a8, 2, 4, 0, g); Y3(0.8, 0.9, 3, 0x6e767d, 1, 7, 0, g, false, 10); B3(7, 1.2, 4.6, 0x6e767d, -6, 2.6, 0, g, false); g.position.set(x, -3, z); g.scale.setScalar(1.4); SCN.add(g); A3((t) => { g.position.y = -3 + Math.sin(t * 0.4 + i) * 0.1; }); });
  w2Mist(5, -50, 50, 0.2, 1.5, -40, -120, 0xf2f6f6, 0.25);
  // the signing table: green cloth, a few documents, inkwell, two pens
  const tb = new THREE.Group(); tb.position.set(0, 0, -3.6); SCN.add(tb); B3(3.4, 0.14, 1.8, 0x3a6a4a, 0, 1.35, 0, tb); for (const sx of [-1.5, 1.5]) for (const sz of [-0.7, 0.7]) B3(0.12, 1.3, 0.12, 0x5a3d22, sx, 0.65, sz, tb, false); for (let i = 0; i < 3; i++) B3(1.0, 0.02, 0.72, 0xf6f0dc, -0.9 + i * 0.9, 1.43 + i * 0.01, 0.1, tb, false).rotation.y = 0.04 * i; Y3(0.08, 0.08, 0.1, 0x14101c, 1.4, 1.46, -0.4, tb, false, 10); B3(0.2, 0.01, 0.02, 0x2a2a30, 0.5, 1.45, 0.5, tb, false);
  // rows of uniformed figures: rear ranks stand at attention, many caps; navy whites and khaki
  const uni = [[0xf1ece0, 0xf1ece0, 0xf1ece0], [0x8a8a62, 0x8a8a62, 0x6a6a46], [0x2a3550, 0x2a3550, 0x20283e], [0xb0a888, 0xb0a888, 0x8a8468]];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const k = (i + r) % 4, u = uni[k]; const P = w2Man(5300 + r * 20 + i, { top: u[0], legsCol: u[2], kind: 'cap', sc: 1.0 }); P.root.position.set(-13.2 + i * 2.4 + (r % 2) * 1.2, 0, -5.4 - r * 1.15); P.root.rotation.y = 0.0; SCN.add(P.root); w2Hat(P, k === 0 ? 0xf6f2e8 : u[0], 'peak'); const ph = i * 0.9 + r; A3((t) => { w2Still(P, t, ph, { sway: 0.015 }); P.arms.forEach((A) => { A.sh.rotation.z = A.s * 0.06; A.el.rotation.x = -0.05; }); P.torso.rotation.z = 0; }); }
  // press photographers seen as simple crouched silhouettes? skipped to stay respectful; seagulls over water
  afFlock(4, [[0xf4f4f4, 0xcfd4d8]], 5, 11, [-14, -30]);
  cloudSprites(false, 5, 20, 32, -60);
};
// =========================================================== SINGAPORE MUNICIPAL BUILDING
ENVX.singapore_municipal = function () {
  SCN.background = egSky('#5aa8e4', '#d2ecf4', '#fbf0cc'); SCN.fog = new THREE.Fog(0xe8f2ec, 45, 160);
  afLights({ sun: 0xfff2d4, si: 2.7, sx: -8, hi: 1.15 });
  B3(360, 0.2, 240, tx(afEarth('#c8b894', '#9a8a68', '#e4d8b8'), 60, 30), 0, -0.1, -80, SCN, false);
  const road = B3(360, 0.05, 6, tx(afEarth('#8a8a8a', '#6a6a6a', '#aaaaaa'), 40, 1), 0, 0.012, 3.0, SCN, false); const wh = tx(w2Plaster('#f6f2ea', '#d0c8b4'), 4, 1);
  // the white colonial building: long block with columns, central portico, dome, wide steps
  const g = new THREE.Group(); g.position.set(0, 0, -13); SCN.add(g); B3(34, 6.6, 8, wh, 0, 3.3 + 1.2, 0, g); B3(34.8, 0.5, 8.8, 0xe4dcc8, 0, 8.3, 0, g, false); B3(34.8, 0.4, 8.8, 0xe4dcc8, 0, 1.2, 0, g, false);
  for (let k = 0; k < 14; k++) { const x = -15 + k * 2.3; B3(1.0, 1.7, 0.1, 0x3a5a4a, x, 5.2, 4.06, g, false); B3(1.0, 1.7, 0.1, 0x3a5a4a, x, 7.3 - 0.0, 4.06, g, false); B3(1.2, 0.12, 0.2, 0xe4dcc8, x, 6.1, 4.1, g, false); }
  for (let k = 0; k < 8; k++) { const x = -5.6 + k * 1.6; Y3(0.34, 0.38, 6.2, 0xf8f4ea, x, 4.3, 6.1, g, true, 14); B3(0.9, 0.2, 0.9, 0xe4dcc8, x, 7.5, 6.1, g, false); }
  B3(12.4, 0.5, 2.8, 0xf2ecdc, 0, 7.8, 6.1, g); const pd = mesh(new THREE.ConeGeometry(6.4, 1.8, 4), toon({ color: 0xf2ecdc }), [0, 9.0, 6.1], false); pd.rotation.y = Math.PI / 4; pd.scale.set(1, 1, 0.34); g.add(pd);
  const dome = mesh(new THREE.SphereGeometry(3.2, 20, 10, 0, 6.2832, 0, 1.6), toon({ color: 0xf2f0e6 }), [0, 9.4, 0], false); g.add(dome); Y3(0.05, 0.08, 2.0, 0xc9a22a, 0, 14.0, 0, g, false, 6); Y3(2.6, 2.8, 1.2, wh, 0, 9.1, 0, g, false, 16);
  for (let i = 0; i < 10; i++) { const st = B3(15 - i * 0.4, 0.2, 1.1, 0xe8e0cc, 0, 0.2 + i * 0.12, 8.0 - i * 0.3 + 0.2, g, false); } B3(15, 1.3, 7.8, 0xe8e0cc, 0, 0.45, 5.0, g, false);
  // plain bunting (no flag shapes) along the portico, palms, frangipani trees
  for (let k = 0; k < 12; k++) { const tr = mesh(new THREE.ConeGeometry(0.22, 0.4, 3), toon({ color: [0xf2c200, 0x2a9d8f, 0xe85d75, 0xf4efe0][k % 4] }), [-6 + k * 1.1, 7.2 - Math.sin(k / 11 * 3.14) * -0.0 - 0.0, 7.56], false); tr.rotation.x = Math.PI; tr.rotation.y = 0.2; g.add(tr); afSway(tr, 0.12, 1.4 + (k % 3) * 0.2); }
  [-22, -16, 16, 22, -28, 28].forEach((x, i) => palm3(x, -9 - (i % 2) * 2, 1.3)); [[-10, -6], [11, -6.4]].forEach(([x, z]) => afTree(x, z, 0.5, { cn: 4, c1: '#3a8a40', c2: '#6ab04a', c3: '#2a6a30' }));
  afHills(['#7ab0a8', '#8fc0b8'], -125); cloudSprites(false, 7, 20, 36, -60); for (let i = 0; i < 18; i++) afTuft(-24 + i * 2.8 + rnd3(), -3 - rnd3() * 4, 1.3, 0x8ab04a);
  // the crowd of ordinary people, mixed clothing, waving and waiting, kept in the back strip so the front stays free for the cast
  for (let i = 0; i < 26; i++) { const row = i % 3, x = -14 + (i * 1.13) % 28 + (row * 0.4), z = -2.4 - row * 0.9 - (i % 2) * 0.3; const wom = i % 3 === 1; const P = folk(5400 + i, { top: [0xf4efe0, 0xd9741c, 0x2a7ad6, 0xe8c24a, 0x2aa84a, 0xc2185b][i % 6], legsCol: [0x3a3a5a, 0xe8e0c0, 0x2a2a34][i % 3], kind: wom ? 'hijab' : (i % 4 === 0 ? 'cap' : 'short'), sc: 0.92 + (i % 4) * 0.03 }); P.root.position.set(x, 0, z); P.root.rotation.y = 0.05 + (i % 5) * 0.02; SCN.add(P.root); const ph = i * 0.77; A3((t) => { afStand(P, t, ph); P.head.rotation.y = Math.sin(t * 0.6 + ph) * 0.2; if (i % 5 === 0) { P.arms[0].sh.rotation.x = -2.6 + Math.sin(t * 3 + ph) * 0.25; P.arms[0].sh.rotation.z = -0.2; P.arms[0].el.rotation.x = -0.6; } }); }
  afFlock(4, [[0xf4f4f4, 0xcfd4d8], [0xd62828, 0x2a7ad6]], 7, 13, [-8, -22]);
};
// =========================================================== INDIAN RECRUIT TOWN
ENVX.indian_recruit_town = function () {
  SCN.background = egSky('#6aa6dc', '#f0dcb4', '#f8dca0'); SCN.fog = new THREE.Fog(0xf0d8a8, 36, 130);
  afLights({ sun: 0xffe2a8, si: 2.6, sx: -8, hi: 1.05, sk: 0xffe6c0, gd: 0xe0b878 });
  B3(360, 0.2, 240, tx(afEarth('#d2ae6c', '#a88246', '#ecd08e'), 60, 36), 0, -0.1, -80, SCN, false); const sq = S3(1, tx(afEarth('#dcb878', '#b08a4a', '#f2d898'), 6, 4), 0, -0.01, -4, SCN, false); sq.scale.set(26, 0.03, 9);
  // low painted town buildings round the square with awnings and shutters
  const bd = (x, z, w, h, col, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; B3(w, h, 4, tx(w2Plaster(col, '#8a6a40'), 2, 1), 0, h / 2, 0, g); B3(w + 0.4, 0.3, 4.4, 0xc8a870, 0, h + 0.1, 0, g, false); for (let k = 0; k < Math.floor(w / 2.2); k++) { B3(0.9, 1.2, 0.1, 0x3a5a4a, -w / 2 + 1.1 + k * 2.2, h * 0.62, 2.05, g, false); B3(1.1, 0.05, 0.4, 0x8a5a3a, -w / 2 + 1.1 + k * 2.2, h * 0.62 - 0.7, 2.2, g, false); } const aw = B3(w * 0.8, 0.08, 1.4, [0xc2410c, 0x2a7ad6, 0xe8b01a][Math.floor(x) % 3 + 0 < 0 ? 0 : Math.abs(Math.floor(x)) % 3], 0, 2.1, 2.5, g, false); aw.rotation.x = 0.28; SCN.add(g); };
  bd(-17, -11, 8, 5.2, '#e8c890', 0.08); bd(-8, -13, 7, 4.4, '#d8a8a0', 0); bd(8.5, -13, 8, 5.0, '#c8d8b0', -0.05); bd(18, -10, 7, 4.2, '#e8d098', -0.1); bd(1, -17, 8, 5.6, '#d8c0e0', 0);
  // the banyan tree with aerial roots, a platform ring around the trunk
  const by = new THREE.Group(); by.position.set(-4.4, 0, -8.2); SCN.add(by); const bark = afBark('#5a4a3a'), lf = afLeaf('#3f7a34', '#5f9a44', '#2a5a2a'); Y3(0.8, 1.2, 4.5, bark, 0, 2.2, 0, by, true, 12); for (let k = 0; k < 8; k++) { const a = k * 0.785; const rt = Y3(0.08, 0.1, 5.2, bark, Math.cos(a) * 2.8, 2.6, Math.sin(a) * 1.8, by, false, 5); } for (const [cx, cy, cz, r] of [[0, 6.4, 0, 3.6], [3, 5.8, 0.4, 2.8], [-3, 5.9, -0.6, 2.9], [1, 7.6, 0.2, 2.4]]) S3(r, lf, cx, cy, cz, by, false).scale.set(1.2, 0.8, 1.1); Y3(2.0, 2.2, 0.45, 0xd8c8a0, 0, 0.22, 0, by, false, 14);
  // recruiting table: cloth, ledger, stamp, inkpad, two chairs, poster boards with plain stripes (no text)
  const rtb = new THREE.Group(); rtb.position.set(6.2, 0, -3.4); rtb.rotation.y = -0.2; SCN.add(rtb); B3(3.0, 0.1, 1.3, 0xc9b78a, 0, 1.1, 0, rtb); B3(3.1, 0.5, 0.06, 0xe8dcc0, 0, 0.85, 0.66, rtb, false); for (const sx of [-1.3, 1.3]) for (const sz of [-0.55, 0.55]) B3(0.08, 1.1, 0.08, 0x5a3d22, sx, 0.55, sz, rtb, false); for (let i = 0; i < 3; i++) B3(0.55, 0.02, 0.4, 0xf1ead2, -0.8 + i * 0.5, 1.17, 0.1, rtb, false).rotation.y = 0.3 * i - 0.3; B3(0.3, 0.2, 0.14, 0x2a2a30, 1.0, 1.25, -0.2, rtb, false); B3(0.3, 0.04, 0.2, 0x7a1f1f, 0.6, 1.17, 0.2, rtb, false); Y3(0.4, 0.4, 1.6, 0xd8c8a0, -1.9, 0.8, 0.0, rtb, false, 6);
  const post = new THREE.Group(); post.position.set(9.4, 0, -4.2); SCN.add(post); B3(0.1, 3.2, 0.1, 0x5a3d22, -0.9, 1.6, 0, post, false); B3(0.1, 3.2, 0.1, 0x5a3d22, 0.9, 1.6, 0, post, false); B3(2.1, 1.7, 0.06, 0xe8dcc0, 0, 2.4, 0, post, false); B3(1.7, 1.3, 0.04, [0x2a5aa8][0], 0, 2.4, 0.05, post, false); B3(0.9, 0.12, 0.04, 0xf4efe0, 0, 2.2, 0.08, post, false);
  // loudspeaker pole: wood pole with two horn speakers and wires
  const lp = new THREE.Group(); lp.position.set(-0.4, 0, -5.2); SCN.add(lp); Y3(0.14, 0.18, 8, 0x5a3d22, 0, 4, 0, lp, true, 8); B3(2.2, 0.12, 0.12, 0x4a3320, 0, 7.6, 0, lp, false); for (const sd of [-1, 1]) { const horn = mesh(new THREE.ConeGeometry(0.5, 0.9, 12, 1, true), toon({ color: 0x8a949c, side: THREE.DoubleSide }), [sd * 0.9, 7.9, 0.25], false); horn.rotation.z = sd * -1.2; horn.rotation.x = 0.0; lp.add(horn); B3(0.3, 0.3, 0.3, 0x5a626a, sd * 0.55, 7.9, 0.0, lp, false); } for (let k = 0; k < 8; k++) { const f0 = k / 8, f1 = (k + 1) / 8, sg = (f) => 7.5 - 0.6 * 4 * f * (1 - f); afWire([-6 * f0, sg(f0), -5.2], [-6 * f1, sg(f1), -5.2], 0x23232b, 0.014); }
  const sw = spr3(0xf4efe0, 0.0, 1.6, 1.6, -0.4, 8.0, -4.8, true); A3((t) => { const pulse = Math.max(0, Math.sin(t * 4.3)); sw.material.opacity = 0.12 * pulse; sw.scale.setScalar(1.4 + 0.5 * pulse); });
  // a queue of men in plain clothes and turbans waiting at the table (afStand people with turbans)
  for (let i = 0; i < 7; i++) { const P = w2Man(5500 + i, { top: [0xf4efe0, 0xe8dcc0, 0x8aa0a8, 0xc9b48a, 0xd8d0c0][i % 5], legsCol: [0xf1ead8, 0x8a7a5a, 0xd8d0c0][i % 3], skin: [0x8a5a3b, 0x6e4529, 0x9a6a46][i % 3], kind: 'none' }); if (i % 3 !== 1) ihhTurban(P, [0xf4efe0, 0xe8a020, 0x4a7ab0, 0xc2410c][i % 4], 0xe8b01a); P.root.position.set(1.5 + i * 0.95, 0, -2.4 + (i % 2) * 0.35); P.root.rotation.y = -1.2; SCN.add(P.root); const ph = i * 1.3; A3((t) => { afStand(P, t, ph); P.head.rotation.y = Math.sin(t * 0.5 + ph) * 0.2; }); }
  // bullock cart (static), stray dog, hens, dust haze and motes
  const cart = new THREE.Group(); cart.position.set(-13, 0, -4.4); cart.rotation.y = 0.3; SCN.add(cart); B3(3.0, 0.2, 1.5, afPlank('#8a6a40'), 0, 1.0, 0, cart); for (const sz of [-0.8, 0.8]) { const w = Y3(0.65, 0.65, 0.1, 0x6a4a2a, -0.4, 0.65, sz, cart, false, 18); w.rotation.x = Math.PI / 2; } Y3(0.06, 0.06, 2.0, 0x6a4a2a, 2.4, 0.9, 0, cart, false, 5).rotation.z = Math.PI / 2 - 0.1; const ox = afOx(0xe8e0d0, 1.0); ox.g.position.set(-11.0, 0, -4.4); ox.g.rotation.y = 0.3 + Math.PI / 2; SCN.add(ox.g);
  const dog = new THREE.Group(); S3(0.2, 0xb08a58, 0, 0.28, 0, dog, false).scale.set(1.7, 0.9, 0.9); S3(0.12, 0xb08a58, 0.34, 0.4, 0, dog, false); const dt = B3(0.05, 0.28, 0.05, 0xb08a58, -0.38, 0.4, 0, dog, false); dog.position.set(-6.6, 0, -1.6); SCN.add(dog); A3((t) => { dt.rotation.z = 0.5 + Math.sin(t * 6) * 0.5; });
  w2Motes(22, -14, 14, 0.8, 5, -6, -1, 0xffe4b0); for (let i = 0; i < 12; i++) afTuft(-20 + i * 3.5, -2 - rnd3() * 3, 1, 0xb09a5a); cloudSprites(false, 4, 20, 34, -60); afFlock(3, [[0xf0f0f0, 0xcfd4d8]], 8, 12, [-10, -20]);
  afShimmer([-4, -9, -16], 0.8, 36);
};
// =========================================================== COLOMBO STREET
ENVX.colombo_street = function () {
  SCN.background = egSky('#6fb0e4', '#fbe6b8', '#ffe2a0'); SCN.fog = new THREE.Fog(0xfbe6bc, 40, 140);
  afLights({ sun: 0xffd698, si: 2.7, sx: -13, hi: 1.0, sk: 0xffe6c0, gd: 0xe8c890 });
  B3(360, 0.2, 240, tx(afEarth('#c6aa74', '#9a7e4a', '#e2c690'), 60, 36), 0, -0.1, -80, SCN, false); B3(360, 0.06, 8, tx(afEarth('#7e7e80', '#5a5a5c', '#a0a0a2'), 40, 1), 0, 0.012, -2.6, SCN, false); for (let i = 0; i < 20; i++) B3(1.4, 0.01, 0.12, 0xe8e0d0, -28 + i * 3, 0.05, -2.6, SCN, false);
  // pavement and low colonial shop-houses with verandas
  B3(360, 0.2, 2.2, 0xcdbfa0, 0, 0.1, -7.6, SCN, false);
  const sh = (x, w, col, h, z) => { const g = new THREE.Group(); g.position.set(x, 0, z ?? -11); B3(w, h, 5, tx(w2Plaster(col, '#8a6a4a'), 2, 1), 0, h / 2, 0, g); B3(w + 0.6, 0.2, 5.6, tx(afCorr('#b4503a'), 3, 1), 0, h + 0.2, 0, g, false); for (let k = 0; k < Math.floor(w / 2.4); k++) Y3(0.18, 0.2, h * 0.7, 0xf2ecdc, -w / 2 + 1.0 + k * 2.4, h * 0.35, 2.7, g, false, 10); B3(w, 0.2, 1.1, 0xf2ecdc, 0, h * 0.72, 2.7, g, false); for (let k = 0; k < Math.floor(w / 2.4); k++) B3(1.0, 1.4, 0.08, 0x3a5a4a, -w / 2 + 1.0 + k * 2.4, h * 0.45, 2.52, g, false); SCN.add(g); };
  sh(-18, 9, '#f0d8a0', 4.6); sh(-8, 8, '#e8c0b0', 5.2); sh(2, 9, '#d8e8c8', 4.4); sh(12, 8, '#f6e4b8', 5.0); sh(22, 9, '#e8d0c0', 4.6);
  // small white church tower in the distance, plain cross on top (Easter-morning feel)
  const ch = new THREE.Group(); ch.position.set(-30, 0, -34); SCN.add(ch); B3(7, 6, 10, 0xf6f0e0, 0, 3, 0, ch); B3(3.0, 11, 3.0, 0xf6f0e0, -3, 5.5, 5, ch); const sp = mesh(new THREE.ConeGeometry(2.1, 3.4, 4), toon({ color: 0xc9b898 }), [-3, 12.7, 5], false); sp.rotation.y = Math.PI / 4; ch.add(sp); B3(0.1, 1.2, 0.1, 0xe0c060, -3, 15, 5, ch, false); B3(0.6, 0.1, 0.1, 0xe0c060, -3, 15.2, 5, ch, false);
  // palm-lined road: palms both sides, trunks leaning slightly
  for (let i = 0; i < 9; i++) { palm3(-28 + i * 7.2, -6.2, 1.2 + (i % 3) * 0.1); palm3(-26 + i * 7.2, 0.9 + 0.0, 1.1 + (i % 2) * 0.1); }
  // low sun and warm haze, dew sparkle, bunting-free; birds (crows) and flowers
  const sun = spr3(0xfff0b0, 0.85, 20, 20, -16, 5.5, -80, true); spr3(0xffb878, 0.45, 80, 36, -16, 5, -82, true); w2Beam(-6, 6, -5, 4, 16, 0xffe8b0, 0.12, -0.5);
  // bicycles with riders cycling along the road, both directions, plus a pedestrian with an umbrella-less parasol? keep simple
  const mkBike = (col) => { const g = new THREE.Group(), wl = []; for (const sx of [-0.55, 0.55]) { const w = new THREE.Group(); w.position.set(sx, 0.4, 0); const rm = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.03, 6, 20), toon({ color: 0x1a1a1e })); w.add(rm); for (let k = 0; k < 4; k++) { const sk = B3(0.8, 0.01, 0.01, 0x8a8a92, 0, 0, 0, w, false); sk.rotation.z = k * 0.785; } g.add(w); wl.push(w); } const fr = B3(1.0, 0.05, 0.05, col, 0, 0.7, 0, g, false); fr.rotation.z = 0.1; B3(0.05, 0.6, 0.05, col, -0.2, 0.7, 0, g, false); B3(0.05, 0.55, 0.05, col, 0.45, 0.72, 0, g, false); B3(0.3, 0.06, 0.1, 0x1a1a1e, -0.25, 1.02, 0, g, false); B3(0.05, 0.05, 0.5, 0x2a2a30, 0.45, 1.0, 0, g, false); SCN.add(g); return { g, wl }; };
  for (let i = 0; i < 5; i++) { const dir = i % 2 ? -1 : 1, bk = mkBike([0x2a5aa8, 0xb0463a, 0x2a7a4a, 0x14101c, 0x8a4a8a][i]), rd = folk(5600 + i, { top: [0xf4efe0, 0xd9741c, 0x2a7ad6, 0xe8c24a, 0xc2185b][i], legsCol: [0xf1ead8, 0x3a3a5a][i % 2], kind: i % 3 === 0 ? 'hijab' : 'short', skin: [0x8a5a3b, 0x6e4529, 0xa06a44][i % 3], sc: 0.95 }); bk.g.add(rd.root); rd.root.position.set(-0.05, 0.62, 0); rd.root.rotation.y = 0; rd.hips.position.y = 0.02;
    const z = dir > 0 ? -1.6 - (i % 3) * 0.3 : -3.8 + (i % 2) * 0.2, v = 1.6 + (i % 3) * 0.3, per = 80; const ph = i * 5;
    A3((t) => { const x = afWrap(-40 + i * 17 + dir * v * t + ph, per) - 40; bk.g.position.set(dir > 0 ? x : -x, 0, z); bk.g.rotation.y = dir > 0 ? 0 : Math.PI; const sp = x / 0.4; bk.wl.forEach((w) => { w.rotation.z = -sp * dir; }); const pd = t * v * 4.5 + i; rd.legs.forEach((L, k) => { L.hp.rotation.x = -0.9 + Math.sin(pd + k * Math.PI) * 0.5; L.kn.rotation.x = 0.9 - Math.sin(pd + k * Math.PI) * 0.5; }); rd.arms.forEach((A) => { A.sh.rotation.x = -1.1; A.el.rotation.x = -0.2; }); rd.torso.rotation.x = 0.18; rd.root.position.y = 0.62 + Math.sin(pd * 2) * 0.01; }); }
  // pedestrians on the pavement
  for (let i = 0; i < 4; i++) { const P = folk(5650 + i, { top: [0xf4efe0, 0x2a7ad6, 0xd9741c, 0xc2185b][i], kind: i % 2 ? 'bob' : 'short', skin: [0x8a5a3b, 0x6e4529][i % 2], sc: 0.97 }); SCN.add(P.root); const v = 0.7, z = -6.6 - (i % 2) * 0.4, dir = i % 2 ? -1 : 1; A3((t) => { const x = afWrap(-30 + i * 14 + dir * v * t, 70) - 35; P.root.position.set(x, 0, z); P.root.rotation.y = dir > 0 ? Math.PI / 2 - 0.1 : -Math.PI / 2 + 0.1; walkPose(P, v * t + i * 2, 0.97, i); }); }
  afFlock(4, [[0x3a3a3a, 0x2a2a2a], [0xf0f0f0, 0xcfd4d8]], 7, 13, [-10, -24]); cloudSprites(false, 5, 20, 34, -60); afShimmer([-4, -12], 0.7, 36);
};
// =========================================================== BOMBAY HARBOUR 1946
ENVX.bombay_harbour_1946 = function () {
  SCN.background = egSky('#7ab0dc', '#e8dcc0', '#f4dca8'); SCN.fog = new THREE.Fog(0xeadcc0, 30, 130);
  afLights({ sun: 0xffe2b0, si: 2.4, sx: -10, hi: 1.05, sk: 0xe6e0d0, gd: 0xb8a888 });
  // harbour water with soft ripples
  const wt = B3(400, 0.2, 200, tx(cv(128, 128, (c, w, h) => { c.fillStyle = '#5a8a98'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(235,245,245,.35)'; c.lineWidth = 2; for (let i = 0; i < 16; i++) { const y = rnd3() * h; c.beginPath(); c.moveTo(rnd3() * 60, y); c.bezierCurveTo(40, y - 4, 80, y + 4, 128, y); c.stroke(); } }), 50, 30), 0, -0.4, -80, SCN, false);
  const rip = []; for (let i = 0; i < 8; i++) { const r = P3(50, 1.4, cv(256, 32, (c) => { c.strokeStyle = 'rgba(240,248,248,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 16); c.bezierCurveTo(70, 6, 160, 26, 256, 16); c.stroke(); }, false), 0, -0.28, -6 - i * 6, SCN, { transparent: true, opacity: 0.4 }); r.rotation.x = -Math.PI / 2; const ph = i * 1.3; A3((t) => { r.position.x = Math.sin(t * 0.25 + ph) * 3; r.material.opacity = 0.2 + 0.2 * Math.sin(t * 0.6 + ph); }); }
  // foreground quay / ship deck: steel deck with rail, the sailors stand on it
  const steel = tx(w2Steel(), 10, 3); B3(44, 0.4, 7, tx(w2Deck(), 12, 2), 0, -0.2, -1.5, SCN, false); B3(44, 2.6, 0.3, steel, 0, -1.5, -5.1, SCN, false); B3(44, 2.8, 0.3, steel, 0, -1.6, 2.1, SCN, false); for (let i = 0; i < 16; i++) B3(0.06, 1.0, 0.06, 0xdad6c8, -21 + i * 2.8, 0.5, -5.0, SCN, false); B3(44, 0.05, 0.05, 0xdad6c8, 0, 1.0, -5.0, SCN, false); B3(44, 0.05, 0.05, 0xdad6c8, 0, 0.55, -5.0, SCN, false);
  // behind the water: a stone arch monument on the quay, old harbour buildings, grey ships at anchor
  const arch = new THREE.Group(); arch.position.set(-14, -0.4, -48); SCN.add(arch); const bas = 0xb09a68; B3(4, 12, 5, bas, -5, 6, 0, arch); B3(4, 12, 5, bas, 5, 6, 0, arch); B3(14, 4, 5, bas, 0, 13, 0, arch); B3(15, 0.8, 6, 0xc4ae7a, 0, 15.4, 0, arch); for (const sx of [-1, 1]) { const d = mesh(new THREE.SphereGeometry(1.6, 12, 8, 0, 6.2832, 0, 1.6), toon({ color: 0x9a8454 }), [sx * 6.0, 15.6, 0], false); arch.add(d); } B3(14, 1.0, 5.4, 0xc4ae7a, 0, 12.4, 0, arch, false); B3(9.4, 8.6, 5.2, 0x7a9ab0, 0, 4.3, 0, arch, false); arch.scale.setScalar(0.9);
  for (let i = 0; i < 10; i++) { const w = 6 + rnd3() * 4, h = 4 + rnd3() * 6; B3(w, h, 5, tx(w2Plaster(['#e8d8b0', '#d8b8a0', '#e0e0c8', '#c8d0c0'][i % 4], '#8a7a5a'), 1, 1), 18 + i * 8 - 40, h / 2 - 0.4, -60 - (i % 3) * 5, SCN, false); }
  const ship = (x, z, s, fl) => { const g = new THREE.Group(); const hull = B3(18, 3.2, 4.6, 0x7e868d, 0, 0.8, 0, g); B3(18, 0.5, 4.8, 0xc8cdd0, 0, 2.6, 0, g, false); B3(6, 3, 3.6, 0x9aa2a8, -1, 4.2, 0, g); B3(3.4, 2.4, 3.0, 0x9aa2a8, -1, 6.8, 0, g); Y3(0.7, 0.8, 3.2, 0x5e6870, -3, 6.4, 0, g, true, 12); Y3(0.06, 0.1, 9, 0x5e6870, 3.6, 7, 0, g, false, 5); const bow = B3(2.4, 3.2, 3.4, 0x7e868d, 9.9, 0.8, 0, g, false); bow.rotation.z = 0; g.position.set(x, -0.2, z); g.scale.setScalar(s); g.rotation.y = fl ? Math.PI : 0; SCN.add(g); A3((t) => { g.position.y = -0.2 + Math.sin(t * 0.5 + x) * 0.06; g.rotation.z = Math.sin(t * 0.4 + x) * 0.012; }); };
  ship(18, -22, 1.4, 0); ship(-30, -30, 1.3, 1); ship(32, -36, 1.2, 1); ship(-4, -44, 1.5, 0);
  // the banner: a plain cream cloth on two poles held by a line of sailors (no text, no flag shapes)
  const banner = new THREE.Group(); banner.position.set(0, 0, -3.2); SCN.add(banner); const cl = mesh(new THREE.PlaneGeometry(9.0, 1.4, 20, 4), toon({ map: cv(256, 64, (c, w, h) => { c.fillStyle = '#f4ecd2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a85a'; c.lineWidth = 5; c.strokeRect(3, 3, w - 6, h - 6); c.fillStyle = '#a82a22'; c.fillRect(8, 28, w - 16, 8); }, false), side: THREE.DoubleSide }), [0, 2.2, 0], false); banner.add(cl); const bp = cl.geometry.attributes.position, bb = Array.from(bp.array); A3((t) => { for (let k = 0; k < bp.count; k++) { const bx = bb[k * 3]; bp.setZ(k, Math.sin(t * 1.6 + bx * 0.8) * 0.1 + Math.sin(t * 0.9 + bx * 0.3) * 0.06); } bp.needsUpdate = true; }); for (const sx of [-4.6, 4.6]) Y3(0.04, 0.04, 2.8, 0x6a4a2a, sx, 1.7, 0, banner, false, 5);
  // sailors: white uniforms, caps, arms raised in a row; others behind
  const white = 0xf1ece0, navy = 0x2a3550;
  for (let i = 0; i < 10; i++) { const P = w2Man(5700 + i, { top: white, legsCol: white, kind: 'cap', skin: [0x8a5a3b, 0x6e4529, 0xa06a44, 0x7a4a30][i % 4], sc: 1 }); w2Hat(P, white, 'sailor'); P.root.position.set(-4.2 + i * 0.94, 0, -2.5); P.root.rotation.y = 0.0; SCN.add(P.root); const ph = i * 0.9, edge = i === 0 || i === 9; A3((t) => { w2Still(P, t, ph, { sway: 0.08 }); P.arms.forEach((A) => { A.sh.rotation.x = -1.3 + Math.sin(t * 1.4 + ph) * 0.1; A.sh.rotation.z = A.s * 0.1; A.el.rotation.x = -1.2 + Math.sin(t * 1.4 + ph) * 0.06; }); P.head.rotation.x = -0.05; }); }
  for (let i = 0; i < 14; i++) { const P = w2Man(5750 + i, { top: i % 3 === 0 ? navy : white, legsCol: i % 3 === 0 ? navy : white, kind: 'cap', skin: [0x8a5a3b, 0x6e4529, 0xa06a44][i % 3], sc: 1 }); w2Hat(P, i % 3 === 0 ? navy : white, 'sailor'); P.root.position.set(-8 + i * 1.2, 0, -4.1 - (i % 2) * 0.5); SCN.add(P.root); const ph = i * 0.8; A3((t) => { w2Still(P, t, ph, { sway: 0.1 }); if (i % 4 === 0) { P.arms[0].sh.rotation.x = -2.7 + Math.sin(t * 3 + ph) * 0.25; P.arms[0].el.rotation.x = -0.5; } }); }
  afFlock(5, [[0xf4f4f4, 0xcfd4d8]], 5, 12, [-10, -26]); cloudSprites(false, 6, 20, 34, -60); w2Mist(4, -50, 50, 0.4, 2.2, -30, -80, 0xf2e8d0, 0.25);
};
