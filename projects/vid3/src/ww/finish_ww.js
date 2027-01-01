// WW finish pass (task 5): dip-to-paper dissolves, film grain + dust + scratch, kinetic headlines, typewriter date cards, card/list slide-and-settle.
// Deterministic: everything is driven by the gsap timeline `tl` (seekable), seeded PRNG only. Loads after pop.js/world3d.js, before scene3d.js (wraps card/listCard/headline globals).
(function () {
  const root = document.getElementById('root') || document.body, TXTRE = /\b1[89]\d\d\b|\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
  const hash = (n) => { let h = (n | 0) * 2654435761 >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const wait = (fn) => fn();

  // ---- char splitter: wraps words (nowrap) and letters in spans; returns the letter spans (SplitText emulation)
  function splitChars(el, inlineBlock) {
    const out = [];
    const walk = (n) => {
      Array.from(n.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const ws = document.createElement('span'); ws.style.cssText = 'display:inline-block;white-space:nowrap';
            Array.from(w).forEach((ch) => { const s = document.createElement('span'); s.textContent = ch; s.style.cssText = inlineBlock ? 'display:inline-block' : 'display:inline'; ws.appendChild(s); out.push(s); });
            frag.appendChild(ws);
          });
          n.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== 'BR' && c.tagName !== 'SVG' && c.tagName !== 'svg') walk(c);
      });
    };
    walk(el); return out;
  }

  // ---- (3) kinetic headline
  headline = function (c, o) {
    const w = o.w || 1000, size = o.size || 64, rot = o.rot ?? -2;
    const e = box(c, { left: o.x - w / 2, top: o.y, width: w, textAlign: 'center', font: `900 ${size}px/1.05 ${FONT}`, color: o.color || '#fff', WebkitTextStroke: `${Math.max(3, size / 12)}px ${INK}`, paintOrder: 'stroke fill', textShadow: `5px 6px 0 ${INK}` }, o.text);
    const L = splitChars(e, true), n = Math.max(1, L.length), step = Math.min(0.04, 0.9 / n), sd = (i) => (i % 2 ? 1 : -1) * (9 + hash(i * 7 + (o.x | 0)) * 9);
    gsap.set(e, { rotation: rot });
    gsap.set(L, { opacity: 0 });
    L.forEach((s, i) => tl.fromTo(s, { opacity: 0, y: -46, scale: 0.35, rotation: sd(i) }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.8)', immediateRender: true }, o.T + i * step));
    tl.fromTo(e, { rotation: rot - 2.5 }, { rotation: rot, duration: 0.6, ease: 'elastic.out(1,0.5)', immediateRender: false }, o.T);
    if (o.sfx !== false) sfx(o.sfx || 'pop', o.T + 0.05, 0.6);
    if (o.out !== undefined) L.forEach((s, i) => tl.to(s, { opacity: 0, y: 54, rotation: sd(i + 3), duration: 0.28, ease: 'power2.in' }, o.out + i * Math.min(0.02, 0.4 / n)));
    return e;
  };

  // ---- (4)(5) card: slide-and-settle, date cards type on
  card = function (c, o) {
    const e = box(c, { left: o.x - o.w / 2, top: o.y - o.h / 2, width: o.w, height: o.h, background: o.bg || PP.white, color: o.color || INK, border: `5px solid ${INK}`, borderRadius: o.r ?? 18, boxShadow: `7px 7px 0 ${INK}`,
      font: `${o.weight || 900} ${o.size || 30}px/${(o.size || 30) * 1.15}px ${FONT}`, textAlign: o.align || 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 16px', boxSizing: 'border-box', opacity: 0 }, o.html ? '<div>' + o.html + '</div>' : '');
    const rot = o.rot ?? 0, plain = (o.html || '').replace(/<[^>]+>/g, ' ');
    gsap.set(e, { opacity: 0, y: 38, scale: 0.93, rotation: rot });
    tl.to(e, { opacity: 1, y: 0, scale: 1, rotation: rot, duration: 0.5, ease: 'back.out(1.7)' }, o.T);
    if (o.html && TXTRE.test(plain)) {
      const L = splitChars(e.firstChild, false), n = Math.max(1, L.length), step = Math.min(0.045, 1.35 / n);
      gsap.set(L, { opacity: 0 }); tl.to(L, { opacity: 1, duration: 0.001, stagger: step, ease: 'none' }, o.T + 0.1);
    }
    if (o.sfx !== false) sfx(o.sfx || 'pop', o.T + 0.05, 0.6);
    if (o.out !== undefined) tl.to(e, { opacity: 0, y: -14, scale: 0.96, duration: 0.3, ease: 'power2.in' }, o.out);
    return e;
  };

  // ---- list card: rows slide in with overshoot (same layout as pop.js listCard)
  listCard = function (c, o) {
    const rowh = Math.round((o.rowh || 52) * 1.15), SZ = Math.round((o.size || 24) * 1.2), w = o.w || 420, h = o.h || ((o.title ? 64 : 20) + o.items.length * rowh + 18);
    const e = card(c, { x: o.x, y: o.y, w, h, html: '', bg: o.bg || PP.white, T: o.T, rot: o.rot ?? 0, out: o.out });
    if (o.title) { const t = box(e, { left: 0, top: 12, width: '100%', textAlign: 'center', font: `900 ${o.tsize || 32}px ${FONT}`, color: o.tcolor || INK }, o.title);
      if (TXTRE.test(o.title)) { const L = splitChars(t, false); gsap.set(L, { opacity: 0 }); tl.to(L, { opacity: 1, duration: 0.001, stagger: Math.min(0.045, 1.2 / Math.max(1, L.length)), ease: 'none' }, o.T + 0.1); } }
    o.items.forEach((r, i) => { const k = r[0], mark = k === '+' || k === '-', txt = mark ? r.slice(1).trim() : r, tt = o.T + 0.35 + i * (o.stagger ?? 0.8);
      const row = box(e, { left: 18, top: (o.title ? 60 : 12) + i * rowh, width: w - 36, height: rowh - 6, font: `800 ${SZ}px/1.1 Arial`, color: INK, display: 'flex', alignItems: 'center', gap: '12px', opacity: 0 }, (mark ? `<span style="flex:none">${icon(k === '+' ? 'tick' : 'xmark', 38)}</span>` : '') + `<span>${txt}</span>`);
      gsap.set(row, { opacity: 0, x: -44 }); tl.to(row, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(2.2)' }, tt); sfx('tick', tt, 0.8); });
    return e;
  };

  // ---- (1) dip-to-paper dissolves, (2) grain + dust + scratch: built per page (one scene per page)
  function finish() {
    const F = FLAGS, D = DUR, first = F.first !== undefined ? F.first : F.scene === 'hook', outro = !!F.outro;
    const paper = box(root, { left: 0, top: 0, width: W, height: H, background: '#f4efe0', zIndex: 95, opacity: 0, pointerEvents: 'none' });
    box(paper, { left: 0, top: 0, width: W, height: H, opacity: 0.1, mixBlendMode: 'multiply', backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'2\' stitchTiles=\'stitch\'/></filter><rect width=\'100%\' height=\'100%\' filter=\'url(%23n)\'/></svg>")' });
    if (!first) { gsap.set(paper, { opacity: 1 }); tl.to(paper, { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, 0); }
    if (!outro) tl.fromTo(paper, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power1.in', immediateRender: false }, D - 0.45);
    // grain (80x45 noise upscaled) + dust layer, redrawn every 2 frames (k = floor(t*12)), seeded
    const gc = document.createElement('canvas'); gc.width = 160; gc.height = 90; gc.style.cssText = 'position:absolute;left:0;top:0;width:1280px;height:720px;z-index:92;pointer-events:none;opacity:0.05;mix-blend-mode:overlay;image-rendering:auto';
    const dc = document.createElement('canvas'); dc.width = 1280; dc.height = 720; dc.style.cssText = 'position:absolute;left:0;top:0;z-index:93;pointer-events:none;opacity:0.28';
    root.appendChild(gc); root.appendChild(dc);
    const gx = gc.getContext('2d'), dx = dc.getContext('2d'), img = gx.createImageData(160, 90); let lastK = -1;
    const draw = (t) => {
      const k = Math.floor(t * 12); if (k === lastK) return; lastK = k;
      for (let i = 0; i < 160 * 90; i++) { const v = Math.floor(hash(k * 15485863 + i) * 255); img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; } gx.putImageData(img, 0, 0);
      dx.clearRect(0, 0, 1280, 720);
      const kd = Math.floor(t * 6);   // specks live ~1/6 s
      dx.fillStyle = '#1b1612'; for (let s = 0; s < 5; s++) { const r = hash(kd * 31 + s * 977); if (r < 0.55) continue; const x = hash(kd * 13 + s * 71) * 1280, y = hash(kd * 17 + s * 53) * 700, rad = 0.8 + hash(kd * 5 + s) * 1.8; dx.beginPath(); dx.arc(x, y, rad, 0, 6.3); dx.fill(); if (hash(kd + s * 3) > 0.7) { dx.fillRect(x, y, 5 + hash(s + kd) * 8, 0.8); } }
      const cyc = 4.7, ph = t % cyc, cn = Math.floor(t / cyc);   // slow vertical hair scratch, 0.5 s every ~4.7 s
      if (ph < 0.5) { const sx = 60 + hash(cn * 99 + 7) * 1160 + Math.sin(ph * 5) * 3, a = Math.sin(ph / 0.5 * Math.PI); dx.strokeStyle = `rgba(235,225,205,${0.55 * a})`; dx.lineWidth = 1; dx.beginPath(); dx.moveTo(sx, 0); dx.lineTo(sx + 2, 720); dx.stroke(); }
    };
    const pr = { t: 0 }; tl.to(pr, { t: D, duration: D, ease: 'none', onUpdate: () => draw(pr.t) }, 0); draw(0);
  }
  window.__finishInit = finish;
})();
