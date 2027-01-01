// The Clubopedia mark, "the Little Devil" (owner's choice, Dec 25 2026): a football with small horns, its tail makes the C.
export const COL={red:'#D3122A',ink:'#121113',white:'#FFFFFF',chalk:'#F6F3EE'};
const P=(r,a)=>[500+r*Math.cos(a*Math.PI/180),500+r*Math.sin(a*Math.PI/180)];
export function ball(R,{f=COL.white,k=COL.ink,rot=-90,w=.085}={}){
 const p=(r,a)=>P(r*R,a+rot),pt=x=>x.map(v=>v.toFixed(1)).join(' ');const id='b'+Math.random().toString(36).slice(2,7);let s='';
 s+=`<polygon points="${[0,1,2,3,4].map(i=>pt(p(.37,i*72))).join(',')}" fill="${k}"/>`;
 for(let i=0;i<5;i++){const a=i*72;s+=`<line x1="${p(.3,a)[0]}" y1="${p(.3,a)[1]}" x2="${p(.72,a)[0]}" y2="${p(.72,a)[1]}" stroke="${k}" stroke-width="${w*R}"/>`;
  s+=`<polygon points="${[p(.70,a),p(.82,a+23),p(1.2,a+21),p(1.2,a-21),p(.82,a-23)].map(pt).join(',')}" fill="${k}"/>`;
  s+=`<line x1="${p(.82,a+21)[0]}" y1="${p(.82,a+21)[1]}" x2="${p(.82,a+51)[0]}" y2="${p(.82,a+51)[1]}" stroke="${k}" stroke-width="${w*R}"/>`}
 return `<clipPath id="${id}"><circle cx="500" cy="500" r="${R}"/></clipPath><circle cx="500" cy="500" r="${R}" fill="${f}"/><g clip-path="url(#${id})">${s}</g>`}
export function mark({c=COL.red,f=COL.white,k=COL.ink}={}){
 const R=352,a0=50,a1=316,n=240,o=[],q=[];
 for(let i=0;i<=n;i++){const u=i/n,a=a0+(a1-a0)*u,w=60-41*u**1.4;o.push(P(R+w,a));q.unshift(P(R-w,a))}
 const j=v=>v.map(p=>p.map(x=>x.toFixed(1)).join(' ')).join('L'),[ex,ey]=P(R,a0),[tx,ty]=P(R,a1);
 const horn=s=>`<path transform="translate(500 496) scale(${s} 1)" d="M46 -180 C52 -216 108 -212 112 -276 C164 -228 164 -156 126 -112 Z" fill="${c}"/>`;
 return `<path d="M${j(o)}L${j(q)}Z" fill="${c}"/><circle cx="${ex}" cy="${ey}" r="60" fill="${c}"/><path transform="translate(${tx} ${ty}) rotate(${a1+90-360+6})" d="M-12 -17 Q-22 -44 -14 -78 Q34 -32 116 0 Q34 32 -14 78 Q-22 44 -12 17Z" fill="${c}"/>`
  +horn(1)+horn(-1)+ball(202,{f,k})+`<circle cx="500" cy="500" r="198" fill="none" stroke="${f}" stroke-width="12"/>`}
