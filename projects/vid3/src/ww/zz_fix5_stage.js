// WW fix pass 5 (staging): compact growing list cards, headline scrim, host three-quarter stance + real shirt front, per-act colour script (window.GRADE),
// cold open (fade up, heat haze, visible 'shot' event with birds/puff/dust, small camera shake).
(function () {
  const SCNAME = () => Object.keys(SC)[0];
  // ---------------------------------------------------------------- 1. list cards: parchment, compact, grow row by row, top-right
  listCard = function (c, o) {
    const rowh = 38, SZ = 23, n = o.items.length, T0 = o.title ? 52 : 12, longest = Math.max(...o.items.map((r) => String(r).replace(/^[+-]/, '').length), (o.title || '').length * 1.15);
    const w = Math.max(300, Math.min(460, Math.round(longest * SZ * 0.55 + 70))), hAt = (k) => T0 + k * rowh + 14, cx = 1280 - 22 - w / 2, top = 74;
    const e = card(c, { x: cx, y: top + hAt(1) / 2, w, h: hAt(1), html: '', bg: '#f3e6c4', T: o.T, rot: 0, out: o.out, r: 12 });
    e.style.boxShadow = '5px 5px 0 rgba(20,16,28,.85)'; e.style.border = '4px solid #2a2438'; e.style.alignItems = 'flex-start';
    if (o.title) box(e, { left: 0, top: 8, width: '100%', textAlign: 'center', font: `900 26px ${FONT}`, color: INK, letterSpacing: '1px' }, o.title);
    const st = o.stagger ?? 0.8, step = Math.min(st, 1.6);
    o.items.forEach((r, i) => { const k = r[0], mark = k === '+' || k === '-', txt = mark ? r.slice(1).trim() : r, t = o.T + 0.35 + i * step;
      const row = box(e, { left: 16, top: T0 + i * rowh, width: w - 32, height: rowh - 4, font: `800 ${SZ}px/1.1 Arial`, color: INK, display: 'flex', alignItems: 'center', gap: '10px', opacity: 0 }, (mark ? `<span style="flex:none">${icon(k === '+' ? 'tick' : 'xmark', 28)}</span>` : '<span style="flex:none;width:9px;height:9px;border-radius:50%;background:#a8332a"></span>') + `<span>${txt}</span>`);
      tl.to(row, { opacity: 1, duration: 0.25 }, t); if (i > 0) tl.to(e, { height: hAt(i + 1), duration: 0.2 }, t - 0.05); sfx('tick', t, 0.8); });
    return e;
  };
  // ---------------------------------------------------------------- 2. headline scrim
  const _head = headline;
  headline = function (c, o) {
    const sc = box(c, { left: 0, top: Math.max(0, o.y - 22), width: 1280, height: 96, background: 'linear-gradient(rgba(12,10,22,.6),rgba(12,10,22,.35) 60%,rgba(12,10,22,0))', opacity: 0, pointerEvents: 'none' });
    tl.to(sc, { opacity: 1, duration: 0.25 }, o.T); if (o.out !== undefined) tl.to(sc, { opacity: 0, duration: 0.3 }, o.out);
    return _head(c, o);
  };
  // ---------------------------------------------------------------- 3. hosts: shirt front texture instead of a white rectangle, three-quarter stance
  const shirtTex = (() => { let T = null; return () => T || (T = (() => { const t = cv(128, 256, (c) => { c.clearRect(0, 0, 128, 256);
    c.fillStyle = '#f6f1e4'; c.beginPath(); c.moveTo(6, 0); c.lineTo(122, 0); c.lineTo(122, 70); c.lineTo(64, 255); c.lineTo(6, 70); c.closePath(); c.fill(); c.strokeStyle = '#3a3248'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(10, 0); c.lineTo(58, 0); c.lineTo(64, 56); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(118, 0); c.lineTo(70, 0); c.lineTo(64, 56); c.closePath(); c.fill(); c.stroke(); // collar
    c.fillStyle = '#a8332a'; c.beginPath(); c.moveTo(57, 50); c.lineTo(71, 50); c.lineTo(68, 62); c.lineTo(74, 170); c.lineTo(64, 192); c.lineTo(54, 170); c.lineTo(60, 62); c.closePath(); c.fill(); c.stroke(); // tie
    c.fillStyle = '#3a3248'; [110, 200].forEach((y) => { c.beginPath(); c.arc(64, y, 4, 0, 7); c.fill(); }); }, false); return t; })()); })();
  const _mc = makeChar;
  makeChar = function (o) { const P = _mc(o); if (o && o.lapel && P.torso) P.torso.children.forEach((m) => { const g = m.geometry && m.geometry.parameters; if (g && g.width === 0.2 && g.height === 0.42 && g.depth === 0.02) { m.material = toon({ map: shirtTex(), transparent: true, alphaTest: 0.35 }); m.position.z = 0.172; } }); return P; };
  const _it = init3d;
  init3d = function (name, sp) {
    const r = _it.apply(this, arguments); const cast = (sp && sp.cast) || [], hosts = ['kiran', 'chidi'], hero = cast.find((c) => !hosts.includes(c.key));
    const card0 = ((sp && sp.beats) || []).find((b) => ['card', 'list', 'phone', 'map'].includes(b.t) && b.x !== undefined);
    hosts.forEach((k) => { const P = CHARS[k], me = cast.find((c) => c.key === k); if (!P || !me) return;
      const other = cast.find((c) => c.key === (k === 'kiran' ? 'chidi' : 'kiran')), tx = hero ? hero.x : card0 ? card0.x : other ? other.x : 640, dir = tx >= me.x ? 1 : -1;
      P.root.rotation.y = dir * (k === 'kiran' ? 0.5 : 0.36); P.__stance = k; });
    return r; };
  const _pose = pose;
  pose = function (k, t) { _pose(k, t); const P = CHARS[k]; if (!P || !P.__stance) return; const b = k === 'kiran';
    P.torso.rotation.z += b ? 0.035 : -0.05; P.head.rotation.z += b ? -0.05 : 0.08; P.hips.position.x += b ? 0.025 : -0.03; };

  // ---- letters: low warm sun shaft through the arched windows with dust motes (additive, deterministic)
  const _it2 = init3d;
  init3d = function (name, sp) { const r = _it2.apply(this, arguments); if (name !== 'letters') return r;
    const am = new THREE.MeshBasicMaterial({ color: 0xffd78a, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    [-2.6, 2.6].forEach((x, i) => { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.5, 9, 14, 1, true), am); sh.position.set(x + i * -1.0, 3.2, -3.4); sh.rotation.z = (i ? 1 : -1) * 0.5; sh.rotation.x = 0.35; SCN.add(sh); });
    const N = 70, g = new THREE.BufferGeometry(), pos = new Float32Array(N * 3), base = []; for (let i = 0; i < N; i++) base.push([-5 + rnd3() * 10, 0.6 + rnd3() * 3.6, -5 + rnd3() * 4, rnd3() * 6.28]);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff0c0, size: 0.07, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; SCN.add(pts);
    A3((t) => { base.forEach((b, i) => { pos[i * 3] = b[0] + Math.sin(t * 0.3 + b[3]) * 0.4; pos[i * 3 + 1] = b[1] + Math.sin(t * 0.22 + b[3] * 2) * 0.25 - ((t * 0.05 + b[3]) % 1) * 0.0; pos[i * 3 + 2] = b[2] + Math.cos(t * 0.25 + b[3]) * 0.3; }); g.attributes.position.needsUpdate = true; });
    return r; };
  // ---------------------------------------------------------------- 4. colour script (post grade patch)
  const sm = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const A1 = { tint: [1.06, 1.0, 0.9], sat: 0.9, con: 1.02, exp: 1.03 }, A2 = { tint: [1.07, 1.0, 0.88], sat: 1.1, con: 1.02, exp: 1.04 }, A5 = { tint: [1.1, 1.0, 0.86], sat: 1.1, con: 1.0, exp: 1.05 };
  window.GRADE = window.GRADE || {
    hook: (t) => Object.assign({}, A1, { fade: sm(0, 1.2, t), haze: 1 }), empires: A1, spark: A1, stuck: A1,
    india: A2, india_quay: A2, boats: A2, world: A2,
    khudadad: {}, letters: { tint: [1.08, 0.99, 0.87], sat: 1.05, con: 0.93, exp: 1.04 },
    carriers: { tint: [0.92, 1.04, 1.03], sat: 0.95, con: 0.96, exp: 1.14, lift: [0.03, 0.08, 0.08] }, turning: { tint: [0.95, 1.0, 1.04], sat: 0.88, con: 1.0, exp: 1.03 }, turning_quay: { tint: [0.95, 1.0, 1.04], sat: 0.88, con: 1.0, exp: 1.03 },
    eleven: (t) => ({ tint: [1.04, 1.0, 0.92], sat: 1 - 0.3 * sm(0, 6, t), con: 1.0, exp: 1.02, sep: 0.55 * sm(0, 6, t) }), eleven_bells: { tint: [1.06, 1.02, 0.94], sat: 1.14, con: 1.03, exp: 1.07 },
    kept: { tint: [1.1, 1.0, 0.82], sat: 1.05, con: 1.02, exp: 1.04 }, taranto: { tint: [0.92, 1.0, 0.96], sat: 0.85, con: 1.0, exp: 1.02 }, cost: { tint: [0.97, 1.0, 1.0], sat: 0.92, con: 1.0, exp: 1.0 },
    payoff: A5, outro: A5 };
  function patchPost() {
    const F = POST.fin; let f = F.fragmentShader; if (f.includes('uTint')) { POST.__g = 1; return; }
    f = f.replace('void main(){ vec3 c = texture2D(tCol, vUv).rgb;', 'uniform vec3 uTint, uLift; uniform float uSat, uCon, uExp, uSep, uFade, uHaze, uTime;\n void main(){ float hb = smoothstep(0.36, 0.47, vUv.y) * (1.0 - smoothstep(0.5, 0.64, vUv.y)); vec2 hz = vec2(hb * 0.0045 * sin(vUv.y * 110.0 + uTime * 3.2) + hb * 0.0015 * sin(vUv.y * 37.0 - uTime * 1.7), 0.0) * uHaze; vec3 c = texture2D(tCol, vUv + hz).rgb;');
    f = f.replace('if (uVig > 0.5)', 'c *= uTint * uExp; float yy = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(yy), c, uSat); c = (c - 0.5) * uCon + 0.5; c += uLift * (1.0 - smoothstep(0.0, 0.7, yy)); c = mix(c, vec3(yy) * vec3(1.18, 0.98, 0.76) + vec3(0.03, 0.015, 0.0), uSep);\n  if (uVig > 0.5)');
    f = f.replace('gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);', 'gl_FragColor = vec4(clamp(c, 0.0, 1.0) * uFade, 1.0);');
    F.fragmentShader = f; Object.assign(F.uniforms, { uTint: { value: new THREE.Vector3(1, 1, 1) }, uLift: { value: new THREE.Vector3(0, 0, 0) }, uSat: { value: 1 }, uCon: { value: 1 }, uExp: { value: 1 }, uSep: { value: 0 }, uFade: { value: 1 }, uHaze: { value: 0 }, uTime: { value: 0 } }); F.needsUpdate = true; POST.__g = 1;
  }
  function setGrade(t) { if (!POST) return; if (!POST.__g) patchPost(); const G0 = window.GRADE[SCNAME()] || {}, G = typeof G0 === 'function' ? G0(t) : G0, U = POST.fin.uniforms, v = (a, d) => (a === undefined ? d : a);
    U.uTint.value.set(...v(G.tint, [1, 1, 1])); U.uLift.value.set(...v(G.lift, [0, 0, 0])); U.uSat.value = v(G.sat, 1); U.uCon.value = v(G.con, 1); U.uExp.value = v(G.exp, 1); U.uSep.value = v(G.sep, 0); U.uFade.value = v(G.fade, 1); U.uHaze.value = v(G.haze, 0); U.uTime.value = t; }
  // ---------------------------------------------------------------- 5. cold open: shot event (hook only)
  let shotT = null, shotInit = false;
  function initShot() { shotInit = true; if (SCNAME() !== 'hook') return;
    const ln = LINES.find((l) => /Shots ring out/.test(l.text || '')); if (ln) { const i = ln.text.indexOf('Shots ring out'); shotT = ln.start + ln.dur * Math.min(0.95, i / Math.max(1, ln.text.length)) + 0.15; } else shotT = 12;
    const puffs = [], mk = (col, op) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false });
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mk(0xd8d2c8, 0.7)); SCN.add(m); puffs.push(m); }
    const dust = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 9, 1, true), mk(0xc1440e, 0.8)); SCN.add(dust);
    const birds = []; for (let i = 0; i < 16; i++) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), toon({ color: 0xf2c200 }))); const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.09), toon({ color: 0x9a7a10 })), w2 = w1.clone(); w1.position.x = 0.13; w2.position.x = -0.13; g.add(w1, w2); g.__w = [w1, w2]; SCN.add(g); birds.push(g); }
    A3((t) => { const u = t - shotT;
      puffs.forEach((m, i) => { const k = u - i * 0.12; m.visible = k > 0 && k < 3.2; if (m.visible) { m.position.set(3.2 + i * 0.35, 1.0 + k * 0.5 + i * 0.2, -17); m.scale.setScalar(0.25 + k * 0.55); m.material.opacity = 0.75 * Math.max(0, 1 - k / 3.2); } });
      dust.visible = u > 0 && u < 1.2; if (dust.visible) { dust.position.set(3.0, 0.35 + u * 0.5, -17); dust.scale.set(0.5 + u * 1.2, 0.9 + u * 0.8, 0.5 + u * 1.2); dust.material.opacity = 0.85 * (1 - u / 1.2); }
      birds.forEach((b, i) => { const k = u - (i % 4) * 0.05; b.visible = k > 0 && k < 4.5; if (!b.visible) return; const a = 0.4 + (i % 5) * 0.12, sp = 3.2 + (i % 3) * 0.7; b.position.set(-4 + (i % 4) * 0.5 + k * sp * Math.cos(a), 4.2 + (i % 3) * 0.3 + k * sp * Math.sin(a) * 0.8, -9 + (i % 5) * 0.3 - k * 0.6); b.rotation.y = Math.PI / 2 - 0.2; b.rotation.z = Math.sin(a) * 0.4; const fl = Math.sin(t * 34 + i * 1.7) * 0.9; b.__w[0].rotation.z = fl; b.__w[1].rotation.z = -fl; }); });
  }
  const _camAt = camAt;
  camAt = function (t) { _camAt(t); if (shotT !== null) { const u = t - shotT; if (u > 0 && u < 0.2) { const a = 0.04 * (1 - u / 0.2); CAM.position.x += Math.sin(u * 190) * a; CAM.position.y += Math.cos(u * 230) * a * 0.7; CAM.updateMatrixWorld(); } } };
  const old = window.draw3d;
  window.draw3d = (t) => { if (SCN && !shotInit) initShot(); setGrade(t); old(t); };
})();
