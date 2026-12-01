// WW fix pass 4: walkers always face their direction of travel (no backwards walking / moonwalking), smooth turns at path ends.
// Generic: every ANIM function that calls walkPose is sampled at nearby times; facing is corrected from the real velocity, leg phase forced to advance with distance walked.
(function () {
  const REC = new Map(); const _wp = walkPose;
  window.WALKALL = new Set();
  walkPose = function (P, d, sc, ph) { WALKALL.add(P); if (sc === undefined) sc = 1; if (ph === undefined) ph = 0; REC.set(P, { d, sc, ph }); return _wp(P, d, sc, ph); };
  const V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  const rootOf = (P) => P.root || P.g;
  const wpos = (r) => { r.updateWorldMatrix(true, false); r.getWorldPosition(V); return [V.x, V.z]; };
  const wyaw = (r) => { r.updateWorldMatrix(true, false); r.getWorldQuaternion(Q); E.setFromQuaternion(Q, 'YXZ'); return E.y; };
  const angd = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  const SM = [-0.4, -0.2, 0, 0.2, 0.4];
  window.WALKFIX = { fixed: 0, yaw: 0, rev: 0 };
  function wrap(f) {
    const g = function (t) {
      REC.clear(); f(t); if (!REC.size) return;
      const items = [...REC.keys()].filter((P) => rootOf(P));
      if (!items.length) return;
      const st = new Map(items.map((P) => [P, { p: [], d: [], rec0: Object.assign({}, REC.get(P)), yaw0: wyaw(rootOf(P)), loc0: rootOf(P).rotation.y }]));
      for (const s of SM) { REC.clear(); f(t + s + 0.0001); for (const P of items) { const r = REC.get(P); st.get(P).p.push(wpos(rootOf(P))); st.get(P).d.push(r ? r.d : null); } }
      REC.clear(); f(t);
      for (const P of items) {
        const S = st.get(P), root = rootOf(P), segs = [];
        for (let k = 0; k < 4; k++) { const dx = S.p[k + 1][0] - S.p[k][0], dz = S.p[k + 1][1] - S.p[k][1], L = Math.hypot(dx, dz); segs.push(L > 1e-4 ? [dx / L, dz / L] : null); }
        const cur = segs[1] || segs[2]; if (!cur) continue;
        const avg = [0, 0]; segs.forEach((u) => { if (u) { avg[0] += u[0]; avg[1] += u[1]; } });
        const al = Math.hypot(avg[0], avg[1]) / segs.filter(Boolean).length;
        const yv = Math.atan2(cur[0], cur[1]);
        let yaw = S.yaw0, bad = Math.abs(angd(S.yaw0, yv)) > 1.3;
        if (!bad && al > 0.9) { /* ok */ } else if (!bad && al <= 0.9) { const ys = al > 0.2 ? Math.atan2(avg[0], avg[1]) : Math.atan2((segs[3] || cur)[0], (segs[3] || cur)[1]); if (Math.abs(angd(S.yaw0, ys)) > 0.35) { bad = true; yaw = ys; } }
        if (bad && yaw === S.yaw0) yaw = al > 0.2 ? Math.atan2(avg[0], avg[1]) : yv;
        if (bad) { root.rotation.y = S.loc0 + angd(yaw, S.yaw0); WALKFIX.fixed++; WALKFIX.yaw++; }
        const d0 = S.d[2], d1 = S.d[3];
        if (d0 != null && d1 != null && d1 - d0 < -1e-4) { const r0 = S.rec0; _wp(P, -r0.d, r0.sc, -r0.ph); WALKFIX.fixed++; WALKFIX.rev++; }
      }
    };
    g.__w = 1; return g;
  }
  const old = window.draw3d;
  window.draw3d = (t) => { if (SCN && ANIM.list) for (let i = 0; i < ANIM.list.length; i++) if (!ANIM.list[i].__w) ANIM.list[i] = wrap(ANIM.list[i]); old(t); };
})();

// ---- umbrellas: canopy ~0.35 m ABOVE the head, shaft at the hand beside the body, arm holds it; nothing near the face
(function () {
  window.umbrellaOn = function (P, col, o) {
    o = o || {}; const root = P.root, side = o.side ?? 0, A = P.arms[side], s = A.s ?? (side ? 1 : -1);
    root.updateMatrixWorld(true); const hb = new THREE.Box3().setFromObject(P.head);
    const sc = root.scale.x || 1, headTop = Math.max(1.85, (hb.max.y - root.position.y) / sc); // local head top
    const U = new THREE.Group(); U.name = 'umbrella';
    const hx = s * 0.36 * (o.x || 1), hz = 0.12;   // hand: beside the body, slightly forward
    const top = headTop + 0.36;
    const can = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.2, 16, 1, true), toon({ color: col, side: THREE.DoubleSide })); can.position.set(0, 0.1, 0); U.add(can); // apex up, open side down
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.012, 5, 20), toon({ color: 0x1a1a1a })); rim.rotation.x = Math.PI / 2; rim.position.y = 0; U.add(rim);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.1, 5), toon({ color: 0x1a1a1a })); tip.position.y = 0.24; U.add(tip);
    const hLen = top - 1.05, sh = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, hLen, 5), toon({ color: 0x2a2018 })); sh.position.y = -hLen / 2; U.add(sh);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 5, 8, Math.PI), toon({ color: 0x2a2018 })); hd.position.set(0.05 * Math.sign(hx), -hLen, 0); hd.rotation.z = Math.PI; U.add(hd);
    U.position.set(hx, top, hz); U.rotation.z = -Math.sign(hx) * 0.05; root.add(U);
    P.umb = { g: U, side, hx, hz }; P.umbPose = () => { // arm up and out to the shaft (call after walkPose / stand)
      const a = P.arms[side]; a.sh.rotation.x = -0.35; a.sh.rotation.z = (a.s ?? s) * 0.55 * (o.arm || 1); a.el.rotation.x = -1.75; };
    return U; };
  const _it = ENVX.italy_camp;
  ENVX.italy_camp = function () {
    _it.apply(this, arguments);
    const cols = [0x20242c, 0x3a4a3a, 0x2a2e38];
    for (let i = 0; i < 3; i++) {
      const P = folk(1700 + i, { top: [0x6b6a4a, 0x7a7656, 0x5f6248][i], legsCol: 0x55553c, kind: i === 1 ? 'cap' : 'short', skin: [0xd9a074, 0xc68e63, 0xf4d3bc][i] }); SCN.add(P.root); umbrellaOn(P, cols[i], { side: i % 2 });
      const z = [-2.7, -3.15, -2.95][i], x0 = [-6, 4, 14][i], v = (i === 1 ? -1 : 1) * (0.55 + 0.1 * i);
      A3((t) => { const x = (((x0 + v * t + 30) % 60) + 60) % 60 - 30; P.root.position.set(x, 0.02, z); P.root.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2; walkPose(P, Math.abs(v) * t + i, 1, i); P.umbPose(); P.head.rotation.y = 0; });
    }
  };
})();
