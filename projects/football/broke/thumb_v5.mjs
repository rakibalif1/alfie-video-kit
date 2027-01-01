// going broke: Blender podiums (kit/blender/podium.py -> pod.png) on a real night stadium. run in /home/user/go
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const b=f=>fs.readFileSync(f).toString('base64');
const fl=(x,y,s)=>`<div style="left:${x-s*2}px;top:${y-s*2}px;width:${s*4}px;height:${s*4}px;background:radial-gradient(circle,#fff 0,#ffd9d0cc 6%,#ff5a4a66 20%,#ff2a2a22 42%,#0000 68%);mix-blend-mode:screen"></div>`;
const bank=(x,y,r,k=1)=>`<div style="left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${k});width:0;height:0">${[...Array(18)].map((_,i)=>fl((i%6)*17-42,(i/6|0)*15-15,7)).join('')}${fl(0,0,58)}</div>`;
const H=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b('/home/user/alfie-video-kit/projects/football/kit/fonts/anton.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:A;background:#0a0102}div,img,span{white-space:nowrap}div,img{position:absolute}.t{color:#fff;top:-4px;width:1280px;text-align:center;font-size:146px;line-height:1.16;letter-spacing:.005em;filter:drop-shadow(0 5px 0 #0009) drop-shadow(0 12px 16px #000)}.g{background-clip:text;-webkit-background-clip:text;color:transparent}</style>
<img src="data:image/jpeg;base64,${b(process.argv[2]||'/home/user/che/raw/stm38.jpg')}" style="${process.argv[3]||'left:-430px;top:-30px;width:2200px'};filter:grayscale(.75) contrast(1.35) brightness(1.9) blur(2.2px)">
<div style="inset:0;background:#c8141c;mix-blend-mode:multiply"></div><div style="inset:0;background:radial-gradient(ellipse 560px 400px at 640px 330px,#ff1c2480,#a5000a33 60%,#0000)"></div><div style="inset:0;background:linear-gradient(#0009,#0000 40%)"></div>
${bank(120,205,-14,.95)}${bank(345,262,-5,.62)}${bank(935,262,5,.62)}${bank(1160,205,14,.95)}
<div style="left:-100px;top:430px;width:1480px;height:170px;background:radial-gradient(ellipse at 50% 60%,#ff5a5055,#0000 70%);filter:blur(18px)"></div>
<img src="data:image/png;base64,${b('pod.png')}" style="left:0;top:0;width:1280px;filter:contrast(1.06) saturate(1.1)">
<div style="left:440px;top:100px;width:400px;height:340px;background:radial-gradient(ellipse,#ff2030b0,#ff203040 45%,#0000 68%);mix-blend-mode:screen"></div>
<div style="inset:0;background:radial-gradient(ellipse 820px 520px at 50% 52%,#0000 62%,#000a)"></div>
<div class=t>WHO IS <span class=g style="background-image:linear-gradient(#fff36b 18%,#ffc400 55%,#ff8a00 88%)">WORSE?</span></div>
<div style="left:848px;width:410px;text-align:center;top:414px;font-size:90px;line-height:1.1;color:#fff;filter:drop-shadow(0 4px 0 #000) drop-shadow(0 0 7px #000) drop-shadow(0 8px 12px #000)">−£262M</div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(H);await p.waitForTimeout(500);await p.screenshot({path:'th/broke3.jpg',type:'jpeg',quality:93});await br.close();
