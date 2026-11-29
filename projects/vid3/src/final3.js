// global layer for ONE scene segment: captions, corner badge, GOV.UK check tags, scene pop-in, end card (outro)
(function () {
  const caps = document.getElementById('caps'), COL = { N: '#3a86ff', K: '#2a9d8f', C: '#ff7b00', S: '#d00000', A: '#7b2cbf', L: '#6c757d', P: '#1d3557', M: '#1f6fb2', B: '#c2760f' }, NAME = { N: '', K: 'KIRAN', C: 'CHIDI', S: 'MR DEAL', A: 'SLICK SID', L: 'MR RUSH', P: 'OFFICER FAKE', M: 'MERER', B: 'BAKER' };
  LINES.forEach((l) => {
    const raw = l.text.match(/[^,.;:!?…]+[,.;:!?…"]*\s*/g) || [l.text], chunks = []; let cur = '';
    raw.forEach((p) => { cur += p; if (cur.split(/\s+/).filter(Boolean).length >= 5) { chunks.push(cur.trim()); cur = ''; } });
    if (cur.trim()) { if (chunks.length && cur.split(/\s+/).filter(Boolean).length < 3) chunks[chunks.length - 1] += ' ' + cur.trim(); else chunks.push(cur.trim()); }
    const cap8 = (ch) => { const w = ch.split(/\s+/); if (w.length <= 9) return [ch]; const n = Math.ceil(w.length / 8), sz = Math.ceil(w.length / n), o = []; for (let i = 0; i < w.length; i += sz) o.push(w.slice(i, i + sz).join(' ')); return o; };
    const flat = []; chunks.forEach((ch) => cap8(ch).forEach((x) => flat.push(x))); const total = flat.reduce((a, b) => a + b.length, 0); let t = l.start + 0.03;
    flat.forEach((ch, i) => { const d = (l.dur - 0.06) * (ch.length / total), nmx = (window.NAMES && (window.NAMES[l.who] || window.NAMES[KEY3[l.who]])) || NAME[l.who] || (window.KEYMAP && window.KEYMAP[l.who] ? window.KEYMAP[l.who].toUpperCase() : ''), cl = (window.COLS && window.COLS[l.who]) || COL[l.who] || '#6c757d', tag = (i === 0 && nmx) ? `<span class="nm" style="background:${cl}">${nmx}</span>` : '', e = mk(caps, 'cap', null, tag + ch);
      tl.fromTo(e, { opacity: 0, y: 8, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: Math.min(0.18, d * 0.4), ease: 'back.out(2)' }, t); tl.to(e, { opacity: 0, duration: Math.min(0.12, d * 0.3) }, t + d - Math.min(0.12, d * 0.3)); t += d; });
  });
})();
if (FLAGS.badge) { document.getElementById('badget').textContent = `Info as of ${MONTH} · Always check GOV.UK`; const b = document.getElementById('badge');
  tl.fromTo(b, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, 0.2); if (FLAGS.last) tl.to(b, { opacity: 0, duration: 0.4 }, DUR - 0.5); }
(function () { const n = FLAGS.scene; if (!EPCHECKS[n]) return; const e = mk(document.getElementById('root'), 'chk', null, EPCHECKS[n]); tl.fromTo(e, { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' }, 1.0); tl.to(e, { opacity: 0, duration: 0.4 }, 7); sfx('swish', 1.0, 0.3); })();
if (!FLAGS.outro) { tl.fromTo(S(FLAGS.scene), { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }, 0); sfx('whoosh', 0, 0.5); }
else (function () { const c = S('outro'); const OC = (OUTRO && OUTRO.cast) || ['kiran', 'chidi', 'rahim', 'amina', 'priya', 'kofi']; init3d('outro', { set: (OUTRO && OUTRO.set) || 'plain', cast: OC.map((k, i) => ({ key: k, x: 640 + (i - (OC.length - 1) / 2) * 156 })) });
  window.extra3d = (t) => { Object.keys(CHARS).forEach((k, i) => { const P = CHARS[k], u = clamp3((t - 1 - i * 0.25) / 0.6), w = Math.sin(t * 6 + i) * 0.25; P.arms[1].sh.rotation.z = -0.1 - 2.6 * eo3(u) + (u > 0.9 ? w : 0); P.arms[1].el.rotation.x = -0.2; P.root.position.z = 1.4; drawFace(P, 0.2, 0, 0, 0, 0.9, 0); }); };
  headline(c, { x: 640, y: 70, text: (OUTRO && OUTRO.headline) || 'YOU ARE NOT BEHIND.<br>YOU ARE JUST BEGINNING.', size: 62, color: '#fff', T: 0.3, w: 1100 });
  card(c, { x: 640, y: 290, w: 880, h: 78, html: EPNEXT, size: 30, bg: PP.white, T: 1.2 });
  box(c, { left: 90, top: 662, width: 1100, textAlign: 'center', font: '700 17px/1.3 Arial', color: INK, background: 'rgba(255,255,255,.85)', border: `3px solid ${INK}`, borderRadius: 12, padding: '6px 14px' }, ((OUTRO && OUTRO.footer) || `Information correct as of ${MONTH} · General information, not legal advice · Always check GOV.UK`)); })();
if (FLAGS.v3) tl.to(document.getElementById('grain'), { x: -60, y: 40, duration: 0.7, ease: 'steps(7)', repeat: Math.floor(DUR / 0.7) }, 0);
tl.to(document.getElementById('fade'), { opacity: 1, duration: 0.8 }, DUR - 0.9);
tl.set({}, {}, DUR);
