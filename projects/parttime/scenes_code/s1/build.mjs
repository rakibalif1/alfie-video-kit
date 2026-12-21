import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
import { row, pair, bgd, photo, PTCSS } from '../common/pt.mjs';
const T = timing('s1', 0, 21.35), D = T.D, w = T.w;
const C = captions(T, [[0,'How much money can',0,3],[0,'a student really make',4,7],[0,'in the UK?',8,10],[0,'Real numbers.',11,12],[0,'Seven jobs,',13,14],[0,'from about 1,100 pounds',15,19],[0,'a month to about 1,300',20,25],
 [1,'One job on almost',0,3],[1,'every list is not',4,7],[1,'even allowed on your visa.',8,12],[1,'I will show you which.',13,17],[1,'Stay to the end.',18,21],
 [2,'Sam, explain it',0,2],[2,'like I am 5,',3,6],[2,'I want to get this right.',7,12],[3,'Deal, Alfie.',0,1],[3,'Easy words,',2,3],[3,'real examples.',4,5]]);
const B = [0, w(0,8)-.1, w(0,11)-.1, w(0,15)-.05, w(0,22)-.05, w(1,0)-.05, w(1,10)-.05, w(2,0)-.05, w(3,0)-.05, D];
const ids = ['h1','h2','h3','h4','h5','h6','h7','h8','h9'];
const css = `${FIGCSS}${PTCSS}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="h1">${pair('A')}${row('HOW MUCH?', 70, 30, 120, 96, 0, 'tile r28 h1t')}</div>
 <div class="shot" id="h2">${photo('campus.jpg', .35)}<div class="dots"></div><div class="tag sf" id="a2" style="left:60px;top:60px;font-size:64px;transform:rotate(-3deg)">A STUDENT IN THE UK</div></div>
 <div class="shot" id="h3">${photo('bar.jpg', .5)}<div class="dots"></div><div class="tag sf" id="a3" style="left:60px;top:50px;font-size:54px;transform:rotate(-3deg)">REAL NUMBERS</div>${row('7JOBS', 330, 340, 190, 150, 2, 'tile r28 j7')}</div>
 <div class="shot" id="h4">${photo('pounds.jpg', .45)}<div class="dots"></div>${row('£1,100', 60, 60, 150, 120, 3, 'tile r28 a1')}<div class="tag teal" id="a4" style="left:880px;top:280px;font-size:62px;transform:rotate(4deg)">A MONTH</div></div>
 <div class="shot" id="h5">${photo('pounds.jpg', .6, 'transform:scaleX(-1)')}<div class="dots"></div><div class="tag navy" id="a5" style="left:560px;top:90px;font-size:58px;transform:rotate(-3deg)">TO</div>${row('£1,300', 300, 260, 150, 120, 1, 'tile r28 a2')}</div>
 <div class="shot" id="h6">${pair('B')}<div class="tape" id="tpN" style="left:150px;top:40px;font-size:76px;background:#D1495B;color:#F4EDE1;transform:rotate(-3deg)">1 JOB IS NOT ALLOWED</div><div class="tag sf" id="a6" style="left:470px;top:150px;font-size:50px;transform:rotate(3deg)">ON YOUR VISA</div></div>
 <div class="shot" id="h7">${photo('campus.jpg', .6, 'transform:scaleX(-1)')}<div class="dots"></div><div class="tag navy" id="a7" style="left:380px;top:80px;font-size:84px;transform:rotate(-2deg)">STAY TO THE END</div><div class="tag sf" id="a7b" style="left:420px;top:230px;font-size:56px;transform:rotate(2deg)">I WILL SHOW YOU WHICH</div></div>
 <div class="shot" id="h8">${pair('C')}<div class="tag sf" id="a8" style="left:420px;top:50px;font-size:62px;transform:rotate(-3deg)">LIKE I AM 5</div></div>
 <div class="shot" id="h9">${pair('D')}<div class="tag teal" id="a9" style="left:130px;top:50px;font-size:54px;transform:rotate(-3deg)">EASY WORDS</div><div class="tag sf" id="a9b" style="left:760px;top:50px;font-size:54px;transform:rotate(3deg)">REAL EXAMPLES</div></div>
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const B=${JSON.stringify(B)},IDS=${JSON.stringify(ids)};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const pop=(q,t,r)=>tl.fromTo(q,{opacity:0,scale:1.9,rotation:r-10},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},t);
const tiles=(q,t,st)=>document.querySelectorAll(q).forEach((e,i)=>tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},t+i*st));
IDS.forEach((id,i)=>{tl.set('#'+id,{opacity:1},B[i]).set('#'+id,{opacity:0},B[i+1]);const p='#'+id+' .ph';if(document.querySelector(p))tl.fromTo(p,{scale:i%2?1.12:1},{scale:i%2?1:1.12,duration:B[i+1]-B[i],ease:'none'},B[i]);if(i)tl.fromTo('#'+id,{scale:1.05},{scale:1,duration:.18,ease:'power3.out',immediateRender:false},B[i])});
const puppets=(p,i,sp,fa,fs)=>{const t0=B[i],t1=B[i+1],d=t1-t0;
 tl.fromTo('#'+p+'far',{x:0},{x:-14,duration:d,ease:'none'},t0);tl.fromTo('#'+p+'near',{x:0},{x:-26,duration:d,ease:'none'},t0);
 document.querySelectorAll('.win.w'+p).forEach((e,k)=>tl.set(e,{opacity:.35+H(k,2)*.65},t0));
 tl.set('#'+p+'a,#'+p+'s',{opacity:1},t0);if(i>0){tl.fromTo('#'+p+'a',{x:-60},{x:0,duration:.25,ease:E,immediateRender:false},t0);tl.fromTo('#'+p+'s',{x:60},{x:0,duration:.25,ease:E,immediateRender:false},t0)}
 idle('#'+p+'a',0,t0,t1);idle('#'+p+'s',1,t0,t1);flap('#'+p+(sp==='S'?'a':'s'),sp,t0,t1);face('#'+p+'a',fa,t0);face('#'+p+'s',fs,t0);
 tl.set('#st'+p,{transformOrigin:(sp==='S'?'250px':'1000px')+' 330px'},t0);tl.fromTo('#st'+p,{scale:1.04},{scale:1.13,duration:d,ease:'none'},t0)};
// 1 Sam serious
document.querySelectorAll('#h1 .h1t').forEach((e,i)=>tl.fromTo(e,{opacity:1,scale:1.3,y:-18},{opacity:1,scale:1,y:0,duration:.22,ease:'power4.out'},i*.04));
puppets('A',0,'A','N','N');face('#As','N',0);
pop('#a2',B[1]+.15,-3);
pop('#a3',B[2]+.1,-3);tiles('#h3 .j7',${w(0,13)},.08);
tiles('#h4 .a1',B[3]+.05,.07);pop('#a4',${w(0,21)},4);
pop('#a5',B[4]+.1,-3);tiles('#h5 .a2',${w(0,24)},.07);
puppets('B',5,'A','N','N');tl.fromTo('#tpN',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)',immediateRender:false},B[5]+.1);pop('#a6',${w(1,6)},3);
pop('#a7',B[6]+.1,-2);pop('#a7b',${w(1,13)},2);
puppets('C',7,'S','H','N');pop('#a8',${w(2,3)},-3);pivot('#Ca','.arL',140,${w(2,1)},.3);
puppets('D',8,'A','H','N');pop('#a9',${w(3,2)},-3);pop('#a9b',${w(3,4)},3);tiltH('#Ds',-4,${w(3,0)},.3);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'pop',g:1},{t:w(0,13),fx:'pop',g:.8},{t:B[3],fx:'whoosh',g:.5},{t:B[5]+.1,fx:'pop',g:.8},{t:B[7],fx:'paper-tap',g:.5},{t:w(3,2),fx:'pop',g:.5}]));
console.log('D', D, B.map(x=>+x.toFixed(1)).join(' '));
