// usage: node clip_audit.js part_dir step
const {chromium}=require('playwright');
(async()=>{
const dir=process.argv[2], step=parseFloat(process.argv[3]||0.5);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+dir+'/index.html'); await p.waitForTimeout(2500);
const dur=await p.evaluate(()=>{const t=window.__timelines.main;t.pause();return t.duration()});
const out=[];
for(let t=0.3;t<dur;t+=step){
 const r=await p.evaluate((t)=>{
  window.__timelines.main.seek(t,false);
  const res=[];const bd=[...document.querySelectorAll('.board')].map(e=>e.getBoundingClientRect());window.__timelines.main.seek(t+0.15,false);const bd2=[...document.querySelectorAll('.board')].map(e=>e.getBoundingClientRect());window.__timelines.main.seek(t,false);let moving=false;bd.forEach((a,i)=>{if(Math.abs(a.x-bd2[i].x)>3||Math.abs(a.y-bd2[i].y)>3||Math.abs(a.width-bd2[i].width)>3)moving=true});if(moving)return res;
  const all=document.querySelectorAll('body *');
  for(const el of all){
    if(el.closest('#trk')||el.closest('.tracker')) continue;
    const tag=el.tagName; if(['SCRIPT','STYLE','DEFS','PATH','LINE','RECT','CIRCLE','G','POLYGON','TEXT','TSPAN'].includes(tag)) continue;
    let own=''; for(const n of el.childNodes) if(n.nodeType===3) own+=n.textContent.trim();
    const isMedia=(tag==='IMG'||tag==='VIDEO'||tag==='svg');
    if(!own) continue;
    const cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden') continue;
    let op=1,e=el,ok=true; while(e&&e!==document.body){ if(e.dataset&&e.dataset.start!==undefined&&e.dataset.duration!==undefined){const a=parseFloat(e.dataset.start),d=parseFloat(e.dataset.duration); if(t<a||t>=a+d){ok=false;break}}const c=getComputedStyle(e); op*=parseFloat(c.opacity); if(c.display==='none'){ok=false;break} e=e.parentElement}
    if(!ok||op<0.5) continue;
    const r=el.getBoundingClientRect(); if(r.width<12||r.height<12) continue;
    const W=1920,H=1080; const vis=Math.max(0,Math.min(r.right,W)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,H)-Math.max(r.top,0));
    const area=r.width*r.height; if(vis<=0) continue;
    const cut=Math.max(0,-r.left)+Math.max(0,r.right-W)+Math.max(0,-r.top)+Math.max(0,r.bottom-H);
    if(cut>10 && vis/area<0.97) res.push({txt:(own||tag).slice(0,24),id:el.id||el.className&&String(el.className).slice(0,20),cut:Math.round(cut),frac:+(vis/area).toFixed(2)});
  }
  return res;},t);
 if(r.length) out.push({t:+t.toFixed(2),n:r.length,items:r.slice(0,4)});
}
console.log(JSON.stringify({dur,flagged:out.length,out},null,0));
await b.close();})();
