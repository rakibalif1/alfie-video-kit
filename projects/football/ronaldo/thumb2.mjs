// three concepts for Messi v Ronaldo: 1 split, 2 anchor, 3 poster
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const b=f=>fs.readFileSync(f).toString('base64'),R='/home/user/ron/',M=R+'tk/cut/m26c.png',C=R+'tk3/photos/cut/ben.png',RM=R+'tk3/photos/cut/rm.png';
const img=(f,s)=>`<img src="data:image/${f.endsWith('png')?'png':'jpeg'};base64,${b(f)}" style="${s}">`;
const css=`@font-face{font-family:A;src:url(data:font/ttf;base64,${b(R+'full/page/f/Anton-Regular.ttf')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#05070d}div,img{position:absolute}.f{left:0;top:0;width:1280px;height:720px}.t{left:0;width:1280px;text-align:center;font-family:A;line-height:1.05;white-space:nowrap;letter-spacing:.01em;filter:drop-shadow(0 10px 6px #000c) drop-shadow(0 0 30px #000a)}.g{background:linear-gradient(#fff3b0,#ffcf2e 45%,#c98a00);-webkit-background-clip:text;color:transparent}.w{color:#fff}.r{color:#ff2a36}`;
// floodlight bank with bloom
const lamp=(x,y,c)=>`<div style="left:${x-260}px;top:${y-200}px;width:520px;height:400px;background:radial-gradient(closest-side,#fff 0,${c}cc 8%,${c}33 40%,transparent);mix-blend-mode:screen"></div>`;
// player: head centred on cx, top at y, width w; rim light in colour c
const man=(f,hx,cx,y,w,c,more='',css='')=>img(f,`left:${cx-hx*w}px;top:${y}px;width:${w}px;filter:contrast(1.13) saturate(1.08) drop-shadow(0 0 3px ${c}) drop-shadow(0 0 28px ${c}aa) ${more}${css}`);
const ring=R+'full/page/pics/o_ring.jpg',shade=`<div class=f style="background:linear-gradient(#000c 0,#0000 30%,#0000 72%,#000b)"></div>`;
const D={
a:`<div class=f style="background:linear-gradient(90deg,#0a4fb0,#061634 46%,#34060c 54%,#b0101c)"></div>${img(ring,'left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:blur(9px) grayscale(1) contrast(1.4);mix-blend-mode:soft-light')}${lamp(60,190,'#4db4ff')}${lamp(1220,190,'#ff4a4a')}
${man(M,.45,330,150,900,'#3aa8ff')}${man(C,.47,955,168,660,'#ff3038','brightness(1.12)',';-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%)')}${shade}<div style="left:637px;top:190px;width:6px;height:530px;background:linear-gradient(transparent,#fff 30%,#fff);box-shadow:0 0 30px 8px #fff8"></div><div class="t g" style="top:-4px;font-size:172px">STILL STANDING</div>`,
b:`${img(ring,'left:-40px;top:-20px;width:1360px;height:760px;object-fit:cover;filter:blur(7px) brightness(.5) saturate(.8)')}${lamp(140,150,'#9db8ff')}${lamp(1180,130,'#ffffff')}
${man(M,.45,300,215,640,'#4a6a9a','blur(6px) brightness(.5)')}${man(RM,.49,895,150,900,'#ff3038')}${shade}<div class="t w" style="top:-6px;font-size:184px">NOT <span class=r>FINISHED</span></div>`,
c:`${img(ring,'left:0;top:0;width:1280px;height:720px;object-fit:cover;filter:blur(3px) brightness(.8) contrast(1.15)')}<div class=f style="background:radial-gradient(ellipse at 50% 55%,#0000 30%,#000d)"></div>${lamp(40,60,'#ffd27a')}${lamp(1240,60,'#ffd27a')}
${man(M,.45,235,215,760,'#3aa8ff')}${man(C,.47,1045,215,570,'#ff3038','brightness(1.12)',';-webkit-mask-image:linear-gradient(90deg,#0000,#000 14%)')}${shade}<div class="t" style="top:-2px;font-size:184px"><span class=w>NO </span><span class=g>KNOCKOUT</span></div>`};
const br=await chromium.launch();for(const k in D){const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.setContent(`<style>${css}</style>`+D[k]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);await p.screenshot({path:k+'.jpg',type:'jpeg',quality:93});await p.close();}await br.close();
