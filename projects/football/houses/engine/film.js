// what happens when. house = doors, board, name, seats. key = THE SECRET. note = sticky note on the joke (lands with the last words)
const ln=(s,i)=>LN.filter(q=>q.scene==s)[i],late=(s,i,d=.75)=>ln(s,i).end-d; // near the end of a line
const jk=(i,j,Lz,o={},d)=>{const r=late('s'+i,j,d);cue('note',r);return t=>note(t,r,Lz,o)};
const secret=(i,j=1)=>{cue('keys','s'+i+'.'+j);return t=>key(t,'s'+i+'.'+j)};
/* opening */
L(0,0,['One','One/2','And'],t=>{if(t<at('s0.0:One-.15'))board(t,-.6,'20',960);S(t,'s0.0:cottage-.1','A COTTAGE',960,900,190,{end:'s0.0:One/2-.15'});S(t,'s0.0:supermarket-.1','A SUPERMARKET',960,900,190,{end:'s0.0:And-.15'});S(t,'s0.0:railway-.1','A STATION, NO TRAINS',960,900,170)});sc('s0.0:cottage-.1','s0.0:supermarket-.1','s0.0:railway-.1');cue('board',.1);cue('keys',.5);
L(0,1,[],jk(0,1,['Good neighbours,','a little loud.'],{x:1380,y:640}));
L(0,2,['Every','We'],t=>{S(t,'s0.2:twenty-.1','20 STADIUMS',960,880,200,{end:'s0.2:Every-.15'});wht(t,'s0.2:secret-.1','20 SECRETS',960,880,200,{end:'s0.2:We-.15'});blk(t,'s0.2:strangest-.1','THE STRANGEST = No. 1',960,880,170)});sc('s0.2:twenty-.1','s0.2:secret-.1','s0.2:strangest-.1');
L(0,3,[],t=>S(t,'s0.3:Choose-.1','WHICH ONE DO YOU BUY ?',960,880,170));sc('s0.3:Choose-.1');
/* 20 */
HW[4]=['stands'];
house(1,20,'PORTMAN ROAD','IPSWICH',30014,'Portman','thirty');
{const k=secret(1);L(1,1,['So','People'],t=>{k(t);wht(t,'s1.1:dogs-.1','DOG RACES',960,880,200)});sc('s1.1:dogs-.1')}
L(1,2,[],jk(1,2,['Offside rule:','not known']));
/* 19 */
house(2,19,'THE ETIHAD','MANCHESTER',52900,'Etihad');
{const k=secret(2);L(2,1,['Then','They/2'],t=>{k(t);blk(t,'s2.1:athletics-.1','2002: ATHLETICS',960,880,180,{end:'s2.1:Then-.15'});S(t,'s2.1:down-.1','6 METRES DOWN',960,880,200)});sc('s2.1:athletics-.1','s2.1:down-.1')}
L(2,2,[],jk(2,2,['Floors:','minus one']));
/* 18 */
house(3,18,'BRENTFORD','WEST LONDON',17250,'Brentford','seventeen');
{const k=secret(3);L(3,1,['It/2'],t=>{k(t);wht(t,'s3.1:railway-.1','3 SIDES, 3 RAILWAYS',960,880,180)});sc('s3.1:railway-.1')}
L(3,2,[],jk(3,2,['Trains: yes.','Sleep: no.']));
/* 17 */
house(4,17,'HULL','IN THE PARK',25586,'Hull');
{const k=secret(4);L(4,1,['The','sold'],t=>{k(t);blk(t,'s4.1:telephone-.1','PAID BY TELEPHONE',960,880,180)});sc('s4.1:telephone-.1')}
L(4,2,[],jk(4,2,['My phone:','1 headache']));
/* 16 */
house(5,16,'COVENTRY','OLD GASWORKS',32609,'Coventry');
{const k=secret(5);L(5,1,['And'],t=>{k(t);wht(t,'s5.1:hotel-.1','HOTEL INSIDE',960,880,190,{end:'s5.1:And-.15'});S(t,'s5.1:pitch-.1','ROOM WITH A PITCH',960,880,180)});sc('s5.1:hotel-.1','s5.1:pitch-.1')}
L(5,2,[],jk(5,2,['TV in 3D']));
/* 15 */
house(6,15,'BRIGHTON','IN THE HILLS',31876,'Brighton');
{const k=secret(6);L(6,1,['Then','three'],t=>{k(t);S(t,'s6.1:fifty-.1','50 OLYMPIC POOLS OF CHALK',960,880,140,{end:'s6.1:Then-.15'});blk(t,'s6.1:three-.1','3 FLOORS DEEP',960,880,190)});sc('s6.1:fifty-.1','s6.1:three-.1')}
L(6,2,['When'],t=>wht(t,'s6.2:beer-.1','LOCAL BEER FOR THE GUESTS',960,880,150));sc('s6.2:beer-.1');
/* 14 */
house(7,14,'BOURNEMOUTH','THE SMALLEST',12357,'Bournemouth','Twelve');
{const k=secret(7);L(7,1,['So'],t=>{k(t);const a=at('s7.1:turned-.1');if(t>a){const q=io(cl((t-a-.2)/1.1));X.save();X.translate(960,560);X.rotate(q*Math.PI/2);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.fillStyle='#2f7d3a';X.fillRect(-430,-280,860,560);X.shadowColor='transparent';X.strokeStyle='#fff';X.lineWidth=9;X.strokeRect(-400,-250,800,500);X.beginPath();X.moveTo(0,-250);X.lineTo(0,250);X.stroke();X.beginPath();X.arc(0,0,85,0,7);X.stroke();X.strokeRect(-400,-130,130,260);X.strokeRect(270,-130,130,260);X.restore()}S(t,'s7.1:Ninety-.1','90 DEGREES',960,930,170)});cue('turn','s7.1:turned');sc('s7.1:Ninety-.1')}
L(7,2,[],jk(7,2,['He has seen','no goals','since 2001'],{x:470,y:270}));
/* 13 */
house(8,13,'THE EMIRATES','NORTH LONDON',60704,'Emirates','Sixty');
{const k=secret(8);L(8,1,['whole'],t=>{k(t);const r=late('s8',1);note(t,r,['Previous owner:','rubbish'])});cue('note',late('s8',1))}
L(8,2,['They','And'],t=>S(t,'s8.2:champions-.1','CHAMPIONS 2026',960,880,190));sc('s8.2:champions-.1');
/* 12 */
house(9,12,'VILLA PARK','BIRMINGHAM',42000,'Villa');
{const k=secret(9);L(9,1,['A/2'],t=>{k(t);S(t,'s9.1:road-.1','A ROAD INSIDE',960,880,200)});sc('s9.1:road-.1')}
L(9,2,['gardens','So'],jk(9,2,['Fun: most','Saturdays']));
/* 11 */
house(10,11,'STADIUM OF LIGHT','SUNDERLAND',49000,'Stadium');
{const k=secret(10);L(10,1,['For'],t=>{k(t);blk(t,'s10.1:coal-.1','A COAL MINE',960,880,200)});sc('s10.1:coal-.1')}
L(10,2,['And','The/2'],t=>S(t,'s10.2:never-.1','ALWAYS ON',960,880,200));sc('s10.2:never-.1');
/* half time */
CLUBAT.push([at('s11.0-.2'),0]);L(11,0,['Now','And/2'],t=>{const e='s11.0:And/2-.15';S(t,'s11.0:favourite-.1','YOUR FAVOURITE SO FAR ?',960,880,160,{end:'s11.0:Now-.15'});[['Liverpool','LIVERPOOL',480,650],['Tottenham','TOTTENHAM',1430,650],['Chelsea','CHELSEA',400,880],['Manchester','MANCHESTER UTD',1345,880]].forEach(([w,s,x,y])=>blk(t,'s11.0:'+w+'-.1',s,x,y,150,{end:e}));S(t,'s11.0:strange-.1','NOW IT GETS STRANGE',960,880,180,{end:'s11.0:keys-.2'});S(t,'s11.0:subscribe-.1','SUBSCRIBE',960,880,220)});sc(...['favourite','Liverpool','Tottenham','Chelsea','Manchester','strange'].map(w=>'s11.0:'+w+'-.1'));
/* 10 */
house(12,10,'THE CITY GROUND','NOTTINGHAM',30400,'City');
{const k=secret(12);L(12,1,['Behind','And'],t=>{k(t);S(t,'s12.1:sunshine-.1','KEEP THE SUNSHINE',960,880,180)});sc('s12.1:sunshine-.1')}
L(12,2,['I']);
/* 9 */
house(13,9,'EVERTON','ON THE WATER',52769,'Everton');
{const k=secret(13);L(13,1,['They','The/2','And/2'],t=>{k(t);blk(t,'s13.1:dock-.1','A DOCK FOR SHIPS',960,880,190,{end:'s13.1:They-.15'});wht(t,'s13.1:rails-.1','THE OLD RAILS',960,880,190,{end:'s13.1:next-.1'});S(t,'s13.1:eighteen-.1','1883',960,880,230)});sc('s13.1:dock-.1','s13.1:rails-.1','s13.1:eighteen-.1')}
L(13,2,[],jk(13,2,['Boat in bath:','not included'],{x:480,y:300}));
/* 8 */
house(14,8,"ST JAMES' PARK",'NEWCASTLE',52305,'Newcastle','Fifty');
{const k=secret(14);L(14,1,['They','For'],t=>{k(t);S(t,'s14.1:protected-.1','PROTECTED BY LAW',960,880,190,{end:'s14.1:For-.15'})});sc('s14.1:protected-.1')}
L(14,2,['In'],jk(14,2,['Problem with','neighbours:','solved'],{x:380,y:830}));
/* 7 */
house(15,7,'SELHURST PARK','SOUTH LONDON',25486,'Selhurst');
{const k=secret(15);L(15,1,['The/2','And'],t=>{k(t);S(t,'s15.1:supermarket-.1','A SUPERMARKET',960,880,200,{end:'s15.1:The/2-.15'});wht(t,'s15.1:vegetables-.1','VEGETABLES BELOW',960,880,190)});sc('s15.1:supermarket-.1','s15.1:vegetables-.1')}
L(15,2,['started','The/2'],t=>{blk(t,'s15.2:April-.1','1 APRIL 1989',960,880,190,{end:'s15.2:started-.15'});S(t,'s15.2:saucer-.1','A FLYING SAUCER ?',960,880,190)});sc('s15.2:April-.1','s15.2:saucer-.1');
L(15,3,['aliens'],jk(15,3,['Parking for','spaceships']));
/* 6 */
house(16,6,'ELLAND ROAD','LEEDS',37645,'Elland');
{const k=secret(16);L(16,1,['And','So'],t=>{k(t);blk(t,'s16.1:curse-.1','A CURSE',960,880,220,{end:'s16.1:So-.15'});S(t,'s16.1:fortune-.1','A FORTUNE TELLER',960,880,190)});sc('s16.1:curse-.1','s16.1:fortune-.1')}
L(16,2,[],jk(16,2,['Curse removed.','No receipt.']));
/* 5 */
house(17,5,'OLD TRAFFORD','MANCHESTER UNITED',74197,'Old','seventy');
{const k=secret(17);L(17,1,['The/2','But'],t=>{k(t);S(t,'s17.1:railway-.1','OWN RAILWAY STATION',960,880,170,{end:'s17.1:The/2-.15'});blk(t,'s17.1:nine-.1','NO TRAIN FOR 9 YEARS',960,880,190)});sc('s17.1:railway-.1','s17.1:nine-.1')}
L(17,2,['In','The/2'],t=>{wht(t,'s17.2:waterfall-.1','A WATERFALL',960,880,200,{end:'s17.2:The/2-.15'});S(t,'s17.2:again-.1','AGAIN',960,880,230)});sc('s17.2:waterfall-.1','s17.2:again-.1');
L(17,3,[],jk(17,3,['Swimming pool','(sometimes)']));
/* 4 */
house(18,4,'ANFIELD','LIVERPOOL',61276,'Anfield');
{const k=secret(18);L(18,1,['They','And/2'],t=>{k(t);S(t,'s18.1:Everton-.1','EVERTON',960,880,220,{end:'s18.1:They-.15'});wht(t,'s18.1:sign-.1','A SIGN',960,880,200)});sc('s18.1:Everton-.1','s18.1:sign-.1')}
L(18,2,['In','And/2'],t=>{S(t,'s18.2:hundred-.1','SOLD: £115,000',960,880,200,{end:'s18.2:And/2-.15'});blk(t,'s18.2:hotel-.1','NOW IN A HOTEL',960,880,190)});sc('s18.2:hundred-.1','s18.2:hotel-.1');
L(18,3,[],jk(18,3,['Eggs are','nervous too']));
/* 3 */
house(19,3,'TOTTENHAM','NORTH LONDON',62850,'Tottenham');
{const k=secret(19);L(19,1,['The/2','It','And/2'],t=>{k(t);const a=at('s19.1:cut-.1');if(t>a&&t<at('s19.1:It')-.15){const u=t-a,g=out(cl(u/.3)),m=io(cl((t-at('s19.1:roll'))/1.1));X.save();X.translate(960,600+(1-g)*600);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;for(let i=0;i<3;i++){X.save();X.translate((i-1)*(330+60*cl(u-.4)),-m*(700+i*60));X.fillStyle=i%2?'#37893f':'#2f7d3a';X.fillRect(-160,-270,320,540);X.restore()}X.restore()}S(t,'s19.1:twenty-.1','25 MINUTES',960,880,200,{end:'s19.1:And/2-.15'});blk(t,'s19.1:American-.1','A SECOND PITCH',960,880,190)});cue('turn','s19.1:roll');sc('s19.1:twenty-.1','s19.1:American-.1')}
L(19,2,[],jk(19,2,['Garden: hidden']));
L(19,3,['It'],t=>no(t,'s19.3:cheese-.1','s19.3:never-.1','THE CHEESE ROOM',960,880,190));sc('s19.3:cheese-.1');nc('s19.3:never-.1');
/* 2 */
house(20,2,'STAMFORD BRIDGE','CHELSEA',40343,'Stamford');
{const k=secret(20);L(20,1,['In','And'],t=>{k(t);S(t,'s20.1:fans-.1','OWNER: THE FANS',960,880,190,{end:'s20.1:In-.15'});blk(t,'s20.1:name-.1','EVEN THE NAME',960,880,190)});sc('s20.1:fans-.1','s20.1:name-.1')}
L(20,2,['Only'],t=>S(t,'s20.2:three-.1','75% MUST SAY YES',960,880,190));sc('s20.2:three-.1');
L(20,3,[],jk(20,3,['Ask Dave']));
/* 1 */
house(21,1,'CRAVEN COTTAGE','FULHAM',28000,'number','twenty');
{const k=secret(21);L(21,1,['There','A/2','More'],t=>{k(t);S(t,'s21.1:real-.1','A REAL COTTAGE',960,880,190,{end:'s21.1:More-.15'});blk(t,'s21.1:protected-.1','PROTECTED BY LAW',960,880,190)});sc('s21.1:real-.1','s21.1:protected-.1')}
L(21,2,['And','It']);
L(21,3,['Fulham'],t=>S(t,'s21.3:number-.1','No. 1',960,860,260));sc('s21.3:number-.1');
/* the end */
CLUBAT.push([at('s22.0-.2'),0]);
L(22,0,['The','The/2','The/3','Write'],t=>{S(t,'s22.0:Which-.1','WHICH ONE ?',960,900,170,{end:'s22.0:Write-.15'});S(t,'s22.0:number-.1','WRITE THE NUMBER',960,880,190)});sc('s22.0:Which-.1','s22.0:number-.1');
L(22,1,['The/2'],t=>{wht(t,'s22.1:friend-.1','SEND IT TO A FRIEND',960,880,180,{end:'s22.1:subscribe-.15'});S(t,'s22.1:Club-.1','CLUBOPEDIA',960,860,260)});sc('s22.1:friend-.1','s22.1:Club-.1');cue('keys','s22.1:free');
