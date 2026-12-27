// football museum look: real photo full screen, a brass scale dial, green felt number wall, ivory specimen labels, five value tiles, tags on a string. Core helpers are the same as trial/engine/court.js
const W=1920,H=1080,CV=document.getElementById('c'),X=CV.getContext('2d'),IM={},USED=new Set(),BAD=[];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,out=x=>1-(1-cl(x))**3,io=x=>{x=cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},back=(x,s=1.7)=>{x=cl(x)-1;return x*x*((s+1)*x+s)+1},rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const LN=TL.lines,CLEAN=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
const at=r=>{if(typeof r=='number')return r;const m=/^(s\d+)\.(\d+)(?::([A-Za-z0-9]+)(?:\/(\d))?)?([+-][\d.]+)?$/.exec(r);if(!m)throw Error('bad ref '+r);const l=LN.filter(q=>q.scene==m[1])[+m[2]];if(!l)throw Error('no line '+r);let t=l.start;if(m[3]){const w=l.words.filter(q=>CLEAN(q[1]).startsWith(CLEAN(m[3])));if(!w.length){BAD.push(r)}else t=w[Math.min((+m[4]||1),w.length)-1][0]}return t+(+m[5]||0)};
const endOf=r=>{const m=/^(s\d+)\.(\d+)([+-][\d.]+)?$/.exec(r),l=LN.filter(q=>q.scene==m[1])[+m[2]];return l.end+(+m[3]||0)};
const SC=[],CUES=[],cue=(k,r,x=0)=>{CUES.push([k,at(r),x])},scene=(r,f,k)=>SC.push([at(r),f,r,k]),pr=(t,r,d=.4)=>cl((t-at(r))/d);
const RED='#D3122A',BLK='#121113',WHT='#FFFFFF',CRM='#f3eee2',YEL='#ffd23f';
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const GR=(()=>{const c=cvs(480,270),g=c.getContext('2d'),d=g.createImageData(480,270);for(let i=0;i<480*270;i++){const v=118+rnd(i)*20;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0);return c})();
const VG=(()=>{const c=cvs(W/4,H/4),g=c.getContext('2d'),q=g.createRadialGradient(240,130,130,240,135,300);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=q;g.fillRect(0,0,480,270);return c})();
const use=n=>{n=String(n);USED.add(n);return n};
function photo(n,v=[.5,.5,1],{dim=0,ctx=X,w=W,h=H}={}){const I=IM[n],a=I.width,b=I.height,s=Math.max(w/a,h/b)*Math.max(1,v[2]),pw=a*s,ph=b*s,x=cl(w/2-v[0]*pw,w-pw,0),y=cl(h/2-v[1]*ph,h-ph,0);ctx.drawImage(I,x,y,pw,ph);if(dim){ctx.fillStyle=`rgba(12,10,12,${dim})`;ctx.fillRect(0,0,w,h)}return[pw,ph,x,y]}
const go=(n,a,b,t,t0,t1,o)=>{const k=cl((t-t0)/(t1-t0)),e=k*k*(3-2*k)*.5+k*.5;return photo(n,[0,1,2].map(i=>mix(a[i],b[i],e)),o)};
const F=(f,z)=>X.font=z+'px '+f,TW=(s,f,z)=>{F(f,z);return X.measureText(s).width};
const rr=(x,y,w,h,r,c=X)=>{c.beginPath();c.roundRect(x,y,w,h,r)};

/* enamel station sign: for places and words */
function sign(t,r,s,x,y,z,{bg=RED,c='#fff',end,rot=0,f='B8',px=.55,from='up'}={}){const a=at(r),k=back(cl((t-a)/.32),1.5);if(t<a||end!=null&&t>at(end))return;const w=TW(s,f,z)+z*px*2,h=z*1.42;X.save();X.translate(x,y+(from=='up'?(1-k)*60:0));X.rotate(rot*Math.PI/180);X.globalAlpha=cl((t-a)/.12);X.scale(mix(.7,1,k),mix(.7,1,k));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=30;X.shadowOffsetY=10;X.fillStyle=bg;rr(-w/2,-h/2,w,h,z*.16);X.fill();X.shadowColor='transparent';X.strokeStyle=c;X.lineWidth=Math.max(3,z*.045);rr(-w/2+z*.11,-h/2+z*.11,w-z*.22,h-z*.22,z*.1);X.stroke();
 const g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.35,'rgba(255,255,255,.03)');g.addColorStop(1,'rgba(0,0,0,.16)');X.fillStyle=g;rr(-w/2,-h/2,w,h,z*.16);X.fill();X.fillStyle=c;F(f,z);X.textAlign='center';X.fillText(s,0,z*.35);X.restore()}
const blk=(t,r,s,x,y,z,o={})=>sign(t,r,s,x,y,z,{bg:BLK,...o}),wht=(t,r,s,x,y,z,o={})=>sign(t,r,s,x,y,z,{bg:WHT,c:BLK,...o});
/* red pen and handwriting */
function pen(t,r,P,{w=16,d=.42,c=RED,end}={}){const k=io(cl((t-at(r))/d));if(k<=0||end!=null&&t>at(end))return;let L=0;const D=[0];for(let i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);D.push(L)}X.save();X.lineCap=X.lineJoin='round';for(const[cc,ww]of[['rgba(255,255,255,.92)',w*1.8],[c,w]]){X.strokeStyle=cc;X.lineWidth=ww;X.beginPath();X.moveTo(...P[0]);for(let i=1;i<P.length;i++){if(D[i]<=L*k)X.lineTo(...P[i]);else{const q=(L*k-D[i-1])/(D[i]-D[i-1]);if(q>0)X.lineTo(mix(P[i-1][0],P[i][0],q),mix(P[i-1][1],P[i][1],q));break}}X.stroke()}X.restore()}
const ring=(x,y,a,b=a,o=.35)=>[...Array(41).keys()].map(i=>{const q=-2.3+i/40*(Math.PI*2+o),k=1+.05*Math.sin(q*1.5)+i*.0012;return[x+a*k*Math.cos(q),y+b*k*Math.sin(q)]});
function arrow(t,r,a,b,{h=60,w=16,c=RED,end}={}){const P=[...Array(15).keys()].map(i=>{const f=i/14;return[mix(a[0],b[0],f),mix(a[1],b[1],f)-h*4*f*(1-f)]});pen(t,r,P,{w,c,end});const g=Math.atan2(b[1]-P[12][1],b[0]-P[12][0]),R=w*3.4;for(const s of[-.55,.55])pen(t,at(r)+.38,[b,[b[0]-R*Math.cos(g+s),b[1]-R*Math.sin(g+s)]],{w,d:.1,c,end})}
const cross=(t,r,x,y,a,b=a*.8,w=30,o={})=>{pen(t,r,[[x-a,y-b],[x+a,y+b]],{w,d:.18,...o});pen(t,at(r)+.16,[[x+a,y-b],[x-a,y+b]],{w,d:.18,...o})};
function hand(t,r,s,x,y,z,{c=RED,rot=-3,o='#fff',end,al='center'}={}){const k=cl((t-at(r))/(.045*s.length+.12));if(k<=0||end!=null&&t>at(end))return;X.save();X.translate(x,y);X.rotate(rot*Math.PI/180);F('Ka',z);X.textAlign=al;X.lineJoin='round';const w=X.measureText(s).width,x0=al=='center'?-w/2:0;X.beginPath();X.rect(x0-z*.3,-z*1.2,(w+z*.6)*k,z*1.8);X.clip();X.lineWidth=z*.2;X.strokeStyle=o;X.strokeText(s,0,0);X.fillStyle=c;X.fillText(s,0,0);X.restore()}
/* a print pinned over the photo (small pictures, objects) */
function print(n,x,y,w,{rot=-2,r,t,v=[.5,.5,1],asp}={}){const I=IM[use(n)],k=r==null?1:out(pr(t,r,.35)),h=w*(asp||cl(I.height/I.width,.5,1.35));if(k<=0)return;X.save();X.translate(x,y+(1-k)*140);X.rotate((rot+(1-k)*5)*Math.PI/180);X.globalAlpha=cl(k*2);X.shadowColor='rgba(0,0,0,.65)';X.shadowBlur=44;X.shadowOffsetY=16;X.fillStyle='#fbf8ef';X.fillRect(-w/2-18,-h/2-18,w+36,h+36);X.shadowColor='transparent';X.beginPath();X.rect(-w/2,-h/2,w,h);X.clip();X.translate(-w/2,-h/2);photo(n,v,{w,h});X.restore()}
// number of the club, small, top left
let tag=function(n,k=1){X.save();X.translate(104,96);X.scale(back(k,2),back(k,2));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=18;X.fillStyle='#d2a044';X.beginPath();X.arc(0,0,64,0,7);X.fill();X.shadowColor='transparent';X.fillStyle='#123a2f';X.beginPath();X.arc(0,0,54,0,7);X.fill();X.fillStyle='#f6efdd';F('Al',56);X.textAlign='center';X.fillText(n,0,20);X.restore()}
const HW={},CLUBAT=[];let LASTN=0;
/* shot('ref','picture',from,to,draw): photo slowly moving, a short cross-fade in */
function shot(r,n,a=[.5,.5,1],b=[a[0],a[1],a[2]*1.07],f,o={}){use(n);const i=SC.length;scene(r,(t,u)=>{const t0=at(r),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1];if(u<.18&&p&&!o.cut){p[1](t,t-p[0],1);X.globalAlpha=cl(u/.18)}go(n,a,b,t,t0,t1+.2,{dim:o.dim||0});X.globalAlpha=1;X.globalAlpha=.75;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;if(f)f(t,u)},'photo')}
