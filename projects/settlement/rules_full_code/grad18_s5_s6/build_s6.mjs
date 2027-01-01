import fs from 'node:fs';
import { timing, bd, photo, pair, page } from '../common/core.mjs';
const T = timing('s6', 148.45, 169.97); const w = T.w;
const B = [0, w(0,9)-.15, w(0,13)-.1, w(0,21)-.1, w(0,24)+.0, w(0,26)-.1, w(1,0)-.15, w(2,0)-.1, w(2,7)-.1, w(2,14)-.05, w(2,21)-.1, T.D];
// B: d1 | d2 | d3 | d4a | d4b | d5 | d6 | d7 | d8 | d9 ... (indexes below)
const ids = ['d1','d2','d3','d4a','d4b','d5','d6','d7','d8','d9'];
const B2 = [0, w(0,9)-.15, w(0,13)-.1, w(0,21)-.1, w(0,25)-.1, w(1,0)-.15, w(2,0)-.1, w(2,7)-.1, w(2,14)-.05, w(2,21)-.1, T.D];
const chart = (id, o) => `<div class="scene" id="${id}">${bd()}
<div class="cbar" id="${id}A" style="left:${o.ax}px;top:200px;height:320px;background:#3A6EA5"><b>2 YEARS</b></div><div class="cpr" id="${id}pA" style="left:${o.ax-20}px;top:104px;width:300px">&pound;2,070</div>
${o.both ? `<div class="cbar" id="${id}B" style="left:690px;top:280px;height:240px;background:#2A9D8F"><b>18 MONTHS</b></div><div class="cpr" id="${id}pB" style="left:640px;top:184px;width:360px;font-size:74px">&pound;1,552.50</div>` : ''}
<div class="ground"></div>
${o.br ? `<i class="dash" id="${id}d" style="left:330px;top:200px;width:620px"></i><div class="brk" id="${id}k" style="left:960px;top:200px;height:80px"></div><div class="tag sf" id="${id}t" style="left:985px;top:200px;font-size:30px;line-height:1.1;white-space:normal;width:250px">&asymp; &pound;518 CHEAPER</div>` : ''}
<div class="tag teal" id="${id}L" style="left:50px;top:34px;font-size:28px">HEALTHCARE SURCHARGE</div></div>`;
const css = `
.rc{left:90px;top:120px;width:470px;height:340px}.rc .big2{position:absolute;left:0;right:0;top:118px;text-align:center;font:400 150px/1 'Anton';color:#14213D}.rc .sm{position:absolute;left:0;right:0;top:84px;text-align:center;font:400 30px 'Anton';letter-spacing:4px;color:#D1495B}
.cbar{position:absolute;width:260px;border:5px solid #1B1613;box-shadow:8px 9px 0 #1B1613;opacity:0;z-index:14;transform-origin:50% 100%}.cbar b{position:absolute;left:0;right:0;top:12px;text-align:center;font:400 48px 'Anton';color:#F4EDE1;letter-spacing:2px}
.cpr{position:absolute;text-align:center;font:400 96px/1 'Anton';color:#F2A541;opacity:0;z-index:25;text-shadow:6px 7px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;white-space:nowrap}
.ground{position:absolute;left:250px;width:780px;top:524px;height:10px;background:#1B1613;z-index:13}
.dash{position:absolute;height:0;border-top:6px dashed #F4EDE1;opacity:0;z-index:16}.brk{position:absolute;width:16px;border:6px solid #F2A541;border-left:none;opacity:0;z-index:18}
.rs{position:absolute;left:300px;width:680px;height:150px;opacity:0;z-index:12}.rs .hd{height:46px;font-size:24px;padding-top:9px}.rs .nm{position:absolute;left:28px;top:70px;font:400 54px 'Anton';letter-spacing:2px}.rs .pr{position:absolute;right:28px;top:56px;font:400 78px 'Anton'}
.mo{position:absolute;width:72px;height:84px;border:3px solid #1B1613;background:#E9DCCB;font:400 32px 'Anton';color:#14213D;text-align:center;padding-top:24px;font-style:normal;opacity:0;z-index:14}
.xx{position:absolute;opacity:0;z-index:20;width:72px;height:84px}
.hc{left:395px;top:105px;width:470px;height:310px}.hc svg{position:absolute;left:150px;top:85px}`;
const body = `
<div class="scene" id="d1">${photo('ph1','assets/pound_notes.jpg')}<div class="card rc" id="rc"><div class="hd">VISA APPLICATION</div><div class="sm">APPLICATION FEE</div><div class="big2" id="p937">&pound;937</div></div></div>
<div class="scene" id="d2">${bd()}${pair(2)}<div class="card hc" id="hc"><div class="hd">HEALTHCARE SURCHARGE</div><svg width="170" height="170" viewBox="0 0 120 120"><path d="M60 104 C10 68 14 28 38 24 C50 22 58 30 60 38 C62 30 70 22 82 24 C106 28 110 68 60 104Z" fill="#D1495B" stroke="#1B1613" stroke-width="6" stroke-linejoin="round"/><path d="M60 42 V78 M42 60 H78" stroke="#F4EDE1" stroke-width="12" stroke-linecap="round"/></svg></div><div class="tag teal" id="tSur" style="left:455px;top:440px;font-size:30px">ON TOP OF THE FEE</div></div>
${chart('d3', { ax: 510 })}
${chart('d4a', { ax: 330, both: 1 })}
<div class="scene" id="d4b">${bd()}<div class="card rs" id="r1" style="top:130px"><div class="hd">HEALTHCARE SURCHARGE</div><div class="nm" style="color:#3A6EA5">2 YEARS</div><div class="pr" style="color:#3A6EA5">&pound;2,070</div></div><div class="card rs" id="r2" style="top:320px"><div class="hd" style="background:#2A9D8F">HEALTHCARE SURCHARGE</div><div class="nm" style="color:#2A9D8F">18 MONTHS</div><div class="pr" style="color:#2A9D8F">&pound;1,552.50</div></div></div>
<div class="scene" id="d5">${bd()}${pair(5)}<svg id="coin" viewBox="0 0 120 120" width="210" height="210" style="position:absolute;left:535px;top:120px;opacity:0;z-index:20"><circle cx="60" cy="60" r="52" fill="#F2A541" stroke="#1B1613" stroke-width="7"/><circle cx="60" cy="60" r="40" fill="none" stroke="#1B1613" stroke-width="3" stroke-dasharray="4 5"/><text x="60" y="82" text-anchor="middle" font-family="Anton" font-size="68" fill="#14213D">&pound;</text></svg><div class="tag sf" id="tCh" style="left:420px;top:380px;font-size:34px">SHORTER = CHEAPER?</div></div>
${chart('d6', { ax: 330, both: 1, br: 1 })}
<div class="scene" id="d7">${bd()}<div class="tag" id="t24" style="left:112px;top:150px;font-size:36px">2 YEARS = 24 MONTHS</div>${Array.from({length:24},(_,i)=>`<i class="mo" id="mo${i}" style="left:${112+(i%12)*84}px;top:${220+Math.floor(i/12)*104}px">${i+1}</i>`).join('')}${Array.from({length:6},(_,i)=>`<svg class="xx" id="xx${i}" viewBox="0 0 40 70" preserveAspectRatio="none" style="left:${112+((18+i)%12)*84}px;top:${324}px"><path d="M4 8 L36 62 M36 8 L4 62" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg>`).join('')}<div class="tag red" id="t6" style="left:628px;top:470px;font-size:44px">6 FEWER MONTHS</div><div class="tag teal" id="t18" style="left:112px;top:470px;font-size:34px">18 MONTHS</div></div>
<div class="scene" id="d8">${bd()}${pair(8)}<div class="tag teal" id="tWk" style="left:430px;top:200px;font-size:40px">TIME TO WORK</div><div class="tag sf" id="tSp" style="left:410px;top:290px;font-size:36px">TIME TO FIND A SPONSOR</div></div>
<div class="scene" id="d9">${bd()}${pair(9)}<svg id="scale" viewBox="0 0 460 330" width="460" height="330" style="position:absolute;left:410px;top:110px;opacity:0;z-index:20;overflow:visible"><path d="M230 70 V300 M170 300 H290" stroke="#1B1613" stroke-width="18" stroke-linecap="round"/><path d="M230 70 V300 M170 300 H290" stroke="#F4EDE1" stroke-width="8" stroke-linecap="round"/><g id="beam"><line x1="30" y1="70" x2="430" y2="70" stroke="#1B1613" stroke-width="18" stroke-linecap="round"/><line x1="30" y1="70" x2="430" y2="70" stroke="#F2A541" stroke-width="8" stroke-linecap="round"/><g id="panL"><path d="M30 70 L-10 190 M30 70 L70 190" stroke="#1B1613" stroke-width="4"/><rect x="-20" y="188" width="100" height="22" rx="8" fill="#2A9D8F" stroke="#1B1613" stroke-width="5"/></g><g id="panR"><path d="M430 70 L390 190 M430 70 L470 190" stroke="#1B1613" stroke-width="4"/><rect x="380" y="188" width="100" height="22" rx="8" fill="#D1495B" stroke="#1B1613" stroke-width="5"/></g></g></svg><div class="tag teal" id="tSv" style="left:398px;top:455px;font-size:28px">SAVE &asymp; &pound;518</div><div class="tag red" id="tLs" style="left:648px;top:455px;font-size:28px">LOSE 6 MONTHS</div></div>`;
const script = `
const B=${JSON.stringify(B2)};const ids=${JSON.stringify(ids)};
showShots(ids,B);drift(ids,B,[1,2,3,4,5,6,7,8,9]);
push('#ph1',[B[0],B[1]],1.02,1.16,[0,0,-3,-1]);
const grow=(q,t,d)=>tl.fromTo(q,{opacity:1,scaleY:0},{scaleY:1,duration:d||.5,ease:'power3.out'},t);
const price=(q,t)=>tl.fromTo(q,{opacity:0,scale:2.2,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'back.out(2)'},t);
// d1
card('#rc',B[0]+.05,-1.5);price('#p937',w(0,4)-.1);
// d2
actors(2,B[1],B[2],'N','N');card('#hc',B[1]+.1,-1);slide('#tSur',w(0,11),40);pv('#fs2','.arR',-40,w(0,10),.3);
// d3 bar A
slide('#d3L',B[2]+.1,-50);grow('#d3A',w(0,13)+.0);price('#d3pA',w(0,16));
// d4a both bars
slide('#d4aL',B[3]+.05,-50);tl.set('#d4aA',{opacity:1},B[3]);tl.set('#d4apA',{opacity:1},B[3]);grow('#d4aB',w(0,21));
tl.fromTo('#d4apB',{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.22,ease:'back.out(2)'},w(0,23));
// d4b receipts
card('#r1',B[4]+.05,-1);tl.fromTo('#r2',{opacity:0,y:90,rotation:5,scale:.85},{opacity:1,y:0,rotation:1,scale:1,duration:.45,ease:'back.out(1.5)'},B[4]+.35);
tl.fromTo('#r2 .pr',{scale:1},{scale:1.18,duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},w(0,30));
// d5 Alfie
actors(5,B[5],B[6],'T','N');tl.fromTo('#coin',{opacity:0,scale:.3,rotation:-30},{opacity:1,scale:1,rotation:0,duration:.4,ease:'back.out(1.8)'},w(1,0));slide('#tCh',w(1,2),40);
tiltH('#fa5',-6,w(1,0));pv('#fa5','.arR',130,w(1,2),.4);face('#fa5','H',w(1,5));
// d6 difference
tl.set('#d6A',{opacity:1},B[6]);tl.set('#d6B',{opacity:1},B[6]);tl.set('#d6pA',{opacity:1},B[6]);tl.set('#d6pB',{opacity:1},B[6]);slide('#d6L',B[6]+.05,-50);
tl.fromTo('#d6d',{opacity:0,scaleX:0,transformOrigin:'left center'},{opacity:1,scaleX:1,duration:.35,ease:E},w(2,1));
tl.fromTo('#d6k',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.3,ease:E},w(2,3));pop('#d6t',w(2,5),-3);
// d7 months
slide('#t24',B[7]+.05,-50);
for(let i=0;i<24;i++)tl.fromTo('#mo'+i,{opacity:0,y:30},{opacity:1,y:0,duration:.18,ease:E},B[7]+.2+i*.03);
for(let i=0;i<18;i++)tl.set('#mo'+i,{background:'#2A9D8F',color:'#F4EDE1'},B[7]+.2+i*.03+.2);
slide('#t18',B[7]+.9,-40);
for(let i=0;i<6;i++){tl.set('#mo'+(18+i),{background:'#E9DCCB',color:'#14213D55'},w(2,11)+i*.05);tl.fromTo('#xx'+i,{opacity:0,scale:1.8},{opacity:1,scale:1,duration:.15,ease:'back.out(2)'},w(2,11)+i*.07)}
pop('#t6',w(2,12),-3);
// d8
actors(8,B[8],B[9],'N','N');slide('#tWk',w(2,15)-.05,-50);slide('#tSp',w(2,17),50);face('#fa8','C',B[8]+.2);pv('#fs8','.arR',-35,w(2,14),.3);
// d9 balance
actors(9,B[9],D,'N','H');tl.fromTo('#scale',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:E},B[9]+.05);
tl.fromTo('#beam',{rotation:-9,svgOrigin:'230 70'},{rotation:0,svgOrigin:'230 70',duration:1.0,ease:'elastic.out(1,.4)'},w(2,21)+.1);
tl.set('#panL',{y:0},0);slide('#tSv',w(2,21),-40);slide('#tLs',w(2,23),40);
`;
fs.writeFileSync('index.html', page(T, css, body, script));
const cues = [[B2[1],'whoosh',.6],[w(0,4),'pop',.8],[B2[2],'whoosh',.5],[B2[3],'whoosh',.5],[w(0,16),'pop',.7],[B2[4],'whoosh',.5],[B2[5],'whoosh',.5],[B2[6],'whoosh',.5],[w(1,0),'pop',.6],[B2[7],'whoosh',.5],[w(2,5),'pop',.8],[B2[8],'whoosh',.5],[w(2,11),'paper-tap',.6],[B2[9],'whoosh',.5],[B2[10],'whoosh',.5],[w(2,21),'pop',.7]].map(([t,fx,g])=>({t:+t.toFixed(2),fx,g}));
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', T.D, 'B', B2.map(x => +x.toFixed(1)).join(' '));
