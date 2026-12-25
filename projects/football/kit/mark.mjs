// The Clubopedia mark: a bold C (a book cover with page lines) holding a classic football.
export const COL={ink:'#13231C',orange:'#FF5B1F',chalk:'#FBF8F0',grass:'#1E7A4C'};
const P=(r,a)=>[500+r*Math.cos(a*Math.PI/180),500+r*Math.sin(a*Math.PI/180)];
const ring=(R,r,g0,g1,f)=>{const[a,b]=P(R,g0),[c,d]=P(R,360-g1),[e,h]=P(r,360-g1),[i,j]=P(r,g0);return `<path d="M${a} ${b}A${R} ${R} 0 1 1 ${c} ${d}L${e} ${h}A${r} ${r} 0 1 0 ${i} ${j}Z" fill="${f}"/>`};
export function ball(R,{f=COL.chalk,k=COL.ink,rot=-90,w=.085}={}){
 const p=(r,a)=>P(r*R,a+rot),pt=x=>x.map(v=>v.toFixed(1)).join(' ');const id='b'+Math.random().toString(36).slice(2,7);let s='';
 s+=`<polygon points="${[0,1,2,3,4].map(i=>pt(p(.37,i*72))).join(',')}" fill="${k}"/>`;
 for(let i=0;i<5;i++){const a=i*72;s+=`<line x1="${p(.3,a)[0]}" y1="${p(.3,a)[1]}" x2="${p(.72,a)[0]}" y2="${p(.72,a)[1]}" stroke="${k}" stroke-width="${w*R}"/>`;
  s+=`<polygon points="${[p(.70,a),p(.82,a+23),p(1.2,a+21),p(1.2,a-21),p(.82,a-23)].map(pt).join(',')}" fill="${k}"/>`;
  s+=`<line x1="${p(.82,a+21)[0]}" y1="${p(.82,a+21)[1]}" x2="${p(.82,a+51)[0]}" y2="${p(.82,a+51)[1]}" stroke="${k}" stroke-width="${w*R}"/>`}
 return `<clipPath id="${id}"><circle cx="500" cy="500" r="${R}"/></clipPath><circle cx="500" cy="500" r="${R}" fill="${f}"/><g clip-path="url(#${id})">${s}</g>`}
export function mark({c=COL.chalk,f=COL.chalk,k=COL.ink,pages=null,g=40}={}){
 let s=ring(405,238,g,g,c);
 if(pages)for(const r of [352,316,280])s+=(()=>{const[a,b]=P(r,g-2),[x,y]=P(r,168);return`<path d="M${a} ${b}A${r} ${r} 0 0 1 ${x} ${y}" fill="none" stroke="${pages}" stroke-width="13"/>`})();
 return s+ball(198,{f,k})}
