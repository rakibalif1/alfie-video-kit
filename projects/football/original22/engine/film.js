// joins the shots of spec.js into a film and answers seek(t)
const CAM=[],CARDS=[],CUTS=[];for(const k in SPEC){for(const c of SPEC[k].cam)CAM.push({t:at(c[0]),k:c[1],a:c.slice(2),sc:k});for(const c of SPEC[k].cards||[])CARDS.push(c)}
CAM.forEach((c,i)=>c.e=CAM[i+1]?CAM[i+1].t:TL.dur);for(const k in SPEC)if(k!='s0')CUTS.push(CAM.find(c=>c.sc==k).t);
const need=new Set(CAM.filter(c=>c.k=='p').map(c=>c.a[0]));let ready=null;
const load=async()=>{await Promise.all([...need].map(n=>new Promise(r=>{const i=PIC[n]=new Image();i.onload=r;i.onerror=()=>{console.log('MISSING',n);PIC[n]=mk(960,540,g=>{R(g,'#3a3460',0,0,960,540);g.fillStyle='#fff';g.font='60px sans-serif';g.fillText('PHOTO '+n,240,280)});r()};i.src='pics/'+n+'.jpg'})).concat(new Promise(r=>{LOGOI.onload=LOGOI.onerror=r;LOGOI.src='data:image/svg+xml;utf8,'+encodeURIComponent(LOGO.replace(/([\w-]+)=([^"'\s>\/]+)/g,'$1="$2"').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" '))})))};
function draw(t){const s=CAM.filter(c=>c.t<=t+1e-4).pop()||CAM[0];M.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,GW,GH);SH[s.k](t,cl((t-s.t)/(s.e-s.t)),s,s.a);curtain(t);cards(t);caps(t)}
window.seek=async t=>{if(!ready)ready=load();await ready;draw(t);return null};
