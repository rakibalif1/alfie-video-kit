import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
import { tile, row, pair, jar, bgd, photo, stack, counter, PTCSS, PTCSS2 } from '../common/pt.mjs';
const T = timing('s2', 21.35, 77.25), D = T.D, w = T.w;
const C = captions(T, [
 [4,'Imagine your visa gives you',0,4],[4,'20 gold tokens every week.',5,9],[4,'One token is one hour',10,14],[4,'of work. That is it.',15,19],[4,'20 tokens in term time.',20,24],[4,'In the holidays, the jar opens',25,30],[4,'and you can work full time.',31,36],
 [5,'10 tokens. If my course',0,3],[5,'is below degree level',4,8],[6,'Yes, 10. And if your visa',0,5],[6,'says no work, then zero tokens.',6,11],[6,'Always read your own visa first.',12,17],
 [7,'Now, each token is worth money.',0,5],[7,'The job decides how much.',6,10],[7,'The law says no less than',11,16],[7,'£12.71 for a token',17,21],[7,'at 21 and over,',22,25],[7,'so 20 tokens is at least',26,31],[7,'£254 a week.',32,34],
 [8,'So, a better job means',0,4],[8,'bigger coins, not more coins.',5,9],[9,'Exactly right Alfie.',0,2],[9,'Here is a real week.',3,7],[9,'4 hours on Monday,',8,11],[9,'4 on Wednesday,',12,14],[9,'12 on Saturday.',15,17],[9,'That is 20 tokens.',18,21],[9,'The jar is full. Stop.',22,26],[9,'The jar resets every week.',27,31],
 [10,'And if I work 22 one week?',0,5],[11,'Then you went over the jar.',0,5],[11,'Do not do that in term time.',6,12],[11,'Count your hours every single week.',13,18]]);
const g = (l, k, e) => w(l, k, e);
const B = [0, g(4,10)-.05, g(4,17)-.05, g(4,25)-.05, g(5,0)-.05, g(6,0)-.05, g(6,9)-.05, g(7,0)-.05, g(7,11)-.05, g(7,17)-.05, g(7,26)-.05, g(8,0)-.05, g(9,0)-.05, g(9,8)-.05, g(9,22)-.05, g(10,0)-.05, g(11,0)-.05, D];
const ids = ['s01','s02','s03','s04','p05','p06','s07','s08','s09','s10','s10b','p11','p12','s13','s14','p15','s16'];
const smj = (id, x, y, n) => `<div class="jar sm" id="${id}" style="left:${x}px;top:${y}px;z-index:10">${jar(id + 'i', 0, 0, n).replace(/^<div class="jar" id="[^"]*"/, '<div class="jar" style="left:0;top:0"')}</div>`;
const css = `${FIGCSS}${PTCSS}${PTCSS2}.jar.sm{transform:scale(.62);transform-origin:0 0}.jar.sm .jar{position:absolute}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot" id="s01">${bgd('Z')}${jar('j1', 150, 170)}${counter('c1', 560, 330)}${row('20TOKENS', 470, 60, 120, 90, 0, 'tile r28 t1')}<div class="tag sf" id="a1" style="left:600px;top:200px;font-size:54px;transform:rotate(3deg)">THIS WEEK</div></div>
 <div class="shot" id="s02">${bgd('Y')}${jar('j2', 150, 170, 20)}${counter('c2', 560, 330)}${row('1TOKEN', 470, 60, 130, 100, 1, 'tile r28 t2')}<div class="tag sf" id="a2" style="left:560px;top:480px;font-size:70px;transform:rotate(-2deg)">= 1 HOUR OF WORK</div></div>
 <div class="shot" id="s03">${bgd('X')}<div class="ov" style="background:rgba(20,33,61,.45)"></div><div class="card" id="gov" style="left:70px;top:120px;width:700px"><div class="h">GOV.UK · STUDENT VISA · WORK</div>Students can work <hl>20 hours per week during term-time</hl> at degree level, and <hl>full-time employment permitted outside of term-time</hl>.</div>
   ${smj('j3', 850, 140, 20)}<div class="tag red" id="a3" style="left:90px;top:440px;font-size:56px;transform:rotate(-3deg)">TERM TIME: 20 HOURS</div></div>
 <div class="shot" id="s04">${bgd('W')}<div class="sun" id="sun" style="left:960px;top:60px"></div>${jar('j4', 150, 240, 0).replace('<div class="jl">', '<div class="jl" style="display:none">')}<div class="tag sf" id="a4" style="left:120px;top:90px;font-size:70px;transform:rotate(-3deg)">HOLIDAYS = FULL-TIME</div><div class="tag teal" id="a4b" style="left:560px;top:330px;font-size:58px;transform:rotate(2deg)">THE JAR OPENS</div><div class="tag navy" id="a4c" style="left:560px;top:450px;font-size:50px;transform:rotate(-2deg)">NO 20 LIMIT</div></div>
 <div class="shot" id="p05">${pair('A')}${smj('j5', 545, 250, 10)}<div class="tag sf" id="a5" style="left:90px;top:50px;font-size:54px;transform:rotate(-3deg)">BELOW DEGREE: 10?</div></div>
 <div class="shot" id="p06">${pair('B')}${smj('j6', 545, 250, 10)}<div class="tag teal" id="a6" style="left:760px;top:50px;font-size:56px;transform:rotate(3deg)">YES, 10 TOKENS</div></div>
 <div class="shot" id="s07">${bgd('V')}${jar('j7', 150, 170, 0)}<div class="big" id="z0" style="left:560px;top:90px;font-size:300px;color:#D1495B">0/20</div><div class="tag navy" id="a7" style="left:560px;top:420px;font-size:58px;transform:rotate(3deg)">NO WORK = 0 TOKENS</div><div class="tape" id="tp7" style="left:480px;top:520px;background:#D1495B;color:#F4EDE1;font-size:58px">READ YOUR VISA FIRST</div></div>
 <div class="shot" id="s08">${photo('pounds.jpg', .4)}<div class="dots"></div><div class="tag sf" id="a8" style="left:70px;top:70px;font-size:70px;transform:rotate(-3deg)">EACH TOKEN = MONEY</div><div class="tag navy" id="a8b" style="left:110px;top:210px;font-size:62px;transform:rotate(2deg)">THE JOB DECIDES HOW MUCH</div></div>
 <div class="shot" id="s09">${bgd('U')}${row('THELAW', 80, 80, 130, 100, 2, 'tile r28 t9')}<div class="tag sf" id="a9" style="left:90px;top:300px;font-size:62px;transform:rotate(-2deg)">MINIMUM PER TOKEN</div><div class="tag navy" id="a9b" style="left:130px;top:420px;font-size:52px;transform:rotate(2deg)">AGE 21 AND OVER</div></div>
 <div class="shot" id="s10">${photo('pounds.jpg', .6, 'transform:scaleX(-1)')}<div class="dots"></div>${row('£12.71', 60, 70, 150, 120, 3, 'tile r28 t10')}<div class="tag navy" id="a10" style="left:300px;top:330px;font-size:64px;transform:rotate(-2deg)">AT LEAST, PER TOKEN</div></div>
 <div class="shot" id="s10b">${bgd('T')}<div class="ov" style="background:rgba(20,33,61,.3)"></div><div class="tag navy" id="a10c" style="left:90px;top:80px;font-size:74px;transform:rotate(-2deg)">20 TOKENS x £12.71 =</div>${row('£254', 300, 220, 190, 140, 1, 'tile r28 t10b')}<div class="tag teal" id="a10d" style="left:930px;top:400px;font-size:62px;transform:rotate(3deg)">A WEEK</div>${counter('c10', 90, 480)}</div>
 <div class="shot" id="p11">${pair('C')}<div class="tag sf" id="a11" style="left:90px;top:50px;font-size:54px;transform:rotate(-3deg)">BIGGER COINS</div><div class="tag red" id="a11b" style="left:700px;top:50px;font-size:54px;transform:rotate(3deg)">NOT MORE COINS</div></div>
 <div class="shot" id="p12">${pair('D')}<div class="tag teal" id="a12" style="left:430px;top:50px;font-size:58px;transform:rotate(-2deg)">A REAL WEEK</div></div>
 <div class="shot" id="s13">${bgd('S')}<div class="ov" style="background:rgba(20,33,61,.3)"></div>${stack("k1", 140, 110, 4, 'MON 4H')}${stack("k2", 460, 110, 4, 'WED 4H')}${stack("k3", 780, 110, 12, 'SAT 12H')}<div class="tag navy" id="a13" style="left:300px;top:20px;font-size:66px;transform:rotate(-2deg)">4 + 4 + 12 = 20 TOKENS</div></div>
 <div class="shot" id="s14">${bgd('R')}${jar('j14', 150, 170)}${counter('c14', 560, 330)}<div class="stamp" id="st14" style="left:560px;top:130px;font-size:110px">JAR FULL</div><div class="tag teal" id="a14" style="left:560px;top:480px;font-size:56px;transform:rotate(2deg)">RESETS EVERY WEEK</div></div>
 <div class="shot" id="p15">${pair('E')}<div class="tag sf" id="a15" style="left:500px;top:50px;font-size:70px;transform:rotate(-2deg)">22 HOURS?</div></div>
 <div class="shot" id="s16">${bgd('Q')}${jar('j16', 150, 170)}<b class="coin oc" style="left:470px;top:330px;width:60px;height:60px;line-height:50px;font-size:24px">1h</b><b class="coin oc" style="left:540px;top:430px;width:60px;height:60px;line-height:50px;font-size:24px">1h</b><div class="tape" id="tp16" style="left:620px;top:140px;background:#D1495B;color:#F4EDE1;font-size:64px">OVER THE JAR</div><div class="tag sf" id="a16" style="left:640px;top:290px;font-size:56px;transform:rotate(2deg)">NOT IN TERM TIME</div><div class="tag navy" id="a16b" style="left:660px;top:400px;font-size:56px;transform:rotate(-2deg)">COUNT YOUR HOURS</div></div>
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
const show=(q,t,y)=>tl.fromTo(q,{opacity:0,y:y||50,scale:.92},{opacity:1,y:0,scale:1,duration:.25,ease:E,immediateRender:false},t);
const coins=(j,n,t,st)=>{const c=document.querySelectorAll('#'+j+' .coin');for(let i=0;i<n&&i<c.length;i++)tl.fromTo(c[i],{opacity:0,y:-420},{opacity:1,y:0,duration:.28,ease:'bounce.out',immediateRender:false},t+i*st)};
const full=(j,n,t)=>{const c=document.querySelectorAll('#'+j+' .coin');for(let i=0;i<n&&i<c.length;i++)tl.set(c[i],{opacity:1},t)};
const cnt=(id,n,t,st)=>{const sp=document.querySelectorAll('#'+id+' span');for(let i=0;i<=n;i++){tl.set(sp[i],{opacity:1},t+i*st);if(i<n)tl.set(sp[i],{opacity:0},t+(i+1)*st)}};
const cfix=(id,t)=>tl.set('#'+id+' span:nth-child(21)',{opacity:1},t);
const bgan=(p,t0,t1)=>{tl.fromTo('#'+p+'far',{x:0},{x:-14,duration:t1-t0,ease:'none'},t0);tl.fromTo('#'+p+'near',{x:0},{x:-26,duration:t1-t0,ease:'none'},t0);document.querySelectorAll('.win.w'+p).forEach((e,k)=>tl.set(e,{opacity:.35+H(k,2)*.65},t0))};
IDS.forEach((id,i)=>{tl.set('#'+id,{opacity:1},B[i]).set('#'+id,{opacity:0},B[i+1]);const p='#'+id+' .ph';if(document.querySelector(p))tl.fromTo(p,{scale:i%2?1.12:1},{scale:i%2?1:1.12,duration:B[i+1]-B[i],ease:'none'},B[i]);if(i)tl.fromTo('#'+id,{scale:1.05},{scale:1,duration:.18,ease:'power3.out',immediateRender:false},B[i])});
[['Z',0],['Y',1],['X',2],['W',3],['V',6],['U',8],['T',10],['S',13],['R',14],['Q',16]].forEach(([p,i])=>bgan(p,B[i],B[i+1]));
const puppets=(p,i,sp,fa,fs)=>{const t0=B[i],t1=B[i+1],d=t1-t0;bgan(p,t0,t1);
 tl.set('#'+p+'a,#'+p+'s',{opacity:1},t0);tl.fromTo('#'+p+'a',{x:-60},{x:0,duration:.25,ease:E,immediateRender:false},t0);tl.fromTo('#'+p+'s',{x:60},{x:0,duration:.25,ease:E,immediateRender:false},t0);
 idle('#'+p+'a',0,t0,t1);idle('#'+p+'s',1,t0,t1);flap('#'+p+(sp==='S'?'a':'s'),sp,t0,t1);face('#'+p+'a',fa,t0);face('#'+p+'s',fs,t0);
 tl.set('#st'+p,{transformOrigin:(sp==='S'?'250px':'1000px')+' 330px'},t0);tl.fromTo('#st'+p,{scale:1.04},{scale:1.12,duration:d,ease:'none'},t0)};
// 1 hero jar: counter 0/20 -> 20/20 with the coins
document.querySelectorAll('#c1 span').forEach(e=>tl.set(e,{opacity:0},0));
tiles('#s01 .t1',0,.05);const t5=${g(4,5)};coins('j1',20,t5,.2);cnt('c1',20,t5,.2);pop('#a1',${g(4,9)}-.2,3);
// 2
tiles('#s02 .t2',B[1],.06);full('j2',20,B[1]);cfix('c2',B[1]);pop('#a2',${g(4,13)},-2);tl.fromTo('#j2',{rotation:0},{rotation:-3,duration:.2,yoyo:true,repeat:3,ease:'sine.inOut'},${g(4,10)});
// 3
show('#gov',B[2],60);pop('#a3',${g(4,20)},-3);show('#j3',B[2]+.2,40);full('j3i',20,B[2]+.3);tl.fromTo('#gov hl',{backgroundColor:'rgba(242,165,65,0)'},{backgroundColor:'#F2A541',duration:.4,immediateRender:false},B[2]+.5);
// 4 holidays
tl.fromTo('#sun',{opacity:0,scale:.3,rotation:-60},{opacity:1,scale:1,rotation:0,duration:.4,ease:'back.out(2)',immediateRender:false},B[3]);pop('#a4',B[3]+.1,-3);tl.to('#sun',{rotation:40,duration:B[4]-B[3],ease:'none'},B[3]);
tl.fromTo('#j4',{opacity:1,y:0},{opacity:1,y:0,duration:.1},B[3]);tl.to('#j4 .lid',{y:-60,rotation:-18,transformOrigin:'50% 50%',duration:.35,ease:'back.out(2)'},${g(4,29)});pop('#a4b',${g(4,29)},2);pop('#a4c',${g(4,34)},-2);
// 5,6
puppets('A',4,'S','C','N');pop('#a5',${g(5,3)},-3);pivot('#Aa','.arL',130,${g(5,0)}+.1,.3);full('j5i',10,B[4]);
puppets('B',5,'A','N','N');pop('#a6',${g(6,0)}+.1,3);tiltH('#Bs',-4,B[5]+.3,.3);full('j6i',10,B[5]);
// 7 zero
tl.fromTo('#z0',{opacity:0,scale:2.4,rotation:-10},{opacity:1,scale:1,rotation:-3,duration:.25,ease:'power4.out',immediateRender:false},B[6]);pop('#a7',B[6]+.5,3);tl.fromTo('#tp7',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)',immediateRender:false},${g(6,12)});
// 8 coins photo
pop('#a8',B[7]+.1,-3);pop('#a8b',${g(7,7)},2);
// 9 law
tiles('#s09 .t9',B[8],.06);pop('#a9',B[8]+.35,-2);pop('#a9b',B[8]+.6,2);
// 10
tiles('#s10 .t10',B[9],.06);pop('#a10',${g(7,22)},-2);
// 10b
pop('#a10c',B[10]+.05,-2);tiles('#s10b .t10b',${g(7,32)},.08);pop('#a10d',${g(7,32)}+.3,3);cfix('c10',B[10]);
// 11,12
puppets('C',11,'S','T','N');pop('#a11',${g(8,4)},-3);pop('#a11b',${g(8,7)},3);
puppets('D',12,'A','N','N');pop('#a12',B[12]+.5,-2);pivot('#Ds','.arR',-50,${g(9,3)},.3);
// 13 three coin stacks
[['k1',${g(9,8)}],['k2',${g(9,12)}],['k3',${g(9,15)}]].forEach(([k,t])=>{document.querySelectorAll('#'+k+' b').forEach((c,i)=>tl.fromTo(c,{opacity:0,y:-380},{opacity:1,y:0,duration:.25,ease:'bounce.out',immediateRender:false},t+i*.12));tl.fromTo('#'+k+' i',{opacity:0},{opacity:1,duration:.15,immediateRender:false},t)});
pop('#a13',${g(9,19)},-2);
// 14 full jar
full('j14',20,B[14]);cfix('c14',B[14]);tl.fromTo('#st14',{opacity:0,scale:2.2,rotation:-12},{opacity:1,scale:1,rotation:-5,duration:.22,ease:'power4.out',immediateRender:false},${g(9,24)});pop('#a14',${g(9,28)},2);
// 15
puppets('E',15,'S','S','N');pop('#a15',${g(10,4)},-2);
// 16 overflow
full('j16',20,B[16]);tl.fromTo('#j16',{rotation:0},{rotation:-4,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},${g(11,2)});
document.querySelectorAll('#s16 .oc').forEach((c,i)=>tl.fromTo(c,{opacity:0,x:-120,y:-160},{opacity:1,x:0,y:0,duration:.4,ease:'bounce.out',immediateRender:false},${g(11,2)}+.2*i));
tl.fromTo('#tp16',{opacity:0,y:-80,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.28,ease:'back.out(1.6)',immediateRender:false},${g(11,3)});pop('#a16',${g(11,6)},2);pop('#a16b',${g(11,13)},-2);
${CAPJS}
AnimeFinish.twos(tl,['.tag','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'pop',g:1},{t:g(4,5),fx:'pop',g:.6},{t:B[2],fx:'paper-tap',g:.6},{t:B[3],fx:'whoosh',g:.6},{t:B[6],fx:'pop',g:.8},{t:g(7,32),fx:'pop',g:.8},{t:g(9,24),fx:'pop',g:.8},{t:g(11,3),fx:'pop',g:.8}]));
console.log('D', D, B.map(x=>+x.toFixed(1)).join(' '));
