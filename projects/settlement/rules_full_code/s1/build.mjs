import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, cells, winDivs } from '../common/lib.mjs';
const T = timing('s1', 0, 12.5);
const D = T.D, w = T.w;
const C = captions(T, [[0, '28 days', 0, 1], [0, 'miss that window', 2, 4], [0, 'and one route', 5, 7], [0, 'to settling in the UK', 8, 12], [0, 'is gone for good', 13, 16],
  [1, 'Gone? Sam,', 0, 1], [1, 'I am still a student.', 2, 6], [1, 'Why are you scaring me?', 7, 11],
  [2, 'Because this is the rulebook', 0, 5], [2, 'you meet next.', 6, 8], [2, 'Alfie,', 9, 9], [2, 'stay with me.', 10, 12]]);
// beat times (scene seconds)
const tMiss = w(0, 2), tWin = w(0, 4), tOne = w(0, 6), tUK = w(0, 12), tGone = w(0, 14), tA = w(1, 0), tSt = w(1, 6), tScare = w(1, 10);
const t13 = w(0, 13), tB = w(2, 0), tBook = w(2, 4), tAlfie = w(2, 9), tStay = w(2, 10), END = D;
const tile = (ch, x, y, bg, fg, rot, fs = 190, wd = 150) => `<div class="tile r28" style="left:${x}px;top:${y}px;width:${wd}px;height:${fs * 1.08}px;background:${bg};color:${fg};font-size:${fs}px;transform:rotate(${rot}deg)">${ch}</div>`;
const ransom = [tile('2', 150, 120, '#F2A541', '#14213D', -5), tile('8', 330, 100, '#F4EDE1', '#D1495B', 4), tile('D', 560, 130, '#D1495B', '#F4EDE1', -3, 170, 130), tile('A', 705, 105, '#2A9D8F', '#F4EDE1', 5, 200, 150), tile('Y', 880, 135, '#F4EDE1', '#14213D', -6, 180, 135), tile('S', 1030, 112, '#F2A541', '#1B1613', 3, 190, 125)].join('');
const css = `${FIGCSS}
.fig{opacity:0}#stageE,#stageG{position:absolute;inset:0}
.doc{position:absolute;left:350px;top:46px;width:580px;height:640px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:14px 16px 0 rgba(0,0,0,.45);padding:34px 40px;font:400 25px/1.5 'Special Elite',serif;color:#1B1613;transform:rotate(-1.5deg)}
.doc .gov{position:absolute;left:0;right:0;top:0;height:44px;background:#14213D;color:#F4EDE1;font:700 20px 'Archivo Black';padding:9px 40px;letter-spacing:1px}
.doc h3{margin-top:34px;font:400 40px/1.05 'Anton';color:#14213D;letter-spacing:1px}.doc small{display:block;margin:6px 0 16px;font-size:22px;color:#14213D99}
.doc .bar{height:12px;background:#14213D26;margin:12px 0;border-radius:6px}
.doc .hl{isolation:isolate;position:relative;display:inline-block;z-index:1}.doc .hl i{position:absolute;left:-4px;right:-4px;top:2px;bottom:0;background:#F2A541;transform-origin:0 50%;transform:scaleX(0)}
.tape{position:absolute;z-index:26;font:400 40px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:#F2A541;color:#14213D;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
#sc1b{background:#14213D}#sh2{background:#14213D}#sh3{background:#14213D}#sh4{background:#14213D}#sh6{background:#14213D}#sh7{background:#E9DCCB}
.ring{position:absolute;z-index:6}.ring ellipse{fill:none;stroke:#D1495B;stroke-width:9;stroke-linecap:round}
#cnt,#cnt2{position:absolute;left:70px;top:170px;font:400 340px/1 'Anton';color:#F2A541;z-index:12;text-shadow:9px 10px 0 #1B1613;opacity:0;width:420px;text-align:center}
#clk{position:absolute;left:640px;top:60px;width:600px;height:600px;border:10px solid #F4EDE1;outline:5px solid #1B1613;box-shadow:14px 16px 0 rgba(0,0,0,.5);z-index:8;opacity:0;transform:rotate(2deg)}
#clk img{width:100%;height:100%;display:block}
#hand{position:absolute;left:290px;top:290px;width:20px;height:20px}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="sh1" style="background:#14213D"><div class="dots"></div>${ransom}<div class="tag red" id="tdl" style="left:470px;top:410px;font-size:46px">THE WINDOW</div></div>
 <div class="shot" id="sh2"><div class="ph"><img src="assets/cal_crop.jpg"/><svg class="ring" id="ringsvg" viewBox="0 0 240 130" style="left:calc(43% - 120px);top:calc(49% - 63px);width:240px;height:130px;overflow:visible"><ellipse id="ring" cx="120" cy="65" rx="104" ry="52" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg></div>
   <div class="tag red" id="tDL" style="left:60px;top:80px;font-size:46px;transform:rotate(-3deg)">DEADLINE</div></div>
 <div class="shot" id="sh3"><div class="dots"></div><div id="cnt">28</div><div id="cnt2">27</div>
   <div id="clk"><img src="assets/bigben_gm.jpg"/></div>
   <div class="tag sf" id="tUK" style="left:520px;top:540px;font-size:60px;transform:rotate(-4deg);z-index:30">UK</div></div>
 <div class="shot" id="sh4"><div class="dots"></div><div class="cal" id="cal" style="left:430px;top:150px"><div class="hd">DAY 1 &rarr; DAY 28</div><div class="g">${cells()}</div></div>
   <div class="big" id="gone" style="left:360px;top:250px;font-size:190px;color:#F4EDE1;background:#D1495B;padding:0 26px;outline:6px solid #1B1613;text-shadow:none">GONE</div></div>
 <div class="shot" id="sh5"><div id="stageE">
  <div class="plane" id="p2sky"><img src="assets/sky_dusk.jpg"/></div><div class="plane" id="p2far"><img src="assets/far_dusk.png"/></div>
  <div class="plane" id="p2near"><img src="assets/near_dusk.png"/>${winDivs('dusk')}</div><div class="plane" id="p2gnd"><img src="assets/ground_dusk.png"/></div><div class="plane" id="p2bok"><img src="assets/bokeh.png"/></div>
  ${fig('fa', 'alif', 140, 176, 0.75, false)}${fig('fs', 'sam', 885, 176, 0.75, true)}</div></div>
 <div class="shot" id="sh6"><div class="dots"></div><div class="doc" id="doc"><div class="gov">GOV.UK</div><h3>Statement of changes to the Immigration Rules</h3><small>HC 791 &middot; 10 December 2026</small>
   <div class="bar" style="width:92%"></div><div class="bar" style="width:78%"></div><p style="margin:14px 0">SW 19.2 (e) ... must apply <span class="hl"><i id="hl"></i><b style="position:relative;font-weight:400">within 28 days</b></span> of completing 5 years ...</p>
   <div class="bar" style="width:88%"></div><div class="bar" style="width:64%"></div><div class="bar" style="width:84%"></div><div class="bar" style="width:40%"></div></div>
   <div class="tag teal" id="tRules" style="left:70px;top:520px;font-size:38px;transform:rotate(-3deg)">IN THE RULES</div></div>
 <div class="shot" id="sh7"><div id="stageG">
  <div class="tape" id="tape" style="left:300px;top:70px">NEW RULES - 10 DEC 2026</div>
  ${fig('ga', 'alif', 330, 150, 0.8, false)}${fig('gs', 'sam', 640, 150, 0.8, true)}</div></div>
 ${C.html}${BADGE}
 <div class="wipe" id="wp1"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const t13=${t13},tMiss=${tMiss},tWin=${tWin},tOne=${tOne},tUK=${tUK},tGone=${tGone},tA=${tA},tSt=${tSt},tScare=${tScare},tB=${tB},tBook=${tBook},tAlfie=${tAlfie},tStay=${tStay};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
// SHOT 1: ransom 28 DAYS slams on frame 1
tl.set('#sh1',{opacity:1},0).set('#sh1',{opacity:0},tMiss);
document.querySelectorAll('#sh1 .tile').forEach((e,i)=>{tl.fromTo(e,{opacity:1,scale:2.8,y:-40},{opacity:1,scale:1,y:0,duration:.22,ease:'power4.out'},i*.045)});
[[0,9,-6],[1,-7,6],[2,4,3],[3,0,0]].forEach(([i,x,y])=>tl.set('#sh1',{x,y},.3+i/24));
tl.fromTo('#tdl',{opacity:0,scale:2,rotation:-10},{opacity:1,scale:1,rotation:-3,duration:.2,ease:'back.out(2)'},.62);
tl.to('#sh1 .tile',{y:-6,duration:.5,yoyo:true,repeat:1,ease:'sine.inOut',stagger:.05},.55);
// SHOT 2: calendar crop, red ring closes
shot('#sh2',tMiss,tOne,{push:.11,dx:-30,dy:-10});
tl.fromTo('#ring',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.55,ease:'power2.inOut'},tWin-.1);
tl.fromTo('#tDL',{opacity:0,x:-80},{opacity:1,x:0,duration:.25,ease:E},tMiss+.12);
wipe('#wp1',tMiss-.2);
// SHOT 3: clock + counter 28 -> 27, UK tag
shot('#sh3',tOne,t13,{push:.0});
tl.fromTo('#clk',{opacity:0,x:140,rotation:8},{opacity:1,x:0,rotation:2,duration:.3,ease:E},tOne);
tl.fromTo('#clk',{scale:1},{scale:1.07,duration:tGone-tOne,ease:'none'},tOne);
tl.fromTo('#cnt',{opacity:0,scale:1.5},{opacity:1,scale:1,duration:.2,ease:'power4.out'},tOne+.05);
tl.to('#cnt',{y:-40,opacity:0,duration:.12},tOne+.75).fromTo('#cnt2',{y:40,opacity:0,scale:1},{y:0,opacity:1,duration:.14},tOne+.87);
tl.fromTo('#tUK',{opacity:0,scale:2.4,rotation:-14},{opacity:1,scale:1,rotation:-4,duration:.2,ease:'back.out(2)'},tUK);
// SHOT 4: calendar days cross off, GONE once
shot('#sh4',t13,tA,{push:.0});
tl.fromTo('#cal',{opacity:0,y:50,scale:.9},{opacity:1,y:0,scale:1,duration:.2,ease:E},t13);
[...document.querySelectorAll('#cal .cell .x')].forEach((x,i)=>tl.fromTo(x,{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.04,ease:'power4.out'},t13+.1+i*.011));
const tg=tGone+.05;
tl.fromTo('#gone',{opacity:0,scale:3,rotation:-14},{opacity:1,scale:1,rotation:-6,duration:.14,ease:'power4.out'},tg);
tl.set('#flash',{opacity:.85},tg).set('#flash',{opacity:0},tg+.06);
[[0,10,-6],[1,-8,7],[2,5,4],[3,0,0]].forEach(([i,x,y])=>tl.set('#sh4',{x,y},tg+i/24));
// SHOT 5: ALFIE + SAM on the dusk street
tl.set('#sh5',{opacity:1},tA).set('#sh5',{opacity:0},tB);
tl.fromTo('#p2far',{x:0},{x:-14,duration:tB-tA,ease:'none'},tA);tl.fromTo('#p2near',{x:0},{x:-26,duration:tB-tA,ease:'none'},tA);tl.fromTo('#p2bok',{x:20},{x:-30,duration:tB-tA,ease:'none'},tA);
document.querySelectorAll('.win.dusk').forEach((e,i)=>{const a=.35+H(i,1)*.65;tl.set(e,{opacity:a},tA)});
tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},tA-.02);tl.fromTo('#fs',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},tA);
idle('#fa',0,tA,tB);idle('#fs',1,tA,tB);flap('#fa','S',tA,tB);
face('#fa','C',tA);tiltH('#fa',-7,tA);pivot('#fa','.arR',-38,tA+.55,.35);
// camera: wide, then push on ALFIE as he protests
tl.set('#stageE',{transformOrigin:'250px 330px'},tA);
tl.fromTo('#stageE',{scale:1},{scale:1.55,duration:.9,ease:'power2.inOut'},tSt-.5);
tl.to('#stageE',{scale:1.62,duration:tB-tSt,ease:'none'},tSt+.4);
face('#fa','T',tSt);pivot('#fa','.arR',0,tSt,.2);pivot('#fa','.arL',130,tSt,.4);
face('#fa','S',tScare-.05);tl.to('#fa .bd',{y:'-=6',duration:.12,yoyo:true,repeat:1},tScare);pivot('#fa','.arL',20,tScare,.25);
tl.to('#fs .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},tSt+.2);
face('#fa','N',${w(1,11,'b')}+.15);pivot('#fa','.arL',0,${w(1,11,'b')}+.1,.3);
// SHOT 6: HC 791 page, highlighter on '28 days'
shot('#sh6',tB,tAlfie,{push:0});
tl.fromTo('#doc',{opacity:0,y:120,rotation:6},{opacity:1,y:0,rotation:-1.5,duration:.35,ease:'back.out(1.4)'},tB);
tl.fromTo('#doc',{scale:1},{scale:1.1,transformOrigin:'50% 55%',duration:tAlfie-tB,ease:'none'},tB);
tl.fromTo('#hl',{scaleX:0},{scaleX:1,duration:.35,ease:'power2.out'},tBook);
tl.fromTo('#tRules',{opacity:0,scale:2,rotation:-12},{opacity:1,scale:1,rotation:-3,duration:.22,ease:'back.out(2)'},tBook+.3);
// SHOT 7: two figures on paper, tape label
tl.set('#sh7',{opacity:1},tAlfie).set('#sh7',{opacity:0},D);
tl.fromTo('#ga',{opacity:0,y:40},{opacity:1,y:0,duration:.3,ease:E},tAlfie);tl.fromTo('#gs',{opacity:0,y:40},{opacity:1,y:0,duration:.3,ease:E},tAlfie+.05);
tl.fromTo('#tape',{opacity:0,y:-60,rotation:-9},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)'},tAlfie+.15);
idle('#ga',0,tAlfie,D);idle('#gs',1,tAlfie,D);flap('#gs','A',tAlfie,D);
face('#ga','N',tAlfie);face('#gs','N',tAlfie);pivot('#gs','.arR',-50,tStay-.1,.35);tiltH('#ga',-5,tStay+.2,.4);
tl.to('#ga .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1},tStay+.9);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.big','.tape','.stamp','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: 0, fx: 'pop', g: 1 }, { t: 0.3, fx: 'shutter', g: .5 }, { t: tMiss - .2, fx: 'whoosh', g: .6 }, { t: tWin + .35, fx: 'pop', g: .5 }, { t: tOne, fx: 'paper-tap', g: .6 }, { t: tUK, fx: 'pop', g: .6 }, { t: tGone, fx: 'paper-tap', g: .5 }, { t: tGone + .05, fx: 'shutter', g: 1 }, { t: tB, fx: 'whoosh', g: .5 }, { t: tAlfie + .15, fx: 'paper-tap', g: .7 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D, JSON.stringify({ tMiss, tOne, tGone, tA, tB, tAlfie }));
