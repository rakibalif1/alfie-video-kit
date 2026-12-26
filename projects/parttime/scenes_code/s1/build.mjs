import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s1', WN.s1[0], WN.s1[1]), D = T.D, w = T.w;
const K = D / 21.16;
const C = captions(T, [[0,'How much money can',0,3],[0,'a student really make',4,7],[0,'in the UK?',8,10],[0,'Real numbers.',11,12],[0,'Seven jobs,',13,14],[0,'from about 1,100 pounds',15,19],[0,'a month to about 1,300',20,25],
 [1,'One job on almost',0,3],[1,'every list is not',4,7],[1,'even allowed on your visa.',8,12],[1,'I will show you which.',13,17],[1,'Stay to the end.',18,21],
 [2,'Wait, which job',0,2],[2,'is not allowed?',3,5],[2,'Tell me.',6,7],[3,'Stay to the end, Alfie.',0,4],[3,'But first, the pay.',5,8]]);
const photos = ['exeter.jpg','studwalk.jpg','pounds.jpg','bar.jpg','barista.jpg','oxford.jpg','mmu.jpg','warehouse.jpg','bigben.jpg','kitchen.jpg','deliv2.jpg','sains.jpg','jobc1.jpg'];
const ptimes0 = [0, 1.7, 3.2, 4.2, 5.4, 7.0, 8.8, 10.4, 12.2, 13.4, 14.6, 17.0, 18.8];
const ptimes = ptimes0.map(x => +(x * K).toFixed(2));
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 64px 'Anton';letter-spacing:3px;padding:6px 28px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', photos)}
 ${floaters('f1', 9, 3)}
 <div class="glass n" id="g1" style="left:360px;top:80px;font-size:56px">HOW MUCH MONEY?</div>
 <div class="glass s" id="g2" style="left:400px;top:80px;font-size:50px">REAL NUMBERS</div>
 ${row('7JOBS', 345, 190, 140, 110, 2, 'tile r28 j7')}
 ${row('£1,100', 330, 100, 120, 96, 3, 'tile r28 a1')}<div class="glass t" id="g3" style="left:700px;top:260px;font-size:48px">A MONTH</div>
 <div class="glass n" id="g4" style="left:540px;top:250px;font-size:46px">TO</div>${row('£1,300', 330, 310, 120, 96, 1, 'tile r28 a2')}
 <div class="glass s" id="g5" style="left:350px;top:80px;font-size:46px">1 JOB ON ALMOST EVERY LIST</div>
 <div class="tape" id="tp" style="left:330px;top:170px">1 JOB IS NOT ALLOWED</div>
 <div class="glass n" id="g6" style="left:390px;top:90px;font-size:50px">I WILL SHOW YOU WHICH</div>
 <div class="glass r" id="g7" style="left:400px;top:230px;font-size:62px">STAY TO THE END</div>
 <div class="glass s" id="g8" style="left:420px;top:90px;font-size:62px">BUT FIRST, THE PAY</div>
 ${pic('p1','library.jpg',350,330,230,150,-4)}${pic('p2','lecture.jpg',640,330,230,150,4)}${pic('p3','deliv1.jpg',350,340,150,200,-3)}${pic('p4','classroom.jpg',700,340,230,150,3)}${pic('p5','railpub.jpg',350,330,230,150,-3)}
 ${note('n1', 560, 330, 20)}${note('n2', 400, 300, 10)}${note('n3', 620, 400, 20)}${coin('c1', 420, 380)}${coin('c2', 520, 400)}${coin('c3', 620, 380)}
 ${fig('Aa', 'alif', 40, 120, .78, false)}${figF('As', 'samf', 960, 120, .78, true)}
 ${ticker('tk', '7 JOBS  ·  £1,100 - £1,300 A MONTH  ·  REAL PAY, REAL RULES')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const K=${K};const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,b0,r)=>{const b=b0*K;tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},b-.12)};
const tiles=(q,a,b0,st)=>{const b=b0*K;return document.querySelectorAll(q).forEach((e,i)=>{tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},a+i*st);tl.set(e,{opacity:0},b)})};
const sticker=(q,a,b0,r)=>{const b=b0*K;tl.fromTo(q,{opacity:0,scale:.3,rotation:r-30},{opacity:1,scale:1,rotation:r,duration:.3,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{y:-12,duration:.5,yoyo:true,repeat:Math.max(1,Math.floor((b-a)/.5)),ease:'sine.inOut'},a+.3);tl.set(q,{opacity:0},b)};
bgseq('bgA',0,D,${JSON.stringify(ptimes)});floatUp('f1',0,D);tick('tk',0,D);
// puppets: Alfie runs in from left, Sam walks in from right
tl.set('#Aa,#As',{opacity:1},0);
walkIn('#Aa',-330,0,0,1.5,true);walkIn('#As',330,0,0.2,2.0,false);
idle('#Aa',0,1.5,D);idle('#As',1,2,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
jump('#Aa',1.55,70);
// card beats
pop('#g1',0,3.1,-2);pop('#g2',3.2,4.2,2);tiles('.j7',4.25,5.4,.07);
tiles('.a1',5.45,8.8,.06);pop('#g3',6.7,8.8,3);pop('#g4',7.0,8.8,-2);tiles('.a2',7.6,8.8,.06);
pop('#g5',8.9,10.5,-2);tl.fromTo('#tp',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(1,6)});tl.set('#tp',{opacity:0},12.1);
pop('#g6',12.2,13.4,2);pop('#g7',13.5,14.6,-2);
pop('#g8',${w(3,5)},D,-2);
// stickers: money props + small photos every ~1.5-2 s
sticker('.mn.n1',2.0,3.4,-6);sticker('.cn.c1',5.5,6.3,0);sticker('.cn.c2',5.7,6.5,0);sticker('.cn.c3',5.9,6.7,0);
sticker('#p1',1.6,3.1,-4);sticker('#p2',9.0,10.4,4);sticker('#p3',10.6,12.0,-3);sticker('#p4',12.3,13.4,3);sticker('#p5',15.2,16.8,-3);sticker('.mn.n2',16.9,18.6,6);sticker('.mn.n3',18.0,20.4,-4);
// reactions
face('#Aa','S',${w(2,0)});pivot('#Aa','.arR',-140,${w(2,0)},.2);bounce('#Aa',${w(2,1)},4);point('#Aa',${w(2,1)},'.arL',1.0);
face('#Aa','N',${w(2,7)}+.4);pivot('#Aa','.arR',0,${w(2,7)}+.3,.3);
shrug('#As',${w(3,0)});face('#As','T',${w(3,0)});face('#As','N',${w(3,5)});nod('#As',${w(3,5)},2);
face('#Aa','C',${w(3,2)});
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'whoosh',g:.7},{t:1.55,fx:'pop',g:.7},{t:4.25,fx:'pop',g:.8},{t:5.45,fx:'pop',g:.6},{t:0,fx:'pop',g:.01},{t:w(1,6),fx:'pop',g:.9},{t:w(3,5),fx:'paper-tap',g:.5}]));
console.log('D', D);
