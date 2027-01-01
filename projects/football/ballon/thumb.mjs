// thumbnail: Kane looks at the golden ball, ONLY 4TH?!  run in /home/user/bdo (cut/kan26.png, cut/tro36.png)
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/football/kit/',b=f=>fs.readFileSync(f).toString('base64'),img=f=>`src="data:image/${f.endsWith('png')?'png':'jpeg'};base64,${b(f)}"`;
const mk=(c,big,small)=>`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b(K+'fonts/alfa.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:${c};font-family:B}div,img{position:absolute;white-space:nowrap;line-height:1}</style>
<img ${img('raw/kan22.jpg')} style="left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:blur(4px) grayscale(1) contrast(1.2) brightness(1.5)"><div style="left:0;top:0;width:1280px;height:720px;background:${c};mix-blend-mode:multiply"></div>
<div style="left:-130px;top:-230px;width:900px;height:900px;background:radial-gradient(circle,#fff8,transparent 62%)"></div>
<img ${img('cut/tro36.png')} style="left:60px;top:14px;height:470px;filter:saturate(1.25) contrast(1.1) brightness(1.12) drop-shadow(0 14px 26px #0009)">
<img ${img('cut/kan26.png')} style="right:-70px;top:0;height:830px;filter:contrast(1.1) brightness(1.12) saturate(1.15) drop-shadow(-8px 6px 22px #000a)">
<div style="left:36px;top:404px;background:#111;color:#ffe600;font-size:76px;padding:6px 24px 12px">${small}</div>
<div style="left:26px;top:494px;font-size:218px;letter-spacing:-.02em;color:#fff;-webkit-text-stroke:24px #000;paint-order:stroke fill">${big}</div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
for(const[n,...a]of[['A','#1546ff','4TH?!','KANE: ONLY'],['B','#7a16ff','4TH?!','KANE: ONLY']]){await p.setContent(mk(...a));await p.waitForTimeout(600);await p.screenshot({path:`th/${n}.jpg`,type:'jpeg',quality:92})}await br.close();
