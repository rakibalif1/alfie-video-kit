import fs from 'node:fs';
import { fig, FIGCSS } from './figs2.mjs';
const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
const WD = JSON.parse(fs.readFileSync('words4.json'));
const D = 25.1;
const FIX = { 'employers': "employer's", 'license?': 'licence?', 'SW23A.': 'SW 23A.' };
const words = []; // {li,k,w,a,b,who}
WD.forEach((l, li) => l.words.forEach((x, k) => words.push({ li, k, w: FIX[x[0]] || x[0], a: +(l.s + x[1]).toFixed(3), b: +(l.s + x[2]).toFixed(3), who: l.who })));
const wt = (li, k, e = 'a') => words.find(x => x.li === li && x.k === k)[e];
// caption chunks: <=5 words, break after punctuation when >=3 words
const chunks = [];
WD.forEach((l, li) => { let cur = []; const ws = words.filter(x => x.li === li);
  ws.forEach((x, i) => { cur.push(x); const last = i === ws.length - 1, punct = /[,.?]$/.test(x.w);
    if (last || cur.length >= 5 || (punct && cur.length >= 3)) { chunks.push({ ws: cur.slice() }); cur = []; } }); });
chunks.forEach((c, i) => { c.t0 = c.ws[0].a - .05; c.t1 = c.ws[c.ws.length - 1].b + .3; const n = chunks[i + 1]; if (n && c.t1 > n.ws[0].a - .06) c.t1 = n.ws[0].a - .07; });
const capHtml = chunks.map((c, ci) => `<div class="cap" id="cap${ci}"><span class="pill">${c.ws.map(w => `<span class="w" data-i="${words.indexOf(w)}">${w.w}</span>`).join(' ')}</span></div>`).join('');
// shot cuts (seconds)
const C = { rans: 2.3, sig: 5.2, alf: 7.15, sign: 9.3, corner: 10.5, sam1: 11.9, wide1: 14.5, alf2: 16.6, wide2: 18.45, sam2: 20.0, wide3: 22.4 };
const css = `
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#0B1224}
.shot{position:absolute;inset:0;overflow:hidden;opacity:0}
.dots{background:radial-gradient(circle at 50% 40%,#1f5b66 0%,#14304a 55%,#0b1a30 100%)}
.dots:after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(244,237,225,.10) 2px,transparent 2.5px);background-size:22px 22px}
#stage{position:absolute;inset:0;overflow:hidden;opacity:0;will-change:transform}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px}
.plane img{width:100%;height:100%;display:block}
#bgw{position:absolute;inset:0;filter:hue-rotate(-52deg) brightness(.78) saturate(.9)}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85);opacity:0}
${FIGCSS}
.cap{position:absolute;left:0;right:0;bottom:34px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.9);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px;color:#F4EDE1}.pill .w.on{color:#F2A541}
#badge{position:absolute;right:12px;bottom:6px;z-index:85;font:700 16px/22px 'Archivo Black',sans-serif;color:#F4EDE1;background:rgba(12,18,40,.8);padding:0 10px;border-radius:6px;letter-spacing:.3px}
.tag{position:absolute;font:400 36px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:30}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}
.ph{position:absolute;opacity:0;filter:drop-shadow(10px 14px 0 rgba(8,14,30,.55))}.ph img{display:block;width:100%;height:100%}
.stamp{position:absolute;opacity:0;border:10px solid #D1495B;color:#D1495B;font:400 92px/1 'Anton';letter-spacing:4px;padding:6px 24px 10px;white-space:nowrap;text-transform:uppercase;background:rgba(244,237,225,.82);z-index:40;transform-origin:50% 50%}
.stamp.g{border-color:#2A9D8F;color:#14213D;font-size:44px;letter-spacing:2px;line-height:1.1;text-align:center;border-width:8px;background:rgba(244,237,225,.94)}
.rn{position:absolute;opacity:0;padding:2px 20px 6px;outline:4px solid #1B1613;box-shadow:8px 8px 0 #000;white-space:nowrap;line-height:1.1}
#plate{position:absolute;left:250px;top:62px;width:780px;height:220px;background:linear-gradient(180deg,#566678,#3b4a5a);outline:5px solid #1B1613;box-shadow:10px 12px 0 rgba(0,0,0,.5);opacity:0;text-align:center;font:400 84px/220px 'Anton';color:#E7EEF4;letter-spacing:6px;text-shadow:3px 3px 0 #1B1613}
#cert{position:absolute;left:380px;top:322px;width:520px;height:240px;background:#F4EDE1;outline:5px solid #1B1613;box-shadow:10px 12px 0 rgba(0,0,0,.5);opacity:0;transform:rotate(-2deg)}
#cert h4{font:400 46px/1 'Anton';letter-spacing:3px;color:#14213D;text-align:center;margin-top:18px}
#cert i{display:block;height:8px;background:#14213D33;margin:14px 40px 0;border-radius:4px}
#cert .seal{position:absolute;right:30px;bottom:20px;width:78px;height:78px;border-radius:50%;background:#F2A541;border:5px solid #1B1613}
#tick{position:absolute;left:210px;top:98px;opacity:0;z-index:35}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}
#paper img{width:100%;height:100%;object-fit:cover}
#flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90}
#rans{background:#000;z-index:60;opacity:1}
.card{position:absolute;opacity:0;z-index:30}
.card.pay{background:#F2A541;color:#14213D;font:400 38px/1.12 'Anton';padding:8px 18px 10px;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;width:340px;text-transform:uppercase;letter-spacing:1.5px}`;
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Playfair+Display:wght@900&display=swap"/>
<style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="shot dots" id="shPlate">
  <div id="plate">YOUR COMPANY LTD</div>
  <div id="cert"><h4>SPONSOR LICENCE</h4><i></i><i style="margin-right:150px"></i><i style="margin-right:150px"></i><span class="seal"></span></div>
  <svg id="tick" width="140" height="140" viewBox="0 0 140 140" style="left:700px;top:430px"><circle cx="70" cy="70" r="62" fill="#2A9D8F" stroke="#1B1613" stroke-width="7"/><path d="M36 72 L62 98 L106 44" stroke="#F4EDE1" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="tag teal" id="tSponsor" style="left:930px;top:30px">SPONSOR</div>
 </div>
 <div class="shot dots" id="shSig">
  <div class="ph" id="phSig" style="left:250px;top:44px;width:720px;height:546px"><img src="assets/ph_sig.png"/></div>
  <div class="tag sf" id="tDay" style="left:880px;top:90px;transform:rotate(2deg)">DECISION DAY</div>
  <div class="tag" id="tHO" style="left:880px;top:176px;transform:rotate(-2deg)">HOME OFFICE DECIDES</div>
 </div>
 <div id="stage">
  <div id="bgw"><div class="plane" id="psky"><img src="assets/sky_dusk.jpg"/></div><div class="plane" id="pfar"><img src="assets/far_dusk.png"/></div><div class="plane" id="pnear"><img src="assets/near_dusk.png"/>${(JSON.parse(fs.readFileSync('assets/windows.json')).dusk).map(([x, y, w, h]) => `<i class="win" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('')}</div><div class="plane" id="pgnd"><img src="assets/ground_dusk.png"/></div><div class="plane" id="pbok"><img src="assets/bokeh.png"/></div></div>
  ${fig('fa', 'alif', 140, 130, 0.75, false)}
  ${fig('fs', 'sam', 885, 130, 0.75, true)}
 </div>
 <div class="shot dots" id="shSign">
  <div class="ph" id="phSign" style="left:240px;top:60px;width:790px;height:524px"><img src="assets/ph_sign.png"/></div>
  <div class="tag red" id="tFail" style="left:800px;top:30px;font-size:46px;transform:rotate(3deg)">ROUTE FAILS</div>
 </div>
 <div class="shot dots" id="shCorner">
  <div class="ph" id="phCorner" style="left:240px;top:40px;width:800px;height:545px"><img src="assets/ph_corner.png"/></div>
  <div class="stamp" id="stLost" style="left:560px;top:300px">LICENCE LOST</div>
 </div>
 <div id="ui">
  <div class="tag red" id="tLic" style="left:470px;top:196px;font-size:46px;transform:rotate(-3deg)">LICENCE?</div>
  <div class="tag teal card" id="cNeeds" style="left:430px;top:170px;font-size:42px;position:absolute">STILL NEEDS YOU</div>
  <div class="card pay" id="cPay" style="left:440px;top:268px">PAYS AT LEAST THE TABLE SALARY</div>
  <div class="tag" id="tSW" style="left:480px;top:200px;font-size:48px;transform:rotate(-2deg)">SW 23A</div>
  <div class="stamp g" id="stOK" style="left:340px;top:410px;width:600px">SPONSOR: STILL LICENSED<br>+ STILL NEEDS YOU</div>
 </div>
 <div class="shot" id="rans">
  <div class="rn" id="r0" style="left:130px;top:110px;background:#F4EDE1;color:#14213D;font:400 120px 'Anton';transform:rotate(-3deg)">YOUR</div>
  <div class="rn" id="r1" style="left:470px;top:100px;background:#D1495B;color:#F4EDE1;font:900 112px 'Playfair Display',serif;transform:rotate(2deg)">SPONSOR</div>
  <div class="rn" id="r2" style="left:60px;top:290px;background:#F2A541;color:#1B1613;font:400 116px 'Archivo Black';transform:rotate(2deg)">MUST</div>
  <div class="rn" id="r3" style="left:440px;top:300px;background:#2A9D8F;color:#F4EDE1;font:400 124px 'Anton';transform:rotate(-2deg)">STILL</div>
  <div class="rn" id="r4" style="left:770px;top:290px;background:#F4EDE1;color:#D1495B;font:900 112px 'Playfair Display',serif;transform:rotate(3deg)">NEED</div>
  <div class="rn" id="r5" style="left:520px;top:460px;background:#3A6EA5;color:#F4EDE1;font:400 130px 'Archivo Black';transform:rotate(-1.5deg)">YOU</div>
 </div>
 ${capHtml}
 <div id="badge">Info as of December 2026 - always check GOV.UK</div>
 <div id="paper"><img src="assets/paper.jpg"/></div>
 <div id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const W=${JSON.stringify(words)},CH=${JSON.stringify(chunks)},D=${D},C=${JSON.stringify(C)};
const tl=gsap.timeline({paused:true});
const E='power3.out',H=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
const w=(li,k,e)=>W.find(x=>x.li===li&&x.k===k)[e||'a'];
const show=(q,a,b)=>{tl.set(q,{opacity:1},a);if(b!=null)tl.set(q,{opacity:0},b)};
const pop=(q,t,o)=>tl.fromTo(q,Object.assign({opacity:0,scale:2,rotation:-8},o&&o.from||{}),Object.assign({opacity:1,scale:1,rotation:(o&&o.rot)||0,duration:.22,ease:'back.out(2)'},o&&o.to||{}),t);
// ---------- hard cut from black, ransom type (0 - C.rans)
const rs=[0,.28,.52,.76,1.0,1.3];
rs.forEach((t,i)=>tl.fromTo('#r'+i,{opacity:0,scale:2.4,y:-40},{opacity:1,scale:1,y:0,duration:.12,ease:'power4.out'},t));
tl.set('#rans',{opacity:0},C.rans);
tl.fromTo('#rans',{scale:1},{scale:1.04,duration:C.rans,ease:'none'},0);
// ---------- plate / sponsor licence
show('#shPlate',C.rans,C.sig);
tl.fromTo('#shPlate',{scale:1},{scale:1.06,duration:C.sig-C.rans,ease:'none',transformOrigin:'50% 50%'},C.rans);
tl.fromTo('#plate',{opacity:0,y:-60},{opacity:1,y:0,duration:.3,ease:E},C.rans+.05);
tl.fromTo('#cert',{opacity:0,y:80,rotation:6},{opacity:1,y:0,rotation:-2,duration:.35,ease:'back.out(1.6)'},w(0,10,'a'));
pop('#tSponsor',w(0,12),{rot:-3});
tl.fromTo('#tick',{opacity:0,scale:2.6},{opacity:1,scale:1,duration:.22,ease:'back.out(2.2)'},w(0,16));
tl.set('#tick',{opacity:0},C.sig);
// ---------- signature
show('#shSig',C.sig,C.alf);
tl.fromTo('#phSig',{opacity:0,y:50,scale:1},{opacity:1,y:0,scale:1,duration:.3,ease:E},C.sig);
tl.fromTo('#phSig',{scale:1},{scale:1.17,duration:C.alf-C.sig,ease:'none',transformOrigin:'45% 70%',immediateRender:false},C.sig+.3);
pop('#tDay',w(0,19),{rot:2});pop('#tHO',w(0,22),{rot:-2});
tl.set('#phSig',{opacity:0},C.alf);
// ---------- sign + corner photos
show('#shSign',C.sign,C.corner);
tl.fromTo('#phSign',{opacity:0,y:40},{opacity:1,y:0,duration:.25,ease:E},C.sign);
tl.fromTo('#phSign',{scale:1},{scale:1.1,duration:C.corner-C.sign,ease:'none',transformOrigin:'50% 40%',immediateRender:false},C.sign);
pop('#tFail',w(2,1),{rot:3});
show('#shCorner',C.corner,C.sam1);
tl.fromTo('#phCorner',{opacity:0,x:80},{opacity:1,x:0,duration:.28,ease:E},C.corner);
tl.fromTo('#phCorner',{scale:1},{scale:1.08,duration:C.sam1-C.corner,ease:'none',transformOrigin:'35% 50%',immediateRender:false},C.corner);
tl.fromTo('#stLost',{opacity:0,scale:3,rotation:-16},{opacity:1,scale:1,rotation:-9,duration:.14,ease:'power4.out'},C.corner+.18);
tl.set('#flash',{opacity:.45},C.corner+.18).set('#flash',{opacity:0},C.corner+.24);
// ---------- stage (puppets) intervals
const SZ=(a,b,s0,s1,ox,oy)=>{tl.set('#stage',{opacity:1,transformOrigin:ox+'px '+oy+'px'},a);tl.fromTo('#stage',{scale:s0},{scale:s1,duration:b-a,ease:'none',immediateRender:false},a);tl.set('#stage',{opacity:0},b)};
SZ(C.alf,C.sign,1.35,1.5,252,290);
SZ(C.sam1,C.wide1,1.35,1.48,1000,290);
SZ(C.wide1,C.alf2,1.0,1.06,640,300);
SZ(C.alf2,C.wide2,1.38,1.5,252,290);
SZ(C.wide2,C.sam2,1.0,1.06,640,300);
SZ(C.sam2,C.wide3,1.35,1.48,1000,290);
SZ(C.wide3,D,1.0,1.08,640,300);
tl.fromTo('#psky',{x:0},{x:-14,duration:D,ease:'none'},0);tl.fromTo('#pfar',{x:0},{x:-26,duration:D,ease:'none'},0);tl.fromTo('#pnear',{x:0},{x:-44,duration:D,ease:'none'},0);tl.fromTo('#pbok',{x:20},{x:-40,duration:D,ease:'none'},0);
document.querySelectorAll('.win').forEach((e,i)=>{const a=.35+H(i,1)*.65;tl.set(e,{opacity:a},0);for(let t=.5+H(i,3);t<D;t+=1.6+H(i,2)*2){tl.to(e,{opacity:a*.3,duration:.16},t).to(e,{opacity:a,duration:.3},t+.2)}});
// puppets enter at first stage use (offstage, already placed)
tl.set('#fa',{opacity:1},0).set('#fs',{opacity:1},0);
const pivot=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
['#fa','#fs'].forEach((id,k)=>{for(let t=.4,i=0;t<D;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}
  [1.1,2.9,5.2,7.0,9.4,11.6,13.9,16.2,18.8,21.0,23.3].forEach((b,j)=>{const t=b+k*.7;tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)})});
const flap=(id,who)=>W.filter(x=>x.who===who).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+H(i,x.li)*8;
 tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
flap('#fa','S');flap('#fs','A');
// ---- ALFIE: the one shock beat (licence loss), then listening, thinking, relieved
face('#fs','N',0);face('#fa','C',0);
face('#fa','S',C.alf+.05);tiltH('#fa',5,C.alf+.05,.2);pivot('#fa','.arL',24,C.alf+.1,.25);tl.to('#fa .bd',{y:'-=8',duration:.12,yoyo:true,repeat:1},C.alf+.1);
tl.set('#flash',{opacity:.5},C.alf+.05).set('#flash',{opacity:0},C.alf+.11);
pop('#tLic',w(1,4),{rot:-3});tl.set('#tLic',{opacity:0},C.sign);
face('#fa','N',C.sam1-.2);pivot('#fa','.arL',0,C.sam1-.2,.3);tiltH('#fa',0,C.sam1-.2,.3);
face('#fa','C',C.sam1+.8);tiltH('#fa',-6,C.sam1+.8);
// ---- SAM firm: points at cards
tl.to('#fs .hd',{rotation:4,svgOrigin:'150 190',duration:.4,ease:E},w(2,3));
pivot('#fs','.arR',-50,w(2,10)-.15,.3);
tl.fromTo('#cNeeds',{opacity:0,x:-120},{opacity:1,x:0,duration:.32,ease:E},w(2,10));
pivot('#fs','.arR',-14,w(2,14)-.1,.5,'sine.inOut');
tl.fromTo('#cPay',{opacity:0,x:-120},{opacity:1,x:0,duration:.32,ease:E},w(2,18));
pivot('#fs','.arR',-44,w(2,18)-.1,.3);pivot('#fs','.arR',-4,w(2,26)+.2,.6,'sine.inOut');
tl.set(['#cNeeds','#cPay'],{opacity:0},C.alf2-.05);
// ---- ALFIE thinks (own words)
face('#fa','T',C.alf2-.05);pivot('#fa','.arR',132,C.alf2-.1,.4);tiltH('#fa',-4,C.alf2);
tl.to('#fs .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},w(3,6,'b')+.3);
face('#fa','N',w(3,10));pivot('#fa','.arR',0,w(3,10),.5,'sine.inOut');tiltH('#fa',5,w(3,10),.4);
// ---- SAM calm, ALFIE relieved
face('#fs','N',C.sam2);tl.to('#fs .hd',{rotation:3,svgOrigin:'150 190',duration:.4,ease:E},C.sam2);
face('#fa','H',w(4,8));tiltH('#fa',-3,w(4,8),.4);tl.to('#fa .bd',{y:'-=5',duration:.2,yoyo:true,repeat:1},w(4,8));
pivot('#fs','.arR',-40,w(4,9),.3);pivot('#fs','.arR',-4,w(4,10)+.9,.6,'sine.inOut');
pop('#tSW',w(4,10),{rot:-2});
tl.fromTo('#stOK',{opacity:0,scale:2.8,rotation:-14},{opacity:1,scale:1,rotation:-3,duration:.16,ease:'power4.out'},w(4,10)+.7);
tl.set('#flash',{opacity:.35},w(4,10)+.7).set('#flash',{opacity:0},w(4,10)+.76);
// captions
CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
W.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=W[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.li===x.li&&nx.a-x.b<.4?nx.a:x.b+.12)});
AnimeFinish.twos(tl,['.tag','.stamp','.rn'],12,1.6);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('cues.json', JSON.stringify([
 {t:0,fx:'riser',g:.5},{t:0,fx:'pop',g:.6},{t:.28,fx:'pop',g:.5},{t:.52,fx:'pop',g:.5},{t:.76,fx:'pop',g:.5},{t:1.0,fx:'pop',g:.5},{t:1.3,fx:'pop',g:.7},
 {t:C.rans,fx:'whoosh',g:.5},{t:wt(0,12),fx:'pop',g:.6},{t:wt(0,16),fx:'pop',g:.8},{t:C.sig,fx:'paper-tap',g:.6},{t:wt(0,19),fx:'pop',g:.5},{t:wt(0,22),fx:'pop',g:.5},
 {t:C.alf,fx:'whoosh',g:.6},{t:wt(1,4),fx:'pop',g:.6},{t:C.sign,fx:'paper-tap',g:.6},{t:wt(2,1),fx:'pop',g:.6},{t:C.corner,fx:'paper-tap',g:.6},{t:C.corner+.18,fx:'shutter',g:.9},
 {t:C.sam1,fx:'whoosh',g:.5},{t:wt(2,10),fx:'pop',g:.5},{t:wt(2,18),fx:'pop',g:.5},{t:C.alf2,fx:'whoosh',g:.4},{t:C.sam2,fx:'whoosh',g:.4},{t:wt(4,10),fx:'pop',g:.6},{t:wt(4,10)+.7,fx:'shutter',g:.9}
].map(c=>({...c,t:+c.t.toFixed(2)}))));
console.log('ok', chunks.length, 'chunks');
