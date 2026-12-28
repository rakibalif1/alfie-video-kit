// version 2: no charge sheet and no stamps after every club. One crime, pictures in colour, the punchline appears when it is spoken.
// K(line, 'picture word>picture word>picture', signs). a card: C(scene, number, NAME, percent, picture, PLAYER, word of the name)
const PQ=(i,j,s,f,o)=>{const q='s'+i+'.'+j;s.split(' ').forEach((x,n)=>{const[w,k]=n?x.split('>'):[0,x];shot(n?q+':'+w+'-.12':q+'-.12',k,...V[k],f,o)})};
const C=(i,n,name,p,pic,who,wp,w)=>{const s='s'+i+'.0',t0=at(s)-.22;CLUBAT.push([at(s+':Number')-.1,n]);cue('thud',t0+.1);cue('gavel',at(s+':Number')-.05);cue('crowd',s+':'+wp+'-.2',p);shot(t0,pic,...V[pic],t=>{card(t,s+':'+(w||name.split(' ')[0])+'-.12',name,s+':'+wp+'-.25',p);wht(t,s+':'+(w||name.split(' ')[0])+'+.1',who,960,590,84)})};
// signs: [style, word, TEXT, x, y, size, end word]. styles: r red, w white, b black, h handwriting. a sign also makes its sound
const K=(i,j,s,G=[],f)=>{const q='s'+i+'.'+j,R=w=>typeof w=='number'?at(q)+w:q+':'+w+'-.08';PQ(i,j,s,t=>{G.forEach(([k,w,x,X0=960,y=880,z=190,e])=>{const o=e?{end:q+':'+e+'-.14'}:{};(k=='h'?hand:k=='w'?wht:k=='b'?blk:S)(t,R(w),x,X0,y,z,o)});f&&f(t)});G.forEach(g=>cue(g[0]=='h'?'pen':'sign',R(g[1])))};
// the punishment: a black sign on top, then the sentence
const PU=(i,j,s,w,x,z=170,h)=>K(i,j,s,[['b',0,'THE PUNISHMENT',960,150,110],[h?'h':'r',w,x,960,880,z]]);
const K_=(r,k,f)=>shot(r,k,...V[k],f);
/* opening */
K(0,0,'trn_ars3 rob>hf_wallet Liverpool>s13c4 Manchester>h_mun',[['w','paid','ARSENAL PAID ...',960,880,180,'rob'],['r','rob','PICKPOCKETS !',960,880,200,'Liverpool'],['r','own/2','OWN THE WORD ?',960,880,190,'Manchester'],['r','shirt','BLAME THE SHIRT',960,880,190]]);cue('gavel',.12);
K(0,1,'s00b1 charge>s12b1',[['r','twenty','ALL 20 IN COURT',960,250,170,'charge']],t=>sheet(t,'s0.1:charge-.1','1 - 20',['EVERYBODY HATES YOU.']));cue('gavel','s0.1:Order-.1');cue('gavel','s0.1:Order+.3');cue('print','s0.1:charge');cue('type',at('s0.1:charge')+.5,20);
K(0,2,'s00c1 Number>s00c3 Number/2>hf_crowd',[['b','YouGov','YOUGOV ASKED BRITAIN',960,880,150,'Number'],['w','least','20 = LEAST HATED',960,880,170,'Number/2'],['r','Number/2','1 = MOST HATED',960,880,190]]);
K(0,3,'s00d1 punishment>s17b1 hammer>hf_hammer');cue('gavel','s0.3:hammer+.45');cue('gavel','s0.3:hammer+.75');
/* 20 */
C(1,20,'BRIGHTON',8,'mp_11b','YANKUBA MINTEH','eight');
K(1,1,'s06c2 Mois>s01c1',[['r','shop','A SHOP',960,880,230,'They/3'],['w','Mois','MOISÉS CAICEDO',960,900,170,'hundred'],['r','hundred','UP TO £115 MILLION',960,880,190]]);
PU(1,2,'hf_bag','do','DO YOU NEED A BAG ?',175);
/* 19 */
C(2,19,'BRENTFORD',9,'mp_03b','IGOR THIAGO','Nine');
K(2,1,'s02c1 So>s02c3 needed>s02e1',[['b','betting','BETTING',960,880,200,'So'],['r','ten','10 ATTEMPTS',960,880,210]]);
PU(2,2,'s02c2 old>s02b1','new','1 NEW CALCULATOR');
/* 18 */
C(3,18,'HULL CITY',10,'mp_02a','MATT CROOKS','Ten');
K(3,1,'s03c1 Then>s03c2 Hull>s03c3',[['w','sixth','6TH PLACE',960,880,190,'Then'],['b','spying','SPYING',960,880,200,'Hull'],['r','won','HULL WIN',960,880,220]]);
K(3,2,'s03b1 Hull>s03d2',[['r','television','THANK YOU',960,880,200]]);
/* 17 */
C(4,17,'BOURNEMOUTH',10,'mp_01a','JUSTIN KLUIVERT','ten');
K(4,1,'s04c1 Milan/2>s04c2 Bournemouth>s04c3',[['r','copied','COPIED FROM MILAN',960,880,180,'Now'],['b','seventy','MILAN: 75,000',960,880,190,'Bournemouth'],['r','twelve','BOURNEMOUTH: 12,000',960,880,170]]);
K(4,2,'hf_parcel And>trn_bou2',[['b','Milan','1 x AC MILAN',960,880,190,'And'],['r','post','DELIVERED',960,880,210]]);
/* 16 */
C(5,16,'NEWCASTLE UNITED',12,'trn_new1','HARVEY BARNES','Twelve');
K(5,1,'s05e1 manager>s05c3',[['w','twelve','12 POINTS IN FRONT',960,880,170,'April'],['b','gone','GONE',960,880,220,'manager'],['w','Kevin','KEVIN KEEGAN',960,900,170,'I/4'],['h','love','I will LOVE it!',960,880,180]]);
K(5,2,'s21a1 He>hf_shout',[['w','won','MAN UNITED WIN IT',960,880,180,'He'],['r','not','HE DID NOT LOVE IT',960,880,180]]);
/* 15 */
C(6,15,'NOTTINGHAM FOREST',12,'mp_06a','NIKOLA MILENKOVIĆ','Twelve');
K(6,1,'s06d2 And/2>s06d1',[['r','twenty','21 NEW PLAYERS',960,880,200,'And/2'],['r','fifth','5 MANAGERS, 1 YEAR',960,880,180]]);
PU(6,2,'hf_tag','name','hello, I am new!',190,1);
/* 14 */
C(7,14,'IPSWICH TOWN',12,'trn_ips2','JULIO ENCISO','Twelve');
K(7,1,'s07e1 Ed>s07c1',[['r','seventeen','No. 17',960,880,240,'It'],['b','Ed','ED SHEERAN',960,880,190,'got'],['r','squad','PLAYER No. 17',960,880,190]]);
K(7,2,'s07c2 World>hf_tour',[['r','World','WORLD TOUR',960,880,210]]);
/* 13 */
C(8,13,'COVENTRY CITY',13,'mo_cov1','HAJI WRIGHT','Thirteen');
K(8,1,'s08c2 Sunderland>s08c3 Jimmy>s08c4 result>s08c1',[['b','nineteen','1977',960,880,220,'late'],['w','late','LATE',960,880,220,'Sunderland'],['b','lost','SUNDERLAND LOST',960,880,180,'Jimmy'],['w','Jimmy','JIMMY HILL',960,900,170,'result'],['r','scoreboard','NOW EVERYBODY KNOWS',960,900,160]]);
K(8,2,'s08d1',[['r','both','NO MORE GOALS = SAFE',960,880,170]]);
K(8,3,'hf_friends',[['r','friends','VERY GOOD FRIENDS',960,880,185]]);
/* 12 */
C(9,12,'FULHAM',14,'trn_ful3','EMILE SMITH ROWE','Fourteen');
K(9,1,'hf_phone And>s09e2',[['b','million','1,000,000 COMMENTS',960,880,170,'And'],['r','fewest','FEWEST BAD WORDS',960,880,185]]);
K(9,2,'trn_ful1 They/2>hf_letter',[['h','Dear','Dear Sir, ...',960,880,230]]);
/* 11 */
C(10,11,'SUNDERLAND',14,'mp_12b','ENZO LE FÉE','Fourteen');
K(10,1,'s10e1 fan>hf_ball Darren>s10c3 flies>s10c2',[['b','two','2009',960,880,220,'fan'],['r','beach','A BEACH BALL',960,880,190,'Darren'],['w','Darren','DARREN BENT',960,900,170,'flies'],['r','counts','IT COUNTS !',960,880,220]]);
K(10,2,'s10c1 Best>s10d1',[['b','Liverpool','A LIVERPOOL FAN',960,880,180,'Best'],['r','Best','BEST PASS OF THE SEASON',960,880,155]]);
/* half time */
CLUBAT.push([at('s11.0-.2'),0]);K(11,0,'s11a2 One>s11a3 subscribe>s00d2',[['b','Arsenal','ARSENAL',480,330,150,'One'],['b','Liverpool','LIVERPOOL',1420,330,150,'One'],['b','Chelsea','CHELSEA',480,560,150,'One'],['b','Tottenham','TOTTENHAM',1420,560,150,'One'],['b','Both','MANCHESTER x 2',960,800,150,'One'],['r','third','1 IN 3',960,880,260,'subscribe'],['r','subscribe','SUBSCRIBE: FREE',960,880,190]]);
/* 10 */
C(12,10,'CRYSTAL PALACE',17,'mp_11a','CHRIS RICHARDS','Seventeen');
K(12,1,'s12a1 new>s12c1 Other>s12c2 Palace>s12c3 flew>s12c4',[['r','Eagles','THE EAGLES',960,880,210,'Other'],['r','real','A REAL EAGLE',960,900,190,'For']]);
K(12,2,'hf_pigeon',[['r','one','1 STAR OF 5',960,880,210]]);
/* 9 */
C(13,9,'EVERTON',17,'ms_14b','DAVID MOYES','Seventeen');
K(13,1,'s13e1 Everton>s13c3 fight>s13c2 landlord/2>hf_keys started>s15f1',[['r','made','THEY MADE LIVERPOOL',960,880,170,'Everton'],['b','Anfield','ANFIELD, 1892',960,880,190,'fight'],['w','stadium','1 STADIUM, 0 TEAMS',960,880,180,'he'],['r','Liverpool/2','LIVERPOOL FC',960,880,210]]);
K(13,2,'trn_eve3',[['r','paying','STILL PAYING',960,880,200]]);
/* 8 */
C(14,8,'LEEDS UNITED',18,'mp_07a','WILFRIED GNONTO','Eighteen');
K(14,1,'s14e2 sent>s14e3 fine>s14e1',[['w','Marcelo','MARCELO BIELSA',960,960,120,'sent'],['b','secret','IN SECRET',960,880,200,'fine'],['r','two','£200,000',960,880,220]]);
K(14,2,'s14a1 nineteen>s14c1 fans>s14c3',[['b','lost','1975: LOST 2 - 0',960,880,190,'fans'],['h','champions','champions of Europe!',960,880,160]]);
K(14,3,'s14e5',[['h','tells','shhh ...',960,880,240]]);
/* 7 */
C(15,7,'LIVERPOOL',20,'mp_15a','ALEXIS MAC ALLISTER','Twenty');
PQ(15,1,'trn_liv3 word>s15c2',t=>no(t,'s15.1:trademark-.1','s15.1:no-.1','LIVERPOOL ™',960,880,200));sc('s15.1:trademark-.1');nc('s15.1:no-.1');
K(15,2,'s15a1',[['b','Half','500,000 PEOPLE',960,880,180,'They'],['r','already','ALREADY IN USE',960,880,190]]);
K(15,3,'s15d1 Robbie>s15d2 cream>hf_suit',[['b','cup','CUP FINAL 1996',960,880,190,'Robbie'],['w','Robbie','ROBBIE FOWLER',960,900,170,'cream'],['w','cream','CREAM WHITE SUITS',960,880,180,'they'],['r','lose','0 - 1',960,880,260]]);
K(15,4,'hf_waiter So>hf_glasses',[['w','waiters','11 WAITERS',960,880,200,'So'],['r','cup','1 CUP, PLEASE',960,880,200]]);
K(15,5,'s15c1',[['r','most','MOST LIKED: 35%',960,880,190],['w','most','VIRGIL VAN DIJK',960,1025,70]]);
/* 6 */
C(16,6,'ASTON VILLA',22,'mp_09a','AMADOU ONANA','Twenty');
PQ(16,1,'s16c2 season>s16e5',t=>{const e={end:'s16.1:season-.15'};no(t,'s16.1:Prepared-.1','s16.1:took-.1','PREPARED',960,880,210,e);S(t,'s16.1:relegated-.1','RELEGATED',960,880,200)});sc('s16.1:Prepared-.1','s16.1:relegated-.1');nc('s16.1:took-.1');
K(16,2,'s16e3',[['r','honest','HONEST BADGE',960,880,200]]);
K(16,3,'s16e2 David>s16e1',[['w','David','DAVID CAMERON',960,250,150,'support'],['r','West','WEST HAM ?',960,960,150]]);
PU(16,4,'hf_scared','West','IN A WEST HAM SCARF',165);
/* 5 */
C(17,5,'CHELSEA',25,'mo_che2','PEDRO NETO','five/2');
K(17,1,'s17c1 In>s17d1',[['r','celery','CELERY',960,880,230,'In'],['r','banned','THROW IT: BANNED',960,880,180]]);
K(17,2,'hf_boy Salad>hf_salad',[['r','Salad','SALAD.',960,880,240]]);
K(17,3,'hf_hotel women>s17e2 loss>s17e3',[['w','hotels','2 HOTELS',960,880,200,'women'],['w','women',"THE WOMEN'S TEAM",960,880,180,'loss'],['r','profit','+ £128 MILLION',960,880,210]]);
K(17,4,'hf_sofa But>hf_boss',[['b','Sell','SOFA: SOLD',960,880,200,'But'],['r','businessman','A BUSINESSMAN',960,880,190]]);
/* 4 */
C(18,4,'ARSENAL',25,'mo_ars1','BUKAYO SAKA','twenty');
K(18,1,'s18c1 finish>s18c2 Eighteen>s18c3 never>s18c4',[['b','Nineteen','1919',960,880,220,'vote'],['r','Eighteen','ARSENAL 18',490,880,140,'never'],['w','Eight/2','TOTTENHAM 8',1400,880,140,'never'],['r','never','NEVER DOWN AGAIN',960,880,190]]);
K(18,2,'trn_tot2 somewhere>s18e1',[['r','counting','6 ... 7 ... 8 ...',960,880,200]]);
K(18,3,'s18d2 hired>s18d3 dinner>hf_dinner lesson>hf_yawn',[['w','Mikel','MIKEL ARTETA',960,900,170,'hired'],['r','pickpockets','HIRED: PICKPOCKETS',960,880,180,'dinner'],['r','stay','STAY AWAKE !',960,880,200]]);
K(18,4,'s18d1 Normally>h_ars',[['b','Wallets','ALL GONE',960,880,210,'Normally'],['r','ticket','THE TICKET OFFICE',960,880,190]]);
/* 3 */
C(19,3,'TOTTENHAM',26,'trn_tot1','LUCA WILLIAMS-BARNETT','Twenty');
K(19,1,'s19f1 morning>s19c3 lose>s19c1 everybody>s19d1',[['b','fourth','2006: 4TH PLACE',960,880,190,'morning'],['w','ten','ABOUT 10 SICK',960,880,190,'lose'],['r','lasagne','THE LASAGNE ?',960,880,200]]);
K(19,2,'hf_lab lasagne>s19e1',[['b','virus','A VIRUS',960,880,220,'lasagne'],['r','innocent','INNOCENT',960,880,240]]);
K(19,3,'hf_flowers',[['h','sorry','sorry, lasagne!',960,880,210]]);
K(19,4,'h_tot City/2>s19f2 some>s22b1',[['b','defeat','A DEFEAT HURTS ARSENAL',960,880,150,'City/2'],['w','scored','ERLING HAALAND',960,900,160,'some'],['r','cheered','CHEERING ?!',960,880,210]]);
K(19,5,'hf_happy Tottenham>hf_sad',[['r','sad','ARSENAL FAN',960,880,200]]);
/* 2 */
C(20,2,'MANCHESTER CITY',28,'mp_13a','JÉRÉMY DOKU','Twenty');
K(20,1,'s20c1 stadium>s20c2 manager>s20c3 man/2>s20c4 stick>s20c5',[['w','six','6 - 3',960,880,250,'stadium'],['b','not','EMPTY SEATS',960,880,200,'manager'],['w','Pep','PEP GUARDIOLA',960,900,170,'man/2'],['r','stick','STICK TO COACHING',960,880,180]]);
K(20,2,'s20e1',[['r','complaint','1 COMPLAINT',960,880,210]]);
K(20,3,'hf_dance Polish>s20d2',[['r','Polish','MADE IN POLAND',960,880,190]]);
K(20,4,'hf_cases',[['r','foreign','A FOREIGN SIGNING',960,880,185]]);
K(20,5,'s20f1',[['w','not','NOT FINISHED',960,880,200]]);
/* 1 */
C(21,1,'MANCHESTER UNITED',34,'mo_mun3','BRUNO FERNANDES','Thirty','Manchester');
K(21,1,'s21c2 new>hf_grey half>s21c1 Alex>s21c3 cannot>s19c4 blue>s21c4',[['b','Southampton','SOUTHAMPTON, 1996',960,880,180,'grey'],['w','grey','GREY SHIRTS',960,880,200,'half'],['r','three','3 - 0 DOWN',960,880,230,'manager'],['b','Alex','ALEX FERGUSON',960,900,170,'players'],['r','blue','BLUE AND WHITE',960,880,190]]);
K(21,2,'s21d1',[['r','see','LOST 3 - 1',960,880,220]]);
K(21,3,'hf_noodle And/2>hf_tractor',[['w','noodle','OFFICIAL NOODLES',960,880,190,'official/2'],['r','tractor','OFFICIAL TRACTOR',960,880,190]]);
K(21,4,'s21f1',[['r','holiday','A STRANGE HOLIDAY',960,880,185]]);
{const bar=(t,r,y,s,p,c)=>{const a=at(r),q=out(cl((t-a)/.9));if(t<a)return;X.fillStyle='rgba(8,6,8,.8)';rr(130,y-92,1660,184,14);X.fill();X.fillStyle=c;rr(130,y-92,1660*p/100*q,184,14);X.fill();X.textAlign='left';F('B8',110);X.fillStyle='#fff';X.fillText(s,170,y+38);X.textAlign='right';F('Al',110);X.fillText(Math.round(p*q)+'%',1750,y+38)};
PQ(21,5,'s21g1 And>s21g3',t=>{if(t<at('s21.5:And')-.15){blk(t,'s21.5:number-.1','WHO KNOWS THIS CLUB ?',960,240,150);bar(t,'s21.5:Ninety-.1',560,'MANCHESTER UNITED',94,RED);bar(t,'s21.5:Brentford-.1',800,'BRENTFORD',64,'#77706a')}S(t,'s21.5:nobody-.1','UNKNOWN = NOT HATED',960,880,170)},{dim:.15});sc('s21.5:number-.1','s21.5:nobody-.1')}
K(21,6,'s21h2',[['r','matters','YOUR CLUB MATTERS',960,880,190]]);
/* the end */
CLUBAT.push([at('s22.0-.2'),0]);cue('print','s22.0');shot('s22.0-.15','s22a1',...V.s22a1,t=>docket(t,'s22.0'),{dim:.45});JUR.push([at('s22.0:guilty')-.1,at('s22.0:Write')-.1]);cue('stamp','s22.0:guilty');cue('stamp','s22.0:guilty+.35');K_('s22.0:Write-.12','s02e2',t=>S(t,'s22.0:Write','GUILTY OR INNOCENT ?',960,880,170));cue('sign','s22.0:Write');
K(22,1,'s22b3 subscribe>s00a4',[['w','friend','SEND IT TO A UNITED FAN',960,880,160,'subscribe'],['r','Club','CLUBOPEDIA',960,860,260]]);
K(22,2,'s22b2 whoever>hf_lettuce',[['b','closed','COURT CLOSED',960,880,200,'whoever'],['r','see','I SEE YOU',960,880,230]]);cue('gavel','s22.2:closed');cue('gavel','s22.2:closed+.35');
