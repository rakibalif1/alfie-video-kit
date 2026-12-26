import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s3', WN.s3[0], WN.s3[1]), D = T.D, w = T.w;
const LN = T.lines, L = i => LN.find(l => l.i === i);
const TXT = JSON.parse(fs.readFileSync('../../audio/lines115.json'));
// find ASR word index by regex within a line (fallback ratio)
const fw = (li, re, fb = 0) => { const l = L(li); const k = l.words.findIndex(x => re.test(x[0])); return k < 0 ? Math.min(fb, l.words.length - 1) : k; };
const ft = (li, re, fb = 0, e = 'a') => w(li, fw(li, re, fb), e);
// auto captions: ~4 words per chunk, ASR indexes by ratio
const defs = [];
LN.forEach(l => { const t = TXT.find(x => x.i === l.i).text.replace(/\{[^}]*\}|\[[^\]]*\]/g, '').trim().split(/\s+/); const n = l.words.length; const per = 4;
  for (let j = 0; j < t.length; j += per) { const seg = t.slice(j, j + per); const a = Math.min(n - 1, Math.round(j * n / t.length)); const b = Math.max(a, Math.min(n - 1, Math.round((j + seg.length) * n / t.length) - 1)); defs.push([l.i, seg.join(' '), a, b]); } });
const C = captions(T, defs);
// ---- jobs ----
const JOBS = [
 { li: 15, r: 7, name: 'BAR STAFF', hr: '12.75', mo: 1100, mos: '£1,100', ph: ['pub.jpg', 'bar.jpg', 'barista.jpg'] },
 { li: 18, r: 6, name: 'SHOP ASSISTANT', hr: '13.28', mo: 1150, mos: '£1,150', ph: ['shop.jpg', 'market.jpg', 'highst.jpg'] },
 { li: 19, r: 5, name: 'CLEANER', hr: '13.37', mo: 1160, mos: '£1,160', ph: ['cleaner.jpg'] },
 { li: 20, r: 4, name: 'WAREHOUSE WORKER', hr: '13.68', mo: 1200, mos: '£1,200', ph: ['warehouse.jpg', 'fork.jpg', 'fork2.jpg'] },
 { li: 23, r: 3, name: 'CARE WORKER', hr: '14.16', mo: 1225, mos: '£1,225', ph: ['care.jpg', 'hosp.jpg'], low: true },
 { li: 24, r: 2, name: 'CALL CENTRE', hr: '14.73', mo: 1275, mos: '£1,275', ph: ['callcentre.jpg', 'cb.jpg', 'cg.jpg'] },
 { li: 25, r: 1, name: 'TEACHING ASSISTANT', hr: '15.23', mo: 1320, mos: '£1,320', ph: ['classroom.jpg', 'school.jpg'] }];
const OTH = { 14: ['pounds.jpg', 'highst2.jpg', 'lect.jpg'], 16: ['pub2.jpg'], 17: ['pub3.jpg'], 21: ['pay.png'], 22: ['lib.jpg'], 26: ['lect.jpg'], 27: ['fork.jpg', 'hosp.jpg', 'market.jpg'] };
const seq = []; const used = new Set();
LN.forEach(l => { const jb = JOBS.find(j => j.li === l.i); const list = jb ? jb.ph : OTH[l.i]; const end = l.s + l.d; const jb2 = jb && jb.low; const step = jb2 ? 3.0 : Math.max(1.6, Math.min(2.6, l.d / list.length));
  list.forEach((p, k) => { const t = l.s + k * step; if (t < end - .8 || k === 0) seq.push([Math.max(0, +t.toFixed(2)), p]); }); });
seq.sort((a, b) => a[0] - b[0]); if (seq[0][0] > 0) seq.unshift([0, seq[0][1]]); else seq[0][0] = 0;
const imgs = [...new Set(seq.map(s => s[1]))]; const idx = seq.map(s => imgs.indexOf(s[1]));
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const bat = `<svg viewBox="0 0 200 120" width="190" height="114"><path fill="#14213D" d="M100 20 L112 40 Q130 30 160 18 Q170 44 188 52 Q168 56 160 80 Q140 70 124 84 L112 70 L100 100 L88 70 L76 84 Q60 70 40 80 Q32 56 12 52 Q30 44 40 18 Q70 30 88 40 Z"/></svg>`;
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 56px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.sig{position:absolute;width:230px;height:150px;border-radius:50%;background:radial-gradient(ellipse,#FFF6B0,#F2C94C 70%);border:5px solid #1B1613;display:flex;align-items:center;justify-content:center;opacity:0;z-index:19}
.bc{position:absolute;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#4a5a85,#14213D);border:5px solid #1B1613;opacity:0;z-index:19;display:flex;align-items:center;justify-content:center}.bc svg{width:44px;height:26px}.bc svg path{fill:#F2C94C}
.lad{position:absolute;width:150px;height:300px;opacity:0;z-index:18}.lad i{position:absolute;left:0;width:150px;height:14px;background:#F2A541;border:3px solid #1B1613}.lad b{position:absolute;top:0;width:14px;height:300px;background:#F2A541;border:3px solid #1B1613}
.rank{font-size:96px!important}`;
const jobHtml = JOBS.map(j => `${g('rk' + j.r, 'r', 380, j.low ? 430 : 70, 92, '#' + j.r)}${g('jn' + j.r, 's', 540, j.low ? 442 : 82, 54, j.name)}${row('£' + j.hr, 380, 200, 96, 76, j.r, 'tile r28 th' + j.r)}${g('ph' + j.r, 't', 800, 300, 46, 'PER HOUR')}${g('mo' + j.r, 'n', 380, 380, 46, 'ABOUT <span id="mc' + j.r + '">£0</span> A MONTH')}`).join('');
const coinsH = Array.from({ length: 4 }, (_, i) => `<div class="bc bt" style="left:${520 + i * 70}px;top:290px"><svg viewBox="0 0 200 120"><path d="M100 20 L112 40 Q130 30 160 18 Q170 44 188 52 Q168 56 160 80 Q140 70 124 84 L112 70 L100 100 L88 70 L76 84 Q60 70 40 80 Q32 56 12 52 Q30 44 40 18 Q70 30 88 40 Z"/></svg></div>`).join('');
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 9)}
 ${g('s0', 'n', 400, 70, 46, 'DATA: ONS, APRIL 2026')}${g('s1', 's', 420, 150, 50, 'MIDDLE (MEDIAN) PAY')}${g('s2', 't', 430, 230, 44, 'REAL PART-TIME WORKERS')}
 ${jobHtml}
 <div class="sig" id="sig" style="left:540px;top:80px">${bat}</div>${coinsH}
 ${g('b1', 'n', 400, 400, 46, 'BAT-COINS?')}
 ${g('c1', 'r', 440, 90, 70, 'ALL CLOSE!')}${g('c2', 's', 380, 190, 46, '7 TO 1 = ABOUT £2.50')}
 ${row('£2.50', 450, 100, 120, 96, 2, 'tile r28 tg')}${g('c3', 't', 520, 270, 52, 'AN HOUR GAP')}
 ${g('x1', 'r', 400, 80, 62, '£20 AN HOUR?')}<div class="tape" id="tpx" style="left:340px;top:60px">ONLY THE TOP 1 IN 10</div>
 ${g('x2', 's', 380, 280, 50, 'CARE WORKER £19.83')}${g('x3', 's', 380, 350, 50, 'WAREHOUSE £19.42')}${g('x4', 'n', 360, 430, 46, 'TOP OF THE LADDER, NOT STEP 1')}
 <div class="lad" id="lad" style="left:780px;top:120px"><b style="left:0"></b><b style="left:136px"></b>${[30, 90, 150, 210, 270].map(y => `<i style="top:${y}px"></i>`).join('')}</div>
 ${fig('Aa', 'alif', 40, 120, .78, false)}${figF('As', 'samf', 960, 120, .78, true)}
 ${ticker('tk', 'ONS APRIL 2026 · MEDIAN PART-TIME PAY · #7 BAR £12.75 · #6 SHOP £13.28 · #5 CLEANER £13.37 · #4 WAREHOUSE £13.68 · #3 CARE £14.16 · #2 CALL CENTRE £14.73 · #1 TEACHING ASSISTANT £15.23')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},b-.12)};
const tiles=(q,a,b,st)=>document.querySelectorAll(q).forEach((e,i)=>{tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},a+i*st);tl.set(e,{opacity:0},b)});
const flash=(t)=>{tl.fromTo('#root',{filter:'brightness(2.2)'},{filter:'brightness(1)',duration:.25,ease:'power2.out',immediateRender:false},t)};
const IDX=${JSON.stringify(idx)},TM=${JSON.stringify(seq.map(s => s[0]))};
bgseq('bgA',0,D,TM);floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
// intro line 14
const e14=${L(14).s + L(14).d};
pop('#s0',${w(14, 0)},${ft(14, /^They$/, 11)},-2);pop('#s1',${ft(14, /^I$/, 23)},e14,2);pop('#s2',${ft(14, /^They$/, 11)},${ft(14, /^I$/, 23)},-2);
point('#As',${ft(14, /^Office$/, 7)},'.arL',1);nod('#Aa',${ft(14, /^median/, 30)},2);
// job blocks
${JOBS.map(j => { const l = L(j.li); const e = l.s + l.d; const nm = fw(j.li, /^(bar|shop|cleaner|warehouse|care|call|teaching)/i, 2); const pr = fw(j.li, /^\d{3,4}$|^1[0-9]\.?$|^12$|^14,?$|^\.?7/, Math.floor(l.words.length * .55)); const mo = fw(j.li, /^about$/i, l.words.length - 4);
 return `flash(${w(j.li, 0)});pop('#rk${j.r}',${w(j.li, 0)},${e},-3);pop('#jn${j.r}',${w(j.li, nm)},${e},2);
tiles('.th${j.r}',${w(j.li, pr)}-.05,${e},.06);pop('#ph${j.r}',${w(j.li, pr)}+.2,${e},3);
['.cn.q${j.r}a','.cn.q${j.r}b'].forEach((q,i)=>{});
tl.fromTo('#mo${j.r}',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(j.li, mo)});tl.set('#mo${j.r}',{opacity:0},${e});countTo('#mc${j.r}',0,${j.mo},${w(j.li, mo)},.9,v=>'£'+Math.round(v).toLocaleString('en-GB'));
point('#As',${w(j.li, nm)},'.arL',1);face('#Aa','${j.r % 2 ? 'H' : 'C'}',${w(j.li, nm)});jump('#Aa',${w(j.li, pr)}+.2,${40 + j.r * 4});`; }).join('\n')}
// Batman joke 16-17 (line texts may be patched: use ratios)
const t16=${L(16).s},e16=${L(16).s + L(16).d},t17=${L(17).s},e17=${L(17).s + L(17).d};
face('#Aa','H',t16);bounce('#Aa',t16,3);
tl.fromTo('#sig',{opacity:0,scale:.2,rotation:-40},{opacity:1,scale:1,rotation:-4,duration:.35,ease:'back.out(2)',immediateRender:false},t16+(e16-t16)*.55);tl.to('#sig',{y:-14,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},t16+(e16-t16)*.55+.4);tl.set('#sig',{opacity:0},e17+.4);
face('#As','C',t17);tl.to('#As .hd',{rotation:-6,svgOrigin:'150 190',duration:.3},t17);
document.querySelectorAll('.bc.bt').forEach((e,i)=>{tl.fromTo(e,{opacity:0,y:-300,rotation:-60},{opacity:1,y:0,rotation:i*9-12,duration:.55,ease:'bounce.out',immediateRender:false},t17+(e17-t17)*.35+i*.2);tl.set(e,{opacity:0},e17+.4)});
pop('#b1',t17+(e17-t17)*.3,e17+.4,-2);face('#Aa','H',t17+(e17-t17)*.7);
// gap 21-22
tl.to('#Aa',{y:-6,duration:.15},${w(21, 0)});face('#Aa','S',${w(21, 0)});tl.to('#Aa .arL',{rotation:140,svgOrigin:'96 220',duration:.2},${w(21, 0)}).to('#Aa .arR',{rotation:-140,svgOrigin:'204 220',duration:.2},${w(21, 0)});tl.to('#Aa .arL,#Aa .arR',{rotation:0,duration:.3},${L(21).s + L(21).d});
pop('#c1',${w(21, 1)},${L(21).s + L(21).d + .2},-2);
pop('#c2',${ft(22, /^seven$/, 11)},${L(22).s + L(22).d},2);tiles('.tg',${ft(22, /^only$/, 16)},${L(22).s + L(22).d},.06);pop('#c3',${ft(22, /^only$/, 16) + .6},${L(22).s + L(22).d},3);
face('#Aa','H',${ft(22, /^Good$/i, 0)});nod('#Aa',${ft(22, /^Good$/i, 0)},2);point('#As',${ft(22, /^secret/, 5)},'.arR',1.2);
// 26-27
const t26=${L(26).s},e27=${L(27).s + L(27).d};
face('#Aa','T',t26);shrug('#Aa',t26+.6);pop('#x1',${w(26, 3)},${L(26).s + L(26).d + .3},-2);
tl.fromTo('#tpx',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(27, 0)});tl.set('#tpx',{opacity:0},${ft(27, /^Care$/, 12)});
tl.fromTo('#lad',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(1.6)',immediateRender:false},${ft(27, /^Care$/, 12)});tl.set('#lad',{opacity:0},e27);
pop('#x2',${ft(27, /^Care$/, 12)},e27,-2);pop('#x3',${ft(27, /^Warehouse$/, 15)},e27,2);pop('#x4',${ft(27, /^That$/, 18)},e27+.5,-1);
point('#As',${ft(27, /^Care$/, 12)},'.arL',1.2);face('#Aa','C',${ft(27, /^That$/, 18)});nod('#Aa',${ft(27, /^ladder/, 24)},2);
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html.replace('bgseq(\'bgA\',0,D,TM)', 'bgseq(\'bgA\',0,D,TM)'));
const cue = [{ t: 0, fx: 'whoosh', g: .6 }, ...JOBS.map(j => ({ t: w(j.li, 0), fx: 'pop', g: .7 })), { t: L(17).s + .3, fx: 'pop', g: .7 }, { t: w(27, 0), fx: 'whoosh', g: .7 }];
fs.writeFileSync('cues.json', JSON.stringify(cue));
console.log('D', D, 'photos', imgs.length);
