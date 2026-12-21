import fs from 'node:fs';
import { FIGCSS, timing, captions, CAPJS, BADGE, HEAD, PUP, AFJS, fig } from '../common/lib.mjs';
import { fig as figF } from '../common/figf.mjs';
import { row, PTCSS } from '../common/pt.mjs';
import { GCSS, bg, ticker, floaters, BGJS, MCSS, MOVEJS, note, coin } from '../common/pt2.mjs';
const WN = JSON.parse(fs.readFileSync('../../audio/windows.json'));
const T = timing('s2', WN.s2[0], WN.s2[1]), D = T.D, w = T.w;
const K = D / 54.47;
const C = captions(T, [
 [4,'First, the rule.',0,2],[4,'On a student visa,',3,6],[4,'you can work up to',7,11],[4,'20 hours a week',12,15],[4,'in term time.',16,18],[4,'In the holidays,',19,21],[4,'full-time work is allowed.',22,26],
 [5,'What if my course',0,3],[5,'is below degree level?',4,7],[6,'Then the limit is 10 hours.',0,5],[6,'And if your visa says',6,10],[6,'no work, you cannot work.',11,15],[6,'Always read your own visa first.',16,21],
 [7,'Now, the money.',0,2],[7,'Every hour you work,',3,6],[7,'you get paid.',7,9],[7,'By law, the minimum is',10,14],[7,'£12.71 an hour',15,18],[7,'at 21 and over,',19,22],[7,'so 20 hours is',23,26],[7,'at least £254 a week.',27,31],
 [8,'So a better paid job',0,4],[8,'means more money',5,7],[8,'for the same hours?',8,11],
 [9,'Exactly right, Alfie.',0,2],[9,'Here is a real week.',3,7],[9,'Four hours on Monday,',8,11],[9,'four on Wednesday,',12,14],[9,'twelve on Saturday.',15,17],[9,'That is twenty hours.',18,21],[9,'And that is your week.',22,26],
 [10,'And if I work 22 hours?',0,5],[11,'Then you went over the limit.',0,5],[11,'Do not do that in term time.',6,12],[11,'Count your hours every single week.',13,18],
 [12,'For 20 hours, not even Superman',0,5],[12,'could fit a second job.',6,10],[13,'Exactly. Even he needs sleep.',0,4],[13,'Count your hours.',5,7]]);
const P = (a) => a; // photo seq [time, file]
const seq0 = [[0,'clock.jpg'],[1.4,'mmu.jpg'],[3.0,'studwalk.jpg'],[4.6,'campus.jpg'],[5.4,'bigben.jpg'],[7.2,'oxford.jpg'],[8.1,'mmu.jpg'],[9.6,'studwalk.jpg'],[10.8,'campus.jpg'],[12.6,'clock.jpg'],[14.2,'mmu.jpg'],[16.0,'campus.jpg'],[17.2,'pounds.jpg'],[18.9,'oxford.jpg'],[20.4,'barista.jpg'],[21.8,'pounds.jpg'],[23.2,'studwalk.jpg'],[24.7,'pounds.jpg'],[26.2,'oxford.jpg'],[27.9,'barista.jpg'],[29.6,'bar.jpg'],[31.1,'studwalk.jpg'],[32.8,'campus.jpg'],[34.6,'mmu.jpg'],[36.0,'bar.jpg'],[37.4,'pounds.jpg'],[39.0,'clock.jpg'],[40.0,'bar.jpg'],[41.9,'bigben.jpg'],[43.5,'mmu.jpg'],[45.3,'clock.jpg'],[47.1,'clock.jpg'],[49.0,'campus.jpg'],[50.8,'studwalk.jpg'],[52.6,'oxford.jpg']];
const seq = seq0.map(([a,b]) => [+(a * K).toFixed(2), b]);
const pic = (id, src, x, y, wd, h, r) => `<div class="pic" id="${id}" style="left:${x}px;top:${y}px;width:${wd}px;height:${h}px;transform:rotate(${r}deg)"><img src="assets/${src}"/></div>`;
const g = (id, cls, x, y, fs, txt) => `<div class="glass ${cls}" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px">${txt}</div>`;
const day = (id, x, nm, h) => `<div class="day dd" id="${id}" style="left:${x}px;top:150px;width:150px;height:190px;background:rgba(244,237,225,.82)">${nm}<i>${h}</i></div>`;
const css = `${FIGCSS}${PTCSS}${GCSS}${MCSS}.tape{position:absolute;z-index:26;font:400 56px 'Anton';letter-spacing:3px;padding:6px 26px 8px;background:rgba(209,73,91,.92);color:#F4EDE1;outline:3px solid #1B1613;transform:rotate(-3deg);opacity:0;box-shadow:6px 7px 0 rgba(20,33,61,.5)}.cnt2{font-size:88px}
.sun2{position:absolute;width:130px;height:130px;border-radius:50%;background:radial-gradient(circle,#FFF2B0,#F2A541);border:6px solid #1B1613;opacity:0;z-index:19}
.fig{z-index:12}.cape{position:absolute;left:40px;top:200px;width:130px;height:280px;background:linear-gradient(160deg,#D1495B,#8E2438);clip-path:polygon(30% 0,100% 12%,70% 100%,0 85%);opacity:0;z-index:9}.ck{position:absolute;width:150px;height:150px;border-radius:50%;background:#F4EDE1;border:8px solid #1B1613;opacity:0;z-index:30}.ck u{position:absolute;left:50%;top:50%;width:6px;border-radius:3px;background:#14213D;transform-origin:50% 100%}.ck .h1{height:50px;margin-top:-50px}.ck .h2{height:36px;margin-top:-36px}`;
const html = HEAD(D, css) + `
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 ${bg('bgA', seq.map(s => s[1]))}
 ${floaters('f1', 8, 5)}
 ${g('g1','n',380,80,54,'THE 20-HOUR RULE')}${g('g2','s',420,80,46,'STUDENT VISA')}
 ${row('20HOURS', 270, 110, 120, 96, 0, 'tile r28 t20')}${g('g3','t',560,260,50,'A WEEK')}${g('g4','n',400,340,46,'IN TERM TIME')}
 <div class="sun2" id="sun" style="left:830px;top:90px"></div>${g('g5','s',360,80,52,'HOLIDAYS = FULL-TIME')}
 ${g('g6','n',360,80,46,'BELOW DEGREE LEVEL?')}${g('g7','s',380,90,52,'BELOW DEGREE = 10 HOURS')}
 <div class="tape" id="tp1" style="left:330px;top:170px">NO WORK ON VISA = NO WORK</div>${g('g8','r',420,300,50,'READ YOUR VISA FIRST')}
 ${g('g9','n',440,80,52,'NOW, THE MONEY')}${g('g10','t',400,80,50,'EVERY HOUR = PAID')}
 ${row('£12.71', 330, 100, 120, 96, 3, 'tile r28 t12')}${g('g11','s',760,240,48,'PER HOUR')}${g('g12','n',430,350,44,'AGE 21 AND OVER')}
 ${g('g13','n',330,80,46,'20 HOURS x £12.71 =')}<div class="glass s" id="g14" style="left:400px;top:170px;font-size:110px;padding:8px 30px 12px">£<span id="cv">0.00</span></div>${g('g15','t',560,330,52,'A WEEK')}
 ${g('g16','s',330,80,46,'BETTER JOB = MORE MONEY?')}${g('g17','t',450,90,60,'EXACTLY!')}
 ${day('d1',330,'MON','4H')}${day('d2',510,'WED','4H')}${day('d3',690,'SAT','12H')}
 ${g('g18','n',430,360,64,'<span id="hc">0</span>/20 HOURS')}${g('g19','s',420,450,46,'THAT IS YOUR WEEK')}
 ${g('g20','r',470,90,70,'22 HOURS?')}<div class="tape" id="tp2" style="left:340px;top:200px">OVER THE LIMIT</div>${g('g21','n',390,310,48,'NOT IN TERM TIME')}${g('g22','s',390,400,52,'COUNT YOUR HOURS')}
 ${g('g23','n',330,90,56,'NOT EVEN SUPERMAN')}${g('g24','t',400,90,50,'EVEN HE NEEDS SLEEP')}${g('g25','s',420,170,60,'COUNT YOUR HOURS')}
 <div class="cape" id="cape"></div>
 ${pic('p1','barista.jpg',360,340,210,140,-4)}${pic('p2','oxford.jpg',650,340,210,140,4)}${pic('p3','bigben.jpg',380,310,140,190,-3)}${pic('p4','bar.jpg',660,340,210,140,3)}${pic('p5','mmu.jpg',360,420,170,110,-3)}${pic('p6','studwalk.jpg',650,330,210,140,4)}
 ${note('n1', 440, 200, 20)}${note('n2', 620, 160, 10)}${note('n3', 520, 360, 20)}${note('n4', 700, 300, 10)}${note('n5', 380, 330, 20)}${coin('c1', 560, 330)}${coin('c2', 640, 350)}${coin('c3', 480, 300)}${coin('c4', 740, 360)}
 ${fig('Aa', 'alif', 60, 120, .78, false)}${figF('As', 'samf', 940, 120, .78, true)}
 ${ticker('tk', '20 HOURS A WEEK  ·  £12.71 PER HOUR  ·  £254.20 A WEEK  ·  HOLIDAYS: FULL-TIME')}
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
bgseq('bgA',0,D,${JSON.stringify(seq.map(s => s[0]))});floatUp('f1',0,D);tick('tk',0,D);
tl.set('#Aa,#As',{opacity:1},0);idle('#Aa',0,0,D);idle('#As',1,0,D);flap('#As','A',0,D);flap('#Aa','S',0,D);face('#Aa','N',0);face('#As','N',0);
// L4 rule
pop('#g1',0,1.4,-2);pop('#g2',1.4,3.2,2);tiles('.t20',${w(4,12)}-.1,5.1,.06);pop('#g3',${w(4,15)},5.2,3);pop('#g4',${w(4,16)},5.4,-2);
tl.fromTo('#sun',{opacity:0,scale:.3,rotation:-60},{opacity:1,scale:1,rotation:0,duration:.4,ease:'back.out(2)',immediateRender:false},${w(4,19)});tl.to('#sun',{rotation:60,duration:3,ease:'none'},${w(4,19)});tl.set('#sun',{opacity:0},8.1);pop('#g5',${w(4,19)}+.1,8.1,-2);
sticker('#p1',1.8,3.3,-4);sticker('#p6',5.6,7.2,4);
point('#As',${w(4,12)},'.arL',1.0);wave('#Aa',${w(4,19)},'.arR');
// L5-6
pop('#g6',${w(5,0)},9.9,-2);bounce('#Aa',${w(5,0)},3);face('#Aa','C',${w(5,0)});
pop('#g7',${w(6,0)},12.0,2);sticker('#p2',10.6,12.2,4);
tl.fromTo('#tp1',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(6,11)});tl.set('#tp1',{opacity:0},15.0);
pop('#g8',${w(6,16)},17.0,-2);point('#As',${w(6,16)},'.arR',1.2);shrug('#Aa',${w(6,13)});
// L7 money
pop('#g9',${w(7,0)},18.0,-2);pop('#g10',${w(7,3)},21.0,2);
['.mn.n1','.mn.n2','.cn.c1','.cn.c2','.mn.n3','.cn.c3'].forEach((q,i)=>{tl.fromTo(q,{opacity:0,y:-320,rotation:-30},{opacity:1,y:0,rotation:i*7-10,duration:.55,ease:'bounce.out',immediateRender:false},${w(7,3)}+i*.28);tl.set(q,{opacity:0},21.0)});
tiles('.t12',${w(7,15)},24.6,.06);pop('#g11',${w(7,17)},24.6,3);pop('#g12',${w(7,19)},24.6,-2);sticker('#p3',19.4,21.0,-3);
pop('#g13',${w(7,23)},28.0,-2);tl.fromTo('#g14',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(7,29)});tl.set('#g14',{opacity:0},28.2);countTo('#cv',0,254.2,${w(7,29)},1.3,v=>v.toFixed(2));pop('#g15',${w(7,30)},28.0,3);
face('#As','H',${w(7,29)});jump('#Aa',${w(7,29)}+.3,80);
// L8-9
pop('#g16',${w(8,0)},31.0,-2);face('#Aa','C',${w(8,0)});point('#Aa',${w(8,8)},'.arL',1);
pop('#g17',${w(9,0)},32.6,2);nod('#As',${w(9,0)},2);face('#Aa','H',${w(9,0)});bounce('#Aa',${w(9,0)},3);
sticker('#p4',29.8,31.0,3);
tl.fromTo('#d1',{opacity:0,y:-200,scale:.7},{opacity:1,y:0,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},${w(9,8)});
tl.fromTo('#d2',{opacity:0,y:-200,scale:.7},{opacity:1,y:0,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},${w(9,12)});
tl.fromTo('#d3',{opacity:0,y:-200,scale:.7},{opacity:1,y:0,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},${w(9,15)});
tl.set('.dd',{opacity:0},40.0);
point('#Aa',${w(9,15)},'.arL',1);
tl.fromTo('#g18',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.25,ease:'back.out(2)',immediateRender:false},${w(9,18)});tl.set('#g18',{opacity:0},40.0);
countTo('#hc',0,20,${w(9,18)},1.0,v=>Math.round(v));pop('#g19',${w(9,22)},40.0,-2);
jump('#As',${w(9,22)},50);
// L10-11 over the limit
pop('#g20',${w(10,0)},41.8,-2);face('#Aa','S',${w(10,0)});tl.to('#Aa .arL',{rotation:160,svgOrigin:'96 220',duration:.2},${w(10,0)}).to('#Aa .arR',{rotation:-160,svgOrigin:'204 220',duration:.2},${w(10,0)});tl.to('#Aa .arL,#Aa .arR',{rotation:0,duration:.3},41.8);
tl.fromTo('#tp2',{opacity:0,y:-90,rotation:-12},{opacity:1,y:0,rotation:-3,duration:.3,ease:'back.out(1.6)',immediateRender:false},${w(11,0)}+.1);tl.set('#tp2',{opacity:0},43.4);
pop('#g21',${w(11,6)},45.2,2);pop('#g22',${w(11,13)},47.0,-2);shrug('#As',${w(11,6)});sticker('#p5',43.6,45.2,-3);face('#Aa','T',${w(11,0)});face('#Aa','C',${w(11,13)});
// L12-13 Superman joke: Alfie cape + hero pose, then laugh reactions
const j0=${w(12,5)};
tl.fromTo('#cape',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,immediateRender:false},j0-.1);tl.fromTo('#cape',{rotation:0},{rotation:-8,transformOrigin:'50% 0%',duration:.3,yoyo:true,repeat:5,ease:'sine.inOut'},j0);
pop('#g23',${w(12,5)},${w(13,0)}/K,-2);face('#Aa','H',j0);tl.to('#Aa .arR',{rotation:-170,svgOrigin:'204 220',duration:.2},j0).to('#Aa .arL',{rotation:20,svgOrigin:'96 220',duration:.2},j0);lean('#Aa',-8,j0,.2);jump('#Aa',j0+.5,60);
tl.set('#cape',{opacity:0},${w(13,0)}+.1);tl.to('#Aa .arR,#Aa .arL',{rotation:0,duration:.3},${w(13,0)});lean('#Aa',0,${w(13,0)},.3);
face('#As','T',${w(13,0)});pop('#g24',${w(13,1)},${w(13,5)}/K,2);pop('#g25',${w(13,5)},D/K,-2);
face('#Aa','H',${w(13,4)});bounce('#Aa',${w(13,4)},4);face('#As','H',${w(13,4)}+.2);nod('#As',${w(13,4)}+.2,2);
${CAPJS}
AnimeFinish.twos(tl,['.glass','.tape','.tile'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:0,fx:'whoosh',g:.6},{t:w(4,12),fx:'pop',g:.7},{t:w(6,11),fx:'pop',g:.8},{t:w(7,3),fx:'pop',g:.6},{t:w(7,29),fx:'pop',g:.9},{t:w(9,8),fx:'pop',g:.6},{t:w(9,15),fx:'pop',g:.6},{t:w(11,0),fx:'pop',g:.8},{t:w(12,2),fx:'whoosh',g:.7}]));
console.log('D', D);
