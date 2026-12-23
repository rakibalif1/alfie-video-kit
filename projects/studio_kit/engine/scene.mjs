// video timeline + beats -> one HyperFrames page per scene.  usage: node scene.mjs VIDEO_DIR [sN ...]
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { fig, FIGCSS } from './figf.mjs';
const E = path.dirname(fileURLToPath(import.meta.url)), KIT = path.dirname(E), V = process.argv[2], only = process.argv.slice(3);
const TL = JSON.parse(fs.readFileSync(V + '/timeline.json')), AF = fs.readFileSync(KIT + '/../../tools/anime_finish.js', 'utf8'), RT = fs.readFileSync(E + '/runtime.js', 'utf8'), CSS = fs.readFileSync(E + '/style.css', 'utf8');
const nrm = s => s.toLowerCase().replace(/[^a-z0-9£.]/g, '').replace(/\.$/, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fit = (t, max, w = 580) => Math.min(max, Math.floor((w - 44) / (t.length * .47) - 3.2));
const COL = [['#F4EDE1', '#14213D'], ['#D1495B', '#F4EDE1'], ['#2A9D8F', '#F4EDE1'], ['#F2A541', '#1B1613'], ['#F4EDE1', '#D1495B'], ['#14213D', '#F2A541']];
const GAG = { // generic drawings only, no copyrighted art
  bat: '<circle cx="100" cy="100" r="92" fill="#FFE27A" stroke="#1B1613" stroke-width="7"/><path d="M18 88 Q52 70 74 92 L84 70 L94 84 H106 L116 70 L126 92 Q148 70 182 88 Q160 98 154 122 Q138 110 122 124 Q108 128 100 146 Q92 128 78 124 Q62 110 46 122 Q40 98 18 88Z" fill="#1B1613"/>',
  crown: '<path d="M24 150 L14 56 L62 98 L100 34 L138 98 L186 56 L176 150 Z" fill="#F2A541" stroke="#1B1613" stroke-width="7" stroke-linejoin="round"/><rect x="24" y="146" width="152" height="26" fill="#D1495B" stroke="#1B1613" stroke-width="7"/><circle cx="100" cy="110" r="12" fill="#D1495B" stroke="#1B1613" stroke-width="5"/>',
  web: '<g fill="none" stroke="#1B1613" stroke-width="5"><circle cx="100" cy="100" r="92" fill="#F4EDE1"/><path d="M8 100H192M100 8V192M35 35L165 165M165 35L35 165"/><path d="M100 70L122 78L130 100L122 122L100 130L78 122L70 100L78 78Z M100 38L145 55L162 100L145 145L100 162L55 145L38 100L55 55Z"/></g><circle cx="100" cy="100" r="15" fill="#D1495B" stroke="#1B1613" stroke-width="5"/>',
  ship: '<g transform="rotate(24 100 110)"><path d="M10 104H190L166 146H36Z" fill="#14213D" stroke="#1B1613" stroke-width="6"/><rect x="48" y="78" width="104" height="26" fill="#F4EDE1" stroke="#1B1613" stroke-width="6"/><path d="M62 78V42H80V78M92 78V42H110V78M122 78V42H140V78" fill="#F2A541" stroke="#1B1613" stroke-width="6"/></g><path d="M0 140Q25 122 50 140T100 140T150 140T200 140V200H0Z" fill="#3A6EA5" stroke="#1B1613" stroke-width="6"/>',
  power: '<circle cx="100" cy="100" r="92" fill="#D1495B" stroke="#1B1613" stroke-width="7"/><path d="M64 66A50 50 0 1 0 136 66M100 40V98" fill="none" stroke="#F4EDE1" stroke-width="17" stroke-linecap="round"/>',
  car: '<path d="M14 128 L22 98 L52 92 L74 58 H134 L158 92 L184 100 L188 128 Z" fill="#D1495B" stroke="#1B1613" stroke-width="7" stroke-linejoin="round"/><path d="M66 90 L82 68 H100 V90 Z M110 68 H128 L144 90 H110 Z" fill="#CFE6F2" stroke="#1B1613" stroke-width="5"/><circle cx="58" cy="130" r="20" fill="#1B1613"/><circle cx="58" cy="130" r="8" fill="#F4EDE1"/><circle cx="144" cy="130" r="20" fill="#1B1613"/><circle cx="144" cy="130" r="8" fill="#F4EDE1"/>',
  star: '<path d="M100 10L126 72L192 78L142 122L158 188L100 152L42 188L58 122L8 78L74 72Z" fill="#F2A541" stroke="#1B1613" stroke-width="7" stroke-linejoin="round"/>',
  cross: '<circle cx="100" cy="100" r="92" fill="#D1495B" stroke="#1B1613" stroke-width="7"/><path d="M62 62L138 138M138 62L62 138" stroke="#F4EDE1" stroke-width="22" stroke-linecap="round"/>',
  tick: '<circle cx="100" cy="100" r="92" fill="#2A9D8F" stroke="#1B1613" stroke-width="7"/><path d="M54 104L88 138L148 66" fill="none" stroke="#F4EDE1" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>' };
const flat = p => /^scr_/.test(p) || !fs.existsSync(`${KIT}/photos/depth/${p}.jpg`); // screens stay flat and sharp
const warn = [], VERT = !!process.env.SHORT;
// SHORT="name:from-to:Title" -> one vertical 720x1280 page (scenes_short/name) from script lines from..to
if (VERT) { const [nm, r, ti] = process.env.SHORT.match(/^([^:]*):([^:]*):(.*)$/).slice(1), [a, b] = r.split('-').map(Number), ls = TL.scenes.flatMap(s => s.lines).filter(l => l.i >= a && l.i <= b), all = TL.scenes.flatMap(s => s.lines), nx = all.find(l => l.i === b + 1);
  if (ti) TL.meta.short = ti; TL.scenes = [{ id: nm, t0: +(ls[0].a - .06).toFixed(3), t1: +Math.min(nx ? nx.a - .06 : TL.total, ls.at(-1).b + 1.7).toFixed(3), lines: ls }]; }
const PW = VERT ? 720 : 1280, PH = VERT ? 1280 : 720;
for (const S of TL.scenes) {
  if (only.length && !only.includes(S.id)) continue;
  const D = +(S.t1 - S.t0).toFixed(3), dir = `${V}/${VERT ? 'shorts' : 'scenes'}/${S.id}`; fs.mkdirSync(dir + '/assets', { recursive: true });
  let html = '', n = 0; const ev = [], bgs = [], fx = [{ t: 0, fx: 'whoosh', g: .6 }], hits = [0], caps = []; const id = () => 'e' + n++;
  const rel = t => +(t - S.t0).toFixed(3);
  S.lines.forEach((l, li) => {
    const nl = S.lines[li + 1], T0 = li ? rel(l.a) - .05 : 0, T1 = nl ? rel(nl.a) - .05 : D, tk = l.toks.map(t => ({ ...t, a: rel(t.a), b: rel(t.b) }));
    const at = q => { if (q === '0') return T0; const [w, k = 1] = q.split('/'); const h = tk.filter(t => nrm(t.w) === nrm(w)); if (!h[k - 1]) { warn.push(`${S.id} line ${l.i}: no word "${q}"`); return T0; } return Math.max(T0, h[k - 1].a - .05); };
    // captions
    let cur = []; const flush = () => { if (cur.length) caps.push(cur); cur = []; };
    tk.forEach((t, k) => { if (VERT && [...cur, t].map(x => x.w).join(' ').length > 26) flush(); cur.push(t); const len = cur.map(x => x.w).join(' ').length; if (/[.?!,:]$/.test(t.w) && len > 8 || cur.length >= 6 || len > 25) flush(); }); flush();
    const slot = {}, add = (s, t, o) => { slot[s] = slot[s] || []; slot[s].push({ t, ...o }); hits.push(t); };
    for (const b of l.beats) {
      let m;
      if (m = b.match(/^bg (.+)/)) { const f = m[1].split(/\s+/); f.forEach((p, i) => { bgs.push([+(T0 + (T1 - T0) * i / f.length).toFixed(3), p]); }); continue; }
      if (m = b.match(/^@(\S+) bg (\S+)$/)) { bgs.push([+at(m[1]).toFixed(3), m[2]]); continue; } // photo cut on a spoken word
      if (!(m = b.match(/^@(\S+) (\w+) ?(.*)/))) { warn.push('bad beat: ' + b); continue; }
      const t = at(m[1]), k = m[2], a = m[3];
      if (['top', 'mid', 'low'].includes(k)) { const [, c, x] = a.match(/^(\w) (.+)/); const f = fit(x, { top: 54, mid: 104, low: 46 }[k]); add(k, t, { h: `<div class="glass ${c}" style="font-size:${f}px">${esc(x)}</div>`, fx: 'pop' }); }
      else if (k === 'tape') add('mid', t, { h: `<div class="tape" style="font-size:${fit(a, 62)}px">${esc(a)}</div>`, cls: 'tp', fx: 'pop', g: .9 });
      else if (k === 'job') { const [rank, name, price, sub] = a.split('|').map(s => s.trim()); if (price === '-') { add('rank', t, { h: `<div class="rank">#${rank}</div>`, fx: 'pop', g: .9 }); add('top', t + .12, { h: `<div class="glass n" style="font-size:${fit(name, 50, 460)}px">${esc(name)}</div>`, cls: 'jobname' }); continue; } const v = +price.replace(/[£,]/g, ''), $ = tk.filter(x => x.w.includes('£')); const tp = Math.max(t + .5, $[0] ? $[0].a - .05 : t + .8), ts = $[1] ? $[1].a - .05 : tp + .9;
        if (rank !== '-') add('rank', t, { h: `<div class="rank">#${rank}</div>`, fx: 'pop', g: .9 }); add('top', t + .12, { h: `<div class="glass n" style="font-size:${fit(name, 50, 460)}px">${esc(name)}</div>`, cls: rank !== '-' ? 'jobname' : '' });
        add('mid', tp, { h: `<div class="glass s price">£<span class="cnt" data-v="${v}">${price.replace('£', '')}</span><small>/HOUR</small></div>`, cnt: v, fx: 'pop', g: 1 });
        add('low', tp + .55, { h: `<div class="glass t" style="font-size:40px">20 HOURS = £${Math.round(v * 20)} A WEEK</div>` }); if (sub) add('sub', ts, { h: `<div class="glass r" style="font-size:${fit(sub, 42)}px">${esc(sub)}</div>`, fx: 'pop' }); }
      else if (k === 'rank') { const [r, name] = a.split('|').map(s => s.trim()); add('rank', t, { h: `<div class="rank">#${r}</div>`, fx: 'pop', g: .9 }); add('top', t + .12, { h: `<div class="glass n" style="font-size:${fit(name, 50, 460)}px">${esc(name)}</div>`, cls: 'jobname' }); }
      else if (k === 'price') { const [p, sub, c] = a.split('|').map(s => s.trim()), v = +p.replace(/[£,]/g, ''); add('mid', t, { h: `<div class="glass ${c || 's'} price">£<span class="cnt" data-v="${v}">${p.replace('£', '')}</span></div>`, cnt: v, fx: 'pop', g: 1 }); if (sub) add('low', t + .5, { h: `<div class="glass t" style="font-size:${fit(sub, 42)}px">${esc(sub)}</div>` }); }
      else if (k === 'word') { const two = a.length > 9 && a.includes(' '); let rows = [a]; if (two) { const p = a.split(' '); let c = 1, best = 99; for (let i = 1; i < p.length; i++) { const d = Math.abs(p.slice(0, i).join(' ').length - p.slice(i).join(' ').length); if (d < best) { best = d; c = i; } } rows = [p.slice(0, c).join(' '), p.slice(c).join(' ')]; }
        const w = Math.min(two ? 68 : 100, Math.floor(560 / Math.max(...rows.map(r => r.length))) - 8); let z = li;
        add('mid', t, { h: `<div class="rans">${rows.map(r => `<div class="ran">${[...r].map(c => { z++; return c === ' ' ? '<i style="width:26px"></i>' : `<i style="width:${/[.,!]/.test(c) ? w * .55 : w}px;height:${w * 1.25}px;font-size:${w * 1.12}px;background:${COL[z % 6][0]};color:${COL[z % 6][1]};transform:rotate(${(z * 5) % 9 - 4}deg)">${c}</i>`; }).join('')}</div>`).join('')}</div>`, ran: 1, fx: 'pop', g: .8 }); }
      else if (k === 'bars') { const it = a.split('|').map(s => s.trim().split(':')), mx = Math.max(...it.map(x => +x[1])); add('mid', t, { h: `<div class="bars">${it.map((x, i) => `<div><b>£${(+x[1]).toLocaleString("en-GB")}</b><u style="height:${Math.round(210 * x[1] / mx)}px;background:${['#3A6EA5', '#F2A541', '#2A9D8F'][i]}"></u><em>${esc(x[0])}</em></div>`).join('')}</div>`, bars: it.map((x, i) => { const z = tk.find(q => nrm(q.w).replace('.', '') === '£' + x[1]); return z ? z.a - .05 : t + i * .5; }), fx: 'pop' }); }
      else if (k === 'list') { const it = a.split('|').map(s => s.trim()), $ = tk.filter(x => x.w.includes('£')); add('mid', t, { h: `<div class="lst">${it.map(x => { const [p, q] = x.split('='); return `<div><span>${esc(p)}</span>${q ? `<b>${esc(q)}</b>` : ''}</div>`; }).join('')}</div>`, list: it.map((x, i) => $[i] && x.includes('=') ? $[i].a - .5 : t + i * .8), cls: it.length > 4 ? 'lt' : 'lt four' }); }
      else if (k === 'steps') { const it = a.split('|').map(s => s.trim()); add('mid', t, { h: `<div class="lst st">${it.map((x, i) => `<div><b>${i + 1}</b><span>${esc(x)}</span></div>`).join('')}</div>`, list: it.map((x, i) => at(['One', 'Two', 'Three', 'Four', 'Five'][i])), cls: it.length > 4 ? 'lt' : 'lt four' }); }
      else if (k === 'steps2' || k === 'nolist') { const it = a.split('|').map(s => s.trim().split('@')); add('mid', t, { h: `<div class="lst st ${k === 'nolist' ? 'no' : ''}">${it.map((x, i) => `<div><b>${k === 'nolist' ? '✕' : i + 1}</b><span>${esc(x[0])}</span></div>`).join('')}</div>`, list: it.map(x => at(x[1])), cls: it.length > 4 ? 'lt' : 'lt four' }); }
      else if (k === 'pic') { bgs.pics = 1; add('pic', t, { h: `<div class="pic"><img src="assets/${a}.jpg"/></div>`, img: a, fx: 'shutter', g: .7 }); }
      else if (k === 'gag') add('gag', t, { h: `<svg viewBox="0 0 200 200" width="210" height="210">${GAG[a] || (warn.push('no gag ' + a), '')}</svg>`, fx: 'pop', g: .9, gag: 1 });
      else if (k === 'money') { for (let i = 0; i < 9; i++) html += `<div class="note r${n}" style="left:${320 + (i * 157) % 560}px;top:${70 + (i * 71) % 300}px">£${i % 2 ? 10 : 20}</div>`; ev.push({ k: 'money', q: `.r${n}`, t, e: Math.min(D, t + 2.4) }); n++; hits.push(t); }
      else if (k === 'act') { const [p, w, ...r] = a.split(/\s+/); ev.push({ k: 'act', p: p === 'A' ? '#pA' : '#pS', w, r: r.map(Number), t }); }
      else if (k === 'face') { const [p, f] = a.split(/\s+/); ev.push({ k: 'face', p: p === 'A' ? '#pA' : '#pS', f, t }); }
      else if (k === 'sfx') fx.push({ t: Math.max(0, t - (a.startsWith('riser') ? 1.4 : 0)), fx: a.split(' ')[0], g: +(a.split(' ')[1] || .7) });
      else if (k === 'clear') { const ks = a ? a.split(/\s+/) : Object.keys(slot); ks.forEach(s => { slot[s] = slot[s] || []; slot[s].push({ t }); }); }
      else warn.push('unknown beat: ' + b);
    }
    for (const s in slot) { slot[s].sort((x, y) => x.t - y.t || (x.h ? 1 : 0) - (y.h ? 1 : 0)); slot[s].forEach((o, i) => { if (!o.h) return; const e = slot[s][i + 1] ? slot[s][i + 1].t : T1, q = id(); html += `<div class="slot ${s} ${o.cls || ''}" id="${q}">${o.h}</div>`; ev.push({ k: 'card', q: '#' + q, t: +o.t.toFixed(3), e: +e.toFixed(3), r: ((n * 7) % 5) - 2, cnt: o.cnt, ran: o.ran, bars: o.bars, list: o.list, gag: o.gag, img: o.img }); if (o.fx) fx.push({ t: o.t, fx: o.fx, g: o.g || .6 }); if (o.img && fs.existsSync(`${KIT}/photos/${o.img}.jpg`)) fs.copyFileSync(`${KIT}/photos/${o.img}.jpg`, `${dir}/assets/${o.img}.jpg`); else if (o.img) warn.push('missing photo ' + o.img); }); }
  });
  bgs.sort((a, b) => a[0] - b[0]); if (bgs[0] && bgs[0][0] > 0) bgs[0][0] = 0; if (!bgs.length) { warn.push(S.id + ' has no bg'); }
  bgs.forEach(([, p]) => { const f = `${KIT}/photos/${p}.jpg`; if (fs.existsSync(f)) { fs.copyFileSync(f, `${dir}/assets/${p}.jpg`); if (VERT && /^scr_/.test(p) && !/^scr_(ring|call|call2|mum|159)$/.test(p)) spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', 'gblur=sigma=26', `${dir}/assets/${p}.jpg`]); /* wide screens would be cut in vertical: soft colours only */ if (!flat(p)) fs.copyFileSync(`${KIT}/photos/depth/${p}.jpg`, `${dir}/assets/d_${p}.jpg`); else if (!/^scr_/.test(p)) warn.push('no depth map, run depth.py: ' + p); } else warn.push('missing photo ' + p); });
  const use = {}; bgs.forEach(([, p]) => use[p] = (use[p] || 0) + 1); Object.entries(use).forEach(([p, c]) => c > 1 && warn.push(`${S.id}: photo ${p} used ${c}x`));
  const h2 = [...hits, ...bgs.map(b => b[0]), D].sort((a, b) => a - b); h2.forEach((t, i) => i && t - h2[i - 1] > 3.3 && warn.push(`${S.id}: static ${(t - h2[i - 1]).toFixed(1)}s from ${h2[i - 1].toFixed(1)}s`));
  for (const f of ['Anton', 'ArchivoBlack']) fs.copyFileSync(`${E}/${f}.woff2`, `${dir}/assets/${f}.woff2`); fs.copyFileSync(E + '/gsap.min.js', dir + '/gsap.min.js'); fs.copyFileSync(E + '/paper.jpg', dir + '/assets/paper.jpg');
  fs.writeFileSync(dir + '/window.json', JSON.stringify([S.t0, S.t1])); const data = { PW, PH, D, ev, bg: bgs.map(b => b[0]), flat: bgs.map(b => flat(b[1]) ? 1 : 0), seed: +S.id.replace(/\D/g, '') || 0, rev: bgs.map((b, i) => i && i % 3 === 0 && (bgs[i + 1] ? bgs[i + 1][0] : D) - b[0] > .8 ? 1 : 0), caps: caps.map(c => c.map(t => [t.a, t.b])), lines: S.lines.map((l, i) => ({ who: l.who, em: l.emotion, joke: l.joke, a: rel(l.a), b: rel(l.b), e: S.lines[i + 1] ? rel(S.lines[i + 1].a) : D, w: l.toks.map(t => [rel(t.a), rel(t.b)]) })) };
  const fl = Array.from({ length: 7 }, (_, i) => `<i class="fl" style="left:${(i * 191 + 60) % (PW - 100)}px;top:${(i * 137 + 90) % (PH - 240)}px;font-size:${34 + i * 13 % 34}px">£</i>`).join('');
  fs.writeFileSync(dir + '/index.html', `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=${PW}, height=${PH}"/><script src="gsap.min.js"></script><style>${FIGCSS}${CSS}${VERT ? fs.readFileSync(E + '/vertical.css', 'utf8') : ''}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="${PW}" data-height="${PH}">
<div id="bg">${bgs.map(([, p], i) => `<img class="ph" src="assets/${p}.jpg" style="opacity:${i ? 0 : 1}"/><img class="dp" src="assets/${flat(p) ? p : 'd_' + p}.jpg"/>`).join('')}<canvas id="cam" width="${PW}" height="${PH}"></canvas><div class="sh"></div></div>${fl}
${fig('pS', 'alif', VERT ? 40 : 60, VERT ? 588 : 120, .78, false)}${fig('pA', 'samf', VERT ? 445 : 940, VERT ? 588 : 120, .78, true)}${html}
<div class="tick"><div>${((TL.meta.ticker || '') + '  ·  ').repeat(6)}</div></div>
${caps.map((c, i) => `<div class="cap" id="c${i}"><span class="pill">${c.map((t, j) => `<span class="w" id="w${i}_${j}">${esc(t.w)}</span>`).join(' ')}</span></div>`).join('')}
${VERT && TL.meta.short ? `<div id="ttl">${esc(TL.meta.short)}</div>` : ''}<div id="badge">${TL.meta.badge || 'Info as of December 2026 - check GOV.UK'}</div><div id="paper"><img src="assets/paper.jpg"/></div></div>
<script>${AF}</script><script>const X=${JSON.stringify(data)};${RT}</script></body></html>`);
  fs.writeFileSync(dir + '/cues.json', JSON.stringify(fx)); console.log(S.id, D + 's', bgs.length, 'photos', ev.length, 'events');
}
if (warn.length) console.log('FIX:\n' + [...new Set(warn)].join('\n'));
