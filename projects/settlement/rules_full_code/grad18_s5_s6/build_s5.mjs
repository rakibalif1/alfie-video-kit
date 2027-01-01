import fs from 'node:fs';
import { timing, bd, photo, pair, page } from '../common/core.mjs';
const T = timing('s5', 116.85, 148.45); const w = T.w;
// shot boundaries (scene time). token idx per script text
const B = [0, w(0,4)-.05, w(0,12)-.1, w(0,19)+.05, w(0,24)-.1, w(0,28,2)+.35, w(2,0)-.15, w(2,11)-.15, w(2,20)-.1, w(3,0)-.1, w(3,8)-.1, w(3,17)-.1, w(3,22)-.1, T.D];
// ids: a1 westminster | a2 treasury+newspaper | a3 2 YEARS tile | a4 gate photo | a4b quote card | a5 Alfie asks | a6 how qualify | a7 list not published | a8 plan vs rule | a9 safe way | a10 calendar | a11 padlock | a12 gov.uk
const ids = ['a1','a2','a3','a4','a4b','a5','a6','a7','a8','a9','a10','a11','a12'];
const cal = () => { let h = ['M','T','W','T','F','S','S'].map((d,i)=>`<b class="dn" style="left:${i*58}px;top:0">${d}</b>`).join(''); for (let d=1; d<=31; d++){ const p=d, c=p%7, r=Math.floor(p/7); h+=`<i class="cell" data-d="${d}" style="left:${c*58}px;top:${28+r*50}px">${d}</i>`; } return `<div class="cal" id="cal" style="left:430px;top:130px"><div class="hd">DECEMBER 2026</div><div class="g">${h}<span class="ring" style="left:${3*58-6}px;top:${28+4*50-6}px"></span></div></div>`; };
const css = `
.news{left:740px;top:110px;width:440px;height:340px}.news .mast{position:absolute;left:0;right:0;top:0;height:92px;background:#14213D;color:#F4EDE1;font:400 62px 'Anton';letter-spacing:6px;text-align:center;padding-top:12px}
.news .dt{position:absolute;left:0;right:0;top:100px;text-align:center;font:400 44px 'Anton';color:#D1495B;letter-spacing:4px}
.tile{position:absolute;display:flex;align-items:center;justify-content:center;font:400 130px/1 'Anton';border:5px solid #1B1613;box-shadow:8px 9px 0 #1B1613;opacity:0;z-index:20;color:#F4EDE1;background:#2A9D8F;white-space:nowrap}
.q{left:330px;top:120px;width:610px;height:440px}.q .hd{background:#F2A541;color:#14213D;font-size:26px}
.qf{position:absolute;left:34px;right:20px;font:400 44px/1.05 'Anton';letter-spacing:1px;color:#14213D;opacity:0;border-left:10px solid #F2A541;padding-left:18px}.qf em{font-style:normal;color:#D1495B}
.slot{position:absolute;left:30px;width:36px;height:36px;border:5px solid #14213D;background:#fff}.slotq{position:absolute;left:84px;font:400 40px 'Anton';color:#14213D99;letter-spacing:6px}
.doc{left:380px;top:110px;width:520px;height:400px}.bar{position:absolute;left:30px;height:26px;background:#14213D}
.qm{position:absolute;font:400 300px/1 'Anton';color:#F2A541;opacity:0;z-index:25;text-shadow:9px 10px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613}
.strike{position:absolute;height:12px;background:#D1495B;opacity:0;z-index:30;transform-origin:left center;box-shadow:3px 3px 0 #1B1613}
.br{left:385px;top:110px;width:480px;height:340px}.br .url{position:absolute;left:24px;right:24px;top:76px;height:48px;border:4px solid #14213D;border-radius:26px;background:#fff;font:400 30px/40px 'Anton';letter-spacing:2px;padding-left:20px;color:#14213D}
.br .res{position:absolute;left:24px;right:24px;height:70px;border:4px solid #14213D;background:#E9DCCB;font:400 28px/62px 'Anton';letter-spacing:1px;padding-left:18px}`;
const body = `
<div class="scene" id="a1">${photo('ph1','assets/westminster.jpg','')}<div class="big" id="bTw" style="left:60px;top:110px;font-size:170px">THE TWIST</div></div>
<div class="scene" id="a2">${photo('ph2','assets/treasury_bldg.jpg')}<div class="card news" id="news"><div class="mast">BUDGET</div><div class="dt">28 OCT 2026</div><i class="ln" style="top:176px"></i><i class="ln" style="top:206px;right:120px"></i><i class="ln" style="top:236px"></i><i class="ln" style="top:266px;right:80px"></i><i class="ln" style="top:296px"></i></div></div>
<div class="scene" id="a3">${bd()}${pair(3)}<div class="tag blue" id="tGV" style="left:480px;top:140px">GRADUATE VISA</div><div class="tile" id="tl2" style="left:420px;top:215px;width:430px;height:190px;font-size:104px">2 YEARS</div></div>
<div class="scene" id="a4">${photo('ph4','assets/birmingham_gate.jpg','<div class="tag" id="tHC" style="left:50px;top:60px;margin-top:70px">high-compliance</div><div class="tag sf" id="tUni" style="left:50px;top:196px">universities</div>')}</div>
<div class="scene" id="a4b">${bd()}<div class="card q" id="qc"><div class="hd">REPORTED FROM THE BUDGET</div><div class="qf" id="q1" style="top:96px">&ldquo;&hellip;<em>two years</em>&hellip;</div><div class="qf" id="q2" style="top:178px">&hellip;high-compliance universities&hellip;</div><div class="qf" id="q3" style="top:300px">&hellip;strong labour market outcomes&hellip;&rdquo;</div></div></div>
<div class="scene" id="a5">${bd()}${pair(5)}<div class="qm" id="qm" style="left:565px;top:110px">?</div><div class="tag sf" id="t2q" style="left:410px;top:440px;font-size:30px">2 YEARS AFTER JANUARY?</div></div>
<div class="scene" id="a6">${bd()}${pair(6)}<div class="card" id="hq" style="left:385px;top:125px;width:490px;height:340px"><div class="hd">HOW A UNIVERSITY QUALIFIES</div>${[0,1,2].map(i=>`<i class="slot" style="top:${100+i*72}px"></i><span class="slotq" style="top:${98+i*72}px">? ? ? ?</span>`).join('')}</div></div>
<div class="scene" id="a7">${photo('ph7','assets/westminster.jpg')}<div class="card doc" id="doc"><div class="hd">LIST OF UNIVERSITIES</div>${[0,1,2,3,4].map(i=>`<i class="bar" style="top:${96+i*50}px;width:${300+((i*83)%170)}px"></i>`).join('')}</div><div class="tag red" id="tWh" style="left:80px;top:300px">WHICH ONES?</div><div class="tag red" id="tNP" style="left:430px;top:420px;font-size:44px;transform:rotate(-4deg)">NOT PUBLISHED YET</div></div>
<div class="scene" id="a8">${bd()}${pair(8)}<div class="tag sf" id="tPl" style="left:430px;top:240px;font-size:72px">PLAN</div><div class="tag teal" id="tRu" style="left:640px;top:240px;font-size:72px">RULE</div><i class="strike" id="stk" style="left:630px;top:292px;width:250px;transform:rotate(-4deg)"></i></div>
<div class="scene" id="a9">${bd()}${pair(9)}<svg id="shield" viewBox="0 0 120 140" width="230" height="270" style="position:absolute;left:525px;top:120px;opacity:0;z-index:20"><path d="M60 6 L110 24 V70 Q110 112 60 134 Q10 112 10 70 V24 Z" fill="#2A9D8F" stroke="#1B1613" stroke-width="7" stroke-linejoin="round"/><path d="M34 70 L54 92 L88 46" fill="none" stroke="#F4EDE1" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="tag teal" id="tSafe" style="left:455px;top:410px">THE SAFE WAY TO THINK</div></div>
<div class="scene" id="a10">${bd()}${pair(10)}${cal()}<div class="tag teal" id="tBy" style="left:440px;top:520px;font-size:32px">APPLY BY 31 DEC</div></div>
<div class="scene" id="a11">${bd()}${pair(11)}<svg id="lock" viewBox="0 0 120 150" width="210" height="260" style="position:absolute;left:535px;top:110px;opacity:0;z-index:20"><path d="M32 66 V44 Q32 14 60 14 Q88 14 88 44 V66" fill="none" stroke="#1B1613" stroke-width="22" stroke-linecap="round"/><path d="M32 66 V44 Q32 14 60 14 Q88 14 88 44 V66" fill="none" stroke="#C9CFD8" stroke-width="12" stroke-linecap="round"/><rect x="12" y="62" width="96" height="76" rx="10" fill="#F2A541" stroke="#1B1613" stroke-width="7"/><circle cx="60" cy="96" r="10" fill="#1B1613"/><rect x="55" y="98" width="10" height="24" fill="#1B1613"/></svg><div class="tag sf" id="tLk" style="left:455px;top:400px;font-size:44px">2 YEARS LOCKED IN</div></div>
<div class="scene" id="a12">${bd()}${pair(12)}<div class="card br" id="br"><div class="hd">BROWSER</div><div class="url" id="url">www.gov.uk</div><div class="res" style="top:150px">Graduate visa &middot; official list</div><div class="res" style="top:236px;opacity:.55;font-size:24px">Universities &middot; updates</div></div><div class="tag blue" id="tOff" style="left:440px;top:480px;font-size:32px">OFFICIAL LIST ONLY</div></div>
<div class="tape" id="tape">REPORTED &middot; NOT YET IN THE RULES</div>`;
const script = `
const B=${JSON.stringify(B)};const ids=${JSON.stringify(ids)};
showShots(ids,B);drift(ids,B,[2,4,5,6,8,9,10,11,12]);
push('#ph1',[B[0],B[1]],1.02,1.14,[0,0,-2,0]);push('#ph2',[B[1],B[2]],1.02,1.16,[0,0,-3,-1]);push('#ph4',[B[3],B[4]],1.02,1.16,[0,0,-2,-2]);push('#ph7',[B[7],B[8]],1.14,1.02,[-3,0,0,0]);
// a1
pop('#bTw',w(0,2)-.1);
// a2 newspaper + tape (tape stays on for the whole scene)
card('#news',B[1]+.1,2);
tl.fromTo('#tape',{opacity:0,scale:2.2,rotation:-10},{opacity:1,scale:1,rotation:-2,duration:.25,ease:'back.out(2)'},w(0,11)-.05);
// a3
actors(3,B[2],B[3],'N','N');slide('#tGV',w(0,13)-.05,-50);
tl.fromTo('#tl2',{opacity:0,scale:2.2,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'back.out(2)'},w(0,17)-.1);
pv('#fs3','.arR',-42,w(0,15),.3);pv('#fs3','.arR',-6,B[3]-.1,.5,'sine.inOut');
// a4 photo + a4b quote
slide('#tHC',w(0,22)-.05,-60);slide('#tUni',w(0,23)-.02,-60);
card('#qc',B[4]+.05,-1);
tl.fromTo('#q1',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,ease:E},B[4]+.1).fromTo('#q2',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,ease:E},B[4]+.45).fromTo('#q3',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,ease:E},w(0,25)-.05);
// a5 Alfie asks (hopeful then curious)
actors(5,B[5],B[6],'H','N');tl.fromTo('#qm',{opacity:0,scale:2.4,rotation:-10},{opacity:1,scale:1,rotation:-4,duration:.25,ease:'back.out(2)'},w(1,0)+.1);slide('#t2q',w(1,5),40);
tiltH('#fa5',-6,w(1,0));pv('#fa5','.arR',130,w(1,3),.4);face('#fa5','C',w(1,7));
// a6 how does a university qualify
actors(6,B[6],B[7],'N','N');card('#hq',B[6]+.1,-1.5);
document.querySelectorAll('#hq .slot').forEach((s,i)=>tl.fromTo(s,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.2,ease:'back.out(2)'},w(2,6)+i*.18));
face('#fa6','T',B[6]+.2);tiltH('#fa6',6,B[6]+.2);pv('#fs6','.arR',-30,w(2,1),.3);
// a7 list not published
card('#doc',B[7]+.05,-1);tl.fromTo('#doc .bar',{scaleX:0,transformOrigin:'left center'},{scaleX:1,duration:.3,stagger:.12,ease:E},B[7]+.35);
slide('#tWh',w(2,12)-.1,-60);pop('#tNP',w(2,17)-.05,-4);
// a8 plan not a rule
actors(8,B[8],B[9],'N','N');pop('#tPl',w(2,22)-.05,-3);slide('#tRu',w(2,25)-.05,40);
tl.fromTo('#stk',{opacity:0,scaleX:0},{opacity:1,scaleX:1,duration:.25,ease:E},w(2,26)-.05);
pv('#fs8','.arR',-40,w(2,21),.3);face('#fa8','C',B[8]+.5);
// a9 safe way
actors(9,B[9],B[10],'N','N');tl.fromTo('#shield',{opacity:0,scale:.3,rotation:-12},{opacity:1,scale:1,rotation:0,duration:.4,ease:'back.out(1.8)'},w(3,3));slide('#tSafe',w(3,4),40);pv('#fs9','.arR',-40,w(3,4),.3);
// a10 calendar 31 Dec
actors(10,B[10],B[11],'N','N');card('#cal',B[10]+.1,-1.5);
tl.fromTo('#cal .ring',{opacity:0,scale:2.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)'},w(3,11)+.05);
tl.fromTo('#cal .cell[data-d="31"]',{background:'#fffc'},{background:'#F2A541',duration:.01},w(3,11)+.05);
slide('#tBy',w(3,11)-.05,-50);face('#fa10','C',B[10]+.3);
// a11 lock
actors(11,B[11],B[12],'N','H');tl.fromTo('#lock',{opacity:0,scale:.3,y:-60},{opacity:1,scale:1,y:0,duration:.4,ease:'bounce.out'},w(3,17));pop('#tLk',w(3,18),-3);face('#fs11','H',w(3,17));
// a12 gov.uk
actors(12,B[12],D,'N','N');card('#br',B[12]+.1,-1);slide('#tOff',w(3,30),40);
tl.fromTo('#br .res',{opacity:0,x:-40},{opacity:1,x:0,duration:.3,stagger:.2,ease:E},w(3,29));
tl.to('#br .url',{boxShadow:'0 0 0 6px #F2A541',duration:.3,yoyo:true,repeat:3},w(3,25));
pv('#fs12','.arR',-40,w(3,25),.3);face('#fa12','H',w(3,29));
const cues=[[B[1],'whoosh',.6],[w(0,2),'pop',.8],[w(0,11),'pop',.9],[B[2],'whoosh',.5],[w(0,17),'pop',.7],[B[3],'whoosh',.5],[B[4],'whoosh',.5],[w(1,0),'pop',.6],[B[6],'whoosh',.5],[B[7],'whoosh',.5],[w(2,17),'pop',.7],[B[8],'whoosh',.5],[w(2,22),'pop',.7],[B[9],'whoosh',.5],[B[10],'whoosh',.5],[B[11],'whoosh',.5],[w(3,17),'pop',.8],[B[12],'whoosh',.5],[w(3,29),'paper-tap',.6]];
window.__cues=cues;`;
let html = page(T, css, body, script);
// cues file written at build time too
const cues = [[B[1],'whoosh',.6],[w(0,2),'pop',.8],[w(0,11),'pop',.9],[B[2],'whoosh',.5],[w(0,17),'pop',.7],[B[3],'whoosh',.5],[B[4],'whoosh',.5],[w(1,0),'pop',.6],[B[6],'whoosh',.5],[B[7],'whoosh',.5],[w(2,17),'pop',.7],[B[8],'whoosh',.5],[w(2,22),'pop',.7],[B[9],'whoosh',.5],[B[10],'whoosh',.5],[B[11],'whoosh',.5],[w(3,17),'pop',.8],[B[12],'whoosh',.5],[w(3,29),'paper-tap',.6]].map(([t,fx,g])=>({t:+t.toFixed(2),fx,g}));
fs.writeFileSync('index.html', html); fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', T.D, 'B', B.map(x => +x.toFixed(1)).join(' '));
