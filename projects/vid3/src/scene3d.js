// buildSceneI(name, spec): illustrated version of buildScene. Heroes are illus() characters sized by feet y; background is the rich UK street (or a room);
// the camera cuts to a medium shot on whoever speaks; cards, stamps and icons live in a screen-space overlay.
// 3D version: the world and the actors are drawn by world3d.js on #c3d; this keeps the same overlay beats (cards, lists, stamps, icons...).
function buildSceneI(name, sp) {
  const c = S(name), w = win(name), T = w.T, D = w.D, L = LS(name), st = (i) => L[i].start, en = (i) => L[i].start + L[i].dur;
  init3d(name, sp); const RECTS = [];
  const ov = box(c, { left: 0, top: 0, width: W, height: H, zIndex: 60 });
  (sp.beats || []).forEach((b) => { const t = (b.l === undefined ? T : st(b.l)) + (b.dt || 0), out = b.hold !== undefined ? t + b.hold : (b.until === undefined ? undefined : (b.until === 'end' ? T + D - 0.4 : en(b.until) + 0.4)), a = Object.assign({}, b, { T: t, out });
    if (['card', 'head'].includes(b.t) && a.out !== undefined && a.out < t + 3.0) a.out = t + 3.0;   // date cards stay readable for at least 3 s
    if (['card', 'list', 'phone', 'icon'].includes(b.t)) (window.CARDS3 = window.CARDS3 || []).push({ t, out, x: (b.x || 640) + (b.w || 300) / 2 * (b.t === 'list' ? 0 : 0) });
    if (b.t === 'stamp' && a.out === undefined) a.out = t + 3.4;
    if (['card', 'list', 'phone', 'head'].includes(b.t)) { const bw = b.w || (b.t === 'phone' ? 200 : 420), bh = b.h || (b.t === 'list' ? ((b.title ? 64 : 20) + (b.items || []).length * 60 + 18) : (b.t === 'phone' ? 360 : 110)); RECTS.push({ t, out: out === undefined ? t + 6 : out, x0: b.x - bw / 2 - 10, x1: b.x + bw / 2 + 14, y0: (b.t === 'head' ? b.y : b.y - bh / 2) - 8, y1: (b.t === 'head' ? b.y + (b.size || 64) * 1.2 : b.y + bh / 2) + 12 }); }
    if (b.t === 'stamp') { const sw = (b.w || 300) + 20, sh = 100, t1 = a.out === undefined ? t + 3.4 : a.out, act = RECTS.filter((r) => r.t < t1 && r.out > t), hit = (x, y) => act.some((r) => x - sw / 2 < r.x1 && x + sw / 2 > r.x0 && y - sh / 2 < r.y1 && y + sh / 2 > r.y0);
      if (hit(a.x, a.y)) { const cand = []; act.forEach((r) => { cand.push([a.x, r.y1 + sh / 2], [a.x, r.y0 - sh / 2], [r.x0 - sw / 2, a.y], [r.x1 + sw / 2, a.y]); }); cand.push([640, 520], [640, 70], [300, 520], [980, 520]); const ok = cand.find(([x, y]) => x - sw / 2 > 8 && x + sw / 2 < 1272 && y > 60 && y < 530 && !hit(x, y)); if (ok) { a.x = ok[0]; a.y = ok[1]; } }
      RECTS.push({ t, out: t1, x0: a.x - sw / 2, x1: a.x + sw / 2, y0: a.y - sh / 2, y1: a.y + sh / 2 }); }
    if (b.t === 'card') { a.size = Math.round((b.size || 30) * 1.12); card(ov, a); } else if (b.t === 'list') listCard(ov, a); else if (b.t === 'icon') iconBox(ov, a); else if (b.t === 'stamp') stamp(ov, a); else if (b.t === 'head') headline(ov, a); else if (b.t === 'burst') burst(ov, a);
    else if (b.t === 'phone') { const ph = phone(ov, a); if (out !== undefined) tl.to(ph.el, { opacity: 0, duration: 0.3 }, out); } else if (b.t === 'sfx') sfx(b.name, t, b.vol);
    else if (b.t === 'html') { const e = box(ov, Object.assign({ left: b.x, top: b.y, width: b.w, height: b.h, opacity: 0 }, b.css || {}), b.html); pop(e, t, { out, rot: b.rot || 0 }); } });
  return {};
}
