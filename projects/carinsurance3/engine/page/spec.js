// what happens when. Every time hangs on a spoken word. S = picture, N = green road sign, K = big words, PR = price in a red ring, MAP = the country in 17 parts
const css=(e,s)=>{e.style.cssText+=';'+s},el=(p,h,s,c)=>{const e=document.createElement('div');e.innerHTML=h;if(c)e.className=c;css(e,'position:absolute;'+(s||''));p.append(e);return e},num=n=>Math.round(n).toLocaleString('en-GB');
const PRC={17:517,16:536,15:550,14:551,13:558,12:599,11:625,10:635,9:652,8:672,7:688,6:717,5:718,4:781,3:905,2:1059,1:1079};
const COL=n=>{const k=cl((PRC[n]-517)/(905-517)),h=k<.5?lp(150,48,k*2):lp(48,4,k*2-1);return`hsl(${h},78%,${n<3?40:47}%)`};
function PR(l,w,v,o={}){RG.push({t:W(l,w),dur:o.dur||2});D(l,w,l,w,{make(e){this.b=el(e,`<b>£${num(v)}</b><i>${o.u||'A YEAR'}</i>`,'','ring');if(v>999)this.b.firstChild.style.fontSize='122px'},draw(e,p,q){const z=(o.z||1)*lp(1.8,1,back(p/.24))*(q<.12?.4+.6*q/.12:1);e.style.opacity=cl(p/.06)*cl(q/.1);this.b.style.transform=`translate(${(o.x==null?590:o.x)-215*z}px,${(o.y==null?690:o.y)-215*z}px) scale(${z}) rotate(${lp(-14,0,back(p/.3))}deg)`}},{e:o.dur||2});SFX.push([W(l,w),'slap'])}
// ---- map ----
let RP=null,RB={},RC={},IP=null;const BEL=[-25.4,13],DUB=[-28.2,-1.1],CAR=[2,-23.5];
function regs(){if(RP)return;RP={};for(const n in REG){const P=new Path2D;let a=1e9,b=-1e9,c=1e9,d=-1e9,A=0,X=0,Y=0;for(const p of REG[n]){let ar=0;p.forEach(([x,y],i)=>{i?P.lineTo(x,-y):P.moveTo(x,-y);const q=p[(i+1)%p.length];ar+=x*q[1]-q[0]*y});P.closePath();ar=Math.abs(ar)/2;if(ar>.6||n<4)for(const[x,y]of p){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}const mx=p.reduce((s,v)=>s+v[0],0)/p.length,my=p.reduce((s,v)=>s+v[1],0)/p.length;A+=ar;X+=mx*ar;Y+=my*ar}RP[n]=P;RB[n]=[a,b,c,d];RC[n]=[X/A,Y/A]}IP=new Path2D;for(const p of IRE)p.forEach(([x,y],i)=>i?IP.lineTo(x,-y):IP.moveTo(x,-y))}
// MAP(from,to,{hot,upto}): hot = part that lights up; parts above it are already coloured. o.at = middle of the map on the screen
function MAP(l,w,l2,w2,o={}){D(l,w,l2,w2,{make(e){regs();if(o.bg!==0)el(e,'','inset:0;background:linear-gradient(90deg,rgba(6,18,30,.95),rgba(6,18,30,.97))');this.c=document.createElement('canvas');this.c.width=1920;this.c.height=1080;css(this.c,'position:absolute;left:0;top:0');e.append(this.c)},draw(e,p,q,t){const g=this.c.getContext('2d'),cx=o.at||1330;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1920,1080);e.style.opacity=cl(p/.12)*cl(q/.12);
const full=[-6,21,7.6];let v=full;if(o.hot&&!o.stay){const b=RB[o.hot],s=Math.min(760/(b[1]-b[0]),760/(b[3]-b[2]),o.zm||30),k=io((p-.25)/.85);v=[lp(full[0],(b[0]+b[1])/2,k),lp(full[1],(b[2]+b[3])/2,k),Math.exp(lp(Math.log(full[2]),Math.log(s*.92),k))]}if(o.view){const k=io((p-.2)/1);v=full.map((x,i)=>lp(x,o.view[i],k))}
v=[v[0],v[1],v[2]*(1+.012*p)];const X=x=>cx+(x-v[0])*v[2],Y=y=>500-(y-v[1])*v[2];
g.setTransform(v[2],0,0,v[2],cx-v[0]*v[2],500+v[1]*v[2]);g.lineJoin='round';g.fillStyle='#1d3447';g.fill(IP);
for(let n=17;n>=1;n--){const open=o.open?o.open(n,p,t):n>=(o.hot||99),c=open?COL(n):'#4d6679';g.fillStyle=g.strokeStyle=c;g.lineWidth=.12;g.fill(RP[n]);g.stroke(RP[n])}
if(o.hot){const pu=.5+.5*Math.sin(p*9);g.lineWidth=(5+3*pu)/v[2];g.strokeStyle='#fff';g.save();g.shadowColor='rgba(255,255,255,.9)';g.shadowBlur=24;g.stroke(RP[o.hot]);g.restore();g.fillStyle=g.strokeStyle=COL(o.hot);g.lineWidth=.12;g.fill(RP[o.hot]);g.stroke(RP[o.hot])}
g.setTransform(1,0,0,1,0,0);
if(o.route){const k=cl(p/o.route)*16;g.setLineDash([16,13]);g.lineWidth=8;g.strokeStyle='#fff';g.beginPath();for(let i=0;i<=k+.999&&i<17;i++){let[x,y]=RC[17-i];if(i>k){const[a,b]=RC[18-i],f=k-(i-1);x=lp(a,x,f);y=lp(b,y,f)}i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));if(i>=k||i==16){this.x=X(x);this.y=Y(y)}}g.stroke();g.setLineDash([]);g.fillStyle='#ffd21f';g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.arc(this.x,this.y,21,0,7);g.fill();g.stroke()}
o.extra&&o.extra(g,X,Y,p,t)}},{e:o.e||0,full:1})}
function pin(g,x,y,txt,k,c='#fff'){if(k<=0)return;k=back(k);g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=c;g.beginPath();g.arc(0,0,15,0,7);g.fill();g.font='800 58px Bar';g.lineWidth=12;g.strokeStyle='#08131f';g.strokeText(txt,28,18);g.fillText(txt,28,18);g.restore()}
function arrow(g,x,y,X,Y,k,c){if(k<=0)return;k=io(k);const a=Math.atan2(Y-y,X-x),L=Math.hypot(X-x,Y-y)*k;g.save();g.translate(x,y);g.rotate(a);g.strokeStyle=g.fillStyle=c;g.lineWidth=15;g.beginPath();g.moveTo(24,0);g.lineTo(Math.max(24,L-46),0);g.stroke();g.beginPath();g.moveTo(L-14,0);g.lineTo(L-62,-32);g.lineTo(L-62,32);g.fill();g.restore()}
// ranked list, all 17, true to scale
function LIST(l,w,l2,w2,o={}){D(l,w,l2,w2,{make(e){el(e,'','inset:0;background:rgba(6,18,30,.84)');el(e,o.top||'CAR INSURANCE, £ A YEAR','left:130px;top:34px;font:800 60px/1 Bar;letter-spacing:3px;color:#ffd21f');this.r=NAMES.map(([n,s],i)=>{const g=el(e,'',`left:130px;top:${112+i*47}px;width:1660px;height:44px;font:800 42px/42px Bar`);el(g,n,'left:0;width:62px;text-align:center;background:#00703c;border-radius:6px');const a=el(g,s,'left:80px;white-space:nowrap'),b=el(g,'','left:560px;top:4px;height:35px;border-radius:5px;background:'+COL(n)),v=el(g,'','top:0;white-space:nowrap');return{n,a,b,v}})},draw(e,p,q){e.style.opacity=cl(p/.12)*cl(q/.12);this.r.forEach((r,i)=>{const k=out3((p-i*.045)/.45),wd=PRC[r.n]/1079*930*k;r.b.style.width=wd+'px';r.v.style.left=580+wd+'px';r.v.textContent='£'+num(PRC[r.n]*k);r.a.style.opacity=cl((p-i*.045)/.12)})}},{e:o.e||0,full:1})}
const NAMES=[[1,'Inner London'],[2,'Northern Ireland'],[3,'Outer London'],[4,'West Midlands'],[5,'North West'],[6,'Yorkshire & Humber'],[7,'Central Scotland'],[8,'East Midlands'],[9,'East of England'],[10,'South East'],[11,'North East'],[12,'E & NE Scotland'],[13,'South Wales'],[14,'Highlands & Islands'],[15,'South West'],[16,'Scottish Borders'],[17,'Central & North Wales']];
// a region arrives: dark photo, map zooms in, green sign, price ring
function REGN(l,w,n,name,pic,price,l2,w2,o={}){S(l,w,pic,{tr:'whipL',g:'dark',hold:1,...(o.s||{})});MAP(l,w,price[0],price[1],{hot:n,e:-.04,...(o.m||{})});S(price[0],price[1],pic,{tr:'zoom',...(o.s2||{})});N(l,w,n,name,0,null,null,{hold:Math.max(1.4,W(price[0],price[1])-W(l,w)-.3)});PR(price[0],price[1],PRC[n],{x:960,y:470,z:1.25,dur:Math.max(n==6?.7:1.2,Math.min(1.9,W(l2,w2)-W(price[0],price[1])-(n==6?.05:0)))})}
function SPEC(){
// during the laugh: a second picture that fits the joke
[[6,'wa18'],[9,'bo775'],[13,'sw116'],[17,'hi580'],[23,'ab204'],[29,'se644'],[37,'em313'],[45,'nw382'],[62,'ck1']].forEach(([l,k],i)=>S(l,'end',k,{d:1.05,tr:['whipL','zoom','whipR','wipe'][i%4],hold:1}));
// 0-2 hook
S(0,null,'lo494',{tr:'cut',m:'f',z:[1.12,1.0]});K(0,'2027','2027','p',{y:.2,s:170,keep:1,dur:2.9});S(0,'insurance','lo533',{tr:'whipR'});K(0,'12','+12%','r',{y:.5,s:380,dur:1.8});S(0,'but','wa28',{tr:'whipL'});K(0,'address','YOUR ADDRESS?','g',{y:.3,s:170});
S(1,null,'wa4',{tr:'whipR'});PR(1,'474',474,{x:960,y:430,z:1.35,dur:1.6});S(1,'another','lo493',{tr:'zoom'});PR(1,'1281',1281,{x:960,y:430,z:1.35,dur:1.6});S(1,'same','ou425',{tr:'wipe'});K(1,'country','SAME COUNTRY','g',{y:.3});S(1,'same/2','lo497',{tr:'whipU'});S(1,'same/3','lo698',{tr:'flash'});K(1,'rain','SAME RAIN','n',{y:.3});
S(2,null,'se617',{g:'dark',tr:'zoom'});MAP(2,null,2,'and',{at:960,route:3,open:(n,p)=>p*16/3>17-n,stay:1});K(2,'17','17 PARTS','g',{x:.2,y:.3,keep:1,dur:2.2});S(2,'and','ni446',{tr:'whipU'});K(2,'shock','THE BIGGEST SHOCK?','r',{y:.76,s:150});S(2,'not','lo495',{tr:'glitch'});K(2,'london','NOT LONDON','p',{y:.34,s:190});
// 17 Wales north
REGN(3,null,17,'Central & North Wales','wa24',[3,'517'],4,null);
S(4,null,'wa3',{tr:'zoom'});K(4,'llandrindod','LLANDRINDOD WELLS','g',{y:.78,s:130});S(4,'cheapest','wa8',{tr:'whipL'});S(4,'only','wa10',{tr:'whipR'});K(4,'500','UNDER £500','b',{y:.34});
S(5,null,'wa14',{tr:'wipe'});S(5,'police','ea572',{tr:'flash'});S(5,'one/2','wa5',{tr:'whipL'});K(5,'1328','1 IN 1,328','b',{s:260,y:.4,dur:1.9});S(5,'the','wa23',{tr:'zoom'});K(5,'lowest','LOWEST OF ALL','g',{y:.3});
S(6,null,'wa29',{tr:'whipU'});S(6,'wales','wa33',{tr:'whipR'});S(6,'but','wa12',{tr:'zoom'});S(6,'behind','wa39',{tr:'whipL'});K(6,'tractor','GETAWAY CAR','j',{y:.17,ro:-4,s:110,dur:1.8});
// 16 Borders
REGN(7,null,16,'Scottish Borders','bo88',[7,'536'],8,null);
S(8,null,'bo768',{tr:'whipL'});S(8,'hills','bo86',{tr:'whipR'});S(8,'a','bo748',{tr:'zoom'});K(8,'jim','JIM CLARK','g',{y:.76});S(8,'jim','bo50',{tr:'wipe'});S(8,'world','bo726',{tr:'whipL'});K(8,'champion','WORLD CHAMPION','b',{y:.24,s:150});S(8,'formula','bo731',{tr:'whipR'});S(8,'twice','bo728',{tr:'flash'});K(8,'twice','× 2','y',{s:340,y:.42});
S(9,null,'bo69',{tr:'zoom'});S(9,'so','bo56',{tr:'whipL'});S(9,'overtake','bo734',{tr:'whipR'});S(9,'sheep','bo782',{tr:'zoom'});K(9,'talent','WITH TALENT','j',{y:.18,ro:-4,s:110,dur:1.8});
// 15 South West
REGN(10,null,15,'South West','sw120',[10,'550'],10,'the/2',{m:{zm:22}});S(10,'the/2','sw121',{tr:'zoom'});S(10,'corner','sw99',{tr:'whipL'});
S(11,null,'sw105',{tr:'whipR'});S(11,'because','sw118',{tr:'whipL'});S(11,'magic','sw760',{tr:'spin',m:'c'});K(11,'roundabout','THE MAGIC ROUNDABOUT','g',{y:.8,s:120,dur:1.8});
S(12,null,'sw755',{tr:'whipL'});K(12,'swindon','SWINDON','g',{y:.3});S(12,'five','sw753',{tr:'zoom'});K(12,'five','5 SMALL ONES','n',{y:.22,s:140,keep:1,dur:1.6});S(12,'one','sw758',{tr:'whipR'});S(12,'in','sw759',{tr:'spin'});K(12,'wrong','THE WRONG WAY ROUND','r',{y:.34,s:140,dur:1.6});
S(13,null,'sw756',{tr:'whipU'});S(13,'everybody','sw94',{tr:'whipL'});K(13,'frightened','TOO SCARED TO CRASH','j',{y:.2,ro:-3,s:104,dur:1.8});
// 14 Highlands
REGN(14,null,14,'Highlands & Islands','hi153',[14,'551'],15,null);
S(15,null,'hi161',{tr:'zoom'});S(15,'most','hi154',{tr:'whipL'});S(15,'on','hi132',{tr:'whipR'});K(15,'coll','ISLE OF COLL','g',{y:.76});S(15,'car','hi127',{tr:'wipe'});K(15,'mot','NO MOT!','r',{s:260,y:.4,dur:1.5});
S(16,null,'hi125',{tr:'whipL'});S(16,'no','hi137',{tr:'zoom'});K(16,'bridge','NO BRIDGE','p',{y:.34});S(16,'connects','hi150',{tr:'whipR'});S(16,'rest','hi166',{tr:'whipL'});
S(17,null,'hi145',{tr:'zoom'});S(17,'held','hi588',{tr:'whipR'});K(17,'rust','RUST','b',{x:.25,y:.24,ro:-5,s:150,keep:1,dur:2.4});S(17,'rope','hi146',{tr:'whipL'});K(17,'rope','ROPE','b',{x:.5,y:.24,ro:3,s:150,keep:1,dur:1.8});K(17,'prayer','PRAYER','b',{x:.77,y:.24,ro:-3,s:150,keep:1,dur:1.6});
// 13 South Wales
REGN(18,null,13,'South Wales','so173',[18,'558'],19,null);
S(19,null,'wa26',{tr:'whipL'});S(19,'in','so179',{tr:'whipR'});K(19,'blaenau','BLAENAU GWENT','g',{y:.76,s:140});S(19,'one','so561',{tr:'glitch',g:'red'});K(19,'196','1 IN 196','r',{s:270,y:.4,dur:1.6});S(19,'that','so185',{tr:'whipL'});K(19,'seven','ALMOST 7 TIMES MORE','b',{y:.3,s:140,dur:1.5});S(19,'in/2','so199',{tr:'zoom'});
S(20,null,'so194',{tr:'whipR'});K(20,'secret','SECRET NO. 1','n',{y:.32});S(20,'an','g_boss',{tr:'whipL'});S(20,'it','so193',{tr:'zoom'});K(20,'street','IT LOOKS AT YOUR STREET','b',{y:.24,s:130,dur:1.6});
// 12 Scotland east
REGN(21,null,12,'East & NE Scotland','ab202',[21,'599'],22,null,{m:{zm:22}});
S(22,null,'ab200',{tr:'zoom',m:'f'});S(22,'highest','ab231',{tr:'whipL',m:'f'});K(22,'670','670 METRES UP','b',{y:.3});S(22,'in/2','ab234',{tr:'wipe',m:'f'});K(22,'close','CLOSED','r',{s:260,ro:-5,y:.38,dur:1.5});
S(23,null,'ab222',{tr:'whipR'});S(23,'accident','g_garage',{tr:'whipL'});K(23,'garage','SLEEP WELL','j',{y:.2,ro:-4,s:110,dur:1.8});
// 11 North East
REGN(24,null,11,'North East','ne253',[24,'625'],24,'and');S(24,'and','ne241',{tr:'zoom'});S(24,'talk','ne252',{tr:'whipL'});S(24,'calendar','g_cal',{tr:'whipR'});K(24,'calendar','A CALENDAR','n',{y:.28});
S(25,null,'ne243',{tr:'whipL'});S(25,'one','g_clock',{tr:'whipR'});K(25,'four','4 WEEKS EARLY','g',{y:.3,s:180});S(25,'one/2','g_tired',{tr:'whipL'});K(25,'last','ON THE LAST DAY','r',{y:.76,s:160});S(25,'the/3','ne240',{tr:'flash',g:'dark'});K(25,'53','−53%','y',{s:420,y:.42,dur:2});
S(26,null,'g_phman',{tr:'zoom'});K(26,'phone','DO IT NOW','r',{y:.26,s:160});S(26,'28','g_clockd',{tr:'whipL',g:'dark'});K(26,'28','28 DAYS BEFORE','b',{y:.4,s:210,dur:1.9});S(26,'it/2','ne242',{tr:'wipe'});S(26,'alarm','g_dog2',{tr:'zoom'});
// 10 South East
REGN(27,null,10,'South East','se262',[27,'635'],27,'rich');S(27,'rich','se652',{tr:'zoom'});S(27,'stuck','se614',{tr:'whipL'});K(27,'m25','STUCK ON THE M25','n',{y:.24,s:140});
S(28,null,'wm415',{tr:'whipR'});S(28,'but','se269',{tr:'zoom'});K(28,'six','NO. 6 ON THE LIST','r',{y:.28,s:160,dur:1.6});S(28,'postcode','se656',{tr:'whipL'});K(28,'buckinghamshire','BUCKINGHAMSHIRE','g',{y:.76,s:140});S(28,'country','se658',{tr:'whipR'});S(28,'horses','se646',{tr:'zoom'});
S(29,null,'se647',{tr:'whipL'});K(29,'horse','NO INSURANCE','j',{y:.18,ro:-4,s:110,dur:1.9});
// 9 East
REGN(30,null,9,'East of England','ea297',[30,'652'],31,null);
S(31,null,'ea290',{tr:'whipL'});K(31,'two','NO. 2 ON THE LIST','r',{y:.28,s:160});S(31,'thurrock','ea276',{tr:'zoom'});K(31,'thurrock','THURROCK','g',{y:.78,s:150});
S(32,null,'ea574',{tr:'whipR'});K(32,'four','EVERY 4 MINUTES','b',{y:.28,s:170});S(32,'take','ea825',{tr:'whipL'});K(32,'away','CAR GONE','r',{y:.26,s:170});S(32,'and','yo558',{tr:'glitch'});S(32,'all','lo787',{tr:'whipR'});K(32,'all','ALL OF US PAY','y',{y:.36,s:200});S(32,'it','g_type',{tr:'zoom'});K(32,'bill','INSIDE YOUR BILL','p',{y:.24,s:140});
// 8 East Midlands
REGN(33,null,8,'East Midlands','em312',[33,'672'],34,null);
S(34,null,'em306',{tr:'whipR'});S(34,'race','em311',{tr:'whipL'});K(34,'silverstone','SILVERSTONE','g',{y:.76,s:150});S(34,'and','em308',{tr:'zoom'});
S(35,null,'g_mech1',{tr:'whipL'});K(35,'mechanic','MECHANIC','p',{y:.24,s:150,keep:1,dur:2.4});K(35,'1380','£1,380','r',{y:.5,s:290,dur:1.6});S(35,'a/2','g_engineer',{tr:'whipR',hold:1});K(35,'mechanical','MECHANICAL ENGINEER','p',{y:.24,s:150,keep:1,dur:2.4});K(35,'659','£659','g',{y:.5,s:290,dur:1.6});S(35,'few','g_key',{tr:'zoom'});K(35,'721','£721 FOR 10 LETTERS','b',{y:.36,s:160,dur:1.4});
S(36,null,'g_pair',{tr:'whipL'});K(36,'lie','NEVER LIE','r',{y:.76,s:190});S(36,'can','g_type2',{tr:'glitch',g:'red'});S(36,'but','g_mech3',{tr:'zoom'});K(36,'honest','2 HONEST NAMES? TRY BOTH','g',{y:.8,s:120,dur:1.6});
S(37,null,'g_couple',{tr:'whipR'});K(37,'subscribe','SUBSCRIBE','r',{y:.78,s:200});S(37,'it','em314',{tr:'whipL'});K(37,'free','£0, EVERYWHERE','j',{y:.2,ro:-3,s:110,dur:2.4});
// 7 Central Scotland
REGN(38,null,7,'Central Scotland','ce326',[38,'688'],39,null);
S(39,null,'ce319',{tr:'whipL'});S(39,'edinburgh','ce329',{tr:'whipR'});S(39,'more','ce331',{tr:'zoom'});K(39,'bumps','MORE BUMPS','b',{y:.3});S(39,'and/2','ce324',{tr:'whipU'});K(39,'up','PRICE: UP','r',{y:.3,s:200,dur:1});S(39,'not','ce320',{tr:'wipe'});K(39,'wait','WAIT FOR NO. 2','p',{y:.3,s:160});
// 6 Yorkshire
REGN(40,null,6,'Yorkshire & Humber','yo636',[40,'717'],41,null);
S(41,null,'yo348',{tr:'whipL'});K(41,'worst','WORST ADDRESS','r',{y:.28,s:160});S(41,'hull','yo339',{tr:'zoom'});K(41,'hull','HULL','g',{y:.3,s:190});S(41,'and','yo549',{tr:'whipR'});S(41,'fake','yo560',{tr:'glitch'});K(41,'five','5 OF 30','b',{y:.32,s:230,dur:1});S(41,'bradford','yo813',{tr:'whipL'});
S(42,null,'yo566',{tr:'zoom'});K(42,'crash','CRASH FOR CASH','r',{y:.26,s:180});S(42,'the','yo820',{tr:'whipL'});S(42,'you','yo569',{tr:'glitch'});S(42,'and','yo743',{tr:'whipU'});K(42,'four','4 SORE NECKS','p',{y:.24,s:150});
S(43,null,'yo357',{tr:'whipR'});S(43,'then','yo351',{tr:'zoom'});K(43,'gap','LEAVE A GAP','g',{y:.3,s:190});K(43,'big','A BIG ONE','j',{y:.6,s:120,ro:-4,keep:1,dur:1});
// 5 North West
REGN(44,null,5,'North West','nw380',[44,'718'],44,'one');S(44,'one','nw379',{tr:'zoom'});K(44,'more','+ £1','b',{s:320,y:.4});
S(45,null,'nw385',{tr:'whipL'});K(45,'500','500 YEARS LATER','p',{y:.24,s:150});S(45,'roses','nw388',{tr:'spin'});S(45,'lancashire','nw366',{tr:'whipR'});K(45,'lancashire','LANCASHIRE','g',{y:.76,s:150});S(45,'by','nw383',{tr:'flash'});K(45,'pound','WON BY £1','j',{y:.22,ro:-4,s:120,dur:1.6});
S(46,null,'nw395',{tr:'zoom'});S(46,'prices','nw372',{tr:'whipL'});K(46,'46','−£46 IN A YEAR','g',{y:.24,s:180});S(46,'so','g_ladyph',{tr:'whipR'});K(46,'up','YOURS WENT UP?','r',{y:.26,s:160});S(46,'somebody','g_shoes',{tr:'wipe'});K(46,'check','THEY HOPE YOU SLEEP','p',{y:.24,s:130});
S(47,null,'nw393',{tr:'whipL'});K(47,'half','HALF: HIGHER PRICE','r',{y:.3,s:150});S(47,'those','g_phwin',{tr:'whipR'});S(47,'saved','nw378',{tr:'zoom'});K(47,'80','£80 SAVED','g',{y:.72,s:210,dur:1.7});
// 4 West Midlands
REGN(48,null,4,'West Midlands','wm808',[48,'781'],49,null);
S(49,null,'wm411',{tr:'whipL'});S(49,'and','wm810',{tr:'zoom'});S(49,'of','wm402',{tr:'whipR'});K(49,'fake','WORST 30 POSTCODES','p',{y:.24,s:140});S(49,'13','wm400',{tr:'flash',g:'dark'});K(49,'13','13 IN BIRMINGHAM','r',{y:.4,s:180,dur:1.8});
S(50,null,'wm682',{tr:'whipL'});S(50,'put','wm660',{tr:'zoom'});K(50,'metal','METAL BOX','g',{y:.8,s:170,dur:1.4});S(50,'thieves','g_phdark',{tr:'glitch'});K(50,'signal','THEY CATCH THE SIGNAL','r',{y:.26,s:130});S(50,'front','wm668',{tr:'whipR'});
// top three
S(51,null,'lo506',{g:'dark',tr:'flash'});K(51,'top','THE TOP 3','y',{s:320});S(51,'and','lo512',{tr:'zoom'});K(51,'hurts','IT HURTS','r',{y:.4,s:260});
REGN(52,null,3,'Outer London','ou433',[52,'905'],53,null);
S(53,null,'ou436',{tr:'whipL'});K(53,'worst','WORST FOR FAKE CLAIMS','r',{y:.26,s:140});S(53,'not','g_alley',{tr:'whipR'});S(53,'dagenham','ou420',{tr:'zoom'});K(53,'dagenham','DAGENHAM','g',{y:.78,s:150});S(53,'ford','ou427',{tr:'whipL'});K(53,'eleven','10,980,368 VEHICLES','b',{y:.72,s:150,dur:1.4});S(53,'million','ou429',{tr:'zoom'});
// 2 Northern Ireland
S(54,null,'ni468',{tr:'whipU'});K(54,'shock','THE SHOCK','r',{y:.4,s:250});REGN(54,'number',2,'Northern Ireland','ni473',[54,'1059'],55,null);
S(55,null,'ni444',{tr:'whipL'});K(55,'cheaper','OTHERS: DOWN','g',{y:.28,s:160});S(55,'here','ni450',{tr:'flash'});K(55,'209','+ £209','r',{s:360,y:.42,dur:1.5});S(55,'in','ni441',{tr:'whipR'});K(55,'one','IN 1 YEAR','p',{y:.26,s:170});
S(56,null,'ni449',{tr:'whipL'});K(56,'four','4 OF THE WORST 10','r',{y:.28,s:150});S(56,'and','yo745',{tr:'zoom'});K(56,'fixed','ENGLAND, WALES: FIXED PRICE','g',{y:.24,s:120,dur:1.8});S(56,'northern','ni457',{tr:'whipR'});K(56,'not','NO FIXED PRICE HERE','r',{y:.26,s:130});S(56,'so','ni707',{tr:'whipL'});K(56,'more','A CLAIM COSTS MORE','p',{y:.26,s:140});
S(57,null,'ni466',{g:'dark',tr:'wipe'});MAP(57,null,57,'nobody',{at:960,view:[-19,3,23],open:()=>true,extra:(g,X,Y,p,t)=>{pin(g,X(BEL[0]),Y(BEL[1]),'BELFAST',cl((t-W(57,'belfast')+.1)/.25));arrow(g,X(BEL[0]),Y(BEL[1]),X(DUB[0]),Y(DUB[1]),(t-W(57,'to'))/.7,'#ffd21f');pin(g,X(DUB[0]),Y(DUB[1]),'DUBLIN',cl((t-W(57,'dublin')+.1)/.25))}});S(57,'nobody','ni717',{tr:'zoom'});K(57,'stops','NOBODY STOPS YOU','n',{y:.24,s:150});S(57,'but','ni483',{tr:'whipL'});S(57,'wales','so171',{tr:'whipR'});K(57,'half','HALF THE PRICE','g',{y:.3,s:190,dur:1.4});
// three things
X(58);S(58,null,'lo501',{tr:'zoom'});K(58,'12','+12% IN 2027','r',{y:.4,s:210,keep:1,dur:2.2});K(58,'ey','FORECAST: EY','p',{y:.16,s:90,keep:1,dur:2.6});S(58,'in','lo528',{tr:'whipR'});S(58,'so','lo519',{tr:'whipU'});K(58,'three','3 THINGS TONIGHT','b',{y:.3,s:180});S(58,'set','g_dogc',{tr:'whipL'});K(58,'28','1. ALARM: 28 DAYS','n',{y:.26,s:150});S(58,'check','g_ladies',{tr:'whipR'});K(58,'job','2. JOB TITLE','n',{y:.76,s:150});S(58,'and','g_feet',{tr:'whipU'});K(58,'first','3. NOT THE FIRST PRICE','n',{y:.76,s:140,dur:1.5});
// 1
REGN(59,null,1,'Inner London','lo516',[59,'1079'],60,null,{m:{zm:60}});
S(60,null,'lo511',{tr:'whipL'});K(60,'20','ONLY £20 MORE','p',{y:.26,s:160});S(60,'the','lo504',{tr:'whipR'});S(60,'west','lo513',{tr:'zoom'});K(60,'west','WEST END','g',{y:.76,s:170,dur:1.1});S(60,'1281','lo877',{tr:'flash',g:'dark'});PR(60,'1281',1281,{x:960,y:430,z:1.4,dur:1.5});
S(61,null,'lo529',{tr:'zoom'});S(61,'the/2','lo791',{tr:'whipL'});K(61,'slowest','SLOWEST CAPITAL ON EARTH','r',{y:.26,s:130});S(61,'about','lo532',{tr:'whipR'});K(61,'ten','10 MPH','y',{s:330,y:.4,dur:1.5});
S(62,null,'ck4',{tr:'zoom'});S(62,'run','lo522',{tr:'whipL',m:'f'});K(62,'nine','9 MPH','b',{y:.72,s:210,dur:1.7});
// close
S(63,null,'se616',{tr:'whipL',g:'dark'});LIST(63,null,63,'every',{e:0});S(63,'every','lo887',{tr:'flash',g:'dark'});K(63,'every','£807 A YEAR','y',{s:260,y:.42});S(63,'and','g_smile1',{tr:'zoom'});K(63,'averages','JUST AVERAGES','p',{y:.8,s:130});
S(64,null,'sw102',{tr:'whipU'});S(64,'write','g_cup',{tr:'whipL'});S(64,'let','lo884',{tr:'whipR'});
S(65,null,'g_smile3',{tr:'zoom'});S(65,'and','g_bikeman',{tr:'whipL'});TAIL();X(60,'end');
}
// the last seconds: real pictures and music only, room for YouTube's own cards
function TAIL(){['hi163','bo72','wa45','lo886','g_dash'].forEach((k,i)=>S(65,'end',k,{d:.2+i*1.3,tr:['zoom','whipL','wipe','whipR','whipU'][i],hold:1}))}

// extra pictures by region, taken in this order; G_ = general ones
const BAN=new Set((window.BANNED||'').split(' '));
function POOL(l){const R=[[0,'lo'],[3,'wa'],[7,'bo'],[10,'sw'],[14,'hi'],[18,'so'],[21,'ab'],[24,'ne'],[27,'se'],[30,'ea'],[33,'em'],[38,'ce'],[40,'yo'],[44,'nw'],[48,'wm'],[51,'lo'],[52,'ou'],[54,'ni'],[58,'lo'],[63,'sw']];let r='x_';for(const[a,b]of R)if(l>=a)r=b;const k=Object.keys(PICS).filter(k=>!BAN.has(k));const f=p=>k.filter(x=>x.replace(/\d+$/,'')==p);return[(window.EXTRA||{})[l]||[],f(r)]}
