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
