// WW fix (faces task 4): readable faces. Caps/hair lifted off brows, dark skins lighter + emissive lift, soft skin underlay on dark faces.
(function () {
  const lum = (h) => { const c = new THREE.Color(h); return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; };
  const LO = new THREE.Color(0x7b4a2d), HI = new THREE.Color(0x8a5a3b);
  const fixSkin = (o) => { if (!o || o._skinFixed || o.skin === undefined) return o; const l = lum(o.skin); if (l < 0.37) { const t = Math.min(1, Math.max(0, (l - 0.07) / 0.2)); o.skin = LO.clone().lerp(HI, t).getHex(); } o._skinFixed = 1; return o; };
  const sph = (m, r, minT, maxT) => { const p = m.geometry && m.geometry.type === 'SphereGeometry' && m.geometry.parameters; return p && Math.abs(p.radius - r) < 1e-4 && p.thetaLength > minT && p.thetaLength < maxT; };
  const mc0 = makeChar;
  makeChar = function (o) {
    fixSkin(o);
    const P = mc0(o), L = lum(o.skin), dark = L < 0.4, sm = pcol(o.skin), sc = new THREE.Color(o.skin);
    P.root.traverse((m) => {
      if (!m.isMesh) return;
      if (m.material && m.material.map === sm && m.material.isMeshToonMaterial) m.material.emissive = sc.clone().multiplyScalar(dark ? 0.3 : 0.1);
      if (sph(m, 0.184, 1.1, 1.4)) m.geometry = new THREE.SphereGeometry(0.184, 20, 14, 0, 6.3, 0, 1.14);
      else if (sph(m, 0.185, 1.5, 2)) m.geometry = new THREE.SphereGeometry(0.185, 20, 14, 0, 6.3, 0, 1.2);
      else if (sph(m, 0.182, 1.5, 2)) m.geometry = new THREE.SphereGeometry(0.182, 20, 14, 0, 6.3, 0, 1.2);
      const gp = m.geometry && m.geometry.parameters;
      if (gp && m.geometry.type === 'SphereGeometry' && gp.radius === 0.1 && Math.abs(m.position.y - 0.128) < 1e-4) m.position.y = 0.142;
      if (gp && m.geometry.type === 'SphereGeometry' && gp.radius === 0.06 && Math.abs(m.position.y - 0.105) < 1e-4) m.position.y = 0.128;
      if (gp && m.geometry.type === 'BoxGeometry' && Math.abs(gp.width - 0.26) < 1e-4 && Math.abs(gp.height - 0.025) < 1e-4) { m.position.y = 0.112; m.position.z = 0.165; m.rotation.x = -0.28; }
    });
    return P;
  };
  const df0 = drawFace;
  drawFace = function (P, open, round, brow, blink, smile, look) {
    df0(P, open, round, brow, blink, smile, look);
    if (lum(P.o.skin) > 0.4) return;
    const c = P.faceC.getContext('2d'), sc = new THREE.Color(P.o.skin).multiplyScalar(1.1), r = Math.round(sc.r * 255), gg = Math.round(sc.g * 255), b = Math.round(sc.b * 255);
    c.save(); c.globalCompositeOperation = 'destination-over';
    const g = c.createRadialGradient(128, 118, 20, 128, 118, 118);
    g.addColorStop(0, 'rgba(' + r + ',' + gg + ',' + b + ',0.7)'); g.addColorStop(0.7, 'rgba(' + r + ',' + gg + ',' + b + ',0.5)'); g.addColorStop(1, 'rgba(' + r + ',' + gg + ',' + b + ',0)');
    c.fillStyle = g; c.fillRect(0, 60, 256, 190); c.restore(); P.faceT.needsUpdate = true;
  };
})();
