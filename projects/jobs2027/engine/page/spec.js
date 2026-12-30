// what happens when. Every time hangs on a spoken word.
const css=(e,s)=>{e.style.cssText+=';'+s},el=(p,h,s)=>{const e=document.createElement('div');e.innerHTML=h;css(e,'position:absolute;'+(s||''));p.append(e);return e};
// two bars, true to scale (£0 at the left)
function CMP(l,w,l2,w2,A,B,wb,o={}){D(l,w,l2,w2,{make(e){this.r=[A,B].map((x,i)=>{const y=(o.y||560)+i*122;return[el(e,'',`left:0;top:${y}px;height:106px;background:${i?'#ff5a0a':'#d8f51d'};box-shadow:0 12px 30px rgba(0,0,0,.5)`),el(e,x[0],`left:44px;top:${y+17}px;font:400 66px/1 Anton;color:#111;white-space:nowrap`),el(e,'',`top:${y+17}px;font:400 66px/1 Anton;color:#fff;white-space:nowrap;text-shadow:0 4px 0 #000,0 0 18px #000`)]})},
 draw(e,p,q,t){[A,B].forEach((x,i)=>{const s=i?W(...wb):W(l,w)+(o.d||0),k=out3((t-s)/.55),v=x[1]*k,g=this.r[i];g[0].style.width=v/80000*1500+'px';g[1].style.opacity=cl((t-s)/.12);g[2].style.left=v/80000*1500+26+'px';g[2].textContent=t>s?gbp(v):''})}},o)}
function SPEC(){
X(6,'so');X(10,null);X(31,null);X(35,null);X(53,null);X(56,null);X(59,'one');X(62,null);X(65,null);
// ---------- hook
S(0,null,'wig1',{z:[1.0,1.12]});S(0,'years','lawbooks',{tr:'whipL'});K(0,'years','YEARS OF STUDY','w',{y:.74,s:150});S(0,'typical','barrister',{tr:'zoom',m:'f',f:[.5,.35]});K(0,'55000','£55,000','b',{y:.7,s:210,dur:2});
S(1,null,'cab1',{tr:'flash',z:[1.02,1.2]});K(1,'no','NO DEGREE','r',{y:.3,ro:-5,s:190});S(1,'typical','az_front',{tr:'whipR'});K(1,'74000','£74,000','y',{y:.44,s:360,dur:2.2});
S(2,null,'jobcentre',{tr:'glitch',g:'dark'});K(2,'adverts','NOT ADVERTS','r',{ro:-6,dur:1.1});S(2,'official','treasury',{tr:'whipL'});K(2,'official','OFFICIAL FIGURES','w',{y:.72,s:150,dur:1.4});S(2,'whole','crowd1',{tr:'whipU'});S(2,'stranger','crowd2',{tr:'glitch',g:'dark'});
S(3,null,'scaf1',{tr:'wipe'});CMP(3,'scaffolding',4,null,['SCAFFOLDER',48764],['ARCHITECT',47664],[3,'architect']);S(3,'earns','scaf2',{tr:'whipL'});S(3,'architect','plans1',{tr:'whipR'});S(3,'drew','archmodel',{tr:'whipL'});
S(4,null,'london1',{tr:'circle'});K(4,'best','28 JOBS','y',{y:.36,s:300,dur:1.5});S(4,'without','grad5',{tr:'flash',g:'dark'});K(4,'without','NO DEGREE NEEDED','r',{ro:-4,s:160,y:.44});S(4,'number','goldcoins3',{tr:'zoom'});K(4,'number','NO. 2','b',{y:.36,s:260,dur:1});S(4,'solicitor','solicitor1',{tr:'whipL',g:'dark'});S(4,'room','sigext',{tr:'glitch',g:'dark'});K(4,'never','WHICH ROOM?','w',{y:.4,s:210});
// ---------- 28
S(5,null,'elec1',{tr:'zoom'});N(5,'28',28,'ELECTRICIAN',40717,'elecA');S(5,'40717','elec3',{tr:'whipL'});
S(6,null,'commute1',{tr:'wipe'});CMP(6,'exactly',6,'so',['ELECTRICIAN',40717],['TYPICAL WORKER',40911],[6,'typical']);S(6,'typical','commute2',{tr:'whipR'});S(6,'so','crane13',{tr:'zoom'});K(6,'beats','ALL ABOVE AVERAGE','r',{ro:-4,s:165,y:.4,dur:1.2});S(6,'every','crowd5',{tr:'whipU'});
S(7,null,'code1',{tr:'glitch'});N(7,null,27,'DATABASES &amp; WEBSITES',40998,'server1');S(7,'websites','code2',{tr:'whipL'});S(7,'you','code3',{tr:'whipU'});K(7,'apprenticeship','APPRENTICESHIP','b',{y:.7,s:150,dur:1.3});
S(8,null,'prison1',{tr:'flash'});N(8,null,26,'PRISON OFFICER',41015,'prison2');S(8,'and','lect1',{tr:'whipL'});K(8,'qualifications','QUALIFICATIONS: 0','r',{y:.7,s:170,ro:-3,dur:1.7});S(8,'not/2','prison4',{tr:'zoom'});
S(9,null,'prison3',{tr:'strips',g:'dark'});S(9,'but','dinner1',{tr:'whipR'});
S(10,null,'boss1',{tr:'wipe'});K(10,'no','NO BOSSES','w',{y:.34,s:230,dur:1.4});S(10,"government's",'whitehall1',{tr:'whipL'});K(10,'careers','A WAY IN WITHOUT UNI','b',{y:.7,s:130,dur:2});S(10,'without','unigate',{tr:'whipU',g:'dark'});S(10,'only','factory2',{tr:'whipU'});
S(11,null,'crowd3',{tr:'circle'});K(11,'middle','THE PERSON IN THE MIDDLE','y',{y:.36,s:140,dur:1.7});S(11,'works','commute3',{tr:'whipL'});S(11,'beginners','appr1',{tr:'zoom'});K(11,'lower','STARTERS EARN LESS','r',{y:.7,s:150,dur:1.6});S(11,'honest','appr2',{tr:'whipR'});
// ---------- 25-21
S(12,null,'charts1',{tr:'glitch'});N(12,null,25,'DATA ANALYST',41247,'charts2',null,{hold:1.1});S(12,'24','type1',{tr:'whipL'});N(12,'24',24,'WRITERS &amp; TRANSLATORS',41250,'type2');S(12,'41250','write1',{tr:'whipR',d:.4});
S(13,null,'numbers1',{tr:'whipU'});S(13,'hates','bookshelf',{tr:'whipR'});K(13,'three','£3 APART','y',{y:.4,s:300,dur:1.3});
S(14,null,'roof1',{tr:'zoom'});N(14,null,23,'ESTIMATOR',41372,'roof4');S(14,'broken','roof3',{tr:'whipL'});S(14,'breathes','roof2',{tr:'zoom',z:[1,1.3]});K(14,'breathes','“Hssssss...”','m',{y:.42,s:190,dur:1.5});S(14,'tells','notes1',{tr:'whipU'});
S(15,null,'goldcoins',{tr:'flash'});
S(16,null,'road1',{tr:'wipe'});N(16,null,22,'ROAD WORKER',41451,'road2');S(16,'rain','road3',{tr:'whipL'});S(16,'night','road4',{tr:'whipR'});S(16,'million','jam1',{tr:'zoom'});S(16,'angry','jam2',{tr:'glitch',g:'red'});
S(17,null,'treasury2',{tr:'circle'});N(17,null,21,'PUBLIC SERVICES OFFICER',41535,'whitehall2');S(17,'yes','office1',{tr:'whipL'});S(17,'chair','office2',{tr:'whipU'});S(17,'rain','rain1',{tr:'whipR'});S(17,'councils','jam4',{tr:'wipe'});
// ---------- 20-16
S(18,null,'sales1',{tr:'zoom'});N(18,null,20,'BUSINESS SALES',41694,'shake1');S(18,'exam','exam1',{tr:'whipL'});S(18,'like','phone1',{tr:'whipR'});
S(19,null,'lorry1',{tr:'wipe'});N(19,null,19,'LORRY DRIVER',41735,'lorry2');S(19,'look','lorry3',{tr:'whipL'});K(19,'48','48 HOURS','r',{y:.7,s:210,dur:1.4});S(19,'41735','lorry5',{tr:'whipU'});
S(20,null,'lorry4',{tr:'flash'});K(20,'17','£17 AN HOUR','y',{y:.44,s:250,dur:1.4});S(20,'remember','lorrycab',{tr:'whipU',g:'dark'});S(20,'one','crane9',{tr:'zoom',g:'dark'});K(20,'hiding','HIDING IT','r',{ro:-5,s:200,dur:1.2});
S(21,null,'factory1',{tr:'whipR'});N(21,null,18,'MAINTENANCE FITTER',41943,'fitter1');S(21,'machines','tech3',{tr:'whipL'});S(21,'41943','bolts1',{tr:'zoom'});
S(22,null,'studio1',{tr:'glitch'});N(22,null,17,'TV &amp; THEATRE PRODUCER',41984,'studio2');S(22,'theatre','stage1',{tr:'whipU'});S(22,'you','cables1',{tr:'whipL'});
S(23,null,'router1',{tr:'zoom'});N(23,null,16,'TELECOMS ENGINEER',41989,'openreach9');S(23,'internet','openreach2',{tr:'whipR'});
S(24,null,'clock2',{tr:'whipL'});K(24,'between','8 TO 6','t',{y:.42,s:240,ro:-4,dur:1.2});S(24,'never','openreach8',{tr:'zoom'});K(24,'month','WHICH MONTH?','r',{ro:4,x:.66,y:.26,s:165});
// ---------- 15-12
S(25,null,'aircon2',{tr:'whipU'});N(25,null,15,'AIR CONDITIONING ENGINEER',42199,'aircon1');S(25,'supermarket','super1',{tr:'whipL'});S(25,'hospital','hospital1',{tr:'whipR'});S(25,'data','dc2',{tr:'whipL'});S(25,'42199','aircon3',{tr:'whipU'});
S(26,null,'dig1',{tr:'wipe'});N(26,null,14,'GROUNDWORKER',42381,'dig2');S(26,'house','newhouse',{tr:'whipL'});S(26,'road','dig3',{tr:'whipR'});S(26,'dig','dig4',{tr:'zoom'});S(26,'and','dig5',{tr:'flash'});K(26,'11%','+11% IN ONE YEAR','y',{y:.44,s:220,dur:1.6});
S(27,null,'trench1',{tr:'spin'});S(27,'good','cones1',{tr:'zoom'});
S(28,null,'motor3',{tr:'zoom'});N(28,null,13,'ELECTRICAL MECHANIC',44785,'motor2');S(28,'machines','motor4',{tr:'whipL'});S(28,'44785','wrench1',{tr:'whipR'});
S(29,null,'fire1',{tr:'flash'});N(29,null,12,'FIREFIGHTER',44844,'fire2');S(29,'everybody','fire4',{tr:'whipL'});S(29,'out','exit2',{tr:'whipR'});S(29,'they','fire8',{tr:'zoom',z:[1,1.3]});
S(30,null,'fire11',{tr:'whipU'});K(30,'fitness','FITNESS TEST','b',{y:.7,s:190,dur:1.2});S(30,'driving','fire9',{tr:'whipL'});K(30,'driving','DRIVING LICENCE','b',{y:.36,s:180,dur:1.3});S(30,'many','class3',{tr:'whipR'});
// ---------- air traffic control
S(31,null,'sky1',{tr:'circle',g:'dark'});K(31,'missing','MISSING','r',{ro:-7,s:300,dur:1.5});S(31,'table','sky2',{tr:'glitch',g:'dark'});K(31,'number','£ ? ? ?','y',{s:330});
S(32,null,'atc8',{tr:'zoom'});S(32,'quiet','atc7',{tr:'whipL'});S(32,'thousands','plane1',{tr:'whipU'});S(32,'trust','cabin1',{tr:'whipR'});S(32,'air','tower1',{tr:'flash'});N(32,'air',null,'AIR TRAFFIC CONTROLLER',0,null,null,{});
S(33,null,'tower2',{tr:'whipL'});S(33,"britain's",'atc6',{tr:'whipU'});K(33,'74000','£74,000','w',{y:.32,s:250,dur:3});S(33,'74000','runway1',{tr:'whipR'});K(33,'140000','to £140,000','y',{y:.58,s:270,dur:2});S(33,'140000','plane2',{tr:'flash'});
S(34,null,'atc3',{tr:'whipL'});S(34,'aptitude','atc4',{tr:'glitch'});S(34,'they','plane3',{tr:'whipU'});K(34,'pay','PAID WHILE YOU LEARN','b',{y:.68,s:140});
S(35,null,'friends1',{tr:'whipR'});K(35,'subscribe','SUBSCRIBE','r',{y:.42,s:220,dur:1.3});S(35,'send','phone2',{tr:'whipL'});S(35,'now','londonnight',{tr:'zoom'});K(35,'top','TOP 11','y',{s:380,dur:1.2});
// ---------- 11-7
S(36,null,'tech1',{tr:'flash'});N(36,null,11,'ENGINEERING TECHNICIAN',45867,'openreach4');S(36,'actually','server2',{tr:'whipL'});S(36,'idea','plans2',{tr:'whipR'});
S(37,null,'hse1',{tr:'whipU'});N(37,null,10,'HEALTH &amp; SAFETY ADVISER',48105,'window1');S(37,'please','ladder1',{tr:'whipL'});S(37,'not','chair1',{tr:'zoom'});S(37,'person','lift1',{tr:'whipR'});
S(38,null,'party1',{tr:'circle'});S(38,'exits','exit1',{tr:'whipR'});
S(39,null,'scaf3',{tr:'wipe'});N(39,null,9,'SCAFFOLDER',48764,'scaf4');S(39,'the/2','archboard',{tr:'whipL'});S(39,'seven','lect2',{tr:'whipU'});K(39,'seven','7 YEARS','w',{x:.66,y:.42,s:260,dur:1.1});S(39,'47664','scaf5',{tr:'zoom'});CMP(39,'47664',40,null,['SCAFFOLDER',48764],['ARCHITECT',47664],[39,'47664'],{});
S(40,null,'scaf6',{tr:'whipR'});K(40,'two-year','2 YEARS','b',{x:.66,y:.4,s:240,dur:1.2});S(40,'paid','scaf7',{tr:'whipL'});S(40,'gym','scaf8',{tr:'zoom'});K(40,'gym','FREE GYM','r',{x:.66,ro:-5,y:.42,s:200});
S(41,null,'air1',{tr:'zoom'});N(41,null,8,'AIRCRAFT MECHANIC',48965,'air2');S(41,'every','plane4',{tr:'whipL'});S(41,'somebody','air3',{tr:'whipR'});S(41,'signed','sign1',{tr:'whipU'});K(41,'safe','SAFE','b',{x:.66,ro:-8,s:240});
S(42,null,'track1',{tr:'flash'});N(42,null,7,'TRACK WORKER',49009,'track2');S(42,'night','track3',{tr:'whipL'});S(42,'last','crowd4',{tr:'whipR'});S(42,'they','track4',{tr:'whipU'});S(42,'repair','track5',{tr:'zoom'});
S(43,null,'rails1',{tr:'whipL'});K(43,'railway','RAILWAY','y',{x:.62,s:290,dur:1.5});S(43,'about','rails2',{tr:'zoom'});S(43,'again','rails3',{tr:'whipR'});S(43,'again/2','rails4',{tr:'whipL'});
// ---------- 6-5
S(44,null,'crane1',{tr:'wipe'});N(44,null,6,'CRANE DRIVER',49106,'crane2');S(44,'best','crane3',{tr:'whipU'});
S(45,null,'crane4',{tr:'glitch',g:'dark'});K(45,'trick','THE TRICK','r',{x:.66,ro:-5,s:200,dur:1});S(45,'50','clock3',{tr:'whipL'});K(45,'50','50 HOURS','w',{x:.66,y:.42,s:230,dur:1.3});S(45,'per','crane5',{tr:'whipR'});K(45,'19','UNDER £19','y',{x:.66,y:.42,s:250});
S(46,null,'toilet1',{tr:'whipU',f:[.5,.1,.5,.9],z:[1.6,1.6]});S(46,'so','coffee1',{tr:'zoom'});
S(47,null,'guard1',{tr:'flash'});N(47,null,5,'TRAIN GUARD',49395,'guard2');S(47,'ticket','guard8',{tr:'whipL'});S(47,'secondary','class1',{tr:'whipR'});CMP(47,'earns',48,null,['TRAIN GUARD',49395],['SCHOOL TEACHER',49491],[47,'teacher']);S(47,'gap','class2',{tr:'zoom'});K(47,'96','£96','y',{x:.66,y:.3,s:260});
S(48,null,'guard3',{tr:'strips'});S(48,'shut','guard4',{tr:'whipL'});
// ---------- 4-3
S(49,null,'lloyds1',{tr:'circle'});N(49,null,4,'INSURANCE UNDERWRITER',51226,'lloyds2');S(49,'never','lloyds3',{tr:'whipL'});S(49,'car','crash1',{tr:'glitch'});K(49,'costs','WHO SET YOUR PRICE?','r',{x:.62,y:.44,s:130});
S(50,null,'school2',{tr:'whipR'});S(50,'apprenticeship','lloyds4',{tr:'whipU'});K(50,'apprenticeship','NO UNIVERSITY','b',{x:.66,y:.42,s:170,dur:1.2});S(50,'insurance','city1',{tr:'whipL'});
S(51,null,'police1',{tr:'flash'});N(51,null,3,'POLICE OFFICER',52569,'police2');S(51,'people','police3',{tr:'whipL'});K(51,'degree','DEGREE?','w',{x:.66,y:.4,s:220,dur:1});S(51,'you/2','police4',{tr:'zoom'});K(51,'you/2','NOT NEEDED','r',{x:.66,ro:-5,y:.68,s:200});
S(52,null,'police5',{tr:'whipR'});K(52,'two-year','2-YEAR PROGRAMME','b',{x:.64,y:.4,s:130,dur:1.4});S(52,'you','police6',{tr:'whipU'});S(52,'paid','police7',{tr:'whipL'});K(52,'paid','PAID','y',{x:.66,s:260,dur:1.2});S(52,'usually','exam2',{tr:'whipR'});K(52,'a/2','A LEVELS','w',{x:.66,y:.42,s:200});S(52,'something','class4',{tr:'whipU'});
// ---------- 2
S(53,null,'sigbox1',{tr:'zoom',g:'dark'});K(53,'2','NUMBER 2','y',{s:320,dur:1.2});S(53,'room','sigbox2',{tr:'glitch',g:'dark'});S(53,'every','stop1',{tr:'whipL'});S(53,'nowhere','stop2',{tr:'whipU'});S(53,'somebody','sigbox3',{tr:'zoom'});
S(54,null,'sig10',{tr:'flash'});N(54,null,2,'RAILWAY SIGNALLER',58370,'sig8');S(54,'guide','sigphone',{tr:'whipL'});S(54,'trains','sig4',{tr:'whipR'});S(54,'58370','sig5',{tr:'zoom'});S(54,'a','solicitor2',{tr:'whipU'});CMP(54,'a',55,null,['SIGNALLER',58370],['SOLICITOR',57197],[54,'57197']);
S(55,null,'school3',{tr:'whipL'});K(55,'english','ENGLISH + MATHS','b',{x:.64,y:.4,s:150,dur:1.2});S(55,'experience','sigyoung',{tr:'whipR'});K(55,'experience','EXPERIENCE: 0','r',{x:.66,y:.42,s:170,dur:1.2});S(55,'network','netrail1',{tr:'whipU'});
// ---------- 1
S(56,null,'train1',{tr:'zoom',g:'dark'});K(56,'1','NUMBER 1','y',{s:340,dur:1.1});S(56,'railway','train2',{tr:'whipL'});S(56,'the/2','train7',{tr:'flash'});N(56,'driver',1,'TRAIN DRIVER',74375,'cab2');
S(57,null,'cab3',{tr:'whipR'});K(57,'40','£40 AN HOUR','y',{x:.64,y:.42,s:210,dur:1.6});S(57,'36','train4',{tr:'whipU'});S(57,'head','school5',{tr:'whipL'});CMP(57,'head',58,null,['TRAIN DRIVER',74375],['HEAD TEACHER',73110],[57,'teacher']);
S(58,null,'train9',{tr:'zoom'});K(58,'new','NEW','r',{x:.66,ro:-6,s:280,dur:1.1});S(58,'you','young1',{tr:'whipL'});K(58,'drive','AGE 18','y',{x:.66,s:320,dur:1.4});S(58,'old','train10',{tr:'whipR',g:'bw'});K(58,'20','OLD LIMIT: 20','w',{x:.66,s:200});
S(59,null,'plat1',{tr:'wipe'});S(59,'because','plat2',{tr:'whipL'});S(59,'one','train6',{tr:'whipR',g:'dark'});
D(59,'one',60,null,{make(e){this.c=document.createElement('canvas');this.c.width=1920;this.c.height=1080;e.append(this.c);this.h=el(e,'','left:0;right:0;top:44px;text-align:center;font:400 128px/1 Anton;color:#d8f51d;text-shadow:0 7px 0 #000')},draw(e,p,q,t){const g=this.c.getContext('2d'),a=W(59,'5000'),k=cl((t-a+.15)/.9);g.clearRect(0,0,1920,1080);g.fillStyle=`rgba(8,9,12,${.45+.4*k})`;g.fillRect(0,0,1920,1080);const n=Math.round(5000*k*k);g.fillStyle='#fff';for(let i=0;i<n;i++)g.fillRect(100+(i%100)*17.3,206+Math.floor(i/100)*12.6,11,8.4);const w=t>W(59,'8');if(w)for(let j=0;j<8;j++){const i=[1212,1733,2351,2868,3127,1589,3642,2440][j],z=k>0?1:3.2,X0=lp(420+j*150,100+(i%100)*17.3,k),Y0=lp(520,206+Math.floor(i/100)*12.6,k),s=lp(110,22,k);g.fillStyle='#ff5a0a';g.fillRect(X0,Y0,s,s)}this.h.textContent=k>.02?Math.round(5000*k*k).toLocaleString('en-GB')+' PEOPLE, 8 PLACES':w?'8 PLACES':''}});
S(60,null,'exam3',{tr:'whipU'});K(60,'not','NOT MATHS','r',{x:.66,ro:-4,y:.4,s:200,dur:.9});S(60,'attention','cab4',{tr:'zoom',z:[1,1.35]});K(60,'attention','ATTENTION','y',{x:.64,y:.4,s:210,dur:1.1});S(60,'boring','rails5',{tr:'whipL'});S(60,'hour','cab6',{tr:'whipR'});S(60,'mistake','signal1',{tr:'glitch',g:'red'});
S(61,null,'toddler1',{tr:'whipU'});S(61,'you','toddler2',{tr:'zoom'});
// ---------- both, students, end
S(62,null,'grad2',{tr:'circle'});K(62,'degree','DEGREE APPRENTICESHIP','b',{y:.36,s:140,dur:1.8});S(62,'work','appr3',{tr:'whipL'});S(62,'wage','shake2',{tr:'whipR'});S(62,'university','grad3',{tr:'whipU'});K(62,'fees','FEES: £0 FOR YOU','y',{y:.68,s:210});S(62,'apprenticeship','openreach6',{tr:'zoom'});
S(63,null,'code4',{tr:'glitch'});K(63,'59862','£59,862','y',{y:.42,s:320,dur:1.4});S(63,'most','code5',{tr:'whipL'});S(63,'doors','door1',{tr:'zoom'});K(63,'degree/2','CAN BE FREE','b',{y:.42,s:210});
S(64,null,'student1',{tr:'whipR'});S(64,'term','student2',{tr:'whipU'});K(64,'20','20 HOURS A WEEK','r',{y:.4,s:190,dur:1.7});S(64,'keep','student3',{tr:'whipL'});S(64,'degree','grad4',{tr:'zoom'});
S(65,null,'city2',{tr:'wipe'});S(65,'what','london2',{tr:'whipL'});S(65,'tell','tube1',{tr:'whipU'});K(65,'comments','TELL US BELOW','y',{x:.26,y:.12,s:110,dur:1.3});S(65,'people','end4',{tr:'whipR'});
S(66,null,'end5',{tr:'circle',g:'dark'});S(66,'and','london3',{tr:'zoom',g:'dark'});S(66,'end','train8',{tr:'whipL',d:.4});S(66,'end','crane12',{tr:'whipU',d:3.3});
D(65,'tell',66,'end',{make(e){el(e,'','inset:0;background:linear-gradient(90deg,rgba(8,9,12,.25),rgba(8,9,12,.82) 60%)');this.b=el(e,'','right:90px;top:250px;width:860px;height:484px;border:10px solid #d8f51d;border-radius:18px;background:rgba(8,9,12,.72);box-shadow:0 24px 60px rgba(0,0,0,.6)');this.h=el(e,'WATCH NEXT','right:90px;top:136px;width:880px;text-align:center;font:400 96px/1 Anton;color:#d8f51d;text-shadow:0 6px 0 #000');this.c=el(e,'','left:330px;top:300px;width:330px;height:330px;border:10px solid #ff5a0a;border-radius:50%;background:rgba(8,9,12,.72);box-sizing:border-box');this.s=el(e,'SUBSCRIBE','left:195px;top:660px;width:600px;text-align:center;font:400 84px/1 Anton;color:#fff;text-shadow:0 6px 0 #000')},
draw(e,p,q,t){const k=out3((t-W(65,'tell'))/.6);e.style.opacity=k;this.b.style.transform=`translateX(${(1-k)*400}px)`;this.c.style.transform=`scale(${.4+.6*k+.02*Math.sin(t*4)})`}},{e:7});
}
