// going broke, new thumbnail 1 Jan 2027: stairs 3-2-1, number one hidden. run in /home/user/go
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/football/kit/',b=f=>fs.readFileSync(f).toString('base64');
const box=(x,y,w,c,n,ny)=>`<div style="left:${x}px;top:${y}px;width:${w}px;height:${740-y}px;background:${c};border:8px solid #000;box-sizing:border-box;box-shadow:0 0 40px #000b"></div><div class=w style="left:${x}px;width:${w}px;text-align:center;top:${ny}px;font-size:124px">${n}</div>`;
const q=(x,y,s,c)=>`<div class=w style="left:${x-300}px;width:600px;text-align:center;top:${y}px;font-size:${s}px;color:${c}">?</div>`;
const H=`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b(K+'fonts/alfa.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:B;background:#000}div,img{position:absolute;white-space:nowrap;line-height:1}.w{color:#fff;-webkit-text-stroke:22px #000;paint-order:stroke fill;letter-spacing:-.02em}</style>
<img src="data:image/jpeg;base64,${b('/home/user/thumbs31/v2/bg_coins.jpg')}" style="left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:grayscale(1) contrast(1.2) brightness(1.25) blur(2px)"><div style="left:0;top:0;width:1280px;height:720px;background:#18c94f;mix-blend-mode:multiply"></div>
${box(20,486,404,'#1463d8','3',500)}${box(438,424,404,'#30343c','2',446)}${box(856,344,404,'#e01020','1',362)}
<img src="data:image/png;base64,${b('/home/user/chm/th2/b/chelsea.png')}" style="left:84px;top:192px;height:280px;filter:drop-shadow(0 0 5px #fff) drop-shadow(0 12px 16px #000a)">
${q(640,188,240,'#fff')}${q(1058,134,220,'#ffe600')}
<div class=w style="left:0;width:1280px;text-align:center;top:16px;font-size:112px">WHO GOES <span style="color:#ffe600">BROKE?</span></div>
<div class=w style="left:20px;top:632px;width:404px;text-align:center;font-size:80px;color:#ffe600;-webkit-text-stroke-width:14px">−£262M</div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(H);await p.waitForTimeout(400);await p.screenshot({path:'th/broke.jpg',type:'jpeg',quality:92});await br.close();
