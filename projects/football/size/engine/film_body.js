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
