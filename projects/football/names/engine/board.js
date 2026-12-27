// "station board" look: real photo full screen, an old split-flap board, enamel signs, luggage labels. scene(ref,(t,u)=>draw); ref = 's3.1:word/2-.2'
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

/* ---------- split-flap board ---------- */
const ABC=" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&'?!.-",FL={};
// one flap: letter ch, colour set c, size w x h, drawn once
function flap(ch,w,h,c){const id=ch+w+'|'+h+c;if(FL[id])return FL[id];const q=cvs(w,h),g=q.getContext('2d'),[bg,fg]={k:['#1b1a1d','#fdfaf2'],r:[RED,'#fff'],y:['#1b1a1d',YEL]}[c];const s=g.createLinearGradient(0,0,0,h);g.fillStyle=bg;g.beginPath();g.roundRect(1,1,w-2,h-2,w*.09);g.fill();s.addColorStop(0,'rgba(255,255,255,.13)');s.addColorStop(.49,'rgba(255,255,255,.02)');s.addColorStop(.5,'rgba(0,0,0,.30)');s.addColorStop(.62,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.2)');
 g.fillStyle=fg;g.font=`${h*.86}px B8`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(ch,w/2,h*.805);g.fillStyle=s;g.beginPath();g.roundRect(1,1,w-2,h-2,w*.09);g.fill();g.fillStyle='rgba(0,0,0,.85)';g.fillRect(0,h/2-1.5,w,3);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,h*.4,w*.045,h*.2);g.fillRect(w*.955,h*.4,w*.045,h*.2);return FL[id]=q}
// one cell that turns from a to b. k 0..1 = this turn
function cell(x,y,w,h,a,b,k,ca,cb){const A=flap(a,w,h,ca),B=flap(b,w,h,cb),m=h/2;if(k<=0||a==b&&ca==cb){X.drawImage(A,x,y);return}if(k>=1){X.drawImage(B,x,y);return}
 X.drawImage(B,0,0,w,m,x,y,w,m);X.drawImage(A,0,m,w,m,x,y+m,w,m);
 if(k<.5){const q=Math.cos(k*Math.PI);X.drawImage(A,0,0,w,m,x,y+m-m*q,w,m*q);X.fillStyle=`rgba(0,0,0,${.55*k*2})`;X.fillRect(x,y+m-m*q,w,m*q)}
 else{const q=-Math.cos(k*Math.PI);X.drawImage(B,0,m,w,m,x,y+m,w,m*q);X.fillStyle=`rgba(0,0,0,${.5*(1-k)*2})`;X.fillRect(x,y+m,w,m*q)}}
// text centred in n cells
const pad=(s,n)=>{s=s.toUpperCase();const l=Math.floor((n-s.length)/2);return ' '.repeat(Math.max(0,l))+s+' '.repeat(Math.max(0,n-s.length-l))};
const STEP=.062;
// a row of n flaps. S = [[ref,text,colour], ...] text at each moment; letters rattle through the alphabet, left to right
function row(t,S,x,y,n,w,h,{gap=.06,seed=1,al}={}){const Q=S.map(s=>[at(s[0]),al=='l'?s[1].toUpperCase().padEnd(n):pad(s[1],n),s[2]||'k']);let i=-1;for(let j=0;j<Q.length;j++)if(t>=Q[j][0])i=j;const p=i>0?Q[i-1]:[0,' '.repeat(n),'k'],c=i>=0?Q[i]:p,u=i>=0?t-c[0]:9;
 for(let j=0;j<n;j++){const a=p[1][j]||' ',b=c[1][j]||' ',X0=x+j*(w+w*gap);if(a==b&&p[2]==c[2]){cell(X0,y,w,h,b,b,1,c[2],c[2]);continue}const N=4+Math.floor(rnd(j*7.3+seed*3.1+i)*6)+Math.floor(j*.35),d=j*.012,q=(u-d)/STEP,k=Math.floor(q);
  if(q<=0)cell(X0,y,w,h,a,a,1,p[2],p[2]);else if(k>=N)cell(X0,y,w,h,b,b,1,c[2],c[2]);else{const g=m=>m<=0?a:m>=N?b:ABC[1+Math.floor(rnd(j*13.7+m*5.1+seed)*26)];cell(X0,y,w,h,g(k),g(k+1),q-k,k<1?p[2]:c[2],c[2])}}}
const rowW=(n,w,gap=.06)=>n*w+(n-1)*w*gap;
// frame around rows: black steel, two hangers
function steel(x,y,w,h,{hang=1}={}){X.save();if(hang){X.fillStyle='#0c0b0d';X.fillRect(x+w*.16,-10,14,y+20);X.fillRect(x+w*.84,-10,14,y+20)}X.shadowColor='rgba(0,0,0,.7)';X.shadowBlur=46;X.shadowOffsetY=18;const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#3a383d');g.addColorStop(.06,'#232126');g.addColorStop(1,'#0f0e10');X.fillStyle=g;rr(x,y,w,h,16);X.fill();X.shadowColor='transparent';X.strokeStyle='rgba(255,255,255,.16)';X.lineWidth=2;rr(x+3,y+3,w-6,h-6,13);X.stroke();X.fillStyle='#77737c';for(const[a,b]of[[16,16],[w-16,16],[16,h-16],[w-16,h-16]]){X.beginPath();X.arc(x+a,y+b,4.5,0,7);X.fill()}X.restore()}
/* the big guessing board: number, "guess the club", clue, then the name.  o={n,t0,clue,name,rev} */
const NC=17;function board(t,o){const t0=at(o.t0),k=back(cl((t-t0)/.55),1.1),x0=o.x??960,cw=o.cw||92,ch=cw*1.42,w=rowW(NC,cw)+76,h=ch+134,x=x0-w/2,sw=Math.sin(Math.min(6,(t-t0)*4.2))*Math.exp(-(t-t0)*1.6)*.012,y=mix(-h-60,o.y??80,k);
 X.save();X.translate(x0,-300);X.rotate(sw);X.translate(-x0,300);steel(x,y,w,h);
 X.save();X.fillStyle=RED;rr(x+38,y+26,150,62,9);X.fill();X.fillStyle='#fff';F('Al',46);X.textAlign='center';X.fillText(o.n,x+113,y+73);X.restore();
 const rv=at(o.rev),tq=at(o.ask??o.rev)-3;X.textAlign='left';F('B7',44);X.fillStyle='#cfcad4';X.fillText(t<rv?(o.lab||'FIRST NAME'):(o.lab2||'TODAY'),x+210,y+73);
 // three lamps count down
 if(t<rv)for(let i=0;i<3;i++){const a=rv-3+i,on=t>=a;X.beginPath();X.arc(x+w-60-(2-i)*52,y+57,17,0,7);X.fillStyle=on?YEL:'#35323a';X.fill();if(on){X.save();X.globalAlpha=.4*Math.exp(-(t-a)*3)+.18;X.shadowColor=YEL;X.shadowBlur=40;X.fill();X.restore()}}
 row(t,[[t0+.25,o.ph||'? ? ?','y'],[o.ca??t0+.3,o.clue,'k'],[rv,o.name,'r']],x+38,y+102,NC,cw,ch,{seed:o.seed||+o.n||1});X.restore()}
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
function shot(r,n,a=[.5,.5,1],b=[a[0],a[1],a[2]*1.07],f,o={}){use(n);const i=SC.length;scene(r,(t,u)=>{const t0=at(r),t1=SC[i+1]?SC[i+1][0]:TL.dur,p=SC[i-1];if(u<.18&&p&&!o.cut){p[1](t,t-p[0],1);X.globalAlpha=cl(u/.18)}go(n,a,b,t,t0,t1+.2,{dim:o.dim||0});X.globalAlpha=1;X.globalAlpha=.75;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;if(f)f(t,u)},'photo')}
/* ---------- helpers for this film ---------- */
// club(scene number, place, picture, clue, name, word where the clue appears, label, crops)
function club(i,n,pic,clue,name,cw,lab,a=[.5,.5,1],b,o={}){const s='s'+i,rv=at(s+'.1')-.12,t0=at(s+'.0')-.3;CLUBAT.push([t0-.02,0]);cue('clank',t0+.3);cue('flap',t0+.3,8);cue('flap',cw,clue.length+4);for(const d of[3,2,1])cue('lamp',rv-d);cue('flap',rv,17);cue('bell',rv+.75);
 shot(t0,pic,a,b,t=>board(t,{n:String(n),t0,name,rev:rv,lab,lab2:o.lab2,clue,ca:cw,y:o.y}),o)}
// today's player of the club, full screen, with name, between the answer on the board and the story
const NOW={1:['mo_lee1','DANIEL JAMES'],2:['mo_ips1','LEIF DAVIS'],3:['mo_new1','DAN BURN'],4:['mo_mci1',"NICO O'REILLY"],5:['mo_ful1','ANTONEE ROBINSON'],6:['mo_liv1','VIRGIL VAN DIJK'],7:['mo_bre1','IGOR THIAGO'],8:['mo_sun1','GRANIT XHAKA'],9:['mo_bou1','JUSTIN KLUIVERT'],10:['mo_mun1','MATHEUS CUNHA'],11:['mo_eve1','JORDAN PICKFORD'],12:['mo_cov1','HAJI WRIGHT'],13:['mo_vil2','JOHN McGINN'],14:['mo_bri1','KAORU MITOMA'],15:['mo_hul1','OLI McBURNIE'],16:['mo_che2','PEDRO NETO'],17:['mo_for1','MORGAN GIBBS-WHITE'],18:['mo_ars1','BUKAYO SAKA'],19:['mo_pal1','DEAN HENDERSON'],20:['mo_tot1','MICKY VAN DE VEN']};
const who=(t,s,r=-9)=>wht(t,r,s,960,975,120),NL=1.55;
// ONE: too little time for two pictures, film.js shows the player instead of the old one
const ONE=new Set([1,5,6,7,8,10,11,13,14,18]);
const after=(i,n,d=1.7)=>{const r=at('s'+i+'.1')+d;CLUBAT.push([r,n]);const q=NOW[i];if(!q||ONE.has(i))return r;shot(r,P[q[0]],...(V[q[0]]||[]),t=>who(t,q[1],r+.1));return r+NL};
const S=(t,r,s,x,y,z,o)=>sign(t,r,s,x,y,z,o),sc=(...R)=>R.forEach(r=>cue('sign',r)),pc=(...R)=>R.forEach(r=>cue('print',r)),nc=(...R)=>R.forEach(r=>cue('pen',r));
// crossed-out name: sign and then a red pen cross on it
function no(t,r,rx,s,x,y,z,o={}){wht(t,r,s,x,y,z,o);const w=(TW(s,o.f||'B8',z)+z*1.1)/2;cross(t,rx,x,y,w*.86,z*.55,Math.max(16,z*.17),o.end!=null?{end:o.end}:{})}
// a list on flaps, L = [[ref,[row,row,...],[colours]], ...]
function list(t,t0,L,{x=960,y=120,n=17,cw=74,num=1}={}){const ch=cw*1.42,R=L[0][1].length,w=rowW(n,cw)+(num?150:76),h=R*(ch+16)+60,x0=x-w/2,k=back(cl((t-at(t0))/.5),1.1);X.save();X.translate(0,mix(-h-y-40,0,k));steel(x0,y,w,h);for(let r=0;r<R;r++){const yy=y+30+r*(ch+16);if(num){X.fillStyle='#cfcad4';F('B8',ch*.7);X.textAlign='center';X.fillText(r+1,x0+60,yy+ch*.75)}row(t,L.map(q=>[q[0],q[1][r],(q[2]||[])[r]||'k']),x0+(num?112:38),yy,n,cw,ch,{seed:r+3,al:'l'})}X.restore()}
// the wall: twenty lines in two columns. names appear one after the other
const ALL=['TOTTENHAM HOTSPUR','CRYSTAL PALACE','ARSENAL','NOTTINGHAM FOREST','CHELSEA','HULL CITY','BRIGHTON','ASTON VILLA','COVENTRY CITY','EVERTON','MANCHESTER UNITED','BOURNEMOUTH','SUNDERLAND','BRENTFORD','LIVERPOOL','FULHAM','MANCHESTER CITY','NEWCASTLE UNITED','IPSWICH TOWN','LEEDS UNITED'];
function wall(t,t0,r,{hide=0,step=.09}={}){const cw=42,ch=66,n=17,cwid=rowW(n,cw)+78,w=cwid*2+80,x0=960-w/2,y=92,h=10*(ch+17)+44,k=back(cl((t-at(t0))/.55),1);X.save();X.translate(0,mix(-h-150,0,k));steel(x0,y,w,h);for(let i=0;i<20;i++){const c=i<10?0:1,x=x0+30+c*(cwid+20),yy=y+30+(i%10)*(ch+17);X.fillStyle=RED;rr(x,yy+4,62,ch-8,7);X.fill();X.fillStyle='#fff';F('Al',34);X.textAlign='center';X.fillText(i+1,x+31,yy+ch*.68);row(t,[[t0,' '],[at(r)+(19-i)*step,hide?'? ? ?':ALL[i],i==0&&!hide?'r':'k']],x+74,yy,n,cw,ch,{seed:i+2,al:hide?undefined:'l'})}X.restore()}
// plain shirt with a giant T (our own drawing, no real kit)
function bigT(t,r){const k=back(cl((t-at(r))/.4),1.4);if(k<=0)return;X.save();X.translate(960,560);X.scale(k,k);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.fillStyle='#8fc7ee';X.beginPath();for(const[i,p]of[[-150,-380],[-290,-330],[-480,-90],[-330,20],[-250,-70],[-250,390],[250,390],[250,-70],[330,20],[480,-90],[290,-330],[150,-380]].entries())i?X.lineTo(...p):X.moveTo(...p);X.quadraticCurveTo(0,-290,-150,-380);X.fill();X.shadowColor='transparent';X.save();X.clip();X.fillStyle='#fff';X.fillRect(-250,-250,500,120);X.fillRect(-62,-250,124,700);X.restore();X.restore()}
// HULL CITY in giant letters; A and O with a hole that gets coloured in
function letters(t,r,ra,ro,rn){const a=at(ra),n=at(rn),k=back(cl((t-at(r))/.4),1.3);if(k<=0)return;X.textAlign='center';X.lineJoin='round';const big=(s,x,y,z)=>{F('B8',z);X.lineWidth=z*.05;X.strokeStyle='#000';X.strokeText(s,x,y);X.fillStyle='#fff';X.fillText(s,x,y)};X.save();X.translate(960,430);X.scale(k,k);big('HULL CITY',0,130,430);X.restore();
 if(t>n){hand(t,rn,'0 holes',960,860,200)}else{[[a,'A',700],[at(ro),'O',1220]].forEach(([b,c,x])=>{const q=back(cl((t-b)/.3),1.6);if(q<=0)return;X.save();X.translate(x,860);X.scale(q,q);const f=cl((t-b-.25)/.3);if(f>0){X.fillStyle=RED;X.save();X.beginPath();X.rect(-70,60-200*f,140,200*f);X.clip();if(c=='A'){X.beginPath();X.moveTo(0,-92);X.lineTo(34,30);X.lineTo(-34,30);X.fill()}else{rr(-38,-88,76,176,30);X.fill()}X.restore()}big(c,0,115,320);X.restore()})}}
