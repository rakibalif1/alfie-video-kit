// letters of the postman: scenes 0-17
/* opening */
use('s00a1');use('s05p1');{const a=-1,q='s0.0';scene(a,(t,u)=>{photo('s00a1',[.5,.35,1.04+t*.012]);X.globalAlpha=.6;X.drawImage(VG,0,0,W,H);X.globalAlpha=1;S(t,-.5,'WHO HATES WHO ?',960,890,230,{end:q+':hates-.15'})},'photo')}
{const D=T(0,0,[['hates','EVERY CLUB HATES ANOTHER CLUB',150],['neighbour','AND IT LIVES NEXT DOOR',180]]);['s00a2','s00a3'].forEach((k,n)=>shot('s0.0:'+['hates','And'][n]+'-.15',k,...(V[k]||[]),D))}
L(0,1,['One/2','And','suddenly'],T(0,1,[['coffee','A CUP OF COFFEE',200],['rent','A RENT BILL',220],['big','BIG SHIPS',240],['straight','STRAIGHT PAST',220]]));
{const a=at('s0.2:So-.1');cue('reg',a,80);L(0,2,['And','one/2','So','All','heaviest'],T(0,2,[['postman','YOUR POSTMAN',210,'wh'],['one','1 MATCH = 1 LETTER',210],['counted','I COUNTED THEM ALL',180],['Fifteen','15 QUARRELS',230],['All','ALL 20 CLUBS',230],['thinnest','FROM 36 LETTERS ...',190],['heaviest','... TO THIS',240,'S',{keep:1}]]))}
L(0,3,['He','And/2'],T(0,3,[['one','WANTED: 1 MOUSTACHE',180],['two','2 QUARRELS STARTED',190],['good','"A GOOD IDEA"',150,'st',{y:900}]]));
L(0,4,['Please'],jk(0,4,['Dear dog,','I only bring them!'],{x:1400,y:760}));
/* 15 */
club(1,['against']);
L(1,1,['Bournemouth','But','Southampton/3'],T(1,1,[['writes','TO: SOUTHAMPTON',190,'wh'],['not','NO ANSWER',220,'st'],['Portsmouth','TO: PORTSMOUTH',200,'wh']]));
L(1,2,['these','Five/2'],T(1,2,[['Between','1960 TO 2011',220],['five','5 MATCHES',240,'st'],['fifty','IN 51 YEARS',220]]));
L(1,3,['That/2'],jk(1,3,['See you in','ten years!'],{z:104}));
/* 14 */
club(2,['against']);
L(2,1,['If','wait','And','longest'],T(2,1,[['more','OVER 1 MILE OF WATER',180],['wait','WAIT FOR THE FERRY',190],['nineteen','1981: THE BRIDGE',210],['longest','LONGEST SPAN IN THE WORLD',160]]));
L(2,2,['And','Once'],T(2,2,[['last','THE LAST 28 YEARS',200],['Once','1 MATCH',260,'st']]));
L(2,3,['nobody'],jk(2,3,['Sorry,','we missed you'],{z:104}));
/* 13 */
club(3,['against']);
L(3,1,['In','They','And'],T(3,1,[['sugar','A CUP OF SUGAR ?',210],['asked','1967: YOUR STADIUM ?',185],['move','QPR WANTS TO MOVE IN',180],['simply','... AND BRENTFORD STOPS',170]]));
L(3,2,['And/2','first','Fiftythree'],T(3,2,[['no','THE FANS SAID NO',210,'st',{c:OKG}],['new','2020: A NEW HOME',210],['won','BRENTFORD 2 : 1 QPR',190],['Fiftythree','53 YEARS LATER',210]]));
L(3,3,['everybody'],jk(3,3,['Lights off.','Doors locked.'],{z:104}));
/* 12 */
club(4,['against']);
L(4,1,['The','It'],T(4,1,[['M','M 69',300],['twentyfour','24 MILES',250]]));
L(4,2,['Here','and/2','And/3'],T(4,2,[['twentyfirst','21 APRIL 2026',210],['Coventry','COVENTRY 5 : 1',220],['champions','CHAMPIONS',230,'st',{c:OKG}],['Leicester','LEICESTER: DOWN',210,'st']]));
L(4,3,['That'],jk(4,3,['Traffic: none.','Tears: many.'],{z:100}));
/* 11 */
{const a=at('s5.0:And-.05');cue('stamp',a+.5);club(5,['against','And'],{end:'s5.0:And-.2',f:t=>{if(t>a){print('s05p1',960,470,500,{t,r:a,rot:-3,v:[.5,.3,1]});stamp(t,a+.5,'HENRY NORRIS',960,930,120)}}})}
L(5,1,['So','And/3','And/4'],T(5,1,[['stadium','NEW STADIUM, NO TEAM',185],['offered','DEAR FULHAM ...',210,'wh'],['Fifteen','£1,500 A YEAR ?',210],['no','NO, THANK YOU',210,'st']]));
L(5,2,['Right','And'],T(5,2,[['own','SO: HIS OWN CLUB',200],['Right','IN FULHAM !',240],['Chelsea','"CHELSEA"',250,'wh']]));
L(5,3,['And'],jk(5,3,['Saved: £1,500','Lost: the peace'],{z:96}));
L(5,4,[],T(5,4,[['coming','TO BE CONTINUED ...',190]]));
/* 10 */
club(6,['against']);
L(6,1,['Brian','and/2','Then','And/3'],T(6,1,[['Brian','BRIAN CLOUGH',210,'wh'],['champions','DERBY: CHAMPIONS 1972',175],['Then','THEN HE MOVED NEXT DOOR',165],['Forest','FOREST: CHAMPIONS 1978',175]]));
L(6,2,['And'],T(6,2,[['Brian','THE BRIAN CLOUGH TROPHY',165],['called','BRIAN CLOUGH WAY',200]]));
L(6,3,['And'],jk(6,3,['New address:','1, Ex Street'],{z:104}));
/* 9 */
club(7,['against','And/2'],{end:'s7.0:And/2-.1',f:t=>S(t,'s7.0:expensive','THE EXPENSIVE PHONE CALL',960,890,165)});sc('s7.0:expensive');
L(7,1,['Leeds','And','Can','No','But','What'],T(7,1,[['November','NOVEMBER 1992',210],['champions','LEEDS: CHAMPIONS',200],['calls','HELLO, MANCHESTER ?',185],['Denis','CAN WE BUY IRWIN ?',190],['No','NO.',330],['while','BUT NOW YOU ARE HERE ...',165],['Eric','WHAT ABOUT CANTONA ?',180]]));
L(7,2,['For','And','for/2'],T(7,2,[['gone','GONE',280,'st'],['million','ABOUT £1 MILLION',210],['six','6 MONTHS LATER ...',200],['twentysix','CHAMPIONS, AFTER 26 YEARS',160,'st',{c:OKG}]]));
L(7,3,['And','That'],jk(7,3,['A stamp:','much cheaper'],{z:104}));
/* 8 */
club(8,['against']);
L(8,1,['So','And/2','most','It/3','And/3'],T(8,1,[['forty','40 MILES OF FIELDS',200],['Old','THE OLD FARM DERBY',190],['famous','MUSTARD FROM NORWICH',180],['name','ON THE SHIRTS TOO',200],['not','"NO, THANK YOU"',210,'wh']]));
L(8,2,['Five','Ten','Until'],T(8,2,[['One','1 YEAR',250],['Five','5 YEARS',250],['Ten','10 YEARS',250],['Sixteen','16 YEARS !',260],['October','OCTOBER 2025',210],['Three','IPSWICH 3 : 1',230,'st',{c:OKG}]]));
L(8,3,['Those'],jk(8,3,['Sausage, dry.','Since 2009.'],{z:100}));
/* 7 */
club(9,['against']);
L(9,1,['Villa','It','goalkeeper/2','And/2'],T(9,1,[['September','SEPTEMBER 2002',210],['throwin','A THROW-IN, BACK HOME',175],['safest','THE SAFEST BALL',210],['under','UNDER HIS FOOT ...',200],['goal','... GOAL',270,'st']]));
L(9,2,['The','And'],T(9,2,[['never','RULE: NO TOUCH, NO GOAL',165],['did','"HE TOUCHED IT"',210,'wh'],['agreed','BIRMINGHAM: "YES !"',190]]));
L(9,3,['But'],jk(9,3,['Return to','sender'],{z:118}));
L(9,4,['They'],T(9,4,[['March','LAST LETTER: MARCH 2019',165],['more','SILENCE',260,'st']]));
/* riddle */
CLUBAT.push([at('s10.0-.2'),0]);{const q=ln('s10',0),b=q.end+.15,P6=[11,12,13,14,15,16];cue('tick5',b);const D=T(10,0,[['Six','6 BAGS LEFT',230],['strange','SOMETHING IS STRANGE',185],['same','SAME NUMBER OF WINS',185]]);L(10,0,['And','Which'],t=>{if(t<at('s10.0:Which-.12'))return D(t);X.fillStyle='rgba(16,10,6,.62)';X.fillRect(0,0,W,H);const u=t-at('s10.0:Which-.1');P6.forEach((i,n)=>{const k=back(cl((u-n*.12)/.3),1.4);if(k<=0)return;X.save();X.translate(n%2?1330:590,330+Math.floor(n/2)*225);X.rotate((rnd(n+4)-.5)*.04);X.scale(k,k);envel(690,186,{air:14,flap:0});let z=70;const s=C[i][0]+' - '+C[i][1];while(TW(s,'B8',z)>620)z-=2;F('B8',z);X.textAlign='center';X.fillStyle=INK;X.fillText(s,0,z*.36);X.restore()});S(t,'s10.0:Which-.1','WHICH ONE ?',960,150,120);if(t>b){const n=cl(Math.ceil(5-(t-b)/.62),0,5),k=((t-b)/.62)%1;if(n>0){X.fillStyle=RINK;X.beginPath();X.arc(960,985,86,0,7);X.fill();X.lineWidth=12;X.strokeStyle='#fff';X.beginPath();X.arc(960,985,74,-1.57,-1.57+6.283*(1-k));X.stroke();X.fillStyle='#fff';F('Al',100);X.textAlign='center';X.fillText(n,960,1022)}}})}
sc('s10.0:Which-.1');
/* 6 */
club(11,['against']);
L(11,1,['There','So','cup','Brighton','referee','Saved','And/3'],T(11,1,[['forty','40 MILES APART',220],['coffee','HERE COMES THE COFFEE',175],['December','DECEMBER 1976',210],['third','CUP GAME, 3RD TIME',190],['score','PENALTY: GOAL !',210,'st',{c:OKG}],['again','"AGAIN !"',250,'wh'],['Saved','SAVED !',260,'st'],['one','PALACE 1 : 0',230]]));
L(11,2,['somebody','And/2','throws/2','your'],T(11,2,[['somebody','SPLASH !',260,'st'],['story','SO THE STORY GOES ...',185],['money','COINS ON THE FLOOR',190],['worth','"NOT EVEN WORTH THAT"',180,'wh']]));
L(11,3,['So','Before','Now'],T(11,3,[['Eagles','"EAGLES !"',240],['needed','WE NEED A BIRD TOO',190],['Dolphins','"DOLPHINS"',230],['Seagulls','"SEAGULLS !"',230]]));
L(11,4,['Have'],jk(11,4,['Dol-phin!','(very angry)'],{z:108}));
/* 5 */
club(12,['against']);
L(12,1,['these','And','Half','And/3','Nine'],T(12,1,[['different','2 TOWNS, 2 SIDES',210],['December','DECEMBER 1908',210],['One','HALF TIME 1 : 1',220],['eight','... 8 MORE GOALS',200],['Nine','1 : 9',330,'st']]));
L(12,2,['Newcastle','With'],T(12,2,[['guess','WHO WAS CHAMPION ?',190],['Newcastle','NEWCASTLE !',240,'st',{c:OKG}],['nine','9 POINTS AHEAD',210]]));
L(12,3,['No','Just'],jk(12,3,['Dear neighbour:','see trophy.'],{z:96}));
L(12,4,['In','In/2'],T(12,4,[['nineties','THE NINETIES',220],['cereal','A TV BREAKFAST',210],['stopped','NOT IN SUNDERLAND',200,'st']]));
/* 4 */
club(13,['Manchester','against']);
L(13,1,['In/2','Seventeen','And/3','Two'],T(13,1,[['almost','ALMOST FRIENDS',210],['nineteen','1906: CITY IN TROUBLE',180],['banned','17 PLAYERS BANNED',190,'st'],['sale','FOR SALE',250],['United','UNITED !',250,'wh'],['champions','1908: UNITED CHAMPIONS',170]]));
{const D=T(13,2,[['waited','103 YEARS LATER ...',200],['striker','A STRIKER FROM UNITED',180],['huge','A HUGE BLUE POSTER',190],['Welcome','WELCOME TO MANCHESTER',185,'S',{bg:'#8ccaf2',c:'#0e2a4a',y:560,keep:1}]]);L(13,2,['In','And/4','It'],D)}
L(13,3,['Old','It','Please'],jk(13,3,['Manchester? No.','Trafford!'],{z:96}));
L(13,4,['It'],T(13,4,[['next','NEXT: MARCH 2027',200],['number','LETTER No. 200',220]]));
/* 3 */
{const a=at('s14.0:The-.05');cue('stamp',a+.5);club(14,['against','And'],{end:'s14.0:And-.2',f:t=>{if(t>at('s14.0:And-.05')){print('s05p1',960,470,500,{t,r:'s14.0:And-.05',rot:3,v:[.5,.3,1]});stamp(t,a+.5,'HIM AGAIN',960,930,140)}}})}
L(14,1,['Woolwich','But','So','To'],T(14,1,[['new','A NEW CLUB FOR HIM',190],['Woolwich','WOOLWICH ARSENAL',200,'wh'],['not','NOT ENOUGH FANS',210],['nineteen','1913: MOVING DAY',200],['four','4 MILES FROM TOTTENHAM',170]]));
L(14,2,['In','The/3','Tottenham/2','And/2'],T(14,2,[['nineteen','1919',300],['last','TOTTENHAM: LAST',210],['one','1 FREE PLACE',220],['vote','THE CLUBS VOTE',210],['eight','TOTTENHAM 8',230],['second','ARSENAL: 2ND DIVISION',180],['eighteen','ARSENAL 18 !',240,'st']]));
L(14,3,['But','And'],T(14,3,[['Nobody','NOBODY EVER PROVED IT',175],['up','ARSENAL: UP',240,'st',{c:OKG}],['never','NEVER DOWN AGAIN',200]]));
L(14,4,['real','And/2','It/2'],T(14,4,[['parrot','TOTTENHAM\'S PARROT',190],['real','FROM SOUTH AMERICA',190],['died','R.I.P. 1919 ?',230],['legend','ONLY A LEGEND',220,'st']]));
L(14,5,['The/2'],jk(14,5,['It was him!','Signed: a parrot'],{z:92}));
L(14,6,['Harry','As','They'],T(14,6,[['most','MOST GOALS EVER ?',200],['Harry','HARRY KANE',240,'wh'],['little','AS A BOY: ARSENAL',200],['sent','SENT HOME',240,'st']]));
L(14,7,['In','And','Tottenham'],T(14,7,[['other','BUT ALSO ...',220],['war','THE WAR: NO STADIUM',190],['opened','WHO OPENED THE DOOR ?',175],['Tottenham','TOTTENHAM',250,'st',{c:OKG}]]));
/* 2 */
club(15,['against','And/2'],{end:'s15.0:And/2-.1',f:t=>S(t,'s15.0:older','OLDER THAN BOTH CLUBS',960,890,175)});sc('s15.0:older');
L(15,1,['Liverpool','And','and/3','Until','then'],T(15,1,[['cotton','MANCHESTER: COTTON',190],['harbour','LIVERPOOL: THE HARBOUR',170],['through','EVERYTHING GOES THROUGH HERE',140],['pay','PAY, PLEASE',240,'st'],['idea','AN IDEA !',250],['sea/2','THE SEA COMES TO US',185]]));
L(15,2,['six','Thirtysix','And','straight','to'],T(15,2,[['six','6 YEARS OF DIGGING',190],['Thirtysix','36 MILES',250],['January','JANUARY 1894',220],['straight','STRAIGHT PAST LIVERPOOL',165],['Manchester','... TO MANCHESTER',200]]));
L(15,3,['Liverpool','And/2'],T(15,3,[['four','4 MONTHS LATER',210],['won','LIVERPOOL 2 : 0',220],['down','DOWN !',270,'st']]));
L(15,4,['Manchester'],jk(15,4,['Fence: no.','Ocean: yes.'],{z:108}));
L(15,5,['Twenty','Twenty/2'],T(15,5,[['more','130 YEARS LATER',210],['Twenty','20 TITLES HERE',220],['Twenty/2','20 TITLES THERE',220]]));
/* 1 */
CLUBAT.push([at('s16.0-.2'),0]);{const w=at('s16.0:Number')-.72,a=w+.92;WALLS.push([w,1]);CLUBAT.push([a,1]);cue('wall',w);cue('reg',a+.35,249);cue('circle',a+1.9);const D=T(16,0,[['heaviest','THE HEAVIEST BAG ?',200]]);const e=ln('s16',0).end+.1;L(16,0,['Number','against'],t=>{if(t<w+.5)D(t);if(t>a)for(const[r,k,z]of[[a,2,'s16.0:against-.1'],['s16.0:against-.1',3]])wh(t,r,WHO['s16a'+k],960,575,92,{end:z});reg(t,a,16,{fill:1.9})})}
L(16,1,['They/2','Everton','And/2','when'],T(16,1,[['same','THE SAME STREET',210],['house','THE SAME HOUSE !',210],['Anfield','EVERTON AT ANFIELD',190],['champions','1891: CHAMPIONS',210],['exist','LIVERPOOL: NOT BORN YET',165]]));
L(16,2,['Everton','And','He','But','So'],T(16,2,[['rent','THE RENT, AGAIN',210],['moved','EVERTON MOVES OUT',195],['no','A STADIUM, NO TEAM',190],['name','"EVERTON" ?',230,'wh'],['not','NOT ALLOWED',230,'st'],['new','A NEW NAME ...',220]]));
L(16,3,['Because','In/2','and/2','Merseyside'],T(16,3,[['friendly','THE FRIENDLY DERBY',190],['brother','ONE RED, ONE BLUE',200],['nineteen','WEMBLEY, 1984',220],['same','THE SAME SONG',210],['Merseyside','"MERSEYSIDE !"',220]]));
L(16,4,['No'],T(16,4,[['red','RED CARDS',250,'st'],['ever','MOST IN THE PREMIER LEAGUE',155]]));
L(16,5,['You'],jk(16,5,['With love,','your brother'],{z:104}));
/* ending */
CLUBAT.push([at('s17.0-.2'),0]);
L(17,0,['And','Nobody'],T(17,0,[['empty','THE BAG IS EMPTY',200],['two','249 LETTERS ...',220],['need','... BECAUSE YOU NEED HIM',160]]));
L(17,1,['One','Nobody'],T(17,1,[['empty','NOBODY NEXT DOOR',200],['No','NO LIGHTS. NO SONGS.',190],['Nobody','NOBODY TO BEAT',210]]));
/* the whole ranking: every letter of every quarrel */
{const E1=at('s17.2-.15'),A=at('s17.2:Who-.15'),O=[16,15,14,13,12,11,9,8,7,6,5,4,3,2,1];L(17,2,[],T(17,2,[['write','NOW YOU WRITE ONE',200]]));cue('reg',A+.3,120);scene(A,(t,u)=>{X.drawImage(KP,0,0);X.fillStyle='rgba(247,237,214,.93)';rr(40,26,1840,1028,12);X.fill();const D2=at('s17.2:next');O.forEach((i,n)=>{const c=C[i],y=44+n*55,k=cl((u-.1-n*.05)/.25);if(k<=0)return;X.globalAlpha=k;X.textAlign='right';X.fillStyle=RINK;F('Al',42);X.fillText(PLACE(i),116,y+42);X.textAlign='left';F('B8',42);let s=c[0]+' - '+c[1],z=42;while(TW(s,'B8',z)>560)z--;X.fillStyle='#2a2526';X.fillText(s,140,y+42);const N=NL(i),p=cl((u-.3-n*.05)/1.5),m=Math.floor(p*N);for(let j=0;j<m;j++){X.fillStyle=colr(c,j);X.fillRect(716+Math.floor(j/3)*12.1,y+4+(j%3)*15.4,10.4,13)}X.fillStyle=INK;F('Al',40);X.fillText(m,730+Math.ceil(N/3)*12.1,y+42);X.globalAlpha=1});S(t,'s17.2:real-.1','WHO IS YOUR REAL RIVAL ?',960,990,112,{end:'s17.2:wrong-.15'});stamp(t,'s17.2:wrong-.1','WRONG PLACE ?',1500,820,110,{end:'s17.2:Tell-.15'});S(t,'s17.2:Tell-.1','TELL ME IN THE COMMENTS',960,990,112,{end:'s17.2:see-.15'});S(t,'s17.2:see-.1','AND WHAT DO YOU WANT NEXT ?',960,990,108)},'board');sc('s17.2:real-.1','s17.2:Tell-.1','s17.2:see-.1');cue('stamp','s17.2:wrong-.1')}
L(17,3,['And'],T(17,3,[['Send','SEND IT ACROSS THE STREET',160,'wh'],['subscribe','SUBSCRIBE',260]]));
L(17,4,['I'],jk(17,4,['P.S. My size','is thirty-four.'],{z:96,y:850}));
