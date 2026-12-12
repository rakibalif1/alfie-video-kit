// WW camera plans + speaker map (task 1). Loaded after world3d.js. See review/1_engine_camera_REPORT.md.
// spec.cam = [{l, dt, shot, key, from, x,y,z, tx,ty,tz, dur, len}]  (l = scene line index, dt = secs offset; each entry holds until the next)
// window.KEYMAP / spec.keymap merge into KEY3 (letter -> cast key); window.NAMES {letter or castKey: 'LABEL'}, window.COLS {letter: '#hex'} for captions.
(function () {
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }, lerpN = (a, b, u) => a + (b - a) * u;
  const _init = init3d, _cam = camAt;
  init3d = function (name, sp) {
    if (window.KEYMAP) Object.assign(KEY3, window.KEYMAP); if (sp && sp.keymap) Object.assign(KEY3, sp.keymap);
    window.CAMPLAN = ((sp && sp.cam) || []).map((e, i) => Object.assign({ i }, e));
    return _init(name, sp);
  };
  const cpos = (k) => { const P = CHARS[k]; return P ? P.root.position : null; };
  const speakerAt = (t) => { let s = null; for (const l of LINES) if (t >= l.start - 0.1 && t <= l.start + l.dur + 0.15 && KEY3[l.who] && CHARS[KEY3[l.who]]) s = KEY3[l.who]; return s; };
  const mid = () => { const ks = Object.keys(CHARS); if (!ks.length) return V3(0, 0, 0); let x = 0, z = 0; ks.forEach((k) => { x += CHARS[k].root.position.x; z += CHARS[k].root.position.z; }); return V3(x / ks.length, 0, z / ks.length); };
  const roomOn = () => (typeof ENVIN !== 'undefined' && ENVIN);
  function autoPose(t) { _cam(t); const d = V3(0, 0, -1).applyQuaternion(CAM.quaternion); return { p: CAM.position.clone(), g: CAM.position.clone().addScaledVector(d, 10) }; }
  // pose of one plan entry at time t (e.t0 = its start). Shots evolve with u = (t - t0) / len.
  function shotPose(e, t) {
    const u = sm((t - e.t0) / (e.len || 10)), key = e.key || speakerAt(t) || null, k = key && cpos(key) ? key : null, cp = k ? cpos(k) : mid();
    const x = cp.x, z = cp.z, zc = roomOn() ? 8.2 : 9.4, yc = roomOn() ? 2.2 : 2.1; let p, g;
    switch (e.shot) {
      case 'auto': return autoPose(t);
      case 'wide': { const d = Math.sin(t * 0.25) * 0.5; p = V3(d, yc, zc - (t - e.t0) * 0.02); g = V3(d * 0.4, 1.7, 0); break; }
      case 'establish': p = V3(lerpN(-1.5, 0.5, u), lerpN(yc + 3.6, yc + 0.4, u), lerpN(zc + 5.5, zc - 1.2, u)); g = V3(0, lerpN(1.2, 1.7, u), 0); break;
      case 'medium': p = V3(x + 0.3 + Math.sin(t * 0.3) * 0.1, 1.55, z + 3.6 - u * 0.2); g = V3(x, 1.3, z); break;
      case 'close': p = V3(x + 0.25, 1.66, z + 3.0 - u * 0.2); g = V3(x, 1.56, z); break;
      case 'push': { const d = lerpN(7.5, 3.4, u); p = V3(x * 0.6 + lerpN(0, 0.2, u), lerpN(2.0, 1.55, u), z + d); g = V3(x, lerpN(1.7, 1.35, u), z); break; }
      case 'top': { const c = (e.x !== undefined || e.z !== undefined) ? V3(e.x || 0, 0, e.z || 0) : (k ? cp : V3(0, 0, 0)); p = V3(c.x, e.y !== undefined ? e.y : 8, c.z + 1.4); g = V3(c.x, 0.9, c.z); break; }
      case 'pan': { const x0 = e.x !== undefined ? e.x : x; p = V3(x0 + lerpN(-3.2, 3.2, u), 1.9, zc - 3.2); g = V3(p.x + 0.8, 1.6, 0); break; }
      case 'low': p = V3(x + 0.4, 0.55, z + 5.0); g = V3(x, 2.1, z); break;
      case 'over': { let f = e.from && cpos(e.from) ? e.from : null; if (!f) { let best = 1e9; for (const o in CHARS) if (o !== k) { const dd = Math.abs(CHARS[o].root.position.x - x); if (dd < best) { best = dd; f = o; } } } const fp = f ? cpos(f) : V3(x - 2, 0, z), dx = x - fp.x, dz = z - fp.z, L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L;
        p = V3(fp.x - ux * 2.7 - uz * 0.6, 1.95, fp.z - uz * 2.7 + ux * 0.6); g = V3(x, 1.62, z); break; }
      default: p = V3(0, yc, zc); g = V3(0, 1.7, 0);
    }
    if (e.x !== undefined && e.shot !== 'pan' && e.shot !== 'top') p.x = e.x; if (e.y !== undefined && e.shot !== 'top') p.y = e.y; if (e.z !== undefined && e.shot !== 'top') p.z = e.z;
    if (e.tx !== undefined) g.x = e.tx; if (e.ty !== undefined) g.y = e.ty; if (e.tz !== undefined) g.z = e.tz;
    return { p, g };
  }
  camAt = function (t) {
    const plan = window.CAMPLAN;
    if (!plan || !plan.length) return _cam(t);
    const es = plan.map((e) => Object.assign(e, { t0: (e.l === undefined ? 0 : (LINES[e.l] ? LINES[e.l].start : 0)) + (e.dt || 0) })).sort((a, b) => a.t0 - b.t0 || a.i - b.i);
    let n = -1; for (let i = 0; i < es.length; i++) if (es[i].t0 <= t) n = i;
    if (n < 0) return _cam(t);
    const cur = es[n], prev = n > 0 ? shotPose(es[n - 1], t) : autoPose(t), now = shotPose(cur, t), b = sm((t - cur.t0) / (cur.dur === undefined ? 0.9 : Math.max(0.01, cur.dur)));
    const p = prev.p.clone().lerp(now.p, b), g = prev.g.clone().lerp(now.g, b);
    CAM.position.copy(p); CAM.lookAt(g);
  };
})();
