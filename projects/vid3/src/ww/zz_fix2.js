// WW fix pass 2 (loads after zz_fix1): field_hospital must read as the Brighton Royal Pavilion at medium height.
// Adds: red/gold chinoiserie wall, Indo-Saracenic cusped arches, painted palm pillars, gold dragon chandelier, lotus lamps,
// red blankets, nurses, warm afternoon light. Wraps ENVX.field_hospital again (no edits to other files).
(function () {
  const hosp1 = ENVX.field_hospital;
  const mk = (g, c, p, sh) => mesh(g, (c && c.isMaterial) ? c : toon(c && c.isTexture ? { map: c } : { color: c }), p || [0, 0, 0], !!sh);
  function wallTex() { return cv(512, 512, (c, w, h) => { c.fillStyle = '#8f2a28'; c.fillRect(0, 0, w, h); const r = R3(21);
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(60,10,10,${0.05 + r() * 0.08})`; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 40, 10 + r() * 25, r() * 3, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(232,195,90,.75)'; c.lineWidth = 4; for (let k = -8; k <= 8; k++) { c.beginPath(); c.moveTo(k * 64, 0); c.lineTo(k * 64 + 512, 512); c.stroke(); c.beginPath(); c.moveTo(k * 64 + 512, 0); c.lineTo(k * 64, 512); c.stroke(); }
    for (let gx = 0; gx <= 512; gx += 128) for (let gy = 0; gy <= 512; gy += 128) { c.save(); c.translate(gx, gy); c.fillStyle = '#e8c35a'; for (let p = 0; p < 8; p++) { c.rotate(Math.PI / 4); c.beginPath(); c.ellipse(0, -18, 6, 13, 0, 0, 7); c.fill(); } c.fillStyle = '#9a2f2a'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill(); c.restore(); }
    for (let gx = 64; gx < 512; gx += 128) for (let gy = 64; gy < 512; gy += 128) { c.save(); c.translate(gx, gy); c.strokeStyle = 'rgba(244,239,224,.85)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-18, 6); c.quadraticCurveTo(-4, -16, 8, -8); c.lineTo(22, -14); c.moveTo(8, -8); c.quadraticCurveTo(10, 8, -6, 14); c.stroke(); c.fillStyle = '#e8c35a'; c.beginPath(); c.arc(-18, 6, 3, 0, 7); c.fill(); c.restore(); }
  }, false); }
  function archTex() { return cv(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h);
    const path = (ins) => { c.beginPath(); c.moveTo(14 + ins, 512); c.lineTo(14 + ins, 320); c.quadraticCurveTo(14 + ins, 190 + ins * 0.6, 128, 26 + ins * 1.2); c.quadraticCurveTo(242 - ins, 190 + ins * 0.6, 242 - ins, 320); c.lineTo(242 - ins, 512); c.closePath(); };
    path(0); c.fillStyle = '#d4a537'; c.fill(); path(16); c.fillStyle = '#e8d8a8'; c.fill(); path(30); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a8a86'); g.addColorStop(1, '#1d5e66'); c.fillStyle = g; c.fill();
    c.save(); path(30); c.clip(); c.strokeStyle = 'rgba(244,239,224,.55)'; c.lineWidth = 3; for (let k = -10; k < 14; k++) { c.beginPath(); c.moveTo(k * 28, 0); c.lineTo(k * 28 + 256, 512); c.stroke(); c.beginPath(); c.moveTo(k * 28 + 256, 0); c.lineTo(k * 28, 512); c.stroke(); } c.restore();
    c.fillStyle = '#e8c35a'; for (let a = 0; a <= 16; a++) { const u = a / 16, t = Math.PI * u; const x = 128 + Math.cos(Math.PI - t) * 100 * 1.0, y = 330 - Math.sin(t) * 270 + (1 - Math.sin(t)) * 20; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
    c.save(); c.translate(128, 330); c.fillStyle = '#f4b6c8'; for (let p = -2; p <= 2; p++) { c.beginPath(); c.ellipse(p * 18, -Math.abs(p) * 6, 11, 34, p * 0.4, 0, 7); c.fill(); } c.restore(); c.fillStyle = '#d4a537'; c.fillRect(110, 420, 36, 92); }, false); }
  const palmTrunk = () => cv(64, 128, (c, w, h) => { c.fillStyle = '#6b4a2a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { c.fillStyle = 'rgba(30,18,6,.55)'; c.fillRect(0, y, w, 3); c.fillStyle = 'rgba(210,170,100,.25)'; c.fillRect(0, y + 4, w, 2); } }, false);
  function palm(x, z, hgt) { const g = new THREE.Group(); g.position.set(x, 0, z); const tr = palmTrunk(); tr.repeat.set(2, 3); g.add(mk(new THREE.CylinderGeometry(0.22, 0.32, hgt, 12), tr, [0, hgt / 2, 0], true)); g.add(mk(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 12), 0xd4a537, [0, 0.1, 0])); g.add(mk(new THREE.CylinderGeometry(0.3, 0.3, 0.14, 12), 0xd4a537, [0, hgt - 0.1, 0]));
    const top = new THREE.Group(); top.position.y = hgt; g.add(top); const leaves = [];
    for (let k = 0; k < 10; k++) { const piv = new THREE.Group(); piv.rotation.y = k * 0.628; top.add(piv); const s1 = new THREE.Group(); s1.rotation.z = 0.45 + (k % 2) * 0.12; piv.add(s1); const col = k % 2 ? 0x2f8a3e : 0x3fa84a; s1.add(mk(new THREE.BoxGeometry(1.4, 0.05, 0.42), col, [0.7, 0, 0])); const s2 = new THREE.Group(); s2.position.x = 1.4; s2.rotation.z = -1.0; s1.add(s2); s2.add(mk(new THREE.BoxGeometry(1.4, 0.05, 0.34), col, [0.7, 0, 0])); const tip = mk(new THREE.ConeGeometry(0.17, 0.5, 4), col, [1.55, 0, 0]); tip.rotation.z = -Math.PI / 2; s2.add(tip); leaves.push(s2); }
    for (let k = 0; k < 5; k++) top.add(mk(new THREE.SphereGeometry(0.1, 8, 6), 0xc9972e, [Math.cos(k * 1.3) * 0.28, -0.2, Math.sin(k * 1.3) * 0.28]));
    SCN.add(g); const ph = x; A3((t) => { leaves.forEach((s, i) => { s.rotation.z = -1.0 + 0.05 * Math.sin(t * 0.9 + ph + i); }); }); return g; }
  function lotusLamp(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(mk(new THREE.CylinderGeometry(0.22, 0.28, 0.12, 12), 0xd4a537, [0, 0.06, 0])); g.add(mk(new THREE.CylinderGeometry(0.04, 0.05, 2.3, 8), 0xd4a537, [0, 1.2, 0], true));
    const pet = []; for (let k = 0; k < 8; k++) { const piv = new THREE.Group(); piv.position.y = 2.35; piv.rotation.y = k * Math.PI / 4; g.add(piv); const p = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.62, 5), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xf6c1cc : 0xffd9a0, transparent: true, opacity: 0.9 })); p.position.set(0.2, 0.28, 0); p.rotation.z = -0.55; piv.add(p); pet.push(p); }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0b8 })); core.position.y = 2.4; g.add(core); SCN.add(g);
    const gl = spr3(0xffb860, 0.55, 2.2, 2.2, x, 2.5, z + 0.05, true); const ph = x; A3((t) => { gl.material.opacity = 0.5 + 0.08 * Math.sin(t * 2.1 + ph); }); return g; }
  function dragon(ch) { const d = new THREE.Group(); ch.add(d); const n = 20, seg = []; const gold = 0xe8b43a, red = 0xb8322a;
    for (let i = 0; i < n; i++) { const u = i / n, r = 0.5 - 0.22 * u, s = mk(new THREE.SphereGeometry(0.2 - 0.1 * u, 8, 6), i % 2 ? gold : red, [0, 0, 0], false); d.add(s); seg.push(s); if (i % 3 === 0 && i > 1) { const sp = mk(new THREE.ConeGeometry(0.05, 0.16, 4), 0xf4efe0, [0, 0.16 - 0.07 * u, 0], false); s.add(sp); } }
    const hd = new THREE.Group(); d.add(hd); hd.add(mk(new THREE.SphereGeometry(0.3, 10, 8), red, [0, 0, 0], false)).scale.set(1.3, 0.85, 0.9); hd.add(mk(new THREE.ConeGeometry(0.13, 0.4, 6), gold, [0.34, -0.03, 0], false)).rotation.z = -Math.PI / 2;
    for (const s of [-1, 1]) { hd.add(mk(new THREE.SphereGeometry(0.06, 6, 5), 0xfff0b8, [0.18, 0.12, s * 0.15], false)); hd.add(mk(new THREE.ConeGeometry(0.05, 0.4, 4), gold, [-0.1, 0.3, s * 0.14], false)).rotation.z = 0.5; const wh = mk(new THREE.CylinderGeometry(0.008, 0.008, 0.7, 4), gold, [0.3, -0.12, s * 0.3], false); wh.rotation.z = 1.3; wh.rotation.x = s * 0.4; hd.add(wh); }
    A3((t) => { for (let i = 0; i < n; i++) { const u = i / n, a = u * Math.PI * 4.6 + t * 0.25; seg[i].position.set(Math.cos(a) * (0.55 - 0.15 * u), 3.0 - u * 2.9, Math.sin(a) * (0.55 - 0.15 * u)); } const a = Math.PI * 4.6 + t * 0.25; hd.position.set(Math.cos(a) * 0.4, 0.15, Math.sin(a) * 0.4); hd.rotation.y = -a - Math.PI / 2; });
    return d; }
  ENVX.field_hospital = function () {
    hosp1();
    const BZ = -5.215;
    // red/gold chinoiserie wall
    const wt = wallTex(); wt.repeat.set(20, 3); const wp = mk(new THREE.PlaneGeometry(46, 6.8), wt, [0, 3.95, BZ], false); SCN.add(wp);
    for (const [x, w] of [[-17, 24], [17, 24]]) { const t2 = wallTex(); t2.repeat.set(11, 3); const m = mk(new THREE.PlaneGeometry(w, 6.8), t2, [x * 0.985, 3.95, 4], false); m.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; SCN.add(m); }
    B3(46, 0.28, 0.12, 0xd4a537, 0, 7.45, BZ + 0.03, SCN, false); B3(46, 0.2, 0.12, 0xd4a537, 0, 0.7, BZ + 0.03, SCN, false);
    for (let x = -22.5; x < 23; x += 0.9) { const s = mk(new THREE.ConeGeometry(0.2, 0.3, 4), 0xe8c35a, [x, 7.2, BZ + 0.05], false); s.rotation.z = Math.PI; SCN.add(s); }
    // Indo-Saracenic cusped arches
    const at = archTex(); [-4.2, -1.4, 1.4, 4.2, -11.2, 11.2, -14.2, 14.2].forEach((x) => { const a = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 4.7), new THREE.MeshBasicMaterial({ map: at, transparent: true })); a.position.set(x, 3.0, BZ + 0.04); SCN.add(a); });
    // hide old plain pillars, add painted palm-tree pillars
    SCN.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.height === 7.6 && o.geometry.parameters.radiusTop === 0.3) o.visible = false; if (o.isMesh && o.geometry && o.geometry.type === 'ConeGeometry' && o.geometry.parameters.height === 1.5 && o.position.y > 7.5) o.visible = false; });
    [[-12.5, -4.2], [-6.2, -4.2], [6.2, -4.2], [12.5, -4.2], [-3.3, -3.0], [3.3, -3.0]].forEach(([x, z]) => palm(x, z, 5.2));
    // lotus-shaped lamps
    [-2.8, 2.8, -9.9, 9.9].forEach((x) => lotusLamp(x, -4.6));
    // dragon chandelier, warm gold
    SCN.children.forEach((o) => { if (o.isGroup && Math.abs(o.position.y - 5.2) < 0.01 && Math.abs(o.position.z + 1) < 0.01) { let i = 0; o.traverse((m) => { if (m.isMesh && m.material && m.material.transparent) { m.material.color.setHex([0xd9a02e, 0xe8b84a, 0xc98a2a][i++ % 3]); m.material.opacity = 0.9; } }); dragon(o); }
      if (o.isPointLight) { o.color.setHex(0xffb060); A3((t) => { o.intensity = 4 * (0.95 + 0.05 * Math.sin(t * 3.3)); }); }
      if (o.isSprite && Math.abs(o.position.y - 4.4) < 0.01) o.material.opacity = 0.07; });
    // warm afternoon light and window shafts
    const sun = new THREE.DirectionalLight(0xffc880, 1.5); sun.position.set(-6, 9, 8); SCN.add(sun);
    [-8.5, 8.5].forEach((x) => { const sh = mk(new THREE.PlaneGeometry(2.2, 8), new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), [x + 0.8, 3.2, -2.2], false); sh.rotation.x = -0.6; SCN.add(sh); A3((t) => { sh.material.opacity = 0.1 + 0.03 * Math.sin(t * 0.5 + x); }); });
    // red blankets
    const reds = [pcol(0xb8322a), pcol(0xa8281f), pcol(0xc2402e)], olds = [PCOL[0x7f9fc9], PCOL[0xa8b8d0], PCOL[0x9ab8a0]]; SCN.traverse((o) => { if (o.isMesh && o.material && o.material.map) { const k = olds.indexOf(o.material.map); if (k >= 0) { o.material = o.material.clone(); o.material.map = reds[k]; } } });
    // nurses in long dresses
    const nurse = (x, z, ry) => { const P = makeChar(C3.nurse1914); P.root.position.set(x, 0, z); P.root.rotation.y = ry; SCN.add(P.root); return P; };
    const nA = nurse(-11.8, -1.7, Math.PI), nB = nurse(11.8, -1.7, Math.PI), nC = nurse(0, -2.3, Math.PI / 2);
    A3((t) => { [nA, nB].forEach((P, j) => { const s = Math.sin(t * 1.4 + j * 2); P.legs.forEach((L) => { L.hp.rotation.x = 0; L.kn.rotation.x = 0.04; }); P.hips.position.y = 0.835; P.torso.rotation.x = 0.28; P.head.rotation.x = 0.2; P.arms.forEach((A, i) => { A.sh.rotation.x = -0.9 + 0.12 * s * (i ? 1 : -1); A.el.rotation.x = -0.5; A.sh.rotation.z = A.s * 0.1; }); });
      const x = -12 + (((t * 0.55) % 24) + 24) % 24; nC.root.position.set(x, 0, -2.3); nC.root.rotation.y = Math.PI / 2; walkPose(nC, x * 1.0, 1, 0); nC.head.rotation.y = -0.2 * Math.sin(t * 0.6); });
  };
})();
