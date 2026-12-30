// the returns desk: real picture on the left, a till receipt that grows on the right, price labels, a "now serving" display. shot(ref,picture,from,to,(t)=>draw); ref = 's3.1:word/2-.2'
const W=1920,H=1080,CV=document.getElementById('c'),X=CV.getContext('2d'),IM={},USED=new Set(),BAD=[];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,out=x=>1-(1-cl(x))**3,io=x=>{x=cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},back=(x,s=1.7)=>{x=cl(x)-1;return x*x*((s+1)*x+s)+1},rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const LN=TL.lines,CLEAN=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
const at=r=>{if(typeof r=='number')return r;const m=/^(s\d+)\.(\d+)(?::([A-Za-z0-9]+)(?:\/(\d))?)?([+-][\d.]+)?$/.exec(r);if(!m)throw Error('bad ref '+r);const l=LN.filter(q=>q.scene==m[1])[+m[2]];if(!l)throw Error('no line '+r);let t=l.start;if(m[3]){const ex=l.words.filter(q=>CLEAN(q[1])==CLEAN(m[3])),w=ex.length>=(+m[4]||1)?ex:l.words.filter(q=>CLEAN(q[1]).startsWith(CLEAN(m[3])));if(!w.length){BAD.push(r)}else t=w[Math.min((+m[4]||1),w.length)-1][0]}return t+(+m[5]||0)};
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

/* price label. bg yellow = price, black = fact, white = shelf label with a bar code */
const YL='#ffd21f';
function bars(x,y,w,h,c,s=3){X.fillStyle=c;let q=0,i=0;while(q<w){const a=2+Math.floor(rnd(i+s)*3)*2;if(i%2==0)X.fillRect(x+q,y,Math.min(a,w-q),h);q+=a+1;i++}}
function sign(t,r,s,x,y,z,{bg=YL,c=BLK,end,rot=0,f='B8',code=0}={}){const a=at(r),k=back(cl((t-a)/.3),1.6);if(t<a||end!=null&&t>at(end))return;const w=TW(s,f,z)+z*.9+(code?z*.75:0),h=z*1.36;X.save();X.translate(x,y);X.rotate((rot+(1-k)*-7)*Math.PI/180);X.globalAlpha=cl((t-a)/.1);X.scale(mix(1.25,1,k),mix(1.25,1,k));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=30;X.shadowOffsetY=10;X.fillStyle=bg;rr(-w/2,-h/2,w,h,z*.12);X.fill();X.shadowColor='transparent';
 if(bg==YL){X.fillStyle=RED;X.beginPath();X.roundRect(-w/2,-h/2,w,z*.13,[z*.12,z*.12,0,0]);X.fill()}if(code)bars(-w/2+z*.22,-h/2+z*.24,z*.62,h-z*.48,BLK);X.fillStyle=c;F(f,z);X.textAlign='center';X.fillText(s,code?z*.36:0,z*.385);X.restore()}
const blk=(t,r,s,x,y,z,o={})=>sign(t,r,s,x,y,z,{bg:BLK,c:'#fff',...o}),wht=(t,r,s,x,y,z,o={})=>sign(t,r,s,x,y,z,{bg:WHT,code:1,...o}),red=(t,r,s,x,y,z,o={})=>sign(t,r,s,x,y,z,{bg:RED,c:'#fff',...o});
/* red pen and handwriting */
function pen(t,r,P,{w=16,d=.42,c=RED,end}={}){const k=io(cl((t-at(r))/d));if(k<=0||end!=null&&t>at(end))return;let L=0;const D=[0];for(let i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);D.push(L)}X.save();X.lineCap=X.lineJoin='round';for(const[cc,ww]of[['rgba(255,255,255,.92)',w*1.8],[c,w]]){X.strokeStyle=cc;X.lineWidth=ww;X.beginPath();X.moveTo(...P[0]);for(let i=1;i<P.length;i++){if(D[i]<=L*k)X.lineTo(...P[i]);else{const q=(L*k-D[i-1])/(D[i]-D[i-1]);if(q>0)X.lineTo(mix(P[i-1][0],P[i][0],q),mix(P[i-1][1],P[i][1],q));break}}X.stroke()}X.restore()}
const ring=(x,y,a,b=a,o=.35)=>[...Array(41).keys()].map(i=>{const q=-2.3+i/40*(Math.PI*2+o),k=1+.05*Math.sin(q*1.5)+i*.0012;return[x+a*k*Math.cos(q),y+b*k*Math.sin(q)]});
function arrow(t,r,a,b,{h=60,w=16,c=RED,end}={}){const P=[...Array(15).keys()].map(i=>{const f=i/14;return[mix(a[0],b[0],f),mix(a[1],b[1],f)-h*4*f*(1-f)]});pen(t,r,P,{w,c,end});const g=Math.atan2(b[1]-P[12][1],b[0]-P[12][0]),R=w*3.4;for(const s of[-.55,.55])pen(t,at(r)+.38,[b,[b[0]-R*Math.cos(g+s),b[1]-R*Math.sin(g+s)]],{w,d:.1,c,end})}
const cross=(t,r,x,y,a,b=a*.8,w=30,o={})=>{pen(t,r,[[x-a,y-b],[x+a,y+b]],{w,d:.18,...o});pen(t,at(r)+.16,[[x+a,y-b],[x-a,y+b]],{w,d:.18,...o})};
function hand(t,r,s,x,y,z,{c=RED,rot=-3,o='#fff',end,al='center'}={}){const k=cl((t-at(r))/(.045*s.length+.12));if(k<=0||end!=null&&t>at(end))return;X.save();X.translate(x,y);X.rotate(rot*Math.PI/180);F('Ka',z);X.textAlign=al;X.lineJoin='round';const w=X.measureText(s).width,x0=al=='center'?-w/2:0;X.beginPath();X.rect(x0-z*.3,-z*1.2,(w+z*.6)*k,z*1.8);X.clip();X.lineWidth=z*.2;X.strokeStyle=o;X.strokeText(s,0,0);X.fillStyle=c;X.fillText(s,0,0);X.restore()}
/* a print pinned over the photo (small pictures, objects) */
function print(n,x,y,w,{rot=-2,r,t,v=[.5,.5,1],asp}={}){const I=IM[use(n)],k=r==null?1:out(pr(t,r,.35)),h=w*(asp||cl(I.height/I.width,.5,1.35));if(k<=0)return;X.save();X.translate(x,y+(1-k)*140);X.rotate((rot+(1-k)*5)*Math.PI/180);X.globalAlpha=cl(k*2);X.shadowColor='rgba(0,0,0,.65)';X.shadowBlur=44;X.shadowOffsetY=16;X.fillStyle='#fbf8ef';X.fillRect(-w/2-18,-h/2-18,w+36,h+36);X.shadowColor='transparent';X.beginPath();X.rect(-w/2,-h/2,w,h);X.clip();X.translate(-w/2,-h/2);photo(n,v,{w,h});X.restore()}
// number of the club, small, top left
/* "now serving" display: seven-segment numbers */
const SEG=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
function dig(n,x,y,h,on){const w=h*.52,t=h*.13,P={a:[t*.7,0,w-t*1.4,t],d:[t*.7,h-t,w-t*1.4,t],g:[t*.7,h/2-t/2,w-t*1.4,t],f:[0,t*.7,t,h/2-t],b:[w-t,t*.7,t,h/2-t],e:[0,h/2+t*.3,t,h/2-t],c:[w-t,h/2+t*.3,t,h/2-t]};for(const k in P){X.fillStyle=SEG[n].includes(k)?on:'rgba(255,60,50,.1)';const[a,b,c,d]=P[k];rr(x+a,y+b,c,d,t*.35);X.fill()}}
function tag(n,k=1){X.save();X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=22;X.fillStyle='#17130f';rr(40,36,252,186,16);X.fill();X.shadowColor='transparent';X.strokeStyle='#4a433b';X.lineWidth=5;rr(40,36,252,186,16);X.stroke();X.fillStyle='#fff';F('B7',38);X.textAlign='center';X.fillText('NOW SERVING',166,82);const m=k<1?20-Math.floor(k*20)%20:n,o=k<1&&Math.floor(k*9)%2?'#7a1a14':'#ff3b2f';m>9?(dig(Math.floor(m/10),92,102,96,o),dig(m%10,178,102,96,o)):dig(m,141,102,96,o);X.restore()}
const CLUBAT=[],JUR=[];
/* shot('ref','picture',from,to,draw). o.rec: picture only on the left, the till on the right */
const PW=1300;
function shot(r,n,a=[.5,.5,1],b=[a[0],a[1],a[2]*1.07],f,o={}){use(n);const i=SC.length;scene(r,(t,u)=>{const t0=at(r),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1];if(u<.18&&p&&!o.cut){p[1](t,t-p[0],1);X.globalAlpha=cl(u/.18)}
 if(o.rec){X.save();X.beginPath();X.rect(0,0,PW,H);X.clip();go(n,a,b,t,t0,t1+.2,{dim:o.dim||0,w:PW});X.restore();X.globalAlpha=1;till(t,o.rec)}else{go(n,a,b,t,t0,t1+.2,{dim:o.dim||0});X.globalAlpha=.6;X.drawImage(VG,0,0,W,H)}X.globalAlpha=1;if(f)f(t,u)},'photo')}
/* the till: red counter, white receipt that comes out of a slot. R={s:start, name, rows:[[ref,label,value,strong?]], tot:[ref,value]} */
function till(t,R){X.save();X.fillStyle=RED;X.fillRect(PW,0,W-PW,H);const g=X.createLinearGradient(PW,0,PW+46,0);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(PW,0,46,H);
 X.save();X.beginPath();X.rect(PW+16,0,W-PW,H);X.clip();X.fillStyle='rgba(120,0,16,.34)';F('Al',150);X.textAlign='center';for(let j=-1;j<8;j++)for(let i=0;i<4;i++)X.fillText('£',PW+100+i*190+(j&1?95:0),((t*26)%340)+j*170+((t*26)/340|0)*0);X.restore();
 const x=PW+42,w=W-PW-84,hr=104;let h=250;for(const q of R.rows)h+=hr*out((t-at(q[0]))/.35);h+=300*out((t-at(R.tot[0]))/.4);h*=out((t-at(R.s))/.4);const y0=58;
 X.beginPath();X.rect(PW,y0-6,W-PW,H);X.save();X.clip();X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=34;X.shadowOffsetY=12;X.fillStyle='#fdfcf6';X.beginPath();X.moveTo(x,y0-20);X.lineTo(x+w,y0-20);X.lineTo(x+w,y0+h);const n=22;for(let i=n;i>=0;i--)X.lineTo(x+w*i/n,y0+h+(i%2?16:0));X.closePath();X.fill();X.shadowColor='transparent';X.clip();
 X.fillStyle=INK;X.textAlign='center';F('SE',42);X.fillText('THE RETURNS DESK',x+w/2,y0+62);let z=92;while(TW(R.name,'B8',z)>w-50)z-=3;F('B8',z);X.fillText(R.name,x+w/2,y0+160);dash(x,y0+200,w);
 let y=y0+200;for(const q of R.rows){const k=(t-at(q[0]))/.3;if(k<=0)continue;y+=hr;X.globalAlpha=cl(k);X.fillStyle=INK;X.textAlign='left';let v=74;F('B8',v);const vw=X.measureText(q[2]).width;let lz=44;while(TW(q[1],'SE',lz)>w-70-vw)lz-=1;F('SE',lz);X.fillText(q[1],x+28,y-26);X.textAlign='right';F('B8',v);X.fillStyle=q[3]?RED:INK;X.fillText(q[2],x+w-28,y-20)}
 const u=(t-at(R.tot[0]))/.35;if(u>0){X.globalAlpha=cl(u);dash(x,y+22,w);X.fillStyle=INK;X.textAlign='left';F('SE',52);X.fillText(R.lab||'LOST',x+28,y+128);X.textAlign='right';let tz=140;while(TW(R.tot[1],'Al',tz)>w-84-(R.lab||'LOST').length*31)tz-=3;F('Al',tz);X.fillStyle=RED;const s=mix(1.35,1,out(u));X.save();X.translate(x+w-24,y+150);X.scale(s,s);X.fillText(R.tot[1],0,0);X.restore();bars(x+70,y+196,w-140,78,INK,7)}X.restore();
 X.fillStyle='#17130f';rr(PW+16,y0-34,W-PW-32,30,12);X.fill();X.restore()}
const dash=(x,y,w)=>{X.save();X.strokeStyle='rgba(28,26,26,.6)';X.lineWidth=4;X.setLineDash([14,12]);X.beginPath();X.moveTo(x+24,y);X.lineTo(x+w-24,y);X.stroke();X.restore()};
/* ---------- helpers for this film ---------- */
const S=(t,r,s,x,y,z,o)=>sign(t,r,s,x,y,z,o),sc=(...R)=>R.forEach(r=>cue('sign',r)),pc=(...R)=>R.forEach(r=>cue('print',r)),nc=(...R)=>R.forEach(r=>cue('pen',r));
function no(t,r,rx,s,x,y,z,o={}){wht(t,r,s,x,y,z,o);const w=(TW(s,o.f||'B8',z)+z*1.1)/2;cross(t,rx,x,y,w*.86,z*.55,Math.max(16,z*.17),o.end!=null?{end:o.end}:{})}
const PAPER='#f4eedd',INK='#1c1a1a';
const shade=(y0,a=.85)=>{const g=X.createLinearGradient(0,y0,0,H);g.addColorStop(0,'rgba(8,6,8,0)');g.addColorStop(1,`rgba(8,6,8,${a})`);X.fillStyle=g;X.fillRect(0,y0,W,H-y0)};
/* club card: name, price, and 89 coins (1 coin = 1 million pounds) of which n fall */
function card(t,rn,name,rp,amt,n){const a=at(rn),b=at(rp),pw=TW('-'+amt,'Al',150)+135,k=back(cl((t-a)/.35),1.3),q=(t-b)/1.1;shade(430,.94);if(t<a)return;X.save();X.globalAlpha=cl((t-a)/.12);X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=26;X.fillStyle='#fff';X.textAlign='left';let z=200;while(TW(name,'B8',z)>1700-pw)z-=4;F('B8',z);X.fillText(name,96-(1-k)*90,858);X.restore();
 X.save();X.fillStyle='rgba(18,16,16,.82)';rr(80,912,1760,96,16);X.fill();for(let i=0;i<89;i++){const x=108+i*19.45,on=i<Math.round(n),u=cl((q*89-i)/6);X.fillStyle='#4b4741';X.beginPath();X.arc(x,960,8.6,0,7);X.fill();if(on&&u>0){X.fillStyle=YL;X.beginPath();X.arc(x,960-(1-out(u))*120,9.6,0,7);X.fill();X.strokeStyle='#a87b00';X.lineWidth=2;X.stroke()}}X.fillStyle='#fff';X.globalAlpha=.85*cl((t-a)/.3);F('B7',32);X.textAlign='right';X.fillText('1 COIN = £1 MILLION',1836,1052);X.restore();
 const u=cl((t-b)/.3);if(u>0){const s='-'+amt;sign(t,rp,s,1840-(TW(s,'Al',150)+135)/2,800,150,{f:'Al',rot:-3})}}
/* a club. club(scene, number, NAME, '£27M', 27, word for the name, word for the price) */
function club(i,n,name,amt,v,pic,wn,wp){const s='s'+i;CLUBAT.push([at(s+'.0')-.2,n]);cue('bell',at(s+'.0')-.15);cue('coins',s+'.0:'+wp+'-.1',v);shot(s+'.0-.25',pic,...(V[pic]||[]),t=>card(t,s+'.0:'+wn+'-.1',name,s+'.0:'+wp+'-.1',amt,v))}
/* all receipts in one list. from..to = numbers shown */
const ALL=[['MANCHESTER UNITED',89],['CHELSEA',72.5],['ARSENAL',72],['TOTTENHAM',55],['COVENTRY CITY',33],['MANCHESTER CITY',32],['EVERTON',27],['FULHAM',25],['CRYSTAL PALACE',22],['LIVERPOOL',20],['NOTTINGHAM FOREST',20],['ASTON VILLA',18],['LEEDS UNITED',15.5],['BOURNEMOUTH',15],['BRIGHTON',12],['SUNDERLAND',10],['HULL CITY',10],['NEWCASTLE UNITED',7.5],['IPSWICH TOWN',3.1],['BRENTFORD',2]];
function list(t,r,{from=1,to=20,step=.05,sum,rs}={}){const a=at(r),k=out((t-a)/.45),w=1720,h=940;if(k<=0)return;X.save();X.translate(960,540-(1-k)*1060);X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=60;X.fillStyle='#fdfcf6';X.beginPath();X.moveTo(-w/2,-h/2-90);X.lineTo(w/2,-h/2-90);X.lineTo(w/2,h/2);for(let i=60;i>=0;i--)X.lineTo(-w/2+w*i/60,h/2+(i%2?16:0));X.closePath();X.fill();X.shadowColor='transparent';const A=ALL.slice(from-1,to),m=Math.ceil(A.length/2),st=A.length>10?80:142;
 A.forEach(([n,p],i)=>{const c=i<m?0:1,x=-w/2+50+c*(w/2-10),y=-h/2+86+(i%m)*st,q=cl((t-a-.35-(A.length-1-i)*step)/.2);if(q<=0)return;X.globalAlpha=q;X.fillStyle=BLK;rr(x,y-50,74,64,8);X.fill();X.fillStyle='#ff5a4f';F('Al',42);X.textAlign='center';X.fillText(from+i,x+37,y-3);X.fillStyle=from+i>1?INK:RED;let z=60;while(TW(n,'B8',z)>470)z-=2;F('B8',z);X.textAlign='left';X.fillText(n,x+94,y+2);X.textAlign='right';F('B8',62);X.fillText('£'+p+'M',x+w/2-66,y+2);X.globalAlpha=1;X.fillStyle='rgba(28,26,26,.2)';X.fillRect(x,y+21,w/2-66,2)});
 if(sum&&t>at(rs)){const u=cl((t-at(rs))/.3);X.globalAlpha=u;dash(-w/2,h/2-104,w);X.fillStyle=INK;F('SE',58);X.textAlign='left';X.fillText('TOGETHER',-w/2+50,h/2-26);X.fillStyle=RED;X.textAlign='right';F('Al',92);X.fillText(sum,w/2-50,h/2-16)}X.restore()}
// all pictures of one script line. L(scene,line,[words where pictures 2,3.. start],draw). Keys s07c1, s07c2 .. ; missing ones are skipped
function L(i,j,W2=[],f,o={}){const q='s'+i+'.'+j,kk='s'+String(i).padStart(2,'0')+'abcdefghijkl'[j],K=[1,2,3,4,5,6,7,8].map(n=>kk+n).filter(k=>k in P),R=[q+'-.15',...W2.map(w=>typeof w=='string'?q+':'+w+'-.15':w)];if(!K.length){console.log('NO LINE PICTURE '+kk);K.push('sh_trol')}
 K.slice(0,R.length).forEach((k,n)=>shot(R[n],k,...(V[k]||[]),f,o))}
// helpers for this film. N = name on a shelf label at the bottom of the left picture, T = fact, Y = yellow price label
const fit=(s,f,z,w)=>{while(TW(s,f,z)+z*1.7>w&&z>40)z-=2;return z};
const N=(t,r,s,end)=>wht(t,r,s,650,975,fit(s,'B8',120,1230),{end}),T=(t,r,s,end)=>blk(t,r,s,650,975,fit(s,'B8',130,1230),{end}),Y=(t,r,s,end)=>sign(t,r,s,650,975,fit(s,'B8',140,1230),{end}),
 BIG=(t,r,s,end,o={})=>sign(t,r,s,960,890,fit(s,'B8',190,1700),{end,...o}),BB=(t,r,s,end)=>blk(t,r,s,960,890,fit(s,'B8',180,1700),{end}),BW=(t,r,s,end)=>wht(t,r,s,960,890,fit(s,'B8',170,1700),{end});
/* seg = one story line with a till. A = [ref, kind, text, end] labels; sounds are added */
function seg(i,j,W2,A,rec,o={}){const f={N,T,Y,B:BIG,K:BB,W:BW};L(i,j,W2,t=>A.forEach(([k,r,s,e])=>f[k](t,r,s,e)),{rec,...o});A.forEach(([k,r])=>cue('sign',r))}
const till_=(R)=>{cue('print',R.s);R.rows.forEach(q=>cue('beep',q[0]));cue('ching',R.tot[0]);return R};
