// Man City, 3 January: a page of the judgment, yellow marker, big badge, Donnarumma in his suit
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');const b=f=>fs.readFileSync(f).toString('base64'),img=f=>`data:image/png;base64,${b(f)}`,AL=b('/home/user/alfie-video-kit/projects/football/kit/fonts/alfa.woff2');
let ln='';for(let i=0;i<19;i++)ln+=`<div style="position:absolute;left:30px;top:${22+i*38}px;width:${[1180,1220,1130,1200,760][i%5]}px;height:9px;background:#8d8570;opacity:.3"></div>`;
const T={cit_A:`<style>@font-face{font-family:AL;src:url(data:font/woff2;base64,${AL})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#f5eedb}div,img{position:absolute}.t{font-family:AL;white-space:nowrap;line-height:1}</style>${ln}
<div style="left:-20px;top:300px;width:800px;height:220px;background:#ffe600;transform:rotate(-2deg);border-radius:14px 40px 10px 50px"></div>
<img src="${img('mci.png')}" style="left:30px;top:8px;height:285px;filter:drop-shadow(0 8px 14px #0006)">
<div class=t style="left:330px;top:40px;font-size:112px;color:#111">LAST<br>PLACE</div>
<div class=t style="left:18px;top:262px;font-size:262px;color:#c4001a;letter-spacing:-.03em">−60?</div>
<div style="left:0;top:548px;width:1280px;height:172px;background:#111"></div>
<img src="${img('cut/don.png')}" style="left:660px;top:6px;width:700px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%);filter:contrast(1.1) brightness(1.18) saturate(1.05) drop-shadow(0 0 0 #fff) drop-shadow(0 6px 22px #0008)">
<div class=t style="left:26px;top:582px;font-size:90px;color:#ffe600">BY FEBRUARY?</div>`};
const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});for(const k in T){await pg.setContent(T[k]);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);await pg.screenshot({path:k+'.jpg',type:'jpeg',quality:90})}await br.close();
