/* ---------- helpers for this film ---------- */
const S=(t,r,s,x,y,z,o)=>sign(t,r,s,x,y,z,o),sc=(...R)=>R.forEach(r=>cue('sign',r)),nc=(...R)=>R.forEach(r=>cue('pen',r));
const IV='#f6efdd',INK='#1d1b1c',BRASS='#d2a044',GRN='#123a2f',DGR='#0b2a21';
const shade=(y0,a=.85)=>{const g=X.createLinearGradient(0,y0,0,H);g.addColorStop(0,'rgba(8,6,8,0)');g.addColorStop(1,`rgba(8,6,8,${a})`);X.fillStyle=g;X.fillRect(0,y0,W,H-y0)};
// club, animal, points, then the five scales: trophies, seasons, crowd, income (million pounds), followers (million) and the points 0-20 of each
const C={1:['HULL CITY','MOUSE',8,0,6,21400,26,3.1],2:['BOURNEMOUTH','HEDGEHOG',10,0,10,11175,184,6.2],3:['BRENTFORD','SQUIRREL',12,0,11,17132,175,5.7],4:['COVENTRY','HARE',15,1,35,30290,34,1.7],5:['BRIGHTON','GOOSE',18,0,14,31379,222,9.9],6:['IPSWICH','FOX',18,3,28,28303,155,2.1],7:['CRYSTAL PALACE','SWAN',18,2,27,24925,197,8.7],8:['FULHAM','DEER',19,0,32,27228,194,6.5],9:['LEEDS UNITED','WOLF',25,5,55,36695,137,7.1],10:['NOTTINGHAM FOREST','STAG',29,9,61,30425,219,6.4],12:['SUNDERLAND','TIGER',32,8,88,46578,40,7.4],13:['NEWCASTLE','ZEBRA',46,11,95,52161,335,22],14:['EVERTON','HORSE',48,15,124,52132,197,18],15:['ASTON VILLA','GIRAFFE',50,20,113,41977,370,21],16:['CHELSEA','HIPPO',63.9,26,92,39602,491,158],17:['TOTTENHAM','RHINO',64.2,18,92,59702,565,112],18:['ARSENAL','ELEPHANT',77.3,31,110,60217,691,124],19:['MANCHESTER CITY','ORCA',77.5,29,98,52640,697,181],20:['LIVERPOOL','HUMPBACK WHALE',89,47,112,60389,703,174],21:['MANCHESTER UNITED','BLUE WHALE',94,44,102,73975,667,236]};
const MX=[47,124,73975,703,236.1],PLACE=i=>i<11?21-i:22-i;
// brass scale: needle from 0 to v
function dial(t,a,at2,v,x=1500,y=380,R=310,o={}){const u=t-a,k=back(cl(u/.4),1.3);if(u<=0)return;const q=t-at2,e=q<=0?0:1-Math.exp(-q*4.2)*Math.cos(q*9.5),val=o.val!=null?o.val:v*e,ang=m=>Math.PI*(.75+1.5*m/100);X.save();X.translate(x,y);X.scale(k,k);X.shadowColor='rgba(0,0,0,.65)';X.shadowBlur=50;X.shadowOffsetY=18;const g=X.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#f1d08a');g.addColorStop(.45,'#a9772a');g.addColorStop(1,'#e3b75f');X.fillStyle=g;X.beginPath();X.arc(0,0,R,0,7);X.fill();X.shadowColor='transparent';X.fillStyle=IV;X.beginPath();X.arc(0,0,R*.88,0,7);X.fill();X.textAlign='center';
 for(let m=0;m<=100;m+=2){const A=ang(m),b=m%20==0,r1=R*.82,r2=R*(b?.68:m%10==0?.73:.77);X.strokeStyle=INK;X.lineWidth=b?7:3;X.beginPath();X.moveTo(Math.cos(A)*r1,Math.sin(A)*r1);X.lineTo(Math.cos(A)*r2,Math.sin(A)*r2);X.stroke();if(b){F('B8',R*.17);X.fillStyle=INK;X.fillText(m,Math.cos(A)*R*.54,Math.sin(A)*R*.54+R*.06)}}
 X.save();X.rotate(ang(cl(val,0,103)));X.fillStyle=RED;X.beginPath();X.moveTo(-R*.16,-R*.035);X.lineTo(R*.76,-3);X.lineTo(R*.76,3);X.lineTo(-R*.16,R*.035);X.fill();X.restore();X.fillStyle=INK;X.beginPath();X.arc(0,0,R*.075,0,7);X.fill();
 const s=o.s!=null?o.s:q<=0?'?':v%1?(v*(o.val!=null?1:1-Math.exp(-q*5))).toFixed(1):String(Math.round(v*(o.val!=null?1:1-Math.exp(-q*5))));X.fillStyle=o.c||RED;const w=R*1.02,h=R*.5;rr(-w/2,R*.5,w,h,14);X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=16;X.fill();X.shadowColor='transparent';X.fillStyle='#fff';F('Al',R*.38);X.fillText(s,0,R*.5+h*.77);X.restore()}
// green felt wall with the number, before every club
const WALLS=[];function wall(t,a,n){const u=t-a,i=io(cl(u/.3)),o2=io(cl((u-.78)/.34));if(u<0||o2>=1)return;const y=H*(1-i)-H*o2;X.save();X.translate(0,y);const g=X.createRadialGradient(960,500,100,960,540,1100);g.addColorStop(0,'#1c5343');g.addColorStop(1,DGR);X.fillStyle=g;X.fillRect(0,0,W,H);X.globalAlpha=.25;X.globalCompositeOperation='overlay';X.drawImage(GR,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.strokeStyle=BRASS;X.lineWidth=12;X.strokeRect(46,46,W-92,H-92);X.lineWidth=3;X.strokeRect(68,68,W-136,H-136);X.textAlign='center';X.fillStyle=BRASS;F('B7',84);X.fillText('NUMBER',960,250);X.fillStyle=IV;const z=mix(560,620,cl(u/1));F('Al',z);X.fillText(n,960,540+z*.36);X.restore()}
// specimen label: club = animal
function label(t,r,i,up=0){const a=at(r),k=back(cl((t-a)/.35),1.2);if(t<a)return;const[c,an]=C[i];shade(640,.75);let z=140;while(TW(c,'B8',z)>1000)z-=4;const w1=TW(c,'B8',z),s='= '+(/^[AEIOU]/.test(an)?'AN ':'A ')+an,z2=Math.min(150,150);let zz=130;while(TW(s,'Al',zz)>900)zz-=4;const w=Math.max(w1,TW(s,'Al',zz))+110,h=z+zz+92;X.save();X.translate(70+w/2,H-58-up-h/2+(1-k)*420);X.rotate(-1*Math.PI/180);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.shadowOffsetY=14;X.fillStyle=IV;rr(-w/2,-h/2,w,h,10);X.fill();X.shadowColor='transparent';X.strokeStyle=BRASS;X.lineWidth=5;rr(-w/2+14,-h/2+14,w-28,h-28,6);X.stroke();for(const x of[-w/2+34,w/2-34]){X.fillStyle=BRASS;X.beginPath();X.arc(x,-h/2+34,10,0,7);X.fill()}X.textAlign='left';X.fillStyle=INK;F('B8',z);X.fillText(c,-w/2+55,-h/2+34+z*.84);const k2=cl((t-a-.22)/.2);X.globalAlpha=k2;X.fillStyle=RED;F('Al',zz);X.fillText(s,-w/2+55,-h/2+52+z*.92+zz*.86);X.restore()}
// five tiles, one per scale
const fmt=[v=>String(v),v=>String(v),v=>v.toLocaleString('en-GB'),v=>'£'+v+'m',v=>(v<10?v.toFixed(1):v)+'m'],HEAD=['TROPHIES','SEASONS','CROWD','MONEY','FOLLOWERS'];
function five(t,a,i,end,hi=-1){if(t<a||t>end+.25)return;const V=C[i].slice(3),o2=io(cl((t-end)/.25));shade(700,.7*(1-o2));for(let j=0;j<5;j++){const u=t-a-j*.13,k=back(cl(u/.3),1.3);if(u<=0)continue;const w=340,x=80+j*356,y=808+(1-k)*330+o2*330,p=out(cl((u-.15)/.7)),H1=j==hi;X.save();X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=26;X.shadowOffsetY=8;X.fillStyle=H1?YEL:IV;rr(x,y,w,214,10);X.fill();X.shadowColor='transparent';X.textAlign='left';X.fillStyle=GRN;F('B8',58);X.fillText(HEAD[j],x+22,y+62);X.fillStyle=INK;F('B8',92);X.fillText(fmt[j](V[j]),x+22,y+148);X.fillStyle='rgba(0,0,0,.14)';X.fillRect(x+22,y+172,w-44,20);X.fillStyle=RED;X.fillRect(x+22,y+172,(w-44)*cl(V[j]/MX[j])*p,20);X.restore()}}
// handwritten tag on a string, on the joke
function note(t,r,L,{x=1430,y=700,rot=3,z=92,end}={}){const a=at(r),u=t-a,k=back(cl(u/.3),1.6);if(u<0||end!=null&&t>at(end))return;let w=0;for(const l of L)w=Math.max(w,TW(l,'Ka',z));w+=190;const h=L.length*z*1.12+80,sw=Math.sin(u*6)*Math.exp(-u*2)*4;X.save();X.translate(x,y);X.rotate((rot+sw)*Math.PI/180);X.scale(k,k);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=36;X.shadowOffsetY=14;X.fillStyle=IV;X.beginPath();X.moveTo(-w/2+60,-h/2);X.lineTo(w/2,-h/2);X.lineTo(w/2,h/2);X.lineTo(-w/2+60,h/2);X.lineTo(-w/2,h/2-60);X.lineTo(-w/2,-h/2+60);X.closePath();X.fill();X.shadowColor='transparent';X.strokeStyle='#b98a3a';X.lineWidth=7;X.beginPath();X.moveTo(-w/2+48,0);X.bezierCurveTo(-w/2-50,-60,-w/2-60,-140,-w/2-10,-h/2-90);X.stroke();X.fillStyle=BRASS;X.beginPath();X.arc(-w/2+48,0,24,0,7);X.fill();X.fillStyle='#3a2f22';X.beginPath();X.arc(-w/2+48,0,12,0,7);X.fill();X.fillStyle=RED;F('Ka',z);X.textAlign='center';L.forEach((l,i)=>X.fillText(l,40,-h/2+40+z*(.82+i*1.12)));X.restore()}
// all pictures of one script line. L(scene,line,[words where pictures 2,3.. start],draw). Keys s07c1, s07c2 .. ; missing ones are skipped
function L(i,j,W2=[],f,o={}){const q='s'+i+'.'+j,kk='s'+String(i).padStart(2,'0')+'abcdefghijkl'[j],K=[1,2,3,4,5,6,7].map(n=>kk+n).filter(k=>k in P),R=[o.from||q+"-.15",...W2.map(w=>typeof w=='string'?(w[0]=='s'&&/^s\d+\./.test(w)?w:q+':'+w+'-.15'):w)];if(o.an)K.splice(o.ai||1,0,o.an);if(!K.length){console.log('NO LINE PICTURE '+kk);K.push('crt1')}if(K.length<R.length)console.log('FEWER PICTURES '+kk+' '+K.length+' of '+R.length);
 const te=TS[i+'.'+j],m='ms_'+String(i).padStart(2,'0');if(te&&m in P){shot(R[0],m,...(V[m]||[]),t=>{f&&f(t);wht(t,q+'+.35',NOW[i],960,722,96)},o);R[0]=te;if(R[1]!=null&&at(R[1])-te<1.2){K.shift();R.shift()}}
 K.slice(0,R.length).forEach((k,n)=>shot(R[n],k,...(V[k]||[]),f,o))}
// today's face of the club, behind the five tiles
const TS={},NOW={1:'LEWIE COYLE',2:'EVANILSON',3:'KEANE LEWIS-POTTER',4:'CALEB YIRENKYI',5:'GEORGINIO RUTTER',6:'ISSA DIOP',7:'ADAM WHARTON',8:'BERND LENO',9:'DOMINIC CALVERT-LEWIN',10:'IGOR JESUS',12:'CHRIS RIGG',13:'MALICK THIAW',14:'DAVID MOYES',15:'AMADOU ONANA',16:'MALO GUSTO',17:'ANDY ROBERTSON',18:'KAI HAVERTZ',19:'JÉRÉMY DOKU',20:'FLORIAN WIRTZ',21:'AMAD DIALLO'};
const ln=(s,i)=>LN.filter(q=>q.scene==s)[i],late=(s,i,d=.75)=>ln(s,i).end-d;
const jk=(i,j,Lz,o={},d)=>{const r=late('s'+i,j,d);cue('note',r);return t=>note(t,r,Lz,o)};
/* club(scene, line, word for the points, word where the animal comes, extra words) : wall, stadium + dial, animal + label */
function club(i,j,wp,wa,o={}){const s='s'+i,q=s+'.'+j,t0=at(q)-.72;WALLS.push([t0,PLACE(i)]);CLUBAT.push([at(q)+.2,PLACE(i)]);cue('wall',t0);const a=at(q)+.25,p=wp?at(q+':'+wp+'-.1'):a+.2;cue('dial',p,C[i][2]);cue('label',q+':'+wa+'-.05');
 L(i,j,[wa,...(o.w||[])],t=>{if(t<at(q+':'+wa+'-.15')+.0)dial(t,a,p,C[i][2]);else if(!o.end||t<at(o.end))label(t,q+':'+wa+'-.05',i);o.f&&o.f(t)},{an:AN[i]})}
// facts line: the five tiles first, for sec seconds
const tiles=(i,j,sec=4.2,hi)=>{const a=at('s'+i+'.'+j)+.25;TS[i+'.'+j]=a+Math.min(sec,4.2);for(let k=0;k<5;k++)cue('tile',a+k*.13);return t=>five(t,a,i,a+sec,hi)};
/* opening: mouse on one side, whale on the other */
const AN={1:'an_mouse',2:'an_hedgehog',3:'an_squirrel',4:'an_hare',5:'an_goose',6:'an_fox',7:'an_swan',8:'an_deer',9:'an_wolf',10:'an_stag',12:'an_tiger',13:'an_zebra',14:'an_horse',15:'an_giraffe',16:'an_hippo',17:'an_rhino',18:'an_eleph',19:'an_orca',20:'an_hump',21:'an_blue'};Object.values(AN).forEach(use);use('op_mouse');use('op_whale');
scene(-1,(t,u)=>{const b=at('s0.0:other-.2'),k=back(cl((t-b)/.5),1.1),c=at('s0.0:your-.15'),e=out(cl((t-c)/.4));photo('op_mouse',[mix(.5,.62,out(k)),.5,1.02+t*.012]);if(t>b){const x=mix(W,760,k);X.save();X.beginPath();X.moveTo(x+70,0);X.lineTo(W,0);X.lineTo(W,H);X.lineTo(x-70,H);X.closePath();X.clip();X.translate(x-90,0);photo('op_whale',[mix(.4,.56,cl((t-b)/5)),.5,1.05],{w:W-x+90});X.restore();X.strokeStyle=BRASS;X.lineWidth=16;X.beginPath();X.moveTo(x+70,0);X.lineTo(x-70,H);X.stroke()}X.globalAlpha=.6;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;
 if(t<b)blk(t,'s0.0:mouse-.1','A MOUSE',960,900,180);else{wht(t,'s0.0:mouse-.1','A MOUSE',360,930,120);wht(t,'s0.0:blue-.1','A BLUE WHALE',1390,930,120);S(t,'s0.0:your-.1','YOUR CLUB ?',930,430,200)}},'photo');sc('s0.0:mouse-.1','s0.0:blue-.1','s0.0:your-.1');cue('whoosh','s0.0:other-.2');
L(0,1,['So','We/2','And'],t=>{S(t,'s0.1:big-.1','"WE ARE A BIG CLUB"',960,880,170,{end:'s0.1:So-.15'});blk(t,'s0.1:nobody-.1','NO TALKING',960,880,200,{end:'s0.1:We/2-.15'});S(t,'s0.1:only-.1','ONLY NUMBERS',960,880,200)});sc('s0.1:big-.1','s0.1:nobody-.1','s0.1:only-.1');
{const W5=['Trophies','Seasons','People','Money','followers'],F5=[['1','TROPHIES'],['2','SEASONS AT THE TOP'],['3','PEOPLE'],['4','MONEY'],['5','FOLLOWERS']];
L(0,2,[...W5.slice(1),'biggest','So'],t=>{W5.forEach((w,i)=>{const n=i<4?'s0.2:'+W5[i+1]+'-.15':'s0.2:biggest-.15';if(t<at(n))wht(t,'s0.2:'+w+'-.08',F5[i].join('. '),960,890,190,{end:n})});S(t,'s0.2:twenty-.1','20 POINTS EACH',960,890,180,{end:'s0.2:So-.15'});if(t>at('s0.2:So-.1'))dial(t,at('s0.2:So-.1'),at('s0.2:one-.1'),100,960,520,400)});sc(...W5.map(w=>'s0.2:'+w+'-.08'),'s0.2:twenty-.1');cue('dial','s0.2:one-.1',100)}
L(0,3,['Some','Some/2'],jk(0,3,['Dear museum,','I am NOT a mouse.'],{x:1330,y:800,z:104},1.1));
L(0,4,['suddenly'],t=>{S(t,'s0.4:new-.1','A NEW NUMBER 1 ?',960,880,190)});sc('s0.4:new-.1');
/* 20 */
club(1,0,'Eight','Hull');
{const k=tiles(1,1,4.4,1);L(1,1,['For'],t=>{k(t);S(t,'s1.1:waited-.1','104 YEARS OF WAITING',960,880,170)});sc('s1.1:waited-.1')}
L(1,2,[],jk(1,2,['Tiger (small)']));
/* 19 */
club(2,0,'Ten','Bournemouth');
{const k=tiles(2,1,4.2,2);L(2,1,['But','And'],t=>{k(t);S(t,'s2.1:twenty-.1','28,799 PEOPLE',960,880,200)});sc('s2.1:twenty-.1')}
L(2,2,[],jk(2,2,['Lost: one','sandwich']));
/* 18 */
club(3,0,'Twelve','Brentford');
{const k=tiles(3,1,3.4);L(3,1,['In','And'],t=>{k(t);S(t,'s3.1:Twenty-.1','21 GAMES, 21 WINS',960,880,190,{end:'s3.1:And-.15'})});sc('s3.1:Twenty-.1')}
L(3,2,['perfect'],jk(3,2,['Please','try again'],{z:110}));
/* 17 */
club(4,0,'Fifteen','Coventry');
{const k=tiles(4,1,3.4,0);L(4,1,['In/2','So'],t=>{k(t);wht(t,'s4.1:sixtyfive-.1','1965: BIG SCREENS',960,880,180)});sc('s4.1:sixtyfive-.1')}
L(4,2,[],jk(4,2,['Away game,','warm feet']));
/* 16 */
L(5,0,['Between'],t=>{const n='s5.0:Between-.1';S(t,n,'4 CLUBS, LESS THAN 1 POINT',960,880,150)});sc('s5.0:Between-.1');
club(5,1,'Eighteen','Brighton');
{const k=tiles(5,2,3.6);L(5,2,['One','Today'],t=>{k(t);blk(t,'s5.2:one/2-.1','1,025 PEOPLE',960,880,190,{end:'s5.2:Today-.15'});S(t,'s5.2:thirty-.1','31,379 PEOPLE',960,880,190)});sc('s5.2:one/2-.1','s5.2:thirty-.1')}
L(5,3,['A/3'],jk(5,3,['Seagull, XXL'],{y:850}));
/* 15 */
club(6,0,null,'Ipswich');
{const k=tiles(6,1,3.4,0);L(6,1,['The','few'],t=>{k(t);wht(t,'s6.1:thirty-.1','WHOLE TEAM: £30,000',960,880,170,{end:'s6.1:few-.15'});S(t,'s6.1:one-.1','1 MAN: 3 x AS MUCH',960,880,180)});sc('s6.1:thirty-.1','s6.1:one-.1')}
L(6,2,['there'],t=>S(t,'s6.2:strange-.1','A STRANGE PRICE ?',960,880,180));sc('s6.2:strange-.1');
/* 14 */
club(7,0,null,'Crystal');
{const k=tiles(7,1,2.7,0);L(7,1,['And','and/2'],t=>{k(t);S(t,'s7.1:two-.1','2 IN 2 YEARS',960,880,210)});sc('s7.1:two-.1')}
L(7,2,['But','swan'],t=>{blk(t,'s7.2:five-.1','EAGLE: 5 KILOS',960,880,170,{end:'s7.2:swan-.15'});S(t,'s7.2:ten-.1','SWAN: 10 KILOS',960,880,170)});sc('s7.2:five-.1','s7.2:ten-.1');
/* 13 */
club(8,0,'Nineteen','Fulham');
{const k=tiles(8,1,3.4,0);L(8,1,['It/2','No'],t=>{k(t);S(t,'s8.1:hundred-.1','£100 A WEEK',960,880,210)});sc('s8.1:hundred-.1')}
L(8,2,[],jk(8,2,['Shoe found:','£250']));
/* 12 */
club(9,0,'Twenty','Leeds');
{const k=tiles(9,1,3.4);L(9,1,['In/2','Most'],t=>{k(t);S(t,'s9.1:eight-.1','8,000+ MEMBERS',960,880,190)});sc('s9.1:eight-.1')}
L(9,2,['there'],jk(9,2,['Temperature: -20','Mood: -30']));
/* 11 */
club(10,0,'Twenty','An');
{const k=tiles(10,1,3.6);L(10,1,['Forest','No'],t=>{k(t);wht(t,'s10.1:once-.1','LEAGUE: 1',560,880,180,{end:'s10.1:No-.15'});S(t,'s10.1:twice-.1','EUROPE: 2',1380,880,180,{end:'s10.1:No-.15'})});sc('s10.1:once-.1','s10.1:twice-.1')}
L(10,2,['And'],jk(10,2,['Street: 1st prize','Europe: 1st prize x 2'],{z:80,x:1370}));
/* half time */
CLUBAT.push([at('s11.0-.2'),0]);L(11,0,['And','If'],t=>{const e='s11.0:And-.15';[['Newcastle','NEWCASTLE',480,640],['Everton','EVERTON',1420,640],['Aston','ASTON VILLA',960,880]].forEach(([w,s,x,y])=>wht(t,'s11.0:'+w+'-.1',s,x,y,150,{end:e}));blk(t,'s11.0:six-.1','6 GIANTS',960,880,220,{end:'s11.0:If-.15'});S(t,'s11.0:subscribe-.1','SUBSCRIBE',960,880,220)});sc(...['Newcastle','Everton','Aston','six','subscribe'].map(w=>'s11.0:'+w+'-.1'));
/* 10 */
club(12,0,'Thirty','this');
{const k=tiles(12,1,3.2,0);L(12,1,['And','And/2'],t=>{k(t);S(t,'s12.1:seventyfive-.1','75,118 PEOPLE',960,880,190,{end:'s12.1:And/2-.15'});wht(t,'s12.1:growing-.1','STILL GROWING',960,880,190)});sc('s12.1:seventyfive-.1','s12.1:growing-.1')}
L(12,2,['Please'],jk(12,2,['Dear Hull:','sorry'],{x:470}));
/* 9 */
club(13,0,'Forty','Newcastle');
{const k=tiles(13,1,3.4);L(13,1,['Fifteen','And'],t=>{k(t);S(t,'s13.1:Fifteen-.1','£15,000,000',960,880,220,{end:'s13.1:And-.15'})});sc('s13.1:Fifteen-.1')}
L(13,2,['And'],jk(13,2,['Home,','sweet home']));
/* 8 */
club(14,0,'Forty','Everton');
{const k=tiles(14,1,99,1);L(14,1,['Not','Everton'],t=>{if(t<at('s14.1:Not-.15'))return k(t);S(t,'s14.1:hundred-.1','124 SEASONS = No. 1',960,880,180)});sc('s14.1:hundred-.1')}
L(14,2,['So'],jk(14,2,['Feet: warm','Bathroom: 4 degrees'],{z:84}));
/* 7 */
club(15,0,'Fifty','Aston');
{const k=tiles(15,1,3.6,0);L(15,1,['The','And'],t=>{k(t);S(t,'s15.1:hundred-.1','£100 FOR A PLAYER',960,880,180)});sc('s15.1:hundred-.1')}
L(15,2,['Today'],jk(15,2,['Name on the back:','£15 extra'],{z:84}));
/* 6 */
club(16,0,'Sixtythree','Chelsea');
{const k=tiles(16,1,5.6,0);L(16,1,['So','Every'],t=>{k(t);blk(t,'s16.1:Fewer-.1','39,602 PEOPLE',960,880,190,{end:'s16.1:Every-.15'})});sc('s16.1:Fewer-.1')}
L(16,2,['The','Only'],jk(16,2,['Bathtub:','too small'],{x:480,y:260}));
/* 5 */
club(17,0,'Sixtyfour','Tottenham');
{const k=tiles(17,1,3);L(17,1,['And/2'],t=>{k(t);S(t,'s17.1:ninetynine-.1','£99,999',960,880,250)});sc('s17.1:ninetynine-.1')}
L(17,2,['Because','rhino'],jk(17,2,['Missing:','£1'],{z:120}));
/* 4 */
club(18,0,'Seventyseven','An');
{const k=tiles(18,1,4.6,0);L(18,1,['No/2','So/2','And/2'],t=>{k(t);wht(t,'s18.1:followers-.1','FOLLOWERS: 124 MILLION',960,880,160,{end:'s18.1:And/2-.15'});blk(t,'s18.1:never-.1','CHAMPIONS LEAGUE: 0',960,880,170)});sc('s18.1:followers-.1','s18.1:never-.1')}
L(18,2,['only'],t=>S(t,'s18.2:four-.1','4,554 PEOPLE',960,880,200));sc('s18.2:four-.1');
L(18,3,['Even'],jk(18,3,['Tonight: TV']));
/* 3 */
club(19,0,'Seventyseven','Manchester');
{const k=tiles(19,1,2.6);L(19,1,['In','Today'],t=>{k(t);blk(t,'s19.1:eight-.1','1965: 8,015 PEOPLE',960,880,180,{end:'s19.1:Today-.15'});S(t,'s19.1:hundred-.1','181 MILLION FOLLOWERS',960,880,165)});sc('s19.1:eight-.1','s19.1:hundred-.1')}
L(19,2,['And'],jk(19,2,['"I was there"','x 50,000']));
/* 2 */
CLUBAT.push([at('s20.0-.2'),0]);L(20,0,['But'],t=>S(t,'s20.0:who-.1','WHO IS BIGGER ?',960,880,200));sc('s20.0:who-.1');
{const q='s20.1';WALLS.push([at(q)-.72,2]);cue('wall',at(q)-.72);CLUBAT.push([at(q)+.2,2]);cue('dial',q+':Eighty-.1',89);L(20,1,[],t=>{shade(520,.9);dial(t,at(q)+.2,at(q+':Eighty-.1'),89);blk(t,q+':Liverpool-.1','LIVERPOOL',800,890,230)});sc(q+':Liverpool-.1')}
{const k=tiles(20,2,99,0);cue('label','s20.2:Liverpool-.05');L(20,2,['And','Liverpool','Because/2'],t=>{if(t<at('s20.2:And-.15'))return k(t);S(t,'s20.2:seven-.1','£703 MILLION',960,880,210,{end:'s20.2:Liverpool-.15'});if(t>at('s20.2:Liverpool-.15')&&t<at('s20.2:Because/2-.15'))label(t,'s20.2:Liverpool-.05',20,560);S(t,'s20.2:sings-.1','IT SINGS',960,900,200)},{an:AN[20],ai:2});sc('s20.2:seven-.1','s20.2:sings-.1')}
L(20,3,['That/2'],t=>S(t,'s20.3:one-.1','1 OF 7',960,880,260));sc('s20.3:one-.1');
L(20,4,['one'],jk(20,4,['Hmm hmm hmm'],{x:1440,y:160}));
/* 1 */
club(21,0,'Ninety','Manchester',{w:['The']});
{const k=tiles(21,1,99);L(21,1,['The','And','That'],t=>{if(t<at('s21.1:The-.15'))return k(t);wht(t,'s21.1:almost-.1','73,975 PEOPLE',960,880,190,{end:'s21.1:And-.15'});S(t,'s21.1:two-.1','236 MILLION',960,880,220,{end:'s21.1:That-.15'});blk(t,'s21.1:three-.1','3 x BRITAIN',960,880,210)});sc('s21.1:almost-.1','s21.1:two-.1','s21.1:three-.1')}
L(21,2,['was','In/2','So'],t=>{S(t,'s21.2:eightythree-.1','83,260 PEOPLE',960,880,190,{end:'s21.2:was-.15'})});sc('s21.2:eightythree-.1');
L(21,3,[],jk(21,3,['Thank you,','neighbour']));
/* without the telephone */
CLUBAT.push([at('s22.0-.2'),0]);
{const a='s22.0:when-.1',b='s22.0:Take/2-.1',c='s22.0:Count-.1',e='s22.0:Now-.1';cue('dial',b,89);cue('dial',e,94);cue('whoosh',c);
 const two=t=>{X.fillStyle='rgba(8,24,18,.62)';X.fillRect(0,0,W,H);const z=io(cl((t-at(c))/1.4)),l=mix(89.2,74.4,z),m=mix(94.2,74.2,z),w=t>at(e);dial(t,at(a)-.3,at(a),50,520,350,290,{val:l,s:l.toFixed(1),c:w?RED:'#2a2526'});dial(t,at(a)-.15,at(a),50,1400,350,290,{val:m,s:m.toFixed(1),c:w?'#2a2526':RED});blk(t,a,'LIVERPOOL',520,790,120);blk(t,a,'MANCHESTER UNITED',1400,790,104);if(t>at(b)&&t<at(e))wht(t,b,'WITHOUT FOLLOWERS',960,960,120);if(w)S(t,e,'No. 1 = LIVERPOOL',960,985,120)};
 L(22,0,['when'],t=>{if(t>at(a))two(t)});L(22,1,['It'],t=>S(t,'s22.1:Does-.1','DOES A TELEPHONE COUNT ?',960,880,150));sc('s22.1:Does-.1',e)}
/* the whole museum in one line, from mouse to whale */
{const O=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21],A0=at('s23.0-.1'),A1=at('s23.0:But-.15');let x=0;const PO=O.map((i,n)=>{const w=230+n*n*2.1,o=[x+w/2,w];x+=w+70;return o}),LEN=x;
 scene(A0,(t,u)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a4d3e');g.addColorStop(1,DGR);X.fillStyle=g;X.fillRect(0,0,W,H);const k=cl((t-A0)/(A1-A0+.4)),s=mix(-500,LEN-W+120,k*k*(3-2*k)*.45+k*.55);O.forEach((i,n)=>{const[c,w]=PO[n],px=c-s;if(px<-w||px>W+w)return;const h=w*.62;X.save();X.translate(px,500);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=30;X.shadowOffsetY=12;X.fillStyle=BRASS;X.fillRect(-w/2-12,-h/2-12,w+24,h+24);X.shadowColor='transparent';X.beginPath();X.rect(-w/2,-h/2,w,h);X.clip();X.translate(-w/2,-h/2);photo(AN[i],[.5,.5,1],{w,h});X.restore();X.textAlign='center';let z=mix(46,96,n/19);while(TW(C[i][0],'B8',z)>w+50)z-=2;X.fillStyle=IV;X.fillText(C[i][0],px,500+h/2+z+26)});X.globalAlpha=.6;X.drawImage(VG,0,0,W,H);X.globalAlpha=1},'row');cue('whoosh',A0+.2)}
L(23,0,['how'],t=>S(t,'s23.0:love-.1','LOVE: NOT ON THE SCALE',960,880,160),{from:'s23.0:But-.15'});sc('s23.0:love-.1');
L(23,1,['Write','and/2','Send','and/3'],t=>{S(t,'s23.1:Write-.1','YOUR CLUB = WHICH ANIMAL ?',960,880,145,{end:'s23.1:Send-.15'});wht(t,'s23.1:Send-.1','SEND IT TO A HEDGEHOG',960,880,160,{end:'s23.1:subscribe-.15'});S(t,'s23.1:subscribe-.1','SUBSCRIBE',960,880,230)});sc('s23.1:Write-.1','s23.1:Send-.1','s23.1:subscribe-.1');
L(23,2,[],t=>S(t,'s23.2:It-.1','CLUBOPEDIA',960,900,220));sc('s23.2:It-.1');
