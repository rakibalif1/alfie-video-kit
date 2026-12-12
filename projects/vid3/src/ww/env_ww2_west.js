// WW2 task 7: Europe/Africa/other sets. city1930s (SPVAR 'china'), raf_airfield, quiet_memorial (indoor), reims_school (SPVAR 'berlin', indoor),
// channel_island_harbour, alderney_beach, svalbard_arctic, archive_office (indoor), accra_street, kwame_home. Gags at the end.
// Deterministic: rnd3 is seeded, every motion is a function of t. No real flags, no extremist symbols, nothing violent.
(function () {
  const rr = (a, b) => a + rnd3() * (b - a), V = () => window.SPVAR || '';
  const KH = 0x9a9068, KHL = 0x7a7250;
  const grad = (stops) => cv(2, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(0, 0, w, h); }, false);
  const ground = (base, c2, c3, rx, rz, w = 320, d = 90, z = -2, y = -0.1) => { const t = cv(256, 256, (c) => { c.fillStyle = base; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { c.fillStyle = [c2, c3, base][i % 3]; c.globalAlpha = 0.15 + rnd3() * 0.3; c.fillRect(rnd3() * 256, rnd3() * 256, 1 + rnd3() * 3, 1 + rnd3() * 4); } c.globalAlpha = 1; }); t.repeat.set(rx, rz); return B3(w, 0.2, d, t, 0, y, z, SCN, false); };
  const sea = (col, hi, z, op) => { const t = cv(256, 256, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { c.strokeStyle = [hi, 'rgba(30,50,70,.25)'][i % 2]; c.lineWidth = 2; const y = rnd3() * 256, x = rnd3() * 256; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5, x + 30, y); c.stroke(); } }); t.repeat.set(36, 14); const m = B3(320, 0.1, 130, t, 0, -0.06, z, SCN, false); A3((tt) => { t.offset.x = tt * 0.01; t.offset.y = Math.sin(tt * 0.3) * 0.01; }); return m; };
  const mist = (n, y0, y1, z0, z1, op, col, drift) => { for (let i = 0; i < n; i++) { const s = spr3(col || 0xdfe6dc, op, rr(14, 30), rr(2.6, 5), rr(-40, 40), rr(y0, y1), rr(z0, z1), false); const x0 = s.position.x, v = rr(0.15, 0.5) * (drift || 1), ph = rnd3() * 6, yb = s.position.y; A3((t) => { s.position.x = (((x0 + v * t + 50) % 100) + 100) % 100 - 50; s.position.y = yb + Math.sin(t * 0.2 + ph) * 0.25; }); } };
  const person = (seed, o) => { const P = folk(seed, o || {}); SCN.add(P.root); return P; };
  const stand = (P, t, ph, wave) => { P.hips.position.y = 0.835 + Math.sin(t * 1.5 + ph) * 0.006; P.head.rotation.y = Math.sin(t * 0.5 + ph) * 0.3; P.arms.forEach((A, i) => { A.sh.rotation.x = 0; A.sh.rotation.z = A.s * 0.09; A.el.rotation.x = -0.2; if (wave && i === 0) { A.sh.rotation.z = A.s * (2.3 + Math.sin(t * 5 + ph) * 0.25); A.el.rotation.x = -0.5 + Math.sin(t * 5 + ph) * 0.2; } }); P.legs.forEach((L) => { L.hp.rotation.x = 0; L.kn.rotation.x = 0.05; }); };
  const hat = (P, col, flat) => { const h = S3(0.2, col, 0, 0.15, 0, P.head, false); h.scale.set(1, flat ? 0.4 : 0.55, 1.05); return h; };
  function strollers(n, seed0, z0, z1, xr, o, hatCol) { for (let i = 0; i < n; i++) { const P = person(seed0 + i, o), z = rr(z0, z1), x0 = rr(-xr, xr), v = (i % 2 ? -1 : 1) * rr(0.5, 0.95); if (hatCol) hat(P, hatCol); A3((t) => { const x = (((x0 + v * t + xr) % (2 * xr)) + 2 * xr) % (2 * xr) - xr; P.root.position.set(x, 0.02, z); P.root.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2; walkPose(P, Math.abs(v) * t, 1, i); }); } }
  const wire = (a, b, sag, col, n) => { const pts = []; n = n || 12; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(new THREE.Vector3(lerp3(a[0], b[0], u), lerp3(a[1], b[1], u) - Math.sin(u * Math.PI) * sag, lerp3(a[2], b[2], u))); } const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col || 0x2a2a30 })); SCN.add(l); return l; };
  const bunt = (ax, ay, ax2, ay2, z, n, sag, cols) => { wire([ax, ay, z], [ax2, ay2, z], sag, 0x4a3a2a, 14); cols = cols || [0xe63946, 0xf2c14e, 0x2a9d8f, 0xf4a261, 0x3a86ff, 0xf4efe0]; for (let i = 1; i < n; i++) { const u = i / n, x = lerp3(ax, ax2, u), y = lerp3(ay, ay2, u) - Math.sin(u * Math.PI) * sag; const m = mesh(new THREE.ConeGeometry(0.17, 0.4, 3), toon({ color: cols[i % cols.length], side: THREE.DoubleSide }), [x, y - 0.2, z], false); m.rotation.x = Math.PI; SCN.add(m); A3((t) => { m.rotation.z = Math.sin(t * 1.5 + i * 0.7) * 0.12; }); } };
  const chair = (x, z, ry, col) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; B3(0.55, 0.06, 0.55, col || 0x6a4a2a, 0, 0.5, 0, g, true); B3(0.55, 0.6, 0.06, col || 0x6a4a2a, 0, 0.85, -0.25, g, false); for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.05, 0.5, 0.05, 0x4a3420, a * 0.23, 0.25, b * 0.23, g, false); SCN.add(g); return g; };
  const plankFloor = (c1, c2) => (c) => { c.fillStyle = c1; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { c.fillStyle = [c1, c2][i % 2]; c.fillRect(0, i * 32, 256, 31); c.strokeStyle = 'rgba(0,0,0,.25)'; c.strokeRect(0, i * 32, 256, 31); } };
  const flame = (x, y, z, scale) => { const s = spr3(0xffc866, 0.95, 0.3 * scale, 0.5 * scale, x, y, z, true), s2 = spr3(0xff9a30, 0.35, 1.4 * scale, 1.4 * scale, x, y, z, true); A3((t) => { const f = 1 + Math.sin(t * 9) * 0.06 + Math.sin(t * 23) * 0.04; s.scale.set(0.3 * scale * f, 0.5 * scale * (2 - f), 1); s2.material.opacity = 0.3 + Math.sin(t * 7) * 0.05; }); };
  const win = (x, y, z, w, h, sky, g) => { B3(w + 0.3, h + 0.3, 0.12, 0x4a3a2a, x, y, z, g || SCN, false); P3(w, h, sky, x, y, z + 0.08, g || SCN); for (const dx of [-w / 4, w / 4]) B3(0.06, h, 0.05, 0x4a3a2a, x + dx * 0 + dx, y, z + 0.1, g || SCN, false); B3(w, 0.06, 0.05, 0x4a3a2a, x, y, z + 0.1, g || SCN, false); };
  const dustMotes = (x0, x1, y0, y1, z, n) => { for (let i = 0; i < n; i++) { const s = spr3(0xfff4d0, 0.4, 0.05, 0.05, 0, 0, 0, true), xx = rr(x0, x1), yy = rr(y0, y1), ph = rnd3() * 6; A3((t) => { s.position.set(xx + Math.sin(t * 0.3 + ph) * 0.4, yy + Math.sin(t * 0.4 + ph) * 0.3, z + Math.sin(t * 0.2 + ph) * 0.3); s.material.opacity = 0.15 + 0.35 * Math.abs(Math.sin(t * 0.7 + ph)); }); } };
  const tin = (c1, c2) => cv(256, 128, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { c.fillStyle = c2; c.globalAlpha = 0.5; c.fillRect(x, 0, 6, h); c.globalAlpha = 1; } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(90,40,20,.3)'; c.fillRect(rnd3() * w, rnd3() * h, 4 + rnd3() * 14, 2 + rnd3() * 6); } });
  const bird = (body, s) => { const g = new THREE.Group(), b = S3(0.1, body, 0, 0, 0, g, false); b.scale.set(1.5, 0.9, 0.9); S3(0.07, body, 0.12, 0.05, 0, g, false); const bk = Y3(0, 0.02, 0.06, 0xf2a900, 0.2, 0.05, 0, g, false, 5); bk.rotation.z = -Math.PI / 2; const ws = [0, 1].map((i) => { const w = new THREE.Group(); w.position.set(-0.02, 0.04, (i ? 1 : -1) * 0.06); const p = mesh(new THREE.PlaneGeometry(0.2, 0.09), new THREE.MeshBasicMaterial({ color: body, side: THREE.DoubleSide }), [0, 0, (i ? 1 : -1) * 0.1], false); p.rotation.x = Math.PI / 2; w.add(p); g.add(w); return w; }); g.scale.setScalar(s || 1); return { g, w1: ws[0], w2: ws[1] }; };
  const flap = (B, t, f, a) => { const q = Math.sin(t * f) * a; B.w1.rotation.x = q; B.w2.rotation.x = -q; };
  // =============== 1. city1930s  (SPVAR 'china' = Chinese city street with stone bridge)
  const paperTex = (n) => cv(256, 160, (c, w, h) => { c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1e'; c.font = '900 40px Arial'; c.textAlign = 'center'; c.fillText(['EXTRA', 'NEWS', 'LATEST', 'READ ALL'][n % 4], w / 2, 50); c.fillStyle = '#3a3a40'; for (let i = 0; i < 5; i++) c.fillRect(16, 70 + i * 16, 60 + ((i * 53 + n * 31) % 140), 6); c.fillStyle = '#8a8a90'; c.fillRect(170, 70, 70, 70); }, false);
  function paperStand(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); B3(1.3, 0.9, 0.6, 0x5a4026, 0, 0.45, 0, g); const tex = [0, 1, 2, 3].map(paperTex); const m = mesh(new THREE.PlaneGeometry(1.2, 0.75), new THREE.MeshBasicMaterial({ map: tex[0] }), [0, 1.3, 0.34], false); m.rotation.x = -0.15; g.add(m); B3(1.3, 0.05, 0.7, 0x2a2a30, 0, 0.92, 0, g, false); Y3(0.04, 0.04, 1.0, 0x3a3a40, -0.6, 0.5, -0.2, g, false, 6); Y3(0.04, 0.04, 1.0, 0x3a3a40, 0.6, 0.5, -0.2, g, false, 6); SCN.add(g); let k = 0, nxt = 2; A3((t) => { const per = Math.max(0.6, 2.6 - t * 0.12); if (t > nxt) { k++; nxt = t + per; m.material.map = tex[k % 4]; } }); return g; }
  ENVX.city1930s = function () {
    const china = V() === 'china';
    SCN.background = grad(china ? [[0, '#8a98a8'], [0.6, '#c4c4b8'], [1, '#e4dcc4']] : [[0, '#7c8794'], [0.6, '#aab0b4'], [1, '#c8c8c0']]); SCN.fog = new THREE.Fog(china ? 0xcfcbb8 : 0xb4babc, 26, 96); envLights(false, china);
    B3(160, 0.2, 70, tx(cv(256, 256, (c) => { c.fillStyle = china ? '#8a7e68' : '#6e6c68'; c.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) { c.fillStyle = ['#7a746a', '#5e5c58', '#8a867c'][(r * 3 + k) % 3]; c.beginPath(); c.ellipse(k * 32 + (r % 2) * 16 + 14, r * 32 + 14, 13, 12, 0, 0, 7); c.fill(); } }), 50, 22), 0, -0.1, -2, SCN, false);
    B3(160, 0.14, 2.8, tx(cv(256, 64, (c) => { c.fillStyle = '#a09c92'; c.fillRect(0, 0, 256, 64); c.strokeStyle = 'rgba(70,60,50,.5)'; c.lineWidth = 2; for (let x = 0; x < 256; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 64); c.stroke(); } }), 40, 1), 0, 0.07, -6.6, SCN, false); B3(160, 0.17, 0.2, 0xb8b0a0, 0, 0.085, -5.2, SCN, false);
    if (!china) {
      const cols = ['#8a8478', '#7a7a74', '#948c80', '#6e6a64', '#84807a']; for (let i = 0, x = -34; x < 36; i++, x += 9.5) house3(x, -10.5, 8.6 + (i % 2), 7.5 + (i % 3) * 1.4, 4, cols[i % 5], { door: i % 3 !== 1 });
      for (let x = -30; x <= 30; x += 10) { const g = new THREE.Group(); g.position.set(x, 0, -5.45); Y3(0.07, 0.1, 4.6, 0x2a3a30, 0, 2.3, 0, g, false, 6); B3(0.4, 0.5, 0.4, 0xf0e2a8, 0, 4.7, 0, g, false); SCN.add(g); }
      // tram on rails + bell
      for (const z of [-3.3 - 0.7, -3.3 + 0.7]) B3(160, 0.04, 0.07, 0x6a6a74, 0, 0.02, z, SCN, false);
      const tm = new THREE.Group(); B3(5.6, 0.5, 1.3, 0x6a2a24, 0, 0.75, 0, tm); B3(5.6, 1.2, 1.3, 0x7a3228, 0, 1.6, 0, tm, false); for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) B3(0.7, 0.55, 0.05, 0xe4dcb8, k * 1.0, 1.8, s * 0.66, tm, false); B3(5.8, 0.12, 1.5, 0x3a3a40, 0, 2.3, 0, tm, false); Y3(0.03, 0.03, 0.9, 0x2a2a30, 0, 2.8, 0, tm, false, 5); const bell = S3(0.1, 0xd8b030, 2.8, 0.9, 0, tm, false); SCN.add(tm); A3((t) => { const u = cyc3(t, 28, 3); tm.position.set(-60 + u / 28 * 120, 0, -3.3); bell.scale.setScalar(1 + (cyc3(t, 3.4) < 0.15 ? 0.5 : 0)); });
      paperStand(-12.5, -4.6); paperStand(11.5, -4.4);
      // breadline: 9 people in caps, slow shuffle forward
      for (let i = 0; i < 9; i++) { const P = person(930 + i, { top: [0x4a4640, 0x5a5044, 0x3a3e46, 0x6a6458][i % 4], legsCol: [0x2f2f34, 0x3a352e][i % 2], kind: i % 3 ? 'cap' : 'short' }); if (i % 3 === 0) hat(P, 0x3a3a3e, true); const x = 2.2 + i * 0.95; A3((t) => { const sh = Math.floor(t / 4.5 + i * 0.1) % 2 ? 0 : 0; P.root.position.set(x - Math.min(1, cyc3(t, 9) / 8) * 0.0, 0.02, -4.2); P.root.rotation.y = -Math.PI / 2 * 0.5 - 0.9; stand(P, t, i); P.head.rotation.y = 0.3 + Math.sin(t * 0.4 + i) * 0.15; }); }
      // soup kitchen table at the head of the line
      B3(2.2, 0.8, 0.8, 0x7a5a36, 0.4, 0.4, -4.6, SCN, false); Y3(0.35, 0.3, 0.45, 0x6a6a70, 0.1, 1.0, -4.6, SCN, false, 12);
      strollers(5, 940, -3.0, -1.6, 20, { top: 0x55504a, legsCol: 0x2f2f34 }, 0x34343a);
      for (let i = 0; i < 6; i++) { const b = bird(0x8d93a3, 1.6); SCN.add(b.g); const x0 = rr(-20, 20), y = rr(6, 11), v = rr(1.5, 3), ph = rr(0, 6); A3((t) => { b.g.position.set((((x0 + v * t + 30) % 60) + 60) % 60 - 30, y + Math.sin(t * 0.7 + ph) * 0.6, -16); flap(b, t, 7 + i, 0.8); }); }
    } else {
      // water + stone bridge (Marco Polo style: low arches, stone posts) + lantern strings + shops
      B3(160, 0.1, 20, tx(cv(256, 256, (c) => { c.fillStyle = '#6a8a8a'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 50; i++) { c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; const y = rnd3() * 256, x = rnd3() * 256; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 4, x + 30, y); c.stroke(); } }), 20, 3), 0, -0.02, -12, SCN, false);
      const stone = cv(256, 128, (c) => { c.fillStyle = '#a8a496'; c.fillRect(0, 0, 256, 128); c.strokeStyle = 'rgba(60,55,45,.45)'; c.lineWidth = 2; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) c.strokeRect(k * 44 + (r % 2) * 22 - 10, r * 32, 44, 32); });
      B3(34, 0.7, 3.4, tx(stone, 6, 1), 0, 0.9, -11, SCN, true); for (let i = -7; i <= 7; i++) { B3(0.45, 0.8, 0.45, tx(stone, 1, 1), i * 2.3, 1.6, -9.5, SCN, false); B3(0.45, 0.8, 0.45, tx(stone, 1, 1), i * 2.3, 1.6, -12.5, SCN, false); S3(0.22, 0xb4b0a0, i * 2.3, 2.15, -9.5, SCN, false); S3(0.22, 0xb4b0a0, i * 2.3, 2.15, -12.5, SCN, false); }
      for (const x of [-10, 0, 10]) { const a = mesh(new THREE.TorusGeometry(2.6, 0.35, 8, 16, Math.PI), toon({ map: tx(stone, 2, 1) }), [x, 0.2, -11], true); SCN.add(a); } B3(2.2, 2.2, 3.2, tx(stone, 1, 1), -17, 0.9, -11, SCN, false); B3(2.2, 2.2, 3.2, tx(stone, 1, 1), 17, 0.9, -11, SCN, false);
      // shops: wooden fronts with curved roofs and plain painted sign boards (shapes only)
      const shop = (x, w, col, roof, sg) => { const g = new THREE.Group(); g.position.set(x, 0, -7.6); B3(w, 3.4, 3, col, 0, 1.7, 0, g, false); const r = B3(w + 0.8, 0.25, 3.8, roof, 0, 3.6, 0, g, false); const r2 = B3(w + 1.4, 0.18, 4.4, roof, 0, 3.95, 0, g, false); r2.rotation.z = 0.04; B3(w * 0.5, 2.0, 0.1, 0x2a1a10, 0, 1.0, 1.52, g, false); const sign = cv(128, 256, (c, ww, hh) => { c.fillStyle = sg; c.fillRect(0, 0, ww, hh); c.fillStyle = '#f2d060'; c.fillRect(14, 0, 6, hh); c.fillRect(ww - 20, 0, 6, hh); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(64, 20 + i * 58); c.lineTo(94, 48 + i * 58); c.lineTo(64, 76 + i * 58); c.lineTo(34, 48 + i * 58); c.closePath(); c.fill(); } }, false); P3(0.7, 1.9, sign, w / 2 - 0.5, 2.4, 1.56, g); SCN.add(g); };
      [[-26, 5, 0x8a5a3a, 0x3a3a3e, '#a02828'], [-19, 6, 0x7a6a4a, 0x4a3a30, '#2a5a8a'], [-7, 5.4, 0x8a6a3a, 0x3a3a3e, '#a02828'], [7, 6, 0x7a5a3a, 0x4a3a30, '#2a6a4a'], [19, 5.6, 0x8a5a3a, 0x3a3a3e, '#a02828'], [27, 5, 0x7a6a4a, 0x4a3a30, '#2a5a8a']].forEach((a) => shop(...a));
      // lanterns on strings
      for (let x = -28; x < 28; x += 7) { wire([x, 4.4, -5.6], [x + 7, 4.4, -5.6], 0.5, 0x3a2a1a, 10); for (let k = 1; k < 4; k++) { const lx = x + k * 1.75, l = S3(0.26, k % 2 ? 0xd8352a : 0xe85a2a, lx, 4.05 - Math.sin(k / 4 * Math.PI) * 0.5, -5.6, SCN, false); l.scale.y = 1.25; A3((t) => { l.rotation.z = Math.sin(t * 1.2 + k + x) * 0.1; }); } }
      // child on the bridge feeding a pigeon (pigeon takes off as the scene goes on)
      const kid = person(960, { top: 0xd8452a, legsCol: 0x2f3f52, sc: 0.62, kind: 'plait' }); kid.root.position.set(4.2, 1.27, -10.6); kid.root.rotation.y = Math.PI * 0.45; A3((t) => { stand(kid, t, 1); kid.hips.position.y = 0.835 + Math.sin(t * 1.5) * 0.006; kid.arms[0].sh.rotation.x = -1.0 + Math.sin(t * 2) * 0.1; });
      const pg = bird(0x8d93a3, 1.5); SCN.add(pg.g); A3((t) => { const u = clamp3((t - 7) / 3); pg.g.position.set(4.6 + u * u * 12, 1.4 + u * 4 + (1 - Math.min(1, u * 40)) * 0, -10.2); pg.g.rotation.y = 0; flap(pg, t, u > 0 ? 18 : 0, 0.8); });
      strollers(7, 970, -3.2, -1.6, 20, {}, 0x3a3a40); for (let i = 0; i < 3; i++) { const P = person(990 + i, { top: [0x3a5a8a, 0x8a5a3a, 0x6a6a5a][i], legsCol: 0x2a2a30 }); const x = -9 + i * 1.3, z = -5.4; A3((t) => { P.root.position.set(x, 0.02, z); P.root.rotation.y = 0.4; stand(P, t, i); }); }
    }
    mist(5, 0.6, 3, -8, -30, 0.18, china ? 0xd8d4c0 : 0xc4c8cc, 0.5);
  };
  // =============== 2. raf_airfield
  function bomber(sc) { const g = new THREE.Group(), al = 0x6a7468; const fus = Y3(0.9, 0.7, 12, al, 0, 2.0, 0, g, true, 12); fus.rotation.z = Math.PI / 2; const nose = S3(0.9, 0x7a8478, 6.2, 2.0, 0, g, false); nose.scale.set(1.3, 1, 1); const tl = Y3(0.7, 0.2, 5, al, -8.4, 2.4, 0, g, false, 10); tl.rotation.z = Math.PI / 2; B3(1.8, 0.1, 6.6, al, -9.6, 2.6, 0, g, false); B3(1.6, 2.6, 0.1, al, -9.6, 3.3, 0, g, false); B3(3.2, 0.2, 20, 0x727c70, 0.4, 2.0, 0, g, false); const props = []; for (const z of [-7.2, -3.2, 3.2, 7.2]) { const e = Y3(0.55, 0.5, 2.2, 0x3a3a40, 1.4, 1.9, z, g, false, 10); e.rotation.z = Math.PI / 2; const p = B3(0.05, 0.12, 2.8, 0x2a2a2e, 2.6, 1.9, z, g, false); props.push(p); } for (const z of [-2.5, 2.5]) { Y3(0.25, 0.25, 0.9, 0x2a2a2e, 0.4, 0.6, z, g, false, 8); } g.scale.setScalar(sc); A3((t) => props.forEach((p, i) => { p.rotation.x = t * (i % 2 ? 11 : 13); })); return g; }
  ENVX.raf_airfield = function () {
    SCN.background = grad([[0, '#8a96a8'], [0.55, '#b8bec2'], [1, '#d8d4c4']]); SCN.fog = new THREE.Fog(0xc8ccc8, 20, 88); envLights(false, false);
    ground('#6e7e56', '#566a42', '#869468', 30, 12, 320, 120, -10);
    B3(320, 0.05, 9, tx(cv(256, 64, (c) => { c.fillStyle = '#5a5a5e'; c.fillRect(0, 0, 256, 64); for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(rnd3() * 256, rnd3() * 64, 6, 2); } c.fillStyle = '#d8d4c4'; for (let x = 0; x < 256; x += 64) c.fillRect(x, 30, 32, 4); }), 14, 1), 0, 0.02, -15, SCN, false);
    const b1 = bomber(0.9); b1.position.set(-8, 0, -25); b1.rotation.y = 0.35; SCN.add(b1); const b2 = bomber(0.8); b2.position.set(20, 0, -34); b2.rotation.y = -0.2; SCN.add(b2);
    const hangar = (x, z, w) => { const m = mesh(new THREE.CylinderGeometry(7, 7, w, 16, 1, false, 0, Math.PI), toon({ color: 0x70785e }), [x, 0, z]); m.rotation.z = Math.PI / 2; m.rotation.y = 0; SCN.add(m); const mm = m; mm.rotation.set(0, 0, Math.PI / 2); mm.rotation.order = 'XYZ'; B3(w, 0.2, 14, 0x585e4a, x, 0.05, z, SCN, false); }; hangar(36, -36, 18); hangar(-40, -40, 16);
    B3(3, 6, 3, 0xcfc8b0, 14, 3, -22, SCN); B3(4, 1.2, 4, 0x4a5a6a, 14, 6.5, -22, SCN); B3(4.4, 0.2, 4.4, 0x3a3a40, 14, 7.2, -22, SCN, false);
    const sock = mesh(new THREE.ConeGeometry(0.3, 2, 8, 1, true), toon({ color: 0xe8e0d0, side: THREE.DoubleSide }), [-20, 3.6, -18], false); sock.rotation.z = -Math.PI / 2; SCN.add(sock); Y3(0.05, 0.05, 3.6, 0x5a4a3a, -20, 1.8, -18, SCN, false, 6); A3((t) => { sock.rotation.y = Math.sin(t * 0.8) * 0.15; sock.rotation.x = Math.sin(t * 1.4) * 0.06; });
    // ground crew in overalls
    const crew = [[-6.2, -3.6, 0.5], [4.0, -3.4, -0.8], [7.2, -4.2, 1.6], [-2.0, -4.4, 0.2], [11, -3.8, -1.0]]; crew.forEach(([x, z, ry], i) => { const P = person(1100 + i, { top: [0x6a7a8a, 0x5a6a7a, 0x7a8a8a][i % 3], legsCol: 0x3a4650 }); if (i % 2) hat(P, 0x2f3f52, true); A3((t) => { P.root.position.set(x, 0.02, z); P.root.rotation.y = ry; stand(P, t, i); }); });
    // propeller polish, tea kettle, napping dog (details from the script)
    const prop = new THREE.Group(); prop.position.set(-8.4, 0, -3.0); Y3(0.35, 0.4, 1.4, 0x3a3a40, 0, 0.7, 0, prop, true, 10); B3(0.08, 2.0, 0.22, 0x8a8a90, 0, 1.6, 0.06, prop, false); SCN.add(prop); A3((t) => { prop.rotation.y = Math.sin(t * 0.3) * 0.0; });
    const kt = new THREE.Group(); kt.position.set(9.2, 0, -2.4); B3(0.7, 0.5, 0.7, 0x5a4026, 0, 0.25, 0, kt); Y3(0.14, 0.18, 0.28, 0x8a8a90, 0, 0.64, 0, kt, false, 10); Y3(0.05, 0.05, 0.2, 0x8a8a90, 0.18, 0.7, 0, kt, false, 6).rotation.z = 0.9; SCN.add(kt); const st = []; for (let k = 0; k < 4; k++) { const s = spr3(0xf4f4f4, 0.5, 0.3, 0.3, 9.4, 0.9, -2.4, false); st.push(s); } A3((t) => st.forEach((s, k) => { const u = cyc3(t * 0.7, 1, k * 0.25); s.position.set(9.4 + u * 0.4, 0.9 + u * 1.4, -2.4); s.scale.set(0.25 + u * 0.7, 0.25 + u * 0.7, 1); s.material.opacity = 0.5 * (1 - u); }));
    const dog = new THREE.Group(); dog.position.set(-3.2, 0, -5.0); B3(0.8, 0.28, 0.32, 0xf4f0e6, 0, 0.18, 0, dog); S3(0.17, 0xf4f0e6, 0.5, 0.2, 0, dog, false); B3(0.14, 0.1, 0.1, 0xe0d8c8, 0.58, 0.14, 0, dog, false); B3(0.3, 0.06, 0.12, 0xf4f0e6, -0.5, 0.2, 0.1, dog, false).rotation.z = 0.3; SCN.add(dog); A3((t) => { dog.scale.y = 1 + Math.sin(t * 1.6) * 0.04; });
    mist(9, 0.3, 2.2, -8, -40, 0.3, 0xd0d6d0, 0.6); cloudSprites(false, 6, 14, 26, -50);
  };
  // =============== 3. quiet_memorial (indoor, calm, no figures)
  ENVX.quiet_memorial = function () {
    shell3({ wall: '#b4b2ac', ceil: 0xa8a6a0, floor: plankFloor('#7a6a58', '#6a5a48'), skirt: 0x5a5a5e, fr: 10 }); SCN.background = new THREE.Color(0x2a2a30);
    const sk = grad([[0, '#bcc4cc'], [1, '#e0e4e4']]); win(-5.5, 3.1, -5.0, 3.2, 3.6, sk); win(5.5, 3.1, -5.0, 3.2, 3.6, sk);
    for (const sx of [-5.5, 5.5]) { const bm = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5.6, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xe8f0f8, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); bm.position.set(sx, 2.6, -2.3); bm.rotation.x = -0.35; SCN.add(bm); A3((t) => { bm.material.opacity = 0.06 + 0.015 * Math.sin(t * 0.5 + sx); }); }
    dustMotes(-7, 7, 0.8, 4.2, -3.2, 26);
    B3(1.8, 0.1, 1.1, 0x6a4a2a, 0, 0.95, -3.4, SCN); for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.1, 0.95, 0.1, 0x5a3a1c, a * 0.8, 0.47, -3.4 + b * 0.45, SCN, false); B3(1.0, 0.01, 0.6, 0xf0ece0, 0, 1.01, -3.4, SCN, false);
    Y3(0.07, 0.08, 0.5, 0xf4efe0, 0, 1.28, -3.4, SCN, false, 12); Y3(0.19, 0.2, 0.03, 0x8a8478, 0, 1.03, -3.4, SCN, false, 14); flame(0, 1.72, -3.4, 1);
    const pl = new THREE.PointLight(0xffa850, 0.9, 9); pl.position.set(0, 1.9, -3.2); SCN.add(pl); A3((t) => { pl.intensity = 0.85 + Math.sin(t * 9) * 0.06 + Math.sin(t * 23) * 0.04; });
    const stl = []; for (let i = 0; i < 3; i++) { const s = spr3(0xf4f4f4, 0.25, 0.15, 0.15, 0, 2, -3.4, false); stl.push(s); } A3((t) => stl.forEach((s, k) => { const u = cyc3(t * 0.4, 1, k * 0.33); s.position.set(Math.sin(t + k) * 0.05 * u, 1.8 + u * 1.2, -3.4); s.scale.set(0.1 + u * 0.3, 0.1 + u * 0.3, 1); s.material.opacity = 0.22 * (1 - u); }));
  };
  window.ENVX_IN.push('quiet_memorial');
  // =============== 4. reims_school (SPVAR 'berlin' = long table with white cloths at night, lamp light)  indoor
  const wallMap = (kind) => cv(512, 320, (c, w, h) => { c.fillStyle = kind ? '#b8c4c8' : '#d8cfae'; c.fillRect(0, 0, w, h); c.fillStyle = kind ? '#8a9a84' : '#9a9a6a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(70 + ((i * 97) % 380), 70 + ((i * 61) % 180), 50 + (i * 13) % 40, 28 + (i * 7) % 26, i, 0, 7); c.fill(); } c.strokeStyle = 'rgba(80,60,40,.5)'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); c.setLineDash([8, 6]); c.beginPath(); c.moveTo(40, 250); c.bezierCurveTo(180, 120, 300, 280, 470, 100); c.stroke(); });
  ENVX.reims_school = function () {
    const night = V() === 'berlin';
    shell3({ wall: night ? '#8a8272' : '#d8d0b8', ceil: night ? 0x4a4438 : 0xe8e2d0, floor: night ? plankFloor('#4a3a2c', '#3e3024') : plankFloor('#8a6a48', '#7a5c3c'), skirt: 0x3a3028, fr: 12 }); SCN.background = new THREE.Color(night ? 0x14161e : 0x2a2a30);
    if (night) { const nsk = grad([[0, '#0a0e22'], [1, '#2a3050']]); win(-7, 3.2, -5.0, 2.4, 3.6, nsk); win(7, 3.2, -5.0, 2.4, 3.6, nsk); for (let i = 0; i < 6; i++) { const s = spr3(0xffffff, 0.6, 0.06, 0.06, -7.6 + i * 0.5, 3.4 + (i % 3) * 0.5, -4.9, true); A3((t) => { s.material.opacity = 0.3 + 0.4 * Math.abs(Math.sin(t * 1.2 + i * 2)); }); } }
    else { const sk = grad([[0, '#a8c4e0'], [1, '#e8eef0']]); win(-9, 3.2, -5.0, 2.4, 3.2, sk); win(9, 3.2, -5.0, 2.4, 3.2, sk); win(-1, 3.2, -5.0, 2.4, 3.2, sk); const bm = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.8, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff4d0, transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); bm.position.set(-1, 2.8, -3.2); SCN.add(bm); dustMotes(-6, 5, 0.8, 4, -3.4, 18); }
    // table
    const tcol = night ? 0xf2eee2 : 0x8a6a40, tw = night ? 13 : 7.4; B3(tw, 0.12, 1.5, tcol, 0, 1.0, -3.4, SCN); if (night) { B3(tw + 0.1, 0.5, 1.6, 0xf2eee2, 0, 0.75, -3.4, SCN, false); } else for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.12, 1.0, 0.12, 0x5a4026, a * (tw / 2 - 0.3), 0.5, -3.4 + b * 0.6, SCN, false);
    // papers and a pen on the table
    for (let i = 0; i < (night ? 6 : 3); i++) B3(0.45, 0.012, 0.6, 0xf4f0e4, -tw / 2 + 1.2 + i * (tw - 2.4) / (night ? 5 : 2), 1.07, -3.4, SCN, false).rotation.y = i * 0.3; Y3(0.01, 0.01, 0.2, 0x1a1a1e, 0.2, 1.08, -3.1, SCN, false, 5).rotation.z = Math.PI / 2;
    for (let i = 0; i < (night ? 7 : 4); i++) { const x = -tw / 2 + 0.9 + i * (tw - 1.8) / ((night ? 7 : 4) - 1); chair(x, -4.3, 0, night ? 0x3a2a1a : 0x6a4a2a); }
    // officers standing behind the chairs (plain uniforms, no insignia)
    for (let i = 0; i < (night ? 6 : 4); i++) { const P = person(1200 + i, { top: night ? [0x5a6a52, 0x6a6a56, 0x3a3e4a][i % 3] : [0x7a7a58, 0x5a6a52][i % 2], legsCol: 0x3a3a34 }); hat(P, night ? 0x4a5240 : 0x5a5a40, true); const x = -tw / 2 + 1.4 + i * (tw - 2.8) / ((night ? 6 : 4) - 1); A3((t) => { P.root.position.set(x, 0.02, -4.7); P.root.rotation.y = 0; stand(P, t, i); }); }
    // wall maps / board / clock (wrong time, an aide fixes it)
    if (!night) { P3(3.0, 1.9, wallMap(0), -4.5, 3.3, -4.98); P3(3.0, 1.9, wallMap(1), 5.0, 3.3, -4.98); B3(3.2, 2.1, 0.05, 0x3a2a1a, -4.5, 3.3, -4.96, SCN, false); B3(3.2, 2.1, 0.05, 0x3a2a1a, 5.0, 3.3, -4.96, SCN, false); B3(4.2, 1.6, 0.06, 0x2a3a30, 9.6, 2.6, -4.96, SCN, false); }
    const clk = new THREE.Group(); clk.position.set(night ? 0 : 2.0, 4.5, -4.9); Y3(0.5, 0.5, 0.08, 0xf4efe0, 0, 0, 0, clk, false, 24).rotation.x = Math.PI / 2; const hh = B3(0.04, 0.3, 0.02, 0x1a1a1e, 0, 0.14, 0.06, clk, false); hh.geometry.translate(0, 0.12, 0); const mh = B3(0.03, 0.42, 0.02, 0x1a1a1e, 0, 0.2, 0.07, clk, false); mh.geometry.translate(0, 0.17, 0); hh.position.y = 0; mh.position.y = 0; SCN.add(clk); A3((t) => { const fixed = t > 6; mh.rotation.z = -(fixed ? Math.PI * 0.015 : Math.PI * 1.1); hh.rotation.z = -(fixed ? Math.PI * 1.5 + 0.1 : Math.PI * 0.4); });
    // lamps
    const lampN = night ? 4 : 3; for (let i = 0; i < lampN; i++) { const x = -tw / 3 + i * (tw * 0.66) / (lampN - 1); Y3(0.03, 0.03, 1.2, 0x2a2a30, x, 4.7, -3.4, SCN, false, 5); const sh = mesh(new THREE.CylinderGeometry(0.2, 0.55, 0.5, 14, 1, true), toon({ color: night ? 0x3a5a40 : 0xd8d0b0, side: THREE.DoubleSide }), [x, 4.0, -3.4], false); SCN.add(sh); const bm = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.0, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: night ? 0.1 : 0.05, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); bm.position.set(x, 2.4, -3.4); SCN.add(bm); A3((t) => { bm.material.opacity = (night ? 0.1 : 0.05) + 0.012 * Math.sin(t * 1.3 + i); }); }
    if (night) { const pl = new THREE.PointLight(0xffd8a0, 0.7, 14); pl.position.set(0, 3.8, -2.5); SCN.add(pl); }
  };
  window.ENVX_IN.push('reims_school');
  // =============== 5. channel_island_harbour (Guernsey, 9 May 1945)
  ENVX.channel_island_harbour = function () {
    SCN.background = skyTex(false); SCN.fog = new THREE.Fog(0xe4eef4, 50, 140); envLights(false, true); cloudSprites(false, 7, 16, 30, -55);
    sea(0x5a8aa4 && '#5f90a8', 'rgba(255,255,255,.3)', -58, 1); B3(320, 0.2, 14, tx(blockTex('#9a9890', 'rgba(50,50,50,.45)', 4, 8), 60, 1), 0, -0.1, -4, SCN, false); B3(320, 1.0, 3, 0x8a8880, 0, 0.0, -11.5, SCN, true);
    const tc = ['#f0d8a8', '#d8b0a0', '#c8d4b0', '#e8e0c8', '#b8c8d0']; for (let i = 0, x = -38; x < 40; i++, x += 8) house3(x, -17, 7.4, 6.2 + (i % 3) * 0.8, 4, tc[i % 5]);
    // quay edge post + bollards, boats, bunting, crowd waving
    for (let x = -14; x <= 14; x += 4.5) Y3(0.22, 0.26, 0.5, 0x2a2a30, x, 0.3, -9.7, SCN, false, 8);
    for (let i = 0; i < 4; i++) { const b = new THREE.Group(); b.position.set(-12 + i * 9, 0, -24 - i * 1.5); B3(3.6, 0.6, 1.4, [0x8a5a3a, 0x3a5a7a, 0xd8d0c0, 0x7a4a3a][i], 0, 0.3, 0, b); Y3(0.05, 0.05, 3.2, 0x5a4026, 0, 2.0, 0, b, false, 5); const sl = mesh(new THREE.PlaneGeometry(1.4, 2.2), new THREE.MeshBasicMaterial({ color: 0xe8e0d0, side: THREE.DoubleSide }), [0.7, 2.2, 0], false); b.add(sl); SCN.add(b); A3((t) => { b.position.y = Math.sin(t * 0.8 + i) * 0.1; b.rotation.z = Math.sin(t * 0.6 + i) * 0.03; sl.rotation.y = Math.sin(t * 0.4 + i) * 0.2; }); }
    for (let x = -26; x < 26; x += 8) bunt(x, 5.4, x + 8, 5.4, -14.0, 9, 0.7); for (let x = -22; x < 22; x += 11) bunt(x, 4.2, x + 11, 4.5, -7.6, 10, 0.5);
    const post = (x) => Y3(0.08, 0.1, 5.6, 0x5a4026, x, 2.8, -7.6, SCN, false, 6); for (let x = -22; x <= 22; x += 11) post(x);
    // sea wall crowd: 18 people, ~half waving, plain homemade flags/badges as coloured cloth
    for (let i = 0; i < 18; i++) { const P = person(1300 + i, { top: [0xe63946, 0xf4efe0, 0x3a86ff, 0x2a9d8f, 0xf2c14e, 0x7b2cbf][i % 6], legsCol: [0x3a3a4a, 0x4a3a2a][i % 2], kind: (i % 3 === 0) ? 'bob' : undefined }); const x = -11 + i * 1.3 + ((i * 7) % 3) * 0.15, z = -3.4 - ((i * 5) % 3) * 0.7; const wv = i % 2 === 0; const fl = mesh(new THREE.PlaneGeometry(0.5, 0.35), toon({ color: [0xe63946, 0xf4efe0, 0x3a86ff, 0xf2c14e][i % 4], side: THREE.DoubleSide }), [0, 0, 0], false); A3((t) => { P.root.position.set(x, 0.02, z); P.root.rotation.y = 0; stand(P, t + i, i, wv); P.head.rotation.y = Math.sin(t * 0.6 + i) * 0.4; }); if (wv) { P.arms[0].wr.add(fl); fl.position.set(0, 0.2, 0); A3((t) => { fl.rotation.y = Math.sin(t * 6 + i) * 0.4; }); } }
    const gull = bird(0xf2f2f2, 2.2); gull.g.position.set(-5.4, 2.2, -9.7); SCN.add(gull.g); Y3(0.06, 0.07, 1.6, 0x5a4026, -5.4, 1.4, -9.7, SCN, false, 6); A3((t) => { gull.g.rotation.y = Math.PI / 2 + Math.sin(t * 0.2) * 0.1; });
    for (let i = 0; i < 4; i++) { const b = bird(0xf2f2f2, 2.2); SCN.add(b.g); const x0 = rr(-30, 30), v = rr(1.5, 3), y = rr(6, 11), ph = rr(0, 6); A3((t) => { b.g.position.set((((x0 + v * t + 40) % 80) + 80) % 80 - 40, y + Math.sin(t * 0.7 + ph) * 0.7, -22 - i * 3); flap(b, t, 6 + i, 0.8); }); }
  };
  // =============== 6. alderney_beach (empty, fenced, grey sea, plain warning signs)
  ENVX.alderney_beach = function () {
    SCN.background = grad([[0, '#7c8794'], [0.6, '#aeb6ba'], [1, '#cdd0cc']]); SCN.fog = new THREE.Fog(0xb0b8bc, 24, 96); envLights(false, false); cloudSprites(false, 6, 12, 24, -50);
    sea('#6a7e8a', 'rgba(255,255,255,.28)', -52, 1); ground('#cdbd96', '#b8a67e', '#dccfaa', 40, 10, 320, 52, 0.3, -0.12);
    for (let i = 0; i < 12; i++) { const m = S3(rr(2, 5), [0x7a8a5a, 0x6a7a4a][i % 2], -60 + i * 11, -0.5, -8 - rr(0, 4), SCN, false); m.scale.set(1.8, 0.4, 1.2); }
    // stakes + wire fence running along the beach, three plain warning boards (red triangle with a bar)
    const sign = cv(128, 128, (c, w, h) => { c.fillStyle = '#f0e8d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#c42828'; c.beginPath(); c.moveTo(64, 8); c.lineTo(118, 112); c.lineTo(10, 112); c.closePath(); c.fill(); c.fillStyle = '#f0e8d0'; c.beginPath(); c.moveTo(64, 34); c.lineTo(100, 100); c.lineTo(28, 100); c.closePath(); c.fill(); c.fillStyle = '#1a1a1e'; c.fillRect(58, 48, 12, 30); c.fillRect(58, 84, 12, 10); }, false);
    for (let x = -40; x <= 40; x += 3) { Y3(0.05, 0.06, 1.5, 0x5a4a3a, x, 0.75, -3.6 - Math.sin(x * 0.1) * 0.6, SCN, false, 6); } for (let x = -40; x < 40; x += 3) for (const y of [0.45, 0.85, 1.25]) wire([x, y, -3.6 - Math.sin(x * 0.1) * 0.6], [x + 3, y, -3.6 - Math.sin((x + 3) * 0.1) * 0.6], 0.06, 0x3a3a3e, 4);
    for (const x of [-12, -1, 10, 21]) { Y3(0.04, 0.04, 2.0, 0x5a4a3a, x, 1.0, -3.7, SCN, false, 5); const g = new THREE.Group(); g.position.set(x, 1.8, -3.58); B3(0.9, 0.9, 0.04, 0xf0e8d0, 0, 0, 0, g, false); P3(0.8, 0.8, sign, 0, 0, 0.03, g); SCN.add(g); A3((t) => { g.rotation.z = Math.sin(t * 0.7 + x) * 0.015; }); }
    for (let i = 0; i < 7; i++) { const s = S3(rr(0.15, 0.4), [0x8a8478, 0x6a665c][i % 2], rr(-14, 14), 0.1, rr(-3, -1), SCN, false); s.scale.y = 0.6; }
    const gl = bird(0xf2f2f2, 2.0); gl.g.position.set(3.8, 0.35, -2.6); SCN.add(gl.g); A3((t) => { gl.g.rotation.y = Math.PI / 2 * 0.8 + Math.sin(t * 0.3) * 0.3; gl.g.position.x = 3.8 + Math.sin(t * 0.25) * 0.5; });
    for (let i = 0; i < 3; i++) { const b = bird(0xf2f2f2, 2.2); SCN.add(b.g); const x0 = rr(-30, 30), v = rr(1.5, 3), y = rr(5, 9), ph = rr(0, 6); A3((t) => { b.g.position.set((((x0 + v * t + 40) % 80) + 80) % 80 - 40, y + Math.sin(t * 0.7 + ph) * 0.7, -14 - i * 3); flap(b, t, 6 + i, 0.8); }); }
    mist(7, 0.3, 2.0, -6, -36, 0.25, 0xc4cbd0, 0.5);
  };
  // =============== 7. svalbard_arctic (snow, small hut, bare flag pole, vane that keeps spinning)
  ENVX.svalbard_arctic = function () {
    SCN.background = grad([[0, '#8aa0b8'], [0.55, '#c0ccd8'], [1, '#e8ecf0']]); SCN.fog = new THREE.Fog(0xdde4ec, 22, 100); envLights(false, false);
    ground('#eef2f6', '#d4dce8', '#ffffff', 30, 12, 320, 100, -2);
    for (let i = 0; i < 9; i++) { const m = mesh(new THREE.ConeGeometry(rr(8, 16), rr(12, 24), 5), toon({ color: [0x9aa6b4, 0x8a98a8, 0xaab4c0][i % 3] }), [-80 + i * 20, 8, -50 - rr(0, 14)], false); SCN.add(m); const cap = mesh(new THREE.ConeGeometry(rr(4, 7), rr(5, 9), 5), toon({ color: 0xf4f8fc }), [m.position.x, 15, m.position.z], false); cap.position.y = 16 + (i % 3); SCN.add(cap); }
    for (let i = 0; i < 14; i++) { const d = S3(rr(0.6, 1.8), 0xf4f8fc, rr(-25, 25), 0.05, rr(-14, -3), SCN, false); d.scale.y = 0.35; }
    // hut: dark red walls, snow on the roof, one lit window, chimney smoke
    const hut = new THREE.Group(); hut.position.set(6.5, 0, -7); B3(5, 2.6, 3.6, 0x7a2e24, 0, 1.3, 0, hut); const roof = B3(5.6, 0.25, 4.2, 0xf0f4f8, 0, 2.8, 0, hut, false); B3(1.0, 1.9, 0.1, 0x2a1a14, -1.3, 0.95, 1.83, hut, false); const wl = B3(0.9, 0.8, 0.08, 0xffd890, 1.2, 1.5, 1.84, hut, false); wl.material = new THREE.MeshBasicMaterial({ color: 0xffd890 }); Y3(0.25, 0.28, 1.0, 0x3a3a3e, 1.6, 3.4, -0.6, hut, false, 8); SCN.add(hut); const sm = []; for (let k = 0; k < 5; k++) { const s = spr3(0xeeeeee, 0.35, 0.6, 0.6, 0, 0, 0); SCN.add(s); sm.push(s); } A3((t) => { wl.material.color.setRGB(1, 0.82 + Math.sin(t * 3) * 0.02, 0.5); sm.forEach((s, k) => { const u = cyc3(t * 0.3, 1, k * 0.2); s.position.set(6.5 + 1.6 + u * 2.2, 4.1 + u * 3, -7.6); s.scale.set(0.5 + u * 1.6, 0.5 + u * 1.6, 1); s.material.opacity = 0.35 * (1 - u); }); });
    // bare flag pole (no flag) + instrument screen + weather vane (spins while nothing else moves)
    Y3(0.07, 0.1, 6.5, 0xd8d8d0, -4.0, 3.25, -6.4, SCN, false, 6); Y3(0.14, 0.14, 0.12, 0xd8b030, -4.0, 6.6, -6.4, SCN, false, 8);
    const scr = new THREE.Group(); scr.position.set(1.8, 0, -5.6); B3(0.8, 0.7, 0.55, 0xf4f4f4, 0, 1.2, 0, scr); for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.06, 0.9, 0.06, 0xf4f4f4, a * 0.34, 0.45, b * 0.22, scr, false); SCN.add(scr);
    const vane = new THREE.Group(); vane.position.set(8.0, 3.2, -6.1); Y3(0.03, 0.03, 1.2, 0x3a3a40, 0, 0.6, 0, vane, false, 5); const arm = new THREE.Group(); arm.position.y = 1.2; vane.add(arm); B3(0.9, 0.05, 0.05, 0x3a3a40, 0, 0, 0, arm, false); const tail = B3(0.3, 0.3, 0.02, 0xc42828, -0.55, 0, 0, arm, false); S3(0.07, 0x3a3a40, 0.45, 0, 0, arm, false); SCN.add(vane); A3((t) => { arm.rotation.y = t * 1.6; });
    // footprints and a sled-like crate
    for (let i = 0; i < 10; i++) { const m = mesh(new THREE.CircleGeometry(0.12, 8), new THREE.MeshBasicMaterial({ color: 0xc4cedc, transparent: true, opacity: 0.8 }), [2.6 + i * 0.55, 0.03, -3.6 + (i % 2) * 0.25], false); m.rotation.x = -Math.PI / 2; SCN.add(m); }
    B3(1.2, 0.7, 0.8, 0x6a5030, -7.2, 0.35, -4.2, SCN); B3(1.3, 0.1, 0.9, 0xf0f4f8, -7.2, 0.74, -4.2, SCN, false);
    // light snow and mist
    for (let i = 0; i < 70; i++) { const s = spr3(0xffffff, 0.7, 0.07, 0.07, 0, 0, 0, true), x0 = rr(-14, 14), y0 = rr(0, 7), z0 = rr(-9, 1), v = rr(0.4, 0.9), ph = rr(0, 6); A3((t) => { s.position.set(x0 + Math.sin(t * 0.5 + ph) * 0.5 + t * 0.3 % 28 * 0, 7 - cyc3(t * v + y0, 7), z0); }); }
    mist(8, 0.4, 3, -8, -40, 0.3, 0xe8eef4, 0.4);
  };
  // =============== 8. archive_office  indoor: shelves of boxes, desk lamp, ticking clock
  ENVX.archive_office = function () {
    shell3({ wall: '#8a7a62', ceil: 0x6a5a48, floor: plankFloor('#5a4630', '#4a3a28'), skirt: 0x3a2a1a, fr: 10 }); SCN.background = new THREE.Color(0x1c1814);
    for (const sx of [-7, 7]) { B3(0.5, 5, 7, 0x4a3420, sx, 2.5, -2, SCN, true); for (let r = 0; r < 5; r++) { B3(0.55, 0.06, 7, 0x3a2814, sx, 0.4 + r * 1, -2, SCN, false); for (let k = 0; k < 7; k++) B3(0.4, 0.7, 0.7 + rnd3() * 0.4, [0xc8b890, 0xa89870, 0x8a7a5a, 0xd0c4a0][(r + k) % 4], sx, 0.8 + r * 1, -5 + k * 1.0, SCN, false); } }
    B3(2.6, 0.12, 1.3, 0x5a3a1c, 0, 0.95, -3.4, SCN, true); for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.1, 0.95, 0.1, 0x3a2410, a * 1.15, 0.47, -3.4 + b * 0.55, SCN, false);
    for (let i = 0; i < 4; i++) B3(0.7, 0.05 + (i % 2) * 0.03, 0.5, [0xe8e0c8, 0xd8d0b0][i % 2], -0.8 + i * 0.35, 1.04 + i * 0.05, -3.3, SCN, false);
    Y3(0.04, 0.05, 0.5, 0x2a6a4a, 0.95, 1.3, -3.6, SCN, false, 8); B3(0.5, 0.08, 0.3, 0x2a6a4a, 0.95, 1.55, -3.6, SCN, false);
    const lamp = new THREE.PointLight(0xffc070, 1.0, 10); lamp.position.set(0.95, 2.0, -3.4); SCN.add(lamp); A3((t) => { lamp.intensity = 0.95 + Math.sin(t * 7) * 0.03; });
    const sk = grad([[0, '#2a3040'], [1, '#4a5060']]); win(0, 3.4, -5.0, 2.6, 3, sk);
    const clk = new THREE.Group(); clk.position.set(-3, 4.2, -4.9); SCN.add(clk); Y3(0.5, 0.5, 0.08, 0xe8e0c8, 0, 0, 0, clk, false, 24).rotation.x = Math.PI / 2;
    const hm = B3(0.05, 0.3, 0.03, 0x1a1a1a, 0, 0.12, 0.06, clk, false), hh = B3(0.04, 0.2, 0.03, 0x1a1a1a, 0, 0.08, 0.06, clk, false); hm.geometry.translate(0, 0.12, 0); hh.geometry.translate(0, 0.08, 0); hm.position.set(0, 0, 0.06); hh.position.set(0, 0, 0.07);
    A3((t) => { hm.rotation.z = -t * 0.35; hh.rotation.z = -t * 0.03; });
    dustMotes(-5, 5, 0.8, 4.5, -3, 24);
  };
  window.ENVX_IN.push('archive_office');
  // =============== 9. accra_street  1940s Gold Coast: red earth road, low shopfronts, palms, bunting, market stalls
  ENVX.accra_street = function () {
    SCN.background = grad([[0, '#6aa8d8'], [0.6, '#bcdcec'], [1, '#f4ecd0']]); SCN.fog = new THREE.Fog(0xe8dcc0, 30, 100); envLights(false, true);
    ground('#a8603a', '#8a4a2a', '#b87848', 0, 0, 320, 90, -2); B3(320, 0.04, 3.2, 0xc8b898, 0, 0.02, 5.2, SCN, false);
    const tc = ['#f0d8a8', '#d8b890', '#e8e0c8', '#c8d8b0', '#f0c8a0']; for (let i = 0, x = -38; x < 40; i++, x += 8.5) house3(x, -9, 6.4, 4 + (i % 3) * 0.6, 3.2, tc[i % 5]);
    for (let x = -36; x < 40; x += 12) { const g = new THREE.Group(); g.position.set(x, 0, -5.6 + (x % 3)); SCN.add(g); Y3(0.14, 0.2, 7, 0x6a4a2a, 0, 3.5, 0, g, true, 8).rotation.z = 0.08; for (let k = 0; k < 7; k++) { const lf = B3(0.2, 0.05, 3.4, 0x2a7a3a, 0, 7, 0, g, false); lf.rotation.y = k * 0.9; lf.rotation.x = 0.5; A3((t) => { lf.rotation.z = Math.sin(t * 0.8 + k + x) * 0.07; }); } }
    bunt(-18, 5.2, 18, 5.2, -4.5, 24, 1.3);
    for (const sx of [-14, -9, 9, 14]) { B3(2.2, 0.1, 1.2, 0x7a5a30, sx, 0.9, -2.6, SCN, true); const aw = B3(2.8, 0.06, 1.6, [0xe63946, 0xf2c14e, 0x2a9d8f, 0xf4a261][(sx + 9) / 7 | 0 % 4] || 0xe63946, sx, 2.6, -2.6, SCN, false); aw.rotation.x = 0.15; for (const a of [-1, 1]) B3(0.06, 1.7, 0.06, 0x5a3a1c, sx + a * 1.2, 1.75, -2.1, SCN, false); for (let k = 0; k < 5; k++) S3(0.18, [0xf2a900, 0xd8502a, 0x4a9a3a][k % 3], sx - 0.8 + k * 0.4, 1.1, -2.6, SCN, false); }
    strollers(8, 710, -5.5, -3.2, 18, { skin: 0x6a4630 }, null);
    for (let i = 0; i < 4; i++) { const b = bird(0x3a3a3a, 1.8); SCN.add(b.g); const x0 = rr(-12, 12), z0 = rr(-6, -2), ph = rnd3() * 6; A3((t) => { b.g.position.set(x0 + Math.sin(t * 0.3 + ph) * 3, 9 + Math.sin(t * 0.6 + ph), z0); flap(b, t, 6, 0.6); }); }
    mist(5, 0.4, 2, -8, -30, 0.18, 0xf0e4c8, 0.5);
  };
  // =============== 10. kwame_home  indoor: warm family room, wooden table, radio, kente cloth on the wall
  ENVX.kwame_home = function () {
    shell3({ wall: '#d8b88a', ceil: 0x8a6a4a, floor: plankFloor('#9a6a3a', '#8a5a2a'), skirt: 0x5a3a1c, fr: 10 }); SCN.background = new THREE.Color(0x2a2018);
    const sk = grad([[0, '#8ac0e0'], [1, '#f4e8c4']]); win(-5.2, 3.0, -5.0, 2.4, 3, sk);
    const kt = cv(256, 256, (c) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = ['#d8302a', '#f2b81a', '#1a7a3a', '#1a1a1e'][(i + j * 2) % 4]; c.fillRect(i * 32, j * 32, 32, 32); } });
    P3(2.4, 3, kt, 3.4, 3.2, -4.92, SCN);
    B3(2.8, 0.12, 1.4, 0x6a4020, 0, 0.9, -3.2, SCN, true); for (const a of [-1, 1]) for (const b of [-1, 1]) B3(0.12, 0.9, 0.12, 0x4a2a10, a * 1.25, 0.45, -3.2 + b * 0.55, SCN, false);
    B3(0.7, 0.4, 0.3, 0x4a2a14, -0.9, 1.2, -3.2, SCN, false); S3(0.12, 0xc8b890, -0.9, 1.2, -3.02, SCN, false);
    for (let i = 0; i < 3; i++) Y3(0.18, 0.14, 0.14, [0xe8e0c8, 0xd88a3a, 0x3a7a8a][i], 0.1 + i * 0.35, 1.02, -3.2, SCN, false, 12);
    chair(-1.2, -2.0, 0.4, 0x7a4a24); chair(1.2, -2.0, -0.4, 0x7a4a24);
    const lamp = new THREE.PointLight(0xffb060, 0.9, 10); lamp.position.set(0, 3, -2.5); SCN.add(lamp); A3((t) => { lamp.intensity = 0.88 + Math.sin(t * 6) * 0.03; });
    dustMotes(-5, 5, 0.8, 4.2, -3, 22);
  };
  window.ENVX_IN.push('kwame_home');
})();
