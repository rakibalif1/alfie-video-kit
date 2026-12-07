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
    if (o.patches) o.patches.forEach((c, i) => { const m = wwCol(c), a = i % 3; if (a === 0) T.add(add(new THREE.BoxGeometry(0.09, 0.08, 0.012), m, [0.08 - i * 0.03, 0.25 + i * 0.02, 0.185])); else if (a === 1) { const k = P.legs[i % 2].hp; k.add(add(new THREE.BoxGeometry(0.1, 0.1, 0.012), m, [0, -0.3, 0.075])); } else P.arms[i % 2].el.add(add(new THREE.BoxGeometry(0.075, 0.07, 0.012), m, [0, -0.1, 0.055])); });
  };
  const KH = 0xb9a86a, KHL = 0xa89a5e, PU = 0x7a6a3a, BOOT = 0x2a1e14, GREY = 0x6e6e72;
  Object.assign(C3, {
    nakamura: { skin: 0x9a6c48, hs: 'short', hair: 0x9a9a9a, stub: 1, top: 0x8a7a58, barearms: 0, legs: 0x6a5a40, shorts: 1, bareFeet: 1, build: [0.86, 0.9], patches: [0x6a5a3a, 0x9a8a62, 0x7a6a48], lip: '#6a3a2a' },
    nakamura_young: { skin: 0x9a6c48, hs: 'short', hair: 0x14100e, top: KH, pockets: 1, belt: 0x5a3a1e, legs: KHL, puttee: PU, shoe: BOOT, cap: [0xb0a068, 0x8a7a48], build: [0.94, 0.95], lip: '#6a3a2a' },
    yokoi: { skin: 0xd0a074, hs: 'short', hair: 0x3a3a3a, stub: 1, top: 0xa8985a, barearms: 1, long: [0x9a8a5a, 0.55], belt: 0x6a5a38, legs: 0xc09a70, bareFeet: 1, build: [0.84, 0.88], patches: [0x8a7a4a, 0xb8a872], lip: '#8a4a3a' },
    onoda: { skin: 0xd9a074, hs: 'short', hair: 0x1a1612, stub: 1, top: 0x8a8f66, pockets: 1, belt: 0x4a3a22, legs: 0x6a6f4a, puttee: 0x6a5a3a, shoe: BOOT, cap: [0x8a8f66, 0x6a6f4a], build: [0.88, 0.92], patches: [0x6a6f4a, 0x9a9a76, 0x6a6f4a, 0x7a7f58, 0x9a9a76], lip: '#8a4a3a' },
    hirohito: { skin: 0xe0b48a, hs: 'short', hair: 0x14100e, glasses: 1, tooth: 0x14100e, top: 0x1c1c26, lapel: 1, vest: 0xd4cfc0, legs: 0x23232e, shoe: 0x14101c, build: [0.92, 0.95], lip: '#a05a4a' },
    churchill: { skin: 0xf0c4a8, hs: 'none', fringe: 0xc8c0b0, top: 0x1a1c2c, lapel: 1, vest: 0xcfc6a8, bowtie: 0x2a3f8a, legs: 0x23232e, shoe: 0x14101c, build: [1.18, 1.2], lip: '#b5605a' },
    churchill_bowler: { skin: 0xf0c4a8, hs: 'none', fringe: 0xc8c0b0, top: 0x1a1c2c, lapel: 1, vest: 0xcfc6a8, bowtie: 0x2a3f8a, legs: 0x23232e, shoe: 0x14101c, build: [1.18, 1.2], bowler: 0x15151a, lip: '#b5605a' },
    stalin: { skin: 0xd9aa86, hs: 'short', hair: 0x3a3632, stache: 0x2a2622, top: 0x7a6e56, pockets: 1, belt: 0x3a2a1a, legs: 0x5a5240, shoe: 0x14101c, build: [1.0, 1.0], lip: '#8a4a3a' },
    hitler: { skin: 0xf0cfb4, hs: 'short', hair: 0x2a1c14, tooth: 0x1a1210, top: 0x6a6a64, pockets: 1, belt: 0x2a2018, legs: 0x4a4a46, shoe: 0x14101c, lip: '#a55a4a' },
    jodl: { skin: 0xe8bfa0, hs: 'short', hair: 0x6a6a70, top: 0x707078, pockets: 1, belt: 0x2a2a30, legs: 0x4e4e56, shoe: 0x14101c, lip: '#a05a4a' },
    ulric_cross: { skin: 0x6a4128, hs: 'short', hair: 0x0d0b0b, cap: [0x4e5c70, 0x2a3140], top: 0x56657a, lapel: 1, belt: 0x2a3140, legs: 0x4e5c70, shoe: 0x14101c, lip: '#6a2a22' },
    kwame: { skin: 0x4a2e1c, hs: 'short', hair: 0x0d0b0b, slouch: [0xa8985a, 0x5a3a22], top: 0xb0a068, pockets: 1, belt: 0x5a3a1e, legs: KHL, shorts: 1, shoe: BOOT, lip: '#6a2a22' },
    kwame_1948: { skin: 0x4a2e1c, hs: 'short', hair: 0x8a8a8a, stub: 1, top: 0x9a9272, pockets: 1, belt: 0x4a3320, legs: 0x8a8460, shorts: 1, bareFeet: 1, build: [0.9, 0.92], lip: '#6a2a22' },
    lepage: { skin: 0xf0cfb4, hs: 'bob', hair: 0xb8b8b8, cloth: [0x8a3a4a, 0xe8dcc0], top: 0x6a7a5a, pockets: 1, apron: 0xe8e0d0, long: [0x4a4a5a, 0.9], legs: 0x4a4a5a, shoe: 0x4a3322, build: [0.96, 1.0], lip: '#b5545f' },
    west_african_soldier: { skin: 0x3a2418, hs: 'short', hair: 0x0d0b0b, cap: [0xb0a068, 0x8a7a48], top: KH, pockets: 1, belt: 0x4a3320, legs: KHL, shorts: 1, shoe: BOOT, lip: '#5a2018' },
    indian_soldier_ww2: { skin: 0xa8734a, hs: 'none', hair: 0x14100e, turban: { col: 0xb4a468 }, stache: 0x14100e, top: KH, pockets: 1, belt: 0x5a3a1e, legs: KHL, puttee: PU, shoe: BOOT, lip: '#7a3a2a' },
    gurkha_soldier: { skin: 0xd6a578, hs: 'short', hair: 0x0d0b0b, slouch: [0xb0a068, 0x2a4a2a], top: 0x6a7a4a, pockets: 1, belt: 0x3a2a1a, legs: 0x6a7a4a, puttee: 0x4a5a34, shoe: BOOT, lip: '#8a4a3a' },
    british_soldier_ww2: { skin: 0xf0cfb4, hs: 'short', hair: 0x6b4423, helmet: 0x5a6a3a, top: 0x7a6e44, pockets: 1, belt: 0x5a4a2a, legs: 0x7a6e44, puttee: 0x5a5a3a, shoe: BOOT, lip: '#b5605a' },
    japanese_civilian_1945: { skin: 0xe0b48a, hs: 'short', hair: 0x14100e, top: 0xcfc8b0, legs: 0x4a5048, shoe: 0x3a2a1a, build: [0.92, 0.95], lip: '#a05a4a' },
    accra_crowd: { skin: 0x5a3a26, hs: 'none', gele: [0x2a9d8f, 0xf4a261], long: [0x7a2a2a, 1.0], pattern: 1, legs: 0x7a2a2a, lip: '#6a2a22' },
    accra_man: { skin: 0x6e4529, hs: 'none', cap: [0x8b5e34, 0xf2c200], long: [0x1b4332, 1.0], kente: [0xf2c200, 0xd62828, 0x2a9d8f], legs: 0x1b4332, lip: '#6a2a22' },
  });
  window.NAMES = Object.assign({
    nakamura: 'TERUO NAKAMURA', nakamura_young: 'TERUO NAKAMURA', yokoi: 'SHOICHI YOKOI', onoda: 'HIROO ONODA', hirohito: 'EMPEROR HIROHITO', churchill: 'CHURCHILL', churchill_bowler: 'CHURCHILL', stalin: 'STALIN', hitler: 'HITLER', jodl: 'GEN. JODL',
    ulric_cross: 'ULRIC CROSS', kwame: 'KWAME', kwame_1948: 'KWAME', lepage: 'MRS LE PAGE', west_african_soldier: 'SOLDIER', indian_soldier_ww2: 'SOLDIER', gurkha_soldier: 'GURKHA', british_soldier_ww2: 'SOLDIER', japanese_civilian_1945: 'VILLAGER', accra_crowd: 'ACCRA', accra_man: 'ACCRA',
  }, window.NAMES || {});
})();
