// houses film: two different thumbnails, real photos from Panoramax (CC BY-SA 4.0). prep: street.jpg old.jpg block.jpg
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const F='/home/user/surnames/full/page/f/',T=process.cwd()+'/',b=f=>fs.readFileSync(f).toString('base64'),J=f=>`data:image/jpeg;base64,${b(T+f)}`;
const css=`<style>@font-face{font-family:A;src:url(data:font/ttf;base64,${b(F+'anton.ttf')})}@font-face{font-family:B;src:url(data:font/ttf;base64,${b(F+'barlow.ttf')})}*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#111}div,img,svg{position:absolute}.t{white-space:nowrap;line-height:1;paint-order:stroke fill;-webkit-text-stroke:18px #000;font-family:A;filter:drop-shadow(0 8px 0 rgba(0,0,0,.55))}</style>`;
const t=(x,y,z,s,c='#fff',e='')=>`<div class=t style="left:${x}px;top:${y}px;font-size:${z}px;color:${c};${e}">${s}</div>`;
let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;
const ice=(x0,x1,y,L)=>{let s='';for(let x=x0;x<x1;){const w=9+R()*17,l=L*(.3+R()*.9);s+=`<path d="M${x} ${y} h${w} l${-w*.42} ${l} l${-w*.16} 0 z" fill="url(#i)" stroke="#fff" stroke-width="1.5"/>`;x+=w*.86}return s+`<rect x="${x0}" y="${y-13}" width="${x1-x0}" height="17" rx="8" fill="#f4fbff"/>`};
const X0=+process.env.X0||92,X1=+process.env.X1||602;
const TT={
A:`<img src="${J('street.jpg')}" style="width:1280px;height:720px;filter:sepia(.75) saturate(2.6) hue-rotate(-14deg) brightness(.88) contrast(1.1)">
<div style="left:${X0}px;top:0;width:${X1-X0}px;height:720px;overflow:hidden;box-shadow:0 0 60px 14px rgba(120,215,255,.95)"><img src="${J('street.jpg')}" style="left:${-X0}px;width:1280px;height:720px;filter:grayscale(1) contrast(1.35) brightness(1.02)"><div style="inset:0;background:linear-gradient(#5fd0ff,#1d74ff 75%,#bfeaff);mix-blend-mode:color"></div><div style="inset:0;background:linear-gradient(#bdeaff,#2f8cff);mix-blend-mode:soft-light"></div><div style="inset:0;box-shadow:inset 0 0 70px 20px rgba(255,255,255,.75)"></div></div>
<svg width=1280 height=720><defs><linearGradient id=i x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#fff"/><stop offset=1 stop-color="#8fdcff"/></linearGradient></defs>${ice(X0+22,X1-22,+process.env.IY||246,74)}</svg>
<div style="left:560px;right:0;top:0;bottom:0;background:linear-gradient(90deg,transparent,rgba(20,4,0,.72) 40%)"></div>
${t(664,84,176,'COLDEST')}${t(664,276,205,'HOUSE?','#ffe03a')}
<svg width=1280 height=720 style="filter:drop-shadow(0 8px 10px #000)"><path d="M905 610 C820 660 720 640 655 575" fill=none stroke="#fff" stroke-width=46 stroke-linecap=round /><path d="M905 610 C820 660 720 640 655 575" fill=none stroke="#ff1f2d" stroke-width=30 stroke-linecap=round /><path d="M585 500 L700 530 L618 622 Z" fill="#ff1f2d" stroke="#fff" stroke-width=9 stroke-linejoin=round /></svg>`,
B:`<div style="left:0;top:0;width:636px;height:720px;overflow:hidden"><img src="${J('old.jpg')}" style="width:636px;height:720px;object-fit:cover;filter:saturate(1.35) contrast(1.12) brightness(1.05)"></div>
<div style="left:644px;top:0;width:636px;height:720px;overflow:hidden"><img src="${J('block.jpg')}" style="width:636px;height:720px;object-fit:cover;filter:saturate(1.3) contrast(1.15)"></div>
<div style="left:632px;top:0;width:16px;height:720px;background:#fff"></div>
<div style="left:0;top:0;width:1280px;height:196px;background:#e8112d;border-bottom:10px solid #fff"></div>
<div style="left:0;width:1280px;top:12px;text-align:center;font:400 158px/1.05 A;color:#fff;letter-spacing:.01em">WHICH IS <span style="color:#ffe03a">COLDER?</span></div>
<div style="left:540px;top:372px;width:200px;height:200px;border-radius:50%;background:#101014;border:10px solid #fff;font:400 116px/180px A;text-align:center;color:#ffe03a;box-shadow:0 12px 30px #000">OR</div>`};
const br=await chromium.launch();for(const k in TT){const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(css+TT[k]);await p.evaluate(()=>document.fonts.ready.then(()=>1));await p.waitForTimeout(200);await p.screenshot({path:'houses_'+k+'.jpg',type:'jpeg',quality:92})}await br.close();
