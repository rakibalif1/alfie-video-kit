// jobs 2027: two different thumbnails. Run in the folder with T3.jpg (train) and W1.jpg (wigs)
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/studio_kit/engine/Anton.woff2',b=f=>fs.readFileSync(f).toString('base64'),J=f=>`data:image/jpeg;base64,${b(f)}`;
const css=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b(K)})}*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#111}div,img,svg{position:absolute}.t{white-space:nowrap;line-height:1;paint-order:stroke fill;-webkit-text-stroke:18px #000;font-family:A;filter:drop-shadow(0 8px 0 rgba(0,0,0,.5))}</style>`;
const t=(x,y,z,s,c='#fff')=>`<div class=t style="left:${x}px;top:${y}px;font-size:${z}px;color:${c}">${s}</div>`;
const TT={
A:`<img src="${J('T3.jpg')}" style="width:1460px;left:-190px;top:-150px;filter:saturate(1.35) contrast(1.12) brightness(1.04)">
<div style="left:560px;right:0;top:0;bottom:0;background:linear-gradient(90deg,transparent,rgba(5,12,40,.88) 32%)"></div>
${t(652,74,178,'£74,375','#ffe03a')}${t(652,292,146,'NO DEGREE')}
<svg width=1280 height=720 style="filter:drop-shadow(0 8px 10px #000)"><path d="M900 545 C760 640 520 590 372 335" fill=none stroke="#fff" stroke-width=46 stroke-linecap=round /><path d="M900 545 C760 640 520 590 372 335" fill=none stroke="#ff1f2d" stroke-width=30 stroke-linecap=round /><path d="M318 250 L312 384 L432 322 Z" fill="#ff1f2d" stroke="#fff" stroke-width=9 stroke-linejoin=round /></svg>`,
B:`<div style="left:0;top:190px;width:634px;height:530px;overflow:hidden"><img src="${J('W1.jpg')}" style="width:660px;left:-10px;top:-30px;filter:saturate(1.05) contrast(1.05) brightness(1.12)"></div>
<div style="left:646px;top:190px;width:634px;height:530px;overflow:hidden"><img src="${J('T3.jpg')}" style="width:1120px;left:-75px;top:-55px;filter:saturate(1.35) contrast(1.12)"></div>
<div style="left:632px;top:0;width:16px;height:720px;background:#fff"></div>
<div style="left:0;top:0;width:1280px;height:200px;background:#1238c8;border-bottom:10px solid #fff"></div>
<div style="left:0;width:1280px;top:12px;text-align:center;font:400 162px/1.05 A;color:#fff">WHO <span style="color:#ffe03a">EARNS MORE?</span></div>
<div style="left:540px;top:380px;width:200px;height:200px;border-radius:50%;background:#e8112d;border:10px solid #fff;font:400 112px/178px A;text-align:center;color:#fff;box-shadow:0 12px 30px #000">VS</div>`};
const br=await chromium.launch();for(const k in TT){const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(css+TT[k]);await p.evaluate(()=>document.fonts.ready.then(()=>1));await p.waitForTimeout(200);await p.screenshot({path:'jobs_'+k+'.jpg',type:'jpeg',quality:92})}await br.close();
