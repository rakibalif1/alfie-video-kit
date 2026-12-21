import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s6', WN.s6[0], WN.s6[1]), D = T.D, w = T.w;
const K = D / 45.72;
const [A, Q, R, M] = T.lines.map(l => l.i);
const C = captions(T, [
 [A,'How do you find these jobs?',0,5],[A,'Step one: the government',6,12],[A,'has a free site,',10,13],[A,'Find a Job.',14,17],[A,'Full and part-time jobs',18,24],[A,'in England, Scotland and Wales.',25,29],
 [A,'Step two:',30,31],[A,'your university careers service.',32,35],[A,'They help with your CV',36,40],[A,'and applications.',41,42],
 [A,'Step three: walk in and ask.',43,48],[A,'Many shops, cafes and bars',49,53],[A,'take a CV and a smile.',54,59],
 [Q,'What should the CV say?',0,4],
 [R,'Keep it short and clear.',0,4],[R,'Name, contact details,',5,9],[R,'education,',10,11],[R,'and any work or volunteering.',12,15],[R,'Leave out your age',16,19],[R,'and date of birth.',20,23],[R,'Then ask the employer one thing:',24,30],[R,'what is the hourly pay?',31,35],
 [M,'Want more money?',0,2],[M,'In the holidays,',3,5],[M,'you can work full-time.',6,10],[M,'40 hours at 12.71',11,14],[M,'is £508.40 before tax.',15,19],[M,'A work placement',20,23],[M,'that is part of your course',24,29],[M,'can also be paid.',30,33]]);
const seq0 = [[0,'jobc.jpg'],[2.4,'pounds.jpg'],[5.0,'jobc.jpg'],[8.0,'note20.jpg'],[10.2,'campus.jpg'],[12.6,'jobc.jpg'],[14.7,'shop.jpg'],[16.8,'bar.jpg'],[18.6,'barista.jpg'],[20.6,'campus.jpg'],[22.4,'paper.jpg'],[26.2,'calendar.jpg'],[29.0,'jobc.jpg'],[32.2,'pounds.jpg'],[34.2,'calendar.jpg'],[36.4,'pounds.jpg'],[38.8,'note20.jpg'],[41.0,'campus.jpg'],[43.0,'pounds.jpg']];
const seq = seq0.map(([a,b]) => [+(a * K).toFixed(2), b]);
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 52px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.cv{position:absolute;z-index:20;width:330px;height:340px;padding:14px 18px;background:rgba(244,237,225,.9);border:4px solid #1B1613;border-radius:6px;font:400 30px/1.5 'Anton';color:#14213D;opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.45)}.cv h4{font:400 36px 'Anton';color:#fff;background:#14213D;padding:0 10px;margin-bottom:8px}.cv span{display:block;opacity:0}.cv i{font-style:normal;color:#2A9D8F}
.no{position:absolute;z-index:27;opacity:0;font:400 46px 'Anton';color:#F4EDE1;background:rgba(209,73,91,.92);padding:4px 20px;outline:3px solid #1B1613;transform:rotate(-4deg)}
.smile{position:absolute;z-index:22;width:120px;height:120px;border-radius:50%;background:#F2A541;border:6px solid #1B1613;opacity:0}.smile:before{content:'';position:absolute;left:24px;top:30px;width:14px;height:20px;border-radius:50%;background:#1B1613;box-shadow:58px 0 #1B1613}.smile:after{content:'';position:absolute;left:26px;top:52px;width:60px;height:34px;border:6px solid #1B1613;border-top:0;border-radius:0 0 60px 60px}
.sun2{position:absolute;width:130px;height:130px;border-radius:50%;background:radial-gradient(circle,#FFF2B0,#F2A541);border:6px solid #1B1613;opacity:0;z-index:19}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 17)}
 ${g('g1','n',390,80,54,'HOW TO FIND JOBS')}
 ${g('g2','r',360,80,52,'STEP 1: FIND A JOB')}${g('g3','s',380,170,42,'FREE GOV.UK SITE')}${g('g4','t',350,260,44,'ENGLAND · SCOTLAND · WALES')}
 ${g('g5','r',360,80,52,'STEP 2: CAREERS SERVICE')}${g('g6','s',400,170,44,'THEY HELP WITH YOUR CV')}
 ${g('g7','r',380,80,52,'STEP 3: WALK IN AND ASK')}${g('g8','n',380,170,46,'SHOPS · CAFES · BARS')}${g('g9','t',420,260,54,'CV + A SMILE')}
 <div class="smile" id="sm" style="left:760px;top:330px"></div>
 ${g('g10','s',370,80,52,'WHAT SHOULD THE CV SAY?')}
 <div class="cv" id="cv" style="left:380px;top:150px"><h4>MY CV</h4><span class="l1"><i>✔</i> NAME</span><span class="l2"><i>✔</i> CONTACT DETAILS</span><span class="l3"><i>✔</i> EDUCATION</span><span class="l4"><i>✔</i> WORK / VOLUNTEERING</span></div>
 <div class="no" id="no" style="left:500px;top:370px">NO AGE · NO BIRTH DATE</div>${g('g11','r',380,440,46,'ASK: HOURLY PAY?')}
 ${g('g12','n',400,80,56,'WANT MORE MONEY?')}<div class="sun2" id="sun" style="left:830px;top:90px"></div>${g('g13','s',360,170,50,'HOLIDAYS = FULL-TIME')}
 ${g('g14','n',340,80,46,'40 HOURS x £12.71 =')}<div class="glass s" id="g15" style="left:400px;top:170px;font-size:100px;padding:8px 30px 12px">£<span id="cv2">0.00</span></div>${g('g16','t',470,310,46,'BEFORE TAX')}
 ${g('g17','r',330,90,50,'WORK PLACEMENT')}${g('g18','s',400,180,56,'CAN BE PAID TOO')}
 ${pic('p1','pounds.jpg',700,340,210,140,3)}${pic('p2','campus.jpg',360,340,210,140,-3)}${pic('p3','shop.jpg',360,350,210,140,-4)}${pic('p4','bar.jpg',620,340,200,140,3)}${pic('p5','barista.jpg',700,380,200,140,-3)}${pic('p6','jobc.jpg',380,350,210,140,3)}
 ${note('n1', 560, 330, 20)}${note('n2', 400, 320, 10)}${coin('c1', 500, 350)}${coin('c2', 620, 350)}${note('n3', 700, 300, 20)}
 ${fig('Aa', 'alif', 60, 120, .78, false)}${figF('As', 'samf', 940, 120, .78, true)}
 ${ticker('tk', 'STEP 1 FIND A JOB  ·  STEP 2 CAREERS SERVICE  ·  STEP 3 WALK IN  ·  40 HRS x £12.71 = £508.40')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const K=${K};const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},b-.12)};
const sticker=(q,a,b,r)=>{tl.fromTo(q,{opacity:0,scale:.3,rotation:r-30},{opacity:1,scale:1,rotation:r,duration:.3,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{y:-12,duration:.5,yoyo:true,repeat:Math.max(1,Math.floor((b-a)/.5)),ease:'sine.inOut'},a+.3);tl.set(q,{opacity:0},b)};
bgseq('bgA',0,D,${JSON.stringify(seq.map(s => s[0]))});floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
tl.fromTo('#Aa',{x:-60},{x:0,duration:.8,ease:'power2.out',immediateRender:false},0);
// L40 three steps
pop('#g1',${w(A,0)},${w(A,6)}-.05,-2);
pop('#g2',${w(A,6)},${w(A,30)}-.05,2);pop('#g3',${w(A,10)},${w(A,30)}-.05,-2);pop('#g4',${w(A,26)},${w(A,30)}-.05,3);
sticker('#p1',${w(A,13)},${w(A,25)},3);point('#As',${w(A,6)},'.arL',1.0);
pop('#g5',${w(A,30)},${w(A,43)}-.05,-2);pop('#g6',${w(A,36)},${w(A,43)}-.05,2);sticker('#p2',${w(A,32)},${w(A,43)}-.1,-3);
pop('#g7',${w(A,43)},${w(Q,0)},2);
pop('#g8',${w(A,49)},${w(Q,0)},-2);sticker('#p3',${w(A,49)},${w(A,53)}+.3,-4);sticker('#p4',${w(A,53)},${w(A,56)}+.2,3);sticker('#p5',${w(A,56)},${w(A,59)}+.6,-3);
pop('#g9',${w(A,54)},${w(Q,0)},3);
tl.fromTo('#sm',{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},${w(A,58)});tl.to('#sm',{y:-14,duration:.3,yoyo:true,repeat:3},${w(A,58)}+.3);tl.set('#sm',{opacity:0},${w(Q,0)}-.05);
nod('#As',${w(A,43)},2);shrug('#Aa',${w(A,12)});face('#Aa','C',${w(A,43)});
// L41 Alfie asks
pop('#g10',${w(Q,0)},${w(R,0)},-2);face('#Aa','T',${w(Q,0)});point('#Aa',${w(Q,3)},'.arL',1);
// L42 CV
tl.fromTo('#cv',{opacity:0,y:-120,rotation:-8},{opacity:1,y:0,rotation:-2,duration:.35,ease:'back.out(1.6)',immediateRender:false},${w(R,0)});tl.set('#cv',{opacity:0},${w(R,24)}-.05);
${[[5,'l1'],[9,'l2'],[10,'l3'],[12,'l4']].map(([k,q])=>`tl.fromTo('#cv .${q}',{opacity:0,x:-20},{opacity:1,x:0,duration:.2,immediateRender:false},${w(R,k)});`).join('\n')}
tl.fromTo('#no',{opacity:0,y:-80,rotation:-12},{opacity:1,y:0,rotation:-4,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(R,16)});tl.set('#no',{opacity:0},${w(R,24)}-.05);
pop('#g11',${w(R,24)},${w(M,0)}-.05,2);face('#As','T',${w(R,24)});point('#As',${w(R,31)},'.arR',1.0);face('#Aa','H',${w(R,31)}+.6);nod('#Aa',${w(R,31)}+.8,2);
sticker('#p6',${w(R,20)},${w(R,24)}+.4,3);
// L43 more money
pop('#g12',${w(M,0)},${w(M,3)}-.05,-2);jump('#Aa',${w(M,0)}+.2,70);face('#Aa','H',${w(M,0)});
tl.fromTo('#sun',{opacity:0,scale:.3,rotation:-60},{opacity:1,scale:1,duration:.4,ease:'back.out(2)',immediateRender:false},${w(M,3)});tl.to('#sun',{rotation:60,duration:3,ease:'none'},${w(M,3)});tl.set('#sun',{opacity:0},${w(M,11)}-.05);pop('#g13',${w(M,3)}+.1,${w(M,11)}-.05,2);
pop('#g14',${w(M,11)},${w(M,16)},-2);['.mn.n1','.mn.n2','.cn.c1','.cn.c2','.mn.n3'].forEach((q,i)=>{tl.fromTo(q,{opacity:0,y:-320,rotation:-30},{opacity:1,y:0,rotation:i*7-10,duration:.55,ease:'bounce.out',immediateRender:false},${w(M,11)}+i*.25);tl.set(q,{opacity:0},${w(M,20)}-.05)});
tl.fromTo('#g15',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(M,16)});tl.set('#g15',{opacity:0},${w(M,20)}-.05);countTo('#cv2',0,508.4,${w(M,16)},1.2,v=>v.toFixed(2));pop('#g16',${w(M,18)},${w(M,20)}-.05,3);
face('#As','H',${w(M,16)});jump('#Aa',${w(M,16)}+.3,80);
pop('#g17',${w(M,20)},${w(M,30)},-2);pop('#g18',${w(M,30)},D,2);nod('#As',${w(M,22)},2);face('#Aa','C',${w(M,22)});
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
console.log('D', D);
