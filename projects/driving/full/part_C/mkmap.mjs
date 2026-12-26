import fs from "fs";
import { feature } from "/home/user/alfie-video-kit/vendor/js_libs/topojson-client/src/index.js";
const t = JSON.parse(fs.readFileSync("/home/user/alfie-video-kit/vendor/js_libs/world-atlas/countries-10m.json"));
const all = feature(t, t.objects.countries).features;
const by = (n)=>all.find(f=>f.properties.name===n);
const area=(ring)=>Math.abs(ring.reduce((s,p,i)=>{const q=ring[(i+1)%ring.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2;
function polys(f){return f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates}
function proj(box,W,H){const [x0,y0,x1,y1]=box;const k=Math.cos(54*Math.PI/180);const sx=W/((x1-x0)*k),sy=H/(y1-y0);const s=Math.min(sx,sy);const ox=(W-(x1-x0)*k*s)/2,oy=(H-(y1-y0)*s)/2;return p=>[(ox+(p[0]-x0)*k*s).toFixed(1),(oy+(y1-p[1])*s).toFixed(1)]}
const d=(poly,P)=>poly.map(r=>"M"+r.map(P).map(p=>p.join(",")).join("L")+"Z").join("");
// UK: GB = biggest polygon; NI = polygon with centroid lon<-5 and lat 54-55.5
const uk=polys(by("United Kingdom")).filter(p=>{const c=p[0][0];return c[1]>49&&c[1]<61.5&&c[0]>-9&&c[0]<2.5});
const info=uk.map(p=>({p,a:area(p[0]),c:p[0].reduce((s,q)=>[s[0]+q[0]/p[0].length,s[1]+q[1]/p[0].length],[0,0])}));
const gb=info.sort((a,b)=>b.a-a.a)[0];
const ni=info.find(i=>i.c[0]<-5.3&&i.c[1]>54&&i.c[1]<55.4&&i.a>0.5);
const ie=by("Ireland");
console.error("gb",gb.a,"ni",ni&&ni.a);
const W=900,H=1000,P=proj([-10.8,49.6,2.2,61],W,H);
const small=info.filter(i=>i!==gb&&i!==ni&&i.a>0.05&&i.c[0]>-8.2);
let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><g stroke="#14213D" stroke-width="3" stroke-linejoin="round">`;
for(const p of polys(ie))svg+=`<path d="${d(p,P)}" fill="#cfc8bb"/>`;
svg+=`<path d="${d(ni.p,P)}" fill="#9a9a9a"/>`;
svg+=`<path d="${d(gb.p,P)}" fill="#F2A541"/>`;
for(const s of small)svg+=`<path d="${d(s.p,P)}" fill="#F2A541"/>`;
svg+=`</g></svg>`;
fs.writeFileSync("src/map_gb.svg",svg);
// EU/EEA map
const eu=["Austria","Belgium","Bulgaria","Croatia","Cyprus","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Ireland","Italy","Latvia","Lithuania","Luxembourg","Malta","Netherlands","Poland","Portugal","Romania","Slovakia","Slovenia","Spain","Sweden","Iceland","Liechtenstein","Norway"];
const box=[-25,34,45,72],W2=1000,H2=800;const k2=Math.cos(52*Math.PI/180);
const s2=Math.min(W2/((box[2]-box[0])*k2),H2/(box[3]-box[1]));
const P2=p=>[((p[0]-box[0])*k2*s2).toFixed(1),((box[3]-p[1])*s2).toFixed(1)];
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W2} ${H2}"><g stroke="#14213D" stroke-width="1.5" stroke-linejoin="round">`;
for(const f of all){const nm=f.properties.name;const isEu=eu.includes(nm);
 const ps=polys(f).filter(p=>{const c=p[0][0];return c[0]>-30&&c[0]<60&&c[1]>30&&c[1]<75});
 for(const p of ps)s+=`<path d="${d(p,P2)}" fill="${isEu?"#3A6EA5":"#e6dfd0"}"/>`;}
s+=`</g></svg>`;fs.writeFileSync("src/map_eu.svg",s);
