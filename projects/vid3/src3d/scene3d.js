// buildSceneI(name, spec): illustrated version of buildScene. Heroes are illus() characters sized by feet y; background is the rich UK street (or a room);
// the camera cuts to a medium shot on whoever speaks; cards, stamps and icons live in a screen-space overlay.
// 3D version: the world and the actors are drawn by world3d.js on #c3d; this keeps the same overlay beats (cards, lists, stamps, icons...).
function buildSceneI(name, sp) {
  const c = S(name), w = win(name), T = w.T, D = w.D, L = LS(name), st = (i) => L[i].start, en = (i) => L[i].start + L[i].dur;
  init3d(name, sp);
  const ov = box(c, { left: 0, top: 0, width: W, height: H, zIndex: 60 });
  (sp.beats || []).forEach((b) => { const t = (b.l === undefined ? T : st(b.l)) + (b.dt || 0), out = b.until === undefined ? undefined : (b.until === 'end' ? T + D - 0.4 : en(b.until) + 0.4), a = Object.assign({}, b, { T: t, out });
    if (['card', 'list', 'phone', 'icon'].includes(b.t)) (window.CARDS3 = window.CARDS3 || []).push({ t, out, x: (b.x || 640) + (b.w || 300) / 2 * (b.t === 'list' ? 0 : 0) });
    if (b.t === 'stamp' && a.out === undefined) a.out = t + 3.4;
    if (b.t === 'card') { a.size = Math.round((b.size || 30) * 1.12); card(ov, a); } else if (b.t === 'list') listCard(ov, a); else if (b.t === 'icon') iconBox(ov, a); else if (b.t === 'stamp') stamp(ov, a); else if (b.t === 'head') headline(ov, a); else if (b.t === 'burst') burst(ov, a);
    else if (b.t === 'phone') { const ph = phone(ov, a); if (out !== undefined) tl.to(ph.el, { opacity: 0, duration: 0.3 }, out); } else if (b.t === 'sfx') sfx(b.name, t, b.vol);
    else if (b.t === 'html') { const e = box(ov, Object.assign({ left: b.x, top: b.y, width: b.w, height: b.h, opacity: 0 }, b.css || {}), b.html); pop(e, t, { out, rot: b.rot || 0 }); } });
  return {};
}
