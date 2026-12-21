import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
import { tile, row, pair, jar, PTCSS } from '../common/pt.mjs';
const T = timing('s2', 21.35, 77.25), D = T.D, w = T.w;
const C = captions(T, [
 [4,'Imagine your visa gives you',0,4],[4,'20 gold tokens every week.',5,9],[4,'One token is one hour',10,14],[4,'of work. That is it.',15,19],[4,'20 tokens in term time.',20,24],[4,'In the holidays, the jar opens',25,30],[4,'and you can work full time.',31,36],
 [5,'10 tokens. If my course',0,3],[5,'is below degree level',4,8],[6,'Yes, 10. And if your visa',0,5],[6,'says no work, then zero tokens.',6,11],[6,'Always read your own visa first.',12,17],
 [7,'Now, each token is worth money.',0,5],[7,'The job decides how much.',6,10],[7,'The law says no less than',11,16],[7,'£12.71 for a token',17,21],[7,'at 21 and over,',22,25],[7,'so 20 tokens is at least',26,31],[7,'£254 a week.',32,34],
 [8,'So, a better job means',0,4],[8,'bigger coins, not more coins.',5,9],[9,'Exactly right Alfie.',0,2],[9,'Here is a real week.',3,7],[9,'4 hours on Monday,',8,11],[9,'4 on Wednesday,',12,14],[9,'12 on Saturday.',15,17],[9,'That is 20 tokens.',18,21],[9,'The jar is full. Stop.',22,26],[9,'The jar resets every week.',27,31],
 [10,'And if I work 22 one week?',0,5],[11,'Then you went over the jar.',0,5],[11,'Do not do that in term time.',6,12],[11,'Count your hours every single week.',13,18]]);
const g = (l, k, e) => w(l, k, e);
const B = [0, g(4,10)-.05, g(4,17)-.05, g(4,25)-.05, g(5,0)-.05, g(6,0)-.05, g(6,9)-.05, g(7,0)-.05, g(7,11)-.05, g(7,17)-.05, g(8,0)-.05, g(9,0)-.05, g(9,8)-.05, g(9,22)-.05, g(10,0)-.05, g(11,0)-.05, D];
const ids = ['s01','s02','s03','s04','p05','p06','s07','s08','s09','s10','p11','p12','s13','s14','p15','s16'];
const sc = (id, t0, t1, tx = 1) => `tl.set('#${id}',{opacity:1},${t0}).set('#${id}',{opacity:0},${t1});`;
const bgp = (x = '', o = .6) => `<div class="ph"><img src="assets/fw_col.jpg" style="${x}"/></div><div class="ov" style="background:rgba(20,33,61,${o})"></div><div class="dots"></div>`;
const bgc = bgp('transform:scaleX(-1) scale(1.1)', .5);
const css = `${FIGCSS}${PTCSS}.jar.sm{transform:scale(.62);transform-origin:0 0}`;
const dayc = (id, x, y, name, h) => `<div class="day" id="${id}" style="left:${x}px;top:${y}px">${name}<i>${h}</i><span style="font:400 26px 'Anton';color:#14213D">HOURS</span></div>`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="s01">${bgp()}${jar('j1', 140, 170)}${row('20TOKENS', 520, 90, 120, 90, 0, 'tile r28 t1')}<div class="tag sf" id="a1" style="left:560px;top:330px;font-size:54px;transform:rotate(3deg)">1 TOKEN = 1 HOUR</div></div>
 <div class="shot" id="s02">${bgp('transform:scaleX(-1)', .66)}${jar('j2', 120, 190)}${row('1TOKEN', 500, 120, 130, 100, 1, 'tile r28 t2')}${row('=1HR', 560, 330, 130, 100, 3, 'tile r28 t2b')}</div>
 <div class="shot" id="s03">${bgp('', .7)}<div class="card" id="gov" style="left:70px;top:140px;width:700px"><div class="h">GOV.UK · STUDENT VISA · WORK</div>Students can work <hl>20 hours per week during term-time</hl> at degree level, and <hl>full-time employment permitted outside of term-time</hl>.</div>
   <div class="jar sm" id="j3" style="left:850px;top:150px">${jar('j3i', 0, 0).replace('class="jar"', 'class="jar" style="left:0;top:0"').replace(/^<div class="jar" id="j3i"[^>]*>/, m => m)}</div>
   <div class="tag red" id="a3" style="left:90px;top:470px;font-size:56px;transform:rotate(-3deg)">TERM TIME: 20 HOURS</div></div>
 <div class="shot" id="s04">${bgc}<div class="sun" id="sun" style="left:960px;top:60px"></div><div class="tag sf" id="a4" style="left:120px;top:140px;font-size:70px;transform:rotate(-3deg)">HOLIDAYS = FULL-TIME</div>${jar('j4', 90, 240, 0).replace('<div class="jl">', '<div class="jl" style="display:none">')}<div class="tag teal" id="a4b" style="left:130px;top:300px;font-size:52px;transform:rotate(2deg)">THE JAR OPENS</div></div>
 <div class="shot" id="p05">${pair('A')}<div class="tag sf" id="a5" style="left:90px;top:50px;font-size:54px;transform:rotate(-3deg)">BELOW DEGREE: 10?</div></div>
 <div class="shot" id="p06">${pair('B')}<div class="tag teal" id="a6" style="left:760px;top:50px;font-size:56px;transform:rotate(3deg)">YES, 10 TOKENS</div></div>
 <div class="shot" id="s07">${bgp('', .72)}<div class="big" id="z0" style="left:380px;top:60px;font-size:420px;color:#D1495B">0</div><div class="tag navy" id="a7" style="left:640px;top:140px;font-size:60px;transform:rotate(3deg)">NO WORK = 0 TOKENS</div><div class="tape" id="tp7" style="left:260px;top:470px;background:#D1495B;color:#F4EDE1;font-size:64px">READ YOUR VISA FIRST</div></div>
 <div class="shot" id="s08">${bgp('', .7)}<div class="rim" id="r8a" style="left:80px;top:90px;width:520px;height:340px;transform:rotate(-3deg)"><img src="assets/note20.jpg"/></div><div class="rim" id="r8b" style="left:660px;top:140px;width:520px;height:340px;transform:rotate(3deg)"><img src="assets/laptop.jpg"/></div><div class="tag sf" id="a8" style="left:340px;top:500px;font-size:60px;transform:rotate(-2deg)">THE JOB DECIDES</div></div>
 <div class="shot" id="s09">${bgp('transform:scaleX(-1)', .66)}${row('THELAW', 80, 80, 130, 100, 2, 'tile r28 t9')}<div class="tag sf" id="a9" style="left:90px;top:300px;font-size:62px;transform:rotate(-2deg)">MINIMUM PER TOKEN</div><div class="tag navy" id="a9b" style="left:130px;top:420px;font-size:52px;transform:rotate(2deg)">AGE 21 AND OVER</div></div>
 <div class="shot" id="s10">${bgp('', .66)}${row('£12.71', 60, 70, 140, 110, 3, 'tile r28 t10')}<div class="tag navy" id="a10" style="left:240px;top:320px;font-size:70px;transform:rotate(-2deg)">x 20 TOKENS =</div>${row('£254', 300, 420, 170, 130, 1, 'tile r28 t10b')}<div class="tag teal" id="a10b" style="left:900px;top:480px;font-size:56px;transform:rotate(3deg)">A WEEK</div></div>
 <div class="shot" id="p11">${pair('C')}<div class="tag sf" id="a11" style="left:90px;top:50px;font-size:54px;transform:rotate(-3deg)">BIGGER COINS</div><div class="tag red" id="a11b" style="left:700px;top:50px;font-size:54px;transform:rotate(3deg)">NOT MORE COINS</div></div>
 <div class="shot" id="p12">${pair('D')}<div class="tag teal" id="a12" style="left:430px;top:50px;font-size:58px;transform:rotate(-2deg)">A REAL WEEK</div></div>
 <div class="shot" id="s13">${bgc}${dayc('d1', 120, 150, 'MON', 4)}${dayc('d2', 330, 150, 'WED', 4)}${dayc('d3', 540, 150, 'SAT', 12)}<div class="tag navy" id="a13" style="left:130px;top:420px;font-size:70px;transform:rotate(-2deg)">4 + 4 + 12 = 20 TOKENS</div></div>
 <div class="shot" id="s14">${bgp('', .66)}${jar('j14', 120, 170)}<div class="stamp" id="st14" style="left:520px;top:200px;font-size:110px">JAR FULL</div><div class="tag teal" id="a14" style="left:520px;top:400px;font-size:56px;transform:rotate(2deg)">RESETS EVERY WEEK</div></div>
 <div class="shot" id="p15">${pair('E')}<div class="tag sf" id="a15" style="left:500px;top:50px;font-size:70px;transform:rotate(-2deg)">22 HOURS?</div></div>
 <div class="shot" id="s16">${bgp('', .68)}${jar('j16', 130, 170)}<div class="tape" id="tp16" style="left:520px;top:180px;background:#D1495B;color:#F4EDE1;font-size:64px">OVER THE JAR</div><div class="tag sf" id="a16" style="left:520px;top:330px;font-size:56px;transform:rotate(2deg)">NOT IN TERM TIME</div><div class="tag navy" id="a16b" style="left:560px;top:430px;font-size:56px;transform:rotate(-2deg)">COUNT YOUR HOURS</div></div>
 ${C.html}${BADGE}<div class="flash" id="flash"></div><div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const B=${JSON.stringify(B)},IDS=${JSON.stringify(ids)};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}
const pop=(q,t,r)=>tl.fromTo(q,{opacity:0,scale:1.9,rotation:r-10},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},t);
const fl=t=>tl.fromTo('#flash',{opacity:.8},{opacity:0,duration:.16,immediateRender:false},t);
const tiles=(q,t,st)=>document.querySelectorAll(q).forEach((e,i)=>tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},t+i*st));
const show=(q,t,y)=>tl.fromTo(q,{opacity:0,y:y||50,scale:.92},{opacity:1,y:0,scale:1,duration:.25,ease:E,immediateRender:false},t);
const coins=(j,n,t,st)=>{const c=document.querySelectorAll('#'+j+' .coin');for(let i=0;i<n&&i<c.length;i++)tl.fromTo(c[i],{opacity:0,y:-420},{opacity:1,y:0,duration:.28,ease:'bounce.out',immediateRender:false},t+i*st)};
const full=(j,n,t)=>{const c=document.querySelectorAll('#'+j+' .coin');for(let i=0;i<n&&i<c.length;i++)tl.set(c[i],{opacity:1},t)};
IDS.forEach((id,i)=>{tl.set('#'+id,{opacity:1},B[i]).set('#'+id,{opacity:0},B[i+1]);const p='#'+id+' .ph';if(document.querySelector(p))tl.fromTo(p,{scale:i%2?1.1:1},{scale:i%2?1:1.1,duration:B[i+1]-B[i],ease:'none'},B[i]);if(i)fl(B[i])});
const puppets=(p,i,sp,fa,fs)=>{const t0=B[i],t1=B[i+1],d=t1-t0;
 tl.fromTo('#'+p+'far',{x:0},{x:-14,duration:d,ease:'none'},t0);tl.fromTo('#'+p+'near',{x:0},{x:-26,duration:d,ease:'none'},t0);
 document.querySelectorAll('.win.w'+p).forEach((e,k)=>tl.set(e,{opacity:.35+H(k,2)*.65},t0));
 tl.fromTo('#'+p+'a',{opacity:0,x:-60},{opacity:1,x:0,duration:.25,ease:E,immediateRender:false},t0);tl.fromTo('#'+p+'s',{opacity:0,x:60},{opacity:1,x:0,duration:.25,ease:E,immediateRender:false},t0);
 idle('#'+p+'a',0,t0,t1);idle('#'+p+'s',1,t0,t1);flap('#'+p+(sp==='S'?'a':'s'),sp,t0,t1);face('#'+p+'a',fa,t0);face('#'+p+'s',fs,t0);
 tl.set('#st'+p,{transformOrigin:(sp==='S'?'250px':'1000px')+' 330px'},t0);tl.fromTo('#st'+p,{scale:1.04},{scale:1.13,duration:d,ease:'none'},t0)};
// 1 jar fills
tiles('#s01 .t1',0,.05);coins('j1',20,${g(4,5)},.3);pop('#a1',${g(4,10)}-.2,3);
// 2
tiles('#s02 .t2',B[1],.06);tiles('#s02 .t2b',${g(4,13)},.06);full('j2',20,B[1]);
// 3 GOV card
show('#gov',B[2],60);tl.to('#gov hl',{backgroundColor:'#F2A541',duration:.01},B[2]);pop('#a3',${g(4,20)},-3);show('#j3',B[2]+.2,40);document.querySelectorAll('#j3 .coin').forEach(c=>tl.set(c,{opacity:1},B[2]+.3));
// 4 holidays
tl.fromTo('#sun',{opacity:0,scale:.3,rotation:-60},{opacity:1,scale:1,rotation:0,duration:.4,ease:'back.out(2)',immediateRender:false},B[3]);pop('#a4',B[3]+.1,-3);tl.to('#sun',{rotation:40,duration:B[4]-B[3],ease:'none'},B[3]);
tl.fromTo('#j4',{opacity:0,y:80},{opacity:1,y:0,duration:.3,ease:E,immediateRender:false},B[3]+.25);tl.to('#j4 .lid',{y:-60,rotation:-18,transformOrigin:'50% 50%',duration:.35,ease:'back.out(2)'},${g(4,29)});pop('#a4b',${g(4,29)},2);
// 5,6 puppets
puppets('A',4,'S','C','N');pop('#a5',${g(5,3)},-3);pivot('#Aa','.arL',130,${g(5,0)}+.1,.3);
puppets('B',5,'A','N','N');pop('#a6',${g(6,0)}+.1,3);tiltH('#Bs',-4,B[5]+.3,.3);
// 7 zero
tl.fromTo('#z0',{opacity:0,scale:2.4,rotation:-10},{opacity:1,scale:1,rotation:-3,duration:.25,ease:'power4.out',immediateRender:false},B[6]);pop('#a7',B[6]+.3,3);tl.fromTo('#tp7',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)',immediateRender:false},${g(6,12)});
// 8 money photos
show('#r8a',B[7]+.1,-60);show('#r8b',${g(7,3)},60);pop('#a8',${g(7,7)},-2);
// 9 law
tiles('#s09 .t9',B[8],.06);pop('#a9',${g(7,13)},-2);pop('#a9b',${g(7,22)},2);
// 10 maths
tiles('#s10 .t10',B[9],.06);pop('#a10',${g(7,26)},-2);tiles('#s10 .t10b',${g(7,32)},.08);pop('#a10b',${g(7,32)}+.3,3);
// 11 puppets
puppets('C',10,'S','T','N');pop('#a11',${g(8,4)},-3);pop('#a11b',${g(8,7)},3);
// 12
puppets('D',11,'A','N','N');pop('#a12',B[11]+.5,-2);pivot('#Ds','.arR',-50,${g(9,3)},.3);
// 13 week
show('#d1',${g(9,8)},60);show('#d2',${g(9,12)},60);show('#d3',${g(9,15)},60);pop('#a13',${g(9,19)},-2);
// 14 full jar
full('j14',20,B[13]);tl.fromTo('#st14',{opacity:0,scale:2.2,rotation:-12},{opacity:1,scale:1,rotation:-5,duration:.22,ease:'power4.out',immediateRender:false},${g(9,24)});pop('#a14',${g(9,28)},2);
// 15
puppets('E',14,'S','S','N');pop('#a15',${g(10,4)},-2);
// 16 overflow
full('j16',20,B[15]);tl.fromTo('#j16',{rotation:0},{rotation:-4,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},${g(11,2)});
['#j16 .coin'].forEach(()=>{for(let i=0;i<3;i++)tl.fromTo('#s16',{},{},0)});
tl.fromTo('#tp16',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)',immediateRender:false},${g(11,3)});pop('#a16',${g(11,6)},2);pop('#a16b',${g(11,13)},-2);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'pop',g:1},{t:g(4,5),fx:'pop',g:.6},{t:B[2],fx:'paper-tap',g:.6},{t:B[3],fx:'whoosh',g:.6},{t:B[6],fx:'pop',g:.8},{t:g(7,32),fx:'pop',g:.8},{t:g(9,24),fx:'pop',g:.8},{t:g(11,3),fx:'pop',g:.8}]));
console.log('D', D, B.map(x=>+x.toFixed(1)).join(' '));
