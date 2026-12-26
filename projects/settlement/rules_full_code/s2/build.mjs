import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, winDivs } from '../common/lib.mjs';
const T = timing('s2', 12.5, 37.5);
const D = T.D, w = T.w;
const C = captions(T, [[3, 'First, honesty.', 0, 1], [3, 'On 10 December', 2, 4], [3, 'the Home Office published', 5, 8], [3, 'a document called HC 791', 9, 12],
  [3, 'It changes nothing', 13, 15], [3, 'for the Student route.', 16, 19], [3, 'It changes nothing', 20, 22], [3, 'for the Graduate visa.', 23, 26],
  [4, 'So why are we here?', 0, 4], [5, 'Because it rewrites the next step.', 0, 5], [5, 'The Skilled Worker route,', 6, 9], [5, 'where many graduates end up.', 10, 14]]);
const tDec = w(3, 3), tHome = w(3, 6), tDocW = w(3, 10), tHC = w(3, 12), tIt = w(3, 13), tNoth = w(3, 15), tIt2 = w(3, 20), tNoth2 = w(3, 22);
const tSo = w(4, 0), tBec = w(5, 0), tStep = w(5, 5), tSkill = w(5, 6), tThis = w(5, 15), tAdv = w(5, 21), tEnd = w(5, 28, 'b');
const tCard = tThis - .4;
// typewriter char times mapped from ASR words 15..28
const text = 'This is general information, not legal advice. Check gov.uk or a regulated adviser.';
const dw = text.split(' '); const chars = []; 
dw.forEach((x, j) => { const k = 15 + Math.min(13, Math.floor(j * 14 / dw.length)); const a = w(5, k), nx = dw[j + 1] ? w(5, 15 + Math.min(13, Math.floor((j + 1) * 14 / dw.length))) : tEnd; const span = Math.max(.15, Math.min(nx, a + .9) - a);
  [...x].forEach((c, i) => chars.push([c, a + span * i / x.length])); chars.push([' ', nx - .01]); });
const typed = chars.map(([c], i) => `<span class="ch" id="c${i}">${c}</span>`).join('');
const css = `${FIGCSS}
.fig{opacity:0}#stageE{position:absolute;inset:0}
#sh1,#sh2,#sh4,#sh6,#sh7{background:#14213D}#sh3{background:#14213D}#sh8{background:#14213D}#sh5{background:#14213D}
.card{position:absolute;z-index:12;opacity:0;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
#doc2{left:760px;top:70px;width:440px;padding:0 30px 26px;font:400 20px/1.4 'Special Elite',serif;color:#1B1613;transform:rotate(2deg)}
#doc2 .gov{margin:0 -30px;height:40px;background:#14213D;color:#F4EDE1;font:700 19px 'Archivo Black';padding:8px 30px;letter-spacing:1px}
#doc2 h3{margin-top:22px;font:400 62px/1 'Anton';color:#14213D}#doc2 small{display:block;margin:6px 0 12px;font-size:17px;color:#14213D99}
#doc2 .hl{position:relative;display:inline-block;isolation:isolate}#doc2 .hl i{position:absolute;left:-4px;right:-4px;top:2px;bottom:0;background:#F2A541;transform-origin:0 50%;transform:scaleX(0)}
#port{right:70px;top:46px;width:520px;height:620px;border:10px solid #F4EDE1;overflow:hidden}#port img{width:100%;height:100%;object-fit:cover;display:block}
#sk{right:70px;top:70px;padding:16px 26px 20px;font:400 52px/1.05 'Anton';color:#F4EDE1;background:#2A9D8F;letter-spacing:2px;text-align:center}
#sk small{display:block;font:400 26px 'Anton';letter-spacing:3px;opacity:.9}
#grd{left:60px;top:90px;padding:6px 20px 10px;font:400 40px 'Anton';background:#F2A541;color:#14213D;letter-spacing:2px}
#arrow{position:absolute;left:300px;top:150px;width:520px;height:200px;z-index:13;overflow:visible}
#arrow path{fill:none;stroke:#F4EDE1;stroke-width:9;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100}#arrow .ah{stroke-dasharray:100;stroke-dashoffset:100}
#disc{left:110px;top:150px;width:1060px;height:400px;padding:44px 56px;transform:rotate(-.6deg)}
#disc h4{font:400 34px 'Anton';letter-spacing:3px;color:#D1495B;margin-bottom:18px}
#disc .tx{font:400 54px/1.35 'Special Elite',serif;color:#14213D}.ch{opacity:0}#disc .tx{white-space:pre-wrap}
#nla{right:70px;bottom:30px;font-size:44px}
.hdate{left:60px;top:70px;font-size:50px}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="sh1"><div class="ph"><img src="assets/campus_imperial_gm.jpg"/></div><div class="tag red hdate" id="tDec">10 DEC 2026</div></div>
 <div class="shot" id="sh2"><div class="ph"><img src="assets/campus_huxley_gm.jpg"/></div>
   <div class="card" id="doc2"><div class="gov">GOV.UK</div><h3><span class="hl"><i id="hl2"></i><b style="position:relative;font-weight:400">HC 791</b></span></h3><small>Statement of changes to the Immigration Rules<br>10 December 2026</small></div></div>
 <div class="shot" id="sh3"><div class="dots"></div><div class="card" id="port"><img src="assets/portrait_gm.jpg"/></div>
   <div class="stamp green" id="stS" style="left:60px;top:230px;font-size:60px">Student route<br>no change</div></div>
 <div class="shot" id="sh4"><div class="ph"><img src="assets/grads_hec_gm.jpg"/></div><div class="stamp green" id="stG" style="left:300px;top:50px;font-size:56px">Graduate visa<br>no change</div></div>
 <div class="shot" id="sh5"><div id="stageE">
  <div class="plane"><img src="assets/sky_dusk.jpg"/></div><div class="plane" id="p2far"><img src="assets/far_dusk.png"/></div>
  <div class="plane" id="p2near"><img src="assets/near_dusk.png"/>${winDivs('dusk')}</div><div class="plane"><img src="assets/ground_dusk.png"/></div><div class="plane" id="p2bok"><img src="assets/bokeh.png"/></div>
  ${fig('fa', 'alif', 140, 176, 0.75, false)}${fig('fs', 'sam', 885, 176, 0.75, true)}</div></div>
 <div class="shot" id="sh6"><div class="ph"><img src="assets/caps_gm.jpg"/></div>
   <div class="tag sf" id="grd" style="left:60px;top:90px;font-size:40px;transform:rotate(-3deg);opacity:0">GRADUATE VISA</div>
   <svg id="arrow" viewBox="0 0 520 200"><path id="ap" pathLength="100" d="M0 90 C150 10 300 10 470 70"/><path class="ah" id="ah" pathLength="100" d="M430 30 L478 74 L420 98"/></svg>
   <div class="card" id="sk">NEXT STEP<br>SKILLED WORKER<small>THE ROUTE MOST GRADUATES MOVE TO</small></div></div>
 <div class="shot" id="sh7"><div class="ph"><img src="assets/grads_2014b_gm.jpg"/></div><div class="tag teal" id="tSW" style="left:50px;top:50px;font-size:46px;transform:rotate(-3deg)">SKILLED WORKER ROUTE</div></div>
 <div class="shot" id="sh8"><div class="dots"></div>
   <div class="card" id="disc"><h4>GENERAL INFORMATION</h4><div class="tx">${typed}</div></div>
   <div class="stamp" id="nla" style="font-size:44px">Not legal advice</div></div>
 ${C.html}${BADGE}
 <div class="wipe" id="wp1"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D},CT=${JSON.stringify(chars.map(c => +c[1].toFixed(3)))};
const tDec=${tDec},tHome=${tHome},tDocW=${tDocW},tHC=${tHC},tIt=${tIt},tNoth=${tNoth},tIt2=${tIt2},tNoth2=${tNoth2},tSo=${tSo},tBec=${tBec},tStep=${tStep},tSkill=${tSkill},tThis=${tThis},tAdv=${tAdv},tCard=${tCard};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
shot('#sh1',0,tHome,{push:.08,dx:-30,dy:-8});
tl.fromTo('#tDec',{opacity:0,x:-120,rotation:-10},{opacity:1,x:0,rotation:-3,duration:.28,ease:E},tDec);
shot('#sh2',tHome,tIt,{push:.07,dx:25});wipe('#wp1',tHome-.2);
tl.fromTo('#doc2',{opacity:0,x:260,rotation:12},{opacity:1,x:0,rotation:2,duration:.35,ease:'back.out(1.3)'},tDocW);
tl.fromTo('#hl2',{scaleX:0},{scaleX:1,duration:.3,ease:'power2.out'},tHC);
shot('#sh3',tIt,tIt2,{push:0});
tl.fromTo('#port',{opacity:0,x:220,rotation:5},{opacity:1,x:0,rotation:1.5,duration:.35,ease:E},tIt);
tl.fromTo('#port',{scale:1},{scale:1.05,transformOrigin:'50% 30%',duration:tIt2-tIt,ease:'none'},tIt);
tl.fromTo('#stS',{opacity:0,scale:2.6,rotation:-14},{opacity:1,scale:1,rotation:-5,duration:.2,ease:'power4.out'},tNoth);
tl.set('#flash',{opacity:.6},tNoth).set('#flash',{opacity:0},tNoth+.05);
shot('#sh4',tIt2,tSo-.4,{push:.08,dx:-30});
tl.fromTo('#stG',{opacity:0,scale:2.6,rotation:-14},{opacity:1,scale:1,rotation:-4,duration:.2,ease:'power4.out'},tNoth2);
tl.set('#flash',{opacity:.6},tNoth2).set('#flash',{opacity:0},tNoth2+.05);
// puppets: ALFIE relieved
tl.set('#sh5',{opacity:1},tSo-.4).set('#sh5',{opacity:0},tBec);
document.querySelectorAll('.win.dusk').forEach((e,i)=>{tl.set(e,{opacity:.35+H(i,1)*.65},tSo-.4)});
tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},tSo-.4);tl.fromTo('#fs',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},tSo-.35);
idle('#fa',0,tSo-.4,tBec);idle('#fs',1,tSo-.4,tBec);flap('#fa','S',tSo-.4,tBec);
face('#fa','C',tSo-.4);tiltH('#fa',-5,tSo);pivot('#fa','.arR',-30,tSo+.4,.35);
face('#fa','H',tSo+.7);face('#fs','H',tSo+.9);
tl.set('#stageE',{transformOrigin:'250px 330px'},tSo-.4);tl.fromTo('#stageE',{scale:1},{scale:1.5,duration:tBec-tSo+.2,ease:'power2.inOut'},tSo-.3);
tl.to('#fs .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},tSo+.6);
// next step
shot('#sh6',tBec,tSkill+.5,{push:.07,dx:-25});wipe('#wp1',tBec-.2);
tl.fromTo('#grd',{opacity:0,x:-80},{opacity:1,x:0,duration:.25,ease:E},tBec+.5);
tl.fromTo('#ap',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.5,ease:'power2.out'},tStep-.3);
tl.fromTo('#ah',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.2},tStep+.15);
tl.fromTo('#sk',{opacity:0,scale:.6,rotation:8},{opacity:1,scale:1,rotation:-2,duration:.3,ease:'back.out(1.8)'},tStep+.1);
shot('#sh7',tSkill+.5,tCard,{push:.08,dx:-20,dy:-10});
tl.fromTo('#tSW',{opacity:0,x:-80},{opacity:1,x:0,duration:.25,ease:E},tSkill);
// disclaimer card (typewriter, no puppets)
tl.set('#sh8',{opacity:1},tCard);wipe('#wp1',tCard-.2);
tl.fromTo('#disc',{opacity:0,y:60,rotation:4},{opacity:1,y:0,rotation:-.6,duration:.35,ease:'back.out(1.3)'},tCard);
CT.forEach((t,i)=>tl.set('#c'+i,{opacity:1},t));
tl.fromTo('#nla',{opacity:0,scale:2.6,rotation:-14},{opacity:1,scale:1,rotation:-4,duration:.2,ease:'power4.out'},tAdv);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.stamp'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: tDec, fx: 'paper-tap', g: .6 }, { t: tHome - .2, fx: 'whoosh', g: .5 }, { t: tDocW, fx: 'paper-tap', g: .7 }, { t: tNoth, fx: 'shutter', g: .9 }, { t: tNoth2, fx: 'shutter', g: .9 }, { t: tBec - .2, fx: 'whoosh', g: .5 }, { t: tStep + .1, fx: 'pop', g: .7 }, { t: tCard - .2, fx: 'whoosh', g: .6 }, { t: tAdv, fx: 'shutter', g: .7 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D, JSON.stringify({ tDec, tHome, tIt, tIt2, tSo, tBec, tSkill, tCard, tEnd }));
