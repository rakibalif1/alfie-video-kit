// WW entrances and exits: funny, weird, deterministic ways for characters to arrive and leave (instead of popping into view).
// Beats (dispatched through window.BEATX by map_ww.js, which wraps buildSceneI):
//   {t:'enter', key, how, l | at, dt, d, from:'left'|'right', cover:'blanket'|'crate', exit:{l | at, dt, how, d, to}}
//   {t:'exit',  key, how, l | at, dt, d, to:'left'|'right'}
// enter how: walk | pop | hop | drop | rocket | spin | dig        exit how: walk | pop | hop | spin | rocket | balloon (aliases: drop->balloon, dig->rocket)
// Timing: enter with l = walk/hop FINISH 0.1 s before line l starts; pop/drop/rocket/spin/dig have their arrival moment (KEYF) 0.15 s before it (never t0 < 0); exit with l = starts 0.35 s after line l ends. at = absolute scene seconds. dt shifts t0.
// A character with events is invisible before its first enter and after its last exit. Sound cues go into window.SFX: poof dig thud whoosh boing.
(function () {
  window.BEATX = window.BEATX || {};
  const REG = {}, PARTS = [], OBJS = [];
  let TXS = null, hooked = false;
  const PI = Math.PI, SN = Math.sin, CS = Math.cos, cl = (x) => Math.max(0, Math.min(1, x)), lerp = (a, b, u) => a + (b - a) * u;
  const snd = (n, t, v) => { try { if (typeof sfx === 'function') sfx(n, t, v === undefined ? 0.7 : v); } catch (e) {} };
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const kfs = (u, K) => { if (u <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (u <= K[i][0]) { const a = K[i - 1], b = K[i], q = sm3(a[0], b[0], u); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * q); } return K[K.length - 1].slice(1); };
  const COLS = [0xe63946, 0x2a9d8f, 0xffd166, 0x3a86ff, 0xf4a261, 0xffffff, 0xb07cc6];

  // ---------------------------------------------------------------- textures and particles
  function texs() {
    if (TXS) return TXS;
    const mk = (draw) => { const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const puff = mk((c) => { const cs = [[64, 72, 34], [36, 78, 25], [92, 78, 25], [50, 50, 24], [80, 52, 22]];
      c.fillStyle = '#34304a'; cs.forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r + 4, 0, 7); c.fill(); });
      c.fillStyle = '#ffffff'; cs.forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); });
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(150,160,190,.55)'; c.beginPath(); c.ellipse(64, 112, 64, 30, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(54, 52, 11, 0, 7); c.fill(); });
    const star = mk((c) => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 26 : 58, a = -PI / 2 + i * PI / 5; pts.push([64 + CS(a) * r, 66 + SN(a) * r]); }
      c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 9; c.strokeStyle = '#34304a'; c.stroke(); c.fill(); });
    return (TXS = { puff, star, soft: soft3() });
  }
  function P(o) {
    const T = texs(); let m;
    if (o.kind === 'clump') m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), toon({ color: o.col }));
    else if (o.kind === 'conf') m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.6), new THREE.MeshBasicMaterial({ color: o.col, side: THREE.DoubleSide }));
    else m = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.kind === 'star' || o.kind === 'orbit' ? T.star : o.kind === 'spark' ? T.soft : T.puff, color: o.col, transparent: true, opacity: 1, depthWrite: false, fog: false, blending: o.kind === 'spark' ? THREE.AdditiveBlending : THREE.NormalBlending }));
    m.visible = false; if (m.isMesh) m.castShadow = false; SCN.add(m); o.m = m; o.v = o.v || [0, 0, 0]; o.g = o.g || 0; o.fade = o.fade === undefined ? 0.55 : o.fade; PARTS.push(o);
  }
  function updP(o, t) {
    const a = t - o.t0, m = o.m; if (a < 0 || a > o.life) { m.visible = false; return; } const k = a / o.life;
    let x = o.p[0] + o.v[0] * a, y = o.p[1] + o.v[1] * a + 0.5 * o.g * a * a, z = o.p[2] + o.v[2] * a;
    if (o.kind === 'orbit') { const R = CHARS[o.who].root, ang = o.ph + a * 9; x = R.position.x + CS(ang) * 0.34; y = R.position.y + 1.95 * R.scale.y; z = R.position.z + 0.15 + SN(ang) * 0.22; }
    if (o.floor !== undefined && y < o.floor) y = o.floor;
    m.visible = true; m.position.set(x, y, z);
    let sc = lerp(o.s0, o.s1, sm3(0, 1, k)) * (k < 0.12 ? eo3(k / 0.12) : 1);
    if (m.isSprite) { m.scale.set(sc, sc, 1); m.material.opacity = (k > o.fade ? 1 - (k - o.fade) / (1 - o.fade) : 1) * (o.op === undefined ? 1 : o.op); m.material.rotation = (o.rot || 0) + (o.spin || 0) * a; }
    else { m.scale.set(sc, sc, sc); m.rotation.set(a * (o.spin || 0), a * (o.spin || 0) * 0.7, a * (o.spin || 0) * 0.4); }
  }
  // ---- bursts (own seeded generator per burst; never touches rnd3)
  const RG = (key, t0) => R3(hash(key + ':' + t0.toFixed(2)));
  function poof(k, t0, x, y, z, s) {
    s = s || 1; const r = RG(k + 'poof', t0);
    for (let i = 0; i < 9; i++) { const a = r() * PI * 2, sp = (0.9 + r() * 1.3) * s; P({ kind: 'puff', t0, life: 0.85 + r() * 0.35, p: [x + CS(a) * 0.12 * s, y + (r() - 0.3) * 0.5 * s, z], v: [CS(a) * sp, SN(a) * sp * 0.8 + 0.25, r() * 0.7], s0: 0.55 * s, s1: (1.2 + r() * 0.7) * s, col: [0xffffff, 0xf2f2f6, 0xd9dce6][i % 3], spin: (r() - 0.5) * 1.6, fade: 0.45 }); }
    for (let i = 0; i < 5; i++) { const a = r() * PI * 2, sp = (2.2 + r() * 1.4) * s; P({ kind: 'star', t0, life: 0.8 + r() * 0.2, p: [x, y, z + 0.2], v: [CS(a) * sp, SN(a) * sp * 0.7 + 1.2, r()], g: -5, s0: 0.5 * s, s1: 0.18, col: 0xffd23f, spin: (r() - 0.5) * 6, fade: 0.6 }); }
    for (let i = 0; i < 16; i++) { const a = r() * PI * 2, sp = (1.6 + r() * 2.4) * s; P({ kind: 'conf', t0, life: 1.3 + r() * 0.5, p: [x, y + 0.2, z + 0.1], v: [CS(a) * sp, 1.8 + r() * 2.2, (r() - 0.5) * 1.2], g: -4.5, s0: 0.16, s1: 0.1, col: COLS[i % COLS.length], spin: 4 + r() * 8, floor: 0.04 }); }
  }
  function dustRing(k, t0, x, z, s, col) {
    s = s || 1; const r = RG(k + 'ring', t0);
    for (let i = 0; i < 11; i++) { const a = i / 11 * PI * 2 + r() * 0.3, sp = (1.4 + r() * 0.8) * s; P({ kind: 'puff', t0, life: 0.8 + r() * 0.3, p: [x + CS(a) * 0.25, 0.25 * s, z + SN(a) * 0.15 + 0.15], v: [CS(a) * sp, 0.25 + r() * 0.3, SN(a) * sp * 0.35], s0: 0.5 * s, s1: (1.1 + r() * 0.5) * s, col: col || 0xd9c7a0, spin: (r() - 0.5), fade: 0.4 }); }
    for (let i = 0; i < 3; i++) P({ kind: 'star', t0, life: 0.7, p: [x, 1.2, z + 0.3], v: [(i - 1) * 1.5, 2.2, 0.3], g: -5, s0: 0.45 * s, s1: 0.2, col: 0xffd23f, spin: 4, fade: 0.6 });
  }
  function clumps(k, t0, x, y, z, n) {
    const r = RG(k + 'clump', t0);
    for (let i = 0; i < n; i++) { const a = r() * PI * 2; P({ kind: 'clump', t0, life: 1.3, p: [x, y, z + 0.1], v: [CS(a) * (0.6 + r() * 1.8), 3 + r() * 2.6, SN(a) * 0.9 + 0.4], g: -11, s0: 0.1 + r() * 0.1, s1: 0.0, col: [0x5a3c24, 0x6b4a2e, 0x4a3220][i % 3], spin: 5 + r() * 9, floor: 0.06, fade: 1 }); }
  }
  function dustCloud(k, t0, x, y, z, n, s) {
    const r = RG(k + 'cloud', t0);
    for (let i = 0; i < n; i++) { const a = r() * PI * 2; P({ kind: 'puff', t0, life: 1.0 + r() * 0.4, p: [x + (r() - 0.5) * 0.7, y + r() * 0.3, z + 0.2], v: [CS(a) * 0.9, 0.5 + r() * 0.8, r() * 0.4], s0: 0.5 * s, s1: (1.1 + r() * 0.6) * s, col: [0xcdb48a, 0xbfa57a, 0xdfcba5][i % 3], spin: (r() - 0.5), fade: 0.35 }); }
  }
  function spark(k, t0, x, y, z, big) {
    const r = RG(k + 'sp' + Math.round(y * 10), t0);
    P({ kind: 'spark', t0, life: 0.55, p: [x + (r() - 0.5) * 0.3, y, z + 0.1], v: [(r() - 0.5) * 0.8, -0.6 - r() * 0.8, 0], s0: big ? 0.9 : 0.6, s1: 0.1, col: r() < 0.5 ? 0xffa940 : 0xffe07a, fade: 0.3 });
    P({ kind: 'puff', t0, life: 0.8, p: [x, y, z - 0.1], v: [(r() - 0.5) * 0.5, -0.2, 0], s0: 0.35, s1: 0.9, col: 0xc9ccd6, fade: 0.3, op: 0.8 });
  }

  // ---------------------------------------------------------------- rig helpers
  function rig(Pc) {
    const c = [], add = (o, v, a) => { if (o && o[v]) c.push([o[v], a]); };
    ['x', 'y'].forEach((a) => add(Pc.hips, 'position', a)); ['x', 'y', 'z'].forEach((a) => { add(Pc.hips, 'rotation', a); add(Pc.torso, 'rotation', a); add(Pc.head, 'rotation', a); });
    Pc.legs.forEach((L) => { add(L.hp, 'rotation', 'x'); add(L.kn, 'rotation', 'x'); add(L.ft, 'rotation', 'x'); });
    Pc.arms.forEach((A) => { add(A.sh, 'rotation', 'x'); add(A.sh, 'rotation', 'z'); add(A.el, 'rotation', 'x'); add(A.wr, 'rotation', 'x'); });
    return c;
  }
  const free = (Pc, A) => !((Pc.o.headLoad && A === Pc.arms[0]) || (Pc.o.hold && A === Pc.arms[1]));   // arms the holdPose owns
  function armsUp(Pc, k, t, wig) { Pc.arms.forEach((A, i) => { if (!free(Pc, A)) return; A.sh.rotation.x = -2.8 * k; A.sh.rotation.z = A.s * (0.12 + 0.35 * k) + (wig || 0) * SN(t * 24 + i * 2) * 0.25 * k; A.el.rotation.x = -0.15 * k - 0.1; if (A.wr) A.wr.rotation.x = (wig || 0) * SN(t * 30 + i) * 0.5 * k; }); }
  function legsSet(Pc, hp, kn, ft) { Pc.legs.forEach((L) => { L.hp.rotation.x = hp; L.kn.rotation.x = kn; if (L.ft) L.ft.rotation.x = ft || 0; }); }
  function legsFly(Pc, t, amp) { Pc.legs.forEach((L, i) => { L.hp.rotation.x = SN(t * 22 + i * PI) * amp - 0.1; L.kn.rotation.x = 0.7 + SN(t * 22 + i * PI + 1.2) * amp; if (L.ft) L.ft.rotation.x = 0.3; }); }
  const prE = (u) => (u < 0.8 ? u : 0.8 + (u - 0.8) - (u - 0.8) * (u - 0.8) / 0.4) / 0.9;      // walk-in progress: steady, then slow to a stop
  const prX = (u) => (u < 0.2 ? u * u / 0.4 : 0.1 + (u - 0.2)) / 0.9;                          // walk-out progress: speed up, then steady

  // ---------------------------------------------------------------- effects: fx[how](e, u, t, Pc, b) -> blend weight (default 1). e.en = true for enter.
  const FX = {};
  const walkLike = (e, u, t, Pc, b, en) => {
    const dd = (en ? prE(u) : prX(u)) * e.D, x = en ? b.x - e.dir * (e.D - dd) : b.x + e.dir * dd, tf = en ? 1 - sm3(0.8, 1, u) : sm3(0, 0.16, u);
    Pc.root.position.x = x; Pc.root.rotation.y = lerp(b.ry, e.dir * PI / 2, tf);
    walkPose(Pc, dd, e.sc, 0); Pc.torso.rotation.x = 0.1 * (en ? tf : sm3(0.1, 0.3, u)); return en ? 1 - sm3(0.88, 1, u) : sm3(0, 0.14, u);
  };
  FX.walk = (e, u, t, Pc, b) => walkLike(e, u, t, Pc, b, e.en);

  FX.pop = (e, u, t, Pc, b) => {
    if (e.en) { const [sy, sx] = kfs(u, [[0, 0.02, 1.6], [0.28, 1.35, 0.8], [0.5, 0.82, 1.2], [0.72, 1.07, 0.96], [1, 1, 1]]); Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx); Pc.root.visible = u > 0.02;
      const k = sm3(0.3, 0.5, u) * (1 - sm3(0.78, 0.96, u)); armsUp(Pc, k, t, 1); return 1 - sm3(0.9, 1, u) * 0.0; }
    const [sy, sx] = kfs(u, [[0, 1, 1], [0.3, 0.78, 1.22], [0.55, 1.45, 0.72], [0.62, 1.6, 0.4]]); Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx); Pc.root.visible = u < 0.6; armsUp(Pc, sm3(0.1, 0.4, u), t, 1); return 1;
  };

  FX.hop = (e, u, t, Pc, b) => {
    const n = e.n, en = e.en, x = en ? b.x - e.dir * e.D * (1 - u) : b.x + e.dir * e.D * u, f = u * n, i = Math.min(n - 1, Math.floor(f)), s = u >= 1 ? 1 : f - Math.floor(f);
    const amp = en ? e.amp * (1 - 0.55 * i / n) : e.amp * (0.45 + 0.55 * i / n), y = amp * 4 * s * (1 - s), cr = (s < 0.16 ? 1 - s / 0.16 : 0) + (s > 0.9 ? (s - 0.9) / 0.1 : 0), tuck = SN(s * PI);
    Pc.root.position.x = x; Pc.root.position.y = y; Pc.root.scale.set(b.s * (1 + 0.1 * cr), b.s * (1 - 0.2 * cr + 0.07 * tuck), b.s * (1 + 0.1 * cr));
    Pc.root.rotation.y = en ? lerp(e.dir * PI / 2, b.ry, sm3(0.72, 1, u)) : lerp(b.ry, e.dir * PI / 2, sm3(0, 0.12, u));
    legsSet(Pc, -0.9 * tuck - 0.6 * cr, 1.5 * tuck + 1.3 * cr, 0.3 * tuck); Pc.arms.forEach((A, k) => { if (free(Pc, A)) { A.sh.rotation.x = -0.9 * tuck + 0.3 * cr; A.sh.rotation.z = A.s * 0.35 * tuck; A.el.rotation.x = -0.5; } });
    Pc.torso.rotation.x = 0.1 * tuck; return en ? 1 - sm3(0.94, 1, u) : sm3(0, 0.08, u);
  };

  FX.drop = (e, u, t, Pc, b) => {
    const uf = e.uf;
    if (u < uf) { const k = u / uf; Pc.root.position.y = e.H * (1 - k * k); Pc.root.scale.set(b.s * 0.82, b.s * 1.28, b.s * 0.82); Pc.root.rotation.y = b.ry + SN(t * 6) * 0.4;
      Pc.arms.forEach((A, i) => { if (free(Pc, A)) { A.sh.rotation.x = -2.6 + SN(t * 28 + i * 2) * 0.35; A.sh.rotation.z = A.s * 0.5; A.el.rotation.x = -0.3; } }); legsFly(Pc, t, 0.6); return 1; }
    const l = (u - uf) / (1 - uf), [sy, sx] = kfs(l, [[0, 0.6, 1.4], [0.15, 1.12, 0.93], [0.3, 0.94, 1.04], [0.45, 1.03, 0.99], [0.6, 1, 1], [1, 1, 1]]);
    Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx); Pc.root.position.y = 0.22 * Math.max(0, SN(cl((l - 0.14) / 0.3) * PI)); const k = 1 - sm3(0.2, 0.55, l); legsSet(Pc, -0.5 * k, 0.9 * k, 0); armsUp(Pc, 0.7 * k, t, 0); return 1 - sm3(0.6, 1, l);
  };

  FX.rocket = (e, u, t, Pc, b) => {
    if (e.en) { const q = sm3(0, e.uf, u), p = e.path(u), l = cl((u - e.uf) / (1 - e.uf)); Pc.root.position.x = p[0]; Pc.root.position.y = p[1];
      Pc.root.rotation.z = -e.dir * 0.8 * (1 - q); Pc.root.rotation.y = lerp(e.dir * PI / 2, b.ry, sm3(e.uf - 0.1, e.uf + 0.25, u));
      const [sy, sx] = u < e.uf ? [1.08, 0.94] : kfs(l, [[0, 0.64, 1.35], [0.2, 1.1, 0.95], [0.42, 0.97, 1.02], [0.7, 1, 1], [1, 1, 1]]); Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx);
      const f = 1 - sm3(e.uf - 0.04, e.uf + 0.08, u); Pc.arms.forEach((A, i) => { if (free(Pc, A)) { A.sh.rotation.x = (i ? 0.5 : -2.8) * f; A.sh.rotation.z = A.s * 0.15 * f; A.el.rotation.x = -0.1; } }); legsSet(Pc, 0.4 * f, 0.25 * f, 0.6 * f); return 1 - sm3(e.uf + 0.1, e.uf + 0.45, u) * 0.999; }
    const uc = 0.3;
    if (u < uc) { const k = u / uc, [sy, sx] = kfs(k, [[0, 1, 1], [0.7, 0.76, 1.18], [1, 0.7, 1.22]]); Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx); legsSet(Pc, -1.0 * k, 1.9 * k, 0.2); Pc.arms.forEach((A) => { if (free(Pc, A)) { A.sh.rotation.x = 0.9 * k; A.sh.rotation.z = A.s * 0.1; } }); return 1; }
    const tau = (u - uc) / (1 - uc); Pc.root.position.y = e.H * tau * tau; Pc.root.position.x = b.x + e.dir * 0.9 * tau * tau; Pc.root.rotation.z = -e.dir * 0.22 * tau; Pc.root.scale.set(b.s * 0.86, b.s * 1.24, b.s * 0.86);
    armsUp(Pc, 1, t, 0); legsSet(Pc, 0.08, 0.04, 0.7); return 1;
  };

  FX.balloon = (e, u, t, Pc, b) => {
    const inf = sm3(0, 0.16, u), tau = cl((u - 0.2) / 0.8), y = e.H * Math.pow(tau, 1.7), sway = e.dir * 0.6 * tau + 0.35 * SN(tau * 6) * tau, B = e.bal;
    Pc.root.position.y = y; Pc.root.position.x = b.x + sway; Pc.root.rotation.z = SN(t * 2.1) * 0.08 * tau; const cr = 1 - sm3(0.1, 0.24, u); Pc.root.scale.set(b.s * (1 + 0.06 * cr), b.s * (1 - 0.1 * cr), b.s * (1 + 0.06 * cr));
    Pc.arms.forEach((A, i) => { if (free(Pc, A)) { const up = i === 1 ? 1 : 0; A.sh.rotation.x = -2.7 * up * inf + (1 - up) * 0.2; A.sh.rotation.z = A.s * (0.15 + 0.5 * (1 - up) * tau); A.el.rotation.x = -0.15; } });
    Pc.legs.forEach((L, i) => { L.hp.rotation.x = -0.15 + SN(t * 3.2 + i * 1.7) * 0.3 * sm3(0.18, 0.4, u); L.kn.rotation.x = 0.35 + 0.25 * SN(t * 3.2 + i * 1.7 + 1) * sm3(0.18, 0.4, u); if (L.ft) L.ft.rotation.x = 0.35 * sm3(0.18, 0.4, u); });
    const hx = Pc.root.position.x + 0.32, hy = y + 2.1 * Pc.root.scale.y, hz = Pc.root.position.z + 0.1; B.g.visible = u > 0.01;
    const pos = []; B.b.forEach((bl, i) => { const a = (i - 2) * 0.5, lag = SN(t * 1.7 + i) * 0.1, bx = hx + SN(a) * 0.55 + lag, by = hy + 1.05 + (i % 2) * 0.22 + 0.04 * SN(t * 2 + i), s = eo3(cl(inf * 1.1 - i * 0.05)) * (1 + 0.1 * SN(t * 9 + i) * (1 - inf));
      bl.position.set(bx, by, hz); bl.scale.set(0.28 * s, 0.34 * s, 0.28 * s); const arr = B.l[i].geometry.attributes.position; arr.setXYZ(0, hx, hy, hz); arr.setXYZ(1, bx, by - 0.3 * s, hz); arr.needsUpdate = true; }); return 1;
  };

  FX.spin = (e, u, t, Pc, b) => {
    if (e.en) { const q = eo3(u), k = cl(u / 0.5); Pc.root.position.x = b.x - e.dir * e.D * (1 - q); Pc.root.rotation.y = b.ry + 6 * PI * (1 - q) * (1 - q); Pc.root.scale.setScalar(b.s * (0.25 + 0.75 * eo3(k)));
      Pc.root.position.y = 0.3 * Math.max(0, SN(cl((u - 0.84) / 0.16) * PI)); const sp = 1 - sm3(0.7, 0.95, u); Pc.arms.forEach((A) => { if (free(Pc, A)) { A.sh.rotation.z = A.s * 1.35 * sp; A.sh.rotation.x = 0; A.el.rotation.x = -0.1; } }); legsSet(Pc, -0.25 * sp, 0.5 * sp, 0.3 * sp); Pc.head.rotation.z = (1 - sm3(0.8, 1, u)) * 0.05 + Math.max(0, SN(t * 5)) * 0.0; return 1 - sm3(0.9, 1, u) * 0.0; }
    const k = u * u, sc = 1 - sm3(0.55, 1, u); Pc.root.rotation.y = b.ry + 10 * PI * k; Pc.root.scale.setScalar(b.s * Math.max(0.02, sc)); Pc.root.position.y = 0.5 * SN(u * PI) * (1 - u); Pc.root.position.x = b.x + e.dir * 1.8 * u * u; Pc.root.visible = u < 0.98;
    Pc.arms.forEach((A) => { if (free(Pc, A)) { A.sh.rotation.z = A.s * 1.3 * sm3(0, 0.3, u); A.sh.rotation.x = 0; } }); return 1;
  };

  FX.dig = (e, u, t, Pc, b) => {
    const M = e.mound, rise = sm3(0.4, 0.8, u), up = sm3(0.26, 0.4, u);
    const y0 = lerp(-2.3, -1.15, up), y = u < 0.4 ? y0 : lerp(-1.15, 0, rise); Pc.root.position.y = y; Pc.root.position.x = b.x + (u < 0.28 ? SN(t * 70) * 0.012 : 0); Pc.root.visible = u > 0.27;
    const k = 1 - sm3(0.8, 0.97, u); armsUp(Pc, k, t, 1); Pc.head.rotation.z += SN(t * 18) * 0.12 * (1 - sm3(0.7, 0.95, u)); Pc.torso.rotation.z += SN(t * 14) * 0.06 * rise * k;
    Pc.legs.forEach((L) => { L.hp.rotation.x = -0.4 * rise * k; L.kn.rotation.x = 0.6 * rise * k; }); return 1 - sm3(0.82, 1, u);
  };

  // ---------------------------------------------------------------- props (cover, mound, balloons), updated every frame by id
  const toonC = (c) => toon({ color: c });
  function addObj(o) { OBJS.push(o); return o; }
  function mkBalloons() { const g = new THREE.Group(), bs = [], ls = [], cols = [0xe63946, 0xffd166, 0x3a86ff, 0x2a9d8f, 0xf4a261];
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), toonC(cols[i])); m.castShadow = false; g.add(m); bs.push(m);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); const ln = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x3a3a46 })); ln.frustumCulled = false; g.add(ln); ls.push(ln); }
    g.visible = false; SCN.add(g); return { g, b: bs, l: ls }; }
  function mkMound(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, PI * 2, 0, PI / 2), toonC(0x6b4a2e)); dome.castShadow = false; g.add(dome);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.17, 6, 18), toonC(0x7a5836)); ring.rotation.x = PI / 2; ring.scale.set(1, 1, 0.8); ring.position.y = 0.06; g.add(ring);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.52, 18), new THREE.MeshBasicMaterial({ color: 0x1b120a })); hole.rotation.x = -PI / 2; hole.position.y = 0.035; g.add(hole);
    const cr = []; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + 0.3, L = 0.7 + (i % 3) * 0.25, c = new THREE.Mesh(new THREE.BoxGeometry(L, 0.03, 0.07), new THREE.MeshBasicMaterial({ color: 0x1e140c })); c.position.set(CS(a) * (0.5 + L / 2 * 0.9), 0.04, SN(a) * (0.5 + L / 2 * 0.9) * 0.7); c.rotation.y = -a * 0.8; g.add(c); cr.push(c); }
    g.visible = false; SCN.add(g); return { g, dome, ring, hole, cr }; }
  function mkBlanket(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 0.8), toonC(0x8a7a62)); bed.position.y = 0.175; g.add(bed);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, PI * 2, 0, PI / 2), toonC(0xf4efe0)); dome.scale.set(0.62, 0.5, 0.36); dome.position.y = 0.33; g.add(dome);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.74), toonC(0xb04a3a)); band.position.set(0.1, 0.8, 0); g.add(band);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.5), toonC(0xffffff)); pil.position.set(-0.42, 0.41, 0); g.add(pil); g.visible = true; SCN.add(g); return { g, dome, band, pil }; }
  function mkCrate(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.8), toonC(0x9b6b3a)); box.position.y = 0.36; g.add(box);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.76, 0.09), toonC(0x5a3a1c)); p.position.set(sx * 0.43, 0.38, sz * 0.36); g.add(p); }
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const cx = c.getContext('2d'); cx.fillStyle = '#e9d9a8'; cx.fillRect(0, 0, 256, 96); cx.strokeStyle = '#5a3a1c'; cx.lineWidth = 6; cx.strokeRect(5, 5, 246, 86); cx.fillStyle = '#5a3a1c'; cx.font = '900 46px Arial'; cx.textAlign = 'center'; cx.fillText('RATIONS', 128, 64);
    const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.25), new THREE.MeshBasicMaterial({ map: tt })); lab.position.set(0, 0.38, 0.405); g.add(lab);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.85), toonC(0xb07a44)); lid.position.y = 0.755; g.add(lid); SCN.add(g); return { g, box, lab, lid }; }

  // ---------------------------------------------------------------- per-frame
  function applyChar(k, t) {
    const R = REG[k], Pc = CHARS[k], b = R.b; if (!Pc) return; let cur = null; for (const e of R.ev) if (e.t0 <= t) cur = e;
    let vis, eff = null; if (!cur) vis = R.ev[0].type === 'exit'; else if (cur.type === 'enter') { vis = true; if (t < cur.t0 + cur.d) eff = cur; } else if (t < cur.t0 + cur.d) { vis = true; eff = cur; } else vis = false;
    R.ev.forEach((e) => { if (e.bal) e.bal.g.visible = false; });
    Pc.root.visible = vis; Pc.root.position.set(b.x, 0, b.z); Pc.root.scale.setScalar(b.s); Pc.root.rotation.set(0, b.ry, 0);
    Pc.legs.forEach((L) => { if (L.ft) L.ft.rotation.x = 0; }); Pc.hips.rotation.x = 0; Pc.hips.rotation.y = 0; Pc.torso.rotation.x = 0;
    if (!vis || !eff) return;
    const idle = R.ch.map(([v, a]) => v[a]), u = cl((t - eff.t0) / eff.d), w = FX[eff.fx](eff, u, t, Pc, b);
    if (Pc.o.headLoad || Pc.o.hold) Pc.arms.forEach((A) => { if (!free(Pc, A) && window.holdPose) window.holdPose(Pc, A, t); });
    if (w !== undefined && w < 1) R.ch.forEach(([v, a], i) => { v[a] = idle[i] + (v[a] - idle[i]) * w; });
  }
  function updProps(t) {
    OBJS.forEach((o) => {
      if (o.type === 'mound') { const e = o.e, u = (t - e.t0) / e.d, M = o.m; M.g.visible = u > 0; if (!M.g.visible) return; const bulge = sm3(0, 0.26, u) * (1 - sm3(0.55, 0.85, u)), jig = u < 0.3 ? SN(t * 60) * 0.015 : 0;
        M.dome.visible = bulge > 0.01; M.dome.scale.set(0.82, 0.78 * bulge + 0.001, 0.82); M.dome.position.x = jig; const rg = sm3(0.5, 0.85, u); M.ring.visible = rg > 0.02; M.ring.scale.set(rg, rg, 0.8 * rg); M.hole.visible = u > 0.32; M.cr.forEach((c, i) => { const q = sm3(0.04 + i * 0.015, 0.24, u); c.visible = q > 0.02; c.scale.set(q, 1, 1); }); }
      else if (o.type === 'blanket') { const e = o.e, u = (t - e.t0) / e.d, M = o.m, f = sm3(0.12, 0.5, u); M.dome.scale.set(0.62 * (1 + 0.5 * f), 0.5 * (1 - 0.82 * f) + 0.04, 0.36 * (1 + 0.35 * f)); M.dome.position.y = 0.33 + (u > 0.12 ? 0.0 : 0); M.dome.position.x = -0.05 * f; M.band.position.y = 0.33 + (0.5 * (1 - 0.82 * f) + 0.04) * 0.97; }
      else if (o.type === 'crate') { const e = o.e, a = t - (e.t0 + 0.04 * e.d), M = o.m; if (a < 0) { M.lid.position.set(0, 0.755, 0); M.lid.rotation.set(0, 0, 0); } else { const lx = 0.7 * a, ly = 0.755 + 5.2 * a - 0.5 * 11 * a * a; M.lid.position.set(lx, Math.max(0.06, ly), 0.2 * a); M.lid.rotation.set(Math.min(a, 1.2) * 5, 0, Math.min(a, 1.2) * 3 + (ly <= 0.06 ? 0.1 : 0)); if (ly <= 0.06) M.lid.rotation.x = 0.05; } }
    });
  }
  function hook() {
    if (hooked) return; hooked = true; const prev = window.extra3d;
    window.extra3d = (t) => { if (prev) prev(t); for (const k in REG) applyChar(k, t); updProps(t); PARTS.forEach((o) => updP(o, t)); };
  }

  // ---------------------------------------------------------------- registration
  const ALIAS_EN = { walk: 'walk', pop: 'pop', hop: 'hop', drop: 'drop', rocket: 'rocket', spin: 'spin', dig: 'dig' }, ALIAS_EX = { walk: 'walk', pop: 'pop', hop: 'hop', spin: 'spin', rocket: 'rocket', balloon: 'balloon', drop: 'balloon', dig: 'rocket' };
  const KEYF = { pop: 0.3, drop: 0.36, rocket: 0.72, spin: 0.85, dig: 0.6 };   // moment of arrival (fraction of the entrance): lands 0.15 s before the line starts, so the cut to the speaker shows the arrival
  const DEF = { walk: [2.4, 2.2], pop: [0.9, 0.8], hop: [1.8, 1.6], drop: [1.7, 2.8], rocket: [1.3, 1.9], spin: [1.3, 1.1], dig: [2.4, 1.9] };
  function reg(name, b, type) {
    const k = b.key, Pc = CHARS[k]; if (!Pc) return; hook();
    if (!REG[k]) { delete HIDE[k]; REG[k] = { ev: [], b: { x: Pc.root.position.x, z: Pc.root.position.z, ry: Pc.root.rotation.y, s: Pc.root.scale.x }, ch: rig(Pc) }; }
    const R = REG[k], en = type === 'enter', how = en ? (ALIAS_EN[b.how] || 'pop') : (ALIAS_EX[b.how] || 'walk'), fx = how === 'balloon' ? 'balloon' : how;
    const base = R.b, side = b.from || b.to || (en ? 'left' : 'right'), dir = en ? (side === 'left' ? 1 : -1) : (side === 'left' ? -1 : 1);   // dir = direction of travel (+1 = towards +x)
    const EDGE = 9.2, Dside = b.D || Math.max(3.5, (en === (dir > 0)) ? base.x + EDGE : EDGE - base.x);                                      // travel to just beyond the screen edge
    const hopN = b.n || Math.max(3, Math.min(7, Math.round(Dside / 1.6)));
    const d = b.d || (how === 'walk' ? Math.max(2, Math.min(4.6, Dside / 2.7)) : how === 'hop' ? hopN * 0.62 : (en ? DEF[how][0] : (how === 'balloon' ? 2.8 : DEF[how][1]))); let t0;
    if (b.at !== undefined) t0 = b.at; else if (b.l !== undefined && LINES[b.l]) { const ln = LINES[b.l]; t0 = en ? (KEYF[how] !== undefined ? ln.start - 0.15 - KEYF[how] * d : ln.start - d - 0.1) : ln.start + ln.dur + 0.35; } else t0 = 0;
    t0 += b.dt || 0; if (t0 < 0) t0 = 0;
    const e = { type, en, how, fx, t0, d, dir, k, D: Dside, sc: 1.3, uf: 0.36, H: 9 };
    if (how === 'walk') e.sc = Math.max(1, Math.min(1.9, (e.D / (0.9 * d)) / 1.55));
    if (how === 'hop') { e.n = hopN; e.amp = b.amp || 0.9; for (let i = 0; i < e.n; i++) snd('boing', t0 + d * (i + (en ? 1 : 0.5)) / e.n, 0.55); }
    const gx = base.x, gz = base.z, ch = 1.1 * base.s;
    const S = (n, f, v) => snd(n, t0 + f * d, v);
    if (en) {
      if (how === 'pop') { poof(k, t0 + 0.02, gx + (b.cover === 'crate' ? -1.15 : 0), ch, gz + 0.25, 1); S('poof', 0.02, 0.8); }
      if (how === 'drop') { e.H = b.H || 9; dustRing(k, t0 + e.uf * d, gx, gz, 1.2); S('whoosh', 0, 0.5); S('thud', e.uf, 0.9); }
      if (how === 'rocket') { e.uf = 0.72; e.H = 7.5; const X0 = Math.min(Dside, 12), p = (u) => { const q = sm3(0, 0.72, u); return [gx - dir * X0 * (1 - q), 7.5 * Math.pow(1 - q, 1.4)]; }; e.path = p;
        for (let i = 0; i < 12; i++) { const uu = 0.04 + i * 0.058, q = p(uu); spark(k, t0 + uu * d, q[0], q[1] + 0.8, gz, i % 3 === 0); }
        dustRing(k, t0 + 0.72 * d, gx, gz, 1.2); S('whoosh', 0.02, 0.6); S('thud', 0.72, 0.9); }
      if (how === 'spin') { S('whoosh', 0, 0.45); for (let i = 0; i < 3; i++) dustRing(k, t0 + (0.1 + i * 0.22) * d, gx - dir * Dside * (1 - eo3(0.1 + i * 0.22)), gz, 0.5); for (let i = 0; i < 3; i++) P({ kind: 'orbit', who: k, t0: t0 + 0.9 * d, life: 1.1, p: [0, 0, 0], ph: i * 2.1, s0: 0.3, s1: 0.28, col: 0xffd23f, fade: 0.7 }); S('boing', 0.9, 0.4); }
      if (how === 'dig') { const M = mkMound(gx, gz); e.mound = M; addObj({ type: 'mound', e, m: M });
        S('dig', 0.02, 0.9); dustCloud(k, t0 + 0.2 * d, gx, 0.2, gz, 6, 1.0); clumps(k, t0 + 0.3 * d, gx, 0.7, gz, 7); S('dig', 0.4, 0.8); clumps(k, t0 + 0.45 * d, gx, 1.0, gz, 9); dustCloud(k, t0 + 0.5 * d, gx, 0.6, gz, 7, 1.0); dustRing(k, t0 + 0.75 * d, gx, gz, 0.8); }
      if (b.cover) { const cr = b.cover === 'crate' ? mkCrate(gx - 1.15, gz) : mkBlanket(gx, gz); OBJS.push({ type: b.cover === 'crate' ? 'crate' : 'blanket', e, m: cr });
        if (b.cover === 'crate') { e.cover = 'crate'; e.fx = 'hopcrate'; } else { e.cover = 'blanket'; } snd('boing', t0 + 0.3 * d, 0.6); }
    } else {
      if (how === 'pop') { poof(k, t0 + 0.58 * d, gx, ch, gz + 0.25, 1); S('poof', 0.58, 0.8); }
      if (how === 'rocket') { e.H = b.H || 16; S('whoosh', 0.3, 0.8); dustRing(k, t0 + 0.3 * d, gx, gz, 1.0); for (let i = 0; i < 16; i++) { const tau = 0.03 + i * 0.05, y = e.H * tau * tau, x = gx + dir * 0.9 * tau * tau; spark(k, t0 + (0.3 + tau * 0.7) * d, x, y, gz, i % 2 === 0); } S('boing', 0.12, 0.5); }
      if (how === 'balloon') { e.H = b.H || 11; e.bal = mkBalloons(); S('boing', 0.05, 0.7); S('whoosh', 0.25, 0.5); }
      if (how === 'spin') { S('whoosh', 0, 0.5); dustRing(k, t0, gx, gz, 0.7); poof(k, t0 + 0.97 * d, gx, 0.3, gz + 0.3, 0.8); S('poof', 0.97, 0.7); }
    }
    R.ev.push(e); R.ev.sort((a, c) => a.t0 - c.t0);
    if (en && b.exit) reg(name, Object.assign({ key: k }, b.exit), 'exit');
  }
  // crate pop: hop out of the crate to the base spot (starts on the crate, scales up, then hops over)
  FX.hopcrate = (e, u, t, Pc, b) => {
    const cx = b.x - 1.15; if (u < 0.5) { const q = u / 0.5, [sy, sx] = kfs(q, [[0, 0.02, 1.4], [0.35, 1.35, 0.8], [0.65, 0.85, 1.15], [1, 1.05, 0.98]]); Pc.root.position.x = cx; Pc.root.scale.set(b.s * sx, b.s * sy, b.s * sx); Pc.root.visible = q > 0.03; Pc.root.position.y = 0.05; armsUp(Pc, sm3(0.3, 0.6, q), t, 1); return 1; }
    const q = (u - 0.5) / 0.5, hh = 0.6 * 4 * q * (1 - q); Pc.root.position.x = lerp(cx, b.x, sm3(0, 1, q)); Pc.root.position.y = hh; const cr = q > 0.9 ? (q - 0.9) / 0.1 : 0, tk = SN(q * PI); Pc.root.scale.set(b.s * (1 + 0.1 * cr), b.s * (1 - 0.18 * cr), b.s * (1 + 0.1 * cr));
    legsSet(Pc, -0.9 * tk - 0.5 * cr, 1.5 * tk + 1.2 * cr, 0.3 * tk); armsUp(Pc, 0.6 * tk, t, 0); return 1 - sm3(0.92, 1, q);
  };
  window.BEATX.enter = (name, b) => reg(name, b, 'enter');
  window.BEATX.exit = (name, b) => reg(name, b, 'exit');
  window.ENTRANCE_REG = REG;
})();
