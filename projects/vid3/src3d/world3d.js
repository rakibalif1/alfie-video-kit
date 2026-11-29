// world3d.js: hand-painted Ghibli-style 3D world (three.js: toon shading + painted canvas textures + ink hulls).
// Needs globals THREE, LINES (scene-relative), FLAGS, DUR. init3d(name, spec, extra) builds one scene; window.draw3d(t) renders a time.
const W3 = 1280, H3 = 720;
function R3(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const KEY3 = { K: 'kiran', C: 'chidi', S: 'mrdeal', A: 'slick', L: 'mrrush', P: 'fake' };
// ---- looks of the cast in 3D (same people as the illustrated cast)
const C3 = {
  kiran: { skin: 0xd9a074, hs: 'short', hair: 0x10202a, glasses: 1, top: 0x22223b, lapel: 1, legs: 0x2b2d42, lip: '#b5485a' },
  chidi: { skin: 0x6e4529, hs: 'natural', hair: 0x0d0d12, top: 0xcfe8ff, band: 0xff7b00, legs: 0x3a4a6b, lip: '#7b2d26' },
  mrdeal: { skin: 0xf4d3bc, hs: 'short', hair: 0xc1121f, top: 0xd00000, lapel: 1, legs: 0x4a0e0e, lip: '#a33' },
  slick: { skin: 0xc68e63, hs: 'short', hair: 0x111111, glasses: 1, stub: 1, top: 0x3c096c, lapel: 1, legs: 0x1b1b2b, lip: '#8a3a3a' },
  mrrush: { skin: 0xefc4a4, hs: 'none', glasses: 1, top: 0xe9ecef, band: 0x6c757d, legs: 0x5a5f6a, lip: '#a55' },
  fake: { skin: 0xf4d3bc, hs: 'short', hair: 0x222222, cap: [0x1d3557, 0xf2c200], top: 0x1d3557, lapel: 1, legs: 0x1d2a44, lip: '#a55' },
  amina: { skin: 0xc68e63, hs: 'none', hijab: 0xc2185b, long: [0xe91e63, 0.95], legs: 0x8e24aa, sash: 0xffd166, lip: '#9b3a55' },
  priya: { skin: 0xd9a074, hs: 'plait', hair: 0x1a1210, saree: [0x2a9d8f, 0xf4a261, 0x9b2226], lip: '#b5485a' },
  rahim: { skin: 0xb07a50, hs: 'short', hair: 0x14100e, stub: 1, long: [0xe9f5db, 0.85], vest: 0x283618, legs: 0xbc6c25, lip: '#8a4a3a' },
  kofi: { skin: 0x6e4529, hs: 'none', cap: [0x8b5e34, 0xf2c200], long: [0x1b4332, 1.0], kente: [0xf2c200, 0xd62828], legs: 0x1b4332, lip: '#6a2a22' },
  ada: { skin: 0x8a5a3b, hs: 'none', gele: [0xf72585, 0xffd60a], long: [0x1d3557, 1.0], pattern: 1, legs: 0x1d3557, lip: '#7b2d26' },
  emma: { skin: 0xf4d3bc, hs: 'bob', hair: 0x6b4423, top: 0x1d3557, lapel: 1, legs: 0x4a4e69, lip: '#c4545f' },
};
let rnd3 = R3(7), cvN = 0;
function brush(c, w, h, n, seed, dark) { const r = R3(seed); for (let i = 0; i < n; i++) { c.save(); c.translate(r() * w, r() * h); c.rotate((r() - 0.5) * 1.2); c.globalAlpha = 0.04 + r() * 0.08; c.fillStyle = r() < 0.5 ? (dark || '#2a1f3d') : '#ffffff'; c.fillRect(-r() * 14, -1 - r() * 2, 8 + r() * 26, 1 + r() * 3); c.restore(); } }
function cv(w, h, f, paint = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); if (paint) brush(c.getContext('2d'), w, h, Math.round(w * h / 260), 100 + (cvN++)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
const gradMap = new THREE.DataTexture(new Uint8Array([140, 128, 170, 255, 214, 204, 226, 255, 255, 252, 244, 255]), 3, 1, THREE.RGBAFormat); gradMap.minFilter = gradMap.magFilter = THREE.NearestFilter; gradMap.needsUpdate = true;
const PCOL = {};
const pcol = (hex) => PCOL[hex] || (PCOL[hex] = cv(128, 128, (c) => { c.fillStyle = '#' + new THREE.Color(hex).getHexString(); c.fillRect(0, 0, 128, 128); }));
const toon = (o) => { if (o.color !== undefined && !o.map) o = Object.assign({}, o, { map: pcol(o.color), color: 0xffffff }); return new THREE.MeshToonMaterial(Object.assign({ gradientMap: gradMap }, o)); };
const mesh = (g, m, p = [0, 0, 0], sh = true) => { const x = new THREE.Mesh(g, m); x.position.set(p[0], p[1], p[2]); x.castShadow = sh; x.receiveShadow = true; return x; };
const clamp3 = (x) => Math.max(0, Math.min(1, x)), eo3 = (x) => 1 - Math.pow(1 - clamp3(x), 3);
const eb3 = (x) => { const c1 = 1.7, c3 = c1 + 1, u = clamp3(x) - 1; return 1 + c3 * u * u * u + c1 * u * u; };
const inkMat = new THREE.ShaderMaterial({ vertexShader: 'void main(){ vec3 p = position + normal * 0.02; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: 'void main(){ gl_FragColor = vec4(0.10, 0.07, 0.14, 1.0); }', side: THREE.BackSide });
function inkAll(root) { const L = []; root.traverse((o) => { if (o.isMesh && o.castShadow && o.geometry.attributes.normal && o.geometry.type !== 'PlaneGeometry' && !o.userData.noink) L.push(o); }); for (const o of L) { const k = new THREE.Mesh(o.geometry, inkMat); k.castShadow = false; k.receiveShadow = false; k.userData.noink = 1; o.add(k); } }
function ankara3(c1, c2, c3) { return cv(256, 256, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { c.fillStyle = c2; c.beginPath(); c.arc(x + 32, y + 32, 22, 0, 7); c.fill(); c.fillStyle = c3; c.beginPath(); c.arc(x + 32, y + 32, 9, 0, 7); c.fill(); } }); }

// ---- characters
function makeChar(o) {
  const g = new THREE.Group(), skin = toon({ color: o.skin }), P = { o };
  const faceC = document.createElement('canvas'); faceC.width = faceC.height = 256; const faceT = new THREE.CanvasTexture(faceC); faceT.colorSpace = THREE.SRGBColorSpace;
  P.hips = new THREE.Group(); P.hips.position.y = 0.86; g.add(P.hips);
  const legC = o.legs || 0x4a4e69;
  P.legs = [];
  for (const s of [-1, 1]) { const hp = new THREE.Group(); hp.position.set(s * 0.1, 0, 0); P.hips.add(hp); hp.add(mesh(new THREE.CapsuleGeometry(0.068, 0.3, 4, 8), toon({ color: legC }), [0, -0.21, 0]));
    const kn = new THREE.Group(); kn.position.set(0, -0.42, 0); hp.add(kn); kn.add(mesh(new THREE.SphereGeometry(0.072, 10, 8), toon({ color: legC }), [0, 0, 0.005]));
    kn.add(mesh(new THREE.CapsuleGeometry(0.06, 0.3, 4, 8), toon({ color: legC }), [0, -0.22, 0])); kn.add(mesh(new THREE.BoxGeometry(0.13, 0.07, 0.24), toon({ color: 0x2a1f2d }), [0, -0.41, 0.05])); P.legs.push({ hp, kn, s }); }
  P.torso = new THREE.Group(); P.hips.add(P.torso);
  const topCol = (o.long && o.long[0]) || (o.saree && o.saree[2]) || o.top || 0x888888;
  const torsoM = toon(o.pattern ? { map: ankara3('#1d3557', '#f4a261', '#e63946') } : { color: topCol }); const tb = mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.6, 14), torsoM, [0, 0.3, 0]); tb.scale.set(1.18, 1, 0.82); P.torso.add(tb);
  if (o.long) { const h = o.long[1], sk = mesh(new THREE.CylinderGeometry(0.19, 0.25, h, 18, 1, true), toon({ map: o.pattern ? ankara3('#1d3557', '#f4a261', '#e63946') : pcol(o.long[0]), color: 0xffffff, side: THREE.DoubleSide }), [0, -h / 2 + 0.04, 0]); sk.scale.set(1.1, 1, 0.9); P.hips.add(sk); }
  if (o.saree) { const sk = mesh(new THREE.CylinderGeometry(0.18, 0.37, 0.92, 22, 1, true), toon({ color: o.saree[0], side: THREE.DoubleSide }), [0, -0.42, 0]); P.hips.add(sk); const pa = mesh(new THREE.BoxGeometry(0.1, 0.9, 0.04), toon({ color: o.saree[1] }), [-0.02, 0.2, 0.2]); pa.rotation.z = -0.5; P.torso.add(pa); P.torso.add(mesh(new THREE.BoxGeometry(0.34, 0.12, 0.04), toon({ color: o.saree[1] }), [0, 0.0, 0.18])); }
  if (o.lapel) P.torso.add(mesh(new THREE.BoxGeometry(0.2, 0.42, 0.02), toon({ color: 0xffffff }), [0, 0.38, 0.17], false));
  if (o.band) P.torso.add(mesh(new THREE.CylinderGeometry(0.192, 0.185, 0.1, 14), toon({ color: o.band }), [0, 0.22, 0], false)).scale.set(1.18, 1, 0.82);
  if (o.vest) P.torso.add(mesh(new THREE.BoxGeometry(0.34, 0.5, 0.04), toon({ color: o.vest }), [0, 0.32, 0.17], false));
  if (o.sash) { const sa = mesh(new THREE.BoxGeometry(0.1, 0.8, 0.04), toon({ color: o.sash }), [0.05, 0.25, 0.2]); sa.rotation.z = 0.5; P.torso.add(sa); }
  if (o.kente) { for (const [i, c] of o.kente.entries()) { const st = mesh(new THREE.BoxGeometry(0.07, 0.75, 0.04), toon({ color: c }), [-0.1 + i * 0.1, 0.25, 0.2]); st.rotation.z = -0.3; P.torso.add(st); } }
  P.neck = new THREE.Group(); P.neck.position.set(0, 0.62, 0); P.torso.add(P.neck);
  P.head = new THREE.Group(); P.head.position.y = 0.2; P.neck.add(P.head);
  P.head.add(mesh(new THREE.SphereGeometry(0.17, 24, 18), skin));
  const fc = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), new THREE.MeshBasicMaterial({ map: faceT, transparent: true, depthTest: false })); fc.position.set(0, -0.005, 0.1655); fc.renderOrder = 8; P.head.add(fc);
  const hm = toon({ color: o.hair || 0x222222 });
  if (o.hs === 'short') P.head.add(mesh(new THREE.SphereGeometry(0.182, 20, 14, 0, 6.3, 0, 1.45), hm, [0, 0.02, -0.02]));
  else if (o.hs === 'bob') { P.head.add(mesh(new THREE.SphereGeometry(0.185, 20, 14, 0, 6.3, 0, 1.75), hm, [0, 0.01, -0.015])); P.head.add(mesh(new THREE.SphereGeometry(0.165, 16, 12), hm, [0, -0.04, -0.13])); }
  else if (o.hs === 'plait') { P.head.add(mesh(new THREE.SphereGeometry(0.182, 20, 14, 0, 6.3, 0, 1.7), hm, [0, 0.015, -0.015])); const pl = mesh(new THREE.CapsuleGeometry(0.035, 0.6, 4, 8), hm, [0.14, -0.4, -0.04]); P.head.add(pl); P.plait = pl; }
  else if (o.hs === 'natural') P.head.add(mesh(new THREE.SphereGeometry(0.215, 18, 14), hm, [0, 0.05, -0.04]));
  if (o.hijab) { const hj = mesh(new THREE.SphereGeometry(0.205, 20, 16), toon({ color: o.hijab }), [0, 0.0, -0.02]); hj.scale.set(1.05, 1.12, 1.0); P.head.add(hj); P.torso.add(mesh(new THREE.CylinderGeometry(0.15, 0.27, 0.34, 16), toon({ color: o.hijab }), [0, 0.5, -0.02])); }
  if (o.cap) { const cm = toon({ color: o.cap[0] }); P.head.add(mesh(new THREE.SphereGeometry(0.19, 20, 12, 0, 6.3, 0, 1.2), cm, [0, 0.03, -0.01])); P.head.add(mesh(new THREE.BoxGeometry(0.26, 0.025, 0.14), toon({ color: o.cap[1] }), [0, 0.07, 0.17])); }
  if (o.gele) { const gm = toon({ map: ankara3('#' + new THREE.Color(o.gele[0]).getHexString(), '#' + new THREE.Color(o.gele[1]).getHexString(), '#1d3557') }); for (const [x, y, z, sx] of [[0, 0.17, -0.02, 1.2], [0.1, 0.24, 0, 0.9], [-0.1, 0.22, 0, 0.9]]) { const e = mesh(new THREE.SphereGeometry(0.13, 14, 10), gm, [x, y, z]); e.scale.set(sx, 0.8, 1); P.head.add(e); } }
  P.arms = [];
  for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * 0.25, 0.54, 0); P.torso.add(sh);
    const sleeveM = (o.hijab || o.long || o.saree && false) ? toon({ color: topCol }) : (o.top ? toon({ color: o.top }) : skin);
    sh.add(mesh(new THREE.CapsuleGeometry(0.058, 0.26, 4, 8), sleeveM, [0, -0.17, 0])); const el = new THREE.Group(); el.position.set(0, -0.32, 0); sh.add(el);
    el.add(mesh(new THREE.CapsuleGeometry(0.05, 0.24, 4, 8), (o.top || o.long) && !o.saree ? sleeveM : skin, [0, -0.15, 0])); el.add(mesh(new THREE.SphereGeometry(0.06, 10, 8), skin, [0, -0.31, 0])); el.add(mesh(new THREE.SphereGeometry(0.062, 10, 8), sleeveM, [0, 0, 0])); P.arms.push({ sh, el, s }); }
  P.faceC = faceC; P.faceT = faceT; P.root = g; return P;
}
function drawFace(P, open, round, brow, blink, smile, look) {
  const c = P.faceC.getContext('2d'), o = P.o; c.clearRect(0, 0, 256, 256);
  for (const s of [-1, 1]) { const cx = 128 + s * 46, cy = 108; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(cx, cy, 24, 18 * (1 - blink * 0.92), 0, 0, 7); c.fill(); c.fillStyle = o.eye || '#3a2414'; c.beginPath(); c.arc(cx + look * 7, cy + 1, 11 * (1 - blink * 0.5), 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(cx + look * 7 + 4, cy - 4, 3.5, 0, 7); c.fill();
    c.strokeStyle = o.hair ? '#' + new THREE.Color(o.hair).getHexString() : '#2a1810'; if (o.hs === 'none' && !o.hijab) c.strokeStyle = '#1a1210'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - 24, 70 - brow * 8 + s * brow * 2); c.quadraticCurveTo(cx, 58 - brow * 10, cx + 24, 70 - brow * 8 - s * brow * 2); c.stroke(); }
  if (o.glasses) { c.strokeStyle = '#14101c'; c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(128 + s * 46, 108, 31, 25, 0, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(128 - 15, 106); c.lineTo(128 + 15, 106); c.stroke(); }
  c.strokeStyle = 'rgba(80,40,20,.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(128, 120); c.quadraticCurveTo(116, 152, 130, 156); c.stroke();
  if (o.stub) { c.fillStyle = 'rgba(20,14,12,.35)'; c.beginPath(); c.ellipse(128, 200, 62, 36, 0, 0, 3.15); c.fill(); }
  const ow = round ? 12 + open * 6 : 22 + open * 10, oh = 4 + open * 20;
  if (open < 0.08 && smile > 0.05) { c.strokeStyle = o.lip || '#b5485a'; c.lineWidth = 6; c.beginPath(); c.moveTo(100, 184); c.quadraticCurveTo(128, 184 + 22 * smile, 156, 184); c.stroke(); }
  else { c.fillStyle = '#7b2d26'; c.strokeStyle = o.lip || '#b5485a'; c.lineWidth = 6; c.beginPath(); c.ellipse(128, 188, ow, oh + smile * 3, 0, 0, 7); c.fill(); c.stroke(); }
  P.faceT.needsUpdate = true;
}
const SHAPE = { A: [0, 0], B: [0.3, 0], C: [0.65, 0], D: [1, 0], E: [0.5, 1], F: [0.3, 1], X: [0, 0] };
function lineAt(k, t) { return LINES.find((l) => KEY3[l.who] === k && t >= l.start - 0.04 && t <= l.start + l.dur + 0.1); }
function mouthAt(k, t) { const l = lineAt(k, t); if (!l) return [0, 0, 0]; if (!l.cues || !l.cues.length) { const v = Math.max(0, Math.sin((t - l.start) * 13)); return [v * 0.7, 0, 0]; } const tt = t - l.start; let c = l.cues[0]; for (const q of l.cues) if (q.t <= tt) c = q; else break; const m = SHAPE[c.shape] || [0, 0]; return [m[0], m[1], c.s ? 1 : 0]; }
const EMO3 = { angry: [1, -0.1], sad: [-1, -0.2], surprised: [-1.2, 0.4], sly: [0.6, 0.3], excited: [-0.5, 0.9], cheer: [-0.5, 0.9], panic: [-1.2, 0.2], worried: [-0.8, -0.2], calm: [0, 0.25], hush: [0, 0.1], story: [0, 0.25] };
function gestureAt(k, t, side) { const l = lineAt(k, t); if (!l || t < l.start) return [0, 0, 0]; const dt = t - l.start - 0.3, cyc = 1.5 + (l.text.length % 5) * 0.12; if (dt < 0) return [0, 0, 0]; const n = Math.floor(dt / cyc), u = (dt - n * cyc) / cyc; const amp = 0.55 + ((n * 7 + l.text.length) % 5) * 0.12;
  let a; if (u < 0.14) a = -0.12 * (u / 0.14); else if (u < 0.4) a = -0.12 + 1.12 * eb3((u - 0.14) / 0.26); else if (u < 0.78) a = 1.0 + 0.07 * Math.sin((u - 0.4) * 9); else a = 1.0 * (1 - eo3((u - 0.78) / 0.22));
  const pick = (n % 3 === 2) ? -1 : 1; return side === pick ? [a * amp, a * amp, 1] : [0, 0, 0]; }

// ---- scene state
let SCN, RDR, CAM, CHARS = {}, POSX = {}, ANIM = {}, ENVTYPE = 'street', HIDE = {};
function worldX(px) { return (px - 640) / 118; }
function init3d(name, sp) {
  SCN = new THREE.Scene(); rnd3 = R3(7 + name.length * 13); ENVTYPE = sp.set === 'room' ? 'room' : sp.set === 'dark' ? 'dark' : sp.set === 'plain' ? 'park' : 'street';
  const canvas = document.getElementById('c3d'); RDR = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); RDR.setSize(W3, H3, false); RDR.shadowMap.enabled = true; RDR.shadowMap.type = THREE.PCFSoftShadowMap;
  CAM = new THREE.PerspectiveCamera(38, W3 / H3, 0.1, 220);
  ({ street: envStreet, dark: (o) => envStreet(o, true), room: (o) => envRoom(o, sp.wall), park: envPark })[ENVTYPE]({});
  const cast = sp.cast || [];
  cast.forEach((o, i) => { const def = C3[o.key]; if (!def) return; const P = makeChar(def); P.root.position.set(worldX(Math.min(1120, Math.max(160, o.x))), 0, [0.2, 0.45, 0.0, 0.35][i % 4]); P.root.rotation.y = o.flip ? -0.25 : 0.12; P.base = P.root.position.x; SCN.add(P.root); CHARS[o.key] = P; POSX[o.key] = P.root.position.x; if (o.hide) HIDE[o.key] = [[-1, 0]]; });
  (sp.beats || []).forEach((b) => { if ((b.t === 'show' || b.t === 'hide') && CHARS[b.key]) { const L = LINES; const t = (b.l === undefined ? 0 : (L[b.l] ? L[b.l].start : 0)) + (b.dt || 0); (HIDE[b.key] = HIDE[b.key] || []).push([t, b.t === 'hide' ? 1 : 0]); } });
  inkAll(SCN);
}
function envLights(dark, warm) { const sun = new THREE.DirectionalLight(dark ? 0x9db4ff : (warm ? 0xffe0b0 : 0xfff1d6), dark ? 1.1 : 2.4); sun.position.set(-9, 16, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 14, bottom: -10, near: 1, far: 60 }); SCN.add(sun); SCN.add(new THREE.HemisphereLight(dark ? 0x4a5a9a : 0xcfe6ff, dark ? 0x2a2438 : 0xe8d5b0, dark ? 0.9 : 1.1)); }
function skyTex(dark) { return cv(2, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); if (dark) { g.addColorStop(0, '#10183a'); g.addColorStop(0.7, '#2c3a6e'); g.addColorStop(1, '#6a6f9e'); } else { g.addColorStop(0, '#6aaee6'); g.addColorStop(0.6, '#cfe6f2'); g.addColorStop(1, '#f6e7c8'); } c.fillStyle = g; c.fillRect(0, 0, w, h); }, false); }
ANIM.list = [];
function cloudSprites(dark, n, ymin, ymax, zmin) { const tex = cv(256, 128, (c) => { for (const [x, y, r, a] of [[70, 84, 40, 1], [120, 62, 50, 1], [175, 82, 42, 1], [122, 94, 38, 1], [96, 100, 30, 1], [152, 100, 30, 1]]) { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(150,170,205,.45)'; c.fillRect(0, 96, 256, 40); }, false);
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: dark ? 0.35 : 0.93, fog: false })); s.scale.set(18 + rnd3() * 12, 9 + rnd3() * 6, 1); s.position.set(-60 + rnd3() * 120, ymin + rnd3() * (ymax - ymin), zmin - rnd3() * 20); SCN.add(s); ANIM.list.push((t) => { s.position.x = ((s.position.x + 60 + 0.0006) % 120) - 60; s.userData.x0 = s.userData.x0 ?? s.position.x; }); const x0 = s.position.x, v = 0.25 + rnd3() * 0.4; ANIM.list.push((t) => { s.position.x = (((x0 + v * t + 60) % 120) + 120) % 120 - 60; }); } }
function birds(n, dark) { const bm = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, side: THREE.DoubleSide }); if (dark) return; for (let i = 0; i < n; i++) { const g = new THREE.Group(), body = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), bm); body.scale.set(1.6, 0.8, 0.8); g.add(body); const w1 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.18), bm), w2 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.18), bm); w1.position.x = -0.25; w2.position.x = 0.25; g.add(w1, w2); SCN.add(g); const x0 = -30 + rnd3() * 60, v = 1.2 + rnd3() * 1.6, y = 7 + rnd3() * 8, z = -6 - rnd3() * 12, ph = rnd3() * 6;
    ANIM.list.push((t) => { g.position.set(((x0 + v * t + 40) % 80 + 80) % 80 - 40, y + Math.sin(t * 0.8 + ph) * 0.6, z); const f = Math.sin(t * 13 + ph) * 0.7; w1.rotation.z = f; w2.rotation.z = -f; }); } }
function walkerFig(col, sk, sc, mk) { const g = new THREE.Group(); g.add(mesh(new THREE.CapsuleGeometry(0.17, 0.7, 4, 8), toon({ color: col }), [0, 1.05, 0])); g.add(mesh(new THREE.SphereGeometry(0.15, 12, 10), toon({ color: sk }), [0, 1.62, 0]));
  const l1 = mesh(new THREE.CapsuleGeometry(0.06, 0.6, 4, 6), toon({ color: 0x3a3d5c }), [0.08, 0.35, 0]), l2 = mesh(new THREE.CapsuleGeometry(0.06, 0.6, 4, 6), toon({ color: 0x3a3d5c }), [-0.08, 0.35, 0]); g.add(l1, l2); g.scale.setScalar(sc); return { g, l1, l2 }; }
function walkers(n, z0, z1, xr) { for (let i = 0; i < n; i++) { const col = [0xe63946, 0x2a9d8f, 0xffd166, 0x3a86ff, 0x7b2cbf, 0xf4a261][i % 6], sk = [0xd9a074, 0x8a5a3b, 0xf4d3bc, 0xb07a50][i % 4], f = walkerFig(col, sk, 0.95 + rnd3() * 0.1), z = z0 + rnd3() * (z1 - z0), x0 = rnd3() * xr * 2, v = (rnd3() < 0.5 ? -1 : 1) * (0.7 + rnd3() * 0.6), p = rnd3() * 6; SCN.add(f.g);
    ANIM.list.push((t) => { const x = (((x0 + v * t) % (xr * 2)) + xr * 2) % (xr * 2) - xr; f.g.position.set(x, 0, z); f.g.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2; const s = Math.sin(t * 4 + p) * 0.5; f.l1.rotation.x = s; f.l2.rotation.x = -s; f.g.position.y = Math.abs(Math.sin(t * 4 + p)) * 0.04; }); } }
const SHOPNAMES = ['TESCO', 'BOOTS', 'GREGGS', 'COSTA', 'POUNDLAND', 'KEBAB HOUSE', 'SARI & FABRICS', 'MONEY TRANSFER', 'CHIPPY', 'NEWSAGENT', 'LAUNDERETTE', 'PHARMACY', 'BARBER', 'AFRO-CARIBBEAN FOODS'];
function envStreet(o, dark) {
  SCN.background = skyTex(dark); SCN.fog = new THREE.Fog(dark ? 0x232a52 : 0xe8f0f6, 45, 120); envLights(dark);
  const pave = cv(256, 256, (c) => { c.fillStyle = dark ? '#6a6a7a' : '#c9c2b4'; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 3; for (let i = 0; i <= 256; i += 64) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); } for (let j = 0; j <= 256; j += 64) { c.beginPath(); c.moveTo(0, j); c.lineTo(256, j); c.stroke(); } }); pave.repeat.set(30, 1);
  const road = cv(512, 256, (c) => { c.fillStyle = dark ? '#2c2f3a' : '#555a63'; c.fillRect(0, 0, 512, 256); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(255,255,255,${rnd3() * 0.06})`; c.fillRect(rnd3() * 512, rnd3() * 256, 2, 2); } c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, 124, 512, 6); }); road.repeat.set(10, 1);
  SCN.add(mesh(new THREE.BoxGeometry(80, 0.2, 2.4), toon({ map: pave }), [0, -0.1, 1.1])); SCN.add(mesh(new THREE.BoxGeometry(80, 0.2, 5.4), toon({ map: road }), [0, -0.1, -2.9])); SCN.add(mesh(new THREE.BoxGeometry(80, 0.2, 2.2), toon({ map: pave }), [0, -0.1, -6.7])); SCN.add(mesh(new THREE.BoxGeometry(80, 0.16, 0.25), toon({ color: 0xb8b2a4 }), [0, 0, -0.2]));
  const BR = ['#c4694a', '#e6d5b8', '#8fa9c9', '#d6b3d9', '#9fc4a0', '#d9a85c'], rb = R3(11 + cvN); let bx = -34, bi = 0;
  while (bx < 36) { const w = 5 + rb() * 3.5, col = BR[Math.floor(rb() * BR.length)], nm = SHOPNAMES[bi++ % SHOPNAMES.length];
    const wall = cv(256, 256, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < 256; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(256, y); c.stroke(); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(60,30,20,.10)'; c.fillRect(rb() * 256, rb() * 256, 18, 8); } });
    const g = new THREE.Group(); g.position.set(bx + w / 2, 0, -9.2); g.add(mesh(new THREE.BoxGeometry(w, 6.2, 5), toon({ map: wall }), [0, 3.1, 0]));
    const winT = cv(128, 128, (c) => { c.fillStyle = dark ? '#ffd98a' : '#e9f4ff'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(4, 4, 120, 120); c.beginPath(); c.moveTo(64, 0); c.lineTo(64, 128); c.moveTo(0, 64); c.lineTo(128, 64); c.stroke(); }, false);
    for (let k = 0; k < Math.floor(w / 2.2); k++) g.add(mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshBasicMaterial({ map: winT }), [-w / 2 + 1.4 + k * 2.2, 4.6, 2.51], false));
    const shopT = cv(256, 256, (c) => { c.fillStyle = dark ? '#ffe1a0' : '#bfe3f0'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 6; i++) { c.fillStyle = ['#e63946', '#ffd166', '#2a9d8f', '#3a86ff', '#f4a261', '#7b2cbf'][i]; c.fillRect(20 + i * 36, 170 + (i % 2) * 20, 28, 56); } });
    g.add(mesh(new THREE.PlaneGeometry(w - 1.2, 2.3), new THREE.MeshBasicMaterial({ map: shopT }), [0, 1.35, 2.51], false));
    const sgn = cv(512, 96, (c) => { c.fillStyle = ['#1d3557', '#2a9d8f', '#8b1e3f', '#2d6a4f', '#e07a1f'][bi % 5]; c.fillRect(0, 0, 512, 96); c.fillStyle = '#fff'; c.font = '900 52px Arial Black, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nm, 256, 50, 490); }, false);
    g.add(mesh(new THREE.PlaneGeometry(w - 0.6, 0.85), new THREE.MeshBasicMaterial({ map: sgn }), [0, 3.0, 2.52], false));
    const aw = mesh(new THREE.BoxGeometry(w - 0.8, 0.1, 1.2), toon({ color: bi % 2 ? 0xe63946 : 0x2a9d8f }), [0, 2.7, 3.1]); aw.rotation.x = 0.28; g.add(aw);
    const roof = mesh(new THREE.CylinderGeometry(0.01, 3.2, w, 3, 1), toon({ color: 0x5b5f73 }), [0, 7.2, 0]); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, 0.9); g.add(roof); g.add(mesh(new THREE.BoxGeometry(0.7, 1.4, 0.7), toon({ color: 0xa8553b }), [w * 0.25, 8, -0.5]));
    SCN.add(g); bx += w + 0.15; }
  for (const x of [-31, -20, -9, 9, 20, 31]) { const g = new THREE.Group(); g.position.set(x, 0, -0.5); g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.5, 8), toon({ color: 0x2b2d42 }), [0, 2.25, 0])); g.add(mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: dark ? 0xffe9a8 : 0xfff3c4 }), [0, 4.6, 0], false)); SCN.add(g); if (dark && Math.abs(x) < 12) { const pl = new THREE.PointLight(0xffd58a, 14, 16); pl.position.set(x, 4.4, 0.4); SCN.add(pl); } }
  const bin = (x, z, c) => SCN.add(mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.9, 12), toon({ color: c }), [x, 0.45, z])); bin(-6.5, -0.7, 0x2b2d42); bin(7.5, -0.7, 0x2a9d8f); bin(-14, -0.7, 0xe63946); SCN.add(mesh(new THREE.BoxGeometry(0.5, 1.3, 0.5), toon({ color: 0xd62828 }), [11.5, 0.65, -0.7]));
  const mkV = (kind, z, dir, x0, v, col) => { const g = new THREE.Group(), L = kind === 'bus' ? 9 : kind === 'van' ? 5 : 4.2, Hh = kind === 'bus' ? 4.2 : 1.6; g.add(mesh(new THREE.BoxGeometry(L, Hh, 2.3), toon({ color: col }), [0, Hh / 2 + 0.35, 0]));
    const wt = cv(256, 64, (c) => { c.fillStyle = '#bde0fe'; for (let i = 0; i < 6; i++) c.fillRect(10 + i * 40, 8, 30, 48); }, false); if (kind === 'bus') for (const s of [1, -1]) { const p = mesh(new THREE.PlaneGeometry(L - 1, 1.1), new THREE.MeshBasicMaterial({ map: wt, transparent: true }), [0, 1.5, s * 1.16], false); if (s < 0) p.rotation.y = Math.PI; g.add(p); const q = p.clone(); q.position.y = 3.2; g.add(q); } else g.add(mesh(new THREE.BoxGeometry(L * 0.5, 0.7, 2.31), toon({ color: 0xbde0fe }), [0.2, Hh + 0.2, 0], false));
    for (const wx of [-L * 0.32, L * 0.32]) for (const s of [1, -1]) { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14), toon({ color: 0x14101c }), [wx, 0.45, s * 1.1]); w.rotation.x = Math.PI / 2; g.add(w); }
    g.rotation.y = dir > 0 ? 0 : Math.PI; SCN.add(g); ANIM.list.push((t) => { g.position.set(((x0 + v * dir * t + 45) % 90 + 90) % 90 - 45, 0, z); }); };
  mkV('bus', -3.7, -1, -22, 3.2, 0xd62828); mkV('car', -3.7, -1, -20, 5.5, 0x35508a); mkV('van', -3.7, -1, 30, 4.2, 0xf1f1f1); mkV('car', -5.9, 1, -8, 4.6, 0xffd23f); mkV('bus', -5.9, 1, 22, 3.6, 0xd62828); mkV('car', -5.9, 1, 4, 5.2, 0x2a9d8f);
  walkers(14, -7.2, -6.2, 40); walkers(3, 2.3, 2.6, 40); cloudSprites(dark, 9, 12, 26, -40); birds(dark ? 0 : 18, dark);
  if (!dark) { const plane = new THREE.Group(); plane.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 8, 12), toon({ color: 0xf5f5f5 }), [0, 0, 0], false)).rotation.z = Math.PI / 2; plane.add(mesh(new THREE.BoxGeometry(1.2, 0.1, 9), toon({ color: 0xe6e6e6 }), [-0.3, 0, 0], false)); plane.position.set(-60, 24, -70); SCN.add(plane); const trail = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, fog: false })); trail.position.set(-34, 0, 0); plane.add(trail); ANIM.list.push((t) => { plane.position.x = -60 + t * 3.5; }); }
}
function envRoom(o, wallHex) {
  const wall = wallHex || '#fff3b0'; SCN.background = new THREE.Color(0x2a2438); envLights(false, true); SCN.fog = null;
  const wt = cv(256, 256, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(0,0,0,.05)'; for (let x = 0; x < 256; x += 32) c.fillRect(x, 0, 16, 256); }); wt.repeat.set(4, 1);
  const fl = cv(256, 256, (c) => { c.fillStyle = '#b98b5e'; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(60,30,10,.35)'; c.lineWidth = 3; for (let x = 0; x < 256; x += 42) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 256); c.stroke(); } }); fl.repeat.set(8, 4);
  SCN.add(mesh(new THREE.BoxGeometry(30, 0.2, 18), toon({ map: fl }), [0, -0.1, -2])); SCN.add(mesh(new THREE.BoxGeometry(30, 9, 0.3), toon({ map: wt }), [0, 4.5, -4.6])); SCN.add(mesh(new THREE.BoxGeometry(0.3, 9, 16), toon({ map: wt }), [-9, 4.5, 2])); SCN.add(mesh(new THREE.BoxGeometry(0.3, 9, 16), toon({ map: wt }), [9, 4.5, 2]));
  SCN.add(mesh(new THREE.BoxGeometry(30, 0.4, 0.2), toon({ color: 0xf4efe6 }), [0, 0.2, -4.4]));
  const sk = cv(64, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#78b4ee'); g.addColorStop(1, '#f3e6c4'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(24, 54, 14, 0, 7); c.arc(40, 50, 18, 0, 7); c.fill(); }, false);
  for (const x of [-4.2, 4.6]) { SCN.add(mesh(new THREE.PlaneGeometry(2.4, 3), new THREE.MeshBasicMaterial({ map: sk }), [x, 3.8, -4.42], false)); const fr = mesh(new THREE.BoxGeometry(2.7, 3.3, 0.12), toon({ color: 0xffffff }), [x, 3.8, -4.5]); SCN.add(fr); const bar = mesh(new THREE.BoxGeometry(0.1, 3, 0.16), toon({ color: 0xffffff }), [x, 3.8, -4.4]); SCN.add(bar); }
  const sh = mesh(new THREE.BoxGeometry(2.6, 3.6, 0.7), toon({ color: 0x8a5a3b }), [-7.6, 1.8, -4]); SCN.add(sh); for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) SCN.add(mesh(new THREE.BoxGeometry(0.28, 0.5 + rnd3() * 0.2, 0.4), toon({ color: [0xe63946, 0x2a9d8f, 0xffd166, 0x3a86ff, 0x7b2cbf][(i * 3 + j) % 5] }), [-8.5 + j * 0.28, 0.65 + i * 0.85, -3.6], false));
  const plant = new THREE.Group(); plant.position.set(7.3, 0, -3.2); plant.add(mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.7, 12), toon({ color: 0xb5651d }), [0, 0.35, 0])); for (let i = 0; i < 7; i++) { const l = mesh(new THREE.SphereGeometry(0.4, 10, 8), toon({ color: [0x4c9a2a, 0x6bbf3a, 0x3a7d22][i % 3] }), [Math.sin(i * 1.1) * 0.35, 1.0 + (i % 3) * 0.3, Math.cos(i * 1.1) * 0.35]); l.scale.set(0.7, 1.2, 0.5); plant.add(l); } SCN.add(plant);
  const tb = mesh(new THREE.BoxGeometry(5, 0.14, 1.5), toon({ color: 0x9c6b3f }), [0.4, 1.0, -2.6]); SCN.add(tb); for (const [x, z] of [[-1.9, -3.2], [2.7, -3.2], [-1.9, -2.0], [2.7, -2.0]]) SCN.add(mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), toon({ color: 0x7a4f2b }), [x, 0.5, z]));
  SCN.add(mesh(new THREE.BoxGeometry(0.9, 0.05, 0.6), toon({ color: 0xffffff }), [0.2, 1.1, -2.6], false)); SCN.add(mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.22, 10), toon({ color: 0xe63946 }), [1.4, 1.2, -2.6], false));
  const rug = cv(256, 256, (c) => { c.fillStyle = '#b5485a'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#f4d58d'; c.lineWidth = 10; c.strokeRect(14, 14, 228, 228); c.strokeRect(40, 40, 176, 176); }); SCN.add(mesh(new THREE.BoxGeometry(8, 0.04, 4), toon({ map: rug }), [0, 0.02, 0.6], false));
  const dm = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0.5 })); for (let i = 0; i < 24; i++) { const d = dm.clone(); SCN.add(d); const x0 = -4 + rnd3() * 10, y0 = rnd3() * 4, z0 = -3 + rnd3() * 3, ph = rnd3() * 6; ANIM.list.push((t) => { d.position.set(x0 + Math.sin(t * 0.3 + ph) * 0.5, 1.2 + (y0 + t * 0.12) % 4, z0); }); }
}
function envPark() {
  SCN.background = skyTex(false); SCN.fog = new THREE.Fog(0xdfeef2, 40, 110); envLights(false);
  const gr = cv(256, 256, (c) => { c.fillStyle = '#7fb05a'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { c.fillStyle = ['#6aa04a', '#93c068', '#5f9540'][i % 3]; c.fillRect(rnd3() * 256, rnd3() * 256, 3, 10 + rnd3() * 8); } }); gr.repeat.set(20, 20);
  SCN.add(mesh(new THREE.BoxGeometry(160, 0.2, 90), toon({ map: gr }), [0, -0.1, -20]));
  const path = cv(128, 128, (c) => { c.fillStyle = '#d9c7a1'; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(120,90,60,.2)'; c.fillRect(rnd3() * 128, rnd3() * 128, 5, 4); } }); path.repeat.set(20, 1);
  SCN.add(mesh(new THREE.BoxGeometry(160, 0.04, 3), toon({ map: path }), [0, 0.01, 0.4]));
  for (let i = 0; i < 6; i++) { const h = mesh(new THREE.SphereGeometry(14 + rnd3() * 10, 24, 14), toon({ color: [0x78a85a, 0x6a9a50, 0x8dbb68][i % 3] }), [-60 + i * 24 + rnd3() * 8, -6, -42 - rnd3() * 14], false); h.scale.set(2.2, 0.8, 1); SCN.add(h); }
  const tree = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.add(mesh(new THREE.CylinderGeometry(0.25, 0.4, 3, 8), toon({ color: 0x6b4a2b }), [0, 1.5, 0])); for (let i = 0; i < 5; i++) { const b = mesh(new THREE.SphereGeometry(1.5 + rnd3() * 0.7, 12, 10), toon({ color: [0x4f9a3a, 0x63b04a, 0x3f8a32][i % 3] }), [(rnd3() - 0.5) * 2.4, 3.6 + rnd3() * 1.5, (rnd3() - 0.5) * 1.6]); g.add(b); } SCN.add(g); ANIM.list.push((t) => { g.rotation.z = Math.sin(t * 0.7 + x) * 0.015; }); };
  for (let i = 0; i < 16; i++) tree(-30 + i * 4.4 + rnd3() * 2, -8 - rnd3() * 12, 0.9 + rnd3() * 0.6);
  for (let i = 0; i < 90; i++) { const f = mesh(new THREE.SphereGeometry(0.09, 6, 5), toon({ color: [0xffffff, 0xffd166, 0xf72585, 0xb5179e][i % 4] }), [-20 + rnd3() * 40, 0.12, -6 + rnd3() * 5], false); SCN.add(f); }
  for (let i = 0; i < 14; i++) { const p = mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), toon({ color: 0x8a5a3b }), [-8 + i * 1.3, 0.55, -2.3], false); SCN.add(p); } SCN.add(mesh(new THREE.BoxGeometry(18, 0.1, 0.08), toon({ color: 0x8a5a3b }), [0.2, 0.9, -2.3], false));
  const bench = new THREE.Group(); bench.position.set(7.5, 0, -1.2); bench.add(mesh(new THREE.BoxGeometry(2.2, 0.12, 0.6), toon({ color: 0x9c6b3f }), [0, 0.6, 0])); bench.add(mesh(new THREE.BoxGeometry(2.2, 0.6, 0.1), toon({ color: 0x9c6b3f }), [0, 1.0, -0.28])); SCN.add(bench);
  cloudSprites(false, 10, 10, 24, -30); birds(20, false); walkers(5, -0.2, 0.9, 30);
}

// ---- the per-frame state
function pose(k, t) {
  const P = CHARS[k], ph = k.length * 1.7, sp = LINES.find((l) => KEY3[l.who] && t >= l.start && t <= l.start + l.dur), speaking = sp && KEY3[sp.who] === k;
  const hid = (HIDE[k] || []).reduce((a, h) => (h[0] <= t ? h[1] : a), (HIDE[k] && HIDE[k][0] && HIDE[k][0][0] < 0) ? 1 : 0); P.root.visible = !hid;
  const sway = Math.sin(t * 0.8 + ph) * 0.03, br = Math.sin(t * 1.6 + ph) * 0.006;
  P.hips.rotation.z = sway; P.hips.position.x = Math.sin(t * 0.35 + ph) * 0.03; P.hips.position.y = 0.86 + br; P.torso.rotation.z = -sway * 1.4; P.torso.rotation.y = Math.sin(t * 0.5 + ph) * 0.06;
  P.head.rotation.z = Math.sin(t * 0.9 + ph) * 0.04; let hy = 0; if (sp && !speaking && POSX[KEY3[sp.who]] !== undefined) { const dir = POSX[KEY3[sp.who]] > POSX[k] ? -1 : 1; hy = -dir * 0.35 * eo3((t - sp.start) / 0.5); } P.head.rotation.y = hy; P.head.rotation.x = speaking ? -0.03 + Math.sin(t * 2.2) * 0.02 : 0;
  if (speaking) P.head.position.y = 0.2 - 0.012 * Math.max(0, Math.sin(t * 7)); if (P.plait) P.plait.rotation.z = Math.sin(t * 1.3 + ph) * 0.06;
  P.legs.forEach((L, i) => { L.kn.rotation.x = 0.12 + Math.sin(t * 0.6 + ph + i * 1.5) * 0.04; L.hp.rotation.x = -0.06 + (i ? 0.05 : -0.03) + Math.sin(t * 0.5 + ph) * 0.01; });
  for (const A of P.arms) { const g = gestureAt(k, t, A.s > 0 ? 1 : -1), idle = Math.sin(t * 0.9 + ph + A.s) * 0.03; A.sh.rotation.z = A.s * (0.09 + idle + g[0] * 0.35); A.sh.rotation.x = -g[1] * 1.0; A.el.rotation.x = -0.45 - g[2] * 0.9 + Math.sin(t * 0.7 + ph + A.s) * 0.05; }
  const [open, round, stress] = mouthAt(k, t), cyc = (t * 0.3 + ph) % 3.7, blink = cyc > 3.45 ? Math.sin((cyc - 3.45) / 0.25 * Math.PI) : 0;
  const el = sp && speaking ? sp : LINES.find((l) => KEY3[l.who] === k && t >= l.start - 0.3 && t <= l.start + l.dur + 0.5), em = (el && EMO3[el.emo]) || [0, 0.25];
  drawFace(P, open, round, em[0] * 0.9 + stress * 0.5, Math.max(0, blink), speaking ? Math.max(em[1], 0.1) : 0.2 + em[1] * 0.2, sp && !speaking ? ((POSX[KEY3[sp.who]] > POSX[k]) ? 1 : -1) * 0.6 : 0);
}
function camAt(t) {
  let sp = null; for (const l of LINES) if (t >= l.start - 0.1 && t <= l.start + l.dur + 0.15 && KEY3[l.who] && CHARS[KEY3[l.who]]) sp = l;
  const room = ENVTYPE === 'room', zc = room ? 8.2 : 9.4, yc = room ? 2.2 : 2.1;
  if (!sp) { const d = Math.sin(t * 0.25) * 0.8, k = t * 0.03; CAM.position.set(d, yc, zc - k); CAM.lookAt(d * 0.4, 1.9, 0); }
  else { const x = POSX[KEY3[sp.who]], u = clamp3((t - sp.start) / 3.5), sd = (sp.start * 7 % 2 > 1 ? 1 : -1); const cs = (window.CARDS3 || []).filter((c) => t >= c.t && t <= (c.out === undefined ? c.t + 6 : c.out)), cx = cs.length ? cs.reduce((a, c) => a + c.x, 0) / cs.length : 640, sh = cs.length ? (cx > 640 ? 1.15 : -1.15) : 0; CAM.position.set(x - sh + sd * 0.25 + Math.sin(t * 0.3) * 0.15, 1.55, 3.9 - u * 0.3); CAM.lookAt(x - sh, 1.5, 0); }
}
window.draw3d = (t) => { if (!SCN) return; for (const f of ANIM.list) f(t); for (const k in CHARS) pose(k, t); (window.extra3d || (() => {}))(t); camAt(t); RDR.render(SCN, CAM); };
