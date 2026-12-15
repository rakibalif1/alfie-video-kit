// node solve.js part_dir ; reads cams.json, writes cam_over.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const dir=process.argv[2];
const cams=JSON.parse(fs.readFileSync(dir+'/cams.json')).cams;
const ovp=dir+'/cam_over.json'; const ov=fs.existsSync(ovp)?JSON.parse(fs.readFileSync(ovp)):{};
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+dir+'/index.html'); await p.waitForTimeout(2500);
await p.evaluate(()=>{window.__timelines.main.pause();return 1});
let changed=0;
for(let i=0;i<cams.length;i++){
  console.error('cam',i,Date.now()%1000000);const c=cams[i]; if(c.t<=0.01&&c.dur===undefined) continue;
  const nxt=cams.slice(i+1).find(x=>x.id===c.id);
  const boardEnd=await p.evaluate((id)=>{const e=document.getElementById(id).closest('.clip');return parseFloat(e.dataset.start)+parseFloat(e.dataset.duration)},c.id);
  const hEnd=Math.min(nxt?nxt.t-0.05:boardEnd-0.05, boardEnd-0.05);
  const hStart=c.t+c.dur+0.15; if(hEnd<=hStart) continue;
  const r=await p.evaluate(([t,id])=>{
    window.__timelines.main.seek(t,false);
    const bd=document.getElementById(id); const br=bd.getBoundingClientRect(); const s=br.width/bd.offsetWidth;
    const W=1920,H=1080; const out=[];
    bd.querySelectorAll('*').forEach(el=>{
      if(el.closest('#trk')) return;
      const tag=el.tagName; if(['SCRIPT','STYLE','DEFS','PATH','LINE','RECT','CIRCLE','G','POLYGON','TEXT','TSPAN','svg'].includes(tag)) return;
      let own=''; for(const n of el.childNodes) if(n.nodeType===3) own+=n.textContent.trim();
      const isImg=tag==='IMG'&&!/^sh/.test(el.id||''); if(!own&&!isImg) return;
      let op=1,e=el; while(e&&e!==document.body){const cs=getComputedStyle(e);op*=parseFloat(cs.opacity); if(cs.display==='none'){op=0;break} e=e.parentElement}
      if(op<0.5) return;
      const q=el.getBoundingClientRect(); if(q.width<14||q.height<14) return;
      const vis=Math.max(0,Math.min(q.right,W)-Math.max(q.left,0))*Math.max(0,Math.min(q.bottom,H)-Math.max(q.top,0));
      const area=q.width*q.height; const cx=q.x+q.width/2, cy=q.y+q.height/2;
      const inside=cx>0&&cx<W&&cy>0&&cy<H;
      if(vis/area<0.3&&!inside) return;
      if(area>0.6*W*H) return;
      out.push([(q.left-br.left)/s,(q.top-br.top)/s,(q.right-br.left)/s,(q.bottom-br.top)/s]);
    });
    return out;},[hEnd,c.id]);
  if(!r.length) continue;
  const x0=Math.min(...r.map(a=>a[0])),y0=Math.min(...r.map(a=>a[1])),x1=Math.max(...r.map(a=>a[2])),y1=Math.max(...r.map(a=>a[3]));
  const uw=x1-x0, uh=y1-y0; const ucx=(x0+x1)/2, ucy=(y0+y1)/2;
  const availW=1920-2*110, availH=1080-2*100;
  let sc=Math.min(c.sc, 0.97*Math.min(availW/uw, availH/uh)); sc=Math.max(sc,0.55);
  // keep tween's anchor convention: screen anchor (850,590); want union centre at (960,500)
  const ncx=ucx-(960-850)/sc, ncy=ucy-(500-590)/sc;
  const moved=Math.hypot(ncx-c.cx,ncy-c.cy)*sc, dsc=Math.abs(sc-c.sc)/c.sc;
  if(moved>40||dsc>0.04){ ov[c.key]=[+ncx.toFixed(1),+ncy.toFixed(1),+sc.toFixed(3)]; changed++; }
}
fs.writeFileSync(ovp,JSON.stringify(ov,null,1)); console.log('changed',changed,'of',cams.length);
await b.close();})();
