/* ---------- school look: chalkboard wall, register with 35 boxes, slate and exercise-book labels, teacher's notes, rubber stamps ---------- */
const PEN='#1f3f96',RINK='#c8142b',OKG='#2f8f4e',SLATE='#1e4a3d',WOOD='#a9743c',PAPER='#fbf7ea';
const shade=(y0,a=.85)=>{const g=X.createLinearGradient(0,y0,0,H);g.addColorStop(0,'rgba(8,6,8,0)');g.addColorStop(1,`rgba(8,6,8,${a})`);X.fillStyle=g;X.fillRect(0,y0,W,H-y0)};
// name, years in the Premier League, league level of each season 1992/93 to 2026/27 (original22/engine/data.js), points until summer 2026
const C={1:['OLDHAM ATHLETIC','11222333333333333333333333444455544',89],2:['SHEFFIELD UNITED','11222222222222122223333332211221222',225],3:['IPSWICH TOWN','11122222112222222222222222233332121',246],4:['QUEENS PARK RANGERS','11112222233322222221121222222222222',308],5:['WIMBLEDON','111111112222',391],6:['SHEFFIELD WEDNESDAY','11111111222332222233222222222332223',392],7:['NORWICH CITY','11122222222212222321112122212122222',402],8:['COVENTRY CITY','11111111122222222222333334332222221',409],9:['NOTTINGHAM FOREST','12111212222223332222222222222211111',418],10:['MIDDLESBROUGH','12211211111111111222222212222222222',661],12:['LEEDS UNITED','11111111111122233322222222221112211',867],13:['CRYSTAL PALACE','12122122222212222222211111111111111',756],14:['BLACKBURN ROVERS','11111112211111111111222223222222222',970],15:['SOUTHAMPTON','11111111111112222332111111111112122',1100],16:['MANCHESTER CITY','11112232121111111111111111111111111',1958],17:['ASTON VILLA','11111111111111111111111122211111111',1618],19:['EVERTON','1'.repeat(35),1747],20:['TOTTENHAM','1'.repeat(35),1992],21:['CHELSEA','1'.repeat(35),2366],22:['LIVERPOOL','1'.repeat(35),2402],23:['ARSENAL','1'.repeat(35),2473],24:['MANCHESTER UNITED','1'.repeat(35),2614]};
const YRS=i=>[...C[i][1]].filter(c=>c=='1').length,PLACE=i=>i<11?23-i:i<18?24-i:25-i;
// chalk: text with small holes in it
const CH=(()=>{const c=cvs(600,300),g=c.getContext('2d');for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${.25+rnd(i+5)*.6})`;g.fillRect(rnd(i)*600,rnd(i+9e3)*300,1+rnd(i+77)*2.4,1+rnd(i+99)*1.6)}return c})();
const CC={};function chalk(s,x,y,z,c='#f7f5ea',f='GH'){const k=s+z+c+f;if(!CC[k]){F(f,z);const w=Math.ceil(X.measureText(s).width+z*.5),h=Math.ceil(z*1.5),q=cvs(w,h),g=q.getContext('2d');g.font=z+'px '+f;g.textAlign='center';g.fillStyle=c;g.fillText(s,w/2,z*1.08);g.globalCompositeOperation='destination-out';for(let a=0;a<w;a+=600)for(let b=0;b<h;b+=300)g.drawImage(CH,a,b);CC[k]=q}const q=CC[k];X.drawImage(q,x-q.width/2,y-z*1.08)}
const BOARD=(()=>{const c=cvs(W,H),g=c.getContext('2d'),q=g.createRadialGradient(960,480,100,960,540,1200);q.addColorStop(0,'#2b6552');q.addColorStop(1,'#143a2f');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.strokeStyle=`rgba(255,255,255,${.012+rnd(i)*.03})`;g.lineWidth=20+rnd(i+3)*90;g.beginPath();const x=rnd(i+11)*W,y=rnd(i+12)*H;g.moveTo(x,y);g.quadraticCurveTo(x+200,y+rnd(i)*90-45,x+300+rnd(i+4)*300,y+rnd(i+6)*160-80);g.stroke()}const w=g.createLinearGradient(0,0,0,H);w.addColorStop(0,'#c08a4e');w.addColorStop(1,'#8a5a2b');g.strokeStyle=w;g.lineWidth=64;g.strokeRect(20,20,W-40,H-40);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=6;g.strokeRect(54,54,W-108,H-108);return c})();
const WALLS=[];function wall(t,a,n){const u=t-a,i=io(cl(u/.3)),o2=io(cl((u-.78)/.34));if(u<0||o2>=1)return;const y=-H*(1-i)-H*o2;X.save();X.translate(0,y);X.drawImage(BOARD,0,0);chalk('NUMBER',960,300,130);const w=cl((u-.12)/.3);X.save();X.beginPath();X.rect(300,300,1320*w,760);X.clip();chalk(String(n),960,860,620,'#ffe27a');X.restore();X.restore()}
// paper label strips
function strip(t,r,s,x,y,z,{end,rot=0,bg=PAPER,c='#1d1b1c',f='B8',edge=PEN,wood=0}={}){const a=at(r),k=back(cl((t-a)/.32),1.4);if(t<a||end!=null&&t>at(end))return;while(TW(s,f,z)+z*1.15>1780)z-=3;const w=TW(s,f,z)+z*1.15,h=z*1.42;X.save();X.translate(x,y+(1-k)*60);X.rotate(rot*Math.PI/180);X.globalAlpha=cl((t-a)/.12);X.scale(mix(.7,1,k),mix(.7,1,k));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=30;X.shadowOffsetY=10;if(wood){X.fillStyle=WOOD;rr(-w/2-16,-h/2-16,w+32,h+32,10);X.fill();X.shadowColor='transparent'}X.fillStyle=bg;rr(-w/2,-h/2,w,h,wood?4:10);X.fill();X.shadowColor='transparent';if(!wood){X.strokeStyle=edge;X.lineWidth=5;rr(-w/2+10,-h/2+10,w-20,h-20,5);X.stroke()}else{X.strokeStyle='rgba(0,0,0,.4)';X.lineWidth=4;X.strokeRect(-w/2,-h/2,w,h)}X.fillStyle=c;F(f,z);X.textAlign='center';X.fillText(s,0,z*.35);X.restore()}
const S=(t,r,s,x,y,z,o={})=>strip(t,r,s,x,y,z,{bg:SLATE,c:'#fffdf0',wood:1,...o}),wh=(t,r,s,x,y,z,o={})=>strip(t,r,s,x,y,z,o),sc=(...R)=>R.forEach(r=>cue('sign',r));
// rubber stamp
function stamp(t,r,s,x,y,z,{c=RINK,rot=-8,end}={}){const a=at(r),u=t-a;if(u<0||end!=null&&t>at(end))return;const k=1+1.4*(1-out(cl(u/.14))),w=TW(s,'Al',z)+z*.8,h=z*1.45;X.save();X.translate(x,y);X.rotate(rot*Math.PI/180);X.scale(k,k);X.globalAlpha=cl(u/.08)*.96;X.fillStyle='rgba(255,252,240,.88)';rr(-w/2,-h/2,w,h,16);X.fill();X.strokeStyle=c;X.lineWidth=z*.09;rr(-w/2+10,-h/2+10,w-20,h-20,12);X.stroke();X.fillStyle=c;F('Al',z);X.textAlign='center';X.fillText(s,0,z*.36);X.restore()}
// the register: club name in blue ink, 35 boxes, years counted; pts = points of the six who never missed
const PG=(()=>{const c=cvs(1780,360),g=c.getContext('2d');g.fillStyle=PAPER;g.beginPath();g.roundRect(0,0,1780,360,8);g.fill();g.strokeStyle='rgba(60,110,190,.28)';g.lineWidth=2;for(let y=46;y<350;y+=44){g.beginPath();g.moveTo(0,y);g.lineTo(1780,y);g.stroke()}g.strokeStyle='rgba(200,20,43,.45)';g.lineWidth=3;g.beginPath();g.moveTo(92,0);g.lineTo(92,360);g.stroke();for(const y of[90,270]){g.fillStyle='#2a2526';g.beginPath();g.arc(46,y,17,0,7);g.fill()}return c})();
function boxes(L,x,y,b,gap,p,num=1){for(let j=0;j<L.length;j++){const k=back(cl((p*35-j)/1.6),1.5);if(k<=0)break;const v=+L[j],X0=x+j*(b+gap),ok=v==1;X.save();X.translate(X0+b/2,y+b/2);X.scale(k,k);X.fillStyle=ok?OKG:['','','#ef8b7d','#dd5146','#b32433','#7d1023'][v];rr(-b/2,-b/2,b,b,b*.16);X.fill();if(ok){X.strokeStyle='#fff';X.lineWidth=b*.13;X.lineCap='round';X.beginPath();X.moveTo(-b*.24,b*.02);X.lineTo(-b*.06,b*.2);X.lineTo(b*.26,-b*.2);X.stroke()}else if(num){X.fillStyle='#fff';F('B8',b*.78);X.textAlign='center';X.fillText(v,0,b*.28)}X.restore()}}
function reg(t,a,i,{end,pts=0,fill=1.5}={}){const u=t-a;if(u<0||end!=null&&t>end+.25)return;const k=back(cl(u/.4),1.1),o2=end!=null?io(cl((t-end)/.25)):0;shade(560,.6*(1-o2));X.save();X.translate(70,686+(1-k)*460+o2*460);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.shadowOffsetY=14;X.drawImage(PG,0,0);X.shadowColor='transparent';const[c,L,p]=C[i];let z=124;while(TW(c,'Ka',z)>(pts?990:1080))z-=4;const w=cl((u-.2)/.5);X.save();X.beginPath();X.rect(100,0,1200*w,200);X.clip();X.textAlign='left';X.fillStyle=PEN;F('Ka',z);X.fillText(c,122,132);X.restore();
 const q=cl((u-.35)/fill),b=38,g=7.8;boxes(L,122,196,b,g,q);X.fillStyle='#5b5552';F('B7',34);X.textAlign='center';for(const[j,s]of[[0,"'92"],[8,"2000"],[18,'2010'],[28,'2020'],[34,'now']])if(q*35>j)X.fillText(s,122+j*(b+g)+b/2,286);
 const n=[...L.slice(0,Math.ceil(q*35))].filter(x=>x=='1').length;X.textAlign='right';X.fillStyle=RINK;if(pts){const v=Math.round(p*out(cl((u-.5)/1.6)));F('Al',118);X.fillText(v.toLocaleString('en-GB'),1510,128);F('B8',56);X.textAlign='left';X.fillText('POINTS',1530,124)}else{F('Al',118);X.fillText(n,1420,130);F('B8',56);X.textAlign='left';X.fillText('OF 35 YEARS',1442,122)}
 if(L.length<35&&q>=1){X.fillStyle=RINK;F('Ka',50);X.textAlign='left';X.fillText('?',122+L.length*(b+g)+4,234)}X.restore();if(q>=1&&!pts)pen(t,a+.35+fill+.05,ring(1572,686+90,262,80),{w:9,d:.4,end:end!=null?end:undefined})}
// teacher's note: a page from an exercise book, red pen
function note(t,r,L,{x=1430,y=690,rot=3,z=92,end}={}){const a=at(r),u=t-a,k=back(cl(u/.3),1.6);if(u<0||end!=null&&t>at(end))return;let w=0;for(const l of L)w=Math.max(w,TW(l,'Ka',z));w+=170;const h=L.length*z*1.14+90;X.save();X.translate(x,y);X.rotate(rot*Math.PI/180);X.scale(k,k);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=36;X.shadowOffsetY=14;X.fillStyle='#fff6b8';X.fillRect(-w/2,-h/2,w,h);X.shadowColor='transparent';X.strokeStyle='rgba(60,110,190,.3)';X.lineWidth=2;for(let q=-h/2+50;q<h/2-8;q+=z*.57){X.beginPath();X.moveTo(-w/2,q);X.lineTo(w/2,q);X.stroke()}X.strokeStyle='rgba(200,20,43,.5)';X.lineWidth=3;X.beginPath();X.moveTo(-w/2+50,-h/2);X.lineTo(-w/2+50,h/2);X.stroke();X.fillStyle='rgba(255,255,255,.55)';X.save();X.translate(0,-h/2);X.rotate(-.05);X.fillRect(-90,-22,180,48);X.restore();X.fillStyle=RINK;F('Ka',z);X.textAlign='center';L.forEach((l,i)=>X.fillText(l,26,-h/2+44+z*(.84+i*1.14)));X.restore()}
// rank, small, top left: red pen on a paper dot
tag=function(n,k=1){X.save();X.translate(108,100);X.scale(back(k,2),back(k,2));X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=18;X.fillStyle=PAPER;X.beginPath();X.arc(0,0,66,0,7);X.fill();X.shadowColor='transparent';X.strokeStyle=RINK;X.lineWidth=7;X.beginPath();X.arc(0,0,54,.3,6.9);X.stroke();X.fillStyle=RINK;F('Al',58);X.textAlign='center';X.fillText(n,0,21);X.restore()};
// all pictures of one script line. L(scene,line,[words where pictures 2,3.. start],draw). Keys s07c1, s07c2 ..
function L(i,j,W2=[],f,o={}){const q='s'+i+'.'+j,kk='s'+String(i).padStart(2,'0')+'abcdefghijkl'[j],K=[1,2,3,4,5,6,7,8].map(n=>kk+n).filter(k=>k in P),R=[o.from||q+"-.15",...W2.map(w=>typeof w=='string'?(/^s\d+\./.test(w)?w:q+':'+w+'-.15'):w)];if(!K.length){console.log('NO LINE PICTURE '+kk);K.push(kk+1)}if(K.length<R.length)console.log('FEWER PICTURES '+kk+' '+K.length+' of '+R.length);K.slice(0,R.length).forEach((k,n)=>shot(R[n],k,...(V[k]||[]),f,o))}
const NAMES=[];/* [word, name, until (word or seconds)]: a white name strip at the top */
const ln=(s,i)=>LN.filter(q=>q.scene==s)[i],late=(s,i,d=.75)=>ln(s,i).end-d;
const jk=(i,j,Lz,o={},d)=>{const r=late('s'+i,j,d);cue('note',r);return t=>note(t,r,Lz,o)};
/* club(scene): chalkboard with the number, then the first photo with the register over it for the whole first line */
function club(i,W2=[],o={}){const q='s'+i+'.0',t0=at(q)-.72,e=ln('s'+i,0).end+.1;WALLS.push([t0,PLACE(i)]);CLUBAT.push([at(q)+.2,PLACE(i)]);cue('wall',t0);const a=at(q)+.2;cue('reg',a+.35,YRS(i));cue('circle',a+1.95);L(i,0,W2,t=>{reg(t,a,i,{end:o.end?at(o.end):undefined,pts:o.pts,fill:o.fill});o.f&&o.f(t)})}
/* opening: chalkboard date, then the empty chairs, the register, the riddle */
use('s00a1');scene(-1,(t,u)=>{photo('s00a1',[.5,.45,1.02+t*.012]);X.globalAlpha=.55;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;S(t,-.5,'AUGUST 1992',960,890,210,{end:'s0.0:The-.2'});S(t,'s0.0:first-.1','FIRST DAY AT SCHOOL',960,890,180)},'photo');sc('s0.0:first-.1');
{const kk=['s00a2','s00a3'];shot('s0.0:school/2-.15',kk[0],...(V[kk[0]]||[]),t=>{S(t,'s0.0:Premier-.1','THE PREMIER LEAGUE',960,890,180)});shot('s0.0:twentytwo-.15',kk[1],...(V[kk[1]]||[]),t=>S(t,'s0.0:twentytwo-.1','22 CLUBS',960,890,220));sc('s0.0:Premier-.1','s0.0:twentytwo-.1')}
L(0,1,['One','One/2','And'],t=>{stamp(t,'s0.1:nine-.1','9 ABSENT',960,800,190,{end:'s0.1:One-.15'});S(t,'s0.1:four-.1','4 FLOORS DOWN',960,890,190,{end:'s0.1:One/2-.15'});S(t,'s0.1:seven-.1','SENT HOME: 7 TIMES',960,890,180,{end:'s0.1:And-.15'});wh(t,'s0.1:lost-.1','NAME: LOST',960,890,200)});cue('stamp','s0.1:nine-.1');sc('s0.1:four-.1','s0.1:seven-.1','s0.1:lost-.1');
{const a=at('s0.2:Thirtyfive-.1');cue('reg',a+.2,35);L(0,2,['Thirtyfive'],t=>{const u=t-a;if(u<0)return;shade(300,.9);boxes('1'.repeat(35),84,640,43,7.2,cl(u/1.6),0);S(t,'s0.2:How-.1','HOW MANY FOR YOUR CLUB ?',960,860,140)});sc('s0.2:How-.1')}
L(0,3,['After','And'],t=>{S(t,'s0.3:last-.1','LAST: 22 OF 22',960,890,210,{end:'s0.3:And-.15'});S(t,'s0.3:one/2-.1','= NUMBER 1 ON THIS LIST',960,890,170)});sc('s0.3:last-.1','s0.3:one/2-.1');
L(0,4,['Yes'],jk(0,4,['Sofa: feet down,','please'],{x:1400,y:800}));
/* 22 Oldham */
club(1,['Oldham'],{});
L(1,1,['They/2','out','fell'],t=>{S(t,'s1.1:three-.1','3 GAMES, 3 WINS NEEDED',960,890,170,{end:'s1.1:They/2-.15'});stamp(t,'s1.1:They/2+.1','3 OUT OF 3',960,800,180,{c:OKG,end:'s1.1:out-.15'});S(t,'s1.1:level-.1','LEVEL 5',960,890,230)});cue('stamp','s1.1:They/2+.1');sc('s1.1:three-.1','s1.1:level-.1');
L(1,2,['At','across','Then'],t=>{wh(t,'s1.2:Frank-.1','FRANK ROTHWELL',960,890,170,{end:'s1.2:At-.15'});S(t,'s1.2:seventy-.1','70 YEARS OLD, ALONE',960,890,170,{end:'s1.2:Then-.15'});S(t,'s1.2:again-.1','AGAIN, AT 73',960,890,200)});sc('s1.2:Frank-.1','s1.2:seventy-.1','s1.2:again-.1');
L(1,3,['even'],jk(1,3,['0 : 0 ?','Wonderful!'],{z:120}));
/* 21 Sheffield United */
club(2,['Sheffield']);
L(2,1,['one','Brian'],t=>{S(t,'s2.1:Five-.1','MINUTE 5',960,890,230,{end:'s2.1:one-.15'});S(t,'s2.1:Brian-.1','BRIAN DEANE: GOAL No. 1',960,890,170)});sc('s2.1:Five-.1','s2.1:Brian-.1');
L(2,2,['After','So','He','And/2'],t=>{S(t,'s2.2:August-.1','CHRISTMAS PARTY: AUGUST',960,890,165,{end:'s2.2:And/2-.15'})});sc('s2.2:August-.1');
L(2,3,['They'],jk(2,3,['Dear Santa,','please send 3 points'],{z:84,x:1370}));
/* 20 Ipswich */
club(3,['Ipswich']);
L(3,1,['They'],t=>{const e='s3.1:They-.15';[['Up','2023: UP',OKG],['Up/2','2024: UP',OKG],['Down','2025: DOWN',RINK],['Up/3','2026: UP',OKG]].forEach(([w,s,c],i)=>wh(t,'s3.1:'+w+'-.1',s,300+i*440,[780,680,860,700][i],96,{c,end:e}));S(t,'s3.1:every-.1','EVERY SINGLE YEAR',960,890,190)});sc(...['Up','Up/2','Down','Up/3','every'].map(w=>'s3.1:'+w+'-.1'));
L(3,2,['George','Better','One/2'],t=>{S(t,'s3.2:fifth-.1','2001: PLACE 5',960,890,210,{end:'s3.2:One/2-.15'});stamp(t,'s3.2:out-.1','OUT AGAIN',960,800,190)});sc('s3.2:fifth-.1');cue('stamp','s3.2:out-.1');
L(3,3,['Ipswich'],jk(3,3,['Mind the sofa!'],{z:110}));
/* 19 QPR */
club(4,['Queens']);
L(4,1,['Above','Above/2','Above/3'],t=>{S(t,'s4.1:best-.1','1993: BEST IN LONDON',960,890,180,{end:'s4.1:Above-.15'});[['Above','ARSENAL'],['Above/2','TOTTENHAM'],['Above/3','CHELSEA']].forEach(([w,s],i)=>wh(t,'s4.1:'+w+'+.1','ABOVE '+s,960,890,190,{end:i<2?'s4.1:Above/'+(i+2)+'-.15':undefined}))});sc('s4.1:best-.1','s4.1:Above+.1','s4.1:Above/2+.1','s4.1:Above/3+.1');
L(4,2,['Unless'],jk(4,2,['Hour 3:','the corner kicks'],{z:100}));
/* 18 Wimbledon */
club(5,['And','Wimbledon']);
L(5,1,['That'],t=>S(t,'s5.1:where-.1','WHERE ARE THEY TODAY ?',960,890,170));sc('s5.1:where-.1');
L(5,2,['newspapers'],jk(5,2,['Who was it ?!'],{z:120}));
/* 17 Sheffield Wednesday */
club(6,['And','Sheffield']);
L(6,1,['Then','Four','They/3'],t=>{const e='s6.1:Four-.15';[['Wembley','1'],['Then','2'],['again/2','3'],['again/3','4']].forEach(([w,n],i)=>stamp(t,'s6.1:'+w+'-.05','WEMBLEY '+n,[430,1420,560,1380][i],[660,700,890,920][i],110,{rot:[-7,5,3,-5][i],end:e}));S(t,'s6.1:two-.1','2 CUP FINALS',960,890,210,{end:'s6.1:They/3-.15'});stamp(t,'s6.1:lost-.1','LOST, LOST',960,800,190)});['Wembley-.05','Then-.05','again/2-.05','again/3-.05','lost-.1'].forEach(w=>cue('stamp','s6.1:'+w));sc('s6.1:two-.1');
L(6,2,['And'],jk(6,2,['Fridge magnet: 0','Cup: 0']));
/* 16 Norwich */
club(7,['Norwich']);
L(7,1,['Minus','And','No/2'],t=>{S(t,'s7.1:Minus-.1','61 GOALS : 65 GOALS',960,890,180,{end:'s7.1:And-.15'});S(t,'s7.1:third-.1','PLACE 3 !',960,890,230,{end:'s7.1:No/2-.15'})});sc('s7.1:Minus-.1','s7.1:third-.1');
L(7,2,['No','And/2','No/2','And/3'],t=>{S(t,'s7.2:won-.1','BAYERN 1 : 2 NORWICH',960,890,180,{end:'s7.2:And/2-.15'});stamp(t,'s7.2:seven-.1','SENT HOME x 7',960,800,180,{end:'s7.2:And/3-.15'});stamp(t,'s7.2:six-.1','CAME BACK x 6',960,800,180,{c:OKG})});sc('s7.2:won-.1');cue('stamp','s7.2:seven-.1');cue('stamp','s7.2:six-.1');
L(7,3,['That/2'],jk(7,3,['Meow.'],{z:170}));
/* 15 Coventry */
club(8,['And']);
L(8,1,['Coventry','So','They','But','And/4'],t=>{S(t,'s8.1:traffic-.1','TRAFFIC JAM',960,890,210,{end:'s8.1:So-.15'});S(t,'s8.1:fifteen-.1','15 MINUTES LATE',960,890,200,{end:'s8.1:They-.15'});stamp(t,'s8.1:stay-.1','SAVED',960,800,220,{c:OKG,end:'s8.1:But-.15'});S(t,'s8.1:But-.1','2001: OUT',960,890,210,{end:'s8.1:And/4-.15'});S(t,'s8.1:back-.1','2026: BACK',960,890,220)});sc('s8.1:traffic-.1','s8.1:fifteen-.1','s8.1:But-.1','s8.1:back-.1');cue('stamp','s8.1:stay-.1');
L(8,2,['I'],jk(8,2,['Homework 2001: 4 / 10','See me!'],{z:82,x:1360}));
/* 14 Forest */
club(9,['Nottingham']);
L(9,1,['In/2','So','after','and/3'],t=>{S(t,'s9.1:played-.1','THE SAME GAME, AGAIN',960,890,170,{end:'s9.1:In/2-.15'});S(t,'s9.1:not-.1','"NOT FAIR"',960,890,220,{end:'s9.1:they-.15'});wh(t,'s9.1:gave-.1','HERE IS YOUR GOAL',960,890,190)});sc('s9.1:played-.1','s9.1:not-.1','s9.1:gave-.1');
L(9,2,['The/3'],t=>S(t,'s9.2:goalkeeper-.1','THE GOALKEEPER',960,890,220));sc('s9.2:goalkeeper-.1');
L(9,3,['who'],jk(9,3,['Career goals: 0'],{z:104}));
/* 13 Middlesbrough */
club(10,['And']);
L(10,1,['Twentythree','So','league','And','And/2'],t=>{S(t,'s10.1:Twentythree-.1','23 PLAYERS ABSENT',960,890,190,{end:'s10.1:So-.15'});S(t,'s10.1:do-.1','NO GAME TODAY',960,890,200,{end:'s10.1:league-.15'});stamp(t,'s10.1:three-.1','- 3 POINTS',960,800,210,{end:'s10.1:And-.15'});S(t,'s10.1:By-.1','DOWN, BY 2 POINTS',960,890,200,{end:'s10.1:And/2-.15'});wh(t,'s10.1:Coventry-.1','COVENTRY: 15 MINUTES LATE',960,890,155)});sc('s10.1:Twentythree-.1','s10.1:do-.1','s10.1:By-.1','s10.1:Coventry-.1');cue('stamp','s10.1:three-.1');
L(10,2,['But'],jk(10,2,['Late: OK','Absent: NOT OK'],{z:100}));
/* half time: which six? */
CLUBAT.push([at('s11.0-.2'),0]);{const q=ln('s11',0),a=at('s11.0:You-.1'),b=q.end+.15;cue('tick5',b);L(11,0,['And','Which'],t=>{S(t,'s11.0:Twelve-.1','12 CLUBS LEFT',960,890,210,{end:'s11.0:And-.15'});if(t>at('s11.0:And-.1')&&t<at('s11.0:Which-.15')){shade(500,.8);boxes('1'.repeat(35),84,800,43,7.2,cl((t-at('s11.0:And-.1'))/1.6),0)}S(t,'s11.0:Which-.1','WHICH 6 NEVER MISSED A DAY ?',960,890,145);if(t>b-.4&&t<b+3.2){const n=Math.max(1,5-Math.floor((t-b)/.62)),k=back(cl((t-b-(5-n)*.62)/.2),1.5);X.save();X.translate(960,440);X.scale(k,k);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.fillStyle=PAPER;X.beginPath();X.arc(0,0,210,0,7);X.fill();X.shadowColor='transparent';X.strokeStyle=RINK;X.lineWidth=16;X.stroke();X.fillStyle=RINK;F('Al',270);X.textAlign='center';X.fillText(n,0,96);X.restore()}});sc('s11.0:Twelve-.1','s11.0:Which-.1')}
/* 12 Leeds */
club(12,['Leeds']);
L(12,1,['They/2','Eric','And','And/2'],t=>{S(t,'s12.1:champions-.1','CHAMPIONS OF ENGLAND',960,890,180,{end:'s12.1:And-.15'});S(t,'s12.1:twentyone-.1','21 AWAY GAMES',960,890,210,{end:'s12.1:And/2-.15'});stamp(t,'s12.1:not-.1','WINS: 0',960,790,240)});sc('s12.1:champions-.1','s12.1:twentyone-.1');cue('stamp','s12.1:not-.1');
L(12,2,['when'],jk(12,2,['Hello mum!'],{z:130}));
/* 11 Palace */
club(13,['Crystal']);
L(13,1,['No','Do/2','Oldham/2'],t=>{S(t,'s13.1:fortynine-.1','49 POINTS, AND OUT',960,890,190,{end:'s13.1:Do/2-.15'});S(t,'s13.1:two-.1','OLDHAM: 49 POINTS + 2 GOALS',960,890,145)});sc('s13.1:fortynine-.1','s13.1:two-.1');
L(13,2,['between'],jk(13,2,['Do not go now!'],{z:112}));
/* 10 Blackburn */
club(14,['And'],{end:'s14.0:And+.2'});
L(14,1,['thirtyfour','Four','That','And','It'],t=>{S(t,'s14.1:Blackburn-.1','1995: CHAMPIONS',960,890,200,{end:'s14.1:thirtyfour-.15'});stamp(t,'s14.1:relegated-.1','1999: OUT',960,800,210,{end:'s14.1:And-.15'});S(t,'s14.1:chicken-.1','A CHICKEN',960,890,230)});sc('s14.1:Blackburn-.1','s14.1:chicken-.1');cue('stamp','s14.1:relegated-.1');
L(14,2,[],jk(14,2,['Player of the match'],{z:92,x:1380}));
/* 9 Southampton */
club(15,['And']);
L(15,1,['I','Please','So','For','He/2'],t=>{S(t,'s15.1:George-.1','"I AM GEORGE WEAH"',960,890,190,{end:'s15.1:Please-.15'});wh(t,'s15.1:cousin-.1','"TAKE MY COUSIN"',960,890,190,{end:'s15.1:So-.15'});S(t,'s15.1:fiftythree-.1','53 MINUTES',960,890,220,{end:'s15.1:He/2-.15'});stamp(t,'s15.1:not-.1','WRONG NUMBER',960,800,180)});sc('s15.1:George-.1','s15.1:cousin-.1','s15.1:fiftythree-.1');cue('stamp','s15.1:not-.1');
L(15,2,['Hello'],jk(15,2,['Signed: my mum'],{z:108}));
/* 8 City */
club(16,['And']);
L(16,1,['City','So','But','And/2'],t=>{S(t,'s16.1:draw-.1','"A DRAW IS ENOUGH"',960,890,190,{end:'s16.1:So-.15'});S(t,'s16.1:wastes-.1','TICK, TOCK',960,890,210,{end:'s16.1:But-.15'});stamp(t,'s16.1:not-.1','NOT ENOUGH',960,800,200,{end:'s16.1:And/2-.15'});S(t,'s16.1:three-.1','LEVEL 3',960,890,230)});sc('s16.1:draw-.1','s16.1:wastes-.1','s16.1:three-.1');cue('stamp','s16.1:not-.1');
L(16,2,['In'],jk(16,2,['Saved: 2 minutes','Lost: 4 years']));
/* 7 Villa */
club(17,['Second','And']);
L(17,1,['Then','And'],t=>{S(t,'s17.1:ten-.1','10 WINS IN A ROW',960,890,200,{end:'s17.1:And-.15'});stamp(t,'s17.1:back-.1','BACK',960,790,240,{c:OKG})});sc('s17.1:ten-.1');cue('stamp','s17.1:back-.1');
L(17,2,['I/2'],jk(17,2,['Greetings from','the second division'],{z:86}));
/* the six */
CLUBAT.push([at('s18.0-.2'),0]);L(18,0,['Tottenham','Chelsea','Liverpool','Arsenal','Manchester','The/2','So'],t=>{const M=[['Everton','EVERTON','Tottenham'],['Tottenham','TOTTENHAM','Chelsea'],['Chelsea','CHELSEA','Liverpool'],['Liverpool','LIVERPOOL','Arsenal'],['Arsenal','ARSENAL','Manchester'],['Manchester','MANCHESTER UNITED','The/2']];for(const[w,s,e]of M)S(t,'s18.0:'+w+'-.08',s,960,890,200,{end:'s18.0:'+e+'-.15'});S(t,'s18.0:So-.1','NOW WE COUNT EVERY POINT',960,890,160)},{});sc(...['Everton-.08','Tottenham-.08','Chelsea-.08','Liverpool-.08','Arsenal-.08','Manchester-.08','So-.1'].map(w=>'s18.0:'+w));
L(18,1,['And'],t=>{S(t,'s18.1:Who-.1','YOUR NUMBER 1 ?',960,890,220,{end:'s18.1:And-.15'});S(t,'s18.1:last-.1','LAST AFTER WEEK 1',960,890,190)});sc('s18.1:Who-.1','s18.1:last-.1');
/* 6 Everton */
club(19,['Everton'],{pts:1});
L(19,1,['After','Then','And/2','Everton/2'],t=>{S(t,'s19.1:nineteen-.1','MAY 1994',960,890,200,{end:'s19.1:After-.15'});S(t,'s19.1:two-.1','0 : 2',560,890,240,{end:'s19.1:Then-.15'});S(t,'s19.1:Then-.1','1 : 2',560,890,240,{end:'s19.1:Two/3-.1'});S(t,'s19.1:Two/3-.1','2 : 2',560,890,240,{end:'s19.1:And/2-.15'});S(t,'s19.1:Three-.1','3 : 2',960,890,260,{end:'s19.1:Everton/2-.15'});stamp(t,'s19.1:stay-.1','STILL HERE',960,800,200,{c:OKG})});sc('s19.1:nineteen-.1','s19.1:two-.1','s19.1:Then-.1','s19.1:Two/3-.1','s19.1:Three-.1');cue('stamp','s19.1:stay-.1');
L(19,2,['The'],jk(19,2,['Finished: 08:59'],{z:104}));
/* 5 Tottenham */
club(20,[],{fill:.7});
L(20,1,['One','That','I'],t=>{S(t,'s20.1:how-.1','HOW MANY POINTS ?',960,890,190,{end:'s20.1:One-.15'});S(t,'s20.1:One-.1','1,992 POINTS',960,890,230,{end:'s20.1:That-.15'});S(t,'s20.1:That-.1','1992',960,890,300)});sc('s20.1:how-.1','s20.1:One-.1','s20.1:That-.1');
L(20,2,['Then','They/3','before'],t=>{stamp(t,'s20.2:minus-.1','- 12 POINTS',960,800,210,{end:'s20.2:Then-.15'});stamp(t,'s20.2:all-.1','+ 12 POINTS',960,800,210,{c:OKG})});cue('stamp','s20.2:minus-.1');cue('stamp','s20.2:all-.1');
L(20,3,['And'],jk(20,3,['Date: 1992. Good.'],{z:96}));
/* 4 Chelsea */
club(21,['Chelsea'],{pts:1});
L(21,1,['But','In/3','After'],t=>{S(t,'s21.1:Five-.1','5 x CHAMPIONS',960,890,210,{end:'s21.1:But-.15'});wh(t,'s21.1:Vinnie-.1','VINNIE JONES',960,890,200,{end:'s21.1:In/3-.15'});S(t,'s21.1:three-.1','3 SECONDS',960,890,250)});sc('s21.1:Five-.1','s21.1:Vinnie-.1','s21.1:three-.1');
L(21,2,['He'],jk(21,2,['Seat reserved'],{z:112}));
/* 3 Liverpool */
club(22,['Liverpool'],{pts:1});
L(22,1,['And','It','Klopp','In/2'],t=>{S(t,'s22.1:eighteen-.1','18 TITLES',960,890,230,{end:'s22.1:And-.15'});S(t,'s22.1:twenty-.1','2020 !',960,890,260,{end:'s22.1:In/2-.15'});S(t,'s22.1:computer-.1','TOO MANY COMPUTER GAMES',960,890,155)});sc('s22.1:eighteen-.1','s22.1:twenty-.1','s22.1:computer-.1');
L(22,2,['and'],jk(22,2,['Signed: every mum'],{z:94}));
/* 2 Arsenal */
club(23,['Arsenal'],{pts:1});
L(23,1,['That','And','Later','And/2'],t=>{S(t,'s23.1:forty-.1','40 GOALS IN 42 GAMES',960,890,175,{end:'s23.1:And-.15'});S(t,'s23.1:two-.1','2 CUPS',960,890,240,{end:'s23.1:Later-.15'});S(t,'s23.1:without-.1','0 DEFEATS',960,890,230,{end:'s23.1:And/2-.15'});stamp(t,'s23.1:champions-.1','CHAMPIONS',960,800,210,{c:OKG})});sc('s23.1:forty-.1','s23.1:two-.1','s23.1:without-.1');cue('stamp','s23.1:champions-.1');
L(23,2,['you'],jk(23,2,['Chapter 12,','still 0 : 0'],{z:112}));
/* 1 Manchester United */
club(24,['Manchester'],{pts:1});
L(24,1,['Game','Game/2','And'],t=>{S(t,'s24.1:lose-.1','GAME 1: LOST',960,890,200,{end:'s24.1:Game/2-.15'});S(t,'s24.1:lose/2-.1','GAME 2: LOST 0 : 3',960,890,190,{end:'s24.1:And-.15'});stamp(t,'s24.1:Number-.1','22 OF 22',960,790,250)});sc('s24.1:lose-.1','s24.1:lose/2-.1');cue('stamp','s24.1:Number-.1');
L(24,2,['And','by','After'],t=>{stamp(t,'s24.2:champions-.1','CHAMPIONS',960,800,210,{c:OKG,end:'s24.2:by-.15'});S(t,'s24.2:ten-.1','BY 10 POINTS',960,890,210,{end:'s24.2:After-.15'});S(t,'s24.2:twelve-.1','... AND 12 MORE',960,890,220)});sc('s24.2:ten-.1','s24.2:twelve-.1');cue('stamp','s24.2:champions-.1');
L(24,3,['Wait'],t=>S(t,'s24.3:Wait-.1','WAIT UNTIL MAY',960,890,220));sc('s24.3:Wait-.1');
/* the empty chair */
CLUBAT.push([at('s25.0-.2'),0]);L(25,0,['They','In','One/2'],t=>{S(t,'s25.0:ninety-.1','90 KILOMETRES AWAY',960,890,190,{end:'s25.0:One/2-.15'});wh(t,'s25.0:Milton-.1','NEW NAME: MILTON KEYNES DONS',960,890,135)});sc('s25.0:ninety-.1','s25.0:Milton-.1');
L(25,1,['They','They/2'],t=>{S(t,'s25.1:level-.1','A NEW CLUB: LEVEL 9',960,890,180,{end:'s25.1:They/2-.15'});wh(t,'s25.1:Anybody-.1','ANYBODY CAN COME',960,890,180)});sc('s25.1:level-.1','s25.1:Anybody-.1');
L(25,2,['And','It'],t=>{S(t,'s25.2:seventyeight-.1','78 GAMES, 0 DEFEATS',960,890,185,{end:'s25.2:And-.15'});S(t,'s25.2:home-.1','2020: HOME',960,890,230,{end:'s25.2:It-.15'});wh(t,'s25.2:two-.1','200 METRES',960,890,210)});sc('s25.2:seventyeight-.1','s25.2:home-.1','s25.2:two-.1');
/* the whole register on one page */
{const O=[24,23,22,21,20,19,17,16,15,14,13,12,10,9,8,7,6,5,4,3,2,1],A=at('s26.0-.15'),E2=at('s26.0:Or-.15');cue('reg',A+.4,60);scene(A,(t,u)=>{X.fillStyle=PAPER;X.fillRect(0,0,W,H);X.strokeStyle='rgba(60,110,190,.25)';X.lineWidth=2;for(let y=20;y<H;y+=46){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke()}X.strokeStyle='rgba(200,20,43,.45)';X.beginPath();X.moveTo(560,0);X.lineTo(560,H);X.stroke();const hi=t<at('s26.0:Norwich-.15')?i=>i>18:i=>i==7;O.forEach((i,n)=>{const y=16+n*46,on=t<at('s26.0:The/2-.1')||hi(i);X.globalAlpha=on?1:.28;X.textAlign='right';X.fillStyle=RINK;F('B8',36);X.fillText(n+1,62,y+34);X.textAlign='left';X.fillStyle=PEN;let z=40;while(TW(C[i][0],'Ka',z)>470)z--;X.fillText(C[i][0],80,y+35);boxes(C[i][1],580,y+3,34,3.2,cl((u-n*.045)/1.3),1);X.globalAlpha=1})},'table');shot('s26.0:Or-.15','s26a1',...(V.s26a1||[]),t=>S(t,'s26.0:own-.1','THEIR OWN CHAIR',960,890,210));sc('s26.0:own-.1')}
L(26,1,['Send','And/2'],t=>{S(t,'s26.1:Tell-.1','WHO IS YOUR BEST PUPIL ?',960,890,165,{end:'s26.1:Send-.15'});wh(t,'s26.1:Send-.1','SEND IT TO A LATE FRIEND',960,890,165,{end:'s26.1:subscribe-.15'});S(t,'s26.1:subscribe-.1','SUBSCRIBE',960,890,240)});sc('s26.1:Tell-.1','s26.1:Send-.1','s26.1:subscribe-.1');
L(26,2,['which'],jk(26,2,['Ipswich: room 1 ? 2 ?'],{z:88,x:1370}));
/* names (owner rule, Dec 27 2026: always say and show who it is) */
NAMES.push(['s2.2:Dave-.05','DAVE BASSETT','s2.2:He-.15'],['s3.2:George-.05','GEORGE BURLEY','s3.2:Better-.15'],['s4.1:Les-.05','LES FERDINAND','s4.1:Above-.15'],['s7.2:Jeremy-.05','JEREMY GOSS','s7.2:won-.15'],['s8.1:Gordon-.05','GORDON STRACHAN','s8.1:So-.15'],['s8.1:Frank-.05','FRANK LAMPARD',2.6],['s9.2:Paul-.05','PAUL SMITH',1.8],['s10.0:Bryan-.05','BRYAN ROBSON','s10.0:And-.15'],['s12.1:Eric-.05','ERIC CANTONA','s12.1:And-.15'],['s14.1:Alan-.05','ALAN SHEARER: 34 GOALS','s14.1:Four-.15'],['s15.1:Graeme-.05','GRAEME SOUNESS','s15.1:I-.15'],['s15.1:Ali-.05','ALI DIA','s15.1:For-.15'],['s16.1:Steve-.05','STEVE LOMAS','s16.1:But-.15'],['s17.1:Jack-.05','JACK GREALISH','s17.1:And-.15'],['s19.1:Graham-.05','GRAHAM STUART','s19.1:Everton/2-.15'],['s20.2:J-.05','JÜRGEN KLINSMANN','s20.2:They/3-.15'],['s22.1:Klopp-.05','JÜRGEN KLOPP','s22.1:In/2-.15'],['s23.1:Thierry-.05','THIERRY HENRY','s23.1:And/2-.15'],['s24.2:Eric-.05','ERIC CANTONA','s24.2:And-.15']);
