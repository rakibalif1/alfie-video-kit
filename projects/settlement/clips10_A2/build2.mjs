import fs from 'node:fs';
import { fig, FIGCSS } from './figs2.mjs';
const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
const EP = JSON.parse(fs.readFileSync('episode.json'));
const L = JSON.parse(fs.readFileSync('audio/lines.json'));
const WD = JSON.parse(fs.readFileSync('audio/words.json'));
const SP = 1.15;
const T = L.map((l, i) => ({ s: l.start / SP, d: l.dur / SP, text: EP.lines[i].text, who: l.who, src: l.start, srcd: l.dur }));
{ let c = 0.3; const gaps = [0.3, 0.25]; T.forEach((t, i) => { t.s = c; c += t.d + (gaps[i] ?? 0); }); }
// REAL word timings (faster-whisper small.en on the voice file), mapped onto the script words by index
const words = [];
T.forEach((t, li) => { const sw = t.text.split(/\s+/), ww = WD[li].words; if (sw.length !== ww.length) throw new Error('word count mismatch line ' + li);
  sw.forEach((w, k) => { const a = t.s + ww[k][1] / SP, b = t.s + ww[k][2] / SP; words.push({ li, k, w, a, b, who: t.who }); }); });
const wt = (li, k, e = 'a') => words.find(x => x.li === li && x.k === k)[e];
const CH = [[0, 0, 0], [0, 1, 5], [0, 6, 9], [0, 10, 14], [0, 15, 20], [1, 0, 2], [2, 0, 1], [2, 2, 4], [2, 5, 7], [2, 8, 11]];
const chunks = CH.map(([li, a, b]) => ({ li, a, b, t0: wt(li, a) - .06, t1: wt(li, b, 'b') + .28 }));
chunks.forEach((c, i) => { if (chunks[i + 1] && c.t1 > chunks[i + 1].t0) c.t1 = chunks[i + 1].t0 - .01; });
const capHtml = chunks.map((c, ci) => `<div class="cap" id="cap${ci}"><span class="pill">${words.filter(w => w.li === c.li && w.k >= c.a && w.k <= c.b).map(w => `<span class="w" data-i="${words.indexOf(w)}">${w.w}</span>`).join(' ')}</span></div>`).join('');
const sceneCut = T[1].s - 0.15, hit = wt(2, 0), tGone = wt(2, 9), tMiss = wt(2, 2), tRoute = wt(2, 7);
const END = T[2].s + T[2].d, D = +(END + 1.25).toFixed(2);
const cells = (n = 28) => Array.from({ length: n }, (_, i) => `<i class="cell" style="left:${(i % 7) * 58}px;top:${Math.floor(i / 7) * 50}px">${i + 1}<u class="x"><svg viewBox="0 0 40 40" width="38" height="38"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg></u></i>`).join('');
const WIN = JSON.parse(fs.readFileSync('assets/windows.json'));
const winDivs = (th, root) => WIN[th].map(([x, y, w, h], i) => `<i class="win ${th}" data-k="${i}" style="left:${x - 0}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('');
// falling calendar pages: [start, x, size, depth(0 back/1 front), dur, spin]
const pages = [[0.0, 250, 1, 0, 4.2, 1], [0.2, 520, .8, 0, 4.8, 2], [0.7, 4, 1.2, 1, 3.6, 2], [0.9, 1190, 1.2, 1, 3.8, 1], [1.5, 1130, 1.0, 1, 4.0, 1], [1.9, 620, .7, 0, 4.4, 1], [2.3, 8, 1.0, 1, 3.8, 2], [3.4, 700, .75, 0, 3.8, 1], [4.0, 6, .9, 1, 3.2, 1]];
const pgHtml = pages.map((p, i) => `<div class="pg d${p[3]}" id="pg${i}" style="left:${p[1]}px;width:${Math.round(78 * p[2])}px;height:${Math.round(94 * p[2])}px;font-size:${Math.round(34 * p[2])}px"><b></b>${[7, 12, 19, 22, 3, 28, 14, 9, 25, 16, 5, 30][i]}</div>`).join('');
const css = `
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#14213D}
.scene{position:absolute;inset:0;overflow:hidden;opacity:0}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px;will-change:transform}
.plane img,.plane .lay{width:100%;height:100%;display:block;position:absolute;left:0;top:0}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85);opacity:0}
.haze{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,236,214,0) 52%,rgba(255,226,200,.34) 78%,rgba(255,226,200,0) 100%);mix-blend-mode:screen}
${FIGCSS}
.cap{position:absolute;left:0;right:0;bottom:26px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.88);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px;color:#F4EDE1}.pill .w.on{color:#F2A541}
.tag{position:absolute;font:400 34px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:20}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}
.cal{position:absolute;width:420px;height:330px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:12}
.cal .hd{position:absolute;left:0;right:0;top:0;height:56px;background:#D1495B;color:#F4EDE1;font:400 36px 'Anton';letter-spacing:4px;text-align:center;padding-top:7px;border-bottom:4px solid #1B1613}
.cal .g{position:absolute;left:8px;top:72px;width:406px;height:210px}
.cell{position:absolute;width:56px;height:48px;border:2px solid #14213D66;font:700 22px 'Archivo Black';color:#14213D;text-align:center;padding-top:9px;font-style:normal;background:#fffc}
.cell .x{position:absolute;left:8px;top:4px;opacity:0;text-decoration:none}
.ring{position:absolute;border:6px solid #D1495B;border-radius:50%;opacity:0;width:70px;height:62px}
.big{position:absolute;font:400 150px/1 'Anton';white-space:nowrap;opacity:0;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;z-index:25}
.mask{position:absolute;overflow:hidden;z-index:25}
.flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90;pointer-events:none}
.speed{position:absolute;inset:0;opacity:0;background:repeating-conic-gradient(from 0deg at 50% 40%,rgba(255,255,255,0) 0 3deg,rgba(255,235,190,.5) 3deg 4deg,rgba(255,255,255,0) 4deg 9deg);mix-blend-mode:screen}
#pages{position:absolute;inset:0;perspective:900px;overflow:hidden}
.pg{position:absolute;top:-130px;background:#F4EDE1;border:3px solid #1B1613;text-align:center;font-family:'Archivo Black';color:#14213D;padding-top:20%;box-shadow:4px 6px 0 rgba(20,33,61,.4);backface-visibility:visible}
.pg b{position:absolute;left:-3px;right:-3px;top:-3px;height:24%;background:#D1495B;border:3px solid #1B1613;display:block}
.pg.d0{filter:blur(2px) brightness(.8);z-index:3}.pg.d1{filter:blur(1.2px);z-index:11}
#gradw{position:absolute;left:20px;top:82px;width:621px;height:638px;z-index:10;opacity:0;transform-origin:50% 30%}
#gradw img{width:100%;height:100%;display:block;filter:drop-shadow(0 0 0 #000) drop-shadow(0 16px 18px rgba(0,0,0,.4))}
#glow{position:absolute;left:-60px;top:-40px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,110,.62) 0%,rgba(255,170,90,.25) 45%,rgba(255,170,90,0) 70%);opacity:0;z-index:5}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}
#paper img{width:100%;height:100%;object-fit:cover}
#sc2{background:#14213D}`;
const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&display=swap"/>
<style>${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1280" data-height="720">
 <div class="scene" id="sc1">
  <div class="plane" id="p1sky"><img src="assets/sky_gold.jpg"/></div>
  <div class="plane" id="p1far"><img src="assets/far_gold.png"/></div>
  <div class="plane" id="p1near"><img src="assets/near_gold.png"/>${winDivs('gold')}</div>
  <div class="haze"></div>
  <div id="pages">${pgHtml}</div>
  <div id="glow"></div>
  <div id="gradw"><img src="assets/grad_cut.png"/></div>
  <div class="tag" id="tJune" style="left:560px;top:96px;font-size:44px;background:#D1495B;color:#F4EDE1">June</div>
  <div class="tag teal" id="tDeg" style="left:604px;top:312px;transform:rotate(3deg)">Degree in hand</div>
  <div class="tag sf" id="tJob" style="left:620px;top:388px;transform:rotate(-2deg)">Job offer</div>
  <div class="cal" id="cal1" style="left:800px;top:96px"><div class="hd">JUNE</div><div class="g">${cells()}<span class="ring" id="ring" style="left:229px;top:96px"></span></div></div>
  <div class="mask" id="m5" style="left:800px;top:430px;width:430px;height:150px"><div class="big" id="w5" style="left:0;top:0;color:#F2A541;font-size:132px">5 YEARS</div></div>
 </div>
 <div class="scene" id="sc2">
  <div class="plane" id="p2sky"><img src="assets/sky_dusk.jpg"/></div>
  <div class="plane" id="p2far"><img src="assets/far_dusk.png"/></div>
  <div class="plane" id="p2near"><img src="assets/near_dusk.png"/>${winDivs('dusk')}</div>
  <div class="plane" id="p2gnd"><img src="assets/ground_dusk.png"/></div>
  <div class="plane" id="p2bok"><img src="assets/bokeh.png"/></div>
  <div class="speed" id="speed"></div>
  ${fig('fa', 'alif', 140, 176, 0.75, false)}
  ${fig('fs', 'sam', 885, 176, 0.75, true)}
  <div class="big" id="b28" style="left:0;width:1280px;text-align:center;top:8px;color:#F2A541;font-size:158px">28 DAYS</div>
  <div class="tag teal" id="tRules" style="left:548px;top:206px;transform:rotate(-2deg);font-size:30px">IN THE RULES</div>
  <div class="cal" id="cal2" style="left:432px;top:254px;transform:scale(.8);transform-origin:50% 0"><div class="hd">DAY 1 &rarr; DAY 28</div><div class="g">${cells()}</div></div>
  <div class="big" id="gone" style="left:420px;top:300px;font-size:170px;color:#F4EDE1;background:#D1495B;padding:0 22px;outline:5px solid #1B1613;text-shadow:none;transform-origin:50% 50%">GONE</div>
  <div class="tag red" id="tGone" style="left:470px;top:556px;font-size:28px;transform:rotate(-1.5deg)">one route gone for good</div>
 </div>
 ${capHtml}
 <div id="paper"><img src="assets/paper.jpg"/></div>
 <div class="flash" id="flash"></div>
</div>
<script>${AFJS}</script>
<script>
const T=${JSON.stringify(T)},W=${JSON.stringify(words)},CH=${JSON.stringify(chunks)},PG=${JSON.stringify(pages)},D=${D},cut=${sceneCut.toFixed(3)},hit=${hit.toFixed(3)},tMiss=${tMiss.toFixed(3)},tRoute=${tRoute.toFixed(3)},tGone=${tGone.toFixed(3)};
const tl=gsap.timeline({paused:true});
const E='power3.out',H=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
AnimeFinish.mount({root:'#root',W:1280,H:720,dur:D,tl,grade:'warm'});
const w=(li,k,e)=>W.find(x=>x.li===li&&x.k===k)[e||'a'];
tl.set('#sc1',{opacity:1},0).set('#sc2',{opacity:0},0);
// ============ SCENE 1: golden-hour street, one graduate, calendar pages falling
tl.fromTo('#p1sky',{scale:1,x:0},{scale:1.03,x:-8,duration:cut,ease:'none'},0);
tl.fromTo('#p1far',{scale:1,x:0},{scale:1.05,x:-18,duration:cut,ease:'none'},0);
tl.fromTo('#p1near',{scale:1,x:0},{scale:1.08,x:-34,duration:cut,ease:'none'},0);
document.querySelectorAll('.win.gold').forEach((e,i)=>{const a=.3+H(i,1)*.7,p=1.4+H(i,2)*2;tl.set(e,{opacity:a},0);for(let t=.4+H(i,3);t<cut;t+=p){tl.to(e,{opacity:a*(.25+.5*H(i,Math.floor(t*3))),duration:.18},t).to(e,{opacity:a,duration:.25},t+.2)}});
PG.forEach((p,i)=>{const q='#pg'+i,t0=p[0],du=p[4],dir=i%2?1:-1;
 tl.fromTo(q,{y:0,rotation:dir*(10+i*4)},{y:900,rotation:dir*(40+i*9),duration:du,ease:'none'},t0);
 tl.fromTo(q,{x:0},{x:dir*(p[3]?28:70),duration:du/2,yoyo:true,repeat:1,ease:'sine.inOut'},t0);
 {const dd=.45+(i%3)*.12;tl.fromTo(q,{scaleX:1},{scaleX:.5,duration:dd,yoyo:true,repeat:Math.ceil(du/dd),ease:'sine.inOut'},t0)}});
// beat 1: JUNE is the hero (big, centre) then shrinks to a tag
tl.fromTo('#tJune',{opacity:0,scale:3.2,x:-150,y:112,rotation:-6,transformOrigin:'0 0'},{opacity:1,scale:3.2,x:-150,y:112,duration:.14,ease:E},w(0,0));
tl.to('#tJune',{scale:1,x:0,y:0,rotation:-4,duration:.4,ease:'power3.inOut'},w(0,1)-.12);
// beat 2: graduate appears on 'a graduate'
tl.fromTo('#glow',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.7,ease:E},w(0,1)-.05);
tl.fromTo('#gradw',{opacity:0,y:70,rotation:-4},{opacity:1,y:0,rotation:0,duration:.5,ease:'back.out(1.5)'},w(0,1)-.05);
tl.fromTo('#gradw',{scale:1},{scale:1.075,duration:cut-w(0,1),ease:'none'},w(0,1));
tl.to('#gradw',{y:-5,duration:1.1,yoyo:true,repeat:5,ease:'sine.inOut'},w(0,1)+.6);
tl.fromTo('#tDeg',{opacity:0,x:-50},{opacity:1,x:0,duration:.3,ease:E},w(0,5)-.05);
tl.fromTo('#tJob',{opacity:0,x:-50},{opacity:1,x:0,duration:.3,ease:E},w(0,8)-.05);
// beat 3: ONE date on a calendar
tl.to(['#tDeg','#tJob'],{opacity:.0,x:-30,duration:.25},w(0,10)-.05);
tl.fromTo('#cal1',{opacity:0,y:110,rotation:10,scale:.8},{opacity:1,y:0,rotation:2,scale:1,duration:.5,ease:'back.out(1.5)'},w(0,10));
tl.fromTo('#ring',{opacity:0,scale:2.6},{opacity:1,scale:1,duration:.25,ease:'back.out(2)'},w(0,14));
// beat 4: five years
tl.fromTo('#w5',{y:160},{y:0,duration:.3,ease:'power4.out'},w(0,19)).set('#w5',{opacity:1},w(0,19));
tl.fromTo('#w5',{scale:1.18},{scale:1,duration:.3,ease:'power2.out'},w(0,19)+.02);
tl.to('#sc1',{opacity:0,duration:.07},cut);
// ============ SCENE 2: dusk, ALFIE and SAM
tl.set('#sc2',{opacity:1},cut);
tl.fromTo('#p2sky',{scale:1.02},{scale:1.0,duration:D-cut,ease:'none'},cut);
tl.fromTo('#p2far',{scale:1.04},{scale:1.0,x:-14,duration:D-cut,ease:'none'},cut);
tl.fromTo('#p2near',{scale:1.07},{scale:1.0,x:-26,duration:D-cut,ease:'none'},cut);
tl.fromTo('#p2bok',{x:20},{x:-30,duration:D-cut,ease:'none'},cut);
document.querySelectorAll('.win.dusk').forEach((e,i)=>{const a=.35+H(i,1)*.65;tl.set(e,{opacity:a},cut);for(let t=cut+.3+H(i,3);t<D;t+=1.5+H(i,2)*2){tl.to(e,{opacity:a*.3,duration:.16},t).to(e,{opacity:a,duration:.3},t+.2)}});
tl.fromTo('#fa',{opacity:0,x:-130},{opacity:1,x:0,duration:.4,ease:E},cut);
tl.fromTo('#fs',{opacity:0,x:130},{opacity:1,x:0,duration:.4,ease:E},cut+.05);
const pivot=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
// idle: breathing + weight shift (alternating lean) for the whole scene
['#fa','#fs'].forEach((id,k)=>{for(let t=cut+.4,i=0;t<D;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}
  // blinks, hand-placed deterministic times
  [1.1,2.9,5.2,7.0].forEach((b,j)=>{const t=cut+b+k*.7;tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)})});
// mouth flaps locked to ASR word windows
const flap=(id,who,e0)=>W.filter(x=>x.who===who&&x.a>=e0).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+H(i,x.li)*8;
 tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
flap('#fa','S',cut);flap('#fs','A',cut);
// ALFIE asks (curious): head tilt, hand up
const a1=w(1,0),a2=w(1,1);
face('#fa','C',a1);tiltH('#fa',-7,a1);pivot('#fa','.arR',-38,a2-.1,.35);
// SAM listens: slow nod
tl.to('#fs .hd',{y:'+=5',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},w(1,2,'b')-.1);
// SAM answers; impact on 28 DAYS
face('#fs','N',cut);
tl.to('#fs .hd',{rotation:4,svgOrigin:'150 190',duration:.4,ease:E},hit);
pivot('#fs','.arR',-50,hit-.05,.3);                                // points at the calendar
pivot('#fs','.arR',-12,tMiss-.25,.5,'sine.inOut');pivot('#fs','.arR',-40,tRoute-.1,.3);pivot('#fs','.arR',-4,tGone+.5,.7,'sine.inOut');
// ALFIE reaction (the scene's ONE shock beat)
face('#fa','S',hit+.05);tiltH('#fa',5,hit+.05,.2);pivot('#fa','.arR',0,hit,.15);pivot('#fa','.arL',24,hit+.05,.25);
tl.to('#fa .bd',{y:'-=8',duration:.12,yoyo:true,repeat:1},hit+.05);
// calm breathing hold: nothing new for ~0.7 s, the calendar just fills (28 -> all saffron)
tl.fromTo('#speed',{opacity:0},{opacity:.9,duration:.06},hit-.06).to('#speed',{opacity:0,duration:.4},hit+.2);
tl.set('#flash',{opacity:.85},hit-.04).set('#flash',{opacity:0},hit+.04);
tl.fromTo('#b28',{opacity:0,scale:2.6,rotation:-8},{opacity:1,scale:1,rotation:-2,duration:.18,ease:'power4.out'},hit);
[[0,8,-5],[1,-7,6],[2,5,4],[3,-4,-3],[4,2,2],[5,0,0]].forEach(([i,x,y])=>tl.set('#sc2',{x,y},hit+i/24));
tl.fromTo('#sc2',{scale:1},{scale:1.05,duration:.08,ease:'power4.out',transformOrigin:'50% 40%'},hit).to('#sc2',{scale:1,duration:.5,ease:'power2.out'},hit+.08);
tl.to('#b28',{y:-6,duration:1.2,yoyo:true,repeat:2,ease:'sine.inOut'},hit+.5);
tl.fromTo('#tRules',{opacity:0,scale:2,rotation:-12},{opacity:1,scale:1,rotation:-2,duration:.22,ease:'back.out(2)'},hit+.5);
tl.fromTo('#cal2',{opacity:0,y:40},{opacity:1,y:0,duration:.35,ease:E},hit+.45);
tl.fromTo('#cal2 .cell',{background:'#fffc'},{background:'#F2A541',duration:.01,stagger:.02},hit+.9);
// 'miss that window': ALFIE thinks (hand to chin), SAM keeps pointing
face('#fa','T',tMiss-.05);pivot('#fa','.arL',0,tMiss-.1,.2);pivot('#fa','.arR',132,tMiss-.05,.4);tiltH('#fa',-4,tMiss);
// B: crossed-out days stamp in on twos (pairs) as the window closes
const cs=[...document.querySelectorAll('#cal2 .cell .x')];
cs.forEach((x,i)=>{const t=tMiss+.15+Math.floor(i/2)*.062;tl.fromTo(x,{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.05,ease:'power4.out'},t)});
tl.set('#cal2 .cell',{background:'#E9DCCB'},tMiss+.15+14*.062);
tl.fromTo('#tGone',{opacity:0,x:80},{opacity:1,x:0,duration:.3,ease:E},tRoute);
// GONE held-frame impact
tl.fromTo('#gone',{opacity:0,scale:3,rotation:-14},{opacity:1,scale:1,rotation:-7,duration:.14,ease:'power4.out'},tGone);
tl.set('#flash',{opacity:.8},tGone).set('#flash',{opacity:0},tGone+.06);
[[0,10,-6],[1,-8,7],[2,5,4],[3,0,0]].forEach(([i,x,y])=>tl.set('#sc2',{x,y},tGone+i/24));
face('#fa','N',tGone+.1);tiltH('#fa',6,tGone+.1,.5);tl.to('#fa .bd',{y:'+=7',duration:.5,ease:'sine.inOut'},tGone+.1);pivot('#fa','.arR',0,tGone,.5,'sine.inOut');
tl.to('#fs .hd',{y:'+=4',duration:.3,yoyo:true,repeat:1},tGone+.4);
tl.to('#gone',{scale:1.04,duration:1,ease:'sine.inOut'},tGone+.3);
// ============ captions: dark pill, real word timing
CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
W.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=W[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.li===x.li&&nx.a-x.b<.4?nx.a:x.b+.12)});
// finishing: sticker/paper boil on twos for tags and big words, end fade
AnimeFinish.twos(tl,['.tag','.big','.pg'],12,1.6);
tl.to('#root',{opacity:1},0);
tl.to({},{duration:D},0);
window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
</script></body></html>`;
fs.writeFileSync('index.html', html);
fs.writeFileSync('timing.json', JSON.stringify({ D, T, sceneCut, hit, tMiss, tRoute, tGone, words: words.map(x => ({ w: x.w, a: x.a, b: x.b })), chunks }, null, 1));
console.log('D', D, 'cut', sceneCut.toFixed(2), 'hit', hit.toFixed(2), 'gone', tGone.toFixed(2));
