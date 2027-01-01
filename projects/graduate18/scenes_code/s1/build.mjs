import fs from 'node:fs';
import { fig, FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, winDivs } from '../common/lib.mjs';
const T = timing('s1', 0, 20.24);
const D = T.D, w = T.w;
const C = captions(T, [[0, 'Six months of your life', 0, 4], [0, 'in the UK can disappear', 5, 9], [0, 'on the 1st of January', 10, 14], [0, 'Same degree. Same you.', 15, 18],
  [0, 'Apply on the 31st of December', 19, 24], [0, 'and your visa lasts two years', 25, 31], [0, 'Apply one day later', 32, 35], [0, 'and it lasts 18 months', 36, 40],
  [1, 'Six months, for one day?', 0, 4], [2, 'For one day, Alfie.', 0, 3], [2, 'And there is a catch,', 4, 8], [2, 'and a twist.', 9, 11], [2, 'Stay with me.', 12, 14]]);
const tGone = w(0, 9), tJan = w(0, 12), tSame = w(0, 15), tSame2 = w(0, 17), t31 = w(0, 22), tTwo = w(0, 30), tLater = w(0, 32), t18 = w(0, 39), tM = w(0, 40);
const tShot2 = w(0, 15) - .15, tShot3 = w(0, 19) - .1, tShot4 = w(0, 32) - .1, tShot5 = w(1, 0) - .05, tShot6 = w(2, 0) - .02, tShot7 = w(2, 4) - .1, tCatch = w(2, 8), tTwist = w(2, 11), tAlfie = w(2, 3);
const tile = (ch, x, y, bg, fg, rot, fs, wd) => `<div class="tile r28" style="left:${x}px;top:${y}px;width:${wd}px;height:${fs * 1.08}px;background:${bg};color:${fg};font-size:${fs}px;transform:rotate(${rot}deg)">${ch}</div>`;
const cols = [['#F4EDE1', '#14213D'], ['#D1495B', '#F4EDE1'], ['#2A9D8F', '#F4EDE1'], ['#F2A541', '#1B1613'], ['#F4EDE1', '#D1495B'], ['#14213D', '#F2A541']];
const row = (txt, x0, y, fs, wd, id) => [...txt].map((c, i) => { const [bg, fg] = cols[(i + id) % 6]; return tile(c, x0 + i * (wd + 8), y + ((i * 7) % 5) * 3, bg, fg, ((i * 5) % 9) - 4, fs, wd); }).join('');
const six = tile('6', 52, 36, '#F2A541', '#14213D', -5, 150, 120) + row('MONTHS', 200, 40, 140, 112, 2);
const goneRow = row('GONE?', 560, 235, 140, 112, 1).replace(/class="tile r28"/g, 'class="tile gq"');
const decCells = (m) => { // 31-cell calendar
  const first = m === 'dec' ? 1 : 4; let h = '';
  for (let d = 1; d <= 31; d++) { const idx = first + d - 1; h += `<i class="cell" data-d="${d}" style="left:${(idx % 7) * 58}px;top:${Math.floor(idx / 7) * 46}px;height:44px;padding-top:7px">${d}<u class="x"><svg viewBox="0 0 40 40" width="38" height="36"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg></u></i>`; }
  return h; };
const cal = (id, month, m, x, y) => `<div class="cal" id="${id}" style="left:${x}px;top:${y}px;height:372px"><div class="hd">${month}</div><div class="g" style="height:290px">${decCells(m)}
  <svg class="ring" style="left:${((m === 'dec' ? (1 + 30) : 4) % 7) * 58 - 14}px;top:${Math.floor((m === 'dec' ? 31 : 4) / 7) * 46 - 8}px;width:86px;height:60px;overflow:visible;position:absolute" viewBox="0 0 86 60"><ellipse id="${id}r" cx="43" cy="30" rx="38" ry="25" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg></div></div>`;
const bar = (id, x, y) => `<div class="mbar" id="${id}" style="left:${x}px;top:${y}px">${Array.from({ length: 24 }, (_, i) => `<b style="left:${i * 25}px"></b>`).join('')}</div>`;
const stage = (p, a, s) => `<div class="stage" id="st${p}"><div class="plane" id="${p}sky"><img src="assets/sky_dusk.jpg"/></div><div class="plane" id="${p}far"><img src="assets/far_dusk.png"/></div><div class="plane" id="${p}near"><img src="assets/near_dusk.png"/>${winDivs('dusk').replace(/class="win dusk"/g, `class="win dusk w${p}"`)}</div><div class="plane" id="${p}gnd"><img src="assets/ground_dusk.png"/></div><div class="plane" id="${p}bok"><img src="assets/bokeh.png"/></div>${a}${s}</div>`;
const css = `${FIGCSS}
.fig{opacity:0}.stage{position:absolute;inset:0}.ov{position:absolute;inset:0;background:rgba(20,33,61,.58)}
.tile.gq{opacity:0}#sh1{opacity:1}#sh1 .tile:not(.gq){opacity:1}#cal1,#t31{opacity:1}
.ring{z-index:6}.ring ellipse{fill:none;stroke:#D1495B;stroke-width:9;stroke-linecap:round}
.mbar{position:absolute;width:600px;height:46px;opacity:0;z-index:12;border:4px solid #1B1613;background:#F4EDE1;padding:0}
.mbar b{position:absolute;top:4px;width:22px;height:34px;background:#2A9D8F;border:2px solid #1B1613}
.mlab{position:absolute;font:400 30px 'Anton';letter-spacing:2px;color:#F4EDE1;opacity:0;z-index:12;text-shadow:3px 3px 0 #1B1613}
#dl{position:absolute;top:0;bottom:0;width:1400px;left:-1500px;background:#F2A541;z-index:60;border-right:10px solid #1B1613}
#dl span{position:absolute;right:50px;top:200px;font:400 190px/1 'Anton';color:#14213D;letter-spacing:6px;text-shadow:7px 8px 0 #F4EDE1}
#cal1{box-shadow:12px 14px 0 rgba(20,33,61,.6)}
.tape{position:absolute;z-index:26;font:400 52px 'Anton';letter-spacing:3px;padding:6px 28px 8px;background:#F2A541;color:#14213D;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.sk{position:absolute;inset:0;background:#E9DCCB}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="sh1"><div class="ph"><img src="assets/fw_col.jpg"/></div><div class="ov"></div><div class="dots"></div>${six}${goneRow}
   ${cal('cal1', 'DECEMBER 2026', 'dec', 50, 215).replace('stroke-dashoffset="100"','stroke-dashoffset="0"').replace('height:372px', 'height:372px;transform:scale(.8);transform-origin:0 0')}
   <div class="tag red" id="t31" style="left:470px;top:440px;font-size:62px;transform:rotate(-3deg);opacity:1">31 DEC</div>
   <div class="tag red" id="tJ" style="left:790px;top:445px;font-size:54px;transform:rotate(3deg)">1 JAN &rarr; ?</div></div>
 <div class="shot" id="sh2">${stage('A', fig('fa', 'alif', 140, 150, .75, false), fig('fs', 'sam', 885, 150, .75, true))}
   <div class="tag sf" id="tS1" style="left:170px;top:70px;font-size:50px;transform:rotate(-4deg)">SAME DEGREE</div><div class="tag teal" id="tS2" style="left:820px;top:70px;font-size:50px;transform:rotate(3deg)">SAME YOU</div></div>
 <div class="shot" id="sh3"><div class="ph"><img src="assets/fw_col.jpg"/></div><div class="ov"></div><div class="dots"></div>
   ${cal('cal3', 'DECEMBER 2026', 'dec', 80, 110)}
   <div class="tag sf" id="tA31" style="left:620px;top:120px;font-size:62px;transform:rotate(-3deg)">APPLY 31 DEC</div>
   <div class="big" id="b2y" style="left:600px;top:225px;font-size:130px;color:#F2A541">2 YEARS</div>
   ${bar('bar3', 620, 430)}<div class="mlab" id="ml3" style="left:622px;top:488px">24 MONTHS</div></div>
 <div class="shot" id="sh4"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scaleX(-1)"/></div><div class="ov" style="background:rgba(20,33,61,.7)"></div><div class="dots"></div>
   ${cal('cal4', 'JANUARY 2027', 'jan', 80, 110)}
   <div class="tag red" id="tA1" style="left:620px;top:120px;font-size:62px;transform:rotate(3deg)">APPLY 1 JAN</div>
   <div class="big" id="b18" style="left:600px;top:225px;font-size:130px;color:#F4EDE1">18 MONTHS</div>
   ${bar('bar4', 620, 430)}<div class="mlab" id="ml4" style="left:622px;top:488px;color:#D1495B">6 MONTHS GONE</div></div>
 <div class="shot" id="sh5">${stage('B', fig('ba', 'alif', 140, 150, .75, false), fig('bs', 'sam', 885, 150, .75, true))}
   <div class="tag sf" id="tQ" style="left:380px;top:50px;font-size:54px;transform:rotate(3deg)">6 MONTHS</div><div class="tag red" id="tQ2" style="left:380px;top:130px;font-size:54px;transform:rotate(-2deg)">FOR 1 DAY?</div></div>
 <div class="shot" id="sh6">${stage('C', fig('ca', 'alif', 140, 150, .75, false), fig('cs', 'sam', 885, 150, .75, true))}
   <div class="tag teal" id="tOne" style="left:150px;top:110px;font-size:54px;transform:rotate(-3deg)">YES, 1 DAY</div></div>
 <div class="shot" id="sh7"><div class="ph"><img src="assets/fw_col.jpg" style="transform:scale(1.2) translateX(8%)"/></div><div class="ov" style="background:rgba(20,33,61,.62)"></div><div class="dots"></div>
   <div class="tape" id="tpC" style="left:90px;top:40px">A CATCH</div><div class="tape" id="tpT" style="left:780px;top:50px;background:#D1495B;color:#F4EDE1;transform:rotate(3deg)">AND A TWIST</div>
   ${fig('ga', 'alif', 280, 130, .8, false)}${fig('gs', 'sam', 700, 130, .8, true)}</div>
 ${C.html}${BADGE}
 <div id="dl"><span>DEADLINE</span></div><div class="flash" id="flash"></div>
 <div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tGone=${tGone},tJan=${tJan},tSame=${tSame},tSame2=${tSame2},t31=${t31},tTwo=${tTwo},tLater=${tLater},t18=${t18},tM=${tM},tShot2=${tShot2},tShot3=${tShot3},tShot4=${tShot4},tShot5=${tShot5},tShot6=${tShot6},tShot7=${tShot7},tCatch=${tCatch},tTwist=${tTwist},tAlfie=${tAlfie};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const vis=(q,a,b)=>tl.set(q,{opacity:1},a).set(q,{opacity:0},b);
// SHOT 1 (0..): ransom 6 MONTHS + ringed 31 DEC on frame 0, GONE? as question
tl.set('#sh1',{opacity:1},0).set('#sh1',{opacity:0},tShot2);
tl.fromTo('#sh1 .ph',{scale:1},{scale:1.12,duration:tShot2,ease:'none'},0);
document.querySelectorAll('#sh1 .tile:not(.gq)').forEach((e,i)=>{tl.fromTo(e,{opacity:1,scale:1.3,y:-18},{opacity:1,scale:1,y:0,duration:.22,ease:'power4.out'},i*.04)});
tl.set('#cal1',{opacity:1},0).fromTo('#t31',{scale:1.6,rotation:-12},{scale:1,rotation:-3,duration:.25,ease:'back.out(2)'},0).fromTo('#cal1',{scale:.8,y:0},{scale:.8,y:0,duration:.2,ease:E},0);
tl.set('#cal1r',{attr:{'stroke-dashoffset':0}},0).fromTo('#cal1 .ring',{scale:1.6,transformOrigin:'50% 50%'},{scale:1,duration:.25,ease:'back.out(2)'},0);
tl.fromTo('#sh1 .tile:not(.gq)',{rotation:'+=0'},{y:-6,duration:.5,yoyo:true,repeat:1,ease:'sine.inOut',stagger:.05},.4);
document.querySelectorAll('#sh1 .tile.gq').forEach((e,i)=>{tl.fromTo(e,{opacity:0,scale:1.8,y:-30,rotation:i%2?-8:8},{opacity:1,scale:1,y:0,rotation:i*3-5,duration:.2,ease:'back.out(2)'},tGone+i*.09)});
tl.fromTo('#tJ',{opacity:0,x:80},{opacity:1,x:0,duration:.25,ease:E},tJan);
// SHOT 2: puppets, same degree same you
tl.set('#sh2',{opacity:1},tShot2).set('#sh2',{opacity:0},tShot3);
tl.fromTo('#Afar',{x:0},{x:-14,duration:tShot3-tShot2,ease:'none'},tShot2);tl.fromTo('#Anear',{x:0},{x:-26,duration:tShot3-tShot2,ease:'none'},tShot2);tl.fromTo('#Abok',{x:20},{x:-30,duration:tShot3-tShot2,ease:'none'},tShot2);
document.querySelectorAll('.win.wA').forEach((e,i)=>tl.set(e,{opacity:.35+H(i,1)*.65},tShot2));
tl.fromTo('#fa',{opacity:0,x:-90},{opacity:1,x:0,duration:.3,ease:E},tShot2-.02);tl.fromTo('#fs',{opacity:0,x:90},{opacity:1,x:0,duration:.3,ease:E},tShot2);
idle('#fa',0,tShot2,tShot3);idle('#fs',1,tShot2,tShot3);flap('#fs','A',tShot2,tShot3);face('#fa','N',tShot2);face('#fs','N',tShot2);
tl.fromTo('#stA',{scale:1,transformOrigin:'640px 360px'},{scale:1.1,duration:tShot3-tShot2,ease:'none'},tShot2);
tl.fromTo('#tS1',{opacity:0,y:-40,rotation:-10},{opacity:1,y:0,rotation:-4,duration:.22,ease:'back.out(2)'},tSame);tl.fromTo('#tS2',{opacity:0,y:-40,rotation:10},{opacity:1,y:0,rotation:3,duration:.22,ease:'back.out(2)'},tSame2);
// SHOT 3: apply on 31 Dec = 2 YEARS
shot('#sh3',tShot3,tShot4,{push:.1,dx:-30,dy:-8});
tl.fromTo('#cal3',{opacity:0,y:50,scale:.9},{opacity:1,y:0,scale:1,duration:.2,ease:E},tShot3);
[...document.querySelectorAll('#cal3 .cell')].filter(c=>+c.dataset.d>=24&&+c.dataset.d<=30).forEach((c,i)=>tl.fromTo(c.querySelector('.x'),{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.05,ease:'power4.out'},tShot3+.25+i*.06));
tl.fromTo('#cal3r',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.4,ease:'power2.inOut'},t31-.15);
tl.fromTo('#tA31',{opacity:0,scale:2,rotation:-12},{opacity:1,scale:1,rotation:-3,duration:.2,ease:'back.out(2)'},t31);
tl.fromTo('#bar3',{opacity:0,scaleX:.1,transformOrigin:'0 50%'},{opacity:1,scaleX:1,duration:.3,ease:E},tTwo-.4);
tl.fromTo('#bar3 b',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.05,stagger:.02,ease:'power2.out'},tTwo-.3);
tl.fromTo('#b2y',{opacity:0,scale:2.2,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.2,ease:'power4.out'},tTwo);
tl.to('#ml3',{opacity:1,duration:.15},tTwo+.3);
// DEADLINE wipe at the 31 DEC / 1 JAN split
tl.fromTo('#dl',{x:0},{x:2950,duration:.55,ease:'power2.inOut'},tShot4-.28);
// SHOT 4: apply 1 Jan = 18 months, six months disappear
shot('#sh4',tShot4,tShot5,{push:.1,dx:30,dy:-8});
tl.fromTo('#cal4',{opacity:0,y:50,scale:.9},{opacity:1,y:0,scale:1,duration:.2,ease:E},tShot4+.15);
tl.fromTo('#cal4r',{attr:{'stroke-dashoffset':100}},{attr:{'stroke-dashoffset':0},duration:.4,ease:'power2.inOut'},tLater+.15);
tl.fromTo('#tA1',{opacity:0,scale:2,rotation:12},{opacity:1,scale:1,rotation:3,duration:.2,ease:'back.out(2)'},tLater+.4);
tl.fromTo('#bar4',{opacity:0,scaleX:.1,transformOrigin:'0 50%'},{opacity:1,scaleX:1,duration:.3,ease:E},tLater+.9);
tl.fromTo('#bar4 b',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.05,stagger:.02,ease:'power2.out'},tLater+1.0);
document.querySelectorAll('#bar4 b').forEach((b,i)=>{if(i>=18){tl.to(b,{background:'#D1495B',duration:.1},t18);tl.to(b,{y:120+H(i,3)*80,x:(i-20)*22,rotation:(H(i,5)-.5)*80,opacity:0,duration:.6,ease:'power2.in'},t18+.35+(i-18)*.05)}});
tl.fromTo('#b18',{opacity:0,scale:2.2,rotation:8},{opacity:1,scale:1,rotation:2,duration:.2,ease:'power4.out'},t18+.55);
tl.fromTo('#ml4',{opacity:0,y:-10},{opacity:1,y:0,duration:.2},t18+.15);tl.to('#ml4',{opacity:0,duration:.2},t18+1.0);
// SHOT 5: Alfie: six months for one day?
tl.set('#sh5',{opacity:1},tShot5).set('#sh5',{opacity:0},tShot6);
tl.fromTo('#Bfar',{x:0},{x:-14,duration:tShot6-tShot5,ease:'none'},tShot5);tl.fromTo('#Bnear',{x:0},{x:-26,duration:tShot6-tShot5,ease:'none'},tShot5);
document.querySelectorAll('.win.wB').forEach((e,i)=>tl.set(e,{opacity:.35+H(i,2)*.65},tShot5));
tl.fromTo('#ba',{opacity:0,x:-60},{opacity:1,x:0,duration:.25,ease:E},tShot5-.02);tl.fromTo('#bs',{opacity:0,x:60},{opacity:1,x:0,duration:.25,ease:E},tShot5);
idle('#ba',0,tShot5,tShot6);idle('#bs',1,tShot5,tShot6);flap('#ba','S',tShot5,tShot6);face('#ba','S',tShot5+.05);face('#bs','N',tShot5);
tl.fromTo('#stB',{scale:1,y:0,transformOrigin:'250px 330px'},{scale:1.12,y:-60,duration:.7,ease:'power2.inOut'},tShot5);tl.to('#stB',{scale:1.18,y:-70,duration:tShot6-tShot5-.7,ease:'none'},tShot5+.7);
tl.fromTo('#tQ',{opacity:0,y:-40},{opacity:1,y:0,duration:.2,ease:E},${w(1,0)}+.1);tl.fromTo('#tQ2',{opacity:0,y:-40},{opacity:1,y:0,duration:.2,ease:E},${w(1,2)});
tl.set('#tQ,#tQ2',{x:360},0);
pivot('#ba','.arL',130,${w(1,2)},.4);pivot('#ba','.arL',0,${w(1,4)}+.2,.3);face('#ba','C',${w(1,4)}+.35);
// SHOT 6: Sam: for one day, Alfie
tl.set('#sh6',{opacity:1},tShot6).set('#sh6',{opacity:0},tShot7);
tl.fromTo('#Cfar',{x:0},{x:-14,duration:tShot7-tShot6,ease:'none'},tShot6);tl.fromTo('#Cnear',{x:0},{x:-26,duration:tShot7-tShot6,ease:'none'},tShot6);
document.querySelectorAll('.win.wC').forEach((e,i)=>tl.set(e,{opacity:.35+H(i,3)*.65},tShot6));
tl.fromTo('#ca',{opacity:0},{opacity:1,duration:.1},tShot6-.02);tl.fromTo('#cs',{opacity:0},{opacity:1,duration:.1},tShot6);
idle('#ca',0,tShot6,tShot7);idle('#cs',1,tShot6,tShot7);flap('#cs','A',tShot6,tShot7);face('#ca','N',tShot6);face('#cs','N',tShot6);
tl.set('#stC',{transformOrigin:'1000px 330px'},tShot6);tl.fromTo('#stC',{scale:1.1,y:-60},{scale:1.2,y:-70,duration:tShot7-tShot6,ease:'power1.inOut'},tShot6);
tl.fromTo('#tOne',{opacity:0,x:-50},{opacity:1,x:0,duration:.2,ease:E},${w(2,1)});tl.set('#tOne',{x:0},0);
pivot('#cs','.arR',-60,${w(2,0)}+.2,.3);tiltH('#cs',-4,${w(2,3)},.3);
// SHOT 7: catch + twist on fireworks
tl.set('#sh7',{opacity:1},tShot7).set('#sh7',{opacity:0},D);
tl.fromTo('#sh7 .ph',{scale:1},{scale:1.14,duration:D-tShot7,ease:'none'},tShot7);
tl.fromTo('#ga',{opacity:0,y:40},{opacity:1,y:0,duration:.3,ease:E},tShot7);tl.fromTo('#gs',{opacity:0,y:40},{opacity:1,y:0,duration:.3,ease:E},tShot7+.05);
tl.fromTo('#tpC',{opacity:0,y:-60,rotation:-9},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)'},tCatch);
tl.fromTo('#tpT',{opacity:0,y:-60,rotation:9},{opacity:1,y:0,rotation:3,duration:.28,ease:'back.out(1.6)'},tTwist);
idle('#ga',0,tShot7,D);idle('#gs',1,tShot7,D);flap('#gs','A',tShot7,D);face('#ga','N',tShot7);face('#gs','N',tShot7);
pivot('#gs','.arR',-50,${w(2,12)}-.1,.35);tiltH('#ga',-5,${w(2,12)}+.2,.4);face('#ga','C',${w(2,12)});
${CAPJS}
AnimeFinish.twos(tl,['.tag','.big','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [{ t: 0, fx: 'pop', g: 1 }, { t: 0.3, fx: 'shutter', g: .5 }, { t: tGone, fx: 'paper-tap', g: .5 }, { t: tShot2 - .2, fx: 'whoosh', g: .5 }, { t: t31, fx: 'pop', g: .6 }, { t: tTwo, fx: 'pop', g: .6 }, { t: tShot4 - .28, fx: 'whoosh', g: .8 }, { t: tLater + .4, fx: 'pop', g: .6 }, { t: t18 + .4, fx: 'paper-tap', g: .6 }, { t: tShot5, fx: 'paper-tap', g: .5 }, { t: tCatch, fx: 'pop', g: .6 }, { t: tTwist, fx: 'pop', g: .6 }];
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D);
