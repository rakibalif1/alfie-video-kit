import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
const T = timing('s8', 238.8, 268.3, 0);
const D = T.D, w = T.w;
const C = captions(T, [[37, 'Okay, what do I actually do?', 0, 5],
  [38, 'Keep your salary evidence.', 1, 4], [38, 'Payslips and contracts,', 5, 8], [38, 'in one folder.', 9, 11],
  [39, 'Before you accept a sponsored job,', 0, 5], [39, 'check the sponsor is licensed,', 6, 10], [39, 'and ask whether the job and salary', 11, 17], [39, 'can reach the five-year lane.', 18, 23],
  [40, 'Put the 28 days in your diary,', 1, 7], [40, 'with a reminder before it.', 8, 12],
  [41, 'Check GOV.UK, because the guidance', 1, 5], [41, 'updates when the rules take effect.', 6, 11], [41, 'And for your own case,', 12, 16], [41, 'ask a regulated adviser.', 17, 20],
  [42, 'Folder. Diary. Questions. Done.', 0, 3]]);
const t = { s1: 0, s2: w(38, 1) - .05, s3: w(38, 5) - .05, s4: w(39, 0) - .05, s5: w(39, 11) - .05, s6: w(40, 0) - .05, s7: w(40, 8) - .05, s8: w(41, 0) - .05, s9: w(41, 12) - .05, s10: w(42, 0) - .1,
  n1: w(38, 4), n2: w(39, 10), n3: w(40, 6), n4: w(41, 3), hi: w(38, 5), tk: w(39, 8), tk2: w(39, 14), k6: w(40, 3), k9: w(41, 19), fin: w(42, 3) };
const notes = [['1', 'KEEP SALARY EVIDENCE', '#F2A541'], ['2', 'CHECK SPONSOR + SALARY', '#F4EDE1'], ['3', '28 DAYS, REMIND ME', '#2A9D8F'], ['4', 'CHECK GOV.UK / ASK AN ADVISER', '#D1495B']];
const slots = notes.map((n, i) => `<div class="slot" id="sl${i}" style="left:${28 + i * 312}px"><b>${n[0]}</b></div><div class="note" id="n${i}" style="left:${28 + i * 312}px;background:${n[2]};color:${i == 2 || i == 3 ? '#F4EDE1' : '#14213D'}"><i>${n[0]}</i>${n[1]}</div>`).join('');
const tick = `<svg viewBox="0 0 60 60" width="60" height="60"><path class="tk" pathLength="100" d="M8 32 L25 49 L53 10" fill="none" stroke="#F4EDE1" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 120" stroke-dashoffset="110"/></svg>`;
const css = `${FIGCSS}
.fig{opacity:0}.pg{position:absolute;inset:0;opacity:0}
#bg{position:absolute;inset:0;overflow:hidden}#bg img{position:absolute;left:-60px;top:-40px;width:1400px;height:790px;object-fit:cover}#bgov{position:absolute;inset:0;background:rgba(20,33,61,.62)}
.slot{position:absolute;top:18px;width:290px;height:150px;border:5px dashed #F4EDE1aa;border-radius:8px;z-index:30;font:400 90px/140px 'Anton';color:#F4EDE144;text-align:center}.slot b{font-weight:400}
.note{position:absolute;top:18px;width:290px;height:150px;padding:16px 18px;font:400 38px/1.05 'Anton';letter-spacing:1.5px;outline:5px solid #1B1613;box-shadow:7px 8px 0 rgba(0,0,0,.5);z-index:31;opacity:0;border-radius:4px}
.note i{display:block;font:400 56px/1 'Anton';font-style:normal;margin-bottom:2px}
.ttl{position:absolute;left:0;right:0;text-align:center;font:400 120px/1 'Anton';color:#F4EDE1;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;opacity:0;z-index:20}
.stk{position:absolute;border:12px solid #F4EDE1;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.5);overflow:hidden;opacity:0;z-index:12}.stk img{width:100%;height:100%;object-fit:cover;display:block}
.pay{position:absolute;left:110px;top:200px;width:460px;height:400px;background:#fff;outline:5px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.5);z-index:12;opacity:0;padding:20px 26px;font:700 26px/1 'Special Elite',serif;color:#14213D}
.pay h5{font:400 40px 'Anton';letter-spacing:4px;border-bottom:4px solid #14213D;padding-bottom:8px;margin-bottom:12px}.pay .r{display:flex;justify-content:space-between;padding:12px 6px;position:relative;border-bottom:2px dotted #14213D66}
.pay .hl{position:absolute;left:0;top:0;height:100%;width:0;background:rgba(255,226,60,.75);z-index:2;mix-blend-mode:multiply}
.kw{position:absolute;font:400 104px/1.02 'Anton';color:#F4EDE1;text-shadow:6px 7px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;opacity:0;z-index:20}
.chk{position:absolute;z-index:20;opacity:0;display:flex;align-items:center;gap:20px;padding:12px 28px;font:400 48px 'Anton';color:#F4EDE1;background:#2A9D8F;border:6px solid #1B1613;box-shadow:8px 9px 0 #1B1613;letter-spacing:2px}
.box{position:absolute;z-index:14;opacity:0;padding:18px 24px;text-align:center;font:400 54px/1.05 'Anton';border:6px solid #1B1613;box-shadow:9px 10px 0 #1B1613;letter-spacing:2px}
.phone{position:absolute;left:150px;top:195px;width:290px;height:410px;background:#14213D;border:8px solid #1B1613;border-radius:36px;box-shadow:12px 14px 0 rgba(0,0,0,.5);z-index:12;opacity:0}
.phone .scr{position:absolute;inset:14px;background:#F4EDE1;border-radius:22px;padding:22px 16px;text-align:center;font:400 34px/1.1 'Anton';color:#14213D}
.phone .bell{font-size:90px;line-height:110px}
.gov{position:absolute;left:90px;top:200px;width:520px;height:380px;background:#F4EDE1;outline:6px solid #1B1613;box-shadow:12px 14px 0 rgba(0,0,0,.5);opacity:0;z-index:12}
.gov .hb{height:64px;background:#0b0c0c;color:#fff;font:400 42px/64px 'Anton';letter-spacing:3px;padding-left:22px}.gov .ln{height:18px;margin:22px 28px 0;background:#14213D33;border-radius:9px}
.adv{position:absolute;left:150px;top:210px;width:400px;height:380px;z-index:12;opacity:0}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div id="bg"><div class="ph" id="bgph"><img src="assets/sticky_s.jpg"/></div><div id="bgov"></div></div>
 <div class="pg" id="p1"><div class="ttl" id="ttl" style="top:250px;left:420px;text-align:left;font-size:104px">WHAT DO<br>I DO?</div>${fig('fa', 'alif', 110, 176, 0.75, false)}</div>
 <div class="pg" id="p2"><div class="stk" id="fo" style="left:90px;top:210px;width:520px;height:380px;transform:rotate(-2deg)"><img src="assets/folder_s.jpg"/></div><div class="kw" id="k2" style="left:660px;top:260px">SALARY<br>EVIDENCE</div></div>
 <div class="pg" id="p3"><div class="pay" id="py"><h5>PAYSLIP</h5><div class="r"><span>Employer</span><span>Example Ltd</span></div><div class="r"><span>Pay period</span><span>Month</span></div><div class="r"><span class="g">Gross pay</span><span>£ ____</span><i class="hl" id="hl"></i></div><div class="r"><span>Tax</span><span>£ ____</span></div><div class="r"><span>Net pay</span><span>£ ____</span></div></div>
   <div class="kw" id="k3" style="left:650px;top:260px">PAYSLIPS +<br>CONTRACTS</div></div>
 <div class="pg" id="p4"><div class="stk" id="de" style="left:90px;top:230px;width:480px;height:384px;transform:rotate(2deg)"><img src="assets/desk.jpg"/></div>
   <div class="kw" id="k4" style="left:640px;top:230px;font-size:90px">LICENSED<br>SPONSOR</div><div class="chk" id="ck1" style="left:650px;top:480px">${tick}LICENCE CHECKED</div></div>
 <div class="pg" id="p5"><div class="box" id="bx1" style="left:120px;top:300px;width:420px;background:#F4EDE1;color:#14213D">JOB +<br>SALARY</div>
   <svg id="ar" style="position:absolute;left:560px;top:320px;z-index:14;opacity:0" width="150" height="100" viewBox="0 0 150 100"><path d="M6 50 H120 M90 18 L128 50 L90 82" stroke="#F4EDE1" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
   <div class="box" id="bx2" style="left:730px;top:280px;width:440px;background:#2A9D8F;color:#F4EDE1;font-size:62px">5-YEAR<br>LANE?</div></div>
 <div class="pg" id="p6"><div class="stk" id="ca" style="left:80px;top:220px;width:560px;height:350px;transform:rotate(-2deg)"><img src="assets/cal_crop.jpg"/></div>
   <svg style="position:absolute;left:130px;top:392px;z-index:15" width="260" height="140" viewBox="0 0 260 140"><ellipse id="ci" cx="130" cy="70" rx="110" ry="50" fill="none" stroke="#D1495B" stroke-width="10" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
   <div class="kw" id="k6" style="left:700px;top:270px;font-size:130px;color:#F2A541">28<br>DAYS</div></div>
 <div class="pg" id="p7"><div class="phone" id="ph"><div class="scr"><div class="bell">&#128276;</div>REMINDER<br><span style="color:#D1495B">28 DAYS</span></div></div><div class="kw" id="k7" style="left:530px;top:290px;font-size:110px">SET A<br>REMINDER</div></div>
 <div class="pg" id="p8"><div class="gov" id="gv"><div class="hb">GOV.UK</div><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln"></div><div class="ln" style="width:55%"></div></div>
   <div class="kw" id="k8" style="left:650px;top:270px;font-size:96px">CHECK<br>GOV.UK</div></div>
 <div class="pg" id="p9"><svg class="adv" id="ad" viewBox="0 0 400 380"><circle cx="200" cy="110" r="70" fill="#C9B48A" stroke="#1B1613" stroke-width="6"/><path d="M60 360 Q60 220 200 220 Q340 220 340 360 Z" fill="#14213D" stroke="#1B1613" stroke-width="6"/><path d="M170 222 L200 290 L230 222" fill="#F4EDE1" stroke="#1B1613" stroke-width="5"/><rect x="250" y="270" width="90" height="56" rx="6" fill="#F2A541" stroke="#1B1613" stroke-width="5"/></svg>
   <div class="kw" id="k9" style="left:600px;top:250px;font-size:92px">REGULATED<br>ADVISER</div></div>
 <div class="pg" id="p10">${fig('fb', 'alif', 140, 176, 0.75, false)}${fig('fc', 'sam', 885, 176, 0.75, true)}<div class="stamp green" id="st" style="left:470px;top:330px;font-size:70px">All four done</div></div>
 ${slots}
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
const push=(q,a,b)=>tl.fromTo(q,{scale:1,transformOrigin:'50% 50%'},{scale:1.04,duration:b-a,ease:'none'},a);
const pop=(q,at,rot=-3,from=2.4)=>tl.fromTo(q,{opacity:0,scale:from,rotation:rot*3},{opacity:1,scale:1,rotation:rot,duration:.2,ease:'power4.out'},at);
const slide=(q,at,from,rot)=>tl.fromTo(q,{opacity:0,x:from,rotation:rot*3},{opacity:1,x:0,rotation:rot,duration:.3,ease:E},at);
const pin=(i,at)=>{tl.fromTo('#n'+i,{opacity:0,y:-90,scale:1.6,rotation:8},{opacity:1,y:0,scale:1,rotation:(i%2?2:-2),duration:.25,ease:'back.out(1.6)'},at);tl.set('#sl'+i,{opacity:0},at)};
tl.fromTo('#bgph',{scale:1},{scale:1.1,duration:D,ease:'none'},0);
const sh=(id,a,b)=>{pg(id,a,b);push(id,a,b);if(a>0)wipe('#wp1',a-.25)};
// 1 Alfie asks
sh('#p1',0,t.s2);tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},.05);idle('#fa',0,0,t.s2);flap('#fa','S',0,t.s2);face('#fa','C',0);tiltH('#fa',-5,.3,.3);
pop('#ttl',.1,-2,2);
// 2 folder
sh('#p2',t.s2,t.s3);slide('#fo',t.s2+.05,-500,-2);pop('#k2',t.s2+.35,-3);pin(0,t.n1);
// 3 payslip
sh('#p3',t.s3,t.s4);slide('#py',t.s3+.05,-500,-1.5);pop('#k3',t.s3+.4,-3);tl.to('#hl',{width:'100%',duration:.5,ease:'power1.inOut'},t.hi+.2);
// 4 sponsor
sh('#p4',t.s4,t.s5);slide('#de',t.s4+.05,-500,2);pop('#k4',t.s4+.3,-3);tl.fromTo('#ck1',{opacity:0,x:300},{opacity:1,x:0,duration:.3,ease:E},t.tk-.2);tl.to('#ck1 .tk',{attr:{'stroke-dashoffset':0},duration:.25},t.tk+.15);pin(1,t.n2);
// 5 five-year lane
sh('#p5',t.s5,t.s6);slide('#bx1',t.s5+.05,-400,-2);tl.fromTo('#ar',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,ease:E},t.s5+.45);slide('#bx2',t.tk2,400,2);
// 6 calendar
sh('#p6',t.s6,t.s7);slide('#ca',t.s6+.05,-500,-2);tl.to('#ci',{attr:{'stroke-dashoffset':0},duration:.45,ease:'power2.out'},t.s6+.6);pop('#k6',t.k6-.1,-3);pin(2,t.n3);
// 7 reminder
sh('#p7',t.s7,t.s8);tl.fromTo('#ph',{opacity:0,y:300,rotation:6},{opacity:1,y:0,rotation:-2,duration:.35,ease:'back.out(1.3)'},t.s7+.05);pop('#k7',t.s7+.35,-3);
tl.to('#ph .bell',{rotation:18,duration:.07,yoyo:true,repeat:7,ease:'sine.inOut',transformOrigin:'50% 10%'},t.s7+.5);
// 8 gov
sh('#p8',t.s8,t.s9);tl.fromTo('#gv',{opacity:0,y:60,rotation:5},{opacity:1,y:0,rotation:-1.5,duration:.3,ease:E},t.s8+.05);pop('#k8',t.s8+.35,-3);pin(3,t.n4);
// 9 adviser
sh('#p9',t.s9,t.s10-.02);tl.fromTo('#ad',{opacity:0,y:80},{opacity:1,y:0,duration:.3,ease:E},t.s9+.05);pop('#k9',t.k9-.2,-3);
// 10 proud finish
pg('#p10',t.s10,D);wipe('#wp1',t.s10-.25);
tl.fromTo('#fb',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},t.s10+.05);tl.fromTo('#fc',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},t.s10+.1);
idle('#fb',0,t.s10,D);idle('#fc',1,t.s10,D);flap('#fb','S',t.s10,D);face('#fb','H',t.s10);face('#fc','H',t.s10+.4);tiltH('#fb',-4,t.s10+.3,.4);pivot('#fb','.arR',-55,t.s10+.5,.4);
pop('#st',t.fin,-4);tl.set('#flash',{opacity:.6},t.fin).set('#flash',{opacity:0},t.fin+.05);
${CAPJS}
AnimeFinish.twos(tl,['.stamp','.kw','.chk','.box'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const sh = [t.s2, t.s3, t.s4, t.s5, t.s6, t.s7, t.s8, t.s9, t.s10].map(x => ({ t: x - .25, fx: 'whoosh', g: .45 }));
const pins = [t.n1, t.n2, t.n3, t.n4].map(x => ({ t: x, fx: 'paper-tap', g: .7 }));
fs.writeFileSync('cues.json', JSON.stringify([{ t: .1, fx: 'pop', g: .6 }, ...sh, ...pins, { t: t.tk + .15, fx: 'pop', g: .5 }, { t: t.s7 + .5, fx: 'pop', g: .5 }, { t: w(42, 3), fx: 'shutter', g: .9 }].sort((a, b) => a.t - b.t)));
console.log('D', D, JSON.stringify(t));
