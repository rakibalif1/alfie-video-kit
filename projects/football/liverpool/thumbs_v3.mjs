// node thumbs_v3.mjs : Iraola sharp, an unknown player as a blurred shape, WHO'S MISSING?
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const b=f=>fs.readFileSync(f).toString('base64'),img=(f,s)=>`<img src="data:image/${f.endsWith('png')?'png':'jpeg'};base64,${b(f)}" style="${s}">`,T='/home/user/thumbs31/';
const H=`<style>@font-face{font-family:AN;src:url(data:font/woff2;base64,${b(T+'Anton.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#14040a}div,img{position:absolute}.t{white-space:nowrap;line-height:1;font-family:AN;color:#fff;filter:drop-shadow(0 10px 8px #000c)}</style>
${img('/home/user/che/raw/stm38.jpg','left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:blur(9px) grayscale(1) brightness(.55)')}<div style="left:0;top:0;width:1280px;height:720px;background:#b00a22;mix-blend-mode:multiply"></div>
<div style="left:650px;top:90px;width:640px;height:600px;background:radial-gradient(closest-side,#ff5a6a99,transparent)"></div>
${img(T+'cut/bruno.png','left:975px;top:150px;height:760px;transform:translateX(-50%);filter:brightness(0) blur(7px)')}
<div class=t style="left:915px;top:290px;font-size:250px;color:#FFD21F">?</div>
${img('/home/user/ron/tk3/photos/cut/ira1.png','left:330px;top:150px;height:800px;transform:translateX(-50%);filter:contrast(1.12) brightness(1.12) drop-shadow(0 0 3px #fff) drop-shadow(0 0 30px #ff2a36aa)')}
<div style="left:0;top:460px;width:1280px;height:260px;background:linear-gradient(transparent,#14040acc)"></div>
<div class=t style="left:0;width:1280px;text-align:center;top:-6px;font-size:184px">WHO'S <span style="color:#FFD21F">MISSING?</span></div>
${img(T+'lfc.png','left:34px;top:540px;height:150px;filter:drop-shadow(0 4px 14px #000)')}`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(H);await p.evaluate(()=>document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode()))));await p.waitForTimeout(300);await p.screenshot({path:'/home/user/lfc/whos_missing.jpg',type:'jpeg',quality:92});await br.close();
