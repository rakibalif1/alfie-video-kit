// WW2 cast (task 13). Loaded after cast_ww.js (alphabetical). Looks go in C3; extra costume options are built by a wrapper around wwProps.
// New options: build [sx, sz] (torso/limb thickness: <1 thin, >1 stout), bowtie hex, tooth hex (small toothbrush moustache), fringe hex (hair only at the sides, bald top),
//   helmet hex (flat WW2 steel helmet, no badge), patches [hex,...] (patched cloth), plus everything from cast_ww.js (stache, slouch, turban, cap, glasses, stub, puttee, bareFeet, shorts...).
// RULES: no insignia, no armbands, no symbols anywhere; no cigars, no weapons. Real people are simple stylised figures (name label from window.NAMES).
(function () {
  const _wp = wwProps;
  wwProps = function (P, o) {
    _wp(P, o);
    const H = P.head, T = P.torso, add = (g, m, p, sh) => mesh(g, m, p, sh === undefined ? false : sh);
    if (o.build) { const [sx, sz] = o.build, lx = sx < 1 ? 0.9 : 1.08; T.scale.set(sx, 1, sz); P.neck.scale.set(1 / sx, 1, 1 / sz); P.legs.forEach((L) => L.hp.scale.set(lx, 1, lx)); }
    if (o.bowtie) { const c = wwCol(o.bowtie); T.add(add(new THREE.BoxGeometry(0.05, 0.05, 0.04), c, [-0.05, 0.6, 0.15])); T.add(add(new THREE.BoxGeometry(0.05, 0.05, 0.04), c, [0.05, 0.6, 0.15])); T.add(add(new THREE.BoxGeometry(0.025, 0.035, 0.045), c, [0, 0.6, 0.155])); }
    if (o.tooth) { H.add(add(new THREE.BoxGeometry(0.05, 0.02, 0.03), wwCol(o.tooth), [0, -0.045, 0.16])); }
    if (o.fringe) { const c = wwCol(o.fringe); for (const s of [-1, 1]) { const f = add(new THREE.SphereGeometry(0.07, 10, 8), c, [s * 0.15, 0.0, -0.06]); f.scale.set(0.7, 1.1, 1.0); H.add(f); } H.add(add(new THREE.SphereGeometry(0.1, 10, 8), c, [0, -0.03, -0.14])); }
    if (o.helmet) { const c = wwCol(o.helmet); const d = add(new THREE.SphereGeometry(0.2, 18, 12, 0, 6.3, 0, 1.4), c, [0, 0.05, -0.005], true); d.scale.set(1.05, 0.85, 1.12); H.add(d); const br = add(new THREE.CylinderGeometry(0.255, 0.255, 0.012, 22), c, [0, 0.075, 0.0], true); br.scale.set(1, 1, 1.1); H.add(br); }
    // ---- shaped geometry (replaces flat rectangles) ----
    const TP = [[0.172, 0.06], [0.168, 0.22], [0.18, 0.4], [0.2, 0.5], [0.185, 0.58], [0.12, 0.62]], rAt = (y) => { for (let i = 0; i < TP.length - 1; i++) if (y <= TP[i + 1][1]) { const u = (y - TP[i][1]) / (TP[i + 1][1] - TP[i][1]); return TP[i][0] + (TP[i + 1][0] - TP[i][0]) * Math.max(0, u); } return TP[TP.length - 1][0]; };
    if (o.front) { // waistcoat / shirt / tie painted on a lathe panel that follows the torso curve (slightly larger than the torso), V neck, buttons, optional watch chain
      const f = o.front, N = 14, pts = []; for (let i = 0; i < N; i++) { const y = 0.05 + (0.57 - 0.05) * i / (N - 1); pts.push(new THREE.Vector2(rAt(y) + 0.013, y)); }
      const tex = cv(128, 128, (c, w, h) => { const X = (u) => u * w, Y = (v) => (1 - v) * h, hx = (k) => '#' + new THREE.Color(k).getHexString(); // v: 0 bottom (y .05) .. 1 top (y .57)
        if (f.vest) { c.fillStyle = hx(f.vest); c.beginPath(); c.moveTo(X(0.13), Y(0.02)); c.lineTo(X(0.87), Y(0.02)); c.lineTo(X(0.9), Y(0.99)); c.lineTo(X(0.72), Y(0.99)); c.lineTo(X(0.5), Y(0.55)); c.lineTo(X(0.28), Y(0.99)); c.lineTo(X(0.1), Y(0.99)); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.stroke(); }
        c.fillStyle = hx(f.shirt || 0xf0ece0); c.beginPath(); c.moveTo(X(0.5), Y(f.vest ? 0.55 : 0.5)); c.lineTo(X(0.7), Y(1.0)); c.lineTo(X(0.3), Y(1.0)); c.closePath(); c.fill();
        if (f.tie) { c.fillStyle = hx(f.tie); c.beginPath(); c.moveTo(X(0.475), Y(1.0)); c.lineTo(X(0.525), Y(1.0)); c.lineTo(X(0.545), Y(0.78)); c.lineTo(X(0.5), Y(0.6)); c.lineTo(X(0.455), Y(0.78)); c.closePath(); c.fill(); }
        if (f.buttons) { c.fillStyle = hx(f.buttons); for (let i = 0; i < (f.vest ? 4 : 5); i++) { c.beginPath(); c.arc(X(0.5), Y((f.vest ? 0.46 : 0.9) - i * (f.vest ? 0.11 : 0.17)), 2.6, 0, 7); c.fill(); } }
        if (f.chain) { c.strokeStyle = hx(f.chain); c.lineWidth = 2.2; c.beginPath(); c.moveTo(X(0.5), Y(0.35)); c.quadraticCurveTo(X(0.62), Y(0.22), X(0.74), Y(0.3)); c.stroke(); c.fillStyle = hx(f.chain); c.beginPath(); c.arc(X(0.74), Y(0.3), 3, 0, 7); c.fill(); } }, false);
      const pn = add(new THREE.LatheGeometry(pts, 20, -0.8, 1.6), toon({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), [0, 0, 0]); pn.scale.set(1.18, 1, 0.82); T.add(pn);
      for (const s of [-1, 1]) { const cl = add(new THREE.BoxGeometry(0.075, 0.05, 0.022), wwCol(f.shirt || 0xf0ece0), [s * 0.05, 0.6, 0.138]); cl.rotation.z = s * 0.55; cl.rotation.x = -0.25; T.add(cl); } }
    if (o.apron2) { const g = new THREE.Group(), hx = (k) => '#' + new THREE.Color(k).getHexString(), col = o.apron2, tx = cv(128, 64, (c, w, h) => { c.fillStyle = hx(col); c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 3) { c.fillStyle = 'rgba(0,0,0,' + (0.07 + 0.07 * Math.sin(x * 0.55)) + ')'; c.fillRect(x, 0, 2, h); } c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, h - 5, w, 5); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 0, w, 3); }, false);
      const ap = add(new THREE.CylinderGeometry(0.208, 0.268, 0.6, 22, 1, true, -1.05, 2.1), toon({ map: tx, side: THREE.DoubleSide }), [0, -0.26, 0]); ap.scale.set(1.1, 1, 0.9); g.add(ap);
      const bd = add(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 18, 1, true), wwCol(col), [0, 0.035, 0]); bd.scale.set(1.12, 1, 0.92); g.add(bd); for (const s of [-1, 1]) { const t = add(new THREE.CapsuleGeometry(0.014, 0.16, 3, 6), wwCol(col), [s * 0.05, -0.08, -0.215]); t.rotation.z = s * 0.2; g.add(t); } g.add(add(new THREE.SphereGeometry(0.03, 8, 6), wwCol(col), [0, 0.035, -0.205]));
      g.position.set(0, 0.0, 0); P.hips.add(g); P.apron = g; }
    if (o.scarf) { const [c1, c2] = o.scarf, hx = (k) => '#' + new THREE.Color(k).getHexString(), tx = cv(128, 128, (c, w, h) => { c.fillStyle = hx(c1); c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = (i * 47) % w, y = (i * 29) % h; c.fillStyle = hx(c2); for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + 5 * Math.cos(k * 1.256), y + 5 * Math.sin(k * 1.256), 2.6, 0, 7); c.fill(); } c.fillStyle = '#e8c15a'; c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); } }, false), sm = toon({ map: tx });
      const dm = add(new THREE.SphereGeometry(0.192, 22, 16, 0, 6.3, 0, 1.55), sm, [0, 0.025, -0.02], true); dm.scale.set(1.0, 1.02, 1.04); H.add(dm); const bk = add(new THREE.SphereGeometry(0.15, 16, 12), sm, [0, -0.045, -0.085], true); bk.scale.set(1.0, 0.95, 0.85); H.add(bk);
      const kn = add(new THREE.SphereGeometry(0.055, 10, 8), sm, [0, -0.07, -0.21]); H.add(kn); for (const s of [-1, 1]) { const t = add(new THREE.CapsuleGeometry(0.03, 0.12, 3, 6), sm, [s * 0.045, -0.15, -0.225]); t.rotation.z = s * 0.35; t.rotation.x = 0.2; H.add(t); }
      const fr = add(new THREE.SphereGeometry(0.07, 10, 8), wwCol(o.hair || 0xb8b8b8), [0.02, 0.105, 0.14]); fr.scale.set(1.6, 0.4, 0.6); H.add(fr); }
    if (o.peakcap) { const [cc, bc] = o.peakcap, c = wwCol(cc); const cr = add(new THREE.CylinderGeometry(0.2, 0.185, 0.14, 20), c, [0, 0.145, -0.005], true); cr.scale.set(1.05, 1, 1.1); H.add(cr); const tp = add(new THREE.CylinderGeometry(0.222, 0.2, 0.03, 20), c, [0, 0.225, 0.005], true); tp.scale.set(1.05, 1, 1.1); H.add(tp); const bn = add(new THREE.CylinderGeometry(0.205, 0.205, 0.04, 20), wwCol(bc), [0, 0.095, -0.005]); bn.scale.set(1.05, 1, 1.1); H.add(bn); const vs = add(new THREE.BoxGeometry(0.25, 0.012, 0.11), wwCol(bc), [0, 0.085, 0.21]); vs.rotation.x = 0.18; H.add(vs); }
    if (o.lock) { const l = add(new THREE.SphereGeometry(0.075, 10, 8), wwCol(o.lock), [0.045, 0.135, 0.12]); l.scale.set(1.7, 0.33, 0.6); l.rotation.z = -0.4; H.add(l); }
    if (o.bushy) { const c = wwCol(o.bushy); H.add(add(new THREE.BoxGeometry(0.17, 0.04, 0.035), c, [0, -0.05, 0.158])); for (const s of [-1, 1]) { const e = add(new THREE.CapsuleGeometry(0.02, 0.06, 3, 6), c, [s * 0.09, -0.075, 0.15]); e.rotation.z = s * 0.5; H.add(e); } }
    if (o.glasses3d) { const c = wwCol(o.glasses3d); for (const s of [-1, 1]) { const r = add(new THREE.TorusGeometry(0.058, 0.011, 8, 22), c, [s * 0.056, 0.02, 0.2]); H.add(r); } H.add(add(new THREE.BoxGeometry(0.03, 0.01, 0.01), c, [0, 0.03, 0.207])); for (const s of [-1, 1]) { const a = add(new THREE.BoxGeometry(0.01, 0.01, 0.14), c, [s * 0.113, 0.03, 0.14]); H.add(a); } }
    if (o.patches) o.patches.forEach((c, i) => { const m = wwCol(c), a = i % 3; if (a === 0) T.add(add(new THREE.BoxGeometry(0.09, 0.08, 0.012), m, [0.08 - i * 0.03, 0.25 + i * 0.02, 0.185])); else if (a === 1) { const k = P.legs[i % 2].hp; k.add(add(new THREE.BoxGeometry(0.1, 0.1, 0.012), m, [0, -0.3, 0.075])); } else P.arms[i % 2].el.add(add(new THREE.BoxGeometry(0.075, 0.07, 0.012), m, [0, -0.1, 0.055])); });
  };
  const KH = 0xb9a86a, KHL = 0xa89a5e, PU = 0x7a6a3a, BOOT = 0x2a1e14, GREY = 0x6e6e72;
  Object.assign(C3, {
    nakamura: { skin: 0x9a6c48, hs: 'short', hair: 0x9a9a9a, stub: 1, top: 0x8a7a58, barearms: 0, legs: 0x6a5a40, shorts: 1, bareFeet: 1, build: [0.86, 0.9], patches: [0x6a5a3a, 0x9a8a62, 0x7a6a48], lip: '#6a3a2a' },
    nakamura_young: { skin: 0x9a6c48, hs: 'short', hair: 0x14100e, top: KH, pockets: 1, belt: 0x5a3a1e, legs: KHL, puttee: PU, shoe: BOOT, cap: [0xb0a068, 0x8a7a48], build: [0.94, 0.95], lip: '#6a3a2a' },
    yokoi: { skin: 0xd0a074, hs: 'short', hair: 0x3a3a3a, stub: 1, top: 0xa8985a, barearms: 1, long: [0x9a8a5a, 0.55], belt: 0x6a5a38, legs: 0xc09a70, bareFeet: 1, build: [0.84, 0.88], patches: [0x8a7a4a, 0xb8a872], lip: '#8a4a3a' },
    onoda: { skin: 0xd9a074, hs: 'short', hair: 0x1a1612, stub: 1, top: 0x8a8f66, pockets: 1, belt: 0x4a3a22, legs: 0x6a6f4a, puttee: 0x6a5a3a, shoe: BOOT, cap: [0x8a8f66, 0x6a6f4a], build: [0.88, 0.92], patches: [0x6a6f4a, 0x9a9a76, 0x6a6f4a, 0x7a7f58, 0x9a9a76], lip: '#8a4a3a' },
    hirohito: { skin: 0xe0b48a, hs: 'short', hair: 0x14100e, glasses3d: 0x14101c, tooth: 0x14100e, top: 0x1c1c26, front: { shirt: 0xf0ece0, tie: 0x2a2a3a, buttons: 0x14101c }, legs: 0x23232e, shoe: 0x14101c, build: [0.92, 0.95], lip: '#a05a4a' },
    churchill: { skin: 0xf0c4a8, hs: 'none', fringe: 0xc8c0b0, top: 0x1a1c2c, front: { vest: 0x3a3a4a, shirt: 0xf4f0e4, buttons: 0xd4a017, chain: 0xd4a017 }, bowtie: 0x2a3f8a, legs: 0x23232e, shoe: 0x14101c, build: [1.3, 1.3], rimWarm: 0xffb060, lip: '#b5605a' },
    churchill_bowler: { skin: 0xf0c4a8, hs: 'none', fringe: 0xc8c0b0, top: 0x1a1c2c, front: { vest: 0x3a3a4a, shirt: 0xf4f0e4, buttons: 0xd4a017, chain: 0xd4a017 }, bowtie: 0x2a3f8a, legs: 0x23232e, shoe: 0x14101c, build: [1.3, 1.3], bowler: 0x15151a, rimWarm: 0xffb060, lip: '#b5605a' },
    stalin: { skin: 0xd9a07a, hs: 'short', hair: 0x8e8e8a, bushy: 0x5a5650, top: 0xd0c6a2, pockets: 1, belt: 0x5a4a2a, legs: 0x9a9070, shoe: 0x2a1e14, build: [1.02, 1.0], lip: '#8a4a3a' },
    hitler: { skin: 0xe8d4c4, hs: 'short', hair: 0x4a3020, lock: 0x4a3020, tooth: 0x1a1210, top: 0x5a6658, pockets: 1, belt: 0x1c1c1e, legs: 0x464e52, shoe: 0x14101c, build: [0.95, 0.95], lip: '#a8645a' },
    jodl: { skin: 0xe0b898, hs: 'none', fringe: 0x9a9a9a, peakcap: [0x4a4e4a, 0x14141a], top: 0x4a4e4c, pockets: 1, belt: 0x1c1c1e, legs: 0x3a3e3c, shoe: 0x14101c, build: [1.05, 1.02], lip: '#a05a4a' },
    ulric_cross: { skin: 0x6a4128, hs: 'short', hair: 0x0d0b0b, cap: [0x4e5c70, 0x2a3140], top: 0x56657a, front: { shirt: 0xdde6ee, tie: 0x1a2236, buttons: 0xd4a017 }, belt: 0x2a3140, legs: 0x4e5c70, shoe: 0x14101c, lip: '#6a2a22' },
    kwame: { skin: 0x4a2e1c, hs: 'short', hair: 0x0d0b0b, slouch: [0xa8985a, 0x5a3a22], top: 0xb0a068, pockets: 1, belt: 0x5a3a1e, legs: KHL, shorts: 1, shoe: BOOT, lip: '#6a2a22' },
    kwame_1948: { skin: 0x4a2e1c, hs: 'short', hair: 0x8a8a8a, stub: 1, top: 0x9a9272, pockets: 1, belt: 0x4a3320, legs: 0x8a8460, shorts: 1, bareFeet: 1, build: [0.9, 0.92], lip: '#6a2a22' },
    lepage: { skin: 0xf0cfb4, hs: 'none', hair: 0xb8b8b8, scarf: [0xe8d8b8, 0x5a78b0], top: 0x6a7a5a, pockets: 1, apron2: 0xe8e0d0, long: [0x4a4a5a, 0.9], legs: 0x4a4a5a, shoe: 0x4a3322, build: [0.96, 1.0], lip: '#b5545f' },
    west_african_soldier: { skin: 0x3a2418, hs: 'short', hair: 0x0d0b0b, cap: [0xb0a068, 0x8a7a48], top: KH, pockets: 1, belt: 0x4a3320, legs: KHL, shorts: 1, shoe: BOOT, lip: '#5a2018' },
    indian_soldier_ww2: { skin: 0xa8734a, hs: 'none', hair: 0x14100e, turban: { col: 0xb4a468 }, stache: 0x14100e, top: KH, pockets: 1, belt: 0x5a3a1e, legs: KHL, puttee: PU, shoe: BOOT, lip: '#7a3a2a' },
    gurkha_soldier: { skin: 0xd6a578, hs: 'short', hair: 0x0d0b0b, slouch: [0xb0a068, 0x2a4a2a], top: 0x6a7a4a, pockets: 1, belt: 0x3a2a1a, legs: 0x6a7a4a, puttee: 0x4a5a34, shoe: BOOT, lip: '#8a4a3a' },
    british_soldier_ww2: { skin: 0xf0cfb4, hs: 'short', hair: 0x6b4423, helmet: 0x5a6a3a, top: 0x7a6e44, pockets: 1, belt: 0x5a4a2a, legs: 0x7a6e44, puttee: 0x5a5a3a, shoe: BOOT, lip: '#b5605a' },
    japanese_civilian_1945: { skin: 0xe0b48a, hs: 'short', hair: 0x14100e, top: 0xcfc8b0, legs: 0x4a5048, shoe: 0x3a2a1a, build: [0.92, 0.95], lip: '#a05a4a' },
    accra_crowd: { skin: 0x5a3a26, hs: 'none', gele: [0x2a9d8f, 0xf4a261], long: [0x7a2a2a, 1.0], pattern: 1, legs: 0x7a2a2a, lip: '#6a2a22' },
    accra_man: { skin: 0x6e4529, hs: 'none', cap: [0x8b5e34, 0xf2c200], long: [0x1b4332, 1.0], kente: [0xf2c200, 0xd62828, 0x2a9d8f], legs: 0x1b4332, lip: '#6a2a22' },
  });
  // per-character warm rim (emissive lift while speaking): o.rimWarm = hex. Materials are per character, base emissive is remembered.
  const _ps = pose;
  pose = function (k, t) { _ps(k, t); const P = CHARS[k]; if (!P || !P.o || !P.o.rimWarm) return;
    if (!P.__rm) { P.__rm = []; const seen = new Set(); P.root.traverse((m) => { const mt = m.material; if (m.isMesh && mt && mt.isMeshToonMaterial && mt.emissive && !seen.has(mt)) { seen.add(mt); P.__rm.push([mt, mt.emissive.clone()]); } }); P.__rc = new THREE.Color(P.o.rimWarm); }
    const sp = LINES.find((l) => KEY3[l.who] === k && t >= l.start - 0.1 && t <= l.start + l.dur + 0.2), w = sp ? Math.min(1, Math.min(t - sp.start + 0.1, sp.start + sp.dur + 0.2 - t) / 0.3) : 0, kk = 0.025 + 0.06 * Math.max(0, w); // always a little warm, more while speaking
    P.__rm.forEach(([mt, b]) => { mt.emissive.copy(b); mt.emissive.r += P.__rc.r * kk; mt.emissive.g += P.__rc.g * kk; mt.emissive.b += P.__rc.b * kk; }); };
  window.NAMES = Object.assign({
    nakamura: 'TERUO NAKAMURA', nakamura_young: 'TERUO NAKAMURA', yokoi: 'SHOICHI YOKOI', onoda: 'HIROO ONODA', hirohito: 'EMPEROR HIROHITO', churchill: 'CHURCHILL', churchill_bowler: 'CHURCHILL', stalin: 'STALIN', hitler: 'HITLER', jodl: 'GEN. JODL',
    ulric_cross: 'ULRIC CROSS', kwame: 'KWAME', kwame_1948: 'KWAME', lepage: 'MRS LE PAGE', west_african_soldier: 'SOLDIER', indian_soldier_ww2: 'SOLDIER', gurkha_soldier: 'GURKHA', british_soldier_ww2: 'SOLDIER', japanese_civilian_1945: 'VILLAGER', accra_crowd: 'ACCRA', accra_man: 'ACCRA',
  }, window.NAMES || {});
})();
