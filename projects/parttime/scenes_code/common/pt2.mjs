// NEW LOOK helpers: photo backdrops with slow zoom + swaps, glass cards, ticker, floating pounds, counters
import { fig, FIGCSS } from './lib.mjs';
export const GCSS = `.bgp{position:absolute;inset:0;overflow:hidden;opacity:0}.bgp img{position:absolute;inset:-6% -6%;width:112%;height:112%;object-fit:cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,33,61,.12),rgba(20,33,61,.22))}
.glass{position:absolute;background:rgba(244,237,225,.78);backdrop-filter:blur(3px);border:3px solid rgba(27,22,19,.85);border-radius:14px;box-shadow:6px 7px 0 rgba(20,33,61,.45);color:#14213D;font:400 38px/1.1 'Anton';letter-spacing:1.5px;padding:6px 18px 8px;opacity:0;z-index:20;white-space:nowrap}
.glass.n{background:rgba(20,33,61,.78);color:#F4EDE1}.glass.s{background:rgba(242,165,65,.86)}.glass.r{background:rgba(209,73,91,.86);color:#F4EDE1}.glass.t{background:rgba(42,157,143,.86);color:#F4EDE1}
.pic{position:absolute;border:8px solid #F4EDE1;box-shadow:7px 9px 0 rgba(20,33,61,.5);opacity:0;z-index:18;overflow:hidden;border-radius:6px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.tick{position:absolute;left:0;right:0;bottom:88px;height:44px;background:rgba(20,33,61,.82);z-index:60;overflow:hidden;border-top:3px solid #F2A541;opacity:0}
.tick div{position:absolute;white-space:nowrap;font:400 26px/44px 'Anton';letter-spacing:2px;color:#F4EDE1;left:0}.tick b{color:#F2A541;font-weight:400}
.fl{position:absolute;font:400 54px 'Anton';color:#F2A541;text-shadow:3px 3px 0 #1B1613;opacity:0;z-index:15}
.fig{opacity:0}.stage{position:absolute;inset:0}`;
export const bg = (id, imgs) => `<div class="bgp" id="${id}">${imgs.map((s, i) => `<img class="b${i}" src="assets/${s}" style="opacity:${i ? 0 : 1}"/>`).join('')}<div class="sh"></div></div>`;
export const ticker = (id, txt) => `<div class="tick" id="${id}"><div>${(txt + '  ·  ').repeat(8)}</div></div>`;
export const floaters = (id, n, seed, sym = ['£', '£', '🪙'.replace('🪙', '£')]) => Array.from({ length: n }, (_, i) => { const r = k => { const x = Math.sin((i + seed) * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; return `<i class="fl ${id}" style="left:${(r(1) * 1180) | 0}px;top:${(r(2) * 560) | 0}px;font-size:${34 + (r(3) * 40) | 0}px;font-style:normal">${sym[i % sym.length]}</i>`; }).join('');
export const stagepair = (p, bgid, a = 'alif', s = 'sam') => `${fig(p + 'a', a, 90, 160, .78, false)}${fig(p + 's', s, 900, 160, .78, true)}`;
// JS (page side): backdrop sequence of photos with punch zoom; times array t[i] is when photo i appears
export const BGJS = `
const bgseq=(id,t0,t1,times)=>{tl.set('#'+id,{opacity:1},t0).set('#'+id,{opacity:0},t1);const im=document.querySelectorAll('#'+id+' img');
 times.forEach((t,i)=>{const e=times[i+1]||t1;if(i>0){tl.set(im[i],{opacity:1},t);tl.set(im[i-1],{opacity:0},t+.01);tl.fromTo('#'+id,{scale:1.07},{scale:1,duration:.22,ease:'power3.out',immediateRender:false},t)}
  tl.fromTo(im[i],{scale:1.0,x:(i%2?30:-30)},{scale:1.1,x:(i%2?-30:30),duration:e-t+.3,ease:'none'},t)})};
const floatUp=(cls,t0,t1)=>document.querySelectorAll('.fl.'+cls).forEach((e,i)=>{const d=1.6+H(i,3)*1.6;for(let t=t0+H(i,1)*1.5;t<t1;t+=d+.3){tl.fromTo(e,{opacity:0,y:30,rotation:-12},{opacity:.9,y:-90,rotation:12,duration:d*.4,ease:'sine.out',immediateRender:false},t).to(e,{opacity:0,y:-170,duration:d*.6,ease:'sine.in'},t+d*.4)}});
const tick=(id,t0,t1)=>{tl.set('#'+id,{opacity:1},t0).set('#'+id,{opacity:0},t1);tl.fromTo('#'+id+' div',{x:0},{x:-1400,duration:t1-t0,ease:'none'},t0)};
const countTo=(q,from,to,t,d,fmt)=>{const o={v:from};tl.fromTo(o,{v:from},{v:to,duration:d,ease:'power2.out',immediateRender:false,onUpdate:()=>{document.querySelector(q).textContent=fmt(o.v)}},t)};
`;
// ---- drawn money props (generic, no portrait, no bank name) ----
export const note = (cls, x, y, val, s = 1) => `<div class="mn ${cls}" style="left:${x}px;top:${y}px;transform:scale(${s})"><b>£</b><span>${val}</span><i>£${val}</i></div>`;
export const coin = (cls, x, y, s = 1) => `<div class="cn ${cls}" style="left:${x}px;top:${y}px;transform:scale(${s})">£1</div>`;
export const MCSS = `.mn{position:absolute;width:190px;height:96px;background:linear-gradient(135deg,#F4EDE1,#BFE3D8 60%,#2A9D8F);border:4px solid #1B1613;border-radius:8px;box-shadow:5px 6px 0 rgba(20,33,61,.45);opacity:0;z-index:19;overflow:hidden}
.mn b{position:absolute;left:10px;top:4px;font:400 62px/1 'Anton';color:#14213D;font-weight:400}.mn span{position:absolute;right:12px;top:12px;font:400 54px/1 'Anton';color:#14213D}.mn i{position:absolute;left:12px;bottom:6px;font:400 16px 'Anton';font-style:normal;color:#14213D88;letter-spacing:2px}
.mn:after{content:'';position:absolute;left:62px;top:14px;width:64px;height:64px;border:4px solid #2A9D8F88;border-radius:50%}
.cn{position:absolute;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE9A0,#F2A541 60%,#C88416);border:5px solid #1B1613;font:400 26px/54px 'Anton';color:#14213D;text-align:center;opacity:0;z-index:19;box-shadow:3px 4px 0 rgba(20,33,61,.4)}`;
// page-side motion helpers (puppet = '#id' of fig(); fig svg has .arL .arR .lgL .lgR .hd .bd .sw)
export const MOVEJS = `
const LG={L:'128 330',R:'172 330'};
const legs=(id,deg,t,d)=>{tl.to(id+' .lgL',{rotation:deg,svgOrigin:LG.L,duration:d,ease:'sine.inOut'},t).to(id+' .lgR',{rotation:-deg,svgOrigin:LG.R,duration:d,ease:'sine.inOut'},t);tl.to(id+' .arL',{rotation:-deg*.9,svgOrigin:'96 220',duration:d,ease:'sine.inOut'},t).to(id+' .arR',{rotation:deg*.9,svgOrigin:'204 220',duration:d,ease:'sine.inOut'},t)};
const gait=(id,t0,t1,step,amp)=>{let k=0;for(let t=t0;t<t1;t+=step,k++){legs(id,(k%2?-1:1)*amp,t,step);tl.to(id+' .sw',{y:-9,duration:step/2,yoyo:true,repeat:1,ease:'sine.out'},t)}tl.to(id+' .lgL,'+id+' .lgR,'+id+' .arL,'+id+' .arR',{rotation:0,duration:.2},t1)};
const walkIn=(id,x0,x1,t0,t1,run)=>{tl.fromTo(id,{opacity:1,x:x0},{opacity:1,x:x1,duration:t1-t0,ease:'none',immediateRender:false},t0);gait(id,t0,t1,run?.18:.3,run?42:26);tl.to(id+' .sw',{rotation:run?(x1>x0?6:-6):0,duration:.2,ease:'none'},t0).to(id+' .sw',{rotation:0,duration:.25},t1)};
const jump=(id,t,h)=>{h=h||90;tl.to(id+' .sw',{scaleY:.9,scaleX:1.05,transformOrigin:'50% 100%',duration:.1},t).to(id,{y:-h,duration:.28,ease:'power2.out'},t+.1).to(id+' .sw',{scaleY:1.05,scaleX:.97,duration:.28},t+.1).to(id+' .arL',{rotation:150,svgOrigin:'96 220',duration:.25},t+.1).to(id+' .arR',{rotation:-150,svgOrigin:'204 220',duration:.25},t+.1).to(id,{y:0,duration:.26,ease:'power2.in'},t+.4).to(id+' .sw',{scaleY:1,scaleX:1,duration:.12},t+.66).to(id+' .arL,'+id+' .arR',{rotation:0,duration:.25},t+.66)};
const bounce=(id,t,n)=>{for(let i=0;i<(n||3);i++)tl.to(id,{y:-26,duration:.14,ease:'power2.out'},t+i*.3).to(id,{y:0,duration:.14,ease:'power2.in'},t+i*.3+.14)};
const wave=(id,t,arm)=>{const a=arm||'.arR',o=a==='.arR'?'204 220':'96 220',s=a==='.arR'?-1:1;tl.to(id+' '+a,{rotation:s*150,svgOrigin:o,duration:.2},t);for(let i=0;i<4;i++)tl.to(id+' '+a,{rotation:s*(i%2?150:115),svgOrigin:o,duration:.14},t+.2+i*.14);tl.to(id+' '+a,{rotation:0,svgOrigin:o,duration:.25},t+.9)};
const point=(id,t,arm,hold)=>{const a=arm||'.arL',o=a==='.arR'?'204 220':'96 220',s=a==='.arR'?-1:1;tl.to(id+' '+a,{rotation:s*105,svgOrigin:o,duration:.18,ease:'back.out(2)'},t).to(id+' '+a,{rotation:0,svgOrigin:o,duration:.25},t+(hold||.9))};
const shrug=(id,t)=>{tl.to(id+' .arL',{rotation:30,svgOrigin:'96 220',duration:.15},t).to(id+' .arR',{rotation:-30,svgOrigin:'204 220',duration:.15},t).to(id+' .hd',{y:6,rotation:5,svgOrigin:'150 190',duration:.15},t).to(id+' .arL,'+id+' .arR',{rotation:0,duration:.3},t+.7).to(id+' .hd',{y:0,rotation:0,duration:.3},t+.7)};
const spin=(id,t)=>{tl.to(id+' .sw',{scaleX:-1,duration:.18,ease:'none'},t).to(id+' .sw',{scaleX:1,duration:.18,ease:'none'},t+.18).to(id+' .sw',{scaleX:-1,duration:.18,ease:'none'},t+.36).to(id+' .sw',{scaleX:1,duration:.18,ease:'none'},t+.54)};
const lean=(id,deg,t,d)=>tl.to(id+' .sw',{rotation:deg,duration:d||.3,ease:'sine.inOut'},t);
const moonwalk=(id,x0,x1,t0,t1)=>{tl.fromTo(id,{opacity:1,x:x0},{opacity:1,x:x1,duration:t1-t0,ease:'none',immediateRender:false},t0);let k=0;for(let t=t0;t<t1;t+=.32,k++){tl.to(id+' .lgL',{x:(k%2?-14:14),duration:.16,ease:'sine.inOut'},t).to(id+' .lgR',{x:(k%2?14:-14),duration:.16,ease:'sine.inOut'},t)}lean(id,-7,t0,.2);lean(id,0,t1,.2)};
const nod=(id,t,n)=>{for(let i=0;i<(n||2);i++)tl.to(id+' .hd',{y:8,rotation:3,svgOrigin:'150 190',duration:.12},t+i*.25).to(id+' .hd',{y:0,rotation:0,duration:.12},t+i*.25+.12)};
const flyIn=(q,x0,y0,x1,y1,t,d)=>tl.fromTo(q,{opacity:0,x:x0,y:y0,rotation:-40},{opacity:1,x:x1,y:y1,rotation:0,duration:d||.5,ease:'back.out(1.5)',immediateRender:false},t);
const dropFall=(q,t,dist)=>tl.fromTo(q,{opacity:0,y:-300},{opacity:1,y:dist||0,duration:.5,ease:'bounce.out',immediateRender:false},t);
`;
