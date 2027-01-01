// the birthday party (same engine as broke/engine/alarm.js, calmer: a picture every 2.5 s). Uses the drawing tools of mistakes/engine/shop.js (loaded first): at(), sign(), cross(), print() ...
// line(scene, line, club, {word:'picture'}, labels, {rum:'OUTLET'}): pictures named at a word come at that word, the gaps are filled from POOL[club], about one new picture every STEP seconds.
const STEP=2.5,FIL={},SHORT=[],SEEN=new Set();
const next=c=>{const q=POOL[c]||[];while(q.length){const k=q.shift();if(!SEEN.has(k)&&k in P){SEEN.add(k);return k}}if(c!='x'){SHORT.push(c);return null}const b=Object.keys(POOL).filter(z=>z!='x').sort((a,b)=>left(b)-left(a))[0];return left(b)?next(b):(SHORT.push(c),null)},left=c=>POOL[c].filter(k=>!SEEN.has(k)&&k in P).length;
const view=k=>k in V?V[k][0]:[.5,.4,1];
/* one picture: slow move, and a jump closer half way through when it stays longer */
const MOV=[[1,1.12,0,0],[1.14,1.02,0,0],[1.1,1.1,-.035,.035],[1.1,1.1,.035,-.035],[1.02,1.16,0,-.02]];
function pic(k,u,d,i,ctx=X,w=W,h=H){const v=view(k),m=MOV[i%5];let e=cl(u/d),z=mix(m[0],m[1],e);if(d>3.4&&u>d*.52)z*=1.2;photo(k,[v[0]+mix(m[2],m[3],e)*(m[0]==1.1),v[1],v[2]*z],{ctx,w,h})}
/* transitions: f draws the new picture, g the old one, k 0..1 */
const blurX=(f,k,n=5,s=190)=>{for(let j=0;j<n;j++){X.globalAlpha=1/(j+1);X.save();X.translate((j-(n-1)/2)*s/n*(1-k),0);f();X.restore()}X.globalAlpha=1};
const TR={
 whip:(f,g,k)=>{const e=out(k);X.save();X.translate(-W*e,0);blurX(g,e,4,260);X.restore();X.save();X.translate(W*(1-e),0);blurX(f,e,4,260);X.restore()},
 up:(f,g,k)=>{const e=out(k);X.save();X.translate(0,-H*e);g();X.restore();X.save();X.translate(0,H*(1-e));f();X.restore()},
 punch:(f,g,k)=>{const s=mix(1.5,1,out(k));g();X.globalAlpha=cl(k*2.4);X.save();X.translate(W/2,H/2);X.scale(s,s);X.translate(-W/2,-H/2);f();X.restore();X.globalAlpha=1},
 flash:(f,g,k)=>{k<.3?g():f();X.fillStyle=`rgba(255,255,255,${(k<.3?k/.3:1-(k-.3)/.7)*.85})`;X.fillRect(0,0,W,H)},
 door:(f,g,k)=>{const e=out(k);f();for(const s of[0,1]){X.save();X.beginPath();X.rect(s*W/2,0,W/2,H);X.clip();X.translate((s?1:-1)*W/2*e,0);X.beginPath();X.rect(s*W/2,0,W/2,H);X.clip();g();X.restore()}},
 slant:(f,g,k)=>{const e=out(k);g();X.save();X.beginPath();const x=-420+(W+840)*e;X.moveTo(-10,-10);X.lineTo(x+210,-10);X.lineTo(x-210,H+10);X.lineTo(-10,H+10);X.clip();f();X.restore();if(e<1){X.strokeStyle=CR;X.lineWidth=26;X.beginPath();X.moveTo(x+210,-10);X.lineTo(x-210,H+10);X.stroke()}},
 blinds:(f,g,k)=>{g();X.save();X.beginPath();for(let i=0;i<9;i++)X.rect(0,i*H/9,W*out(cl(k*1.7-i*.08)),H/9+1);X.clip();f();X.restore()},
 iris:(f,g,k)=>{g();X.save();X.beginPath();X.arc(W/2,H/2,1120*out(k),0,7);X.clip();f();X.restore()},
 cut:(f)=>f()};
const TN=['whip','cut','punch','slant','cut','up','flash','cut','blinds','door','cut','iris'];let NS=0;
function add(t0,k,o={}){const n=NS++;use(k);SC.push([t0,(t,u,plain)=>{const i=SC.findIndex(q=>q[5]===n),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1],d=t1-t0,f=()=>pic(k,t-t0,d,n);
  const tr=o.tr||TN[n%TN.length],L=.24;if(!plain&&p&&u<L&&TR[tr]!=TR.cut)TR[tr](f,()=>p[1](t,t-p[0],1),u/L);else f();
  if(!plain){X.globalAlpha=.55;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;if(!CLUBS.some(c=>t>c.t0-.1&&t<c.te))who(k,u)}},'t'+t0.toFixed(1),k,n,n]);if(!o.quiet)CUES.push(['cut',t0,n%3])}
const LAYERS=[],MULTI=[];const over=(a,b,f)=>LAYERS.push([a,b,f]);
/* two or three pictures at once (kept for lists and pairs) */
function multi(t0,t1,K){K=K.filter(k=>k in P);K.forEach(k=>{use(k);SEEN.add(k)});MULTI.push([t0,t1,K]);over(t0,t1,t=>{const n=K.length,w=W/n;K.forEach((k,i)=>{const e=out((t-t0-i*.12)/.3);if(e<=0)return;X.save();X.beginPath();X.rect(i*w,0,w,H);X.clip();X.translate(i*w,(i%2?-1:1)*H*(1-e));pic(k,t-t0,t1-t0,i,X,w,H);X.restore();if(i){X.fillStyle=CR;X.fillRect(i*w-7,0,14,H)}})});K.forEach((k,i)=>CUES.push(['cut',t0+i*.12,1]))}
/* ---- birthday things ---- */
const CR='#fff6e4',TEAL='#0f5a5e',COR='#f2664f',GOLD='#f6b93b',INK2='#23313a',PAS=['#f2664f','#f6b93b','#3fa7a0','#8ecae6','#f4a6b7'];
function bunting(y,k=1,t=0){X.save();X.translate(0,-150*(1-k));X.strokeStyle='#fff';X.lineWidth=5;const sag=x=>y+34*Math.sin(Math.PI*((x/480)%1));X.beginPath();for(let x=0;x<=W;x+=12)x?X.lineTo(x,sag(x)):X.moveTo(x,sag(x));X.stroke();for(let i=0;i<24;i++){const x=i*80+40,b=6*Math.sin(t*2+i);X.fillStyle=PAS[i%5];X.beginPath();X.moveTo(x-30,sag(x-30));X.lineTo(x+30,sag(x+30));X.lineTo(x+b,sag(x)+70);X.fill()}X.restore()}
function balloon(x,y,r,c,t,i=0){const dx=9*Math.sin(t*1.3+i*2);X.save();X.translate(x+dx,y+7*Math.sin(t*1.7+i));X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=3;X.beginPath();X.moveTo(0,r*1.2);X.bezierCurveTo(-18,r*2,20-dx,r*2.6,-dx,r*3.6);X.stroke();X.fillStyle=c;X.beginPath();X.ellipse(0,0,r,r*1.17,0,0,7);X.fill();X.beginPath();X.moveTo(0,r*1.12);X.lineTo(-r*.13,r*1.32);X.lineTo(r*.13,r*1.32);X.fill();X.fillStyle='rgba(255,255,255,.45)';X.beginPath();X.ellipse(-r*.36,-r*.45,r*.16,r*.3,.5,0,7);X.fill();X.restore()}
/* the round birthday badge with the age */
function badge(x,y,s,age,t,c=COR){X.save();X.translate(x,y);X.scale(s,s);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=22;X.fillStyle=GOLD;X.beginPath();for(let i=0;i<40;i++){const a=i/40*Math.PI*2+t*.12,r=i%2?100:116;X.lineTo(r*Math.cos(a),r*Math.sin(a))}X.fill();X.shadowColor='transparent';X.fillStyle=c;X.beginPath();X.arc(0,0,92,0,7);X.fill();X.strokeStyle=CR;X.lineWidth=5;X.beginPath();X.arc(0,0,82,0,7);X.stroke();X.fillStyle='#fff';X.textAlign='center';F('Al',90);X.fillText(age,0,26);F('B8',34);X.fillText('YEARS',0,60);X.restore()}
const CLUBS=[];
/* small reminder, top right, for the whole club */
function panel(t,c){const k=out((t-c.te)/.35);if(k<=0||t>c.t1)return;X.save();X.translate((1-k)*600,0);F('B8',56);const w=X.measureText(c.name).width+190;X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=20;X.fillStyle=CR;rr(1880-w,40,w,84,42);X.fill();X.shadowColor='transparent';X.fillStyle=INK2;X.textAlign='left';X.fillText(c.name,1880-w+34,102);X.restore();if(c.age)badge(1812+(1-k)*600,92,.68,c.age,t)}
/* birthday card at the start of a club: rank on a balloon, name, birth year */
function card2(t,c){const a=c.t0+.05,b=c.te;if(t<a||t>b)return;const k=back(cl((t-a)/.38),1.3),o=cl((b-t)/.2);X.save();X.globalAlpha=Math.min(cl((t-a)/.12),o);bunting(26,out((t-a)/.5),t);X.translate(0,(1-k)*460);X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=40;X.fillStyle=CR;rr(70,650,1780,370,34);X.fill();X.shadowColor='transparent';X.strokeStyle=COR;X.lineWidth=8;X.setLineDash([26,18]);rr(94,674,1732,322,22);X.stroke();X.setLineDash([]);
 X.fillStyle=TEAL;X.beginPath();X.arc(270,835,138,0,7);X.fill();X.fillStyle='#fff';F('Al',c.n>9?140:180);X.textAlign='center';X.fillText(c.n,270,c.n>9?886:900);let z=190;while(TW(c.name,'B8',z)>(c.age?1090:1330))z-=4;F('B8',z);X.textAlign='left';X.fillStyle=INK2;X.fillText(c.name,450,c.yr?835:895);X.restore();
 if(c.yr&&t>c.tb){const q=back(cl((t-c.tb)/.3),1.8);X.save();X.globalAlpha=o;X.translate(450,935);X.scale(q,q);F('B8',100);X.textAlign='left';X.fillStyle=COR;X.fillText('BORN '+c.yr,0,30);X.restore();if(c.age){X.save();X.globalAlpha=o;badge(1660,900,1.05*q,c.age,t,TEAL);X.restore()}}}
function club2(i,n,name,yr,age,word,ln=0){const s='s'+i,q=s+'.'+ln,c={n,name,yr,age,t0:at(q)-.22,tb:yr?at(q+(word?':'+word:''))-.05:0};c.te=Math.max(endOf(q)+.12,c.t0+2.6);const L=LN.filter(q=>q.scene==s);c.t1=L[L.length-1].end+.5;CLUBS.push(c);CUES.push(['party',c.t0,0]);if(yr)CUES.push(['pop',c.tb,0])}
function confetti(t,a,b){if(t<a||t>b)return;const u=t-a;for(let i=0;i<150;i++){const x=(rnd(i)*W+40*Math.sin(t*2+i)),y=-40-rnd(i+500)*900+u*(260+rnd(i+90)*220);if(y>H)continue;X.save();X.translate(x,y);X.rotate(t*3*(rnd(i+7)-.5)+i);X.scale(1,Math.cos(t*5+i));X.fillStyle=PAS[i%5];X.fillRect(-13,-8,26,16);X.restore()}}
/* labels: cream card (N name, T fact), coral ticket (R), gold (Y) */
function tick(t,r,s,x,y,z,{bg=CR,c=INK2,end}={}){const a=at(r),k=back(cl((t-a)/.3),1.5);if(t<a||end!=null&&t>at(end))return;const w=TW(s,'B8',z)+z*1.1,h=z*1.34;X.save();X.translate(x,y);X.rotate((1-k)*-.09);X.globalAlpha=cl((t-a)/.1);X.scale(mix(.7,1,k),mix(.7,1,k));X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=30;X.shadowOffsetY=8;X.fillStyle=bg;rr(-w/2,-h/2,w,h,z*.3);X.fill();X.shadowColor='transparent';X.strokeStyle=bg==CR?COR:CR;X.lineWidth=Math.max(4,z*.045);X.setLineDash([z*.17,z*.12]);rr(-w/2+z*.1,-h/2+z*.1,w-z*.2,h-z*.2,z*.22);X.stroke();X.setLineDash([]);X.fillStyle=c;F('B8',z);X.textAlign='center';X.fillText(s,0,z*.36);X.restore()}
const src=(t,a,b,s)=>{if(t<a||t>b)return;X.save();X.globalAlpha=.92*cl((t-a)/.3);F('B6',30);const w=X.measureText(s).width;X.fillStyle='rgba(12,11,13,.8)';rr(40,1022,w+36,44,8);X.fill();X.fillStyle='#fff';X.textAlign='left';X.fillText(s,58,1054);X.restore()};
/* number that counts up: C label = ['C',ref,262,'£','M','LOST IN ONE YEAR',end] */
function count(t,r,v,p,q,s,end){const a=at(r);if(t<a||end!=null&&t>at(end))return;const u=out((t-a)/.55),n=v%1?(v*u).toFixed(v*10%1?2:1):Math.round(v*u).toLocaleString('en-GB'),big=p+n+q,k=back(cl((t-a)/.25),1.5);shade(470,.9);X.save();X.translate(960,820);X.scale(k,k);let z=300;while(TW(p+(v%1?v:v.toLocaleString('en-GB'))+q,'Al',z)>1500)z-=5;F('Al',z);X.textAlign='center';X.lineJoin='round';X.strokeStyle='#120f12';X.lineWidth=26;X.strokeText(big,0,60);X.fillStyle=GOLD;X.fillText(big,0,60);X.restore();if(s)tick(t,a+.18,s,960,965,fit(s,'B8',100,1500),{end})}
function line(i,j,club,W2={},A=[],o={}){const q='s'+i+'.'+j,l=LN.filter(z=>z.scene=='s'+i)[j],a=l.start-.12,prev=j==0?a-.1:a,all=LN.indexOf(l),nx=LN[all+1],b=nx?nx.start-(nx.scene!=l.scene?.22:.12):TL.dur;
 const an=Object.entries(W2).map(([w,k])=>[w=='-'?prev:at(q+':'+w)-.12,k]).filter(z=>(z[1] in P)||(console.log('NO PICTURE '+z[1]),0)).sort((x,y)=>x[0]-y[0]);an.forEach(z=>SEEN.add(z[1]));
 LATER[club=='x'?'push':'unshift'](()=>{const T=[...an];if(!T.length||T[0][0]>prev+.7)T.unshift([prev,null]);else T[0][0]=Math.min(T[0][0],prev);T.push([b]);
  for(let n=0;n<T.length-1;n++){const[x,k]=T[n],y=T[n+1][0],m=j==0&&k&&club!='x'&&i<23&&!o.multi?1:Math.max(1,Math.round((y-x)/(club=='x'?2.8:STEP)));for(let g=0;g<m;g++){const kk=g==0&&k?k:next(club);if(kk)add(x+(y-x)*g/m,kk,g==0&&j==0&&n==0?{tr:'door'}:{})}}});
 if(o.src)over(a,b,t=>src(t,a,b,o.src));
 const D={N:(t,r,s,e)=>tick(t,r,s,960,955,fit(s,'B8',120,1640),{end:e}),T:(t,r,s,e)=>tick(t,r,s,960,945,fit(s,'B8',130,1640),{end:e}),Y:(t,r,s,e)=>tick(t,r,s,960,940,fit(s,'B8',150,1640),{end:e,bg:GOLD}),R:(t,r,s,e)=>tick(t,r,s,960,940,fit(s,'B8',150,1640),{end:e,bg:COR,c:'#fff'}),C:(t,r,v,p,z,s,e)=>count(t,r,v,p,z,s,e)};
 const R=r=>r==null?null:typeof r=='string'&&!/^s\d/.test(r)?q+':'+r:r;
 A=A.map(z=>{z=[...z];z[1]=R(z[1]);const e=z[0]=='C'?6:3;z[e]=R(z[e]);return z});A.forEach((z,n)=>{const e=z[0]=='C'?6:3;if(z[e]==null)z[e]=A[n+1]?A[n+1][1]:b;CUES.push([z[0]=='C'||z[0]=='W'?'count':'sign',at(z[1]),0])});
 // a label ends at the first end word AFTER its start and stays at least 1.6 s, never over the next label
 A.forEach((z,n)=>{const e=z[0]=='C'?6:3,st=at(z[1]),lim=A[n+1]?at(A[n+1][1])-.05:b;let v=at(z[e]);const m=/:([A-Za-z0-9]+).*?([+-][\d.]+)?$/.exec(z[e]);if(v<st+.2&&m){const w=l.words.find(w=>w[0]>st+.4&&CLEAN(w[1])==CLEAN(m[1]));v=w?w[0]+(+m[2]||0):lim}z[e]=Math.min(Math.max(v,st+1.6),lim)});
 over(a,b,t=>A.forEach(([k,...z])=>D[k](t,...z)))}
const LATER=[];
/* name of the player in the picture, small, top left */
function who(k,u){const n=(window.NAMES||{})[k];if(!n||u<.2)return;const e=out((u-.2)/.3),s=n.toUpperCase();X.save();X.translate(-(1-e)*700,0);F('B7',46);const w=X.measureText(s).width+64;X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=18;X.fillStyle=TEAL;rr(44,44,w,72,36);X.fill();X.shadowColor='transparent';X.fillStyle='#fff';X.textAlign='left';X.fillText(s,76,97);X.restore()}
/* end screen for the last 20 seconds: film box left, round subscribe button right (YouTube Studio puts the real ones on top) */
function endcard(a){window.EXTRA=['_next','_logo'];over(a,1e9,t=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#127a7a');g.addColorStop(1,'#0b4549');X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<9;i++)balloon([90,250,700,930,1090,1190,1420,1660,1850][i],H+260-((t-a)*(46+rnd(i)*40)+i*170)%1500,46+rnd(i+3)*30,PAS[i%5],t,i);bunting(16,out((t-a)/.6),t);
 X.fillStyle='#fff';X.textAlign='center';F('B8',96);X.fillText('WATCH NEXT',620,196);X.fillText('SUBSCRIBE',1530,196);const k=back(cl((t-a)/.45),1.2);X.save();X.translate(620,505);X.scale(k,k);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.fillStyle=CR;rr(-500,-287,1000,574,20);X.fill();X.shadowColor='transparent';if(IM._next)X.drawImage(IM._next,-480,-270,960,540);X.restore();
 X.save();X.translate(1530,490);X.scale(k,k);X.fillStyle=CR;X.beginPath();X.arc(0,0,236,0,7);X.fill();if(IM._logo){X.beginPath();X.arc(0,0,218,0,7);X.clip();X.drawImage(IM._logo,-218,-218,436,436)}X.restore();
 tick(t,a+.6,'HOW OLD IS YOUR CLUB REALLY ?',960,935,118,{bg:GOLD})})}
