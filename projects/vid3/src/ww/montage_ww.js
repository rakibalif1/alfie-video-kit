// WW task 7: parchment TITLE / END card (beat {t:'title'}), calendar strip (beat {t:'cal'}) and city-pin MONTAGE (beat {t:'montage'}). Loaded after map_ww.js.
//   title:   {t:'title', l, dt, until|hold, x:640, y, w:860, h, lines:['THE FIRST SHOTS WEREN\'T','FIRED IN EUROPE'], sub:'World War 1, Simplified', size:46, variant:'sunrise'?}
//   cal:     {t:'cal', l, dt, rows:['12 Nov',...,'25 Nov'], lit:{l, dt}, last:{l, dt}, x:14, y:96, final:'25 Nov · Abercorn'}  rows light one by one (soft tick) from lit to last; the last row = strap that stays
//   montage: {t:'montage', l, dt, until, cities:[{name, at:[lon,lat], icon, dx, dy, anchor, ix, iy}], countries:[ISO], title}  pins drop in time with the spoken names (char position in the line text)
window.BEATX = window.BEATX || {};
(function () {
  const INKC = '#3b2a17', BROWN = '#6b4e2a', SER = 'Georgia, "Times New Roman", serif';
  const ROSE = (r, col) => `<svg width="${r * 2}" height="${r * 2}" viewBox="-30 -30 60 60"><circle r="27" fill="none" stroke="${col}" stroke-width="2"/><circle r="21" fill="none" stroke="${col}" stroke-width="1"/><polygon points="0,-28 5,-5 28,0 5,5 0,28 -5,5 -28,0 -5,-5" fill="${col}"/><polygon points="0,-17 3,-3 17,0 3,3 0,17 -3,3 -17,0 -3,-3" fill="#f6ebcb" transform="rotate(45)"/><circle r="3" fill="#c4574a"/><text x="0" y="-31" text-anchor="middle" font-family="${SER}" font-size="11" font-weight="700" fill="${col}" style="display:none">N</text></svg>`;
  function titleCard(c, o) {
    const w = o.w || 860, h = o.h || 250, sz = o.size || 46, rose = o.rose || 27, sun = o.variant === 'sunrise', lines = o.lines || ['THE FIRST SHOTS WEREN\'T', 'FIRED IN EUROPE'];
    const bg = sun ? 'linear-gradient(180deg,#fff0cc 0%,#ffd9a0 45%,#f4a979 100%)' : 'linear-gradient(180deg,#f6ebcb,#e3cf98)';
    const el = box(c, { left: (o.x === undefined ? 640 : o.x) - w / 2, top: o.y === undefined ? 90 : o.y, width: w, height: h, opacity: 0, background: bg, border: `4px solid ${BROWN}`, borderRadius: 10, boxShadow: `inset 0 0 0 6px ${sun ? '#ffe7b8' : '#e9d9ad'}, inset 0 0 0 8px ${BROWN}, 0 8px 20px rgba(0,0,0,.45)`, zIndex: 58, textAlign: 'center', color: INKC, boxSizing: 'border-box' });
    if (sun) box(el, { left: 0, top: 0, width: w - 8, height: h - 8, overflow: 'hidden', borderRadius: 6 }, `<svg width="${w - 8}" height="${h - 8}"><defs><radialGradient id="tcsun" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#fff6c8" stop-opacity="0.95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#tcsun)"/></svg>`);
    const rz = box(el, { left: w / 2 - rose - 4, top: 12, width: rose * 2, height: rose * 2 }, ROSE(rose, sun ? '#8c3b1f' : BROWN));
    const tt = box(el, { left: 20, top: 12 + rose * 2 + 8, width: w - 48, font: `800 ${sz}px/${Math.round(sz * 1.12)}px ${SER}`, letterSpacing: '2px' });
    const chars = []; lines.forEach((ln, li) => { const row = document.createElement('div'); row.style.cssText = 'white-space:nowrap'; [...ln].forEach((ch) => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;opacity:0'; s.innerHTML = ch === ' ' ? '&nbsp;' : ch.replace('&', '&amp;'); row.appendChild(s); chars.push(s); }); tt.appendChild(row); });
    const sub = box(el, { left: 0, top: 12 + rose * 2 + 8 + Math.round(sz * 1.12) * lines.length + 6, width: w - 8, font: `italic 700 ${Math.round(sz * 0.55)}px/1.2 ${SER}`, letterSpacing: '3px', opacity: 0, color: sun ? '#7a2e14' : BROWN }, '— ' + (o.sub || 'World War 1, Simplified') + ' —');
    const T = o.T, out = o.out;
    gsap.set(el, { y: -170, rotation: -2 }); tl.to(el, { opacity: 1, y: 0, rotation: 0, duration: 0.7, ease: 'power3.out' }, T); sfx('swish', T, 0.4);
    gsap.set(rz, { scale: 0, rotation: -120 }); tl.to(rz, { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' }, T + 0.4); sfx('stamp', T + 0.55, 0.35);
    const n = chars.length, step = Math.min(0.045, 1.6 / n); chars.forEach((s, i) => { gsap.set(s, { color: '#a8946a' }); tl.to(s, { opacity: 1, color: INKC, duration: 0.2, ease: 'power1.out' }, T + 0.6 + i * step); });
    tl.to(sub, { opacity: 1, duration: 0.5 }, T + 0.7 + n * step);
    if (out !== undefined) tl.to(el, { opacity: 0, y: -24, duration: 0.4 }, out);
    return el;
  }
  window.titleCard = titleCard;
  window.BEATX.title = function (name, b, sc) {
    const w = win(name), L = LS(name), T = (b.l === undefined ? w.T : L[b.l].start) + (b.dt || 0);
    const out = b.hold !== undefined ? T + b.hold : (b.until === 'end' || b.until === undefined ? w.T + w.D - 0.4 : L[b.until].start + L[b.until].dur + 0.4);
    return titleCard(sc, Object.assign({}, b, { T, out }));
  };
  // outro end card: final3.js calls headline() for the outro headline; the WW end card replaces it with the sunrise-tinted parchment title
  const _headline = headline;
  headline = function (c, o) {
    if (typeof FLAGS !== 'undefined' && FLAGS.outro && /FIRST SHOTS/i.test(o.text || '')) return titleCard(c, { x: 640, y: 40, w: 900, h: 196, size: 38, rose: 20, lines: ['THE FIRST SHOTS WEREN\'T', 'FIRED IN EUROPE.'], variant: 'sunrise', sub: 'World War 1, Simplified', T: o.T, out: o.out });
    return _headline(c, o);
  };
  // ---- calendar strip
  window.BEATX.cal = function (name, b, sc) {
    const w = win(name), L = LS(name), at = (r) => L[r.l].start + (r.dt || 0), T = at(b), rows = b.rows, n = rows.length, RH = 26, HH = 34, x = b.x === undefined ? 14 : b.x, y = b.y === undefined ? 96 : b.y, W = b.w || 172, H = HH + n * RH + 12;
    const el = box(sc, { left: x, top: y, width: W, height: H, opacity: 0, zIndex: 57, background: 'linear-gradient(180deg,#f6ebcb,#e3cf98)', border: `3px solid ${BROWN}`, borderRadius: 6, boxShadow: '0 5px 12px rgba(0,0,0,.4)', boxSizing: 'border-box', overflow: 'hidden' });
    const hd = box(el, { left: 0, top: 4, width: W - 6, textAlign: 'center', font: `800 17px/26px ${SER}`, color: INKC, letterSpacing: '2px' }, b.title || 'NOVEMBER 1918');
    const R = rows.map((t, i) => box(el, { left: 8, top: HH + i * RH, width: W - 22, height: RH - 3, font: `700 17px/${RH - 3}px ${SER}`, color: '#7a6a4a', paddingLeft: 8, borderRadius: 4, boxSizing: 'border-box', background: 'rgba(107,78,42,.08)' }, t));
    const t1 = at(b.lit || b), t2 = at(b.last || b), m = n - 1, st = Math.max(0.25, (t2 - t1) / Math.max(1, m));
    gsap.set(el, { x: -(W + 30) }); tl.to(el, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, T);
    R.forEach((r, i) => { const tt = i === m ? t2 : t1 + i * Math.min(st, (t2 - t1 - 0.2) / Math.max(1, m - 1)); const last = i === m;
      tl.to(r, { backgroundColor: last ? '#c4574a' : '#f4c95d', color: last ? '#fff' : INKC, duration: 0.18, ease: 'power1.out' }, tt);
      if (!last) tl.to(r, { backgroundColor: 'rgba(244,201,93,.45)', duration: 0.4 }, tt + 0.5);
      sfx('tick', tt, last ? 0.35 : 0.22); });
    // after the 25th: older rows fade, the last row moves up and becomes the Abercorn strap (stays to the end of the scene)
    const tc = t2 + 2.2;
    tl.to(R.slice(0, m), { opacity: 0, duration: 0.5 }, tc); tl.to(R[m], { top: HH, duration: 0.6, ease: 'power2.inOut' }, tc + 0.2);
    tl.to(el, { height: HH + RH + 12, duration: 0.6, ease: 'power2.inOut' }, tc + 0.2);
    if (b.final) { const f = box(el, { left: 8, top: HH, width: W - 22, height: RH - 3, font: `700 16px/${RH - 3}px ${SER}`, color: '#fff', paddingLeft: 8, borderRadius: 4, boxSizing: 'border-box', background: '#c4574a', opacity: 0, whiteSpace: 'nowrap' }, b.final); tl.to(R[m], { opacity: 0, duration: 0.3 }, tc + 0.8); tl.to(f, { opacity: 1, duration: 0.4 }, tc + 0.8); }
    tl.to(el, { opacity: 0, duration: 0.3 }, w.T + w.D - 0.35);
    return el;
  };
  // ---- city pin montage over a map
  window.BEATX.montage = function (name, b, sc) {
    const w = win(name), L = LS(name), ln = L[b.l], T = ln.start + (b.dt || 0), text = ln.text, nT = text.length;
    const pins = b.cities.map((c) => { const idx = Math.max(0, text.indexOf(c.name)), ts = ln.start + (idx / nT) * ln.dur * 0.97 - 0.05; return Object.assign({ label: c.name, dt: Math.max(0.3, +(ts - T).toFixed(2)) }, c); });
    const spec = { t: 'map', l: b.l, dt: b.dt || 0, view: b.view || 'cities', groups: { 'Where families began': { color: '#c4574a', countries: b.countries || [] } }, legend: false, title: b.title || 'Where our families began', pins, gstep: 0.2 };
    if (b.until !== undefined) spec.until = b.until; return window.BEATX.map(name, spec, sc);
  };
})();
