// usage: cd scenes/sN && node ../build_s34.mjs sN   (N = 3 or 4). Writes index.html + cues.json
import fs from 'node:fs';
import { timing, captions, CAPJS, BADGE, HEAD, PUP, winDivs, AFJS, fig, FIGCSS } from './common/lib.mjs';
const SC = process.argv[2];
const WIN = JSON.parse(fs.readFileSync('/home/user/graduate18/video/audio/windows.json'));
const [w0, w1] = WIN[SC];
const T = timing(SC, w0, w1, SC === 's4' ? 0 : 0);
const D = T.D, w = T.w, ls = T.ls;
// find ASR word index by regex (nth match)
const ix = (li, re, n = 0) => { const a = T.W.filter(x => x.li === li && re.test(x.w.replace(/[^\w']/g, ''))); if (!a[n]) throw new Error('no word ' + re + ' in ' + li); return a[n].k; };
// ---- captions: auto chunks (<=5 words, break after punctuation)
const defs = [];
T.lines.forEach(L => { let a = 0; L.words.forEach(([t], k) => { if (k - a >= 4 || /[.,?!:]$/.test(t) || k === L.words.length - 1) { defs.push([L.i, L.words.slice(a, k + 1).map(x => x[0]).join(' '), a, k]); a = k + 1; } }); });
const CP = captions(T, defs);
// ---- shots: [id, t0, t1] built per scene below
let shots = [], body = '', js = '', extraCss = '', cues = [];
const bd = () => `<div class="plane bgp"><img src="assets/sky_dusk.jpg"/></div><div class="plane bgp"><img src="assets/far_dusk.png"/></div><div class="plane bgp"><img src="assets/near_dusk.png"/>${winDivs('dusk')}</div><div class="plane bgp"><img src="assets/ground_dusk.png"/></div><div class="plane bgp"><img src="assets/bokeh.png"/></div>`;
const fullph = (img, extra = '') => `<div class="ph"><img src="assets/r/${img}" ${extra}/></div><div class="tint"></div><div class="frame"></div>`;
const pol = (id, img, l, t, wd, h, rot = -1.5, pos = '50% 50%') => `<div class="pol" id="${id}" style="left:${l}px;top:${t}px;width:${wd}px;height:${h}px;transform:rotate(${rot}deg)"><img src="assets/r/${img}" style="object-position:${pos}"/></div>`;
const pair = n => `${fig('S' + n, 'alif', 140, 176, .75, false)}${fig('A' + n, 'sam', 885, 176, .75, true)}`;
const tag = (id, txt, l, t, cls = '', st = '') => `<div class="tag ${cls}" id="${id}" style="left:${l}px;top:${t}px;${st}">${txt}</div>`;
const add = (id, inner, t0, t1, bgp = false) => { shots.push([id, t0, t1, bgp]); body += `<div class="scene" id="${id}">${inner}</div>`; };
extraCss = `
.pol{position:absolute;border:10px solid #F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);overflow:hidden;z-index:10;background:#14213D}
.pol img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 50%}
.tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,33,61,.45),rgba(20,33,61,.1) 40%,rgba(242,165,65,.18));mix-blend-mode:multiply}
.frame{position:absolute;inset:10px;border:6px solid #F4EDE1;outline:4px solid #1B1613;z-index:15;pointer-events:none}
.ph{position:absolute;inset:-45px -80px}
.panel{position:absolute;left:800px;top:84px;width:430px;height:430px;background:#F4EDE1;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);z-index:30;opacity:0}
.panel .hd{position:absolute;left:0;right:0;top:0;height:54px;background:#14213D;color:#F4EDE1;font:400 28px 'Anton';letter-spacing:3px;text-align:center;padding-top:11px}
.row{position:absolute;left:14px;right:14px;height:78px;border:3px solid #14213D33;background:#fff8;opacity:.55}
.row .n{position:absolute;left:12px;top:8px;font:400 52px/1 'Anton';color:#F2A541;text-shadow:2px 2px 0 #1B1613}
.row .t{position:absolute;left:62px;top:12px;width:270px;font:400 26px/1.1 'Anton';color:#14213D;letter-spacing:1px}
.row svg{position:absolute;right:10px;top:8px}
.xbig{position:absolute;z-index:26;opacity:0}
.card{position:absolute;background:#F4EDE1;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:22;padding:14px 20px;font:400 34px/1.15 'Anton';color:#14213D;letter-spacing:2px;text-align:center}
.card small{display:block;font:400 22px 'Anton';color:#3A6EA5;letter-spacing:2px}
.bar{position:absolute;height:78px;font:400 30px/1.05 'Anton';color:#F4EDE1;text-align:center;padding-top:10px;outline:4px solid #1B1613;box-shadow:7px 8px 0 #1B1613;opacity:0;z-index:20;letter-spacing:1.5px}
.arrow{position:absolute;font:400 70px/1 'Anton';color:#F2A541;text-shadow:3px 3px 0 #1B1613;opacity:0;z-index:21}
${FIGCSS}`;
const tick = id => `<svg viewBox="0 0 60 60" width="60" height="60"><path id="${id}" d="M8 32 L24 48 L52 10" stroke="#2A9D8F" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="80" stroke-dashoffset="80"/></svg>`;
const xsvg = (id, c = '#D1495B') => `<svg class="xbig" id="${id}" viewBox="0 0 120 120" width="120" height="120"><path d="M14 14 L106 106 M106 14 L14 106" stroke="${c}" stroke-width="16" stroke-linecap="round"/></svg>`;
const puppetJS = (n, t0, t1, faceA = 'N') => `
tl.fromTo('#A${n}',{opacity:0,x:110},{opacity:1,x:0,duration:.35,ease:E},${t0}).fromTo('#S${n}',{opacity:0,x:-110},{opacity:1,x:0,duration:.35,ease:E},${t0 + .05});
idle('#A${n}',0,${t0},${t1});idle('#S${n}',1,${t0},${t1});flap('#A${n}','A',${t0},${t1});flap('#S${n}','S',${t0},${t1});face('#A${n}','${faceA}',${t0});`;
let pushes = '';
const pushPh = (q, t0, t1, f = 1, t = 1.12, dx = 0, dy = 0) => `tl.fromTo('${q}',{scale:${f},xPercent:0,yPercent:0},{scale:${t},xPercent:${dx},yPercent:${dy},duration:${t1 - t0},ease:'none'},${t0});`;
const tg = (q, t, dx = -50) => `tl.fromTo('${q}',{opacity:0,x:${dx}},{opacity:1,x:0,duration:.3,ease:E},${t});`;
const popj = (q, t, rot = -2) => `tl.fromTo('${q}',{opacity:0,scale:2,rotation:-10},{opacity:1,scale:1,rotation:${rot},duration:.22,ease:'back.out(2)'},${t});`;
const cardj = (q, t, rot = -1.5) => `tl.fromTo('${q}',{opacity:0,y:80,rotation:6,scale:.88},{opacity:1,y:0,rotation:${rot},scale:1,duration:.4,ease:'back.out(1.4)'},${t});`;
const bgdrift = (id, a, b) => `document.querySelectorAll('#${id} .bgp').forEach((p,k)=>tl.fromTo(p,{scale:1.03+k*.01,x:0},{scale:1,x:-8-k*8,duration:${b - a},ease:'none'},${a}));`;
const e = 0.05;

if (SC === 's3') {
  const O = w(6, 9) - e, TW = w(6, 15) - e, ST = w(6, 21) - e, TH = w(6, 23) - e, BA = w(6, 31) - e, FO = w(6, 37) - e, TT = w(6, 45) - e, L7 = ls(7) - .1, L8 = ls(8) - e;
  const WT = w(8, 6) - e, YC = w(8, 13) - e, L9 = ls(9) - .1, ASK = w(10, ix(10, /^ask$/i)) - e;
  const panel = `<div class="panel" id="panel"><div class="hd">ALL FOUR MUST BE TRUE</div>${['IN THE UK', 'ON A STUDENT VISA', 'ELIGIBLE UK DEGREE', 'COMPLETION REPORTED'].map((t, i) => `<div class="row" id="rw${i}" style="top:${66 + i * 90}px"><span class="n">${i + 1}</span><span class="t">${t}</span>${tick('tk' + i)}</div>`).join('')}</div>`;
  add('a0', `${bd()}${pol('p0', 'grad_edinburgh_2008.jpg', 70, 96, 690, 440, -1.5)}${tag('t0', 'WHO CAN APPLY?', 70, 30, 'sf')}`, 0, O, true);
  add('a1', `${bd()}${pol('p1', 'warwick.jpg', 70, 96, 690, 440, 1.2)}${tag('t1', 'IN THE UK', 70, 30, 'teal')}`, O, TW, true);
  add('a2', `${bd()}${pol('p2', 'ucl_union.jpg', 70, 96, 690, 440, -1.2, '50% 40%')}${tag('t2', 'ON A STUDENT VISA', 70, 30, 'teal')}`, TW, ST, true);
  add('a3', `${bd()}${pol('p3', 'ucl_fair.jpg', 70, 96, 690, 440, 1.2)}${tag('t3', 'STUDENT VISA', 70, 30, 'teal')}`, ST, TH, true);
  add('a4', `${bd()}${pol('p4', 'grad_kcl.jpg', 70, 96, 690, 440, -1.2)}${tag('t4', 'ELIGIBLE UK DEGREE', 70, 30, 'teal')}`, TH, BA, true);
  add('a5', `${bd()}${pol('p5', 'grad_edinburgh_wide.jpg', 70, 96, 690, 440, 1.2, '50% 30%')}${tag('t5', 'BACHELOR &middot; MASTER &middot; DOCTORATE', 70, 30, 'sf', 'font-size:30px')}`, BA, FO, true);
  add('a6', `${bd()}${pol('p6', 'edinburgh_oldcollege2.jpg', 70, 96, 690, 440, -1.2)}${tag('t6', 'YOUR UNIVERSITY TOLD THE HOME OFFICE', 70, 30, 'teal', 'font-size:28px')}`, FO, TT, true);
  add('a7', `${bd()}${pol('p7', 'whitworth.jpg', 70, 96, 690, 440, 1.2, '50% 30%')}${tag('t7', 'YOU COMPLETED THE COURSE', 70, 30, 'teal', 'font-size:30px')}`, TT, L7, true);
  add('a8', `${bd()}${pol('p8', 'grad_edinburgh_day.jpg', 400, 120, 480, 330, -1.5)}${tag('t8', 'WAIT FOR THE CEREMONY?', 345, 62, 'sf', 'font-size:30px')}${pair(8)}`, L7, WT, true);
  add('a9', `${bd()}<div class="pol" id="p9" style="left:400px;top:120px;width:480px;height:330px;transform:rotate(1.5deg)"><img src="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20480%20330%27%3E%3Crect%20width%3D%27480%27%20height%3D%27330%27%20fill%3D%27%23F4EDE1%27%2F%3E%3Crect%20x%3D%2714%27%20y%3D%2714%27%20width%3D%27452%27%20height%3D%27302%27%20fill%3D%27none%27%20stroke%3D%27%2314213D%27%20stroke-width%3D%276%27%2F%3E%3Crect%20x%3D%2726%27%20y%3D%2726%27%20width%3D%27428%27%20height%3D%27278%27%20fill%3D%27none%27%20stroke%3D%27%23F2A541%27%20stroke-width%3D%273%27%2F%3E%3Ctext%20x%3D%27240%27%20y%3D%2792%27%20text-anchor%3D%27middle%27%20font-family%3D%27Archivo%20Black%2CImpact%2Csans-serif%27%20font-size%3D%2740%27%20fill%3D%27%2314213D%27%3EDEGREE%3C%2Ftext%3E%3Ctext%20x%3D%27240%27%20y%3D%27140%27%20text-anchor%3D%27middle%27%20font-family%3D%27Archivo%20Black%2CImpact%2Csans-serif%27%20font-size%3D%2740%27%20fill%3D%27%2314213D%27%3ECERTIFICATE%3C%2Ftext%3E%3Cline%20x1%3D%2790%27%20y1%3D%27170%27%20x2%3D%27390%27%20y2%3D%27170%27%20stroke%3D%27%233A6EA5%27%20stroke-width%3D%274%27%2F%3E%3Cline%20x1%3D%27120%27%20y1%3D%27198%27%20x2%3D%27360%27%20y2%3D%27198%27%20stroke%3D%27%233A6EA5%27%20stroke-width%3D%273%27%20opacity%3D%27.6%27%2F%3E%3Cline%20x1%3D%2770%27%20y1%3D%27268%27%20x2%3D%27210%27%20y2%3D%27268%27%20stroke%3D%27%2314213D%27%20stroke-width%3D%273%27%2F%3E%3Cg%20transform%3D%27translate%28340%20252%29%27%3E%3Ccircle%20r%3D%2734%27%20fill%3D%27%23F2A541%27%20stroke%3D%27%2314213D%27%20stroke-width%3D%274%27%2F%3E%3Ccircle%20r%3D%2724%27%20fill%3D%27none%27%20stroke%3D%27%2314213D%27%20stroke-width%3D%272%27%20stroke-dasharray%3D%274%203%27%2F%3E%3Cpath%20d%3D%27M0%20-14%20L4%20-4%20L15%20-4%20L6%203%20L9%2014%20L0%207%20L-9%2014%20L-6%203%20L-15%20-4%20L-4%20-4Z%27%20fill%3D%27%23D1495B%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"/></div>${tag('t9', 'CEREMONY', 400, 62, 'navy', 'font-size:30px')}${tag('t9b', 'CERTIFICATE', 640, 62, 'navy', 'font-size:30px')}${xsvg('x9')}${tag('t9c', 'NO NEED TO WAIT', 395, 470, 'red', 'font-size:32px')}${pair(9)}`, WT, YC, true);
  add('a10', `${bd()}<div class="bar" id="b1" style="left:370px;top:130px;width:540px;background:#2A9D8F">UNIVERSITY REPORTS YOUR COMPLETION</div><div class="arrow" id="ar1" style="left:615px;top:212px">&darr;</div><div class="bar" id="b2" style="left:370px;top:290px;width:540px;background:#F2A541;color:#14213D">YOU CAN APPLY</div><div class="arrow" id="ar2" style="left:615px;top:372px">&darr;</div><div class="bar" id="b3" style="left:370px;top:430px;width:540px;background:#D1495B">BEFORE YOUR STUDENT VISA EXPIRES</div>${pair(10)}`, YC, L9, true);
  add('a11', `${bd()}${tag('t11', 'ONE QUESTION', 480, 150, 'sf', 'font-size:44px')}<div class="big" id="q1" style="left:560px;top:250px;font-size:200px;color:#F2A541">?</div>${pair(11)}`, L9, ASK, true);
  add('a12', `${fullph('grad_hull.jpg')}<div class="card" id="qc" style="left:290px;top:90px;width:700px">ASK YOUR UNIVERSITY<small>&ldquo;HAVE YOU TOLD THE HOME OFFICE THAT I COMPLETED MY COURSE?&rdquo;</small></div>${tag('t12', 'ANSWER NO? ASK WHEN', 390, 400, 'red', 'font-size:36px')}`, ASK, D, false);
  body += panel;
  js += `tl.fromTo('#panel',{opacity:0,x:60},{opacity:1,x:0,duration:.4,ease:E},${w(6, 4)});
tl.set('#panel',{opacity:0},${ls(7) - .1});`;
  [[9, 14, 0], [15, 22, 1], [23, 36, 2], [37, 49, 3]].forEach(([s, en, r]) => {
    js += `tl.to('#rw${r}',{opacity:1,background:'#fff',duration:.2},${w(6, s)});tl.to('#tk${r}',{strokeDashoffset:0,duration:.3,ease:'power2.out'},${w(6, en, 'b') - .05});`;
    cues.push([w(6, s), 'pop', .7]);
  });
  js += `tl.set('#panel',{opacity:0},${L7});`;
  js += tg('#t0', .1) + tg('#t1', O + .05) + tg('#t2', TW + .05) + tg('#t3', ST + .05) + tg('#t4', TH + .05) + tg('#t5', BA + .05) + tg('#t6', FO + .05) + tg('#t7', TT + .05);
  ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'].forEach((p, i) => { const s = shots[i]; js += pushPh('#' + p + ' img', s[1], s[2], 1.0, 1.14, i % 2 ? 2 : -2, 0); });
  js += cardj('#p8', L7 + .05, -1.5);
  js += puppetJS(8, L7, WT, 'C') + `face('#S8','C',${L7});tiltH('#S8',-7,${ls(7)});pivot('#S8','.arR',-38,${w(7, 3)},.35);` + tg('#t8', L7 + .1);
  js += puppetJS(9, WT, YC, 'N') + tg('#t9', WT + .05) + tg('#t9b', WT + .3, 40) + `tl.fromTo('#x9',{opacity:0,scale:2.4,rotation:-12},{opacity:1,scale:1,rotation:0,duration:.25,ease:'back.out(2)'},${w(8, 9)});tl.set('#x9',{left:690,top:180},0);` + popj('#t9c', w(8, 12) + .1) + `face('#S9','H',${w(8, 13) - .6});`;
  js += puppetJS(10, YC, L9, 'N') + `
tl.fromTo('#b1',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},${w(8, 15)});tl.fromTo('#ar1',{opacity:0,y:-20},{opacity:1,y:0,duration:.2},${w(8, 18)});tl.fromTo('#b2',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.3,ease:'back.out(2)'},${w(8, 18)});
tl.fromTo('#ar2',{opacity:0,y:-20},{opacity:1,y:0,duration:.2},${w(8, 27)});tl.fromTo('#b3',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},${w(8, 27)});
face('#S10','T',${w(8, 24)});pivot('#S10','.arR',132,${w(8, 26)},.4);`;
  js += puppetJS(11, L9, ASK, 'N') + `face('#S11','T',${L9});tiltH('#S11',-6,${L9});pivot('#S11','.arR',132,${ls(9)},.4);` + tg('#t11', L9 + .15) + `tl.fromTo('#q1',{opacity:0,scale:2.4,rotation:-12},{opacity:1,scale:1,rotation:-3,duration:.22,ease:'power4.out'},${w(9, 6)});`;
  js += pushPh('#a12 .ph img', ASK, D, 1.0, 1.12, -2, 0) + cardj('#qc', ASK + .05, -1) + tg('#t12', w(10, ix(10, /^no$/i)) - .1, 40);
  shots.forEach(s => { if (s[3]) js += bgdrift(s[0], s[1], s[2]); });
  cues.push(...shots.slice(1).map(s => [s[1], 'whoosh', .5]), [w(8, 9), 'pop', .8], [ASK + .05, 'paper-tap', .6]);
} else {
  const NO = w(11, 4) - e, IF1 = w(11, 10) - e, CN = w(11, 16) - e, IF2 = w(11, 25) - e, AN = w(11, 41) - e, L12 = ls(12) - .1, L13 = ls(13) - e;
  add('b0', `${fullph('londonmet.jpg')}<div class="big" id="bh" style="left:60px;top:200px;font-size:130px;color:#F4EDE1">THE HONEST PART</div>`, 0, NO, false);
  add('b1', `${fullph('mmu_brooks.jpg')}${tag('u1', 'NOT EVERYONE CAN', 50, 50, 'red', 'font-size:44px')}${tag('u1b', 'BEAT THE DEADLINE', 50, 120, 'navy', 'font-size:40px')}`, NO, IF1, false);
  add('b2', `${fullph('durham_campus.jpg')}${tag('u2', 'COURSE ENDS IN JANUARY', 50, 50, 'sf', 'font-size:40px')}<div class="card" id="cd2" style="left:700px;top:190px;width:500px;background:#F4EDE1"><small>DEADLINE</small>31 DEC 2026<br><small style="color:#D1495B">YOUR COURSE ENDS</small>JANUARY 2027<br><small style="color:#D1495B">TOO LATE TO APPLY BEFORE IT ENDS</small></div>${tag('u2b', 'CANNOT APPLY BEFORE IT ENDS', 50, 120, 'red', 'font-size:34px')}`, IF1, IF2, false);
  add('b3', `${bd()}<div class="card" id="cd3" style="left:200px;top:150px;width:380px;font-size:40px">YOUR UNIVERSITY<small>has it told the Home Office?</small></div><div class="arrow" id="ar3" style="left:610px;top:190px">&rarr;</div><div class="card" id="cd3b" style="left:700px;top:150px;width:380px;font-size:40px">HOME OFFICE<small style="color:#D1495B">NOT REPORTED YET</small></div>${xsvg('x3')}${tag('u3', 'NOT REPORTED = CANNOT APPLY', 330, 400, 'red', 'font-size:36px')}`, IF2, AN, true);
  add('b4', `${bd()}<div class="card" id="cd4" style="left:130px;top:140px;width:460px;font-size:44px">DEGREE LEVEL<small>BACHELOR &middot; MASTER &middot; DOCTORATE</small></div><div class="card" id="cd4b" style="left:690px;top:140px;width:460px;font-size:44px">LISTED COURSE<small>LIKE A PGCE</small></div>${tag('u4', 'THE COURSE MUST BE ONE OF THESE', 300, 400, 'teal', 'font-size:34px')}`, AN, L12, true);
  add('b5', `${bd()}${tag('u5', 'SOME PEOPLE GET 18 MONTHS', 330, 200, 'sf', 'font-size:44px')}${pair(5)}`, L12, L13, true);
  add('b6', `${bd()}${tag('u6', 'UNDER TODAY&rsquo;S RULES', 400, 160, 'navy', 'font-size:44px')}${tag('u6b', 'NO PRETENDING', 440, 250, 'teal', 'font-size:40px')}${pair(6)}`, L13, D, true);
  js += `tl.fromTo('#bh',{opacity:0,scale:2.4,rotation:-6},{opacity:1,scale:1,rotation:-2,duration:.25,ease:'power4.out'},.15);`;
  js += pushPh('#b0 .ph img', 0, NO, 1.0, 1.14, -2, 0) + pushPh('#b1 .ph img', NO, IF1, 1.0, 1.14, 2, 0) + pushPh('#b2 .ph img', IF1, IF2, 1.0, 1.12, -2, 0);
  js += tg('#u1', NO + .05) + tg('#u1b', NO + .3);
  js += tg('#u2', IF1 + .05) + cardj('#cd2', w(11, 12), 2) + tg('#u2b', CN + .1);
  js += `tl.fromTo('#cd3',{opacity:0,x:-120},{opacity:1,x:0,duration:.35,ease:E},${IF2 + .1});tl.fromTo('#ar3',{opacity:0},{opacity:1,duration:.2},${w(11, 31)});tl.fromTo('#cd3b',{opacity:0,x:120},{opacity:1,x:0,duration:.35,ease:E},${w(11, 33)});
tl.set('#x3',{left:1010,top:110},0);tl.fromTo('#x3',{opacity:0,scale:2.4,rotation:-12},{opacity:1,scale:1,rotation:0,duration:.25,ease:'back.out(2)'},${w(11, 37)});` + popj('#u3', w(11, 38));
  js += cardj('#cd4', AN + .15, -2) + cardj('#cd4b', w(11, 49), 2) + tg('#u4', AN + .1, 0);
  js += `tl.set('#cd4',{borderColor:'#2A9D8F'},0);`;
  js += puppetJS(5, L12, L13, 'N') + `face('#S5','S',${L12});tl.set('#S5 .face',{opacity:0},${L12 + .6});face('#S5','N',${L12 + .6});tiltH('#S5',6,${L12 + .6},.4);` + tg('#u5', L12 + .15);
  js += puppetJS(6, L13, D, 'N') + `face('#S6','N',${L13});face('#S6','H',${w(13, 8)});` + tg('#u6', L13 + .1, 40) + tg('#u6b', w(13, 8), -40);
  shots.forEach(s => { if (s[3]) js += bgdrift(s[0], s[1], s[2]); });
  cues.push(...shots.slice(1).map(s => [s[1], 'whoosh', .5]), [.2, 'pop', .8], [w(11, 37), 'paper-tap', .7], [w(11, 49), 'pop', .6]);
}
const html = HEAD(D, extraCss) + `<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
${body}
${CP.html}${BADGE}
<div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div></div>
<script>${AFJS}</script><script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(CP.ch)},WT=${JSON.stringify(CP.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
${shots.map(([id, a, b]) => `tl.set('#${id}',{opacity:1},${a.toFixed(3)}).set('#${id}',{opacity:0},${b.toFixed(3)});`).join('\n')}
document.querySelectorAll('.win').forEach((e,i)=>tl.set(e,{opacity:.35+(Math.sin(i*12.9)*.5+.5)*.6},0));
${js}
${CAPJS}
AnimeFinish.twos(tl,['.tag','.big','.stamp'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify(cues.map(([t, fx, g]) => ({ t: +t.toFixed(2), fx, g }))));
console.log(SC, 'D', D, 'shots', shots.map(s => s[1].toFixed(1)).join(' '));
