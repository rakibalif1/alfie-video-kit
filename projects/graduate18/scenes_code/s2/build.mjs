import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, winDivs } from '../common/lib.mjs';
const T = timing('s2', 20.243, 51.91);
const D = T.D, w = T.w;
const C = captions(T, [[3, 'This is not a rumour.', 0, 4], [3, 'GOV.UK says it plainly.', 5, 9], [3, 'A Graduate visa lasts two years', 10, 15], [3, 'if you apply on or before', 16, 22], [3, 'the 31st of December 2026', 22, 26],
  [3, '18 months if you apply', 27, 31], [3, 'on or after the 1st of January 2027', 32, 39], [3, 'A PhD or doctorate', 40, 43], [3, 'stays at three years', 44, 47],
  [4, 'Apply date, or decision date?', 0, 4], [4, 'Mine might take weeks.', 5, 8],
  [5, 'The rule counts the date you apply.', 0, 6], [5, 'The immigration rules say', 7, 10], [5, 'a Graduate application made', 11, 14], [5, 'before the 1st of January 2027', 15, 20], [5, 'gets the longer visa,', 21, 24],
  [5, 'and the online application', 25, 28], [5, 'is dated the day you submit it.', 29, 35]]);
const tB = w(3, 10) - .12, tCal = w(3, 19) - .1, tD = w(3, 27) - .12, tE = w(3, 40) - .12, tF = T.ls(4) - .03, tG = T.ls(5) - .03, tH = w(5, 7) - .1, tH2 = w(5, 14) - .2, tI = w(5, 25) - .15;
const decCells = (first, n) => { let h = ''; for (let d = 1; d <= n; d++) { const idx = first + d - 1; h += `<i class="cell" data-d="${d}" style="left:${(idx % 7) * 58}px;top:${Math.floor(idx / 7) * 46}px;height:44px;padding-top:7px">${d}<u class="x"><svg viewBox="0 0 40 40" width="38" height="36"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg></u></i>`; } return h; };
const cal = `<div class="cal" id="calC" style="left:80px;top:110px;height:372px"><div class="hd">DECEMBER 2026</div><div class="g" style="height:290px">${decCells(1, 31)}<svg class="ring" style="left:${3 * 58 - 14}px;top:${4 * 46 - 8}px;width:86px;height:60px;overflow:visible;position:absolute" viewBox="0 0 86 60"><ellipse id="calCr" cx="43" cy="30" rx="38" ry="25" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg></div></div>`;
const doc = (id, ls, title, sub) => `<div class="doc" id="${id}"><div class="gov">GOV.UK</div><h3>${title}</h3><small>${sub}</small>${ls.map(([t, h]) => `<p>${h ? `<span class="hl"><b class="hb" id="${h}" style="font-weight:400">${t}</b></span>` : t}</p>`).join('')}<div class="bar" style="width:70%"></div><div class="bar" style="width:52%"></div></div>`;
const GV = [['Check how long you can stay.', null], ['You can stay for 2 years if you apply on or before 31 December 2026.', 'h1'], ['You can stay for 18 months if you apply on or after 1 January 2027.', 'h2'], ['PhD or doctorate: 3 years.', null]];
const mk = (id, a, b) => doc(id, GV.map(([t, h]) => [t, h === 'h1' ? a : h === 'h2' ? b : null]), 'Graduate visa', 'Eligibility and length of stay');
const stage = (p, a, s) => `<div class="stage" id="st${p}"><div class="plane" id="${p}sky"><img src="assets/sky_dusk.jpg"/></div><div class="plane" id="${p}far"><img src="assets/far_dusk.png"/></div><div class="plane" id="${p}near"><img src="assets/near_dusk.png"/>${winDivs('dusk').replace(/class="win dusk"/g, `class="win dusk w${p}"`)}</div><div class="plane" id="${p}gnd"><img src="assets/ground_dusk.png"/></div><div class="plane" id="${p}bok"><img src="assets/bokeh.png"/></div>${a}${s}</div>`;
const css = `${FIGCSS}
.fig{opacity:0}.stage{position:absolute;inset:0}.ov{position:absolute;inset:0;background:rgba(20,33,61,.62)}
.doc{position:absolute;left:350px;top:46px;width:580px;height:600px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:14px 16px 0 rgba(0,0,0,.45);padding:34px 40px;font:400 25px/1.4 'Special Elite',serif;color:#1B1613;transform:rotate(-1.5deg);opacity:0;z-index:10}
.doc .gov{position:absolute;left:0;right:0;top:0;height:44px;background:#14213D;color:#F4EDE1;font:700 20px 'Archivo Black';padding:9px 40px;letter-spacing:1px}
.doc h3{margin-top:34px;font:400 44px/1.05 'Anton';color:#14213D;letter-spacing:1px}.doc small{display:block;margin:6px 0 14px;font-size:22px;color:#14213D99}.doc p{margin:14px 0}
.doc .bar{height:12px;background:#14213D26;margin:12px 0;border-radius:6px}
.hb{background:linear-gradient(#F2A541,#F2A541) no-repeat left center/0% 100%;-webkit-box-decoration-break:clone;box-decoration-break:clone}.doc .hl{isolation:isolate;position:relative;display:inline;z-index:1}.doc .hl i{position:absolute;left:-4px;right:-4px;top:2px;bottom:0;background:#F2A541;transform-origin:0 50%;transform:scaleX(0);z-index:-1}
.ring{z-index:6}.ring ellipse{fill:none;stroke:#D1495B;stroke-width:9;stroke-linecap:round}
.form{position:absolute;left:300px;top:100px;width:680px;height:500px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:14px 16px 0 rgba(0,0,0,.45);padding:60px 44px;font:400 26px/1.4 'Special Elite',serif;color:#1B1613;opacity:0;z-index:10}
.form .gov{position:absolute;left:0;right:0;top:0;height:44px;background:#14213D;color:#F4EDE1;font:700 20px 'Archivo Black';padding:9px 44px}
.form .fld{display:block;height:56px;border:3px solid #14213D;margin:8px 0 16px;background:#fff;padding:9px 14px;font:400 30px 'Special Elite'}
.form .fld span{display:inline-block;clip-path:inset(0 100% 0 0)}
#btn{position:absolute;left:44px;top:355px;width:300px;height:80px;background:#2A9D8F;border:4px solid #1B1613;box-shadow:6px 7px 0 #1B1613;font:400 44px/72px 'Anton';letter-spacing:3px;color:#F4EDE1;text-align:center}
#cur{position:absolute;left:330px;top:410px;width:44px;z-index:30;opacity:0}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="sha" style="opacity:1"><div class="ph"><img src="assets/fw_col.jpg"/></div><div class="ov"></div><div class="dots"></div>${mk('dA', null, null)}
   <div class="tag red" id="tRum" style="left:30px;top:90px;font-size:50px;transform:rotate(-4deg)">NOT A RUMOUR</div><div class="tag navy" id="tGov" style="left:960px;top:560px;font-size:44px;transform:rotate(3deg)">GOV.UK</div></div>
 <div class="shot" id="shb"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scaleX(-1)"/></div><div class="ov"></div><div class="dots"></div>${mk('dB', 'hB1', null).replace('class="doc"','class="doc" style="left:620px"')}
   <div class="big" id="b2" style="left:20px;top:200px;font-size:130px;color:#F2A541">2 YEARS</div></div>
 <div class="shot" id="shc"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scale(1.25) translateX(-6%)"/></div><div class="ov" style="background:rgba(20,33,61,.72)"></div><div class="dots"></div>${cal}
   <div class="tag sf" id="tBef" style="left:640px;top:120px;font-size:56px;transform:rotate(-3deg)">ON OR BEFORE</div><div class="tag red" id="t31" style="left:640px;top:215px;font-size:80px;transform:rotate(2deg)">31 DEC 2026</div></div>
 <div class="shot" id="shd"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scale(1.15) translateX(5%)"/></div><div class="ov"></div><div class="dots"></div>${mk('dD', null, 'hD2').replace('class="doc"','class="doc" style="left:620px"')}
   <div class="big" id="b18" style="left:10px;top:200px;font-size:112px;color:#F4EDE1">18 MONTHS</div><div class="tag red" id="tAft" style="left:20px;top:80px;font-size:40px;transform:rotate(-3deg)">AFTER 1 JAN 2027</div>
   <div class="tag teal" id="tRules" style="left:960px;top:500px;font-size:40px;transform:rotate(3deg)">IN THE RULES</div></div>
 <div class="shot" id="she"><div class="ph"><img src="assets/phd.jpg" style="filter:brightness(1.9) contrast(1.05) saturate(1.2)"/></div><div class="ov" style="background:rgba(20,33,61,.12)"></div>
   <div class="tag sf" id="tPhd" style="left:60px;top:70px;font-size:56px;transform:rotate(-3deg)">PHD / DOCTORATE</div><div class="big" id="b3" style="left:60px;top:170px;font-size:150px;color:#F4EDE1">3 YEARS</div></div>
 <div class="shot" id="shf">${stage('D', fig('da', 'alif', 140, 150, .75, false), fig('ds', 'sam', 885, 150, .75, true))}
   <div class="tag sf" id="tAD" style="left:620px;top:60px;font-size:50px;transform:rotate(3deg)">APPLY DATE?</div><div class="tag red" id="tDD" style="left:620px;top:140px;font-size:50px;transform:rotate(-2deg)">DECISION DATE?</div></div>
 <div class="shot" id="shg">${stage('E', fig('ea', 'alif', 140, 150, .75, false), fig('es', 'sam', 885, 150, .75, true))}
   <div class="tag teal" id="tRule" style="left:90px;top:70px;font-size:54px;transform:rotate(-3deg)">THE DATE YOU APPLY</div></div>
 <div class="shot" id="shh"><div class="ph"><img src="assets/fw_col.jpg"/></div><div class="ov"></div><div class="dots"></div>
   <div class="doc" id="dR" style="left:620px"><div class="gov">GOV.UK</div><h3>Immigration Rules</h3><small>Graduate route</small><p>A Graduate application <span class="hl"><b class="hb" id="hR" style="font-weight:400">made before 1 January 2027</b></span> gets the longer visa.</p><div class="bar" style="width:80%"></div><div class="bar" style="width:60%"></div><div class="bar" style="width:70%"></div></div>
   <div class="tag sf" id="tIR" style="left:30px;top:90px;font-size:46px;transform:rotate(-4deg)">IMMIGRATION RULES</div><div class="big" id="bEq" style="left:20px;top:300px;font-size:100px;color:#F2A541">= 2 YEARS</div></div>
 <div class="shot" id="shi"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scaleX(-1)"/></div><div class="ov" style="background:rgba(20,33,61,.7)"></div><div class="dots"></div>
   <div class="form" id="form"><div class="gov">GRADUATE VISA APPLICATION</div>Date submitted<div class="fld"><span id="dt">31 DEC 2026</span></div><div id="btn">SUBMIT</div></div>
   <div class="tag teal" id="tSub" style="left:700px;top:410px;font-size:56px;transform:rotate(-3deg)">SUBMITTED 31 DEC</div></div>
 ${C.html}${BADGE}
 <div class="flash" id="flash"></div><div class="wipe" id="wp"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tB=${tB},tCal=${tCal},tD=${tD},tE=${tE},tF=${tF},tG=${tG},tH=${tH},tH2=${tH2},tI=${tI};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const docIn=(id,t0,t1,sc,org,dy)=>{tl.fromTo(id,{opacity:0,y:120,rotation:6},{opacity:1,y:0,rotation:-1.5,duration:.3,ease:'back.out(1.4)'},t0);tl.fromTo(id,{scale:1},{scale:sc,transformOrigin:org||'50% 40%',duration:t1-t0,ease:'none'},t0)};
const hl=(id,t0,d)=>tl.fromTo(id,{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',duration:d||.5,ease:'power2.out'},t0);
const tg=(id,t0,r,fx)=>tl.fromTo(id,{opacity:0,scale:2,rotation:r-10},{opacity:1,scale:1,rotation:r,duration:.2,ease:'back.out(2)'},t0);
const dusk=(p,a,b,k)=>{tl.set('#sh'+k,{opacity:1},a).set('#sh'+k,{opacity:0},b);tl.fromTo('#'+p+'far',{x:0},{x:-14,duration:b-a,ease:'none'},a);tl.fromTo('#'+p+'near',{x:0},{x:-26,duration:b-a,ease:'none'},a);document.querySelectorAll('.win.w'+p).forEach((e,i)=>tl.set(e,{opacity:.35+H(i,k.charCodeAt(0))*.65},a))};
// A: GOV.UK page, not a rumour
tl.set('#sha',{opacity:1},0).set('#sha',{opacity:0},tB);
tl.fromTo('#sha .ph',{scale:1},{scale:1.1,duration:tB,ease:'none'},0);
tl.set('#dA',{opacity:1,y:0,rotation:-1.5},0);tl.fromTo('#dA',{scale:1.08},{scale:1,duration:.3,ease:E},0);tl.fromTo('#dA',{y:0},{y:-12,duration:tB-.3,ease:'none'},.3);
tl.fromTo('#tRum',{opacity:0,x:-80},{opacity:1,x:0,duration:.25,ease:E},${w(3, 2)});tl.fromTo('#tGov',{opacity:0,scale:2},{opacity:1,scale:1,duration:.2,ease:'back.out(2)'},${w(3, 5)});
// B: 2 years highlight
shot('#shb',tB,tCal,{push:.08,dx:20});
docIn('#dB',tB,tCal,1.18,'50% 38%');hl('#hB1',${w(3, 13)},.9);tg('#b2',${w(3, 14)},-3);
tl.set('#b2',{opacity:0},0);
// C: calendar, on or before 31 Dec
shot('#shc',tCal,tD,{push:.1,dx:-25});
tl.fromTo('#calC',{opacity:0,y:50,scale:.9},{opacity:1,y:0,scale:1,duration:.2,ease:E},tCal);
[...document.querySelectorAll('#calC .cell')].filter(c=>+c.dataset.d>=24&&+c.dataset.d<=30).forEach((c,i)=>tl.fromTo(c.querySelector('.x'),{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.05,ease:'power4.out'},tCal+.3+i*.06));
tl.fromTo('#calCr',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.4,ease:'power2.inOut'},${w(3, 23)}-.1);
tg('#tBef',${w(3, 19)},-3);tg('#t31',${w(3, 25)},2);
// D: 18 months highlight
shot('#shd',tD,tE,{push:.08,dx:-20});
docIn('#dD',tD,tE,1.18,'50% 55%');hl('#hD2',${w(3, 27)},1.0);tg('#b18',${w(3, 28)},-3);tg('#tAft',${w(3, 34)},-3);tg('#tRules',${w(3, 39)}+.1,3);
// E: PhD
shot('#she',tE,tF,{push:.1,dx:-20});tg('#tPhd',${w(3, 41)},-3);tg('#b3',${w(3, 46)}-.1,-2);
// F: Alfie asks
dusk('D',tF,tG,'f');
tl.fromTo('#da',{opacity:0,x:-60},{opacity:1,x:0,duration:.25,ease:E},tF-.02);tl.fromTo('#ds',{opacity:0,x:60},{opacity:1,x:0,duration:.25,ease:E},tF);
idle('#da',0,tF,tG);idle('#ds',1,tF,tG);flap('#da','S',tF,tG);face('#da','C',tF);face('#ds','N',tF);
tl.fromTo('#stD',{scale:1,transformOrigin:'250px 330px'},{scale:1.5,duration:.7,ease:'power2.inOut'},tF);tl.to('#stD',{scale:1.58,duration:tG-tF-.7,ease:'none'},tF+.7);
tl.fromTo('#tAD',{opacity:0,y:-40},{opacity:1,y:0,duration:.2,ease:E},${w(4, 0)});tl.fromTo('#tDD',{opacity:0,y:-40},{opacity:1,y:0,duration:.2,ease:E},${w(4, 3)});tl.set('#tAD,#tDD',{x:300},0);
pivot('#da','.arL',130,${w(4, 3)},.4);face('#da','T',${w(4, 5)});pivot('#da','.arL',0,${w(4, 8)}+.1,.3);
// G: Sam: the rule counts the date you apply
dusk('E',tG,tH,'g');
tl.fromTo('#ea',{opacity:0},{opacity:1,duration:.1},tG-.02);tl.fromTo('#es',{opacity:0},{opacity:1,duration:.1},tG);
idle('#ea',0,tG,tH);idle('#es',1,tG,tH);flap('#es','A',tG,tH);face('#ea','N',tG);face('#es','N',tG);
tl.set('#stE',{transformOrigin:'1000px 330px'},tG);tl.fromTo('#stE',{scale:1.2},{scale:1.65,duration:tH-tG,ease:'power1.inOut'},tG);
tg('#tRule',${w(5, 3)},-3);pivot('#es','.arR',-60,${w(5, 3)},.3);tl.set('#tRule',{x:0},0);
// H: immigration rules doc
shot('#shh',tH,tI,{push:.08,dx:25});
tl.fromTo('#dR',{opacity:0,y:100,rotation:6},{opacity:1,y:0,rotation:-1.5,duration:.3,ease:'back.out(1.4)'},tH);tl.fromTo('#dR',{scale:1},{scale:1.2,transformOrigin:'50% 38%',duration:tI-tH,ease:'none'},tH);
tl.set('#dR',{x:0},0);tg('#tIR',${w(5, 8)}-.1,-4);hl('#hR',tH2,1.1);tg('#bEq',${w(5, 21)},-2);
// I: submit form
shot('#shi',tI,D,{push:.08,dx:25});
tl.fromTo('#form',{opacity:0,y:100,rotation:5},{opacity:1,y:0,rotation:-1,duration:.3,ease:'back.out(1.4)'},tI);tl.fromTo('#form',{scale:1},{scale:1.08,transformOrigin:'50% 50%',duration:D-tI,ease:'none'},tI);
tl.fromTo('#dt',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.7,ease:'steps(11)'},${w(5, 30)});
tl.to('#btn',{scale:.9,background:'#14213D',duration:.08,yoyo:true,repeat:1,transformOrigin:'50% 50%'},${w(5, 34)}+.04);
tg('#tSub',${w(5, 34)}+.3,-3);tl.set('#flash',{opacity:.5},${w(5, 34)}+.04).set('#flash',{opacity:0},${w(5, 34)}+.1);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.big'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: 0, fx: 'paper-tap', g: .6 }, { t: w(3, 2), fx: 'pop', g: .5 }, { t: tB - .1, fx: 'whoosh', g: .4 }, { t: w(3, 14), fx: 'pop', g: .6 }, { t: tCal - .1, fx: 'whoosh', g: .4 }, { t: w(3, 25), fx: 'pop', g: .6 }, { t: tD - .1, fx: 'whoosh', g: .4 }, { t: w(3, 28), fx: 'pop', g: .6 }, { t: w(3, 39) + .1, fx: 'paper-tap', g: .6 }, { t: tE - .1, fx: 'whoosh', g: .4 }, { t: w(3, 46), fx: 'pop', g: .6 }, { t: tF, fx: 'paper-tap', g: .5 }, { t: tG, fx: 'whoosh', g: .4 }, { t: tH, fx: 'paper-tap', g: .5 }, { t: w(5, 21), fx: 'pop', g: .6 }, { t: tI, fx: 'whoosh', g: .4 }, { t: w(5, 34) + .04, fx: 'shutter', g: .7 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D);
