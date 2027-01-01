// node thumbs_v3.mjs : three simpler pictures for the 22 originals film, one big idea "ONLY 6"
import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const T3='/home/user/thumbs31/',b=f=>fs.readFileSync(f).toString('base64'),img=f=>`data:image/${f.endsWith('png')?'png':'jpeg'};base64,${b(T3+f)}`;
const css=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b(T3+'Anton.woff2')})}*{margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#000;font-family:A}div,img{position:absolute}.t{white-space:nowrap;line-height:1;color:#fff;filter:drop-shadow(0 12px 8px #000c)}.t b{font-weight:400;color:#ffd21f}</style>`;
const bg=`<img src="${img('bg_mun.jpg')}" style="width:1280px;height:720px;object-fit:cover;filter:blur(4px) brightness(.55) saturate(.7)"><div style="inset:0;background:radial-gradient(ellipse at 50% 65%,#d0102099,#1a0306e6 75%)"></div>`;
const t=(s,x,y,z,w=1280)=>`<div class=t style="left:${x}px;top:${y}px;width:${w}px;text-align:center;font-size:${z}px">${s}</div>`;
const man=(n,cx,top,h)=>`<img src="${img('cut/'+n+'.png')}" style="left:${cx}px;top:${top}px;height:${h}px;transform:translateX(-50%);filter:contrast(1.12) saturate(1.05) brightness(1.08) drop-shadow(0 0 3px #fff) drop-shadow(0 0 30px #ff2a36aa)">`;
const crest=(n,cx,top,h)=>`<img src="${img(n+'.png')}" style="left:${cx}px;top:${top}px;height:${h}px;transform:translateX(-50%);filter:${n=='tot'?'drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff)':'drop-shadow(0 0 4px #fff9)'} drop-shadow(0 10px 14px #000)">`;
const C=['ars','che','eve','lfc','mu','tot'];
const T={
B_six_badges:bg+t('16 <b>FELL</b>',0,-14,262)+C.map((n,i)=>crest(n,250+(i%3)*330,300+Math.floor(i/3)*215,195)).join(''),
C_one_face:bg+man('bruno',960,55,800)+t('16 <b>FELL</b>',10,0,215,640)+C.map((n,i)=>crest(n,125+(i%3)*200,285+Math.floor(i/3)*215,180)).join('')};
fs.mkdirSync('/home/user/school/th3',{recursive:true});const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
for(const k in T){await p.setContent(css+T[k]);await p.evaluate(()=>document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode()))));await p.waitForTimeout(300);await p.screenshot({path:`/home/user/school/th3/${k}.jpg`,type:'jpeg',quality:92})}await br.close();
