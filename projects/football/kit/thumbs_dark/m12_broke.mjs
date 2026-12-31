import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/football/kit/',b=f=>fs.readFileSync(f).toString('base64');
const img=f=>`src="data:image/${f.endsWith('png')?'png':'jpeg'};base64,${b(f)}"`;
const h=`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b(K+'fonts/alfa.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#ff7a00;font-family:B}div,img{position:absolute;white-space:nowrap;line-height:1}</style>
<img ${img('bg_n2.jpg')} style="left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:blur(5px) grayscale(1) contrast(1.3) brightness(1.7)"><div style="left:0;top:0;width:1280px;height:720px;background:#ff7a00;mix-blend-mode:multiply"></div>
<img ${img('che.png')} style="left:36px;top:26px;height:340px;filter:drop-shadow(0 10px 16px #0007)">
<img ${img('cut/rog.png')} style="right:-175px;top:8px;height:960px;-webkit-mask-image:linear-gradient(90deg,transparent 2%,#000 16%);filter:contrast(1.1) brightness(1.12) saturate(1.1) drop-shadow(-6px 6px 20px #0009)">
<div style="left:26px;top:392px;font-size:186px;letter-spacing:-.03em;color:#fff;-webkit-text-stroke:20px #000;paint-order:stroke fill">−£262M</div>
<div style="left:36px;top:594px;background:#111;color:#ffe600;font-size:78px;padding:12px 24px 18px">IN ONE YEAR</div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(h);await p.waitForTimeout(700);await p.screenshot({path:'brk_D.jpg',type:'jpeg',quality:90});await br.close();
