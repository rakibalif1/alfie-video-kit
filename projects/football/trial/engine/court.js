// football court look: real picture full screen, typed charge sheets, evidence tags, a hundred little people. shot(ref,picture,from,to,(t)=>draw); ref = 's3.1:word/2-.2'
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
function tag(n,k=1){X.save();X.translate(96,92);X.scale(back(k,2),back(k,2));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=18;X.fillStyle=RED;rr(-62,-46,124,92,12);X.fill();X.shadowColor='transparent';X.strokeStyle='#fff';X.lineWidth=4;rr(-55,-39,110,78,8);X.stroke();X.fillStyle='#fff';F('Al',56);X.textAlign='center';X.fillText(n,0,20);X.restore()}
const CLUBAT=[];let LASTN=0;
/* shot('ref','picture',from,to,draw): photo slowly moving, a short cross-fade in */
function shot(r,n,a=[.5,.5,1],b=[a[0],a[1],a[2]*1.07],f,o={}){use(n);const i=SC.length;scene(r,(t,u)=>{const t0=at(r),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1];if(u<.18&&p&&!o.cut){p[1](t,t-p[0],1);X.globalAlpha=cl(u/.18)}go(n,a,b,t,t0,t1+.2,{dim:o.dim||0});X.globalAlpha=1;X.globalAlpha=.75;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;if(f&&!JUR.some(q=>t>=q[0]&&t<q[1]))f(t,u)},'photo')}
/* ---------- helpers for this film ---------- */
const S=(t,r,s,x,y,z,o)=>sign(t,r,s,x,y,z,o),sc=(...R)=>R.forEach(r=>cue('sign',r)),pc=(...R)=>R.forEach(r=>cue('print',r)),nc=(...R)=>R.forEach(r=>cue('pen',r));
function no(t,r,rx,s,x,y,z,o={}){wht(t,r,s,x,y,z,o);const w=(TW(s,o.f||'B8',z)+z*1.1)/2;cross(t,rx,x,y,w*.86,z*.55,Math.max(16,z*.17),o.end!=null?{end:o.end}:{})}
const PAPER='#f4eedd',INK='#1c1a1a';
const shade=(y0,a=.85)=>{const g=X.createLinearGradient(0,y0,0,H);g.addColorStop(0,'rgba(8,6,8,0)');g.addColorStop(1,`rgba(8,6,8,${a})`);X.fillStyle=g;X.fillRect(0,y0,W,H-y0)};
// one little person: head and shoulders
const pers=(x,y,s,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,s*.29,0,7);X.fill();X.beginPath();X.arc(x,y+s*.83,s*.47,Math.PI,0);X.fill()};
/* club card: name, percent, a hundred people of whom n are red */
function card(t,rn,name,rp,n){const a=at(rn),b=at(rp),k=back(cl((t-a)/.35),1.3),q=cl((t-b)/.9);shade(480,.92);if(k<=0)return;
 X.save();X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=26;X.fillStyle='#fff';X.textAlign='left';let z=210;while(TW(name,'B8',z)>1240)z-=6;F('B8',z);X.globalAlpha=cl((t-a)/.12);X.fillText(name,108-(1-k)*90,858);
 if(q>0){X.globalAlpha=1;X.textAlign='right';F('Al',212);X.fillStyle=RED;X.lineJoin='round';X.strokeStyle='#fff';X.lineWidth=20;const v=Math.round(n*out(q))+'%';X.shadowBlur=14;X.strokeText(v,1822,862);X.shadowColor='transparent';X.fillText(v,1822,862)}X.restore();
 const e=cl((t-a-.1)/.3);if(e<=0)return;X.save();X.translate(0,(1-out(e))*160);X.fillStyle=PAPER;X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=24;X.fillRect(96,902,1728,132);X.shadowColor='transparent';
 for(let i=0;i<100;i++){const r=i%50,c=i<50?0:1,on=i<n*out(q);pers(131+r*33.8,928+c*58-(on?4*Math.sin(cl((q*100-i)/14)*Math.PI):0),31,on?RED:'#b9b2a3')}X.restore()}
/* the charge sheet: paper slides in, text is typed */
function sheet(t,r,n,L,{x=960,y=745,rot=-1.6,sc=.86}={}){const a=at(r),k=out(cl((t-a+.05)/.4));if(k<=0)return;const z=L.some(l=>l.length>21)?92:112,h=330+L.length*z*1.22,w=1420;X.save();X.translate(x,y+(1-k)*900);X.rotate((rot+(1-k)*6)*Math.PI/180);X.scale(sc,sc);X.shadowColor='rgba(0,0,0,.65)';X.shadowBlur=60;X.shadowOffsetY=20;X.fillStyle=PAPER;X.fillRect(-w/2,-h/2,w,h);X.shadowColor='transparent';
 X.strokeStyle='rgba(28,26,26,.55)';X.lineWidth=3;X.strokeRect(-w/2+26,-h/2+26,w-52,h-52);X.fillStyle=INK;X.textAlign='left';F('SE',46);X.fillText('THE FOOTBALL COURT',-w/2+70,-h/2+100);X.textAlign='right';X.fillText('CASE No. '+n,w/2-70,-h/2+100);X.fillRect(-w/2+70,-h/2+124,w-140,3);
 X.textAlign='left';F('SE',50);X.fillStyle=RED;X.fillText('THE CHARGE:',-w/2+70,-h/2+206);let c=Math.floor((t-a-.55)/.042);X.fillStyle=INK;F('SE',z);L.forEach((l,i)=>{const m=l.slice(0,Math.max(0,c));c-=l.length;X.fillText(m,-w/2+70,-h/2+206+(i+1)*z*1.2)});X.restore()}
// evidence tag on a string, top right. "EXHIBIT A" (paper) or "THE DEFENCE" (black)
function label(t,r,s,def){const a=at(r),u=t-a,k=out(cl(u/.3));if(k<=0)return;const z=62,w=TW(s,'SE',z)+150,sw=Math.sin(u*7)*Math.exp(-u*2.2)*7;X.save();X.translate(W-70-w/2,-20-(1-k)*200);X.rotate((sw+1.5)*Math.PI/180);X.strokeStyle='#e9e3d2';X.lineWidth=5;X.beginPath();X.moveTo(-w/2+48,-60);X.lineTo(-w/2+48,112);X.stroke();X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=26;X.shadowOffsetY=8;X.fillStyle=def?BLK:PAPER;X.beginPath();X.moveTo(-w/2+34,62);X.lineTo(w/2,62);X.lineTo(w/2,172);X.lineTo(-w/2+34,172);X.lineTo(-w/2,140);X.lineTo(-w/2,94);X.closePath();X.fill();X.shadowColor='transparent';X.fillStyle=def?PAPER:RED;X.beginPath();X.arc(-w/2+48,117,11,0,7);X.fill();X.fillStyle=def?'#fff':INK;F('SE',z);X.textAlign='left';X.fillText(s,-w/2+90,140);X.restore()}
// two rubber stamps after every case: the viewer decides
function jury(t,a){const st=(x,s,c,d,rot)=>{const u=(t-a-d)/.16;if(u<=0)return;const k=mix(1.7,1,out(u));X.save();X.translate(x,560);X.rotate(rot*Math.PI/180);X.scale(k,k);X.globalAlpha=cl(u*1.5);const z=124,w=TW(s,'Al',z)+110;X.fillStyle=c==RED?'#fff':BLK;X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=34;rr(-w/2,-120,w,240,26);X.fill();X.shadowColor='transparent';X.strokeStyle=c;X.lineWidth=13;rr(-w/2+17,-103,w-34,206,16);X.stroke();X.fillStyle=c;F('Al',z);X.textAlign='center';X.fillText(s,0,45);X.restore()};
 X.fillStyle=`rgba(8,6,8,${.5*cl((t-a)/.2)})`;X.fillRect(0,0,W,H);st(430,'GUILTY',RED,.05,-5);st(1290,'NOT GUILTY',WHT,.38,4)}
// the whole list on paper
const ALL=[['MANCHESTER UNITED',34],['MANCHESTER CITY',28],['TOTTENHAM',26],['ARSENAL',25],['CHELSEA',25],['ASTON VILLA',22],['LIVERPOOL',20],['LEEDS UNITED',18],['EVERTON',17],['CRYSTAL PALACE',17],['SUNDERLAND',14],['FULHAM',14],['COVENTRY CITY',13],['IPSWICH TOWN',12],['NOTTINGHAM FOREST',12],['NEWCASTLE UNITED',12],['BOURNEMOUTH',10],['HULL CITY',10],['BRENTFORD',9],['BRIGHTON',8]];
function docket(t,r,{from=0,step=.05}={}){const a=at(r),k=out(cl((t-a)/.45)),w=1700,h=900;if(k<=0)return;X.save();X.translate(960,520+(1-k)*1000);X.rotate((-.6+(1-k)*4)*Math.PI/180);X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=60;X.fillStyle=PAPER;X.fillRect(-w/2,-h/2,w,h);X.shadowColor='transparent';ALL.forEach(([n,p],i)=>{const c=i<10?0:1,x=-w/2+50+c*(w/2-10),y=-h/2+92+(i%10)*84,q=cl((t-a-.4-(19-i)*step)/.2);if(q<=0)return;X.globalAlpha=q;X.fillStyle=RED;rr(x,y-52,72,66,8);X.fill();X.fillStyle='#fff';F('Al',42);X.textAlign='center';X.fillText(i+1,x+36,y-5);X.fillStyle=i?INK:RED;F('B8',62);X.textAlign='left';X.fillText(n,x+94,y+2);X.textAlign='right';F('B8',62);X.fillText(p+'%',x+w/2-70,y+2);X.globalAlpha=1;X.fillStyle='rgba(28,26,26,.2)';X.fillRect(x,y+22,w/2-70,2)});X.restore()}
/* a case.  club(scene, number, NAME, percent, town picture, court picture, [charge lines], word for the name, word for the percent) */
const JUR=[],spell=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
function club(i,n,name,p,pic,crt,L,wn,wp,o={}){const s='s'+i,t0=at(s+'.0')-.25;CLUBAT.push([at(wn?s+'.0:'+wn:s+'.0')-.1,n]);cue('thud',t0+.1);cue('crowd',s+'.0:'+wp+'-.2',p);
 shot(t0,pic,...(V[pic]||[]),t=>card(t,s+'.0:'+(o.w||name.split(' ')[0])+'-.12',name,s+'.0:'+wp+'-.25',p));
 shot(s+'.1-.15',crt,...(V[crt]||[]),t=>sheet(t,s+'.1',n,L),{dim:.12});cue('print',s+'.1');cue('type',at(s+'.1')+.55,L.join('').length);
 const e=LN.filter(q=>q.scene==s).pop().end,nx=LN.find(q=>q.scene=='s'+(i+1)).start;JUR.push([e+.12,nx-.27]);cue('stamp',e+.17);cue('stamp',e+.5);cue('gavel',e+.95)}
const ex=(t,r,s)=>label(t,r,'EXHIBIT '+s),df=(t,r)=>label(t,r,'THE DEFENCE',1);
// all pictures of one script line. L(scene,line,[words where pictures 2,3.. start],draw). Keys s07c1, s07c2 .. ; missing ones are skipped
function L(i,j,W2=[],f,o={}){const q='s'+i+'.'+j,kk='s'+String(i).padStart(2,'0')+'abcdefghijkl'[j],K=[1,2,3,4,5,6].map(n=>kk+n).filter(k=>k in P),R=[q+'-.15',...W2.map(w=>typeof w=='string'?q+':'+w+'-.15':w)];if(!K.length){console.log('NO LINE PICTURE '+kk);K.push('crt1')}
 K.slice(0,R.length).forEach((k,n)=>shot(R[n],k,...(V[k]||[]),f,o))}
