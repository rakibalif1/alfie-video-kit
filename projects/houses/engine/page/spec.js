// houses film: what happens when. S(line,word,picture) starts a shot on a spoken word; P(a,b,pool) fills the rest of the lines a..b
const r=(g,a,b)=>Array.from({length:b-a+1},(_,i)=>g+String(a+i).padStart(2,'0')).filter(x=>PICS[x]&&!BAN.includes(x)).join(' ');
const css=(e,s)=>{e.style.cssText+=";"+s},el=(p,h,s)=>{const e=document.createElement("div");e.innerHTML=h;css(e,"position:absolute;"+(s||""));p.append(e);return e};
const BAN='door20 b2b51 b2b53 b2b56 b2b58 b2b59 endt40 endt46 endt51 endt52 endt62 mob16 mob17 mob24 detached36 detached21 door28 door36 door8 cold42 bits42 bits46 bits47 det12 tw7 door7 bed6 door21 warm57 bung15 bung18 bung21 bung23 bung25 bung26 bung27 bung28 bung29 bung30 bung31 lowflat01 lowflat05 lowflat07 cold19 cold22 cold23 cold24 cold26 cold29 warm14 warm21 warm22 warm27 warm39 warm51 warm55 warm57 bits05 bung01'.split(' ');
function SPEC(){
const Q=(l,n,sc)=>N(l,'number',n,sc[0],sc[1],null,null,{});
const A=(l,i,o)=>S(l,null,i,o||{});
// hook
A(0,'n_frost',{z:[1.3,1.05]});S(0,'right',r('cold',1,1),{tr:'zoom'});A(1,'n_frozen');S(1,'british','terrace36',{tr:'whipL'});K(1,'3','−3°','y',{s:430,dur:2});S(1,'german','n_wood',{tr:'whipR'});K(1,'german','GERMANY −1°','w',{s:190});
A(2,'terrace21');K(2,'coldest','COLDEST?','r',{s:260,ro:-4});S(2,'number','old28',{tr:'flash'});K(2,'extra','#1 = ?','y',{s:400,dur:2});
A(3,'semi48');S(3,'noise','conv37',{tr:'zoom'});K(3,'full','"FULL OF CHARACTER"','b',{s:150,y:.7});
A(4,'old19');K(4,'warmest','WARMEST → COLDEST','w',{s:150});
Q(4,'9',['TOWER BLOCK|73','Warmest of all']);
// pools
P(0,3,[r('cold',2,9),r('terrace',1,9)].join(' '));
P(4,10,[r('tower',1,70),r('lowflat',17,21),'lowflat31 lowflat29 lowflat03'].join(' '));
P(11,16,[r('lowflat',2,45),r('tower',40,70)].join(' '));
P(17,21,r('terrace',1,70));
P(22,25,[r('b2b',1,70),r('terrace',20,70)].join(' '));
P(26,34,[r('semi',1,75),'newb06'].join(' '));
P(35,41,[r('detached',1,60),r('semi',40,75)].join(' '));
P(42,43,[r('warm',1,16),r('cold',10,16)].join(' '));
P(44,48,[r('endt',1,70),r('terrace',44,70)].join(' '));
P(49,55,[r('bung',3,55)].join(' '));
P(56,61,[r('conv',1,60),'n_sash warm03 warm49'].join(' '));
P(62,65,[r('old',1,80),r('newb',1,80)].join(' '));
P(66,72,[r('bits',1,70),r('warm',29,56)].join(' '));
P(73,78,[r('old',1,80),r('bits',27,70),r('semi',1,75)].join(' '));
P(79,81,r('mob',1,80));
P(82,87,[r('cold',1,45),r('warm',1,45),'n_blanket n_cup n_mug n_pour n_kettle n_wool n_lady n_cat n_cat2 n_snowfir n_snowtree n_wreath n_key'].join(' '));
// tower block
A(5,(PICS.tower02?'tower02':r('tower',1,70).split(' ')[0]));K(5,'warmest','WARMEST','b',{s:230});A(6,'lowflat11');K(6,'share','SHARED WALLS','w',{s:170});S(6,'feet','n_blanket',{tr:'zoom'});
A(7,'lowflat13');A(8,'lowflat17');K(8,'lift','LIFT: BROKEN','r',{s:210,ro:-4});A(9,'lowflat15');A(10,'n_kettle');K(10,'smug','SMUG','y',{s:300,y:.3});
// small block
Q(11,'8',['SMALL BLOCK|71.7','Flats, a few floors']);A(11,'lowflat23');A(12,'lowflat25');A(13,'lowflat16');K(13,'balcony','NO BALCONY?','w',{s:200});A(14,'cold46',{tr:'flash'});K(14,'why','THAT IS WHY','b',{s:220});A(15,'lowflat09');A(16,'cold05');
// mid terrace
Q(17,'7',['MID TERRACE|67.8','In the middle of the row']);A(17,'terrace06');A(18,'terrace09');K(18,'shared','2 SHARED WALLS','y',{s:180,x:.65});A(19,'terrace38');K(19,'1600s','LATE 1600s','w',{x:.66,s:170});K(19,'1875','1875','y',{x:.68,s:260});
A(20,'warm07');K(20,'damp','8 IN 100 DAMP','r',{s:200});A(21,'warm28');K(21,'window','OPEN A WINDOW','b',{s:180,y:.7});
// back-to-back
A(22,'terrace42');K(22,'backtoback','BACK-TO-BACK','y',{s:210});A(23,'terrace02');K(23,'back/3','NO BACK DOOR','r',{s:180,y:.3});A(24,'terrace27');K(24,'1909','BANNED 1909','r',{x:.68,s:160,ro:-4});K(24,'1930s','LEEDS: STILL BUILT','w',{s:150});A(25,'door1');
// semi
Q(26,'6',['THE SEMI|67',"Britain's favourite"]);A(26,'semi64');A(27,'semi46');K(27,'3','1 IN 3 HOMES','y',{x:.66,s:190});K(27,'7','7 MILLION+','w',{x:.66,s:200});A(28,'semi01');K(28,'share','1 WALL SHARED','b',{s:170});
A(29,'semi54');K(29,'bay','BAY WINDOW','w',{s:150,y:.3});A(30,'semi06');K(30,'paint','JUST PAINT','r',{s:220,ro:-5});A(31,'newb06');K(31,'4','4 MILLION HOMES','y',{s:190});A(32,'semi58');A(33,'semi67');K(33,'cold','CHECK THE BAY','b',{s:170,y:.7});S(34,'garden','semi05',{tr:'circle'});
// detached
Q(35,'5',['DETACHED|66.8','No neighbours touching']);A(35,'detached41');A(36,'detached07');K(36,'four','4 WALLS + ROOF','w',{x:.66,s:160});A(37,'detached29');K(37,'4','4 IN 100 COLD','r',{s:220});A(38,'detached46');A(39,'detached32');A(40,'detached10');K(40,'box','THE BOX ROOM','y',{s:200});A(41,'n_sash');K(41,'bedroom','"BEDROOM"','b',{s:220,ro:-4});
// halfway
X(42);A(42,'n_cup');K(42,'press','SUBSCRIBE','r',{s:240,ro:-3});A(43,'warm09');K(43,'1','#1 STILL COMING','y',{s:190});
// end terrace
Q(44,'4',['END TERRACE|65.8','One side in the wind']);A(44,'terrace50');A(45,'terrace55');K(45,'wall','AN EXTRA WALL','w',{s:180,x:.3});A(46,'terrace54');K(46,'cold','COLD PATCH?','b',{s:180});A(47,'terrace47');A(48,'warm01');K(48,'gap','LEAVE A GAP','y',{s:190});
// bungalow
Q(49,'3',['BUNGALOW|65',"Your nan's favourite"]);A(49,'bung16');A(50,'bung42');K(50,'bangla','"BANGLA"','y',{s:300});A(51,'bung45');K(51,'1869','1869','w',{s:300});A(52,'bung07');K(52,'roof','BIG ROOF','r',{s:230,y:.3});A(53,'bung13');K(53,'loft','LOFT INSULATION','b',{s:170});A(54,'bung19');A(55,'bits29');S(55,'why','door8');K(55,'stairs','NO STAIRS','w',{s:220});
// converted flat
Q(56,'2',['CONVERTED FLAT|63.4','A big house, cut up']);A(56,'conv07');A(57,'conv01');K(57,'5','5 IN 100','r',{x:.66,s:260});A(58,'conv02');A(59,'conv13');K(59,'grand','VERY GRAND','y',{s:230,ro:-3});A(60,'conv19');K(60,'single','SINGLE GLASS','w',{s:180});A(61,'warm49');K(61,'curtains','THICK CURTAINS','b',{s:170});
// number one
A(62,'old20',{tr:'flash'});Q(62,'1',['BEFORE 1919|60','An age, not a shape']);A(63,'old24');K(63,'1919','BEFORE 1919','y',{x:.66,s:200});
X(64);D(64,'ages',65,'end',{make(e){e.innerHTML='';const R=[['before 1919',60],['1919–44',65],['1945–64',67],['1965–80',68],['1981–90',70],['1991–2002',71],['2003–13',76],['after 2013',78]];e._b=R.map(([a,v],i)=>{const d=el(e,`<span style="position:absolute;left:0;width:330px;text-align:right;font:400 54px/70px Anton">${a}</span><i style="position:absolute;left:360px;top:4px;height:62px;width:${(v-50)*34}px;background:${i?'#8fdcff':'#c8442b'};transform-origin:0 50%"></i><b style="position:absolute;left:${380+(v-50)*34}px;font:400 62px/70px Anton;color:#f2b63d">${v}</b>`,`left:330px;top:${150+i*88}px;width:1400px;height:70px;text-shadow:0 3px 0 #000`);return d});e.style.background='rgba(6,20,24,.78)'},draw(e,p,left,t){const at=[W(64,null),W(64,'1919'),W(64,'1950s'),W(64,'1970s'),W(64,'1970s')+1,W(65,'1990s'),W(65,'2000s'),W(65,'2013')];e._b.forEach((d,i)=>{const q=Math.max(0,Math.min(1,(t-at[i])/.3));d.style.opacity=q;d.style.transform=`translateX(${(1-q)*-60}px)`})}});
A(64,'old06');A(65,'newb45');
// why
A(66,'bits26');K(66,'solid','ONE SOLID WALL','w',{s:180});A(67,'bits38');K(67,'cavity','CAVITY WALL','y',{x:.3,s:190});K(67,'1920s','1920s','w',{x:.3,s:260});A(68,'bits21');K(68,'taxed','BRICK TAX','r',{s:250,ro:-4});K(68,'1784','1784–1850','y',{s:230});A(69,'conv15');K(69,'windows','WINDOW TAX','r',{s:240,ro:-4});K(69,'1696','1696–1851','y',{s:230});A(70,'conv35');A(71,'warm38');K(71,'chimney','CHIMNEY = HOLE','w',{s:180});A(72,'warm53');
// styles
A(73,'door3');K(73,'tudor','TUDOR','w',{s:200});K(73,'georgian','GEORGIAN','y',{s:200});K(73,'victorian','VICTORIAN','w',{s:200});K(73,'edwardian','EDWARDIAN','y',{s:200});
A(74,'bits28');K(74,'tudor','TUDOR','b',{s:200,y:.25});S(74,'georgian','bits49',{tr:'whipL'});K(74,'georgian','GEORGIAN','b',{s:200,y:.25});A(75,'old18');K(75,'victorian','VICTORIAN','b',{s:200,y:.25});S(75,'edwardian','old26',{tr:'whipR'});K(75,'edwardian','EDWARDIAN','b',{s:200,y:.25});
A(76,'bits01');K(76,'second','2 DOORS = WARMER','y',{s:170});A(77,'bits59');K(77,'landing','THE LANDING','w',{s:200});A(78,'n_key');
// oxford
A(79,'mob01',{tr:'circle'});K(79,'1300s','1300s','y',{s:340});A(80,'mob02');K(80,'mob','MOB QUAD, OXFORD','b',{s:150,y:.72});A(81,r('mob',3,20).split(' ')[0]);
// tonight
A(82,'cold13');K(82,'cold','COLD ALERT: ENGLAND','r',{s:150});K(82,'4','UNTIL 4 JANUARY','w',{s:150,y:.6});A(83,'warm36');K(83,'18','18°C','y',{s:420});A(84,'warm26');K(84,'curtains','CURTAINS','w',{s:200});K(84,'draught','DRAUGHTS','y',{s:200});K(84,'loft','LOFT','w',{s:200});A(85,'n_wreath');K(85,'neighbour','CHECK ON THEM','b',{s:180});
A(86,'door6');K(86,'house','YOUR HOUSE?','y',{s:260});A(87,'n_cat');K(87,'comments','HOW COLD IS YOURS?','w',{s:150,y:.3});
P(9,10,'tw24 tw14 n_mug n_pour n_wool '+r('warm',29,56));
P(21,21,r('warm',29,56));P(34,34,r('door',1,40)+' warm31');
P(35,41,[['det1','det2','det4','det6','det7','det10','det15','det16','det17','det18','det28'].join(' '),'bed1 bed3 bed9 bed10 bed12 bed14 bed16 tw24',r('door',1,40)].join(' '));
P(47,48,r('door',1,40)+' '+r('warm',29,56));P(54,55,r('bed',1,16)+' '+r('door',1,40));
P(76,78,['n_wreath n_key bed4 bed8 bed11 door4 door14 door16 door28 door36 n_wool n_lady',r('warm',29,56)].join(' '));
S(25,1.52,'newb46');
S(41,1.37,'warm47');
S(46,1.41,'door9');
S(46,3.59,'newb49');
S(54,3.21,'newb53');
S(75,1.61,'cold47');
S(75,5.37,'newb54');
}
window.SWAP={bits50:'vic15',door9:'vic7',warm31:'vic14',cold47:'vic13',b2b57:'vic8',warm40:'warm48',newb53:'newb59'};
