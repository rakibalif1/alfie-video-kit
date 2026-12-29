// the alarm room. Uses the drawing tools of mistakes/engine/shop.js (loaded first): at(), sign(), cross(), print() ...
// line(scene, line, club, {word:'picture'}, labels, {rum:'OUTLET'}): pictures named at a word come at that word, the gaps are filled from POOL[club], about one new picture every STEP seconds.
const STEP=1.55,FIL={},SHORT=[],SEEN=new Set();
const next=c=>{const q=POOL[c]||[];while(q.length){const k=q.shift();if(!SEEN.has(k)&&k in P){SEEN.add(k);return k}}if(c!='x'){SHORT.push(c);return null}const b=Object.keys(POOL).filter(z=>z!='x').sort((a,b)=>left(b)-left(a))[0];return left(b)?next(b):(SHORT.push(c),null)},left=c=>POOL[c].filter(k=>!SEEN.has(k)&&k in P).length;
const view=k=>k in V?V[k][0]:[.5,.4,1];
/* one picture: slow move, and a jump closer half way through when it stays longer */
const MOV=[[1,1.12,0,0],[1.14,1.02,0,0],[1.1,1.1,-.035,.035],[1.1,1.1,.035,-.035],[1.02,1.16,0,-.02]];
function pic(k,u,d,i,ctx=X,w=W,h=H){const v=view(k),m=MOV[i%5];let e=cl(u/d),z=mix(m[0],m[1],e);if(d>1.75&&u>d*.52)z*=1.2;photo(k,[v[0]+mix(m[2],m[3],e)*(m[0]==1.1),v[1],v[2]*z],{ctx,w,h})}
/* transitions: f draws the new picture, g the old one, k 0..1 */
const blurX=(f,k,n=5,s=190)=>{for(let j=0;j<n;j++){X.globalAlpha=1/(j+1);X.save();X.translate((j-(n-1)/2)*s/n*(1-k),0);f();X.restore()}X.globalAlpha=1};
const TR={
 whip:(f,g,k)=>{const e=out(k);X.save();X.translate(-W*e,0);blurX(g,e,4,260);X.restore();X.save();X.translate(W*(1-e),0);blurX(f,e,4,260);X.restore()},
 up:(f,g,k)=>{const e=out(k);X.save();X.translate(0,-H*e);g();X.restore();X.save();X.translate(0,H*(1-e));f();X.restore()},
 punch:(f,g,k)=>{const s=mix(1.5,1,out(k));g();X.globalAlpha=cl(k*2.4);X.save();X.translate(W/2,H/2);X.scale(s,s);X.translate(-W/2,-H/2);f();X.restore();X.globalAlpha=1},
 flash:(f,g,k)=>{k<.3?g():f();X.fillStyle=`rgba(255,255,255,${(k<.3?k/.3:1-(k-.3)/.7)*.85})`;X.fillRect(0,0,W,H)},
 alarm:(f,g,k)=>{k<.35?g():f();X.fillStyle=`rgba(225,14,36,${(k<.35?k/.35:1-(k-.35)/.65)*.92})`;X.fillRect(0,0,W,H)},
 door:(f,g,k)=>{const e=out(k);f();for(const s of[0,1]){X.save();X.beginPath();X.rect(s*W/2,0,W/2,H);X.clip();X.translate((s?1:-1)*W/2*e,0);X.beginPath();X.rect(s*W/2,0,W/2,H);X.clip();g();X.restore()}},
 slant:(f,g,k)=>{const e=out(k);g();X.save();X.beginPath();const x=-420+(W+840)*e;X.moveTo(-10,-10);X.lineTo(x+210,-10);X.lineTo(x-210,H+10);X.lineTo(-10,H+10);X.clip();f();X.restore();if(e<1){X.strokeStyle=RED;X.lineWidth=26;X.beginPath();X.moveTo(x+210,-10);X.lineTo(x-210,H+10);X.stroke()}},
 blinds:(f,g,k)=>{g();X.save();X.beginPath();for(let i=0;i<9;i++)X.rect(0,i*H/9,W*out(cl(k*1.7-i*.08)),H/9+1);X.clip();f();X.restore()},
 iris:(f,g,k)=>{g();X.save();X.beginPath();X.arc(W/2,H/2,1120*out(k),0,7);X.clip();f();X.restore()},
 cut:(f)=>f()};
const TN=['whip','cut','punch','slant','cut','up','flash','cut','blinds','door','cut','iris'];let NS=0;
function add(t0,k,o={}){const n=NS++;use(k);SC.push([t0,(t,u,plain)=>{const i=SC.findIndex(q=>q[5]===n),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1],d=t1-t0,f=()=>pic(k,t-t0,d,n);
  const tr=o.tr||TN[n%TN.length],L=.24;if(!plain&&p&&u<L&&TR[tr]!=TR.cut)TR[tr](f,()=>p[1](t,t-p[0],1),u/L);else f();
  if(!plain){X.globalAlpha=.55;X.drawImage(VG,0,0,W,H);X.globalAlpha=1}},'t'+t0.toFixed(1),k,n,n]);if(!o.quiet)CUES.push(['cut',t0,n%3])}
const LAYERS=[],MULTI=[];const over=(a,b,f)=>LAYERS.push([a,b,f]);
/* two or three pictures at once (kept for lists and pairs) */
function multi(t0,t1,K){K=K.filter(k=>k in P);K.forEach(k=>{use(k);SEEN.add(k)});MULTI.push([t0,t1,K]);over(t0,t1,t=>{const n=K.length,w=W/n;K.forEach((k,i)=>{const e=out((t-t0-i*.12)/.3);if(e<=0)return;X.save();X.beginPath();X.rect(i*w,0,w,H);X.clip();X.translate(i*w,(i%2?-1:1)*H*(1-e));pic(k,t-t0,t1-t0,i,X,w,H);X.restore();if(i){X.fillStyle=RED;X.fillRect(i*w-7,0,14,H)}})});K.forEach((k,i)=>CUES.push(['cut',t0+i*.12,1]))}
/* ---- bells ---- */
const BN=['LOST MONEY','LOSING HABIT','WAGES','OWES MORE THAN IT OWNS','DEEP HOLE'];
function bell(x,y,s,on,t,ring){X.save();X.translate(x,y);if(ring>0)X.rotate(Math.sin(t*46)*.16*ring);X.scale(s,s);if(on){X.shadowColor='rgba(255,40,50,.95)';X.shadowBlur=36+16*Math.sin(t*9)}
 const g=X.createRadialGradient(-16,-18,6,0,0,54);on?(g.addColorStop(0,'#ff9a8d'),g.addColorStop(.45,'#ee1c2e'),g.addColorStop(1,'#8d0514')):(g.addColorStop(0,'#77757a'),g.addColorStop(1,'#333236'));X.fillStyle=g;X.beginPath();X.arc(0,0,50,0,7);X.fill();X.shadowColor='transparent';X.strokeStyle=on?'#ffd9d2':'#5a595e';X.lineWidth=5;X.beginPath();X.arc(0,0,33,0,7);X.stroke();X.fillStyle=on?'#fff':'#5a595e';X.beginPath();X.arc(0,0,10,0,7);X.fill();X.restore()}
const CLUBS=[];
/* small panel, top right, for the whole club */
function panel(t,c){const k=out((t-c.t0-.1)/.35);if(k<=0||t>c.t1)return;const r=t-c.tb,x=1392,y=36-(1-k)*170;X.save();X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=24;X.fillStyle='rgba(18,16,19,.93)';rr(x,y,492,118,18);X.fill();X.restore();
 for(let i=0;i<5;i++){const on=c.b[i]&&r>i*.13;bell(x+60+i*93,y+59,.74,on,t,on?cl(1-(r-i*.13)/.7):0)}}
/* club card at the start of a club: big number, name */
function card2(t,c){const a=c.t0+.05,b=c.te;if(t<a||t>b)return;const k=back(cl((t-a)/.32),1.4),o=cl((b-t)/.15);shade(520,.95);X.save();X.globalAlpha=Math.min(cl((t-a)/.1),o);X.translate(0,(1-k)*120);X.fillStyle=RED;rr(84,700,c.n>9?300:220,290,22);X.fill();X.fillStyle='#fff';F('Al',c.n>9?200:230);X.textAlign='center';X.fillText(c.n,84+(c.n>9?150:110),925);let z=215;const x=c.n>9?430:350;while(TW(c.name,'B8',z)>W-x-80)z-=4;F('B8',z);X.textAlign='left';X.fillText(c.name,x,868);X.restore();
 const r=t-c.tb;if(r>0){const n=c.b.filter(Boolean).length,s=n?n+(n>1?' BELLS':' BELL'):'NO BELLS';sign(t,c.tb,s,x+(TW(s,'B8',88)+80)/2,952,88,{bg:n?RED:'#1d8f4e',c:'#fff'})}}
function club2(i,n,name,b,word){const s='s'+i,c={n,name,b,t0:at(s+'.0')-.22,tb:at(s+'.0:'+word)-.05};c.te=endOf(s+'.0')+.12;const L=LN.filter(q=>q.scene==s);c.t1=L[L.length-1].end+.5;CLUBS.push(c);CUES.push(['hit',c.t0,0]);b.filter(Boolean).forEach((_,j)=>CUES.push(['bell',c.tb+j*.13,j]))}
/* rumour strip: always says who reported it */
function rumour(t,a,b,who){const k=back(cl((t-a)/.3),1.3);if(t<a||t>b)return;X.save();X.translate(-(1-k)*900,0);X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=26;X.fillStyle='#f6f1e2';rr(56,36,1010,150,10);X.fill();X.shadowColor='transparent';X.fillStyle=RED;rr(56,36,356,150,10);X.fill();X.fillStyle='#fff';F('Al',66);X.textAlign='center';X.fillText('RUMOUR',234,134);X.fillStyle=INK;X.textAlign='left';F('B6',40);X.fillText('REPORTED BY',440,88);let z=82;while(TW(who,'B8',z)>600)z-=2;F('B8',z);X.fillText(who,440,164);F('B6',34);X.textAlign='right';X.fillText('29 DEC 2026',1040,86);X.restore()}
const src=(t,a,b,s)=>{if(t<a||t>b)return;X.save();X.globalAlpha=.92*cl((t-a)/.3);F('B6',30);const w=X.measureText(s).width;X.fillStyle='rgba(12,11,13,.8)';rr(40,1022,w+36,44,8);X.fill();X.fillStyle='#fff';X.textAlign='left';X.fillText(s,58,1054);X.restore()};
/* number that counts up: C label = ['C',ref,262,'£','M','LOST IN ONE YEAR',end] */
function count(t,r,v,p,q,s,end){const a=at(r);if(t<a||end!=null&&t>at(end))return;const u=out((t-a)/.55),n=v%1?(v*u).toFixed(v*10%1?2:1):Math.round(v*u).toLocaleString('en-GB'),big=p+n+q,k=back(cl((t-a)/.25),1.5);shade(470,.9);X.save();X.translate(960,820);X.scale(k,k);let z=300;while(TW(p+(v%1?v:v.toLocaleString('en-GB'))+q,'Al',z)>1500)z-=5;F('Al',z);X.textAlign='center';X.lineJoin='round';X.strokeStyle='#120f12';X.lineWidth=26;X.strokeText(big,0,60);X.fillStyle=YL;X.fillText(big,0,60);X.restore();if(s)blk(t,a+.18,s,960,985,fit(s,'B8',100,1500),{end})}
/* a bar with pennies: how much of every pound goes on wages */
function pound(t,r,v,end){const a=at(r);if(t<a||end!=null&&t>at(end))return;const u=out((t-a)/.8),x0=210,w=1500,y=850,m=Math.max(100,v);shade(560,.93);X.save();X.globalAlpha=cl((t-a)/.12);X.fillStyle='#fff';F('B8',76);X.textAlign='left';X.fillText('OF EVERY £1 EARNED, WAGES TAKE',x0,y-36);X.fillStyle='#3a383d';rr(x0,y,w*100/m,104,14);X.fill();X.fillStyle=RED;rr(x0,y,Math.max(20,w*v*u/m),104,14);X.fill();if(v>100){X.fillStyle='#fff';X.fillRect(x0+w*100/m-4,y-16,8,136)}const q=Math.round(v*u),s=q>=100?'£'+(q/100).toFixed(2):q+'p';F('Al',98);X.fillStyle='#fff';X.textAlign='right';X.fillText(s,x0+Math.max(300,w*v*u/m)-24,y+88);X.restore()}
const RUM=[];
function line(i,j,club,W2={},A=[],o={}){const q='s'+i+'.'+j,l=LN.filter(z=>z.scene=='s'+i)[j],a=l.start-.12,prev=j==0?a-.1:a,all=LN.indexOf(l),nx=LN[all+1],b=nx?nx.start-(nx.scene!=l.scene?.22:.12):TL.dur;
 const an=Object.entries(W2).map(([w,k])=>[w=='-'?prev:at(q+':'+w)-.12,k]).filter(z=>(z[1] in P)||(console.log('NO PICTURE '+z[1]),0)).sort((x,y)=>x[0]-y[0]);an.forEach(z=>SEEN.add(z[1]));
 LATER[club=='x'?'push':'unshift'](()=>{const T=[...an];if(!T.length||T[0][0]>prev+.7)T.unshift([prev,null]);else T[0][0]=Math.min(T[0][0],prev);T.push([b]);
  for(let n=0;n<T.length-1;n++){const[x,k]=T[n],y=T[n+1][0],m=Math.max(1,Math.round((y-x)/(club=='x'?2.4:STEP)));for(let g=0;g<m;g++){const kk=g==0&&k?k:next(club);if(kk)add(x+(y-x)*g/m,kk,g==0&&j==0&&n==0?{tr:'alarm'}:{})}}});
 if(o.rum){over(at(o.at?q+':'+o.at:q),b,t=>rumour(t,l.start,b,o.rum));CUES.push(['paper',l.start,0])}
 if(o.src)over(a,b,t=>src(t,a,b,o.src));
 const D={N:(t,r,s,e)=>wht(t,r,s,960,965,fit(s,'B8',120,1700),{end:e}),T:(t,r,s,e)=>blk(t,r,s,960,955,fit(s,'B8',140,1700),{end:e}),Y:(t,r,s,e)=>sign(t,r,s,960,945,fit(s,'B8',165,1700),{end:e}),R:(t,r,s,e)=>red(t,r,s,960,945,fit(s,'B8',165,1700),{end:e}),C:(t,r,v,p,z,s,e)=>count(t,r,v,p,z,s,e),W:(t,r,v,e)=>pound(t,r,v,e)};
 const R=r=>r==null?null:typeof r=='string'&&!/^s\d/.test(r)?q+':'+r:r;
 A=A.map(z=>{z=[...z];z[1]=R(z[1]);const e=z[0]=='C'?6:3;z[e]=R(z[e]);return z});A.forEach((z,n)=>{const e=z[0]=='C'?6:3;if(z[e]==null)z[e]=A[n+1]?A[n+1][1]:b;CUES.push([z[0]=='C'||z[0]=='W'?'count':'sign',at(z[1]),0])});
 over(a,b,t=>A.forEach(([k,...z])=>D[k](t,...z)))}
const LATER=[];
