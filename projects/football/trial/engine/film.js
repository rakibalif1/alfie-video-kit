// what happens when. L = pictures of a script line, club = town card + charge sheet, ex = evidence tag, df = defence tag
/* opening */
L(0,0,['steal','One/2','And'],t=>{S(t,'s0.0:pickpockets-.1','STEAL FROM THEM',1400,930,124,{end:'s0.0:One/2-.15'});S(t,'s0.0:own/2-.1','OWN THE CITY',960,900,190,{end:'s0.0:And-.15'});S(t,'s0.0:blamed-.1','BLAME THE SHIRT',960,900,190)});sc('s0.0:pickpockets-.1','s0.0:own/2-.1','s0.0:blamed-.1');cue('gavel',.12);cue('crowd',.2,20);
L(0,1,['The'],t=>{S(t,'s0.1:twenty-.1','ALL 20 IN COURT',960,250,170,{end:'s0.1:The-.15'});sheet(t,'s0.1:charge-.1','1 - 20',['EVERYBODY HATES YOU.'])});sc('s0.1:twenty-.1');cue('print','s0.1:charge');cue('type',at('s0.1:charge')+.5,20);cue('gavel','s0.1:hates+.7');
L(0,2,['which','We'],t=>{blk(t,'s0.2:asks-.1','YOUGOV ASKED BRITAIN',960,900,150,{end:'s0.2:We-.15'});wht(t,'s0.2:least-.1','20 = LEAST HATED',960,700,150);S(t,'s0.2:number-.1','1 = MOST HATED',960,930,170)});sc('s0.2:asks-.1','s0.2:least-.1','s0.2:number-.1');
L(0,3,['And','stay'],t=>S(t,'s0.3:jury-.1','YOU ARE THE JURY',960,240,170,{end:'s0.3:And-.15'}));sc('s0.3:jury-.1');JUR.push([at('s0.3:guilty')-.1,at('s0.3:And/2')-.1]);cue('stamp','s0.3:guilty');cue('stamp','s0.3:guilty+.35');
/* 20 */
club(1,20,'BRIGHTON',8,'s01a1','s01b1',['NOT A FOOTBALL CLUB.','A SHOP.'],'','eight');
L(1,2,['price','hundred/2'],t=>{ex(t,'s1.2','A');wht(t,'s1.2:sold-.1','MOISÉS CAICEDO',960,900,170,{end:'s1.2:price-.15'});S(t,'s1.2:price','£100 MILLION',960,880,220,{end:'s1.2:hundred/2-.1'});S(t,'s1.2:hundred/2-.1','UP TO £115 MILLION',960,880,190)});sc('s1.2:sold-.1','s1.2:price','s1.2:hundred/2-.1');
L(1,3,['Unless'],t=>df(t,'s1.3'));
/* 19 */
club(2,19,'BRENTFORD',9,'s02a1','s02b1',['PLAYING FOOTBALL','WITH A CALCULATOR.'],'','Nine');
L(2,2,['company','nine','nine/2'],t=>{ex(t,'s2.2','A');blk(t,'s2.2:betting-.1','BETTING',960,880,190,{end:'s2.2:company-.15'});blk(t,'s2.2:numbers-.1','NUMBERS',960,880,200,{end:'s2.2:nine-.15'});wht(t,'s2.2:nine-.1','9 TRIES',600,880,180);S(t,'s2.2:failed-.1','0 WINS',1330,880,200)});sc('s2.2:betting-.1','s2.2:numbers-.1','s2.2:nine-.1','s2.2:failed-.1');
L(2,3);L(2,4,['up'],t=>{df(t,'s2.4');S(t,'s2.4:tenth-.1','TRY 10',960,880,210)});sc('s2.4:tenth-.1');
/* 18 */
club(3,18,'HULL CITY',10,'s03a1','s03b1',['COMING IN THROUGH','THE BACK DOOR.'],'','Ten');
L(3,2,['Then','noise'],t=>{ex(t,'s3.2','A');wht(t,'s3.2:sixth-.1','6TH PLACE',960,880,190,{end:'s3.2:Then-.15'});no(t,'s3.2:Southampton-.1','s3.2:spying-.1','SOUTHAMPTON',960,880,180,{end:'s3.2:noise-.15'});S(t,'s3.2:Hull-.1','HULL WIN THE FINAL',960,880,180)});sc('s3.2:sixth-.1','s3.2:Southampton-.1','s3.2:Hull-.1');nc('s3.2:spying-.1');
L(3,3,['Hull']);L(3,4,[],t=>df(t,'s3.4'));
/* 17 */
club(4,17,'BOURNEMOUTH',10,'s04a1','s04b1',['PRETENDING TO BE','SOMEBODY ELSE.'],'','ten');
L(4,2,['Milan/2','Bournemouth'],t=>{ex(t,'s4.2','A');blk(t,'s4.2:Milan/2-.1','MILAN: 75,000',960,700,170);S(t,'s4.2:twelve-.1','BOURNEMOUTH: 12,357',960,920,170)});sc('s4.2:Milan/2-.1','s4.2:twelve-.1');
L(4,3);L(4,4,['Now'],t=>{df(t,'s4.4');no(t,'s4.4:minus-.1','s4.4:survived-.1','-17 POINTS',960,880,190,{end:'s4.4:Now-.15'});S(t,'s4.4:Europe-.1','EUROPE',960,880,220)});sc('s4.4:minus-.1','s4.4:Europe-.1');nc('s4.4:survived-.1');
/* 16 */
club(5,16,'NEWCASTLE UNITED',12,'s05a1','s05b1',['CELEBRATING','TOO EARLY.'],'','Twelve');
L(5,2,['April','Then','went','much'],t=>{ex(t,'s5.2','A');wht(t,'s5.2:twelve-.1','12 POINTS IN FRONT',960,880,170,{end:'s5.2:April-.15'});blk(t,'s5.2:gone-.1','GONE',960,880,220,{end:'s5.2:Then-.15'});wht(t,'s5.2:Kevin-.1','KEVIN KEEGAN',960,900,170,{end:'s5.2:went-.1'});hand(t,'s5.2:love-.1','he would LOVE it!',960,880,170)});sc('s5.2:twelve-.1','s5.2:gone-.1');nc('s5.2:love-.1');
L(5,3,[],t=>S(t,'s5.3:second-.1','2ND PLACE',960,880,220));sc('s5.3:second-.1');
L(5,4,['In/2'],t=>{df(t,'s5.4');blk(t,'s5.4:seventy-.1','70 YEARS',960,880,210,{end:'s5.4:In/2-.15'});S(t,'s5.4:won-.1','2025: FINALLY',960,880,200)});sc('s5.4:seventy-.1','s5.4:won-.1');
/* 15 */
club(6,15,'NOTTINGHAM FOREST',12,'s06a1','s06b1',['SHOPPING.'],'','Twelve');
L(6,2,['bought','In/2'],t=>{ex(t,'s6.2','A');S(t,'s6.2:new-.1','21 NEW PLAYERS',960,880,200)});sc('s6.2:new-.1');
L(6,3,['Almost']);L(6,4,['In/2','There','never'],t=>{ex(t,'s6.4','B');S(t,'s6.4:fifth-.1','5 MANAGERS, 1 YEAR',960,880,180,{end:'s6.4:In/2-.15'});t>at('s6.4:In/2')-.15&&df(t,'s6.4:In/2');S(t,'s6.4:European-.1','1979 + 1980',960,880,210)});sc('s6.4:fifth-.1','s6.4:European-.1');
/* 14 */
club(7,14,'IPSWICH TOWN',12,'s07a1','s07b1',['A POP STAR HAS','THE NUMBER 17.'],'','Twelve');
L(7,2,['got'],t=>{ex(t,'s7.2','A');blk(t,'s7.2:Ed-.1','ED SHEERAN',960,860,200,{end:'s7.2:got-.1'});S(t,'s7.2:squad-.1','PLAYER No. 17',960,860,200)});sc('s7.2:Ed-.1','s7.2:squad-.1');
L(7,3);L(7,4,['In/4','they/2'],t=>{ex(t,'s7.4','B');const e='s7.4:In/4-.15';wht(t,'s7.4:up-.1','2024 UP',380,880,130,{end:e});S(t,'s7.4:down-.1','2025 DOWN',960,880,130,{end:e});wht(t,'s7.4:up/2-.1','2026 UP',1530,880,130,{end:e});t>at('s7.4:In/4')-.15&&df(t,'s7.4:In/4');S(t,'s7.4:won-.1','1962: CHAMPIONS',960,880,190)});sc('s7.4:up-.1','s7.4:down-.1','s7.4:up/2-.1','s7.4:won-.1');
/* 13 */
club(8,13,'COVENTRY CITY',13,'s08a1','s08b1',['READING THE ANSWERS','DURING THE EXAM.'],'','Thirteen');
L(8,2,['late','Sunderland','boss'],t=>{ex(t,'s8.2','A');blk(t,'s8.2:nineteen-.1','1977',960,880,220,{end:'s8.2:late-.15'});wht(t,'s8.2:late','KICK-OFF: LATE',960,880,190,{end:'s8.2:Sunderland-.15'});blk(t,'s8.2:lost-.1','SUNDERLAND LOST',960,880,180,{end:'s8.2:boss-.15'});wht(t,'s8.2:Jimmy-.1','JIMMY HILL',960,900,170)});sc('s8.2:nineteen-.1','s8.2:late','s8.2:lost-.1');
L(8,3,['nobody'],t=>S(t,'s8.3:safe-.1','2 - 2 = BOTH SAFE',960,880,190));sc('s8.3:safe-.1');
L(8,4);L(8,5,['cleared','And'],t=>{df(t,'s8.5:In');S(t,'s8.5:back-.1','BACK AFTER 25 YEARS',960,880,170)});sc('s8.5:back-.1');
/* 12 */
club(9,12,'FULHAM',14,'s09a1','s09b1',['BEING TOO POLITE','FOR FOOTBALL.'],'','Fourteen');
L(9,2,['Of','fewest'],t=>{ex(t,'s9.2','A');blk(t,'s9.2:million-.1','1,000,000+ COMMENTS',960,880,170,{end:'s9.2:Of-.15'});S(t,'s9.2:fewest-.1','FEWEST BAD WORDS',960,880,185)});sc('s9.2:million-.1','s9.2:fewest-.1');
L(9,3);L(9,4,['All'],t=>{df(t,'s9.4');no(t,'s9.4:four-.1','s9.4:still-.1','JUVENTUS 4 - 1',960,880,190,{end:'s9.4:All-.15'});S(t,'s9.4:final-.1','THE FINAL',960,880,210)});sc('s9.4:four-.1','s9.4:final-.1');nc('s9.4:still-.1');
/* 11 */
club(10,11,'SUNDERLAND',14,'s10a1','s10b1',['WINNING WITH','A BEACH BALL.'],'','Fourteen');
L(10,2,['fan','Darren','flies'],t=>{ex(t,'s10.2','A');blk(t,'s10.2:Liverpool-.1','2009',960,880,220,{end:'s10.2:fan-.15'});wht(t,'s10.2:Darren-.05','DARREN BENT',960,900,170,{end:'s10.2:flies-.15'});S(t,'s10.2:goal/2-.1','IT COUNTS: 1 - 0',960,880,200)});sc('s10.2:Liverpool-.1','s10.2:goal/2-.1');
L(10,3);L(10,4,['Now'],t=>{df(t,'s10.4');S(t,'s10.4:seventh-.1','7TH PLACE',960,880,210,{end:'s10.4:Now-.15'});S(t,'s10.4:Europe-.1','EUROPE',960,880,220)});sc('s10.4:seventh-.1','s10.4:Europe-.1');
/* half time */
CLUBAT.push([at('s11.0-.2'),0]);L(11,0,['Arsenal','One','Say'],t=>{const e='s11.0:One-.15',y=300;[['Arsenal','ARSENAL',480,330],['Liverpool','LIVERPOOL',1420,330],['Chelsea','CHELSEA',480,560],['Tottenham','TOTTENHAM',1420,560],['Both','MANCHESTER x 2',960,800]].forEach(([w,s,x,yy])=>blk(t,'s11.0:'+w+'-.1',s,x,yy,150,{end:e}));S(t,'s11.0:third-.1','1 IN 3',960,880,260,{end:'s11.0:Say-.15'});S(t,'s11.0:Say','YOUR NUMBER ONE ?',960,880,190)});sc(...['Arsenal','Liverpool','Chelsea','Tottenham','Both','third'].map(w=>'s11.0:'+w+'-.1'),'s11.0:Say');
/* 10 */
club(12,10,'CRYSTAL PALACE',17,'s12a1','s12b1',['TAKING A NICKNAME','TOO SERIOUSLY.'],'','Seventeen');
L(12,2,['Other','Palace','flew'],t=>{ex(t,'s12.2','A');S(t,'s12.2:Eagles-.1','THE EAGLES',960,880,210,{end:'s12.2:Other-.15'});S(t,'s12.2:real-.1','A REAL EAGLE',960,900,190)});sc('s12.2:Eagles-.1','s12.2:real-.1');
L(12,3);L(12,4,['first'],t=>{df(t,'s12.4');S(t,'s12.4:FA-.1','FA CUP 2025',960,880,210)});sc('s12.4:FA-.1');
/* 9 */
club(13,9,'EVERTON',17,'s13a1','s13b1',['THEY MADE','LIVERPOOL.'],'','Seventeen');
L(13,2,['fight','landlord/2','So'],t=>{ex(t,'s13.2','A');blk(t,'s13.2:Anfield-.1','ANFIELD, 1892',960,880,190,{end:'s13.2:fight-.15'});wht(t,'s13.2:stadium-.1','1 STADIUM, 0 TEAMS',960,880,180,{end:'s13.2:So-.15'});S(t,'s13.2:Liverpool-.1','LIVERPOOL FC',960,880,210)});sc('s13.2:Anfield-.1','s13.2:stadium-.1','s13.2:Liverpool-.1');
L(13,3);L(13,4,[],t=>{df(t,'s13.4');S(t,'s13.4:more-.1','MOST SEASONS AT THE TOP',960,880,155)});sc('s13.4:more-.1');
/* 8 */
club(14,8,'LEEDS UNITED',18,'s14a1','s14b1',['CHAMPIONS OF EUROPE.','WHEN THEY ARE NOT.'],'','Eighteen');
L(14,2,['fans','sing'],t=>{ex(t,'s14.2','A');blk(t,'s14.2:lost-.1','1975: LOST 2 - 0',960,880,190,{end:'s14.2:fans-.15'});hand(t,'s14.2:champions-.1','champions of Europe!',960,880,160)});sc('s14.2:lost-.1');nc('s14.2:champions-.1');
L(14,3);L(14,4,['because','sent','In/2','prize'],t=>{t<at('s14.4:In')-.1&&ex(t,'s14.4','B');S(t,'s14.4:two-.1','£200,000',960,880,220,{end:'s14.4:because-.1'});wht(t,'s14.4:Marcelo-.1','MARCELO BIELSA',960,960,120,{end:'s14.4:sent-.15'});t>at('s14.4:In/2')-.15&&df(t,'s14.4:In/2');S(t,'s14.4:prize-.1','FAIR PLAY PRIZE',960,880,190)});sc('s14.4:two-.1','s14.4:prize-.1');
/* 7 */
club(15,7,'LIVERPOOL',20,'s15a1','s15b1',['TRYING TO OWN','A CITY.'],'','Twenty');
L(15,2,['office','People'],t=>{ex(t,'s15.2','A');no(t,'s15.2:word-.1','s15.2:no-.1','LIVERPOOL ™',960,880,200)});sc('s15.2:word-.1');nc('s15.2:no-.1');
L(15,3,['Robbie','white'],t=>{ex(t,'s15.3','B');blk(t,'s15.3:cup-.1','CUP FINAL 1996',960,880,190,{end:'s15.3:Robbie-.15'});wht(t,'s15.3:Robbie-.05','ROBBIE FOWLER',960,900,170,{end:'s15.3:cream-.15'});wht(t,'s15.3:cream-.1','CREAM WHITE SUITS',960,880,180,{end:'s15.3:They-.15'});S(t,'s15.3:They','0 - 1',960,880,260)});sc('s15.3:cup-.1','s15.3:cream-.1','s15.3:They');
L(15,4);L(15,5,['most','all'],t=>{df(t,'s15.5');S(t,'s15.5:most-.1','MOST LIKED: 35%',960,880,200)});sc('s15.5:most-.1');
/* 6 */
club(16,6,'ASTON VILLA',22,'s16a1','s16b1',['FORGETTING THINGS.'],'','Twenty');
L(16,2,['In','season'],t=>{ex(t,'s16.2','A');no(t,'s16.2:Prepared-.1','s16.2:took-.1','PREPARED',960,880,210)});sc('s16.2:Prepared-.1');nc('s16.2:took-.1');
L(16,3);L(16,4,['brain','In','William','won'],t=>{t<at('s16.4:In')-.1&&ex(t,'s16.4','B');wht(t,'s16.4:David-.1','DAVID CAMERON',960,250,150,{end:'s16.4:brain-.15'});no(t,'s16.4:Villa-.1','s16.4:West-.1','ASTON VILLA',560,880,150,{end:'s16.4:brain-.15'});S(t,'s16.4:West-.1','WEST HAM ?',1400,880,150,{end:'s16.4:brain-.15'});t>at('s16.4:In')-.15&&df(t,'s16.4:In');wht(t,'s16.4:William-.05','WILLIAM McGREGOR',960,900,160,{end:'s16.4:idea-.15'});blk(t,'s16.4:idea-.1','THE FOOTBALL LEAGUE, 1888',960,880,150,{end:'s16.4:And-.1'});S(t,'s16.4:Europa-.1','EUROPA LEAGUE 2026',960,880,180)});sc('s16.4:Villa-.1','s16.4:West-.1','s16.4:idea-.1','s16.4:Europa-.1');nc('s16.4:West-.1');
/* 5 */
club(17,5,'CHELSEA',25,'s17a1','s17b1',['DANGEROUS','VEGETABLES.'],'','five');
L(17,2,['In','Throw'],t=>{ex(t,'s17.2','A');S(t,'s17.2:celery-.1','CELERY',960,880,220,{end:'s17.2:In-.15'});blk(t,'s17.2:home-.1','BRING IT: GO HOME',960,680,160);S(t,'s17.2:banned-.1','THROW IT: BANNED',960,900,170)});sc('s17.2:celery-.1','s17.2:home-.1','s17.2:banned-.1');
L(17,3);L(17,4,['women','loss','rules'],t=>{ex(t,'s17.4','B');wht(t,'s17.4:hotels-.1','2 HOTELS',960,880,200,{end:'s17.4:women-.1'});wht(t,'s17.4:women-.1',"THE WOMEN'S TEAM",960,880,180,{end:'s17.4:loss-.15'});S(t,'s17.4:profit-.1','+ £128 MILLION',960,880,210)});sc('s17.4:hotels-.1','s17.4:women-.1','s17.4:profit-.1');
L(17,5,['and']);L(17,6,[],t=>{df(t,'s17.6');S(t,'s17.6:every-.1','EVERY EUROPEAN CUP',960,880,180)});sc('s17.6:every-.1');
/* 4 */
club(18,4,'ARSENAL',25,'s18a1','s18b1',['TWO STRANGE','STORIES.'],'','twenty');
L(18,2,['So','Eight/2','never'],t=>{ex(t,'s18.2','A');blk(t,'s18.2:nineteen-.1','1919',960,880,220,{end:'s18.2:vote-.15'});S(t,'s18.2:Eighteen-.1','ARSENAL 18',490,880,140,{end:'s18.2:never-.15'});wht(t,'s18.2:Eight/2-.1','TOTTENHAM 8',1400,880,140,{end:'s18.2:never-.15'});S(t,'s18.2:never-.1','NEVER DOWN AGAIN',960,880,190)});sc('s18.2:nineteen-.1','s18.2:Eighteen-.1','s18.2:Eight/2-.1','s18.2:never-.1');
L(18,3,['manager','hired','dinner'],t=>{ex(t,'s18.3','B');blk(t,'s18.3:reported-.1','REPORTED IN 2024',960,880,170,{end:'s18.3:manager-.15'});wht(t,'s18.3:Arteta-.4','MIKEL ARTETA',960,900,170,{end:'s18.3:hired-.15'});S(t,'s18.3:pickpockets-.1','HIRED: PICKPOCKETS',960,880,180)});sc('s18.3:reported-.1','s18.3:pickpockets-.1');
L(18,4,['Normally']);L(18,5,['And'],t=>{df(t,'s18.5');blk(t,'s18.5:Wenger-.4','ARSÈNE WENGER',960,900,150,{end:'s18.5:without-.15'});wht(t,'s18.5:without-.1','2004: 0 DEFEATS',960,880,190,{end:'s18.5:And-.15'});S(t,'s18.5:champions-.1','CHAMPIONS 2026',960,880,200)});sc('s18.5:without-.1','s18.5:champions-.1');
/* 3 */
club(19,3,'TOTTENHAM',26,'s19a1','s19b1',['THIS CHARGE GOES TO','A PLATE OF LASAGNE.'],'','Twenty');
L(19,2,['night','morning','lose'],t=>{ex(t,'s19.2','A');blk(t,'s19.2:fourth-.1','2006: 4TH PLACE',960,880,190,{end:'s19.2:night-.15'});wht(t,'s19.2:ten-.1','10 PLAYERS SICK',960,880,190,{end:'s19.2:lose-.15'});S(t,'s19.2:Arsenal/2-.1','ARSENAL 4TH',960,880,200)});sc('s19.2:fourth-.1','s19.2:ten-.1','s19.2:Arsenal/2-.1');
L(19,3,['test','innocent'],t=>S(t,'s19.3:innocent-.1','INNOCENT',960,880,240));sc('s19.3:innocent-.1');
L(19,4);L(19,5,['defeat','City/2'],t=>{ex(t,'s19.5','B');blk(t,'s19.5:defeat-.1','A DEFEAT HURTS ARSENAL',960,880,160,{end:'s19.5:City/2-.15'});S(t,'s19.5:cheered-.1','SOME FANS CHEERED',960,880,180)});sc('s19.5:defeat-.1','s19.5:cheered-.1');
L(19,6,[],t=>{df(t,'s19.6');S(t,'s19.6:first-.1','1963: FIRST IN EUROPE',960,880,170)});sc('s19.6:first-.1');
/* 2 */
club(20,2,'MANCHESTER CITY',28,'s20a1','s20b1',['A SHORTAGE','OF FRIENDS.'],'','Twenty');
L(20,2,['stadium','manager','man/2','stick'],t=>{ex(t,'s20.2','A');wht(t,'s20.2:six-.1','6 - 3',960,880,250,{end:'s20.2:stadium-.15'});wht(t,'s20.2:Pep-.1','PEP GUARDIOLA',960,900,170,{end:'s20.2:more-.15'});blk(t,'s20.2:more-.1','PLEASE COME !',960,880,190,{end:'s20.2:man/2-.15'});S(t,'s20.2:stick-.1','STICK TO COACHING',960,880,180)});sc('s20.2:six-.1','s20.2:more-.1','s20.2:stick-.1');
L(20,3,['They'],t=>{ex(t,'s20.3','B');blk(t,'s20.3:Polish-.1','MADE IN POLAND',960,880,190)});sc('s20.3:Polish-.1');
L(20,4);L(20,5,['So'],t=>wht(t,'s20.5:not-.1','NOT FINISHED',960,880,200));sc('s20.5:not-.1');
L(20,6,['average'],t=>{df(t,'s20.6');blk(t,'s20.6:third-.1','THIRD DIVISION',960,880,190,{end:'s20.6:average-.15'});S(t,'s20.6:twenty-.1','28,000 STILL CAME',960,880,190)});sc('s20.6:third-.1','s20.6:twenty-.1');
/* 1 */
club(21,1,'MANCHESTER UNITED',34,'s21a1','s21b1',['BLAMING THE SHIRT.'],'Number','Thirty');
L(21,2,['half','manager','cannot','come'],t=>{ex(t,'s21.2','A');blk(t,'s21.2:grey-.1','1996: GREY SHIRTS',960,880,180,{end:'s21.2:half-.15'});S(t,'s21.2:three-.1','3 - 0',960,880,250,{end:'s21.2:manager-.1'});blk(t,'s21.2:Alex-.1','ALEX FERGUSON',960,900,170,{end:'s21.2:cannot-.1'});wht(t,'s21.2:blue-.1','BLUE AND WHITE',960,880,190)});sc('s21.2:grey-.1','s21.2:three-.1','s21.2:blue-.1');
L(21,3,[],t=>S(t,'s21.3:shirt-.1','SHIRT: GUILTY ?',960,880,200));sc('s21.3:shirt-.1');
L(21,4,['And'],t=>{ex(t,'s21.4','B');wht(t,'s21.4:noodle-.1','OFFICIAL NOODLES',960,880,190,{end:'s21.4:And-.1'});S(t,'s21.4:tractor-.1','OFFICIAL TRACTOR',960,880,190)});sc('s21.4:noodle-.1','s21.4:tractor-.1');
L(21,5);
{const k=[1,2,3].map(n=>'s21g'+n),bar=(t,r,y,s,p,c)=>{const a=at(r),q=out(cl((t-a)/.9));if(t<a)return;X.fillStyle='rgba(8,6,8,.8)';rr(130,y-92,1660,184,14);X.fill();X.fillStyle=c;rr(130,y-92,1660*p/100*q,184,14);X.fill();X.textAlign='left';F('B8',110);X.fillStyle='#fff';X.fillText(s,170,y+38);X.textAlign='right';F('Al',110);X.fillText(Math.round(p*q)+'%',1750,y+38)};
L(21,6,['Brentford','And','Nobody'],t=>{if(t<at('s21.6:And')-.15){blk(t,'s21.6:number-.1','WHO KNOWS THIS CLUB ?',960,240,150);bar(t,'s21.6:Ninety-.1',560,'MANCHESTER UNITED',94,RED);bar(t,'s21.6:Brentford-.1',800,'BRENTFORD',64,'#77706a')}S(t,'s21.6:Nobody-.1','UNKNOWN = NOT HATED',960,880,170)},{dim:.15});sc('s21.6:number-.1','s21.6:Nobody-.1')}
L(21,7,['means'],t=>S(t,'s21.7:matters-.2','YOUR CLUB MATTERS',960,880,190));sc('s21.7:matters-.2');
/* the end */
CLUBAT.push([at('s22.0-.2'),0]);cue('print','s22.0');
{const k='s22a1' in P?'s22a1':'crt1';shot('s22.0-.15',k,...(V[k]||[]),t=>docket(t,'s22.0'),{dim:.45})}
L(22,1,['subscribe','court'],t=>{wht(t,'s22.1:friend-.1','SEND IT TO A UNITED FAN',960,880,160,{end:'s22.1:subscribe-.15'});S(t,'s22.1:Club-.1','CLUBOPEDIA',960,860,260)});sc('s22.1:friend-.1','s22.1:Club-.1');cue('gavel','s22.1:closed');cue('gavel','s22.1:closed+.4');
