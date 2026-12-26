// mocap_ww.js: real motion-capture style animation (CC0 mesh2motion clips, baked by ww2-job/work/bake.py into clips_data.js) retargeted onto our rig.
// OPT-IN: a scene spec with  mocap:true  (or window.MOCAP_ALL = true) turns it on; cast entry  mocap:false  opts one character out.
// Retarget idea (no rest-pose matching needed): spine/neck/head use WORLD rotation deltas from the source rest pose; arms and legs use absolute WORLD bone DIRECTIONS
// (our bone hangs along -Y, so world rotation = swing(-Y -> dir); local = conj(parent world) * world). Hips height is solved in the baker so the lowest foot touches the ground.
// Spec API:  cast {key, x, act:'idle_talk'|'auto'|<clip>}   beats {t:'act', key, l, dt, clip:'point', loop:false, hold:secs}   {t:'walk', key, l, dt, from:px, to:px, clip:'walk'}
// Clips: idle idle2 fold listen hurt talk talk_help talk_open talk_two shrug point reach wave nod no clap cheer fist angry sit sit_talk kneel pickup salute walk walk_relaxed walk_happy walk_hurt walk_carry walk_formal jog dance
// Walkers: with mocap on, walkPose() (background walkers, entrances) plays the mocap walk, phase driven by distance walked (cycle length measured from the clip, so no sliding).
(function () {
  const CL = window.MOCAP_CLIPS; if (!CL) return;
  const XF = 0.32, POOL = { small: ['talk', 'talk', 'idle2', 'reach'], big: ['talk', 'reach', 'point', 'talk', 'fist', 'point'], mad: ['point', 'reach', 'fist', 'talk'], sad: ['hurt', 'talk', 'hurt', 'fold'], sly: ['talk', 'shrug', 'reach', 'talk'] }, /* excluded on purpose (measured): talk_open/pickup bend the spine 60+ deg (looks like a bow), angry lunges (head 95 deg), talk_two/cheer raise both arms overhead (use only as explicit acts) */ EMP = { calm: 'small', story: 'small', hush: 'small', excited: 'big', cheer: 'big', surprised: 'big', panic: 'big', angry: 'mad', sad: 'sad', worried: 'sad', sly: 'sly' }, IDLES = ['idle', 'idle2', 'fold', 'idle'], LISTENS = ['listen', 'idle2', 'listen', 'fold'];
  const DEC = {};
  function clip(n) { const c = CL[n]; if (!c) return null; if (!DEC[n]) { const s = atob(c.d), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const q = new Int16Array(u.buffer), f = new Float32Array(q.length); for (let i = 0; i < q.length; i++) f[i] = q[i] / 10000; DEC[n] = { f, n: c.n, loop: !!c.loop, dur: c.dur, spd: c.spd, cyc: c.cyc, p0: c.p0 }; } return DEC[n]; }
  const NF = 67;
  function norm(v) { for (let g = 0; g < 16; g++) { const o = g * 4, l = Math.hypot(v[o], v[o + 1], v[o + 2], v[o + 3]) || 1; for (let i = 0; i < 4; i++) v[o + i] /= l; } return v; }
  function lerpV(a, b, u, out, sgs) { out = out || new Float32Array(NF); for (let g = 0; g < 16; g++) { const o = g * 4; let d = a[o] * b[o] + a[o + 1] * b[o + 1] + a[o + 2] * b[o + 2] + a[o + 3] * b[o + 3]; const sg = sgs ? sgs[g] : (d < 0 ? -1 : 1); d = sg * d; // sgs: sign fixed at the start of a fade, so near-180-degree pairs cannot flip mid-fade
      let w0 = 1 - u, w1 = u; if (d < 0.9995 && d > -0.9995) { const th = Math.acos(Math.max(-1, Math.min(1, d))), sn = Math.sin(th); w0 = Math.sin((1 - u) * th) / sn; w1 = Math.sin(u * th) / sn; } for (let i = 0; i < 4; i++) out[o + i] = a[o + i] * w0 + sg * b[o + i] * w1; }   // slerp (shortest arc)
    for (let i = 64; i < NF; i++) out[i] = a[i] + (b[i] - a[i]) * u; return norm(out); }
  function sample(name, tt, loopOv) { const c = clip(name); if (!c) return null; const loop = loopOv === undefined ? c.loop : loopOv; let f = Math.max(0, tt) * 24, i0, i1;
    if (loop) { f = ((f % c.n) + c.n) % c.n; i0 = Math.floor(f); i1 = (i0 + 1) % c.n; } else { f = Math.min(f, c.n - 1); i0 = Math.floor(f); i1 = Math.min(i0 + 1, c.n - 1); }
    const u = f - i0, A = c.f.subarray(i0 * NF, i0 * NF + NF), B = c.f.subarray(i1 * NF, i1 * NF + NF); return lerpV(A, B, u); }
  // ---- apply a sampled frame to a rig
  const Q = () => new THREE.Quaternion(), tq = [Q(), Q(), Q(), Q(), Q(), Q(), Q(), Q()], DOWN = new THREE.Vector3(0, -1, 0), tv = new THREE.Vector3(), tv2 = new THREE.Vector3();
  const conj = (q) => q.clone().conjugate();
  function swing(from, dx, dy, dz) { tv.set(dx, dy, dz).normalize(); return new THREE.Quaternion().setFromUnitVectors(from, tv); }
  const RD = window.MOCAP_RESTDIR.map((d) => swing(DOWN, d[0], d[1], d[2])); // rest orientation of each limb bone (our bone hangs along -Y; no twist)
  function apply(P, v) {
    const D = [], qd = (i) => new THREE.Quaternion(v[i * 4], v[i * 4 + 1], v[i * 4 + 2], v[i * 4 + 3]).normalize(); for (let i = 0; i < 4; i++) D.push(qd(i));
    P.hips.quaternion.copy(D[0]); P.torso.quaternion.copy(conj(D[0]).multiply(D[1])); if (P.neck) { P.neck.quaternion.copy(conj(D[1]).multiply(D[2])); P.head.quaternion.copy(conj(D[2]).multiply(D[3])); } else P.head.quaternion.copy(conj(D[1]).multiply(D[3]));
    P.hips.position.set(v[64], v[65], v[66]);
    [0, 1].forEach((i) => { const A = P.arms[i], L = P.legs[i], b = 4 + i * 6, r = i * 6, W = (j) => qd(b + j).multiply(RD[r + j]); // world = delta * rest swing: continuous twist, no singularity
      const wu = W(0), wf = W(1), wh = W(2), wt = W(3), wc = W(4), wb = W(5);
      A.sh.quaternion.copy(conj(D[1]).multiply(wu)); A.el.quaternion.copy(conj(wu).multiply(wf)); if (A.wr) A.wr.quaternion.copy(conj(wf).multiply(wh));
      L.hp.quaternion.copy(conj(D[0]).multiply(wt)); L.kn.quaternion.copy(conj(wt).multiply(wc)); if (L.ft) L.ft.quaternion.copy(conj(wc).multiply(wb)); });
  }
  // ---- timelines
  const hash = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647 + 12345) >>> 0; h = ((h ^ (h >>> 13)) * 1274126177) >>> 0; return (h ^ (h >>> 16)) >>> 0; };
  const MC = window.MOCAP = { evalAt: (s, i, t) => evalAt(s, i, t), on: false, spec: null, TL: {}, sample, apply, clip, walkers: true };
  const linesOf = () => LINES.map((l, i) => Object.assign({ i }, l));
  function auto(k, a, b, segs, base) {
    const ls = linesOf(), kid = k.length * 31 + k.charCodeAt(0); let t = a, n = 0;
    while (t < b - 0.01) {
      const mine = ls.find((l) => KEY3[l.who] === k && t >= l.start - 0.2 && t < l.start + l.dur - 0.3), other = ls.find((l) => KEY3[l.who] && KEY3[l.who] !== k && t >= l.start && t < l.start + l.dur);
      if (mine) { const nm = base && base !== 'auto' && 0 ? base : (POOL[EMP[mine.emo] || 'small'])[hash(kid, mine.i, n++) % 4], c = clip(nm), end = mine.start + mine.dur; segs.push({ t0: t, clip: nm, loop: c.loop }); t += c.loop ? Math.min(c.dur, Math.max(0.5, end - t)) : Math.max(0.4, c.dur - 0.25); }
      else { const nxt = ls.filter((l) => KEY3[l.who] === k && l.start - 0.2 > t).map((l) => l.start - 0.2)[0], hh = hash(kid, Math.floor(t * 2), n++), nm = (base && base !== 'auto') ? base : (other && hh % 4 === 0 && other.start + other.dur - t > 1.0 ? 'nod' : (other ? LISTENS : IDLES)[hh % 4]), c = clip(nm); segs.push({ t0: t, clip: nm, loop: c.loop }); if (!c.loop) { t += c.dur - 0.15; continue; } t += Math.max(0.6, Math.min(c.dur, nxt === undefined ? 9e9 : nxt - t)); }
    }
  }
  const IW = (u, a, b) => { const T = a / 2 + (1 - b - a) + b / 2; const x = u < a ? u * u / (2 * a) : u <= 1 - b ? a / 2 + (u - a) : a / 2 + (1 - b - a) + (u - (1 - b)) - (u - (1 - b)) * (u - (1 - b)) / (2 * b); return x / T; }; // walked fraction with ramp up/down; returns 0..1 of total distance, T normalised so that cruise speed = D/(dur*(...))
  function build(k) {
    const sp = MC.spec || {}, segs = [], ct = (sp.cast || []).find((c) => c.key === k) || {}, base = ct.act === 'idle_talk' ? 'auto' : (ct.act || 'auto');
    const T0 = (typeof win === 'function' && sp.__name) ? win(sp.__name).T : 0, L = (typeof LS === 'function' && sp.__name) ? LS(sp.__name) : LINES;
    const ev = (sp.beats || []).filter((b) => (b.t === 'act' || b.t === 'walk') && b.key === k).map((b) => Object.assign({}, b, { T: (b.l === undefined ? T0 : (L[b.l] ? L[b.l].start : 0)) + (b.dt || 0) })).sort((p, q) => p.T - q.T);
    let cur = 0; const end = DUR + 2;
    ev.forEach((b, i) => { auto(k, cur, b.T, segs, base); const nxtT = i + 1 < ev.length ? ev[i + 1].T : end;
      if (b.t === 'walk') { const nm = b.clip || 'walk', c = clip(nm); if (!c || !c.spd) { cur = b.T; return; } const x0 = b.from !== undefined ? worldX(b.from) : (CHARS[k] ? CHARS[k].base : 0), x1 = worldX(b.to), Dd = Math.abs(x1 - x0), a = 0.12, bb = 0.22, Tt = a / 2 + (1 - bb - a) + bb / 2, dur = b.dur || Dd / (c.spd * (1 / Tt) * 1) * 1.0 * 1 / 1;
        const durW = b.dur || (Dd * Tt / c.spd); segs.push({ t0: b.T, clip: nm, loop: true, xf: 0.16, walk: { x0, x1, dur: durW, spd: c.spd, a, b: bb, Tt, ry0: CHARS[k] ? CHARS[k].rry : 0 } }); cur = b.T + durW + 0.05; return; }
      const nm = b.clip, c = clip(nm); if (!c) { cur = b.T; return; } const lp = b.loop === undefined ? c.loop : !!b.loop; segs.push({ t0: b.T, clip: nm, loop: lp }); cur = lp ? (b.hold !== undefined ? b.T + b.hold : nxtT) : Math.min(nxtT, b.T + c.dur - 0.25); });
    auto(k, cur, end, segs, base); segs.sort((p, q) => p.t0 - q.t0); return segs;
  }
  function segTime(s, t) { if (s.walk) { const w = s.walk, u = Math.min(1, Math.max(0, (t - s.t0) / w.dur)), d = IW(u, w.a, w.b) * Math.abs(w.x1 - w.x0); return d / w.spd + (clip(s.clip).p0 || 0); } return t - s.t0; }
  function evalAt(segs, i, t) { const s = segs[i], v = sample(s.clip, segTime(s, t), s.loop); if (i > 0 && s.xf2 === undefined) { const A = evalAt(segs, i - 1, s.t0), B = sample(s.clip, segTime(s, s.t0), s.loop); let m = 0; s.sg = new Int8Array(16); for (let g = 0; g < 16; g++) { const o = g * 4, dd = A[o] * B[o] + A[o + 1] * B[o + 1] + A[o + 2] * B[o + 2] + A[o + 3] * B[o + 3], d = Math.abs(dd); s.sg[g] = dd < 0 ? -1 : 1; if (g < 4) continue; m = Math.max(m, 2 * Math.acos(Math.min(1, d)) * 57.3); } s.xf2 = Math.max(s.xf || XF, Math.min(0.75, m / 240)); } // fade length grows with the pose distance (max about 240 deg/s)
    const xf = s.xf2 || XF; if (i > 0 && t - s.t0 < xf) { const u = (t - s.t0) / xf; return lerpV(evalAt(segs, i - 1, t), v, u * u * (3 - 2 * u), undefined, s.sg); } if (s.sg) { for (let g = 0; g < 16; g++) if (s.sg[g] < 0) for (let j = 0; j < 4; j++) v[g * 4 + j] = -v[g * 4 + j]; } return v; } // after a fade keep the fade's quaternion signs (continuous)
  function segAt(segs, t) { let i = 0; while (i + 1 < segs.length && segs[i + 1].t0 <= t) i++; return i; }
  const isOn = (k) => { const ct = ((MC.spec && MC.spec.cast) || []).find((c) => c.key === k); return !!(MC.spec && MC.spec.mocap || window.MOCAP_ALL) && !(ct && ct.mocap === false); };
  const _init = init3d; init3d = function (name, sp) { MC.spec = sp; sp.__name = name; MC.TL = {}; MC.on = !!(sp.mocap || window.MOCAP_ALL); const r = _init.apply(this, arguments); for (const k in CHARS) { CHARS[k].rry = CHARS[k].root.rotation.y; } return r; };
  const _pose = pose;
  pose = function (k, t) {
    _pose(k, t); const P = CHARS[k]; if (!P || !isOn(k) || !P.root.visible) return;
    const ov = new THREE.Quaternion().setFromEuler(P.head.rotation); // keep look-at / nod spring from pose()
    const segs = MC.TL[k] || (MC.TL[k] = build(k)), i = segAt(segs, t), v = evalAt(segs, i, t); apply(P, v); P.head.quaternion.multiply(ov);
    // walk beats: root travel + facing
    const wl = segs.filter((s) => s.walk && s.t0 <= t + 0.5);
    if (wl.length) { const s = wl[wl.length - 1], w = s.walk, u = (t - s.t0) / w.dur, dir = w.x1 >= w.x0 ? 1 : -1, d = IW(Math.min(1, Math.max(0, u)), w.a, w.b), x = w.x0 + (w.x1 - w.x0) * d, face = dir * Math.PI / 2;
      P.root.position.x = x; const tIn = Math.min(1, Math.max(0, (t - s.t0 + 0.3) / 0.3)), tOut = Math.min(1, Math.max(0, (t - s.t0 - w.dur) / 0.5)), sm = (z) => z * z * (3 - 2 * z); P.root.rotation.y = (1 - sm(tOut)) * (w.ry0 + (face - w.ry0) * sm(tIn)) + sm(tOut) * w.ry0; P.base = x; POSX[k] = x; }
    if ((P.o.hold || P.o.headLoad) && window.holdPose) P.arms.forEach((A) => window.holdPose(P, A, t));
  };
  // ---- background walkers / entrances: replace the procedural gait by the mocap walk when on
  const _wp = walkPose, VAR = ['walk', 'walk', 'walk_relaxed', 'walk_happy', 'walk', 'walk_formal'], seen = new WeakMap();
  walkPose = function (P, d, sc, ph) { if (!MC.on || !MC.walkers) return _wp(P, d, sc, ph); if (sc === undefined) sc = 1; if (ph === undefined) ph = 0;
    let nm = seen.get(P); if (!nm) { nm = VAR[hash(Math.round((P.hips.position.x + 7) * 1000) % 977, P.legs.length, Math.round(ph * 100)) % VAR.length]; if (P.o && P.o.hold) nm = 'walk_formal'; seen.set(P, nm); }
    const c = clip(nm), phi = d / (sc * c.cyc) + ph / (Math.PI * 2), v = sample(nm, phi * c.dur, true); apply(P, v); };
  MC.walkNames = VAR;
})();
