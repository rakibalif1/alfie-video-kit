import fs from 'node:fs';
import { fig, FIGCSS } from './figs2.mjs';
const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
const R = '/home/user/settlement/rules_full/audio/';
const L = JSON.parse(fs.readFileSync(R + 'lines115.json')).filter(l => l.scene === 's5');
const WD = JSON.parse(fs.readFileSync(R + 'words.json'));
const S0 = 107.7, D = 32.9;
const words = []; const T = [];
L.forEach((l, li) => { const s = l.start - S0; T.push({ s, d: l.dur, who: l.who });
  WD[l.i].words.forEach((w, k) => words.push({ li, k, w: w[0], a: s + w[1], b: s + w[2], who: l.who })); });
const chunks = []; // <=6 words, break at punctuation
L.forEach((l, li) => { const ws = words.filter(x => x.li === li); let cur = [];
  ws.forEach((x, i) => { cur.push(x); const last = i === ws.length - 1; if (last || cur.length >= 6 || (/[.,?]$/.test(x.w) && cur.length >= 3)) { chunks.push(cur); cur = []; } }); });
chunks.forEach((c, i) => { c.t0 = c[0].a - .06; c.t1 = c[c.length - 1].b + .25; const n = chunks[i + 1]; if (n && c.t1 > n[0].a - .06) c.t1 = n[0].a - .07; });
const capHtml = chunks.map((c, ci) => `<div class="cap" id="cap${ci}"><span class="pill">${c.map(x => `<span class="w" data-i="${words.indexOf(x)}">${x.w}</span>`).join(' ')}</span></div>`).join('');
const fw = (li, k, e = 'a') => { const x = words.find(x => x.li === li && x.k === k) || words.filter(x => x.li === li).pop(); return x[e]; };
// key times (scene seconds)
const c1 = T[1].s - .12, c2 = T[1].s + T[1].d + .22, c3 = T[2].s + T[2].d + .3 /* end clock_r */, c4 = T[3].s + 3.7, c5 = T[4].s - .1, c6 = T[5].s - .08, c7 = T[6].s - .1;
const WIN = JSON.parse(fs.readFileSync('assets/windows.json'));
const winDivs = WIN.gold.map(([x, y, w, h], i) => `<i class="win" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('');
const back = (id) => `<div class="plane" id="${id}sky"><img src="assets/sky_gold.jpg"/></div><div class="plane" id="${id}far"><img src="assets/far_gold.png"/></div><div class="plane" id="${id}near"><img src="assets/near_gold.png"/>${winDivs}</div><div class="haze"></div>`;
// calendar crop 1185x430 at factor f; day centres (orig coords) rows 40-43, Mon..Sun
const f = 0.93, CX = [545, 690, 835, 985, 1135, 1285, 1440], CY = [860, 935, 1010, 1085];
const xs = []; CY.forEach(y => CX.forEach(x => xs.push([(x - 360) * f - 19, (y - 785) * f - 19])));
const xHtml = xs.map(([x, y], i) => `<svg class="xm" id="xm${i}" style="left:${x}px;top:${y}px" viewBox="0 0 40 40" width="40" height="40"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg>`).join('');
const calBlock = (id, left, top) => `<div class="stk" id="${id}" style="left:${left}px;top:${top}px;width:${Math.round(1185 * f)}px;height:${Math.round(430 * f)}px"><img src="assets/cal_grid.jpg" style="width:100%;height:100%;display:block"/>${xHtml.replace(/id="xm/g, `id="${id}xm`)}</div>`;
const css = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#14213D}
.scene{position:absolute;inset:0;overflow:hidden;opacity:0}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px}
.plane img{width:100%;height:100%;display:block;position:absolute;left:0;top:0}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85)}
.haze{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,236,214,0) 52%,rgba(255,226,200,.34) 78%,rgba(255,226,200,0) 100%);mix-blend-mode:screen}
${FIGCSS}
.cap{position:absolute;left:0;right:0;bottom:26px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.88);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px}.pill .w.on{color:#F2A541}
.stk{position:absolute;border:8px solid #F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;transform-origin:50% 50%;overflow:hidden;box-sizing:content-box}
.xm{position:absolute;opacity:0}
.tag{position:absolute;font:400 36px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:20}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}
.big{position:absolute;font:400 150px/1 'Anton';white-space:nowrap;opacity:0;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;z-index:25}
.ring{position:absolute;border:7px solid #D1495B;border-radius:50%;opacity:0;width:96px;height:80px;z-index:6}
.flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90;pointer-events:none}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}#paper img{width:100%;height:100%;object-fit:cover}
#glow{position:absolute;left:380px;top:20px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,110,.6),rgba(255,170,90,0) 70%);z-index:1}`;
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&display=swap"/>
<style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="scene" id="s1">${back('a')}${calBlock('cA', 85, 170)}
  <div class="big" id="dayN" style="left:70px;top:44px;font-size:96px;color:#F2A541">DAY <span id="dn">0</span></div>
  <div class="tag red" id="tAft" style="left:640px;top:70px;font-size:40px;transform:rotate(-2deg)">28 DAYS AFTER YEAR 5</div></div>
 <div class="scene" id="s2">${back('b')}<div id="glow"></div>${fig('fa', 'alif', 400, 40, .9, false)}</div>
 <div class="scene" id="s3">${back('c')}
  <div class="stk" id="clkR" style="left:90px;top:130px;width:520px;height:370px"><img src="assets/clock_r.jpg" style="width:100%;height:100%;display:block"/>
   <svg id="hand" viewBox="0 0 520 370" style="position:absolute;inset:0;width:520px;height:370px"><g id="hg"><line x1="270" y1="205" x2="270" y2="88" stroke="#D1495B" stroke-width="5" stroke-linecap="round"/><circle cx="270" cy="190" r="7" fill="#D1495B"/></g></svg></div>
  <div class="big" id="b28c" style="left:660px;top:120px;font-size:150px;color:#F2A541">28 DAYS</div>
  <div class="tag teal" id="tFor" style="left:650px;top:330px;font-size:32px;transform:rotate(-2deg)">EVEN WHERE OVERSTAY<br/>IS FORGIVEN</div></div>
 <div class="scene" id="s4">${back('d')}
  <div class="stk" id="clkW" style="left:130px;top:70px;width:560px;height:527px"><img src="assets/clock_w.jpg" style="width:100%;height:100%;display:block;object-fit:cover"/></div>
  <div class="tag sf" id="tMid" style="left:740px;top:130px;font-size:38px;transform:rotate(2deg)">MID-WAY ON 27 JAN 2027?</div></div>
 <div class="scene" id="s4b">${back('h')}
  <div class="stk" id="clkW2" style="left:560px;top:60px;width:560px;height:527px"><img src="assets/clock_w.jpg" style="width:100%;height:100%;display:block;object-fit:cover;transform:scale(1.7);transform-origin:50% 52%"/></div>
  <div class="tag teal" id="tBef" style="left:60px;top:200px;font-size:40px;transform:rotate(-2deg)">APPLY BEFORE YOUR<br/>PERMISSION ENDS</div></div>
 <div class="scene" id="s5">${back('e')}${calBlock('cE', 85, 170)}
  <div class="tag sf" id="tOne" style="left:80px;top:50px;font-size:44px;transform:rotate(2deg)">ONE-OFF</div>
  <div class="tag red" id="tRef" style="left:340px;top:100px;font-size:34px;transform:rotate(-2deg)">MISS IT OR BE REFUSED</div>
  <div class="tag red" id="tAg" style="left:700px;top:40px;font-size:34px;transform:rotate(1.5deg);z-index:30">5-YEAR ROUTE: NOT AGAIN</div></div>
 <div class="scene" id="s6">${back('f')}<div id="glow" style="left:420px"></div>${fig('fa2', 'alif', 400, 40, .9, false)}
  <div class="big" id="chance" style="left:20px;top:300px;font-size:120px;color:#F4EDE1;background:#D1495B;padding:0 20px;outline:5px solid #1B1613;text-shadow:none;transform-origin:50% 50%">ONE CHANCE</div></div>
 <div class="scene" id="s7">${back('g')}${calBlock('cG', 85, 170)}<div class="ring" id="ring" style="left:487px;top:412px;width:110px;height:92px"></div>
  <div class="tag teal" id="tDiary" style="left:700px;top:70px;font-size:44px;transform:rotate(-2deg)">DIARY IT</div></div>
 ${capHtml}
 <div id="badge" style="position:absolute;right:14px;top:12px;z-index:85;font:400 17px 'Anton';letter-spacing:1px;color:#F4EDE1;background:rgba(12,18,40,.82);padding:3px 10px;border-radius:12px;border:2px solid #F4EDE1">INFO AS OF DECEMBER 2026 &middot; ALWAYS CHECK GOV.UK</div>
 <div id="paper"><img src="assets/paper.jpg"/></div><div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const T=${JSON.stringify(T)},W=${JSON.stringify(words)},CH=${JSON.stringify(chunks.map(c => ({ t0: c.t0, t1: c.t1 })))},D=${D};
const cuts=[0,${c1.toFixed(3)},${c2.toFixed(3)},${c3.toFixed(3)},${c4.toFixed(3)},${c5.toFixed(3)},${c6.toFixed(3)},${c7.toFixed(3)},D];
const tl=gsap.timeline({paused:true});const E='power3.out';
const H=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
const ids=['s1','s2','s3','s4','s4b','s5','s6','s7'];
ids.forEach((id,i)=>{tl.set('#'+id,{opacity:1},cuts[i]).set('#'+id,{opacity:0},cuts[i+1]-.001)});
const pre=['a','b','c','d','h','e','f','g'];
pre.forEach((p,i)=>{const a=cuts[i],d=cuts[i+1]-a;tl.fromTo('#'+p+'sky',{scale:1},{scale:1.04,duration:d,ease:'none'},a).fromTo('#'+p+'far',{scale:1},{scale:1.07,x:-16,duration:d,ease:'none'},a).fromTo('#'+p+'near',{scale:1},{scale:1.1,x:-30,duration:d,ease:'none'},a)});
document.querySelectorAll('.win').forEach((e,i)=>{tl.set(e,{opacity:.4+H(i,1)*.6},0)});
const w=(li,k,e)=>{const x=W.find(x=>x.li===li&&x.k===k)||W.filter(x=>x.li===li).pop();return x[e||'a']};
const pushIn=(q,a,d,s0,s1)=>tl.fromTo(q,{scale:s0},{scale:s1,duration:d,ease:'none'},a);
// ---- S1 calendar, 28 crosses
tl.fromTo('#cA',{opacity:0,y:60,rotation:3},{opacity:1,y:0,rotation:-1,duration:.45,ease:'back.out(1.4)'},.05);
pushIn('#cA',.5,cuts[1]-.5,1,1.1);
const cnt={n:0};const xa=.9,xb=cuts[1]-.6;
for(let i=0;i<28;i++){const t=xa+(xb-xa)*i/27;tl.fromTo('#cAxm'+i,{opacity:0,scale:2.3},{opacity:1,scale:1,duration:.07,ease:'power4.out'},t);tl.call(()=>{document.getElementById('dn').textContent=i+1},[],t)}
tl.fromTo('#dayN',{opacity:0,x:-40},{opacity:1,x:0,duration:.25,ease:E},.8);
tl.fromTo('#tAft',{opacity:0,scale:2,rotation:-10},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'back.out(2)'},w(0,10,'a')-.05);
// ---- S2 Alfie asks
const pivot=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
tl.fromTo('#fa',{opacity:0,x:-60},{opacity:1,x:0,duration:.3,ease:E},cuts[1]);
face('#fa','C',cuts[1]);tiltH('#fa',-7,cuts[1]+.1);pivot('#fa','.arR',-38,w(1,3)-.1,.35);
tl.to('#fa .bd,#fa .hd',{y:'+=3',duration:.6,yoyo:true,repeat:2,ease:'sine.inOut'},cuts[1]+.2);
tl.set('#fa .lidL,#fa .lidR,#fa .lidLn,#fa .lidRn',{opacity:1},cuts[1]+1.0).set('#fa .lidL,#fa .lidR,#fa .lidLn,#fa .lidRn',{opacity:0},cuts[1]+1.1);
pushIn('#fa',cuts[1],cuts[2]-cuts[1],1,1.05);
const flap=(id,who,a0,a1)=>W.filter(x=>x.who===who&&x.a>=a0&&x.a<a1).forEach((x,i)=>{const du=x.b-x.a,o=Math.min(.09,du/2),amp=5+H(i,x.li)*8;
 tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,du-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
flap('#fa','S',cuts[1],cuts[2]);
// ---- S3 round clock
tl.fromTo('#clkR',{opacity:0,x:-80,rotation:-3},{opacity:1,x:0,rotation:-1.5,duration:.4,ease:'back.out(1.4)'},cuts[2]);
pushIn('#clkR',cuts[2]+.3,cuts[3]-cuts[2]-.3,1,1.08);
tl.fromTo('#hg',{rotation:0,svgOrigin:'270 190'},{rotation:360*4,svgOrigin:'270 190',duration:cuts[3]-cuts[2],ease:'steps(40)'},cuts[2]);
tl.fromTo('#b28c',{opacity:0,scale:2.4,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.2,ease:'power4.out'},w(2,3,'a'));
tl.fromTo('#tFor',{opacity:0,x:60},{opacity:1,x:0,duration:.3,ease:E},w(2,5,'a'));
// ---- S4 ornate clock
tl.fromTo('#clkW',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(1.4)'},cuts[3]);
pushIn('#clkW',cuts[3],cuts[4]-cuts[3],1,1.1);
tl.fromTo('#clkW2',{opacity:0,x:60},{opacity:1,x:0,duration:.4,ease:'back.out(1.4)'},cuts[4]);
pushIn('#clkW2',cuts[4],cuts[5]-cuts[4],1,1.08);
tl.fromTo('#tMid',{opacity:0,x:60},{opacity:1,x:0,duration:.3,ease:E},w(3,10,'a'));
tl.fromTo('#tBef',{opacity:0,x:60},{opacity:1,x:0,duration:.3,ease:E},w(3,18,'a'));
// ---- S5 crossed calendar
tl.fromTo('#cE',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:E},cuts[5]);
for(let i=0;i<28;i++)tl.set('#cExm'+i,{opacity:1},cuts[5]);
pushIn('#cE',cuts[5],cuts[6]-cuts[5],1.06,1.0);
tl.fromTo('#tOne',{opacity:0,scale:2,rotation:-12},{opacity:1,scale:1,rotation:2,duration:.22,ease:'back.out(2)'},w(4,3,'a'));
tl.fromTo('#tRef',{opacity:0,x:60},{opacity:1,x:0,duration:.3,ease:E},w(4,4,'a'));
tl.fromTo('#tAg',{opacity:0,x:60},{opacity:1,x:0,duration:.3,ease:E},w(4,w.length?30:30,'a'));
// ---- S6 Alfie 'One chance' + the ONE impact
tl.fromTo('#fa2',{opacity:0,y:20},{opacity:1,y:0,duration:.25,ease:E},cuts[6]);
face('#fa2','N',cuts[6]);tiltH('#fa2',5,cuts[6]+.2,.5);
pushIn('#fa2',cuts[6],cuts[7]-cuts[6],1,1.08);
const hit=w(5,0,'a')+.05;
tl.fromTo('#chance',{opacity:0,scale:3,rotation:-14},{opacity:1,scale:1,rotation:-6,duration:.14,ease:'power4.out'},hit);
tl.set('#flash',{opacity:.8},hit).set('#flash',{opacity:0},hit+.06);
[[0,10,-6],[1,-8,7],[2,5,4],[3,0,0]].forEach(([i,x,y])=>tl.set('#s6',{x,y},hit+i/24));
tl.fromTo('#chance',{scale:1},{scale:1.04,duration:.8,ease:'sine.inOut'},hit+.2);
flap('#fa2','S',cuts[6],cuts[7]);
// ---- S7 diary
tl.fromTo('#cG',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:E},cuts[7]);
pushIn('#cG',cuts[7],D-cuts[7],1,1.08);
tl.fromTo('#tDiary',{opacity:0,scale:2,rotation:-10},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'back.out(2)'},w(6,6,'a'));
tl.fromTo('#ring',{opacity:0,scale:2.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)'},w(6,6,'a')+.3);
// ---- captions
CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
W.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=W[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.li===x.li&&nx.a-x.b<.4?nx.a:x.b+.12)});
AnimeFinish.twos(tl,['.tag','.big'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([{t:.9,fx:'paper-tap',g:.5},{t:fw(0,10),fx:'pop',g:.6},{t:c1,fx:'whoosh',g:.4},{t:c2,fx:'whoosh',g:.4},{t:c4,fx:'paper-tap',g:.5},{t:c5,fx:'whoosh',g:.4},{t:T[3].s+.0,fx:'riser',g:.5},{t:fw(5,0)+.05,fx:'shutter',g:1},{t:c7,fx:'paper-tap',g:.5}].map(c=>({...c,t:+c.t.toFixed(2)}))));
console.log('cuts',[c1,c2,c3,c4,c5,c6,c7].map(x=>x.toFixed(2)).join(' '),'chunks',chunks.length);
