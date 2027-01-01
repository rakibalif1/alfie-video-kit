// WW pocket-watch overlay. Beat: {t:'watch', l, dt, until|dur, from:'10:55', to:'11:00', x, y, size, label}
// Hand-painted brass pocket watch (inline SVG): ticking second hand, minute hand moving from -> to over the beat, soft gold glow at the end.
// Handled through window.BEATX (map_ww.js wraps buildSceneI and dispatches unknown beat types to BEATX[t](name, b, scene)).
(function () {
  window.BEATX = window.BEATX || {};
  const tm = (s) => { const [h, m] = String(s || '10:55').split(':').map(Number); return h % 12 * 60 + m; };
  window.BEATX.watch = function (name, b, sc) {
    const L = LS(name), w = win(name), st = (i) => L[i].start, en = (i) => L[i].start + L[i].dur;
    const T = (b.l === undefined ? w.T : st(b.l)) + (b.dt || 0), out = b.until === undefined ? T + (b.dur || 10) : (b.until === 'end' ? w.T + w.D - 0.4 : en(b.until) + 0.3);
    const size = b.size || 360, x = b.x === undefined ? 900 : b.x, y = b.y === undefined ? 270 : b.y, id = 'wt' + Math.floor(T * 100) % 9973;
    const m0 = tm(b.from), m1 = tm(b.to || '11:00'), R = 100, ticks = [], nums = [];
    for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 78 : 84, r2 = 90; ticks.push(`<line x1="${(Math.sin(a) * r1).toFixed(1)}" y1="${(-Math.cos(a) * r1).toFixed(1)}" x2="${(Math.sin(a) * r2).toFixed(1)}" y2="${(-Math.cos(a) * r2).toFixed(1)}" stroke="#3a2a14" stroke-width="${big ? 3 : 1.4}" stroke-linecap="round"/>`); }
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => { const a = i * 30 * Math.PI / 180; nums.push(`<text x="${(Math.sin(a) * 63).toFixed(1)}" y="${(-Math.cos(a) * 63 + 5).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${i % 3 === 0 ? 17 : 13}" fill="#3a2a14">${n}</text>`); });
    const svg = `<svg viewBox="-135 -170 270 330" width="${size}" height="${size * 330 / 270}" style="overflow:visible">
      <defs><radialGradient id="${id}b" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#f6d77a"/><stop offset="0.6" stop-color="#c9972e"/><stop offset="1" stop-color="#8a5f18"/></radialGradient>
      <radialGradient id="${id}f" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fbf3da"/><stop offset="1" stop-color="#e2cf9c"/></radialGradient>
      <radialGradient id="${id}g"><stop offset="0" stop-color="#ffe08a" stop-opacity=".95"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>
      <circle id="${id}glow" cx="0" cy="0" r="150" fill="url(#${id}g)" opacity="0"/>
      <path d="M-32 -110 Q0 -150 32 -110" fill="none" stroke="#8a5f18" stroke-width="8" stroke-linecap="round"/><rect x="-14" y="-128" width="28" height="22" rx="6" fill="url(#${id}b)" stroke="#3a2a14" stroke-width="3"/>
      <circle cx="0" cy="0" r="${R + 6}" fill="url(#${id}b)" stroke="#3a2a14" stroke-width="4"/><circle cx="0" cy="0" r="${R - 2}" fill="none" stroke="#f6d77a" stroke-width="3" opacity=".7"/>
      <circle cx="0" cy="0" r="96" fill="url(#${id}f)" stroke="#3a2a14" stroke-width="2.5"/>
      ${ticks.join('')}${nums.join('')}
      <g id="${id}min"><path d="M-3 12 L0 -78 L3 12Z" fill="#2a1d0e"/><circle r="5" fill="#2a1d0e"/></g>
      <g id="${id}hr"><path d="M-4 10 L0 -52 L4 10Z" fill="#2a1d0e"/></g>
      <g id="${id}sec"><line x1="0" y1="18" x2="0" y2="-84" stroke="#a8321f" stroke-width="1.8" stroke-linecap="round"/><circle r="3.2" fill="#a8321f"/></g>
      <circle r="4" fill="#d4a537" stroke="#3a2a14" stroke-width="1.5"/>
      <path d="M-70 -50 Q-40 -88 10 -88" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></svg>`;
    const root = box(sc, { left: x - size / 2, top: y - size * 330 / 270 / 2, width: size, height: size * 330 / 270, zIndex: 56, opacity: 0, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))' }, svg);
    let lab = null; if (b.label) { lab = box(sc, { left: x - 200, top: y + size * 330 / 270 / 2 + 6, width: 400, textAlign: 'center', zIndex: 56, opacity: 0, color: '#f4efe0', fontSize: 26, fontWeight: 700, fontFamily: 'Georgia,serif', textShadow: '0 2px 6px #000' }, b.label); }
    const q = (s) => root.querySelector('#' + id + s), min = q('min'), hr = q('hr'), sec = q('sec'), glow = q('glow');
    const dur = Math.max(2, out - T - 1.4), o = { m: m0, s: 0 };
    const set = () => { const m = o.m, h = (m / 60) % 12; min.setAttribute('transform', `rotate(${(m % 60) * 6})`); hr.setAttribute('transform', `rotate(${h * 30})`); sec.setAttribute('transform', `rotate(${(o.s * 6) % 360})`); };
    set(); tl.fromTo(root, { opacity: 0, scale: 0.85, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)' }, T);
    if (lab) tl.fromTo(lab, { opacity: 0 }, { opacity: 1, duration: 0.5 }, T + 0.4);
    tl.to(o, { m: m1, duration: dur, ease: 'none', onUpdate: set }, T + 0.7);
    tl.to(o, { s: Math.round(dur) * 1.0, duration: dur, ease: `steps(${Math.max(1, Math.round(dur))})`, onUpdate: set }, T + 0.7);
    tl.fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'sine.inOut' }, T + 0.7 + dur - 0.2);
    tl.to(glow, { opacity: 0.75, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + 0.7 + dur + 0.9);
    tl.to(root, { opacity: 0, duration: 0.5 }, out - 0.5); if (lab) tl.to(lab, { opacity: 0, duration: 0.5 }, out - 0.5);
    try { if (typeof sfx === 'function') { for (let i = 0; i < Math.min(dur, 8); i++) sfx('tick', T + 0.7 + i, 0.2); } } catch (e) {}
    return root;
  };
})();
