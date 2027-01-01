import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, cells, winDivs } from '../common/lib.mjs';
const T = timing('s9', 268.3, 292.6, 1.5);
const D = T.D, w = T.w;
const C = captions(T, [[43, 'Recap, Alfie.', 0, 1], [43, 'This document changes nothing', 2, 5], [43, 'for students or the Graduate visa', 6, 11], [43, 'For Skilled Workers,', 12, 14], [43, 'the default wait is 10 years.', 15, 20],
  [43, '5 years needs the salary,', 21, 25], [43, 'or a public service job.', 26, 30], [43, 'Your sponsor must still be licensed', 31, 36], [43, 'and still need you,', 37, 40], [43, 'and you get 28 days.', 41, 45],
  [44, 'Thanks, Sam.', 0, 0], [44, 'Now I know the rulebook.', 1, 6], [45, 'Subscribe for more UK guides.', 0, 4]]);
const t = { c1: w(43, 2), c2: w(43, 12), c10: w(43, 15), c3: w(43, 21), c3b: w(43, 26), c4: w(43, 31), c4b: w(43, 37), c5: w(43, 41), c5d: w(43, 44), warm: w(44, 0), sub: w(45, 0), card: w(45, 5) - .45, endTw: w(45, 13, 'b') };
const text = 'This is general information, not legal advice. Check gov.uk.';
const dw = text.split(' '); const chars = [];
dw.forEach((x, j) => { const a = w(45, 5 + j), nx = dw[j + 1] ? w(45, 6 + j) : t.endTw; const span = Math.max(.15, Math.min(nx, a + .8) - a);
  [...x].forEach((c, i) => chars.push([c, a + span * i / x.length])); chars.push([' ', nx - .01]); });
const typed = chars.map(([c], i) => `<span class="ch" id="c${i}">${c}</span>`).join('');
const blocks = Array.from({ length: 10 }, (_, i) => `<i class="blk" id="b${i}" style="left:${i * 112}px">${i + 1}</i>`).join('');
const tick = `<svg viewBox="0 0 60 60" width="86" height="86"><path class="tk" pathLength="100" d="M8 32 L25 49 L53 10" fill="none" stroke="#F4EDE1" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 120" stroke-dashoffset="110"/></svg>`;
const css = `${FIGCSS}
.fig{opacity:0}#stageW{position:absolute;inset:0}
.pg{position:absolute;inset:0;opacity:0}
#sA{background:#14213D}#s1{background:#2A9D8F}#s2{background:#14213D}#s3{background:#F4EDE1}#s4{background:#3A6EA5}#s5{background:#D1495B}#sW{background:#14213D}#sS{background:#F2A541}#sD{background:#14213D}
.hug{position:absolute;left:0;right:0;text-align:center;font:400 170px/1 'Anton';color:#F4EDE1;text-shadow:8px 9px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;opacity:0;z-index:20;letter-spacing:2px}
.sub{position:absolute;left:0;right:0;text-align:center;font:400 46px 'Anton';color:#F4EDE1;letter-spacing:3px;opacity:0;text-transform:uppercase;z-index:20}
.blk{position:absolute;top:0;width:100px;height:100px;background:#F4EDE1;border:5px solid #1B1613;box-shadow:6px 7px 0 #1B1613;font:400 56px/92px 'Anton';color:#14213D;text-align:center;font-style:normal}
#blks{position:absolute;left:80px;top:410px;width:1120px;height:120px;z-index:20}
.lane{position:absolute;z-index:20;opacity:0;padding:14px 30px 18px;font:400 64px/1.05 'Anton';color:#F4EDE1;border:6px solid #1B1613;box-shadow:9px 10px 0 #1B1613;text-align:center;letter-spacing:2px}
.chk{position:absolute;z-index:20;opacity:0;display:flex;align-items:center;gap:26px;padding:18px 36px;font:400 62px 'Anton';color:#F4EDE1;background:#14213D;border:6px solid #1B1613;box-shadow:9px 10px 0 #1B1613;letter-spacing:2px;left:150px;width:980px}
.ground{position:absolute;left:0;right:0;bottom:0;height:130px;background:linear-gradient(#8c6479,#5a4262);border-top:6px solid #F4EDE1}
#frame{position:absolute;left:380px;top:26px;width:520px;height:340px;border:10px solid #F4EDE1;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.4);z-index:8;opacity:0;transform:rotate(-1.5deg);overflow:hidden}#frame img{width:100%;height:100%;object-fit:cover;display:block}
#btn{position:absolute;left:290px;top:210px;width:700px;height:150px;background:#D1495B;border:7px solid #1B1613;border-radius:80px;box-shadow:10px 11px 0 #1B1613;font:400 90px/136px 'Anton';color:#F4EDE1;text-align:center;letter-spacing:6px;opacity:0;z-index:20}
#disc{left:110px;top:150px;width:1060px;height:380px;padding:50px 56px;transform:rotate(-.6deg);position:absolute;opacity:0;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.5);z-index:12}
#disc h4{font:400 34px 'Anton';letter-spacing:3px;color:#D1495B;margin-bottom:20px}
#disc .tx{font:400 56px/1.35 'Special Elite',serif;color:#14213D;white-space:pre-wrap}.ch{opacity:0}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="pg" id="sA"><div class="plane"><img src="assets/sky_gold.jpg"/></div><div class="plane"><img src="assets/far_gold.png"/></div><div class="plane"><img src="assets/near_gold.png"/>${winDivs('gold')}</div><div class="ground"></div>
   ${fig('fa', 'alif', 140, 176, 0.75, false)}${fig('fs', 'sam', 885, 176, 0.75, true)}<div id="frame"><img src="assets/grad_gm.jpg"/></div></div>
 <div class="pg" id="s1"><div class="dots"></div><div class="hug" id="h1" style="top:120px">NO CHANGE</div><div class="stamp green" id="st1" style="left:150px;top:400px;font-size:62px">Student route</div><div class="stamp green" id="st2" style="left:700px;top:430px;font-size:62px">Graduate visa</div></div>
 <div class="pg" id="s2"><div class="dots"></div><div class="hug" id="h2" style="top:110px;color:#F2A541">10 YEARS</div><div class="sub" id="u2" style="top:300px">default wait &middot; Skilled Worker</div><div id="blks">${blocks}</div></div>
 <div class="pg" id="s3"><div class="dots" style="opacity:.5"></div><div class="hug" id="h3" style="top:70px;color:#2A9D8F">5 YEARS</div>
   <div class="lane" id="l1" style="left:90px;top:330px;width:540px;background:#14213D">&pound;50,271+<br><span style="font-size:36px">SALARY + GOING RATE</span></div>
   <div class="tag red" id="or" style="left:605px;top:420px;font-size:56px;z-index:30">OR</div>
   <div class="lane" id="l2" style="left:650px;top:330px;width:540px;background:#D1495B">PUBLIC SERVICE JOB<br><span style="font-size:36px">LOWER FLOOR: &pound;25,000</span></div></div>
 <div class="pg" id="s4"><div class="dots"></div>
   <div class="chk" id="k1" style="top:150px">${tick}SPONSOR STILL LICENSED</div><div class="chk" id="k2" style="top:340px">${tick}SPONSOR STILL NEEDS YOU</div></div>
 <div class="pg" id="s5"><div class="dots"></div><div class="cal" id="cal" style="left:70px;top:130px"><div class="hd">DAY 1 &rarr; DAY 28</div><div class="g">${cells()}</div></div>
   <div class="hug" id="h5" style="left:540px;right:0;top:160px;text-align:left;font-size:150px">28<br>DAYS</div><div class="stamp" id="st5" style="left:730px;top:480px;font-size:60px;border-color:#14213D;color:#14213D">One chance</div></div>
 <div class="pg" id="sS"><div class="dots" style="opacity:.5"></div><div id="btn">SUBSCRIBE</div><div class="hug" id="hS" style="top:420px;font-size:90px;color:#14213D;text-shadow:5px 6px 0 #F4EDE1">MORE UK GUIDES</div></div>
 <div class="pg" id="sD"><div class="dots"></div><div id="disc"><h4>GENERAL INFORMATION</h4><div class="tx">${typed}</div></div></div>
 ${C.html}${BADGE}
 <div class="wipe" id="wp1"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D},CT=${JSON.stringify(chars.map(c => +c[1].toFixed(3)))},t=${JSON.stringify(t)};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const w=(li,k,e)=>W.find(x=>x.li===li&&x.k===k)[e||'a'];
const pg=(q,a,b)=>tl.set(q,{opacity:1},a).set(q,{opacity:0},b);
const pop=(q,at,rot=-3,from=2.4)=>tl.fromTo(q,{opacity:0,scale:from,rotation:rot*3},{opacity:1,scale:1,rotation:rot,duration:.2,ease:'power4.out'},at);
const flashAt=x=>tl.set('#flash',{opacity:.6},x).set('#flash',{opacity:0},x+.05);
// A: RECAP, ALFIE on sunrise street
pg('#sA',0,t.c1-.05);
document.querySelectorAll('.win.gold').forEach((e,i)=>tl.set(e,{opacity:.3+H(i,1)*.5},0));
tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},.05);tl.fromTo('#fs',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},.1);
idle('#fa',0,0,t.c1);idle('#fs',1,0,t.c1);flap('#fs','A',0,t.c1);face('#fa','H',.9);face('#fs','N',0);pivot('#fs','.arR',-50,.7,.35);
// the warm shot reuses the same page later: re-show at t.warm (figures persist, graduates framed behind)
// card 1
pg('#s1',t.c1,t.c2);tl.fromTo('#h1',{opacity:0,scale:2.4,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'power4.out'},t.c1);wipe('#wp1',t.c1-.25);
pop('#st1',w(43,7),-4);pop('#st2',w(43,10),3);flashAt(w(43,7));
// card 2
pg('#s2',t.c2,t.c3);tl.fromTo('#h2',{opacity:0,scale:2.4,rotation:6},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'power4.out'},t.c2);
tl.fromTo('#u2',{opacity:0,y:30},{opacity:1,y:0,duration:.25,ease:E},t.c2+.2);
tl.fromTo('#blks',{opacity:0},{opacity:1,duration:.01},t.c2);
for(let i=0;i<10;i++){tl.fromTo('#b'+i,{y:60,opacity:0,backgroundColor:'#F4EDE1'},{y:0,opacity:1,duration:.12,ease:'back.out(2)'},t.c2+.15+i*.045);tl.set('#b'+i,{backgroundColor:'#F2A541'},t.c10+i*.16)}
// card 3
pg('#s3',t.c3,t.c4);tl.fromTo('#h3',{opacity:0,scale:2.4,rotation:-6},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'power4.out'},t.c3);wipe('#wp1',t.c3-.25);
tl.fromTo('#l1',{opacity:0,x:-200,rotation:-6},{opacity:1,x:0,rotation:-1.5,duration:.3,ease:E},t.c3+.35);
pop('#or',t.c3b-.2,-4);tl.fromTo('#l2',{opacity:0,x:200,rotation:6},{opacity:1,x:0,rotation:1.5,duration:.3,ease:E},t.c3b);
// card 4
pg('#s4',t.c4,t.c5-.02);wipe('#wp1',t.c4-.25);
tl.fromTo('#k1',{opacity:0,x:-300},{opacity:1,x:0,duration:.3,ease:E},t.c4);tl.to('#k1 .tk',{attr:{'stroke-dashoffset':0},duration:.25},t.c4+.4);
tl.fromTo('#k2',{opacity:0,x:300},{opacity:1,x:0,duration:.3,ease:E},t.c4b);tl.to('#k2 .tk',{attr:{'stroke-dashoffset':0},duration:.25},t.c4b+.4);
// card 5
pg('#s5',t.c5-.02,t.warm-.02);wipe('#wp1',t.c5-.27);
tl.fromTo('#cal',{opacity:0,y:50},{opacity:1,y:0,duration:.25,ease:E},t.c5);
tl.fromTo('#h5',{opacity:0,scale:2,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.2,ease:'power4.out'},t.c5+.05);
[...document.querySelectorAll('#cal .cell .x')].forEach((x,i)=>tl.fromTo(x,{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.04,ease:'power4.out'},t.c5+.2+i*.035));
pop('#st5',t.c5d,-5);flashAt(t.c5d);
// warm shot: Alfie thanks Sam (sunrise street + graduates framed above)
pg('#sA',t.warm-.02,t.sub-.02);
tl.fromTo('#frame',{opacity:0,y:-80,rotation:5},{opacity:1,y:0,rotation:-1.5,duration:.35,ease:'back.out(1.4)'},t.warm+.1);
tl.fromTo('#frame img',{scale:1},{scale:1.1,duration:t.sub-t.warm,ease:'none'},t.warm);
flap('#fa','S',t.warm,t.sub);face('#fa','H',t.warm);face('#fs','H',t.warm+.5);tiltH('#fa',-5,t.warm,.3);pivot('#fa','.arR',-60,t.warm+.3,.4);
// subscribe (general only)
pg('#sS',t.sub-.02,t.card);wipe('#wp1',t.sub-.27);
pop('#btn',t.sub+.05,-2,1.8);pop('#hS',w(45,3)-.1,-2,2);
// disclaimer card (typewriter, no puppets), held to the end
pg('#sD',t.card,D);wipe('#wp1',t.card-.27);
tl.fromTo('#disc',{opacity:0,y:60,rotation:4},{opacity:1,y:0,rotation:-.6,duration:.35,ease:'back.out(1.3)'},t.card);
CT.forEach((x,i)=>tl.set('#c'+i,{opacity:1},x));
${CAPJS}
AnimeFinish.twos(tl,['.stamp','.tag','.lane','.chk','.hug'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: 0, fx: 'pop', g: .6 }, { t: t.c1 - .25, fx: 'whoosh', g: .5 }, { t: w(43, 7), fx: 'shutter', g: .7 }, { t: w(43, 10), fx: 'shutter', g: .7 }, { t: t.c2 - .1, fx: 'paper-tap', g: .6 }, { t: t.c3 - .25, fx: 'whoosh', g: .5 }, { t: t.c4 - .25, fx: 'whoosh', g: .5 }, { t: t.c4 + .4, fx: 'pop', g: .5 }, { t: t.c4b + .4, fx: 'pop', g: .5 }, { t: t.c5 - .27, fx: 'whoosh', g: .5 }, { t: t.c5d, fx: 'shutter', g: .9 }, { t: t.warm, fx: 'paper-tap', g: .5 }, { t: t.sub - .27, fx: 'whoosh', g: .5 }, { t: t.sub + .05, fx: 'pop', g: .7 }, { t: t.card - .27, fx: 'whoosh', g: .5 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D, JSON.stringify(t));
