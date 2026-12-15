import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
const T = timing('s7', 220.1, 238.8, 0);
const D = T.D, w = T.w;
const C = captions(T, [[35, 'Two things are not answered here.', 0, 5], [35, 'HC 791 does not say how', 6, 11], [35, 'student or Graduate time counts', 12, 16], [35, 'towards the 10 years,', 17, 20],
  [35, 'and the government says', 21, 24], [35, 'more rule changes for settlement', 25, 29], [35, 'come later in 2027.', 30, 33], [35, 'Guidance on GOV.UK may lag behind.', 34, 40], [36, 'So, not everything is decided yet.', 0, 5]]);
const t = { p2: w(35, 6) - .05, p3: w(35, 21) - .05, p4: w(35, 34) - .05, p5: w(36, 0) - .1, st: w(35, 12), st2: w(35, 25), nt: w(36, 1) };
const css = `${FIGCSS}
.fig{opacity:0}.pg{position:absolute;inset:0;opacity:0}
#p1{background:#14213D}#p2{background:#1c2a55}#p3{background:#2b2d63}#p4{background:#3A6EA5}#p5{background:linear-gradient(#1c2a55,#4b3a74)}
.tape{position:absolute;left:-40px;width:1360px;height:140px;font:400 104px/140px 'Anton';letter-spacing:6px;text-align:center;border-top:8px solid #1B1613;border-bottom:8px solid #1B1613;box-shadow:0 10px 0 rgba(0,0,0,.35);clip-path:inset(0 100% 0 0);z-index:10}
.tape.or{background:repeating-linear-gradient(-45deg,#F2A541 0 38px,#E08D22 38px 76px);color:#14213D}
.tape.gr{background:repeating-linear-gradient(-45deg,#2A9D8F 0 38px,#238477 38px 76px);color:#F4EDE1}
.tsub{position:absolute;left:0;right:0;text-align:center;font:400 44px 'Anton';color:#F4EDE1;letter-spacing:4px;opacity:0;z-index:12}
.string{position:absolute;left:640px;top:-10px;width:6px;height:150px;background:#F4EDE1;transform-origin:50% 0;z-index:9}
.htag{position:absolute;left:330px;top:130px;width:620px;padding:34px 30px 40px;background:#F4EDE1;color:#14213D;font:400 74px/1.05 'Anton';text-align:center;letter-spacing:2px;outline:6px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.45);transform-origin:50% -130px;opacity:0;z-index:12;border-radius:10px}
.htag.o{background:#F2A541}.htag:before{content:'';position:absolute;left:50%;top:14px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:#14213D;border:4px solid #1B1613}
.htag .sm{display:block;font:400 38px 'Anton';letter-spacing:3px;margin-top:14px;color:#D1495B}
.mini{position:absolute;width:420px;padding:16px 18px 20px;background:#F4EDE1;color:#14213D;font:400 38px/1.05 'Anton';text-align:center;outline:5px solid #1B1613;box-shadow:8px 9px 0 rgba(0,0,0,.45);z-index:12;opacity:0;border-radius:8px}
.mini.o{background:#F2A541}
.ban{position:absolute;left:400px;width:480px;height:84px;font:400 50px/84px 'Anton';letter-spacing:4px;text-align:center;background:#F2A541;color:#14213D;border:6px solid #1B1613;box-shadow:8px 9px 0 rgba(0,0,0,.45);z-index:12;opacity:0}
.gov{position:absolute;left:290px;top:170px;width:700px;height:300px;background:#F4EDE1;outline:6px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.45);opacity:0;z-index:12}
.gov .hb{height:70px;background:#0b0c0c;color:#fff;font:400 44px/70px 'Anton';letter-spacing:3px;padding-left:24px}
.gov .ln{height:20px;margin:22px 30px 0;background:#14213D33;border-radius:10px}
.hug{position:absolute;left:0;right:0;text-align:center;font:400 120px/1 'Anton';color:#F4EDE1;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;opacity:0;z-index:20}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="pg" id="p1"><div class="dots"></div>
  <div class="tape or" id="tA" style="top:110px;transform:rotate(-3deg)">ANNOUNCED</div><div class="tsub" id="sA" style="top:262px">not final yet</div>
  <div class="tape gr" id="tB" style="top:370px;transform:rotate(2.5deg)">IN THE RULES</div><div class="tsub" id="sB" style="top:522px">written in HC 791</div></div>
 <div class="pg" id="p2"><div class="dots"></div><div class="string" id="str1"></div>
  <div class="htag" id="tg1">HOW STUDENT TIME COUNTS<span class="sm">towards the 10 years</span></div>
  <div class="stamp" id="stm" style="left:420px;top:470px;font-size:64px">Not answered</div></div>
 <div class="pg" id="p3"><div class="dots"></div><div class="string" id="str2"></div>
  <div class="htag o" id="tg2">THE REST OF THE TEN-YEAR SYSTEM<span class="sm" style="color:#14213D">more changes in 2027</span></div>
  <div class="tag sf" id="tg2b" style="left:470px;top:490px;font-size:52px">ANNOUNCED</div></div>
 <div class="pg" id="p4"><div class="dots"></div><div class="gov" id="gv"><div class="hb">GOV.UK</div><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln"></div><div class="ln" style="width:50%"></div></div>
  <div class="hug" id="hl" style="top:500px;font-size:96px">GUIDANCE MAY LAG</div></div>
 <div class="pg" id="p5"><div class="dots"></div>
  ${fig('fa', 'alif', 140, 176, 0.75, false)}${fig('fs', 'sam', 885, 176, 0.75, true)}
  <div class="mini" id="m1" style="left:430px;top:60px">HOW STUDENT TIME COUNTS</div>
  <div class="mini o" id="m2" style="left:430px;top:215px">THE REST OF THE TEN-YEAR SYSTEM</div>
  <div class="ban" id="bn" style="top:400px">STILL ANNOUNCED</div></div>
 ${C.html}${BADGE}
 <div class="wipe" id="wp1"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D},t=${JSON.stringify(t)};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const pg=(q,a,b)=>tl.set(q,{opacity:1},a).set(q,{opacity:0},b);
const push=(q,a,b)=>tl.fromTo(q,{scale:1,transformOrigin:'50% 50%'},{scale:1.045,duration:b-a,ease:'none'},a);
const pop=(q,at,rot=-3,from=2.4)=>tl.fromTo(q,{opacity:0,scale:from,rotation:rot*3},{opacity:1,scale:1,rotation:rot,duration:.2,ease:'power4.out'},at);
const swing=(tag,str,at)=>{tl.fromTo(tag,{opacity:0,y:-300,rotation:0},{opacity:1,y:0,duration:.3,ease:'back.out(1.2)'},at);tl.fromTo(str,{opacity:0},{opacity:1,duration:.05},at);
  tl.to([tag,str],{rotation:5,duration:.28,ease:'sine.inOut'},at+.3).to([tag,str],{rotation:-3,duration:.35,ease:'sine.inOut'},at+.58).to([tag,str],{rotation:0,duration:.4,ease:'sine.out'},at+.93)};
// P1 two tapes
pg('#p1',0,t.p2);push('#p1',0,t.p2);
tl.to('#tA',{clipPath:'inset(0 0% 0 0)',duration:.4,ease:'power2.out'},.05);tl.fromTo('#sA',{opacity:0,y:20},{opacity:1,y:0,duration:.2},.4);
tl.to('#tB',{clipPath:'inset(0 0% 0 0)',duration:.4,ease:'power2.out'},.75);tl.fromTo('#sB',{opacity:0,y:20},{opacity:1,y:0,duration:.2},1.1);
// P2 tag 1
pg('#p2',t.p2,t.p3);push('#p2',t.p2,t.p3);wipe('#wp1',t.p2-.25);swing('#tg1','#str1',t.p2+.1);pop('#stm',t.st,-5);
// P3 tag 2
pg('#p3',t.p3,t.p4);push('#p3',t.p3,t.p4);wipe('#wp1',t.p3-.25);swing('#tg2','#str2',t.p3+.1);pop('#tg2b',t.st2,-3,2);
// P4 guidance may lag
pg('#p4',t.p4,t.p5-.02);wipe('#wp1',t.p4-.25);tl.fromTo('#gv',{opacity:0,y:50,rotation:-4},{opacity:1,y:0,rotation:-1,duration:.3,ease:E},t.p4+.05);
tl.fromTo('#hl',{opacity:0,scale:2.2,rotation:-6},{opacity:1,scale:1,rotation:-1.5,duration:.22,ease:'power4.out'},t.p4+.3);
// P5 two-shot, Alfie calm
pg('#p5',t.p5,D);wipe('#wp1',t.p5-.25);
tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},t.p5+.05);tl.fromTo('#fs',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},t.p5+.1);
idle('#fa',0,t.p5,D);idle('#fs',1,t.p5,D);flap('#fa','S',t.p5,D);face('#fa','T',t.p5);face('#fa','N',t.nt);face('#fs','N',t.p5);face('#fs','H',t.p5+1.8);
tiltH('#fa',-4,t.p5+.3,.4);
tl.fromTo('#m1',{opacity:0,y:-60,rotation:0},{opacity:1,y:0,rotation:-2,duration:.3,ease:'back.out(1.3)'},t.p5+.2);tl.fromTo('#m2',{opacity:0,y:-60,rotation:0},{opacity:1,y:0,rotation:2,duration:.3,ease:'back.out(1.3)'},t.p5+.4);
tl.fromTo('#bn',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.2,ease:'power4.out'},t.nt+.3);tl.to('#bn',{scale:1.12,duration:.18,yoyo:true,repeat:1,ease:'sine.inOut'},t.nt+1.0);
${CAPJS}
AnimeFinish.twos(tl,['.stamp','.tag','.mini','.hug'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: .05, fx: 'whoosh', g: .5 }, { t: .75, fx: 'whoosh', g: .5 }, { t: t.p2 - .25, fx: 'whoosh', g: .5 }, { t: t.p2 + .2, fx: 'paper-tap', g: .6 }, { t: t.st, fx: 'shutter', g: .8 }, { t: t.p3 - .25, fx: 'whoosh', g: .5 }, { t: t.p3 + .2, fx: 'paper-tap', g: .6 }, { t: t.st2, fx: 'pop', g: .6 }, { t: t.p4 - .25, fx: 'whoosh', g: .5 }, { t: t.p5 - .25, fx: 'whoosh', g: .5 }, { t: t.nt + 1.0, fx: 'pop', g: .5 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D, JSON.stringify(t));
