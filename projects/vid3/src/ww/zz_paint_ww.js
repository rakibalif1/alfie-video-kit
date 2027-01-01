// WW task 3 (painted look): hand-painted characters + screen-space Kuwahara paint filter. Loaded LAST (zz_) so its makeChar wrapper is the outermost.
// Switches: window.NO_PAINT_WW=true disables the whole file; FX.paintFilter (screen filter), FX.paintStrength 0..1, FX.paintQ 'full'|'half'|'off', FX.paintChars (painted textures/ramp/geometry).
(function () {
  if (window.NO_PAINT_WW) return;
  if (FX.paintFilter === undefined) FX.paintFilter = true;
  if (FX.paintStrength === undefined) FX.paintStrength = 0.7;
  if (FX.paintQ === undefined) FX.paintQ = 'half';
  if (FX.paintChars === undefined) FX.paintChars = true;
  Object.assign(FX, window.PAINT_CFG || {});
  const C = (h) => new THREE.Color(h);

  // ---- (1a) soft painted toon ramp: 4 bands with soft gouache edges (shared texture, mutated in place before first upload)
  if (FX.paintChars) {
    const W = 64, d = new Uint8Array(W * 4), S = [[140, 128, 170], [178, 168, 200], [214, 204, 226], [255, 252, 244]], E = [0.26, 0.47, 0.70], EW = 0.12;
    const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < W; i++) { const u = (i + 0.5) / W; let L = 0; for (const e of E) L += ss(e - EW, e + EW, u); const k = Math.min(2, Math.floor(L)), f = L - k;
      for (let c = 0; c < 3; c++) d[i * 4 + c] = Math.round(S[k][c] + (S[Math.min(3, k + 1)][c] - S[k][c]) * f); d[i * 4 + 3] = 255; }
    gradMap.image = { data: d, width: W, height: 1 }; gradMap.minFilter = gradMap.magFilter = THREE.LinearFilter; gradMap.generateMipmaps = false; gradMap.needsUpdate = true;
  }

  // ---- (1b) painted textures: gouache strokes, colour variation, paper tooth (cached per colour+kind)
  const PT = {}, hsl = (hex) => { const o = {}; C(hex).getHSL(o); return o; };
  const col = (h, s, l) => 'hsl(' + ((h * 360 + 360) % 360).toFixed(0) + ',' + Math.round(Math.max(0, Math.min(1, s)) * 100) + '%,' + Math.round(Math.max(0, Math.min(1, l)) * 100) + '%)';
  function stroke(c, x, y, len, w, ang, wob, style, W, H) { for (const ox of [0, -W, W]) { if (x + ox < -len - w || x + ox > W + len + w) continue; c.strokeStyle = style; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); const dx = Math.sin(ang) * len, dy = Math.cos(ang) * len; c.moveTo(x + ox, y); c.quadraticCurveTo(x + ox + dx * 0.5 + wob, y + dy * 0.5, x + ox + dx, y + dy); c.stroke(); } }
  function paintTex(hex, kind) {
    const key = hex + kind; if (PT[key]) return PT[key]; const h = hsl(hex), r = R3(hex % 9973 + kind.length * 31), W = 256;
    const t = cv(W, W, (c) => {
      c.fillStyle = '#' + C(hex).getHexString(); c.fillRect(0, 0, W, W);
      const dark = h.l < 0.22, lo = dark ? 0.10 : 0.07, nb = kind === 'hair' ? 0 : 12;
      for (let i = 0; i < nb; i++) { const x = r() * W, y = r() * W, rad = 34 + r() * 50, g = c.createRadialGradient(x, y, 0, x, y, rad), up = r() < 0.5; g.addColorStop(0, col(h.h + (up ? 0.012 : -0.01), h.s * (up ? 1.0 : 1.08), h.l + (up ? 0.07 : -0.06)).replace('hsl', 'hsla').replace(')', ',0.34)')); g.addColorStop(1, col(h.h, h.s, h.l).replace('hsl', 'hsla').replace(')', ',0)')); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); } // soft blotches
      const n = kind === 'hair' ? 230 : kind === 'cloth' ? 190 : kind === 'skin' ? 170 : 120;
      for (let i = 0; i < n; i++) { const up = r() < 0.5, dl = (up ? 1 : -1) * (lo * (0.4 + r())), hue = h.h + (kind === 'skin' ? 0.012 * (up ? 1 : -0.6) : (r() - 0.5) * 0.02); const a = kind === 'hair' ? 0.28 + r() * 0.3 : 0.10 + r() * 0.16;
        const w = kind === 'hair' ? 2.5 + r() * 4 : 6 + r() * 10, len = kind === 'hair' ? 70 + r() * 90 : 26 + r() * 50, ang = kind === 'cloth' ? (r() - 0.5) * 0.5 : (r() - 0.5) * 0.35;
        stroke(c, r() * W, r() * W - len * 0.5, len, w, ang, (r() - 0.5) * 14, col(hue, h.s * (0.95 + r() * 0.15), h.l + dl * (kind === 'hair' ? 1.6 : 1)).replace('hsl', 'hsla').replace(')', ',' + a.toFixed(2) + ')'), W, W); }
      if (kind === 'hair') { for (let i = 0; i < 16; i++) stroke(c, r() * W, r() * W - 50, 60 + r() * 60, 2 + r() * 2.5, (r() - 0.5) * 0.2, (r() - 0.5) * 8, col(h.h + 0.02, h.s * 0.7 + 0.1, h.l + 0.2 + r() * 0.12).replace('hsl', 'hsla').replace(')', ',' + (0.35 + r() * 0.2).toFixed(2) + ')'), W, W); // light strand groups
        const g = c.createLinearGradient(0, 0, 0, W); g.addColorStop(0, 'rgba(255,240,215,0)'); g.addColorStop(0.28, 'rgba(255,240,215,0.2)'); g.addColorStop(0.42, 'rgba(255,240,215,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); } // painted sheen band
      if (kind === 'cloth') { c.strokeStyle = 'rgba(30,20,50,.13)'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = 12 + i * 40 + r() * 10; c.beginPath(); c.moveTo(x, 6); c.bezierCurveTo(x + 10, 70, x - 9, 150, x + 4, W - 6); c.stroke(); } c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = 20 + i * 40 + r() * 10 + 6; c.beginPath(); c.moveTo(x, 6); c.bezierCurveTo(x + 10, 70, x - 9, 150, x + 4, W - 6); c.stroke(); } } // cloth folds + fold highlights
      c.lineCap = 'butt'; for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * W, L = 20 + r() * 36; c.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,.045)' : 'rgba(30,20,40,.05)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 4, y + L); c.stroke(); } // dry-brush bristle lines
      const im = c.getImageData(0, 0, W, W), D = im.data; for (let i = 0; i < D.length; i += 4) { const nz = (r() - 0.5) * 9; D[i] += nz; D[i + 1] += nz; D[i + 2] += nz; } c.putImageData(im, 0, 0); // paper tooth
    }, false); return PT[key] = t; }
  const REV = new Map(); let revN = -1;
  function rev() { const n = Object.keys(PCOL).length + Object.keys(CLOTHT).length; if (n === revN) return REV; revN = n; for (const k in PCOL) REV.set(PCOL[k], { hex: +k, kind: 'flat' }); for (const k in CLOTHT) REV.set(CLOTHT[k], { hex: parseInt(k), kind: 'cloth' }); return REV; }

  // ---- (1c) material shader: painted light baked by direction (warm top-left, cool bottom-right) + gentle two-colour rim
  function paintMat(m, rim) {
    if (!m.isMeshToonMaterial || (m.userData.pfx === (rim ? 2 : 1) || m.userData.pfx === 2)) return; m.userData.pfx = rim ? 2 : 1;
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `vec3 pnn = normalize(normal); float ppl = dot(pnn, normalize(vec3(-0.5, 0.65, 0.58)));
 outgoingLight *= mix(vec3(0.86, 0.90, 1.06), vec3(1.07, 1.02, 0.92), smoothstep(-0.55, 0.65, ppl));
 ${rim ? 'float rimF = pow(1.0 - clamp(dot(pnn, normalize(vViewPosition)), 0.0, 1.0), 2.6); vec3 rimC = mix(vec3(0.50, 0.66, 1.0), vec3(1.0, 0.82, 0.62), smoothstep(-0.25, 0.45, -pnn.x * 0.6 + pnn.y * 0.5)); outgoingLight += rimC * rimF * 0.22;' : ''}
#include <opaque_fragment>`); };
    m.customProgramCacheKey = () => 'paint' + (rim ? 2 : 1); m.needsUpdate = true; }
  if (FX.paintChars) addRim = function (root) { root.traverse((o) => { if (o.isMesh && o.material) paintMat(o.material, !!FX.rim); }); };

  // ---- (1d)/(3) rounder geometry: smoother limbs/torso, subdivided small spheres (radius, parameters, scale and pivots are unchanged)
  if (FX.paintChars) {
    const PTC = {};
    tcap = function (r1, r2, len) { const k = r1 + '_' + r2 + '_' + len; if (PTC[k]) return PTC[k]; const pts = [], n = 7; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r2 + 0.0005, -len / 2 - Math.cos(a) * r2)); } for (let i = 0; i <= n; i++) { const a = (1 - i / n) * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r1 + 0.0005, len / 2 + Math.cos(a) * r1)); } return PTC[k] = new THREE.LatheGeometry(pts, 20); };
  }
  function smoothGeo(root) {
    root.traverse((m) => { const g = m.isMesh && m.geometry; if (!g || m.userData.pg) return; m.userData.pg = 1; const p = g.parameters;
      if (g.type === 'LatheGeometry' && p.segments === 16 && p.points.length === 10) { const q = p.points, sp = new THREE.SplineCurve(q.slice(1, 9)).getPoints(34).map((v) => new THREE.Vector2(Math.max(0.001, v.x), v.y)); m.geometry = new THREE.LatheGeometry([q[0], ...sp, q[9]], 32); }
      else if (g.type === 'SphereGeometry' && p.widthSegments < 16 && p.radius < 0.12) { g.computeBoundingBox(); const b = g.boundingBox, s = [(b.max.x - b.min.x) / (2 * p.radius), (b.max.y - b.min.y) / (2 * p.radius), (b.max.z - b.min.z) / (2 * p.radius)]; if (p.thetaLength === Math.PI && p.phiLength > 6.2) { const ng = new THREE.SphereGeometry(p.radius, 20, 14); ng.scale(s[0], s[1], s[2]); m.geometry = ng; } }
    }); }
  const KIND_HAIR = (P, m, o) => { for (let a = m.parent; a; a = a.parent) if (a === P.head) return true; return false; };
  const mc0 = makeChar;
  makeChar = function (o) {
    const P = mc0(o); if (!FX.paintChars || !P || !P.root) return P; const R = rev(), skinH = o.skin, hairH = o.hair || 0x222222; smoothGeo(P.root);
    P.root.traverse((m) => { if (m.isMesh && m.material && m.material.isMeshBasicMaterial && m.material.map === P.faceT) { const fm = m.material; fm.blending = THREE.CustomBlending; fm.blendEquation = THREE.AddEquation; fm.blendSrc = THREE.SrcAlphaFactor; fm.blendDst = THREE.OneMinusSrcAlphaFactor; fm.blendEquationAlpha = THREE.AddEquation; fm.blendSrcAlpha = THREE.ZeroFactor; fm.blendDstAlpha = THREE.ZeroFactor; fm.alphaTest = 0.04; fm.needsUpdate = true; } // face features write alpha 0 = keep-crisp mask for the paint filter
      if (!m.isMesh || !m.material || !m.material.isMeshToonMaterial) return; const mt = m.material, e = R.get(mt.map); if (!e || mt.userData.pt) return; mt.userData.pt = 1;
      const kind = e.hex === skinH ? 'skin' : (e.hex === hairH && KIND_HAIR(P, m, o)) ? 'hair' : e.kind; mt.map = paintTex(e.hex, kind); paintMat(mt, false); });
    return P; };

  // ---- faces: soft cheek blush, painted eyelids, nose shading (on top of the existing face canvas; the depth-tested disc is unchanged)
  const df0 = drawFace;
  drawFace = function (P, open, round, brow, blink, smile, look) {
    df0(P, open, round, brow, blink, smile, look); if (!FX.paintChars) return; const c = P.faceC.getContext('2d'), o = P.o, L = (() => { const k = C(o.skin); return 0.299 * k.r + 0.587 * k.g + 0.114 * k.b; })(), dk = L < 0.4;
    c.save(); c.globalCompositeOperation = 'destination-over'; for (const s of [-1, 1]) { const g = c.createRadialGradient(128 + s * 60, 160, 0, 128 + s * 60, 160, 34); g.addColorStop(0, dk ? 'rgba(150,50,40,.30)' : 'rgba(232,110,100,.34)'); g.addColorStop(1, 'rgba(232,110,100,0)'); c.fillStyle = g; c.fillRect(128 + s * 60 - 36, 124, 72, 72); } c.restore(); // blush
    c.save(); c.lineCap = 'round'; for (const s of [-1, 1]) { const cx = 128 + s * 46, cy = 108, top = cy - 22 * (1 - blink * 0.92); c.strokeStyle = dk ? 'rgba(20,10,8,.55)' : 'rgba(86,44,32,.5)'; c.lineWidth = 3.5; c.beginPath(); c.ellipse(cx, top + 14, 30, 16, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); // upper lid crease
      c.strokeStyle = 'rgba(40,22,16,.35)'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(cx, cy + 6, 25, 17 * (1 - blink * 0.9), 0, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); } // lower lash line
    const gn = c.createRadialGradient(140, 152, 0, 140, 152, 20); gn.addColorStop(0, dk ? 'rgba(15,6,4,.28)' : 'rgba(110,56,36,.22)'); gn.addColorStop(1, 'rgba(110,56,36,0)'); c.fillStyle = gn; c.fillRect(116, 130, 48, 46); // nose side shade
    c.fillStyle = dk ? 'rgba(255,225,190,.22)' : 'rgba(255,245,230,.3)'; c.beginPath(); c.ellipse(124, 146, 5, 7, -0.3, 0, 7); c.fill(); c.restore(); P.faceT.needsUpdate = true; }; // nose highlight

  // ---- (2) screen-space paint filter on the 3D layer only (DOM cards/captions are drawn above and stay crisp)
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const kuwFS = `varying vec2 vUv; uniform sampler2D tCol; uniform vec2 uPx; uniform float uStep;
 #define KR 3
 void main(){ vec3 m[4]; float v[4]; vec2 st = uPx * uStep;
  for (int q = 0; q < 4; q++) { vec2 sg = vec2(q == 1 || q == 3 ? -1.0 : 1.0, q >= 2 ? -1.0 : 1.0); vec3 s1 = vec3(0.0), s2 = vec3(0.0);
   for (int j = 0; j <= KR; j++) for (int i = 0; i <= KR; i++) { vec3 c = texture2D(tCol, vUv + vec2(float(i), float(j)) * sg * st).rgb; s1 += c; s2 += c * c; }
   float n = float((KR + 1) * (KR + 1)); m[q] = s1 / n; vec3 va = s2 / n - m[q] * m[q]; v[q] = va.r + va.g + va.b; }
  vec3 acc = vec3(0.0); float ws = 0.0, av = 0.0; for (int q = 0; q < 4; q++) { float x = 60.0 * v[q]; float w = 1.0 / (1.0 + x * x * x * x + 1e-4); acc += m[q] * w; ws += w; av += v[q]; }
  gl_FragColor = vec4(acc / ws, clamp(av * 0.25 * 12.0, 0.0, 1.0)); }`;
  const compFS = `varying vec2 vUv; uniform sampler2D tOrig; uniform sampler2D tKuw; uniform vec2 uPx; uniform float uS, uPaper, uEdge;
 float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
 float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }
 float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
 void main(){ vec3 o = texture2D(tOrig, vUv).rgb; vec4 k = texture2D(tKuw, vUv);
  float ml = min(lum(o), min(min(lum(texture2D(tOrig, vUv + vec2(uPx.x, 0.0)).rgb), lum(texture2D(tOrig, vUv - vec2(uPx.x, 0.0)).rgb)), min(lum(texture2D(tOrig, vUv + vec2(0.0, uPx.y)).rgb), lum(texture2D(tOrig, vUv - vec2(0.0, uPx.y)).rgb)))); // ink-dark neighbourhood
  float ink = 1.0 - smoothstep(0.012, 0.05, ml); // linear-light luma of the ink colour is about 0.01
  float fa = 1.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) fa = min(fa, texture2D(tOrig, vUv + vec2(float(i), float(j)) * uPx * 3.0).a); // face features (alpha 0) dilated
  float s = uS * (1.0 - 0.85 * ink) * (1.0 - 0.92 * (1.0 - fa)); vec3 c = mix(o, k.rgb, s);
  c *= 1.0 - uEdge * smoothstep(0.02, 0.35, k.a) * (1.0 - ink); // pigment pooling at colour edges
  vec2 px = vUv / uPx; float g = (hs(floor(px)) - 0.5) * 0.7 + (vn(px * 0.18) - 0.5) * 0.9 + (vn(px * vec2(0.03, 0.5)) - 0.5) * 0.5; c *= 1.0 + uPaper * g; // paper tooth + fibre, fixed to the page
  gl_FragColor = vec4(max(c, 0.0), 1.0); }`;
  const ip0 = initPost;
  initPost = function () {
    ip0(); const P = POST; if (!P || !FX.paintFilter || FX.paintQ === 'off') return; const half = FX.paintQ === 'half', ww = half ? W3 >> 1 : W3, hh = half ? H3 >> 1 : H3, opt = { depthBuffer: false, type: THREE.HalfFloatType };
    P.kt = new THREE.WebGLRenderTarget(ww, hh, opt); P.kc = new THREE.WebGLRenderTarget(W3, H3, opt);
    const mk = (fs, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, depthTest: false, depthWrite: false });
    P.mK = mk(kuwFS, { tCol: { value: P.rt.texture }, uPx: { value: new THREE.Vector2(1 / W3, 1 / H3) }, uStep: { value: half ? 1.9 : 1.35 } });
    P.mC = mk(compFS, { tOrig: { value: P.rt.texture }, tKuw: { value: P.kt.texture }, uPx: { value: new THREE.Vector2(1 / W3, 1 / H3) }, uS: { value: FX.paintStrength }, uPaper: { value: 0.045 }, uEdge: { value: 0.10 } });
  };
  renderPost = function () {
    const P = POST; RDR.setRenderTarget(P.rt); RDR.clear(); RDR.render(SCN, CAM); let src = P.rt.texture;
    if (P.mK && FX.paintFilter && FX.paintStrength > 0 && FX.paintQ !== 'off') { P.mC.uniforms.uS.value = FX.paintStrength; P.quad.material = P.mK; RDR.setRenderTarget(P.kt); RDR.render(P.sc, P.cam); P.quad.material = P.mC; RDR.setRenderTarget(P.kc); RDR.render(P.sc, P.cam); src = P.kc.texture; }
    P.mH.uniforms.tCol.value = src; P.fin.uniforms.tCol.value = src;
    const blur = FX.lens && P.common.uLens.value > 0.05; P.fin.uniforms.uBlur.value = blur ? 1 : 0;
    if (blur) { P.quad.material = P.mH; RDR.setRenderTarget(P.hb); RDR.render(P.sc, P.cam); P.quad.material = P.mV; RDR.setRenderTarget(P.vb); RDR.render(P.sc, P.cam); }
    P.quad.material = P.fin; RDR.setRenderTarget(null); RDR.render(P.sc, P.cam);
  };
})();
