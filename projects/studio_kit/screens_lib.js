// shared helpers for drawn screens: card on a blurred kit photo. Keep text between y 215 and 580.
const {chromium}=require('playwright');const fs=require('fs');const O=__dirname+'/photos/';
const C={G:'#2a9d8f',X:'#d1495b',N:'#14213d',Y:'#f2a541',B:'#3a6ea5'};
const page=h=>`<body style="margin:0;font-family:Arial,Helvetica,sans-serif;color:${C.N}"><div style="position:relative;width:1280px;height:720px;overflow:hidden"><img src="@BG@" style="position:absolute;left:-40px;top:-40px;width:1360px;height:800px;object-fit:cover;filter:blur(13px) saturate(1.2) brightness(.8)"><div style="position:absolute;inset:0">${h}</div></div>`;
const card=(t,b,c=C.N,w=620,top=232)=>page(`<div style="width:${w}px;margin:0 auto;position:relative;top:${top}px;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 14px 40px #0006"><div style="background:${c};color:#fff;font-size:29px;font-weight:700;padding:12px;text-align:center">${t}</div><div style="padding:14px 28px 18px;font-size:27px">${b}</div></div>`);
const row=(a,b,c=C.N,hl)=>`<div style="display:flex;justify-content:space-between;line-height:50px;border-bottom:2px solid #e4e8ee;${hl?'background:#fbe3bf;margin:0 -12px;padding:0 12px;border-radius:8px':''}"><span>${a}</span><b style="color:${c}">${b}</b></div>`;
const tag=(x,y,l1,l2,c=C.N,w=330)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#fff;border-left:12px solid ${c};border-radius:14px;padding:16px 20px;box-shadow:0 10px 26px #0005;box-sizing:border-box"><div style="font-size:42px;font-weight:700;color:${c};line-height:46px">${l1}</div><div style="font-size:25px;line-height:31px;margin-top:4px">${l2}</div></div>`;
// S = {name:[html, background photo]}
async function draw(S){const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});const only=process.argv.slice(2),F=O+'CREDITS.txt';let cr=fs.readFileSync(F,'utf8');
 for(const k in S){if(only.length&&!only.includes(k))continue;const im='data:image/jpeg;base64,'+fs.readFileSync(O+S[k][1]+'.jpg').toString('base64');await p.setContent(S[k][0].replace('@BG@',im));await p.screenshot({path:O+k+'.jpg',type:'jpeg',quality:92});if(!cr.includes('\n'+k+' |'))cr+=`${k} | drawn by studio_kit | own work | studio_kit | -\n`}
 fs.writeFileSync(F,cr);await b.close()}
module.exports={C,page,card,row,tag,draw};
