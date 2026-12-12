// WW fix pass 3 (loads after zz_fix1/2): map_room lamps out of faces, harbour smoke inside the frame, brighter night trench.
(function () {
  const mr0 = ENVX.map_room;
  if (mr0) ENVX.map_room = function () {
    mr0(); const WM = window.WW_MAP || { x: 0, z: 2.0, w: 6.8 };
    SCN.children.forEach((o) => {
      if (o.isGroup && Math.abs(o.position.y - 0.92) < 0.01 && Math.abs(o.position.z - (WM.z + 0.7)) < 0.01 && o.children.length === 3) { const s = Math.sign(o.position.x - WM.x) || 1; o.position.set(WM.x + s * (WM.w / 2 + 0.1), 0.92, WM.z - 0.75); o.scale.setScalar(0.55); }
      if (o.isSprite && Math.abs(o.position.y - 1.4) < 0.01 && Math.abs(o.position.z - (WM.z + 0.75)) < 0.01) { const s = Math.sign(o.position.x - WM.x) || 1; o.position.set(WM.x + s * (WM.w / 2 + 0.1), 1.2, WM.z - 0.75); o.scale.multiplyScalar(0.6); }
    });
  };
  const h0 = ENVX.harbour;
  if (h0) ENVX.harbour = function () {
    h0(); const atl = window.SPVAR === 'atlantic', sg = SCN.children.find((o) => o.isGroup && Math.abs(o.scale.x - 0.42) < 0.001 && o.position.y < 0);
    if (!sg) return; const bz = sg.position.z;
    SCN.children.forEach((o) => { if (o.isSprite && o.material.color && o.material.color.getHex() === 0x6a6a74) o.visible = false; });
    for (let i = 0; i < 2; i++) { const fx = sg.position.x + (-4 + i * 6) * 0.42, dr = atl ? -2.2 : 2.2; for (let k = 0; k < 6; k++) { const sp = spr3(0x6a6a74, 0.5, 1.0, 1.0, fx, 4.2, bz + 0.2); A3((t) => { const u = (((t + k * 1.1) % 6.6) + 6.6) % 6.6 / 6.6; sp.position.set(fx + u * dr, 4.4 + u * 1.7, bz + 0.2); const s = 0.9 + u * 2.0; sp.scale.set(s, s, 1); sp.material.opacity = 0.6 * Math.sin(Math.min(1, u * 1.25) * Math.PI) * (1 - u * 0.4); }); } }
  };
  const t0 = ENVX.trench_line;
  if (t0) ENVX.trench_line = function () {
    t0(); if (window.SPVAR !== 'night') return;
    SCN.add(new THREE.HemisphereLight(0x9aaae6, 0x5a6a7a, 1.9)); const f = new THREE.DirectionalLight(0xc0ccff, 1.3); f.position.set(3, 9, 12); SCN.add(f);
  };
})();
