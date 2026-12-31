// jobs 2027: two different thumbnails. Run in the folder with T3.jpg (train) and W1.jpg (wigs)
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/studio_kit/engine/Anton.woff2',b=f=>fs.readFileSync(f).toString('base64'),J=f=>`data:image/jpeg;base64,${b(f)}`;
const css=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b(K)})}*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#111}div,img,svg{position:absolute}.t{white-space:nowrap;line-height:1;paint-order:stroke fill;-webkit-text-stroke:18px #000;font-family:A;filter:drop-shadow(0 8px 0 rgba(0,0,0,.5))}</style>`;
const t=(x,y,z,s,c='#fff')=>`<div class=t style="left:${x}px;top:${y}px;font-size:${z}px;color:${c}">${s}</div>`;
const TT={
A:`<img src="${J('l_bus.jpg')}" style="width:1330px;left:-20px;top:-130px;filter:saturate(1.35) contrast(1.1)">
<div style="left:836px;top:571px;width:66px;height:20px;background:#2a1206;border-radius:4px"></div><div style="left:0;width:820px;top:0;bottom:0;background:linear-gradient(90deg,rgba(20,6,0,.85) 40%,transparent)"></div>
${t(38,20,400,'£6','#23f0a8')}${t(38,420,190,'LEFT?')}
<div style="left:36px;top:624px;height:78px;padding:0 24px;background:#fff;border-radius:12px;font:400 56px/80px A;color:#d3122a;white-space:nowrap">LONDON, MINIMUM WAGE</div>`,
B:`<div style="left:0;top:0;width:632px;height:720px;overflow:hidden"><img src="${J('l_ben.jpg')}" style="height:760px;left:-190px;top:-20px;filter:saturate(1.3) contrast(1.08) brightness(1.1)"></div>
<div style="left:648px;top:0;width:632px;height:720px;overflow:hidden"><img src="${J('aberde7.jpg')}" style="height:760px;left:-190px;top:-20px;filter:blur(20px) saturate(1.6) brightness(.8)"></div>
<div style="left:632px;top:0;width:16px;height:720px;background:#fff"></div>
${t(40,18,150,'LONDON')}${t(30,420,270,'44TH','#ff4056')}
${t(700,18,150,'NO. 1')}${t(800,150,480,'?','#ffe03a')}`};
const br=await chromium.launch();for(const k in TT){const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(css+TT[k]);await p.evaluate(()=>document.fonts.ready.then(()=>1));await p.waitForTimeout(200);await p.screenshot({path:'cities_'+k+'.jpg',type:'jpeg',quality:92})}await br.close();
