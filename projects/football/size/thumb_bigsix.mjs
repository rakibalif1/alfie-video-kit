import fs from 'fs';import{createRequire}from'module';const{chromium}=createRequire('/')('playwright');
const K='/home/user/alfie-video-kit/projects/football/kit/fonts/',b=f=>fs.readFileSync(f).toString('base64');
const dim=n=>{const d=fs.readFileSync(`cut/${n}.png`);return[d.readUInt32BE(16),d.readUInt32BE(20)]};
// name, source head height, head centre x/y (fractions), label, colour
const P={saka:[111,.40,.08,'ARSENAL','#d0021b'],haal:[0,0,0,'MAN CITY','#3a93d6'],bruno:[483,.50,.15,'MAN UTD','#a80f1e'],vvd:[124,.46,.08,'LIVERPOOL','#c8102e'],palm:[97,.41,.067,'CHELSEA','#034694'],mad:[147,.65,.058,'SPURS','#132257']};
const [hw,hh]=dim('haal');P.haal[0]=+process.argv[2]*hh;P.haal[1]=+process.argv[3];P.haal[2]=+process.argv[4];
const css=`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b(K+'alfa.woff2')})}@font-face{font-family:B;src:url(data:font/woff2;base64,${b(K+'bc800.woff2')})}*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#111;font-family:A;color:#fff}.f{position:absolute;inset:0}.t{position:absolute;left:0;width:1280px;text-align:center;line-height:1;-webkit-text-stroke:22px #121113;paint-order:stroke fill;filter:drop-shadow(0 8px 0 rgba(0,0,0,.5))}.y{position:absolute;font-family:B;line-height:1;padding:10px 0 12px;text-align:center;border:4px solid #fff;box-shadow:0 8px 0 rgba(0,0,0,.45)}img{position:absolute;filter:drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 6px 16px rgba(0,0,0,.6))}</style>`;
const man=(n,cx,hy,head=132)=>{const[w,h]=dim(n),[s,fx,fy]=P[n],k=head/s;return`<img src="data:image/png;base64,${b(`cut/${n}.png`)}" style="left:${cx-fx*w*k}px;top:${hy-fy*h*k}px;height:${h*k}px">`};
const tag=(n,x,y,w,z)=>`<div class=y style="left:${x}px;top:${y}px;width:${w}px;font-size:${z}px;background:${P[n][4]}">${P[n][3]}</div>`;
const bg=`<div class=f style="background:repeating-conic-gradient(from 0deg at 50% 62%,#1d5fd0 0 9deg,#164db0 9deg 18deg)"></div>`;
const order=['saka','haal','mad','palm','vvd','bruno'];
const A=bg+order.map((n,i)=>man(n,112+i*211,318,142)).join('')+`<div class=f style="background:linear-gradient(0deg,#121113 0 112px,transparent 220px)"></div>`+order.map((n,i)=>tag(n,10+i*212,630,200,42)).join('')+`<div class=t style="top:24px;font-size:124px;color:#FFE14D">WHO'S BIGGEST?</div>`;
// podium: who stands on top?
const step=(x,y,w)=>`<div class=f style="left:${x}px;top:${y}px;width:${w}px;height:${720-y}px;right:auto;background:linear-gradient(#f4c430,#c99a12);border-top:8px solid #fff"></div>`;
const pod=[['bruno',640,235,150],['vvd',420,300,128],['saka',860,300,128],['haal',205,375,116],['palm',1070,375,116],['mad',70,440,100]];
const Bt=bg+`<div class=t style="top:14px;font-size:118px;color:#FFE14D">WHO'S BIGGEST?</div>`+pod.map(([n,cx,hy,h])=>man(n,cx,hy,h)).join('')+step(525,560,230)+step(300,600,225)+step(755,600,225)+step(90,640,210)+step(980,640,210)+pod.filter(p=>p[0]!='mad').map(([n,cx])=>tag(n,cx-100,646,200,40)).join('')+tag('mad',0,575,140,34)+`<div class=t style="left:525px;width:230px;top:552px;font-size:80px;color:#fff">?</div>`;
const br=await chromium.launch(),p=await br.newPage({viewport:{width:1280,height:720}});
for(const[k,h]of[['A_who_is_biggest',A]]){await p.setContent(css+h);await p.evaluate(()=>document.fonts.ready.then(()=>1));await p.waitForTimeout(400);await p.screenshot({path:k+'.jpg',type:'jpeg',quality:92})}await br.close();
