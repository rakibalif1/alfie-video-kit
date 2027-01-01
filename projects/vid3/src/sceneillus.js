// buildSceneI(name, spec): illustrated version of buildScene. Heroes are illus() characters sized by feet y; background is the rich UK street (or a room);
// the camera cuts to a medium shot on whoever speaks; cards, stamps and icons live in a screen-space overlay.
const KEYI = { K: 'kiran', C: 'chidi', S: 'mrdeal', A: 'slick', L: 'mrrush', P: 'fake' };
const EMI = { angry: 'angry', sad: 'sad', surprised: 'surprised', sly: 'sly', excited: 'happy', cheer: 'happy', panic: 'surprised', worried: 'sad', calm: 'normal', hush: 'normal', story: 'normal' };
const HSC = (y) => 0.86 * (y - 360) / 260;
function buildSceneI(name, sp) {
  const c = S(name), w = win(name), T = w.T, D = w.D, L = LS(name), st = (i) => L[i].start, en = (i) => L[i].start + L[i].dur;
  const world = box(c, { left: 0, top: 0, width: W, height: H, transformOrigin: '640px 420px' }), bgw = box(world, { left: 0, top: 0, width: W, height: H }), dark = sp.set === 'dark';
  const flt = (b) => `saturate(${dark ? 0.5 : 0.7}) contrast(.84) brightness(${dark ? 0.62 : 1}) blur(${b}px)`; bgw.style.filter = flt(1.3);
  if (sp.set === 'room') ukRoom(bgw, { T, D, wall: sp.wall });
  else { ukSky(bgw, { T, D, mood: dark ? 'grey' : (sp.mood || 'day') }); ukShops(bgw, { T, D, ground: 470 }); ukStreet(bgw, { T, D }); ukGags(bgw, { T, D }); }
  const P = {}, POS = {};
  (sp.cast || []).forEach((o, i) => { const y = 626 + [0, 8, -10, 6, -6, 10][i % 6], x = Math.min(1120, Math.max(160, o.x));
    const p = illus(world, Object.assign({ x, y, s: HSC(y), flip: o.flip, T, D }, ICAST[o.key])); p.breathe(T, D); p.weight(T, D); p.saccades(T, D); P[o.key] = p; POS[o.key] = [x, y]; if (o.hide) p.g.style.opacity = 0; });
  const shot = (t, k, fx, fy, push, cy = 290) => { tl.set(world, { scale: k, x: -k * (fx - 640), y: cy - (420 + k * (fy - 420)) }, t);
    if (push) tl.to(world, { scale: k * push, x: -k * push * (fx - 640), y: cy - (420 + k * push * (fy - 420)), duration: 3.4, ease: 'sine.inOut' }, t); tl.set(bgw, { filter: flt(k > 1.5 ? 3 : 1.3) }, t); };
  shot(T, 1, 640, 420, 1.03, 420);
  L.forEach((l, i) => { const key = KEYI[l.who], p = key && P[key]; if (!p) return;
    p.emote(EMI[l.emo] || 'normal', l.start); if (l.cues && l.cues.length) p.lipsync(l.cues, l.start); else p.talk(l.start, l.dur); p.gesture(l.start + 0.35, Math.max(0.5, l.dur - 0.2)); p.emote('normal', l.start + l.dur + 0.1);
    Object.keys(P).forEach((k) => { if (k !== key) P[k].turn(POS[key][0] > POS[k][0] ? 1 : -1, l.start + 0.08, Math.max(0.8, l.dur - 0.3)); });
    shot(l.start - 0.1, 2.0, POS[key][0], POS[key][1] - 287 * HSC(POS[key][1]), 1.07);
    const nx = L[i + 1]; if (!nx || !KEYI[nx.who] || !P[KEYI[nx.who]]) shot(l.start + l.dur + 0.2, 1, 640, 420, 1.03, 420); });
  const ov = box(c, { left: 0, top: 0, width: W, height: H, zIndex: 60 });
  (sp.beats || []).forEach((b) => { const t = (b.l === undefined ? T : st(b.l)) + (b.dt || 0), out = b.until === undefined ? undefined : (b.until === 'end' ? T + D - 0.4 : en(b.until) + 0.4), a = Object.assign({}, b, { T: t, out });
    if (b.t === 'stamp' && a.out === undefined) a.out = t + 3.4;
    if (b.t === 'card') { a.size = Math.round((b.size || 30) * 1.12); card(ov, a); } else if (b.t === 'list') listCard(ov, a); else if (b.t === 'icon') iconBox(ov, a); else if (b.t === 'stamp') stamp(ov, a); else if (b.t === 'head') headline(ov, a); else if (b.t === 'burst') burst(ov, a);
    else if (b.t === 'phone') { const ph = phone(ov, a); if (out !== undefined) tl.to(ph.el, { opacity: 0, duration: 0.3 }, out); } else if (b.t === 'sfx') sfx(b.name, t, b.vol);
    else if (b.t === 'emote') P[b.key].emote(b.e, t); else if (b.t === 'arm') P[b.key].arm(b.side || 'f', b.sh, b.el || 0, t, b.d || 0.6); else if (b.t === 'head2') P[b.key].head(b.deg, t, b.d || 1);
    else if (b.t === 'move') tl.to(P[b.key].g, { x: b.x, y: b.y || 0, duration: b.d || 1, ease: 'sine.inOut' }, t); else if (b.t === 'walk') P[b.key].walk(t, b.D || 2, b.dx || 0, b.p || 0.55);
    else if (b.t === 'show') { tl.to(P[b.key].g, { opacity: 1, duration: 0.3 }, t); } else if (b.t === 'hide') tl.to(P[b.key].g, { opacity: 0, duration: 0.3 }, t);
    else if (b.t === 'html') { const e = box(ov, Object.assign({ left: b.x, top: b.y, width: b.w, height: b.h, opacity: 0 }, b.css || {}), b.html); pop(e, t, { out, rot: b.rot || 0 }); } });
  return { world, P };
}
