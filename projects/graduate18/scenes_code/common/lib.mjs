// shared scene lib: timing, captions, css, badge. Scene t=0 is the window start.
import fs from 'node:fs';
export { fig, FIGCSS } from './figs2.mjs';
export const AFJS = fs.readFileSync('/home/user/alfie-video-kit/tools/anime_finish.js', 'utf8');
export function timing(sceneId, win0, win1, extra = 0) {
  const L = JSON.parse(fs.readFileSync('/home/user/graduate18/video/audio/lines115.json'));
  const WD = JSON.parse(fs.readFileSync('/home/user/graduate18/video/audio/words.json'));
  const lines = L.filter(l => l.scene === sceneId).map(l => ({ i: l.i, who: l.who, s: l.start - win0, d: l.dur, words: WD[l.i].words }));
  const W = [];
  lines.forEach(l => l.words.forEach(([w, a, b], k) => W.push({ li: l.i, k, w, a: l.s + a, b: l.s + b, who: l.who })));
  const D = +(win1 - win0 + extra).toFixed(3);
  const w = (li, k, e = 'a') => { const arr = W.filter(x => x.li === li); const x = arr.find(y => y.k === k) || (k < 0 ? arr[0] : arr[arr.length - 1]); return x[e]; };
  return { lines, W, D, w, ls: li => lines.find(l => l.i === li).s };
}
// chunks: [li, text, a, b] (a..b = ASR word indexes). returns caption html + chunk list with times.
export function captions(T, defs) {
  const ch = defs.map(([li, text, a, b]) => ({ li, text, a, b, t0: T.w(li, a) - .06, t1: T.w(li, b, 'b') + .28 }));
  ch.forEach((c, i) => { const n = ch[i + 1]; if (n && c.t1 > n.t0) c.t1 = n.t0 - .01; });
  const ids = [];
  const html = ch.map((c, ci) => { const ws = c.text.split(/\s+/); const n = ws.length;
    return `<div class="cap" id="cap${ci}"><span class="pill">${ws.map((x, j) => { const k = c.a + Math.min(c.b - c.a, Math.floor(j * (c.b - c.a + 1) / n)); const id = ids.length; ids.push({ li: c.li, k, ci, j, n }); return `<span class="w" data-i="${id}">${x}</span>`; }).join(' ')}</span></div>`; }).join('');
  const wtimes = ids.map(o => ({ a: T.w(o.li, o.k), b: T.w(o.li, o.k, 'b'), ci: o.ci }));
  return { ch, html, wtimes };
}
export const CAPJS = `
CH.forEach((c,ci)=>{tl.set('#cap'+ci,{opacity:1},c.t0).set('#cap'+ci,{opacity:0},c.t1);tl.fromTo('#cap'+ci+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)'},c.t0)});
WT.forEach((x,i)=>{const q='.w[data-i="'+i+'"]',nx=WT[i+1];tl.set(q,{className:'w on'},x.a).set(q,{className:'w'},nx&&nx.ci===x.ci&&nx.a-x.b<.4?nx.a:x.b+.1)});`;
export const BADGE = `<div id="badge">Info as of December 2026 - always check GOV.UK</div>`;
export const BASECSS = `
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1280px;height:720px;overflow:hidden;background:#14213D}
.scene,.shot{position:absolute;inset:0;overflow:hidden;opacity:0}
.plane{position:absolute;left:-110px;top:-65px;width:1500px;height:850px}
.plane img{width:100%;height:100%;display:block}
.win{position:absolute;background:#FFD27A;box-shadow:0 0 10px 3px rgba(255,200,110,.85);opacity:0}
.ph{position:absolute;inset:-45px -80px;transform-origin:50% 50%}.ph img{width:100%;height:100%;object-fit:cover;display:block}
.cap{position:absolute;left:0;right:0;bottom:26px;text-align:center;opacity:0;z-index:80}
.pill{display:inline-block;max-width:960px;padding:8px 26px 10px;border-radius:34px;background:rgba(12,18,40,.88);border:3px solid #F4EDE1;font:400 42px/1.15 'Anton',sans-serif;letter-spacing:1.2px;color:#F4EDE1;text-transform:uppercase;box-shadow:0 6px 16px rgba(0,0,0,.45)}
.pill .w{display:inline-block;margin:0 5px;color:#F4EDE1}.pill .w.on{color:#F2A541}
#badge{position:absolute;right:10px;bottom:4px;z-index:85;font:700 14px/1 'Archivo Black',sans-serif;letter-spacing:.3px;color:#F4EDE1;background:rgba(20,33,61,.8);padding:3px 9px;border-radius:9px;opacity:.9}
.tag{position:absolute;font:400 34px 'Anton';letter-spacing:2px;padding:4px 16px 6px;background:#F4EDE1;color:#14213D;outline:3px solid #1B1613;box-shadow:6px 6px 0 #1B1613;opacity:0;text-transform:uppercase;white-space:nowrap;z-index:20}
.tag.red{background:#D1495B;color:#F4EDE1}.tag.teal{background:#2A9D8F;color:#F4EDE1}.tag.sf{background:#F2A541}.tag.navy{background:#14213D;color:#F4EDE1}
.big{position:absolute;font:400 150px/1 'Anton';white-space:nowrap;opacity:0;text-shadow:7px 8px 0 #1B1613,-3px -3px 0 #1B1613,3px -3px 0 #1B1613,-3px 3px 0 #1B1613;z-index:25}
.stamp{position:absolute;z-index:30;opacity:0;font:400 54px/1 'Anton';letter-spacing:3px;text-transform:uppercase;padding:8px 22px 12px;border:8px solid #D1495B;color:#D1495B;background:rgba(244,237,225,.9);transform:rotate(-5deg);box-shadow:5px 6px 0 rgba(20,33,61,.55);text-align:center}
.stamp.green{border-color:#2A9D8F;color:#2A9D8F}
.tile{position:absolute;display:flex;align-items:center;justify-content:center;font:400 190px/1 'Anton';border:5px solid #1B1613;box-shadow:8px 9px 0 #1B1613;opacity:0}
.flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:90;pointer-events:none}
.wipe{position:absolute;top:0;bottom:0;width:1400px;left:-1500px;background:#F2A541;z-index:60;border-right:10px solid #1B1613}
.cal{position:absolute;width:420px;height:330px;background:#F4EDE1;outline:4px solid #1B1613;box-shadow:12px 14px 0 rgba(20,33,61,.6);opacity:0;z-index:12}
.cal .hd{position:absolute;left:0;right:0;top:0;height:56px;background:#D1495B;color:#F4EDE1;font:400 36px 'Anton';letter-spacing:4px;text-align:center;padding-top:7px;border-bottom:4px solid #1B1613}
.cal .g{position:absolute;left:8px;top:72px;width:406px;height:210px}
.cell{position:absolute;width:56px;height:48px;border:2px solid #14213D66;font:700 22px 'Archivo Black';color:#14213D;text-align:center;padding-top:9px;font-style:normal;background:#fffc}
.cell .x{position:absolute;left:8px;top:4px;opacity:0}
.dots{position:absolute;inset:0;background:radial-gradient(circle,rgba(244,237,225,.13) 2.5px,transparent 3px) 0 0/22px 22px}
#paper{position:absolute;inset:0;z-index:70;pointer-events:none;mix-blend-mode:multiply;opacity:.14}
#paper img{width:100%;height:100%;object-fit:cover}`;
export const cells = (n = 28) => Array.from({ length: n }, (_, i) => `<i class="cell" style="left:${(i % 7) * 58}px;top:${Math.floor(i / 7) * 50}px">${i + 1}<u class="x"><svg viewBox="0 0 40 40" width="38" height="38"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D1495B" stroke-width="7" stroke-linecap="round"/></svg></u></i>`).join('');
export const WIN = () => JSON.parse(fs.readFileSync('assets/windows.json'));
export const winDivs = (th) => WIN()[th].map(([x, y, w, h], i) => `<i class="win ${th}" data-k="${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join('');
export const HEAD = (D, css, extraHead = '') => `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1280, height=720"/>
<script src="gsap.min.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Special+Elite&display=swap"/>
<style>${BASECSS}${css}</style>${extraHead}</head><body>`;
// common puppet helpers as JS text (inserted into page script)
export const PUP = `
const E='power3.out',H=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const pivot=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
const idle=(id,k,t0,t1)=>{for(let t=t0+.2,i=0;t<t1;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}
  [1.1,2.9,5.2,7.0].forEach(b=>{const t=t0+b+k*.7;if(t<t1)tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)})};
const flap=(id,who,e0,e1)=>W.filter(x=>x.who===who&&x.a>=e0&&x.a<e1).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+H(i,x.li)*8;
 tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});
const shot=(q,t0,t1,o={})=>{const p=o.push??.06;tl.set(q,{opacity:1},t0).set(q,{opacity:0},t1);tl.fromTo(q+' .ph',{scale:1,x:0,y:0},{scale:1+p,x:o.dx||0,y:o.dy||0,duration:t1-t0,ease:'none'},t0)};
const wipe=(id,t)=>tl.fromTo(id,{x:0},{x:2900,duration:.26,ease:'power2.inOut'},t);`;
