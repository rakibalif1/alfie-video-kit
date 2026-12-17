import fs from 'node:fs';
import { fig, FIGCSS } from './figs2.mjs';
const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
const R = '/home/user/settlement/rules_full/audio/';
const ALL = JSON.parse(fs.readFileSync(R + 'lines115.json')).filter(l => l.scene === 's3');
const W0 = 37.5, D = +(82.6 - 37.5).toFixed(2);
let WD = null; try { WD = JSON.parse(fs.readFileSync(R + 'words.json')); } catch (e) {}
let est = 0;
const lines = ALL.map(l => {
  const t = l.text.split(/\s+/); const s = l.start - W0; let ws;
  const e = WD && WD.find(x => x.i === l.i);
  if (e && e.words.length === t.length) { let sc = 1; const last = e.words[e.words.length - 1][2]; if (last > l.dur * 1.12) sc = 1 / 1.15;
    ws = e.words.map((x, k) => [t[k], s + x[1] * sc, s + x[2] * sc]); }
  else if (e) { // counts differ: map by cumulative letter fraction through the ASR word spans
    const sc = e.words[e.words.length - 1][2] > l.dur * 1.12 ? 1 / 1.15 : 1; const pts = []; let c = 0; const tot = e.words.reduce((a, x) => a + x[0].length, 0);
    e.words.forEach(x => { pts.push([c / tot, x[1] * sc]); c += x[0].length; pts.push([c / tot, x[2] * sc]); });
    const at = f => { for (let i = 1; i < pts.length; i++) if (f <= pts[i][0] + 1e-9) { const [f0, t0] = pts[i - 1], [f1, t1] = pts[i]; return f1 === f0 ? t1 : t0 + (t1 - t0) * (f - f0) / (f1 - f0); } return pts[pts.length - 1][1]; };
    const stot = t.reduce((a, x) => a + x.length, 0); let cc = 0;
    ws = t.map(x => { const a = at(cc / stot); cc += x.length; const b = at(cc / stot); return [x, s + a, s + Math.max(a + .05, b - .02)]; }); }
  else { est++; const tot = t.reduce((a, w) => a + w.length + 2, 0); let c = s; ws = t.map(w => { const d = l.dur * (w.length + 2) / tot; const r = [w, c, c + d * .9]; c += d; return r; }); }
  return { who: l.who, s, d: l.dur, ws };
});
const w = (li, k, e = 1) => lines[li].ws[k][e];
// caption chunks: <=5 words, break after punctuation
const chunks = []; lines.forEach((L, li) => { let a = 0; L.ws.forEach(([t], k) => { if (k - a >= 4 || /[.,?]$/.test(t) || k === L.ws.length - 1) { chunks.push({ li, a, b: k }); a = k + 1; } }); });
chunks.forEach(c => { c.t0 = w(c.li, c.a, 1) - .0; c.t0 = lines[c.li].ws[c.a][1] - .06; c.t1 = lines[c.li].ws[c.b][2] + .25; });
chunks.forEach((c, i) => { if (chunks[i + 1] && c.t1 > chunks[i + 1].t0) c.t1 = chunks[i + 1].t0 - .01; });
const flat = []; lines.forEach((L, li) => L.ws.forEach((x, k) => flat.push({ li, k, w: x[0], a: x[1], b: x[2], who: L.who })));
const capHtml = chunks.map((c, ci) => `<div class="cap" id="cap${ci}"><span class="pill">${flat.filter(x => x.li === c.li && x.k >= c.a && x.k <= c.b).map(x => `<span class="w" data-i="${flat.indexOf(x)}">${x.w}</span>`).join(' ')}</span></div>`).join('');
// shot boundaries (scene time)
const B = [0, w(0, 11, 1) - .2, w(0, 21, 1) - .12, lines[1].s - .12, lines[4].s - .1, w(4, 24, 1) - .1, w(4, 41, 1) - .05, lines[5].s - .1, lines[6].s - .1, D];
// January 2027: 1 Jan = Friday; Monday-first grid
const cal = id => { let h = ['M','T','W','T','F','S','S'].map((d, i) => `<b class="dn" style="left:${i * 58}px;top:0">${d}</b>`).join(''); for (let d = 1; d <= 31; d++) { const p = d + 3, c = p % 7, r = Math.floor(p / 7); h += `<i class="cell" data-d="${d}" style="left:${c * 58}px;top:${28 + r * 50}px">${d}</i>`; } return `<div class="cal c${id.slice(-1)}" id="${id}"><div class="hd">JANUARY 2027</div><div class="g">${h}<span class="ring" style="left:${(27 + 3) % 7 * 58 - 6}px;top:${28 + Math.floor(30 / 7) * 50 - 6}px"></span></div></div>`; };
const blocks = Array.from({ length: 10 }, (_, i) => `<i class="blk" id="bk${i}" style="left:${i * 50}px">${i + 1}</i>`).join('');
const WIN = JSON.parse(fs.readFileSync('assets/windows.json'));
const winDivs = th => WIN[th].map(([x, y, w, h], i) => `<i class="win ${th}" data-k="${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('');
const bd = (n) => `<div class="plane bgp"><img src="assets/sky_dusk.jpg"/></div><div class="plane bgp"><img src="assets/far_dusk.png"/></div><div class="plane bgp"><img src="assets/near_dusk.png"/>${winDivs('dusk')}</div><div class="plane bgp"><img src="assets/ground_dusk.png"/></div><div class="plane bgp"><img src="assets/bokeh.png"/></div>`;
const css = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#14213D}
.scene{position:absolute;inset:0;overflow:hidden;opacity:0}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px}.plane img{width:100%;height:100%;display:block;position:absolute;left:0;top:0}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85);opacity:.7}
.ph{position:absolute;inset:0;overflow:hidden}.ph img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
.tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,33,61,.45),rgba(20,33,61,.1) 40%,rgba(242,165,65,.18));mix-blend-mode:multiply}
.frame{position:absolute;inset:10px;border:6px solid #F4EDE1;outline:4px solid #1B1613;z-index:15;pointer-events:none}
${FIGCSS}
.cap{position:absolute;left:0;right:0;bottom:30px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.88);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px;color:#F4EDE1}.pill .w.on{color:#F2A541}
.badge{position:absolute;right:10px;bottom:4px;z-index:85;font:700 15px 'Archivo Black',sans-serif;color:#F4EDE1;background:rgba(12,18,40,.8);padding:2px 10px;border-radius:10px;letter-spacing:.3px}
.tag{position:absolute;font:400 34px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:20}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}
.cal{position:absolute;width:420px;height:370px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:12}
.cal.c1{left:90px;top:130px}.cal.c2{left:640px;top:190px}
.cal .hd{position:absolute;left:0;right:0;top:0;height:56px;background:#D1495B;color:#F4EDE1;font:400 36px 'Anton';letter-spacing:4px;text-align:center;padding-top:7px;border-bottom:4px solid #1B1613}
.cal .g{position:absolute;left:8px;top:68px;width:406px;height:290px}.dn{position:absolute;width:56px;text-align:center;font:400 20px 'Anton';color:#D1495B}
.cell{position:absolute;width:56px;height:46px;border:2px solid #14213D66;font:700 22px 'Archivo Black';color:#14213D;text-align:center;padding-top:8px;font-style:normal;background:#fffc}
.ring{position:absolute;border:6px solid #D1495B;border-radius:50%;opacity:0;width:70px;height:62px}
.big{position:absolute;font:400 150px/1 'Anton';white-space:nowrap;opacity:0;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;z-index:25}
.stamp{position:absolute;font:400 84px/1 'Anton';color:#D1495B;border:9px solid #D1495B;padding:6px 22px 10px;letter-spacing:4px;opacity:0;z-index:25;background:#F4EDE1ee;white-space:nowrap}
.ilr{position:absolute;left:340px;top:130px;width:600px;height:340px;background:#F4EDE1;outline:5px solid #1B1613;box-shadow:14px 16px 0 rgba(20,33,61,.6);opacity:0;z-index:12}
.ilr .hd{position:absolute;left:0;right:0;top:0;height:62px;background:#14213D;color:#F4EDE1;font:400 30px 'Anton';letter-spacing:3px;text-align:center;padding-top:14px}
.ilr .b{position:absolute;left:30px;top:96px;font:400 150px/1 'Anton';color:#14213D}.ilr .t{position:absolute;left:290px;top:112px;font:400 34px/1.25 'Anton';color:#2A9D8F;letter-spacing:2px}
.strip{position:absolute;left:390px;top:96px;width:500px;height:52px;opacity:0;z-index:20}.blk{position:absolute;top:0;width:46px;height:52px;border:3px solid #1B1613;background:#F4EDE1;font:400 26px 'Anton';color:#14213D;text-align:center;padding-top:7px;font-style:normal}
.cnt{position:absolute;left:390px;width:500px;text-align:center;top:156px;font:400 120px/1 'Anton';color:#F2A541;opacity:0;z-index:25;text-shadow:6px 7px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613}
.lane{position:absolute;left:380px;width:520px;padding:8px 18px 12px;font:400 40px/1.1 'Anton';color:#F4EDE1;outline:4px solid #1B1613;box-shadow:8px 8px 0 #1B1613;opacity:0;z-index:20;letter-spacing:2px;text-align:center}
.slip{position:absolute;right:70px;top:300px;width:310px;height:230px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:10px 12px 0 rgba(20,33,61,.7);z-index:22;opacity:0;font:400 24px 'Anton';color:#14213D;padding:14px 18px;letter-spacing:1px}
.slip i{display:block;height:10px;background:#14213D33;margin:9px 0;font-style:normal}.slip b{display:block;font:400 54px 'Anton';color:#2A9D8F;margin-top:12px}
.flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90;pointer-events:none}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}#paper img{width:100%;height:100%;object-fit:cover}`;
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&display=swap"/><style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
<div class="scene" id="a1">${bd()}${cal('cal1')}<div class="stamp" id="st1" style="left:700px;top:250px;transform:rotate(-6deg)">27 JAN 2027</div><div class="tag teal" id="tNew" style="left:720px;top:130px">NEW RULES START</div></div>
<div class="scene" id="a2"><div class="ph" id="ph2"><img src="assets/r/tower_city.jpg"/></div><div class="tint"></div><div class="frame"></div><div class="tag" id="tSW" style="left:50px;top:50px">Skilled Worker</div><div class="tag sf" id="tWait" style="left:50px;top:116px">how long to wait?</div></div>
<div class="scene" id="a3">${bd()}<div class="ilr" id="ilr"><div class="hd">UK IMMIGRATION &middot; STATUS</div><div class="b">ILR</div><div class="t">INDEFINITE<br>LEAVE<br>TO REMAIN</div></div><div class="tag teal" id="tSet" style="left:420px;top:500px">"SETTLE" MEANS THIS</div></div>
<div class="scene" id="a4">${bd()}<div class="strip" id="strip">${blocks}</div><div class="cnt" id="cnt">5?</div>${fig('fa','alif',140,176,.75,false)}${fig('fs','sam',885,176,.75,true)}<div class="tag teal" id="tRules" style="left:540px;top:372px;transform:rotate(-2deg);font-size:30px">IN THE RULES</div><div class="tag sf" id="tExc" style="left:520px;top:420px;transform:rotate(2deg);font-size:30px">5 = THE EXCEPTION</div></div>
<div class="scene" id="a5"><div class="ph" id="ph5"><img src="assets/r/office_morelondon.jpg"/></div><div class="tint"></div><div class="frame"></div><div class="tag" id="tL1" style="left:50px;top:50px">Lane 1 &middot; 5 years</div><div class="big" id="n50" style="left:50px;top:116px;color:#F2A541;font-size:130px">&pound;50,271+</div><div class="tag teal" id="tRate" style="left:50px;top:262px">AND the going rate</div><div class="tag red" id="tBoth" style="left:50px;top:330px">YOU NEED BOTH</div><div class="slip" id="slip">PAYSLIP<i></i><i></i><i style="width:60%"></i>SALARY<b>&pound;50,271</b></div></div>
<div class="scene" id="a6"><div class="ph" id="ph6"><img src="assets/r/hosp_corridor.jpg" style="height:1707px;object-fit:fill"/></div><div class="tint"></div><div class="frame"></div><div class="tag" id="tL2" style="left:50px;top:50px">Lane 2 &middot; public service</div><div class="tag sf" id="tHE" style="left:50px;top:116px">health &middot; education</div><div class="big" id="n25" style="left:50px;top:180px;color:#F2A541;font-size:120px">&pound;25,000+</div><div class="tag teal" id="tFl" style="left:50px;top:316px">a lower floor</div></div>
<div class="scene" id="a6b"><div class="ph" id="ph6b"><img src="assets/r/nurse_bp.jpg"/></div><div class="tint"></div><div class="frame"></div><div class="tag" id="tDeg" style="right:50px;top:50px">degree-level jobs</div></div>
<div class="scene" id="a7">${bd()}<div class="lane" id="ln1" style="top:210px;background:#2A9D8F">5 YEARS &middot; &pound;50,271+</div><div class="lane" id="ln2" style="top:310px;background:#3A6EA5">PUBLIC SERVICE &middot; &pound;25,000+</div>${fig('fa2','alif',140,176,.75,false)}${fig('fs2','sam',885,176,.75,true)}<div class="tag teal" id="tRules2" style="left:540px;top:440px;font-size:30px;transform:rotate(-2deg)">IN THE RULES</div></div>
<div class="scene" id="a8">${bd()}${cal('cal2')}<div class="tag teal" id="tOld" style="left:40px;top:230px;font-size:30px">BEFORE 27 JAN &rarr; OLD RULES</div><div class="tag sf" id="tDec" style="left:40px;top:300px;font-size:28px">decided under the old rules</div><div class="tag red" id="tNew2" style="left:700px;top:112px;font-size:30px">27 JAN = NEW RULES</div></div>
${capHtml}
<div class="badge">Info as of December 2026 &middot; always check GOV.UK</div>
<div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div></div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(flat)},LN=${JSON.stringify(lines.map(l => ({ s: l.s, d: l.d, who: l.who })))},CH=${JSON.stringify(chunks)},B=${JSON.stringify(B)},D=${D};
const tl=gsap.timeline({paused:true}),E='power3.out';
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
const w=(li,k,e)=>W.find(x=>x.li===li&&x.k===k)[e||'a'];
const ids=['a1','a2','a3','a4','a5','a6','a6b','a7','a8'];
const SH=[[0,B[1]],[B[1],B[2]],[B[2],B[3]],[B[3],B[4]],[B[4],B[5]],[B[5],B[6]],[B[6],B[7]],[B[7],B[8]],[B[8],B[9]]];
ids.forEach((id,i)=>{tl.set('#'+id,{opacity:1},SH[i][0]).set('#'+id,{opacity:0},SH[i][1]);});
document.querySelectorAll('.win').forEach((e,i)=>{const a=.35+(Math.sin(i*12.9)*.5+.5)*.6;tl.set(e,{opacity:a},0)});
// backdrop drift for every dusk scene
[0,2,3,7,8].forEach(si=>{const [a,b]=SH[si];document.querySelectorAll('#'+ids[si]+' .bgp').forEach((p,k)=>tl.fromTo(p,{scale:1.03+k*.01,x:0},{scale:1,x:-8-k*8,duration:b-a,ease:'none'},a))});
// photo pushes
const push=(id,[a,b],f,t,o)=>tl.fromTo(id+' img',{scale:f,xPercent:o?o[0]:0,yPercent:o?o[1]:0},{scale:t,xPercent:o?o[2]:0,yPercent:o?o[3]:0,duration:b-a,ease:'none'},a);
push('#ph2',SH[1],1.0,1.14,[-1,0,-3,-1]);push('#ph5',SH[4],1.02,1.16,[0,0,-3,0]);push('#ph6b',SH[6],1.02,1.14,[0,0,0,-2]);
tl.fromTo('#ph6 img',{y:0},{y:-(1707-720),duration:SH[5][1]-SH[5][0],ease:'sine.inOut'},SH[5][0]);
const pop=(q,t,x=0)=>tl.fromTo(q,{opacity:0,scale:2,rotation:-10,x},{opacity:1,scale:1,rotation:-2,x,duration:.22,ease:'back.out(2)'},t);
const slide=(q,t,dx=-50)=>tl.fromTo(q,{opacity:0,x:dx},{opacity:1,x:0,duration:.3,ease:E},t);
// A1 calendar + stamp
tl.fromTo('#cal1',{opacity:0,y:100,rotation:8,scale:.85},{opacity:1,y:0,rotation:-2,scale:1.1,duration:.5,ease:'back.out(1.4)'},.15);
tl.fromTo('#cal1 .ring',{opacity:0,scale:2.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)'},w(0,6));
tl.fromTo('#cal1 .cell[data-d="27"]',{background:'#fffc'},{background:'#F2A541',duration:.01},w(0,6));
slide('#tNew',w(0,3)-.05,60);pop('#st1',w(0,10)-.1);
tl.fromTo('#a1 .bgp',{filter:'brightness(1)'},{filter:'brightness(1)',duration:.01},0);
// A2
slide('#tSW',w(0,16)-.1);slide('#tWait',w(0,18)-.1);
// A3 ILR card
tl.fromTo('#ilr',{opacity:0,y:90,rotation:6,scale:.85},{opacity:1,y:0,rotation:-1.5,scale:1,duration:.45,ease:'back.out(1.5)'},w(0,21)-.05);
tl.fromTo('#ilr',{scale:1},{scale:1.05,duration:SH[2][1]-w(0,23),ease:'none'},w(0,23));
slide('#tSet',w(0,23),-40);
// A4 puppets + 10-block strip
const pv=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
const a4=SH[3][0];
tl.fromTo('#fa',{opacity:0,x:-130},{opacity:1,x:0,duration:.4,ease:E},a4).fromTo('#fs',{opacity:0,x:130},{opacity:1,x:0,duration:.4,ease:E},a4+.05);
tl.fromTo('#fa2',{opacity:0,x:-130},{opacity:1,x:0,duration:.4,ease:E},SH[7][0]).fromTo('#fs2',{opacity:0,x:130},{opacity:1,x:0,duration:.4,ease:E},SH[7][0]+.05);
tl.fromTo('#strip',{opacity:0,y:-30},{opacity:1,y:0,duration:.3,ease:E},w(1,0)-.05);
tl.fromTo('#cnt',{opacity:0,scale:2},{opacity:1,scale:1,duration:.2,ease:'back.out(2)'},w(1,0)+.05);
for(let i=0;i<5;i++)tl.set('#bk'+i,{background:'#2A9D8F',color:'#F4EDE1'},w(1,0)+.1+i*.06);
// Sam: not by default... ten
tl.set('#cnt',{innerHTML:'10'},w(2,6)).fromTo('#cnt',{scale:1.5},{scale:1,duration:.2,ease:'back.out(2)'},w(2,6));
for(let i=0;i<10;i++)tl.set('#bk'+i,{background:'#F2A541',color:'#14213D'},w(2,6)+i*.07);
slide('#tRules',w(2,7)-.05,-40);
tl.set('#cnt',{innerHTML:'5'},w(2,13)).fromTo('#cnt',{scale:1.5},{scale:1,duration:.2,ease:'back.out(2)'},w(2,13));
for(let i=5;i<10;i++)tl.set('#bk'+i,{background:'#E9DCCB',color:'#14213D55'},w(2,9)+(i-5)*.07);
slide('#tExc',w(2,10),40);
// puppet acting
const flap=(id,who,t0,t1,off)=>W.filter(x=>x.who===who&&x.a>=t0&&x.a<t1).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+(Math.sin(i*7.1+x.li)*.5+.5)*8;tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
const idle=(ids2,a,b)=>ids2.forEach((id,k)=>{for(let t=a+.4,i=0;t<b-.5;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}[1.1,3.0,5.1].forEach(bb=>{const t=a+bb+k*.7;if(t<b){tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)}})});
idle(['#fa','#fs'],SH[3][0],SH[3][1]);idle(['#fa2','#fs2'],SH[7][0],SH[7][1]);
flap('#fa','S',SH[3][0],SH[3][1]);flap('#fs','A',SH[3][0],SH[3][1]);flap('#fa2','S',SH[7][0],SH[7][1]);flap('#fs2','A',SH[7][0],SH[7][1]);
// ALFIE curious (asks), thinks, then SAM explains
face('#fa','C',w(1,0));tiltH('#fa',-7,w(1,0));pv('#fa','.arR',-38,w(1,1)-.1,.35);
face('#fs','N',a4);tl.to('#fs .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1},w(1,2,'b'));
pv('#fs','.arR',-40,w(2,6)-.1,.3);pv('#fs','.arR',-6,w(2,13,'b')+.1,.6,'sine.inOut');
face('#fa','T',w(3,0)-.05);pv('#fa','.arR',132,w(3,0),.4);tiltH('#fa',-4,w(3,0));
// A5 lane 1
slide('#tL1',SH[4][0]+.1);
tl.fromTo('#n50',{opacity:0,scale:2.4,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.2,ease:'power4.out'},w(4,6));
tl.fromTo('#slip',{opacity:0,y:60,rotation:8},{opacity:1,y:0,rotation:3,duration:.4,ease:'back.out(1.4)'},w(4,3));
slide('#tRate',w(4,15)-.05);pop('#tBoth',w(4,22));
// A6 lane 2 + A6b
slide('#tL2',SH[5][0]+.1);slide('#tHE',w(4,29));
tl.fromTo('#n25',{opacity:0,scale:2.4,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.2,ease:'power4.out'},w(4,38));slide('#tFl',w(4,36));
slide('#tDeg',w(4,46)-.1,50);
// A7 lanes
tl.fromTo('#ln1',{opacity:0,x:-80},{opacity:1,x:0,duration:.3,ease:E},SH[7][0]+.1).fromTo('#ln2',{opacity:0,x:80},{opacity:1,x:0,duration:.3,ease:E},SH[7][0]+.25);
face('#fa2','S',w(5,3));tiltH('#fa2',5,w(5,3),.2);pv('#fa2','.arL',24,w(5,3),.25);face('#fs2','N',SH[7][0]);
face('#fa2','C',SH[7][1]-.9);slide('#tRules2',w(5,4));
// A8 calendar
tl.fromTo('#cal2',{opacity:0,y:90,rotation:6,scale:.85},{opacity:1,y:0,rotation:-1,scale:1.1,duration:.5,ease:'back.out(1.4)'},SH[8][0]+.05);
const cells=[...document.querySelectorAll('#cal2 .cell')];
cells.forEach(c=>{const d=+c.dataset.d;if(d<=26)tl.set(c,{background:'#2A9D8F',color:'#F4EDE1'},w(6,3)+d*.025);else tl.set(c,{background:'#F2A541'},w(6,12))});
slide('#tOld',w(6,3));slide('#tDec',w(6,9)-.05,-40);slide('#tNew2',w(6,12),40);
// captions
CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
W.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=W[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.li===x.li&&nx.a-x.b<.4?nx.a:x.b+.12)});
AnimeFinish.twos(tl,['.tag','.big','.stamp'],12,1.6);
tl.to('#root',{opacity:1},0);tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
const cues = [[B[1], 'whoosh', .6], [w(0, 10) - .1, 'shutter', .8], [B[2], 'whoosh', .5], [w(0, 21), 'paper-tap', .6], [w(1, 0), 'pop', .6], [w(2, 6), 'pop', .8], [w(2, 10), 'paper-tap', .6], [B[4], 'whoosh', .6], [w(4, 6), 'pop', .8], [w(4, 22), 'pop', .7], [B[5], 'whoosh', .5], [w(4, 38), 'pop', .8], [B[6], 'whoosh', .4], [B[7], 'whoosh', .5], [B[8], 'whoosh', .6], [w(6, 12), 'paper-tap', .7]].map(([t, fx, g]) => ({ t: +t.toFixed(2), fx, g }));
fs.writeFileSync('cues.json', JSON.stringify(cues));
console.log('D', D, 'est', est, 'B', B.map(x => +x.toFixed(1)).join(' '));
