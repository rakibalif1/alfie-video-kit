// Boarding pass look. Copy of origins/engine/gala.js
// line(scene, line, club, {word:'picture'}, labels, {rum:'OUTLET'}): pictures named at a word come at that word, the gaps are filled from POOL[club], about one new picture every STEP seconds.
const STEP=1.4,FIL={},SHORT=[],SEEN=new Set();
const next=c=>{const q=POOL[c]||[];while(q.length){const k=q.shift();if(!SEEN.has(k)&&k in P){SEEN.add(k);return k}}if(c!='x'){for(const z of[]||[])if(left(z))return next(z);SHORT.push(c);return null}if(POOL.gen&&left('gen'))return next('gen');const b=Object.keys(POOL).filter(z=>z!='x').sort((a,b)=>left(b)-left(a))[0];return left(b)?next(b):(SHORT.push(c),null)},left=c=>POOL[c].filter(k=>!SEEN.has(k)&&k in P).length;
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
  if(!plain){X.globalAlpha=.55;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;who(k,u)}},'t'+t0.toFixed(1),k,n,n]);if(!o.quiet)CUES.push(['cut',t0,n%3])}
const LAYERS=[],MULTI=[];const over=(a,b,f)=>LAYERS.push([a,b,f]);
/* two or three pictures at once (kept for lists and pairs) */
function multi(t0,t1,K){K=K.filter(k=>k in P);K.forEach(k=>{use(k);SEEN.add(k)});MULTI.push([t0,t1,K]);over(t0,t1,t=>{const n=K.length,w=W/n;K.forEach((k,i)=>{const e=out((t-t0-i*.12)/.3);if(e<=0)return;X.save();X.beginPath();X.rect(i*w,0,w,H);X.clip();X.translate(i*w,(i%2?-1:1)*H*(1-e));pic(k,t-t0,t1-t0,i,X,w,H);X.restore();if(i){X.fillStyle=CR;X.fillRect(i*w-7,0,14,H)}})});K.forEach((k,i)=>CUES.push(['cut',t0+i*.12,1]))}
/* ---- boarding passes: every player leaves from Manchester ---- */
const CR='#fbf7ec',NAV='#12284a',GOLD='#ffc81f',COR='#d4202f',INK2='#12284a',TIN='#101c33',PAS=[GOLD,COR,CR,'#2c62b0',NAV];
function plane(x,y,r,c=NAV,a=0){X.save();X.translate(x,y);X.rotate(a);X.scale(r,r);X.fillStyle=c;X.beginPath();X.moveTo(1.25,0);X.quadraticCurveTo(1.1,-.17,.7,-.17);X.lineTo(.32,-.17);X.lineTo(-.28,-1);X.lineTo(-.52,-1);X.lineTo(-.2,-.17);X.lineTo(-.72,-.15);X.lineTo(-.98,-.48);X.lineTo(-1.15,-.48);X.lineTo(-1,0);X.lineTo(-1.15,.48);X.lineTo(-.98,.48);X.lineTo(-.72,.15);X.lineTo(-.2,.17);X.lineTo(-.52,1);X.lineTo(-.28,1);X.lineTo(.32,.17);X.lineTo(.7,.17);X.quadraticCurveTo(1.1,.17,1.25,0);X.fill();X.restore()}
const CLUBS=[];
function paper(x,y,w,h,c=CR){X.save();X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=36;X.shadowOffsetY=12;X.fillStyle=c;rr(x,y,w,h,22);X.fill();X.restore()}
const holes=(x,y,h)=>{X.fillStyle='rgba(10,14,24,.75)';for(let q=y+16;q<y+h-8;q+=22){X.beginPath();X.arc(x,q,5,0,7);X.fill()}};
/* name on a luggage tag, top right */
function panel(t,c){if(t>c.t1)return;const k=back(cl((t-c.te)/.35),1.2);if(k<=0)return;X.save();X.translate(1884,36);X.rotate((1-k)*.5);const nm=c.short||c.name;F('B8',54);const w=X.measureText(nm).width+118;X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=22;X.fillStyle=CR;X.beginPath();X.moveTo(-w+40,0);X.lineTo(0,0);X.lineTo(0,82);X.lineTo(-w+40,82);X.lineTo(-w,58);X.lineTo(-w,24);X.fill();X.shadowColor='transparent';X.fillStyle=NAV;X.beginPath();X.arc(-w+36,41,10,0,7);X.fill();X.textAlign='left';F('B8',54);X.fillText(nm,-w+66,60);X.restore()}
/* the pass: yellow stub with the number, the name, and a plane that flies from Manchester to the new club */
function card2(t,c){const a=c.t0+.05,b=c.te;if(t<a-.1||t>b)return;const o=cl((b-t)/.22),k=back(cl((t-a)/.36),1.1),tear=io(cl((t-b+.42)/.42));X.save();X.globalAlpha=o;X.translate(0,(1-k)*440);
 X.save();X.translate(-tear*70,tear*40);X.rotate(-tear*.07);paper(50,716,300,336,GOLD);X.fillStyle=NAV;F('B7',44);X.textAlign='center';X.fillText('NUMBER',200,776);let n=String(c.n);F('Al',n.length>1?200:230);X.fillStyle=NAV;X.fillText(n,200,982);bars(90,1004,220,30,NAV,5);X.restore();
 paper(356,716,1514,336);holes(356,716,336);X.fillStyle=NAV;X.save();rr(372,716,1498,64,[0,22,0,0]);X.fill();X.restore();X.fillStyle='#fff';X.textAlign='left';F('B7',42);X.fillText('BOARDING PASS',410,763);X.textAlign='right';X.fillText('YEAR '+c.yr,1836,763);
 let z=150;while(TW(c.name,'B8',z)>1080)z-=3;F('B8',z);X.fillStyle=COR;X.textAlign='left';X.fillText(c.name,408,848+z*.32);bars(1560,808,270,118,NAV,9);
 const u=io(cl((t-a-.25)/1.1));F('B8',62);X.fillStyle=NAV;X.fillText('MANCHESTER',408,1022);const x0=424+TW('MANCHESTER','B8',62),tw=TW(c.to,'B8',62),x1=1816-tw;X.strokeStyle='rgba(18,40,74,.45)';X.lineWidth=5;X.setLineDash([16,14]);X.beginPath();X.moveTo(x0+20,1000);X.lineTo(x1-20,1000);X.stroke();X.setLineDash([]);plane(mix(x0+50,x1-54,u),1000-Math.sin(u*Math.PI)*16,38,COR,-.12*Math.cos(u*Math.PI));X.fillStyle=NAV;X.globalAlpha=o*cl((u-.55)/.3);F('B8',62);X.textAlign='right';X.fillText(c.to,1830,1022);X.restore()}
function club2(i,n,name,to,yr,ln=0,last,short){const s='s'+i,q=s+'.'+ln,c={n,name,to,yr,short,t0:at(q)-.22},L=LN.filter(z=>z.scene==s);c.te=Math.max(endOf(q)+.12,c.t0+2.5);c.t1=last!=null?L[last].end+.1:L[L.length-1].end+.4;CLUBS.push(c);CUES.push(['party',c.t0,0])}
/* two fields side by side: what United got, what came later */
function votes(t,r,l1,v1,l2,v2,end){const a=at(r);if(t<a||end!=null&&t>at(end))return;const k=back(cl((t-a)/.35),1.1);X.save();X.globalAlpha=cl((t-a)/.1);X.translate(0,(1-k)*420);paper(120,690,1680,346);holes(960,690,346);[[l1,v1,0,NAV],[l2,v2,.5,COR]].forEach(([l,v,d,c],i)=>{const x=540+i*840,u=cl((t-a-d)/.3);X.fillStyle=NAV;F('B7',58);X.textAlign='center';X.fillText(l,x,772);if(u<=0)return;const e=mix(1.5,1,out(u));X.save();X.globalAlpha=u;X.translate(x,930);X.scale(e,e);let z=210;while(TW(v,'Al',z)>740)z-=5;F('Al',z);X.fillStyle=c;X.fillText(v,0,z*.34);X.restore()});X.restore();plane(960,863,t<a+.5?0.01:46*out(cl((t-a-.3)/.3)),NAV)}
function confetti(t,a,b){if(t<a||t>b)return;const u=t-a;for(let i=0;i<150;i++){const x=(rnd(i)*W+40*Math.sin(t*2+i)),y=-40-rnd(i+500)*900+u*(260+rnd(i+90)*220);if(y>H)continue;X.save();X.translate(x,y);X.rotate(t*3*(rnd(i+7)-.5)+i);X.scale(1,Math.cos(t*5+i));X.fillStyle=PAS[i%5];X.fillRect(-13,-8,26,16);X.restore()}}
/* labels: navy (T fact), yellow airport sign (Y), red rubber stamp (R) */
function tick(t,r,s,x,y,z,{bg=TIN,c='#fff',end}={}){const a=at(r),k=back(cl((t-a)/.28),1.5);if(t<a||end!=null&&t>at(end))return;z*=.94;const st=bg==COR,w=TW(s,'B8',z)+z*1.2,h=z*1.38;X.save();X.translate(x,y-h/2+h/2);X.globalAlpha=cl((t-a)/.1);X.rotate(st?-.035:0);const e=st?mix(1.7,1,out(cl((t-a)/.18))):mix(.8,1,k);X.scale(e,e);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=30;X.shadowOffsetY=10;X.fillStyle=st?CR:bg;rr(-w/2,-h/2,w,h,st?8:16);X.fill();X.shadowColor='transparent';if(st){X.strokeStyle=COR;X.lineWidth=9;rr(-w/2+12,-h/2+12,w-24,h-24,6);X.stroke()}else if(bg==GOLD){X.fillStyle=NAV;X.fillRect(-w/2,h/2-16,w,8)}X.fillStyle=st?COR:c;F('B8',z);X.textAlign='center';X.fillText(s,0,z*.355);X.restore()}
const src=(t,a,b,s)=>{if(t<a||t>b)return;X.save();X.globalAlpha=.92*cl((t-a)/.3);F('B6',30);const w=X.measureText(s).width;X.fillStyle='rgba(12,11,13,.8)';rr(40,1022,w+36,44,8);X.fill();X.fillStyle='#fff';X.textAlign='left';X.fillText(s,58,1054);X.restore()};
/* number that counts up: C label = ['C',ref,262,'£','M','LOST IN ONE YEAR',end] */
function count(t,r,v,p,q,s,end){const a=at(r);if(t<a||end!=null&&t>at(end))return;const u=out((t-a)/.55),n=v%1?(v*u).toFixed(v*10%1?2:1):Math.round(v*u).toLocaleString('en-GB'),big=p+n+q,k=back(cl((t-a)/.25),1.5);shade(470,.9);X.save();X.translate(960,820);X.scale(k,k);let z=300;while(TW(p+(v%1?v:v.toLocaleString('en-GB'))+q,'Al',z)>1500)z-=5;F('Al',z);X.textAlign='center';X.lineJoin='round';X.strokeStyle='#120f12';X.lineWidth=26;X.strokeText(big,0,60);X.fillStyle=GOLD;X.fillText(big,0,60);X.restore();if(s)tick(t,a+.18,s,960,965,fit(s,'B8',100,1500),{end})}
function line(i,j,club,W2={},A=[],o={}){const q='s'+i+'.'+j,l=LN.filter(z=>z.scene=='s'+i)[j],a=l.start-.12,prev=j==0?a-.1:a,all=LN.indexOf(l),nx=LN[all+1],b=nx?nx.start-(nx.scene!=l.scene?.22:.12):TL.dur;
 const an=Object.entries(W2).map(([w,k])=>[w=='-'?prev:at(q+':'+w)-.12,k]).filter(z=>(z[1] in P)||(console.log('NO PICTURE '+z[1]),0)).sort((x,y)=>x[0]-y[0]);an.forEach(z=>SEEN.add(z[1]));
 LATER[club=='x'?'push':'unshift'](()=>{const T=[...an];if(!T.length||T[0][0]>prev+.7)T.unshift([prev,null]);else T[0][0]=Math.min(T[0][0],prev);T.push([b]);
  for(let n=0;n<T.length-1;n++){const[x,k]=T[n],y=T[n+1][0],m=j==0&&k&&club!='x'&&!o.multi||club=='x'?1:Math.max(1,Math.round((y-x)/(club=='x'?2.8:o.s||STEP)));for(let g=0;g<m;g++){const kk=g==0&&k?k:next(club);if(kk)add(x+(y-x)*g/m,kk,g==0&&j==0&&n==0?{tr:'door'}:{})}}});
 if(o.src)over(a,b,t=>src(t,a,b,o.src));
 const D={N:(t,r,s,e)=>tick(t,r,s,960,955,fit(s,'B8',120,1640),{end:e}),T:(t,r,s,e)=>tick(t,r,s,960,945,fit(s,'B8',130,1640),{end:e}),Y:(t,r,s,e)=>tick(t,r,s,960,940,fit(s,'B8',150,1640),{end:e,bg:GOLD,c:INK2}),R:(t,r,s,e)=>tick(t,r,s,960,940,fit(s,'B8',150,1640),{end:e,bg:COR,c:'#fff'}),C:(t,r,v,p,z,s,e)=>count(t,r,v,p,z,s,e),V:(t,r,a,b,c,d,e)=>votes(t,r,a,b,c,d,e)};
 const R=r=>r==null?null:typeof r=='string'&&!/^s\d/.test(r)?q+':'+r:r;
 A=A.map(z=>{z=[...z];z[1]=R(z[1]);const e='CV'.includes(z[0])?6:3;z[e]=R(z[e]);return z});A.forEach((z,n)=>{const e='CV'.includes(z[0])?6:3;if(z[e]==null)z[e]=A[n+1]?A[n+1][1]:b;CUES.push(['CVW'.includes(z[0])?'count':'sign',at(z[1]),0])});
 // a label ends at the first end word AFTER its start and stays at least 1.6 s, never over the next label
 A.forEach((z,n)=>{const e='CV'.includes(z[0])?6:3,st=at(z[1]),lim=A[n+1]?at(A[n+1][1])-.05:b;let v=at(z[e]);const m=/:([A-Za-z0-9]+).*?([+-][\d.]+)?$/.exec(z[e]);if(v<st+.2&&m){const w=l.words.find(w=>w[0]>st+.4&&CLEAN(w[1])==CLEAN(m[1]));v=w?w[0]+(+m[2]||0):lim}z[e]=Math.min(Math.max(v,st+(A[n][0]=='V'?2.6:1.6)),lim)});
 over(a,b,t=>A.forEach(([k,...z])=>D[k](t,...z)))}
const LATER=[];
/* who or what is in the picture, top left */
function who(k,u){const n=(window.NAMES||{})[k];if(!n||u<.15)return;const e=out((u-.15)/.25),s=n.toUpperCase();X.save();X.translate(-(1-e)*700,0);F('B7',46);const w=X.measureText(s).width+64;X.fillStyle=TIN;rr(44,38,w,74,8);X.fill();X.fillStyle=COR;X.fillRect(44,38,14,74);X.fillStyle='#fff';X.textAlign='left';F('B7',46);X.fillText(s,80,91);X.restore()}