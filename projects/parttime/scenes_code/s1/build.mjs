import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
import { tile, row, pair, PTCSS } from '../common/pt.mjs';
const T = timing('s1', 0, 21.35), D = T.D, w = T.w;
const C = captions(T, [[0,'How much money can',0,3],[0,'a student really make',4,7],[0,'in the UK?',8,10],[0,'Real numbers.',11,12],[0,'Seven jobs,',13,14],[0,'from about 1,100 pounds',15,19],[0,'a month to about 1,300',20,25],
 [1,'One job on almost',0,3],[1,'every list is not',4,7],[1,'even allowed on your visa.',8,12],[1,'I will show you which.',13,17],[1,'Stay to the end.',18,21],
 [2,'Sam, explain it',0,2],[2,'like I am 5,',3,6],[2,'I want to get this right.',7,12],[3,'Deal, Alfie.',0,1],[3,'Easy words,',2,3],[3,'real examples.',4,5]]);
const t1 = w(0,16)-.1, t2 = w(1,0)-.05, t3 = w(2,0)-.05, t4 = w(3,0)-.05;
const css = `${FIGCSS}${PTCSS}`;
const ph = (id, extra = '', ov = .58) => `<div class="ph"><img src="assets/fw_col.jpg" style="${extra}"/></div><div class="ov" style="background:rgba(20,33,61,${ov})"></div><div class="dots"></div>`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="sh1">${ph()}${row('HOW MUCH?', 70, 50, 120, 96, 0, 'tile r28 h1')}<div class="tag sf" id="tR" style="left:80px;top:230px;font-size:50px;transform:rotate(-3deg)">REAL NUMBERS</div>
   ${row('7JOBS', 300, 380, 190, 150, 2, 'tile r28 j7')}</div>
 <div class="shot" id="sh2">${ph('transform:scaleX(-1)', .66)}${row('£1,100', 60, 70, 150, 120, 3, 'tile r28 a1')}<div class="tag teal" id="tM" style="left:880px;top:90px;font-size:58px;transform:rotate(4deg)">A MONTH</div>
   <div class="tag navy" id="tTo" style="left:560px;top:290px;font-size:54px;transform:rotate(-3deg)">TO</div>${row('£1,300', 470, 400, 150, 120, 1, 'tile r28 a2')}</div>
 <div class="shot" id="sh3">${ph('', .72)}<div class="tape" id="tpN" style="left:150px;top:200px;font-size:80px;background:#D1495B;color:#F4EDE1;transform:rotate(-4deg)">1 JOB IS NOT ALLOWED</div>
   <div class="tag sf" id="tV" style="left:330px;top:420px;font-size:56px;transform:rotate(3deg)">ON YOUR VISA</div><div class="tag navy" id="tSt" style="left:420px;top:520px;font-size:50px;transform:rotate(-2deg)">STAY TO THE END</div></div>
 <div class="shot" id="sh4">${pair('A')}<div class="tag sf" id="tL" style="left:420px;top:50px;font-size:62px;transform:rotate(-3deg)">LIKE I AM 5</div></div>
 <div class="shot" id="sh5">${pair('B')}<div class="tag teal" id="tE" style="left:130px;top:50px;font-size:54px;transform:rotate(-3deg)">EASY WORDS</div><div class="tag sf" id="tX" style="left:760px;top:50px;font-size:54px;transform:rotate(3deg)">REAL EXAMPLES</div></div>
 ${C.html}${BADGE}<div class="flash" id="flash"></div><div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const pop=(q,t,r)=>tl.fromTo(q,{opacity:0,scale:1.9,rotation:r-10},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)'},t);
const flashAt=t=>tl.fromTo('#flash',{opacity:.85},{opacity:0,duration:.18,immediateRender:false},t);
const tiles=(q,t,st)=>document.querySelectorAll(q).forEach((e,i)=>tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)'},t+i*st));
// SHOT 1: first frame already has HOW MUCH? tiles
tl.set('#sh1',{opacity:1},0).set('#sh1',{opacity:0},${t1});tl.fromTo('#sh1 .ph',{scale:1},{scale:1.1,duration:${t1},ease:'none'},0);
document.querySelectorAll('#sh1 .h1').forEach((e,i)=>tl.fromTo(e,{opacity:1,scale:1.3,y:-18},{opacity:1,scale:1,y:0,duration:.22,ease:'power4.out'},i*.04));
pop('#tR',${w(0,11)},-3);tiles('#sh1 .j7',${w(0,13)},.08);flashAt(${w(0,13)});
// SHOT 2
tl.set('#sh2',{opacity:1},${t1}).set('#sh2',{opacity:0},${t2});tl.fromTo('#sh2 .ph',{scale:1.08},{scale:1,duration:${t2 - t1},ease:'none'},${t1});flashAt(${t1});
tiles('#sh2 .a1',${w(0,17)},.07);pop('#tM',${w(0,21)},4);pop('#tTo',${w(0,22)},-3);tiles('#sh2 .a2',${w(0,24)},.07);
// SHOT 3
tl.set('#sh3',{opacity:1},${t2}).set('#sh3',{opacity:0},${t3});tl.fromTo('#sh3 .ph',{scale:1},{scale:1.12,duration:${t3 - t2},ease:'none'},${t2});flashAt(${t2});
tl.fromTo('#tpN',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-4,duration:.28,ease:'back.out(1.6)'},${t2}+.1);pop('#tV',${w(1,6)},3);pop('#tSt',${w(1,18)},-2);
// SHOT 4: Alfie
tl.set('#sh4',{opacity:1},${t3}).set('#sh4',{opacity:0},${t4});
tl.fromTo('#Afar',{x:0},{x:-14,duration:${t4 - t3},ease:'none'},${t3});tl.fromTo('#Anear',{x:0},{x:-26,duration:${t4 - t3},ease:'none'},${t3});
document.querySelectorAll('.win.wA').forEach((e,i)=>tl.set(e,{opacity:.35+H(i,1)*.65},${t3}));
tl.fromTo('#Aa',{opacity:0,x:-60},{opacity:1,x:0,duration:.25,ease:E},${t3}-.02);tl.fromTo('#As',{opacity:0,x:60},{opacity:1,x:0,duration:.25,ease:E},${t3});
idle('#Aa',0,${t3},${t4});idle('#As',1,${t3},${t4});flap('#Aa','S',${t3},${t4});face('#Aa','H',${t3}+.1);face('#As','N',${t3});
tl.fromTo('#stA',{scale:1,transformOrigin:'250px 330px'},{scale:1.1,duration:${t4 - t3},ease:'none'},${t3});
pop('#tL',${w(2,3)},-3);pivot('#Aa','.arL',140,${w(2,1)},.3);
// SHOT 5: Sam
tl.set('#sh5',{opacity:1},${t4}).set('#sh5',{opacity:0},D);
tl.fromTo('#Bfar',{x:0},{x:-14,duration:D-${t4},ease:'none'},${t4});tl.fromTo('#Bnear',{x:0},{x:-26,duration:D-${t4},ease:'none'},${t4});
document.querySelectorAll('.win.wB').forEach((e,i)=>tl.set(e,{opacity:.35+H(i,2)*.65},${t4}));
tl.set('#Ba,#Bs',{opacity:1},${t4});idle('#Ba',0,${t4},D);idle('#Bs',1,${t4},D);flap('#Bs','A',${t4},D);face('#Ba','H',${t4});face('#Bs','N',${t4});
tl.set('#stB',{transformOrigin:'1000px 330px'},${t4});tl.fromTo('#stB',{scale:1.05},{scale:1.15,duration:D-${t4},ease:'none'},${t4});
pop('#tE',${w(3,2)},-3);pop('#tX',${w(3,4)},3);tiltH('#Bs',-4,${w(3,0)},.3);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'pop',g:1},{t:w(0,13),fx:'pop',g:.8},{t:t1,fx:'whoosh',g:.5},{t:w(0,24),fx:'pop',g:.6},{t:w(1,6),fx:'pop',g:.8},{t:t3,fx:'paper-tap',g:.5},{t:w(3,2),fx:'pop',g:.5}]));
console.log('D', D);
