import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s7', WN.s7[0], WN.s7[1]), D = T.D, w = T.w;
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

const seq = [];
LN.forEach(l => { const list = { 44: ['lect.jpg','jc.jpg','pounds.jpg','clock.jpg','payslip2.jpg'], 45: ['lib.jpg'], 46: ['calendar.jpg','highst2.jpg','market.jpg','pub2.jpg'], 47: ['school.jpg','highst.jpg','lib.jpg'] }[l.i]; const n = Math.max(1, Math.round(l.d / 2.5)); for (let k = 0; k < n; k++) seq.push([+(l.s + k * l.d / n).toFixed(2), list[k % list.length]]); });
seq.sort((a, b) => a[0] - b[0]); seq[0][0] = 0;
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const STEPS = ['READ YOUR VISA LIMIT', 'EMPLOYED JOB + PAYSLIP', 'ASK THE HOURLY PAY FIRST', 'COUNT YOUR HOURS EVERY WEEK', 'KEEP YOUR PAYSLIPS'];
const STW = ['One', 'Two', 'Three', 'Four', 'Five'];
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 52px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.num{position:absolute;width:62px;height:62px;border-radius:50%;background:#F2A541;border:4px solid #1B1613;font:400 40px/56px 'Anton';color:#14213D;text-align:center;opacity:0;z-index:21}
.disc{position:absolute;left:330px;top:150px;width:620px;background:rgba(244,237,225,.92);border:4px solid #1B1613;box-shadow:8px 9px 0 rgba(20,33,61,.5);padding:16px 22px;font:400 30px/1.3 'Special Elite',serif;color:#14213D;opacity:0;z-index:30}.disc .h{font:400 26px 'Archivo Black';background:#14213D;color:#F4EDE1;margin:-16px -22px 12px;padding:8px 22px}
.sub{position:absolute;left:430px;top:60px;background:#D1495B;color:#F4EDE1;border:4px solid #1B1613;border-radius:40px;padding:6px 34px 10px;font:400 58px 'Anton';letter-spacing:2px;box-shadow:6px 7px 0 rgba(20,33,61,.5);opacity:0;z-index:30}
.slip{position:absolute;left:800px;top:150px;width:150px;height:200px;background:#F4EDE1;border:4px solid #1B1613;box-shadow:6px 7px 0 rgba(20,33,61,.5);opacity:0;z-index:20;padding:10px;font:400 24px 'Anton';color:#14213D}.slip i{display:block;height:8px;background:#14213D55;margin:10px 0;border-radius:4px}`;
const stepsH = STEPS.map((t, i) => `<div class="num" id="n${i}" style="left:340px;top:${70 + i * 78}px">${i + 1}</div>${g('st' + i, i % 2 ? 'n' : 's', 415, 74 + i * 78, 42, t)}`).join('');
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 3)}
 ${stepsH}
 <div class="slip" id="slip">PAYSLIP<i></i><i></i><i></i><i></i><i></i></div>
 ${g('ok', 't', 470, 80, 70, 'EASY!')}
 ${g('r1', 'n', 400, 80, 46, 'TERM TIME: 20 HOURS')}${g('r2', 's', 400, 160, 46, 'HOLIDAYS: FULL-TIME')}${g('r3', 't', 360, 240, 44, '7 JOBS: £1,100 TO £1,300 A MONTH')}${g('r4', 'n', 420, 320, 46, 'YOU KEEP NEARLY ALL')}
 <div class="tape" id="tp" style="left:330px;top:400px">SELF-EMPLOYED = NOT ALLOWED</div>
 <div class="sub" id="sub">SUBSCRIBE</div>
 <div class="disc" id="disc"><div class="h">GOOD TO KNOW</div><span id="dt"></span></div>
 ${fig('Aa', 'alif', 40, 120, .78, false)}${figF('As', 'samf', 960, 120, .78, true)}
 ${ticker('tk', 'READ YOUR VISA LIMIT  ·  EMPLOYED JOB + PAYSLIP  ·  ASK THE HOURLY PAY  ·  COUNT YOUR HOURS  ·  KEEP YOUR PAYSLIPS')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},b-.12)};
const flash=(t)=>{tl.fromTo('#root',{filter:'brightness(2.2)'},{filter:'brightness(1)',duration:.25,ease:'power2.out',immediateRender:false},t)};
bgseq('bgA',0,D,${JSON.stringify(seq.map(s => s[0]))});floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
const e44=${L(44).s + L(44).d};
// steps slam in on their number words; all stay until end of line 44
${STW.map((nw, i) => { const k = fw(44, new RegExp('^' + nw + '[,.]?$', 'i'), [3, 8, 16, 25, 31][i]); return `flash(${w(44, k)});tl.fromTo('#n${i}',{opacity:0,scale:2},{opacity:1,scale:1,duration:.2,ease:'back.out(2)',immediateRender:false},${w(44, k)}-.05);tl.fromTo('#st${i}',{opacity:0,x:-80,scale:1.3},{opacity:1,x:0,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(44, k)});tl.set('#n${i},#st${i}',{opacity:0},e44+.2);`; }).join('\n')}
point('#As',${w(44, 0)},'.arL',1);nod('#Aa',${w(44, 4)},2);jump('#Aa',${w(44, 31)}+.3,60);
tl.fromTo('#slip',{opacity:0,y:-200,rotation:-20},{opacity:1,y:0,rotation:4,duration:.5,ease:'bounce.out',immediateRender:false},${w(44, 33)});tl.set('#slip',{opacity:0},e44+.2);
// 45 reaction
face('#Aa','H',${w(45, 0)});bounce('#Aa',${w(45, 0)},3);pop('#ok',${w(45, 0)},${L(45).s + L(45).d + .6},-2);nod('#As',${w(45, 2)},1);face('#As','H',${w(45, 2)});
// 46 recap
const e46=${L(46).s + L(46).d};
pop('#r1',${w(46, 1)},${ft(46, /^Full$/, 8)}+.2,-2);pop('#r2',${ft(46, /^Full$/, 8)},${ft(46, /^Seven$/, 13)}+.2,2);
pop('#r3',${ft(46, /^Seven$/, 13)},${ft(46, /^You$/, 25)}+.2,-2);pop('#r4',${ft(46, /^You$/, 25)},${ft(46, /^Self/i, 31)}+.2,2);
tl.fromTo('#tp',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${ft(46, /^Self/i, 31)});tl.set('#tp',{opacity:0},e46+.3);
point('#As',${ft(46, /^Seven$/, 13)},'.arL',1);face('#Aa','C',${ft(46, /^Self/i, 31)});shrug('#Aa',${ft(46, /^Self/i, 31)}+.5);
// 47 subscribe + disclaimer (typewriter, held to end)
const t47=${L(47).s},TXT='This is general information, not legal advice. Check GOV.UK, or ask a regulated adviser.';
tl.fromTo('#sub',{opacity:0,scale:.3,rotation:-10},{opacity:1,scale:1,rotation:-2,duration:.35,ease:'back.out(2)',immediateRender:false},t47);tl.to('#sub',{scale:1.08,duration:.4,yoyo:true,repeat:5,ease:'sine.inOut'},t47+.4);
wave('#As',t47+.2,'.arL');wave('#Aa',t47+.4,'.arR');face('#Aa','H',t47);face('#As','H',t47);
const dT=Math.max(t47+3.2,${ft(47, /^This$/, 6)});tl.set('#disc',{opacity:1},dT);
const o={n:0};tl.fromTo(o,{n:0},{n:TXT.length,duration:2.6,ease:'none',immediateRender:false,onUpdate:()=>{document.getElementById('dt').textContent=TXT.slice(0,Math.round(o.n))}},dT);
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{ t: 0, fx: 'whoosh', g: .6 }, { t: w(44, 3), fx: 'pop', g: .7 }, { t: w(45, 0), fx: 'pop', g: .7 }, { t: w(46, 1), fx: 'pop', g: .6 }, { t: t47c(), fx: 'whoosh', g: .7 }]));
function t47c() { return L(47).s; }
console.log('D', D);
