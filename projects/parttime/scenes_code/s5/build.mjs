import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS } from '../common/lib.mjs';
import { fig } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WIN = JSON.parse(fs.readFileSync('/home/user/parttime/video/audio/windows.json')).s5;
const LN = JSON.parse(fs.readFileSync('/home/user/parttime/video/audio/lines115.json'));
const b = LN.find(l => l.scene === 's5').i; // first s5 line
const T = timing('s5', WIN[0], WIN[1]), D = T.D, w = T.w;
const C = captions(T, [
 [b,'Alfie gets two offers.',0,3],[b,'Offer one, a bar,',4,7],[b,'12.75 an hour,',8,11],[b,'with a payslip.',12,14],[b,'Offer two, a message online:',15,19],[b,'earn 25 pounds an hour,',20,24],[b,'be your own boss.',25,28],
 [b+1,'25! I am taking offer two!',0,5],
 [b+2,'Stop, Alfie.',0,1],[b+2,'The rules say a student',2,6],[b+2,'cannot be self-employed.',7,10],[b+2,'Cannot do business activity.',11,14],[b+2,'Cannot be a pro sportsperson',15,19],[b+2,'or coach.',20,21],[b+2,'Cannot be an entertainer.',22,25],[b+2,'Cannot take a permanent',26,29],[b+2,'full-time vacancy.',30,32],
 [b+3,'So freelancing,',0,1],[b+3,'or my own tutoring business?',2,6],
 [b+4,'If you are self-employed,',0,4],[b+4,'yes, that is the problem.',5,9],[b+4,'Many lists show those jobs.',10,14],[b+4,'If a company employs you',15,19],[b+4,'and gives you a payslip,',20,25],[b+4,'that is different.',26,28],[b+4,'Not sure? Ask your',29,32],[b+4,"university's international team first.",33,36],
 [b+5,'Entertainer is banned too,',0,3],[b+5,'so no Michael Jackson',4,7],[b+5,'career for me.',8,10],
 [b+6,'Not on a student visa, Alfie.',0,5],[b+6,'Not even the moonwalk.',6,9]]);
const seq = [[0,'bar.jpg'],[w(b,7)-.1,'barista.jpg'],[w(b,15)-.1,'freelance.jpg'],[w(b,21)-.1,'pounds.jpg'],[w(b+1,0),'pounds.jpg'],[w(b+2,2),'office.jpg'],[w(b+2,13),'freelance.jpg'],[w(b+2,19),'football.jpg'],[w(b+2,25),'stage.jpg'],[w(b+2,29),'office.jpg'],[w(b+3,0),'pounds.jpg'],[w(b+4,0),'freelance.jpg'],[w(b+4,15),'bar.jpg'],[w(b+4,29),'campus_x'],[w(b+5,0),'stage.jpg'],[w(b+5,6),'stage.jpg'],[w(b+6,0),'bar.jpg']].filter(s => s[1] !== 'campus_x');
// ensure strictly increasing times
for (let i = 1; i < seq.length; i++) if (seq[i][0] <= seq[i-1][0] + .3) seq[i][0] = seq[i-1][0] + .35;
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 60px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}
.glove{position:absolute;z-index:22;opacity:0;font-size:90px;filter:drop-shadow(4px 5px 0 #1B1613)}.spk{position:absolute;z-index:21;opacity:0;font:400 54px 'Anton';color:#F2A541;text-shadow:3px 3px 0 #1B1613}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 11)}
 ${g('g1','n',380,80,52,'TWO OFFERS')}${g('g2','s',350,80,44,'OFFER 1: BAR')}${row('12.75',360,150,100,66,1,'tile t1')}${g('g3','t',460,300,40,'£12.75 PER HOUR + PAYSLIP')}
 ${g('g4','r',350,80,44,'OFFER 2: ONLINE MESSAGE')}${row('25',420,150,110,90,3,'tile t2')}${g('g5','n',350,300,42,'"BE YOUR OWN BOSS"')}
 ${g('g6','s',440,90,60,'OFFER 2!!')}
 <div class="tape" id="tp1" style="left:350px;top:60px">NOT ALLOWED</div>
 ${g('c1','r',340,190,38,'1. SELF-EMPLOYED')}${g('c2','r',340,248,38,'2. BUSINESS ACTIVITY')}${g('c3','r',340,306,38,'3. PRO SPORT / COACH')}${g('c4','r',340,364,38,'4. ENTERTAINER')}${g('c5','r',340,422,38,'5. PERMANENT FULL-TIME')}
 ${pic('p1','football.jpg',690,320,220,148,4)}${pic('p2','stage.jpg',690,320,220,148,-3)}${pic('p3','office.jpg',690,320,220,148,3)}${pic('p4','freelance.jpg',690,130,220,148,3)}
 ${g('g7','n',350,90,46,'FREELANCING?')}${g('g8','n',350,160,42,'OWN TUTORING BUSINESS?')}
 ${g('g9','r',340,80,40,'SELF-EMPLOYED = NOT OK')}${g('g10','t',340,150,40,'EMPLOYED + PAYSLIP = OK')}${g('g11','n',340,220,40,'NOT SURE? ASK YOUR UNI')}${g('g12','s',340,290,40,'INTERNATIONAL TEAM FIRST')}
 ${g('g13','r',360,90,46,'ENTERTAINER = BANNED')}${g('g14','s',360,160,46,'MICHAEL JACKSON?')}<div class="glove" id="gl" style="left:830px;top:150px">&#129508;</div>
 ${g('g15','r',350,90,48,'NOT ON A STUDENT VISA')}${g('g16','s',350,160,60,'NOT EVEN THE MOONWALK')}
 ${note('n1', 700, 320, 25)}${note('n2', 700, 320, 12)}${coin('c1b', 560, 330)}${coin('c2b', 640, 350)}
 ${fig('Aa', 'alif', 60, 120, .78, false)}${fig('As', 'samf', 940, 120, .78, true)}
 ${ticker('tk', 'NOT ALLOWED: SELF-EMPLOYED  ·  BUSINESS ACTIVITY  ·  PRO SPORT  ·  ENTERTAINER  ·  FULL-TIME PERMANENT JOB')}
 ${C.html}${BADGE}<div id="paper"><img src="assets/paper.jpg"/></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(T.W)},CH=${JSON.stringify(C.ch)},WT=${JSON.stringify(C.wtimes)},D=${D};
const tl=gsap.timeline({paused:true});
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
${PUP}${BGJS}${MOVEJS}
const pop=(q,a,e,r)=>{tl.fromTo(q,{opacity:0,scale:1.7,rotation:r-8},{opacity:1,scale:1,rotation:r,duration:.22,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{opacity:0,duration:.12},e-.12)};
const tiles=(q,a,e,st)=>document.querySelectorAll(q).forEach((el,i)=>{tl.fromTo(el,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},a+i*st);tl.set(el,{opacity:0},e)});
const sticker=(q,a,e,r)=>{tl.fromTo(q,{opacity:0,scale:.3,rotation:r-30},{opacity:1,scale:1,rotation:r,duration:.3,ease:'back.out(2)',immediateRender:false},a);tl.to(q,{y:-10,duration:.5,yoyo:true,repeat:Math.max(1,Math.floor((e-a)/.5)),ease:'sine.inOut'},a+.3);tl.set(q,{opacity:0},e)};
bgseq('bgA',0,D,${JSON.stringify(seq.map(s => s[0]))});floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
const EN=(li)=>${JSON.stringify(0)}+T_END[li];
const T_END={};${[0,1,2,3,4,5,6].map(k => `T_END[${k}]=${(T.ls(b + k) + T.lines.find(l => l.i === b + k).d).toFixed(3)};`).join('')}
// offers
pop('#g1',0,${w(b,6)},-2);tiles('.t1',${w(b,8)}-.1,${w(b,15)},.07);
pop('#g2',${w(b,4)},${w(b,15)},2);pop('#g3',${w(b,11)},${w(b,15)},-2);
tl.fromTo('.mn.n1',{opacity:0,y:-300,rotation:-20},{opacity:1,y:0,rotation:-8,duration:.55,ease:'bounce.out',immediateRender:false},${w(b,12)});tl.set('.mn.n1',{opacity:0},${w(b,15)});
point('#As',${w(b,4)},'.arL',1);
pop('#g4',${w(b,15)},${w(b,25)},-2);tiles('.t2',${w(b,21)}-.1,${w(b,29)||0}+0.1,.1);pop('#g5',${w(b,25)},EN(0),2);
tl.fromTo('.mn.n2',{opacity:0,y:-300,rotation:20},{opacity:1,y:0,rotation:10,duration:.55,ease:'bounce.out',immediateRender:false},${w(b,20)});tl.set('.mn.n2',{opacity:0},${w(b,25)});
face('#Aa','C',${w(b,15)});
// alfie bites
pop('#g6',${w(b+1,0)},EN(1),-2);face('#Aa','H',${w(b+1,0)});jump('#Aa',${w(b+1,0)}+.1,90);face('#As','S',${w(b+1,4)});
// banned list
tl.fromTo('#tp1',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(b+2,0)});tl.set('#tp1',{opacity:0},EN(2));
face('#As','C',${w(b+2,0)});face('#Aa','S',${w(b+2,2)});shrug('#Aa',${w(b+2,3)});

const WK=(li,k)=>W.find(x=>x.li===li&&x.k===k).a;
[[9,'#c1'],[13,'#c2'],[19,'#c3'],[25,'#c4'],[29,'#c5']].forEach(([k,q])=>{const t=WK(${b+2},k);tl.fromTo(q,{opacity:0,x:-120,scale:1.3},{opacity:1,x:0,scale:1,duration:.22,ease:'back.out(2)',immediateRender:false},t);tl.set(q,{opacity:0},EN(2))});
sticker('#p1',${w(b+2,19)},${w(b+2,25)},4);sticker('#p2',${w(b+2,25)},${w(b+2,29)},-3);sticker('#p3',${w(b+2,29)},EN(2),3);
point('#As',${w(b+2,7)},'.arL',1);
// freelancing question
pop('#g7',${w(b+3,0)},EN(3),-2);pop('#g8',${w(b+3,2)},EN(3),2);sticker('#p4',${w(b+3,1)},EN(3),3);face('#Aa','T',${w(b+3,0)});tiltH('#Aa',-8,${w(b+3,0)},.2);tiltH('#Aa',0,EN(3),.3);
// sam answers
pop('#g9',${w(b+4,0)},${w(b+4,15)},-2);pop('#g10',${w(b+4,15)},${w(b+4,29)},2);nod('#As',${w(b+4,26)},2);face('#Aa','H',${w(b+4,26)});
pop('#g11',${w(b+4,29)},EN(4),-2);pop('#g12',${w(b+4,31)},EN(4),2);face('#As','C',${w(b+4,0)});
// michael jackson
pop('#g13',${w(b+5,0)},${w(b+5,6)},-2);pop('#g14',${w(b+5,6)},EN(5),2);
tl.fromTo('#gl',{opacity:0,scale:.3,rotation:-40},{opacity:1,scale:1,rotation:12,duration:.35,ease:'back.out(2)',immediateRender:false},${w(b+5,6)});tl.set('#gl',{opacity:0},EN(5)+.3);
face('#Aa','T',${w(b+5,0)});face('#Aa','H',${w(b+5,6)});
// sam punchline, alfie moonwalks, then grin (breathing room for laugh)
pop('#g15',${w(b+6,0)},${w(b+6,6)},-2);face('#As','C',${w(b+6,0)});
pop('#g16',${w(b+6,6)},D-.2,2);
moonwalk('#Aa',0,230,${w(b+6,8)},Math.min(D-.3,${w(b+6,9,'b')}+1.6));face('#Aa','H',${w(b+6,8)});
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'whoosh',g:.6},{t:w(b,8),fx:'pop',g:.7},{t:w(b,15),fx:'pop',g:.7},{t:w(b+2,0),fx:'whoosh',g:.9},{t:w(b+2,9),fx:'pop',g:.6},{t:w(b+2,13),fx:'pop',g:.6},{t:w(b+2,19),fx:'pop',g:.6},{t:w(b+2,25),fx:'pop',g:.6},{t:w(b+2,29),fx:'pop',g:.6},{t:w(b+6,8),fx:'whoosh',g:.6}]));
console.log('D', D, 'b', b);
