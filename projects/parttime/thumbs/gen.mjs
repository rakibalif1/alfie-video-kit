import fs from 'node:fs';
import { fig, FIGCSS } from '/home/user/graduate18/video/scenes/common/figs2.mjs';
const face=(h,f)=>h.replace(/(id="[^"]+")/,'$1 data-f="'+f+'"');
const F=(id,who,x,y,s,flip,f)=>fig(id,who,x,y,s,flip).replace('class="fig"','class="fig" data-f="'+f+'"');
const cal=(l,t,w,h,rot,crosses,circle,o={})=>{
 let cells='';const cw=(w-24)/7,ch=(h-24-70)/4;const st=o.start||1;
 for(let i=0;i<28;i++){const cx=12+(i%7)*cw,cy=82+Math.floor(i/7)*ch;
  cells+=`<div class="cc" style="left:${cx}px;top:${cy}px;width:${cw}px;height:${ch}px;font-size:${ch*.42}px">${st+i}</div>`;
  if(crosses&&i>=crosses[0]&&i<=crosses[1])cells+=`<svg style="position:absolute;left:${cx}px;top:${cy}px" width="${cw}" height="${ch}" viewBox="0 0 40 40"><path d="M5 5 L35 35 M35 5 L5 35" stroke="#D1495B" stroke-width="6" stroke-linecap="round"/></svg>`;}
 const cx=12+6*cw,cy=82+3*ch;
 const circ=circle?`<div style="position:absolute;left:${cx-cw*.45}px;top:${cy-ch*.3}px;width:${cw*1.9}px;height:${ch*1.6}px;border:14px solid #D1495B;border-radius:50%;transform:rotate(-8deg)"></div>`:'';
 return `<div class="cal" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="ch" style="background:${o.hc||'#D1495B'}">${o.label||'DECEMBER'}</div>${cells}${circ}</div>`;};
const bg=(dark)=>`<div class="bg" style="background-image:url(sky_dusk.jpg)"></div><div class="bg" style="background-image:url(far_dusk.png)"></div><div class="bg" style="background-image:url(near_dusk.png)"></div><div class="bg" style="background-image:url(ground_dusk.png)"></div><div class="bg" style="background:linear-gradient(90deg,rgba(20,33,61,${dark}),rgba(20,33,61,.15) 70%)"></div>`;
const T=(txt,l,t,fs,col='#F4EDE1',rot=0)=>`<div class="t" style="left:${l}px;top:${t}px;font-size:${fs}px;color:${col};transform:rotate(${rot}deg)">${txt}</div>`;
const V={
A:`${bg(.62)}${T('£254',20,0,330,'#F4EDE1')}${T('£360',640,0,330,'#F2A541')}
<div class="pill" style="left:60px;top:340px;background:#F4EDE1;color:#14213D;transform:rotate(-3deg)">AT £12.71/HOUR</div><div class="pill" style="left:720px;top:340px;background:#F2A541;color:#14213D;transform:rotate(3deg)">AT £18/HOUR</div>
<div class="pill" style="left:20px;top:600px;background:#D1495B;color:#F4EDE1;font-size:62px;transform:rotate(-2deg)">SAME 20 HOURS</div>${F('a','alif',480,285,.66,false,'fS')}`,
B:`${bg(.7)}${T('HIGH-PAYING',30,10,200,'#F4EDE1')}${T('STUDENT JOBS',30,190,150,'#F2A541')}
<div class="tapeR" style="left:-40px;top:430px;width:900px;transform:rotate(-5deg);height:96px;font:68px B;color:#14213D;line-height:96px;letter-spacing:8px;text-align:center;white-space:nowrap;background:#F2A541;border:6px solid #14213D">NOT ALLOWED  NOT ALLOWED</div>
<div class="pill" style="left:40px;top:560px;background:#D1495B;color:#F4EDE1;font-size:54px;transform:rotate(-2deg)">SELF-EMPLOYED?</div>${F('s','sam',930,290,.68,false,'fS')}`,
C:`${bg(.7)}${T('£20/HOUR?',30,0,260,'#F4EDE1')}<svg style="position:absolute;left:20px;top:10px" width="1000" height="260" viewBox="0 0 1000 260"><path d="M20 20 L980 240 M980 20 L20 240" stroke="#D1495B" stroke-width="14" opacity=".9" stroke-linecap="round"/></svg>
${T('ONLY 1 IN 10',30,280,170,'#F2A541')}<div class="pill" style="left:40px;top:520px;background:#F4EDE1;color:#14213D;font-size:48px;transform:rotate(-2deg)">OFFICIAL ONS DATA</div>${F('a','alif',860,300,.62,false,'fT')}`};
const k=process.argv[2];
fs.writeFileSync('t.html',`<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(Bangers-Regular.ttf)}@font-face{font-family:K;src:url(baloo.ttf);font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:#14213D;font-family:K;position:relative}
.bg{position:absolute;inset:0;background-size:cover;background-position:center;width:1280px;height:720px}
.t{position:absolute;font-family:B;line-height:.9;-webkit-text-stroke:14px #14213D;paint-order:stroke fill;text-shadow:10px 10px 0 #14213D;letter-spacing:2px;white-space:nowrap}
.pill{position:absolute;font-weight:800;padding:6px 26px;border:7px solid #14213D;border-radius:16px;box-shadow:8px 8px 0 #14213D;font-size:50px;white-space:nowrap}
.cal{position:absolute;background:#F4EDE1;border:10px solid #14213D;box-shadow:12px 12px 0 #14213D;border-radius:10px}
.ch{position:absolute;left:0;right:0;top:0;height:66px;background:#D1495B;color:#F4EDE1;font:48px B;text-align:center;line-height:66px;letter-spacing:4px}
.cc{position:absolute;border:3px solid #14213D33;font:700 28px K;color:#14213D;text-align:center;display:flex;align-items:center;justify-content:center}
.tapeR{position:absolute;height:70px;background:repeating-linear-gradient(135deg,#D1495B 0 40px,#F4EDE1 40px 80px);border:6px solid #14213D;transform:rotate(-6deg)}
.tapeR{height:46px}
${FIGCSS}.fig{opacity:1!important}.fig .face{opacity:0}
</style></head><body>${V[k]}<script>
document.querySelectorAll('.fig').forEach(e=>{e.querySelectorAll('.face').forEach(x=>x.style.opacity=0);e.querySelector('.'+e.dataset.f).style.opacity=1;});
document.fonts.ready.then(()=>setTimeout(()=>window.DONE=1,300));</script></body></html>`);
