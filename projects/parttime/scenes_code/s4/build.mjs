import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s4', WN.s4[0], WN.s4[1]), D = T.D, w = T.w;
const K = D / 35.64;
const n = li => T.W.filter(x => x.li === li).length - 1;
const L = T.lines.map(l => l.i); const [A, B, Cc, Dd, E] = L; // 28..32
const nb = n(B);
const C = captions(T, [
 [A,'The good news?',0,2],[A,'Income Tax is zero',3,6],[A,'on your first 12,570',7,11],[A,'pounds in a year.',12,14],[A,'National Insurance is zero',15,19],[A,'on your first',20,21],[A,'242 pounds a week.',22,24],
 [B,'So I keep nearly everything!',0,4],[B,'That is a Christopher Nolan',5,9],[B,'level plot twist.',10,nb],
 [Cc,'At minimum wage,',0,1],[Cc,'about 251 of 254.',2,5],[Cc,'My rounded sums,',6,10],[Cc,'so check your payslip.',11,14],
 [Dd,'And for a whole year?',0,4],
 [E,'20 hours a week,',0,3],[E,'52 weeks, at 12.71',4,8],[E,'is about 13,200 pounds.',9,12],[E,'The tax on that',13,16],[E,'is only about 130 pounds.',17,20],[E,'Most students work',21,24],[E,'fewer weeks, so even less.',25,n(E)]]);
const seq0 = [[0,'hmrc.jpg'],[2.2,'pounds.jpg'],[4.4,'laptop.jpg'],[6.5,'hmrc.jpg'],[8.3,'studwalk.jpg'],[10.3,'campus.jpg'],[12.2,'pounds.jpg'],[14.2,'laptop.jpg'],[16.5,'note20.jpg'],[18.8,'pounds.jpg'],[21.7,'calendar.jpg'],[24.2,'clock.jpg'],[26.8,'pounds.jpg'],[29.3,'calendar.jpg'],[31.6,'studwalk.jpg'],[33.5,'hmrc.jpg']];
const seq = seq0.map(([a,b]) => [+(a * K).toFixed(2), b]);
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const wk = Array.from({length:52},(_,i)=>`<i class="wk" style="left:${(i%13)*38}px;top:${Math.floor(i/13)*38}px"></i>`).join('');
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 56px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.slip{position:absolute;z-index:20;width:330px;padding:12px 20px;background:rgba(244,237,225,.88);border:4px solid #1B1613;border-radius:6px;font:400 34px/1.35 'Anton';color:#14213D;opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.45)}.slip b{color:#D1495B}.slip em{font-style:normal;color:#2A9D8F}
.spiral{position:absolute;width:190px;height:190px;border-radius:50%;background:repeating-conic-gradient(#14213D 0 20deg,#F4EDE1 20deg 40deg);border:7px solid #1B1613;opacity:0;z-index:21}.spiral:after{content:'';position:absolute;inset:60px;border-radius:50%;background:#F2A541;border:5px solid #1B1613}
.top{position:absolute;width:90px;height:110px;z-index:22;opacity:0}.top:before{content:'';position:absolute;left:0;top:0;width:90px;height:60px;border-radius:50% 50% 10% 10%;background:#D1495B;border:5px solid #1B1613}.top:after{content:'';position:absolute;left:30px;top:56px;width:30px;height:50px;clip-path:polygon(0 0,100% 0,50% 100%);background:#14213D}
.yr{position:absolute;z-index:20;width:500px;height:160px;opacity:0;padding:4px}.wk{position:absolute;width:32px;height:32px;border-radius:6px;background:rgba(244,237,225,.9);border:3px solid #1B1613;opacity:.25}
.bar{position:absolute;z-index:20;width:560px;height:46px;background:#2A9D8F;border:5px solid #1B1613;opacity:0}.bar i{position:absolute;right:-5px;top:-5px;bottom:-5px;width:12px;background:#D1495B;border:4px solid #1B1613}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 11)}
 ${g('g1','n',430,80,56,'THE GOOD NEWS')}${g('g2','s',380,80,50,'INCOME TAX = £0')}
 ${row('£12,570', 340, 170, 92, 70, 2, 'tile r28 t1')}${g('g3','t',560,290,46,'TAX-FREE A YEAR')}
 ${g('g4','n',330,80,48,'NATIONAL INSURANCE = £0')}${row('£242', 410, 180, 110, 84, 4, 'tile r28 t2')}${g('g5','t',560,330,46,'A WEEK')}
 ${g('g6','r',380,90,50,'I KEEP NEARLY EVERYTHING!')}
 ${g('g7','n',360,80,46,'CHRISTOPHER NOLAN')}${g('g8','r',410,160,56,'LEVEL PLOT TWIST')}
 <div class="spiral" id="sp" style="left:555px;top:270px"></div><div class="top" id="tp0" style="left:760px;top:300px"></div>
 ${g('g9','n',420,80,50,'MINIMUM WAGE WEEK')}
 <div class="slip" id="sl" style="left:470px;top:170px">GROSS <b>£254</b><br>YOU KEEP <em>£251</em></div>${g('g10','t',410,400,42,'ROUNDED - CHECK YOUR PAYSLIP')}
 ${g('g11','s',400,80,56,'AND A WHOLE YEAR?')}
 ${g('g12','n',360,80,46,'20 HOURS x 52 WEEKS')}<div class="yr" id="yr" style="left:380px;top:170px">${wk}</div>
 <div class="glass s" id="g13" style="left:400px;top:360px;font-size:92px;padding:8px 30px 12px">£<span id="cv">0</span></div>
 <div class="bar" id="bar" style="left:360px;top:300px"><i></i></div>${g('g14','r',420,370,56,'TAX ONLY ~£130')}${g('g15','t',400,90,48,'FEWER WEEKS = EVEN LESS')}
 ${pic('p1','hmrc.jpg',700,330,210,140,3)}${pic('p2','laptop.jpg',350,340,210,140,-3)}${pic('p3','pounds.jpg',680,340,210,140,4)}${pic('p4','calendar.jpg',360,350,200,140,-3)}${pic('p5','campus.jpg',690,340,210,140,3)}
 ${note('n1', 560, 330, 20)}${note('n2', 400, 320, 10)}${coin('c1', 500, 340)}${coin('c2', 620, 350)}
 ${fig('Aa', 'alif', 60, 120, .78, false)}${figF('As', 'samf', 940, 120, .78, true)}
 ${ticker('tk', '£12,570 TAX-FREE A YEAR  ·  £242 A WEEK NO NI  ·  £254 -> £251  ·  ~£13,200 A YEAR, ~£130 TAX')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const K=${K};const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},b-.12)};
const tiles=(q,a,b,st)=>document.querySelectorAll(q).forEach((e,i)=>{tl.fromTo(e,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},a+i*st);tl.set(e,{opacity:0},b)});
const sticker=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:.3,rotation:r-30},{opacity:1,scale:1,rotation:r,duration:.3,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{y:-12,duration:.5,yoyo:true,repeat:Math.max(1,Math.floor((b-a)/.5)),ease:'sine.inOut'},a+.3);tl.set(q,{opacity:0},b)};
bgseq('bgA',0,D,${JSON.stringify(seq.map(s => s[0]))});floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
// puppets move: Alfie steps in, Sam sways
tl.fromTo('#Aa',{x:-60},{x:0,duration:.8,ease:'power2.out',immediateRender:false},0);
// L28 tax
pop('#g1',${w(A,0)},${w(A,3)}-.05,-2);pop('#g2',${w(A,3)},${w(A,10)},2);point('#As',${w(A,3)},'.arL',1.0);
tiles('.t1',${w(A,10)},${w(A,15)},.06);pop('#g3',${w(A,13)},${w(A,15)},3);sticker('#p1',${w(A,5)},${w(A,10)},3);
pop('#g4',${w(A,15)},${w(A,22)},-2);tiles('.t2',${w(A,22)},${w(A,24,'b')}+.2,.07);pop('#g5',${w(A,24)},${w(A,24,'b')}+.2,3);sticker('#p2',${w(A,17)},${w(A,22)},-3);
nod('#As',${w(A,15)},2);shrug('#Aa',${w(A,12)});
// L29 relief + Nolan joke
const j0=${w(B,5)};
pop('#g6',${w(B,0)},j0,-2);face('#Aa','H',${w(B,0)});jump('#Aa',${w(B,0)}+.1,80);
pop('#g7',j0,${w(B,10)},-2);pop('#g8',${w(B,10)},${w(B,nb,'b')}+1.6,2);
tl.fromTo('#sp',{opacity:0,scale:.2,rotation:0},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},j0);tl.to('#sp',{rotation:720,duration:3,ease:'none'},j0);tl.set('#sp',{opacity:0},${w(B,nb,'b')}+1.6);
tl.fromTo('#tp0',{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},${w(B,9)});tl.to('#tp0',{rotation:25,x:14,duration:.18,yoyo:true,repeat:9,ease:'sine.inOut'},${w(B,9)}+.3);tl.set('#tp0',{opacity:0},${w(B,nb,'b')}+1.6);
spin('#Aa',${w(B,10)});face('#As','T',${w(B,0)});
// laugh breathing room: grin + smirk
face('#Aa','H',${w(B,nb,'b')}-.1);bounce('#Aa',${w(B,nb,'b')},4);face('#As','H',${w(B,nb,'b')}+.1);nod('#As',${w(B,nb,'b')}+.2,2);
// L30 payslip
pop('#g9',${w(Cc,0)}+1.0,${w(Cc,5)},-2);tl.fromTo('#sl',{opacity:0,y:-120,rotation:-10},{opacity:1,y:0,rotation:-3,duration:.35,ease:'back.out(1.6)',immediateRender:false},${w(Cc,3)});tl.set('#sl',{opacity:0},${w(Cc,6)}+3.4);
pop('#g10',${w(Cc,6)},${w(Cc,6)}+3.4,2);face('#Aa','C',${w(Cc,6)});point('#As',${w(Cc,12)},'.arR',1.0);sticker('#p3',${w(Cc,1)},${w(Cc,3)}+.2,4);
face('#Aa','N',${w(Cc,6)}+2.6);
// L31 year question
pop('#g11',${w(Dd,0)},${w(E,0)}-.05,-2);face('#Aa','C',${w(Dd,0)});point('#Aa',${w(Dd,3)},'.arL',1);
// L32 year
pop('#g12',${w(E,0)},${w(E,9)},-2);tl.fromTo('#yr',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(E,0)}+.2);tl.set('#yr',{opacity:0},${w(E,13)});
document.querySelectorAll('.wk').forEach((e,i)=>tl.to(e,{opacity:1,backgroundColor:'#F2A541',duration:.1},${w(E,4)}+i*.03));
tl.fromTo('#g13',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(E,9)});tl.set('#g13',{opacity:0},${w(E,13)}+.2);countTo('#cv',0,13200,${w(E,9)},1.4,v=>Math.round(v).toLocaleString('en-GB'));
tl.fromTo('#bar',{opacity:0,scaleX:.2},{opacity:1,scaleX:1,duration:.3,immediateRender:false,transformOrigin:'0 50%'},${w(E,13)});tl.set('#bar',{opacity:0},${w(E,21)}-.1);
pop('#g14',${w(E,17)},${w(E,21)}-.05,-2);pop('#g15',${w(E,21)},D,2);
face('#Aa','H',${w(E,13)});bounce('#Aa',${w(E,17)},3);nod('#As',${w(E,13)},2);jump('#As',${w(E,21)}+.2,40);
sticker('#p4',${w(E,2)},${w(E,4)}+1.5,-3);sticker('#p5',${w(E,22)},D-.3,3);
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'whoosh',g:.6},{t:w(A,10),fx:'pop',g:.7},{t:w(A,22),fx:'pop',g:.7},{t:w(B,0),fx:'pop',g:.8},{t:w(B,10),fx:'whoosh',g:.7},{t:w(Cc,3),fx:'paper-tap',g:.6},{t:w(E,13),fx:'pop',g:.8}]));
console.log('D', D);
