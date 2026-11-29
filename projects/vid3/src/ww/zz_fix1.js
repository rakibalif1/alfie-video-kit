// WW fix pass 1 (loads last): wraps trench_line (visible trenches), harbour (ship scale) and field_hospital (dome + chandelier visible in wide shots).
(function () {
  const rr = (a, b) => a + rnd3() * (b - a);
  const mudTex = (base, c2, c3) => cv(256, 256, (c) => { c.fillStyle = base; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { c.fillStyle = [c2, c3, base][i % 3]; c.globalAlpha = 0.2 + rnd3() * 0.3; c.beginPath(); c.ellipse(rnd3() * 256, rnd3() * 256, 2 + rnd3() * 12, 1 + rnd3() * 5, rnd3() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; });
  const bagT = () => cv(256, 128, (c) => { c.fillStyle = '#b9a779'; c.fillRect(0, 0, 256, 128); for (let r = 0; r < 4; r++) for (let k = -1; k < 6; k++) { const x = k * 46 + (r % 2 ? 23 : 0); c.fillStyle = ['#c4b387', '#a8966a', '#b3a173'][(r + k + 9) % 3]; c.beginPath(); c.roundRect(x + 2, r * 32 + 2, 42, 28, 9); c.fill(); c.strokeStyle = 'rgba(60,45,25,.55)'; c.lineWidth = 2.5; c.stroke(); } });
  const plankT = () => cv(128, 128, (c) => { c.fillStyle = '#6b5336'; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) { c.fillStyle = ['#7b6040', '#5f4a30'][i % 2]; c.fillRect(i * 16, 0, 15, 128); } c.strokeStyle = 'rgba(25,15,5,.5)'; c.lineWidth = 2; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, 128); c.stroke(); } });
  const bar = (a, b, col, r, P) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 5), toon({ color: col })); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = false; (P || SCN).add(m); return m; };
  const flatM = (col, op) => new THREE.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op });
  // ---------------------------------------------------------------- trench_line
  const trench0 = ENVX.trench_line;
  ENVX.trench_line = function () {
    trench0();
    const V = window.SPVAR || 'day', night = V === 'night', dawn = V === 'dawn11';
    const mud = mudTex(night ? '#2c2a26' : dawn ? '#7a6244' : '#6a5a3e', night ? '#1e1c1a' : '#4a3c28', night ? '#3a362e' : '#8a7652');
    const earth = mudTex(night ? '#3a342c' : '#7a6446', night ? '#26211b' : '#54432c', night ? '#4a4236' : '#9a8460');
    B3(220, 0.05, 36, tx(mud, 40, 6), 0, 0.02, -18, SCN, false);
    B3(220, 0.05, 6, tx(mud, 40, 1), 0, 0.025, 0.5, SCN, false);
    // craters with water
    for (let i = 0; i < 16; i++) { const r = rr(0.8, 2.2), x = rr(-30, 30), z = -rr(3.5, 31); const c = mesh(new THREE.CircleGeometry(r, 18), flatM(night ? 0x14161c : 0x3a2e20, 1), [x, 0.045, z], false); c.rotation.x = -Math.PI / 2; SCN.add(c); const w = mesh(new THREE.CircleGeometry(r * 0.72, 18), flatM(night ? 0x2a3a5a : 0x8fa6b4, 0.8), [x + 0.05, 0.06, z], false); w.rotation.x = -Math.PI / 2; SCN.add(w); const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, 0.14, 6, 20), toon({ map: tx(earth, 3, 1) })); rim.rotation.x = Math.PI / 2; rim.position.set(x, 0.07, z); rim.castShadow = false; SCN.add(rim); }
    // bold zigzag trench cuts: dark floor, timber revetment wall, sandbag parapet, earth mound, duckboards come from the base set
    const bt = bagT(), pk = plankT(), lines = [[-7.5, 1], [-15, -1], [-26, 1]];
    lines.forEach(([z0, ph], li) => { const pts = []; for (let i = -16; i <= 16; i++) pts.push([i * 3.2, z0 + ((i + (ph > 0 ? 0 : 1)) % 2 ? 1.1 : -1.1) * (1 - li * 0.1)]);
      for (let i = 0; i < pts.length - 1; i++) { const [x1, z1] = pts[i], [x2, z2] = pts[i + 1], L = Math.hypot(x2 - x1, z2 - z1), a = Math.atan2(z2 - z1, x2 - x1), mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, nx = Math.sin(a), nz = -Math.cos(a);
        const put = (w, h, d, map, off, y, rep) => { const m = B3(L + (w || 0.3), h, d, map ? tx(map, L / 2.2, rep || 1) : 0x2a2218, mx + nx * off, y, mz + nz * off, SCN, !!map); m.rotation.y = -a; return m; };
        put(0.6, 0.08, 1.15, null, 0, 0.07);
        put(0.2, 1.0, 0.1, pk, -0.62, 0.5, 1);
        put(0.5, 0.6, 0.6, bt, -1.15, 1.25, 1);
        put(0.9, 1.1, 1.2, earth, -1.7, 0.55, 2);
        put(0.2, 0.3, 0.5, earth, 1.15, 0.15, 1);
        if (i % 3 === 0) { const pp = B3(0.14, 1.35, 0.14, 0x5a4026, mx + nx * -0.62, 0.68, mz + nz * -0.62, SCN, false); }
      } });
    // wire entanglements far off (posts + strands), both sides of the field
    for (let row = 0; row < 2; row++) { const z = -38 - row * 7; for (let i = -14; i <= 14; i++) { const x = i * 2.6; Y3(0.05, 0.06, 1.5, 0x4a3a2a, x, 0.75, z, SCN, false, 5); if (i < 14) { for (const y of [0.45, 0.95]) bar([x, y, z], [x + 2.6, y + 0.1, z], 0x23232b, 0.014); const co = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.02, 4, 12), toon({ color: 0x23232b })); co.position.set(x + 1.3, 0.55, z); co.rotation.y = 1.5; co.castShadow = false; SCN.add(co); } } }
    // shell-pocked soft mounds and low drifting mist
    for (let i = 0; i < 16; i++) { const s = spr3(night ? 0x5a6890 : dawn ? 0xf6dcb0 : 0xcfd8cc, night ? 0.2 : 0.3, rr(16, 28), rr(2, 3.4), rr(-34, 34), rr(0.5, 1.2), -rr(3, 32)); const x0 = s.position.x, ph = rnd3() * 6; A3((t) => { s.position.x = x0 + Math.sin(t * 0.08 + ph) * 5 + t * 0.15 % 3; }); }
    if (night) {
      // dark trench silhouette against the flare glow + distant flares drifting down on parachutes (soft light only)
      for (let i = -12; i <= 12; i++) { const x = i * 3.4, h = 0.9 + (i % 3 === 0 ? 0.5 : 0) + (i % 2) * 0.2; const m = mesh(new THREE.BoxGeometry(3.6, h, 0.9), new THREE.MeshBasicMaterial({ color: 0x080a12 }), [x, h / 2, -52 - (i % 2) * 0.8], false); SCN.add(m); if (i % 4 === 0) { const p = mesh(new THREE.BoxGeometry(0.12, 2.2, 0.12), new THREE.MeshBasicMaterial({ color: 0x080a12 }), [x + 1.5, 1.1, -50], false); SCN.add(p); } }
      const gl = spr3(0xffb070, 0.35, 90, 14, 0, 2.6, -84, true); A3((t) => { gl.material.opacity = 0.22 + 0.2 * Math.max(0, Math.sin(t * 0.5)) ; });
      for (let i = 0; i < 3; i++) { const f = spr3(0xfff0c8, 0.8, 5, 5, -22 + i * 19, 10, -66, true), g2 = spr3(0xffd890, 0.25, 26, 26, 0, 10, -66, true), per = 13 + i * 3, ph = i * 4.3; A3((t) => { const u = ((t + ph) % per) / per, k = Math.sin(Math.min(1, u * 1.15) * Math.PI), y = 15 - u * 8; f.position.set(-22 + i * 19 + Math.sin(t * 0.4 + i) * 1.2 + u * 3, y, -66); g2.position.copy(f.position); f.material.opacity = 0.9 * k * (0.85 + 0.15 * Math.sin(t * 17 + i)); g2.material.opacity = 0.3 * k; }); }
      const wm = new THREE.PointLight(0xffc890, 14, 60, 1.6); wm.position.set(0, 9, -30); SCN.add(wm);
    }
  };
  // ---------------------------------------------------------------- harbour: liner scaled to fit behind the quay with its own smoke
  const harbour0 = ENVX.harbour;
  ENVX.harbour = function () {
    const before = new Set(SCN.children); harbour0(); const atl = window.SPVAR === 'atlantic';
    const sg = SCN.children.find((o) => o.isGroup && Math.abs(o.position.y + 0.9) < 0.01 && (Math.abs(o.position.z + 12.5) < 0.01 || Math.abs(o.position.z + 13) < 0.01));
    if (!sg) { console.warn('zz_fix1: liner group not found'); return; }
    const S = 0.42, bx = sg.position.x, bz = -17; sg.scale.setScalar(S); sg.position.z = bz; sg.position.x = atl ? -2 : 1.5;
    SCN.children.forEach((o) => { if (o.isSprite && o.material.color && o.material.color.getHex() === 0x555560) o.visible = false; });
    for (let i = 0; i < 2; i++) { const fx = sg.position.x + (-4 + i * 6) * S, dr = atl ? -3 : 3.5; for (let k = 0; k < 6; k++) { const sp = spr3(0x6a6a74, 0.5, 1.5, 1.5, fx, 5.5, bz); A3((t) => { const u = (((t + k * 1.1) % 6.6) + 6.6) % 6.6 / 6.6; sp.position.set(fx + u * dr, 5.6 + u * 3.2, bz); const s = 1.3 + u * 3.2; sp.scale.set(s, s, 1); sp.material.opacity = 0.62 * Math.sin(Math.min(1, u * 1.25) * Math.PI) * (1 - u * 0.4); }); } }
  };
  // ---------------------------------------------------------------- field hospital: low painted dome + big chandelier visible in wide shots
  const hosp0 = ENVX.field_hospital;
  ENVX.field_hospital = function () {
    hosp0();
    SCN.children.forEach((o) => {
      if (o.isMesh && o.geometry && o.geometry.parameters) { const gp = o.geometry.parameters; if (gp.radius === 10 && gp.thetaLength === 1.2) o.visible = false; if (gp.width === 46 && gp.height === 0.3 && gp.depth === 24) o.visible = false; }
      if (o.isGroup && Math.abs(o.position.y - 7.2) < 0.01 && Math.abs(o.position.z + 1) < 0.01) { o.position.y = 5.2; o.scale.setScalar(1.2); }
      if (o.isSprite && Math.abs(o.position.y - 6.4) < 0.01) o.visible = false;
    });
    SCN.children.forEach((o) => { if (o.isPointLight && Math.abs(o.position.y - 6.4) < 0.01) A3((t) => { o.intensity = 15 * (0.95 + 0.05 * Math.sin(t * 3.3)); }); });
    const gw = spr3(0xffd890, 0.2, 5, 4, 0, 4.4, -1, true);
    const domeT = cv(1024, 256, (c, w, h) => { const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#e8d8a8'); g.addColorStop(0.45, '#c9972e'); g.addColorStop(1, '#2a3a7a'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { c.fillStyle = i % 2 ? 'rgba(160,40,30,.55)' : 'rgba(255,230,140,.45)'; c.fillRect(i * w / 24, 0, w / 24 / 2.2, h); } c.strokeStyle = '#f4d878'; c.lineWidth = 5; for (let r = 1; r < 5; r++) { c.beginPath(); c.moveTo(0, r * h / 5); c.lineTo(w, r * h / 5); c.stroke(); } c.fillStyle = '#fff1b0'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(rnd3() * w, rnd3() * h * 0.5, 2 + rnd3() * 2, 0, 7); c.fill(); } });
    const dome = mesh(new THREE.SphereGeometry(7.5, 40, 18, 0, 6.2832, 0, 1.5708), toon({ map: domeT, side: THREE.BackSide }), [0, 5.7, -1], false); dome.scale.set(1.7, 0.7, 1.0); SCN.add(dome);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.18, 8, 48), toon({ color: 0xe8c35a })); rim.rotation.x = Math.PI / 2; rim.scale.set(1.7, 1.0, 1.0); rim.position.set(0, 5.7, -1); rim.scale.y = 1; SCN.add(rim); rim.scale.set(1.7, 1, 1); rim.rotation.z = 0;
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, p = S3(0.22, 0xffe9a8, Math.cos(a) * 12.7, 5.45, -1 + Math.sin(a) * 7.5, SCN, false); }
    // second row of beds (receding row against the far wall) so the ward reads as long rows
    [-13.5, -10.0, -6.5, 6.5, 10.0, 13.5].forEach((x, i) => bed3(x, -4.5, [0x9ab8a0, 0xa8b8d0, 0x7f9fc9][i % 3]));
    for (const x of [-15.5, 15.5]) for (let k = 0; k < 3; k++) { const b = bed3(x, 0.3 + k * 1.9, 0xa8b8d0); }
  };
})();
