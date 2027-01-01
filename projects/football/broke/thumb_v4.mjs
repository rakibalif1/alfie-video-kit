// going broke, podium at night: number one in the middle, glowing. run in /home/user/go
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/football/kit/',b=f=>fs.readFileSync(f).toString('base64');
// block in perspective: top face + front face, light from above
const blk=(x,y,w,a,c,top,glow)=>`<svg style="left:0;top:0" width="1280" height="720"><defs><linearGradient id="g${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="t${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${top}"/></linearGradient></defs><g style="filter:drop-shadow(0 0 ${glow})"><path d="M${x+34} ${y-34}H${x+w-34}L${x+w} ${y}H${x}Z" fill="url(#t${x})"/><rect x="${x}" y="${y}" width="${w}" height="${740-y}" fill="url(#g${x})"/><rect x="${x}" y="${y}" width="${w}" height="5" fill="#fff" opacity=".75"/></g></svg>`;
const shield=(cx,y,h,f,st,extra='')=>`<svg viewBox="0 0 100 116" style="left:${cx-h*.431}px;top:${y}px;height:${h}px;width:${h*.862}px;overflow:visible;${extra}"><defs><linearGradient id="s${cx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/></linearGradient></defs><path d="M50 2C66 12 82 14 97 13V58C97 86 74 104 50 114C26 104 3 86 3 58V13C18 14 34 12 50 2Z" fill="url(#s${cx})" stroke="${st}" stroke-width="4"/></svg>`;
const n=(cx,y,s,t)=>`<div class=h style="left:${cx-200}px;width:400px;text-align:center;top:${y}px;font-size:${s}px">${t}</div>`;
const H=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b('/home/user/alfie-video-kit/projects/studio_kit/engine/ArchivoBlack.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:A;background:#000}div,img,svg{position:absolute;white-space:nowrap;line-height:1}.h{color:#fff;letter-spacing:-.025em;text-shadow:0 4px 4px #000c,0 10px 30px #000}</style>
<img src="data:image/jpeg;base64,${b('/home/user/che/raw/stm38.jpg')}" style="left:-40px;top:-30px;width:1360px;height:800px;object-fit:cover;filter:grayscale(.6) contrast(1.25) brightness(.8) blur(2.5px)">
<div style="inset:0;background:radial-gradient(ellipse 620px 520px at 640px 330px,#ff1a26aa,#a3000d66 50%,#0000 100%)"></div><div style="inset:0;background:linear-gradient(#000b,#0000 34%,#0000 60%,#000a)"></div>
<div style="left:390px;top:-40px;width:500px;height:480px;background:linear-gradient(#ffd9d000,#ff7a6a66);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);filter:blur(14px)"></div>
${blk(22,500,410,'#1f6fe8','#082a66','#6fb0ff','22px #000')}${blk(848,470,410,'#4a505c','#14171d','#9aa3b2','22px #000')}${blk(420,392,440,'#ff2531','#7c000b','#ff8a8a','46px #ff1a26')}
${shield(1053,246,212,['#2b2f38','#0b0d11'],'#7c8594')}
${shield(640,140,244,['#ff3b46','#8c000d'],'#fff','filter:drop-shadow(0 0 34px #ff2a36) drop-shadow(0 0 12px #fff8)')}
<div class=h style="left:440px;width:400px;text-align:center;top:160px;font-size:190px">?</div>
<img src="data:image/png;base64,${b('/home/user/chm/th2/b/chelsea.png')}" style="left:112px;top:240px;height:236px;filter:drop-shadow(0 0 14px #fff6) drop-shadow(0 14px 18px #000)">
${n(227,512,90,'3')}${n(640,424,210,'1')}${n(1053,484,90,'2')}
<div class=h style="left:18px;width:406px;text-align:center;top:610px;font-size:84px;color:#ffe11a">−£262M</div>
<div class=h style="left:0;width:1280px;text-align:center;top:14px;font-size:122px">WHO IS <span style="color:#ff3a45">WORSE?</span></div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(H);await p.waitForTimeout(400);await p.screenshot({path:'th/broke2.jpg',type:'jpeg',quality:92});await br.close();
