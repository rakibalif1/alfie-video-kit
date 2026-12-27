// what happens when. seg(scene, line, [words where the next picture starts], [labels], receipt)
/* opening */
seg(0,0,['Then','get','And'],[['B','s0.0:nothing-.1','ALMOST £0','s0.0:Then-.15'],['B','s0.0:eighty-.1','£89 MILLION','s0.0:And-.15'],['B','s0.0:nothing/2-.1','£0. AGAIN.']]);
seg(0,1,['forty'],[['B','s0.1:fifteen-.1','£15 MILLION +','s0.1:forty-.15'],['B','s0.1:forty-.1','48 MINUTES']]);
seg(0,2,['Twenty','They','And'],[['K','s0.2:returns-.1','THE RETURNS DESK','s0.2:Twenty-.15'],['B','s0.2:Twenty-.1','20 CLUBS','s0.2:They-.15'],['B','s0.2:money-.1','MONEY BACK, PLEASE']]);
seg(0,3,['Wages','We'],[['T','s0.3:Wages-.1','WAGES: NOT COUNTED','s0.3:We-.15'],['T','s0.3:smallest-.1','20 = SMALLEST','s0.3:finish-.15'],['Y','s0.3:biggest-.1','1 = BIGGEST']],till_({s:'s0.3:rule',name:'YOUR CLUB',rows:[['s0.3:paid-.1','PAID','£ ??'],['s0.3:got-.1','GOT BACK','- £ ?']],tot:['s0.3:back+.35','£ !!']}));
seg(0,4,['Shoes'],[['W','s0.4:good-.1','GOOD PLAYER','s0.4:bad-.15'],['K','s0.4:bad-.1','BAD BUY','s0.4:Shoes-.15'],['B','s0.4:wrong-.1','WRONG SIZE']]);
seg(0,5,['Nobody'],[['B','s0.5:Next','NEXT, PLEASE','s0.5:Do-.1'],['W','s0.5:receipt-.1','RECEIPT ?','s0.5:Nobody-.15']]);
/* 20 */
club(1,20,'BRENTFORD','£2M',2,'s01a1','Brentford','two');
seg(1,1,['striker','scored','Later'],[['N','s1.1:Halil-.1','HALIL DERVIŞOĞLU','s1.1:Later-.15'],['T','s1.1:Galatasaray-.1','TO GALATASARAY']],till_({s:'s1.1:bought-.2',name:'BRENTFORD',rows:[['s1.1:three-.1','BOUGHT 2020','€3M'],['s1.1:one-.1','GOALS','1'],['s1.1:half-.1','GOT BACK','£0.5M']],tot:['s1.1:million/2+.5','£2M']}));
seg(1,2,[],[['B','s1.2:tip-.1','A TIP']]);
seg(1,3,['Eberechi','In'],[['W','s1.3:Eberechi-.1','EBERECHI EZE','s1.3:about-.15'],['B','s1.3:four-.1','ABOUT £4 MILLION','s1.3:In-.15'],['B','s1.3:sixty-.1','£60 MILLION']]);
/* 19 */
club(2,19,'IPSWICH TOWN','£3.1M',3,'s02a1','Ipswich','Three');
seg(2,1,['So','Champions','One','And/2'],[['T','s2.1:fifth-.1','5TH IN 2001','s2.1:So-.15'],['N','s2.1:Finidi-.1','FINIDI GEORGE','s2.1:One-.15'],['T','s2.1:relegated-.1','ONE YEAR LATER: DOWN','s2.1:And/2-.15'],['T','s2.1:end-.2','PAID HIM TO GO']],till_({s:'s2.1:shopping-.1',name:'IPSWICH TOWN',rows:[['s2.1:bought-.1','BOUGHT 2001','£3.1M'],['s2.1:paid-.1','GOT BACK','£0']],tot:['s2.1:contract+.45','£3.1M']}));
seg(2,2,['Ipswich'],[['W','s2.2:back-.1','BRING IT BACK','s2.2:Ipswich-.15'],['B','s2.2:paid-.1','PAY AGAIN']]);
/* 18 */
club(3,18,'NEWCASTLE UNITED','£7.5M',7.5,'s03a1','Newcastle','seven');
seg(3,1,['Albert','Two/2','scored','derby'],[['N','s3.1:Graeme-.1','GRAEME SOUNESS','s3.1:Albert-.15'],['N','s3.1:Albert-.1','ALBERT LUQUE','s3.1:scored-.15'],['T','s3.1:Only-.1','ONLY ONE','s3.1:But-.15'],['Y','s3.1:Sunderland-.1','AT SUNDERLAND !']],till_({s:'s3.1:bought-.2',name:'NEWCASTLE',rows:[['s3.1:nine-.1','BOUGHT 2005','£9M'],['s3.1:gone-.1','GOT BACK','£1.5M'],['s3.1:one-.1','LEAGUE GOALS','1']],tot:['s3.1:goal+.4','£7.5M']}));
seg(3,2,[],[['B','s3.2:normal-.1','NORMAL PRICE']]);
/* 17 */
club(4,17,'HULL CITY','£10M',10,'s04a1','Hull','ten');
seg(4,1,['Abel','Four/2','left','Andrew','Champions'],[['N','s4.1:Abel-.1','ABEL HERNÁNDEZ','s4.1:Four/2-.15'],['Y','s4.1:eight-.1','SOLD: ABOUT £8M','s4.1:Andrew-.15'],['N','s4.1:Andrew-.1','ANDREW ROBERTSON','s4.1:Champions-.15'],['Y','s4.1:Champions-.1','CHAMPION x 2']],till_({s:'s4.1:Hull-.1',name:'HULL CITY',rows:[['s4.1:record-.1','BOUGHT 2014','£10M'],['s4.1:nothing-.1','GOT BACK','£0']],tot:['s4.1:nothing+.45','£10M']}));
seg(4,2,[],[['B','s4.2:wrong-.1','WRONG RECEIPT']]);
/* 16 */
club(5,16,'SUNDERLAND','£10M',10,'s05a1','Sunderland','ten');
seg(5,1,['His','Then','Then/2','But'],[['N','s5.1:Jack-.1','JACK RODWELL','s5.1:Then-.15'],['T','s5.1:down-.1','2017: DOWN','s5.1:Then/2-.15'],['T','s5.1:down/2-.1','2018: DOWN AGAIN','s5.1:But-.15'],['Y','s5.1:stayed-.1','THE CONTRACT: UP']],till_({s:'s5.1:bought-.2',name:'SUNDERLAND',rows:[['s5.1:Manchester-.1','BOUGHT 2014','£10M'],['s5.1:seventy-.1','WAGES A WEEK','£70K'],['s5.1:down/2-.1','GOT BACK','£0']],tot:['s5.1:up+.4','£10M']}));
seg(5,2,['Not'],[['K','s5.2:small-.1','READ THE SMALL LETTERS','s5.2:Not-.15'],['B','s5.2:Not-.1','BEFORE. NOT AFTER.']]);
/* 15 */
club(6,15,'BRIGHTON','£12M',12,'s06a1','Brighton','twelve');
seg(6,1,['But','Alireza','He','Chelsea','goal/2'],[['T','s6.1:cheap-.1','BUY CHEAP, SELL HIGH','s6.1:But-.15'],['N','s6.1:Alireza-.1','ALIREZA JAHANBAKHSH','s6.1:overhead-.15'],['T','s6.1:overhead-.1','OVERHEAD KICK','s6.1:month-.35'],['Y','s6.1:month-.3','GOAL OF THE MONTH']],till_({s:'s6.1:But-.1',name:'BRIGHTON',rows:[['s6.1:seventeen-.1','BOUGHT 2018','£17M'],['s6.1:two-.1','LEAGUE GOALS','2'],['s6.1:overhead+.6','GOT BACK, ABOUT','£5M']],tot:['s6.1:month+.4','£12M']}));
seg(6,2,[],[['B','s6.2:six-.1','£6 MILLION A GOAL']]);
/* 14 */
club(7,14,'BOURNEMOUTH','£15M',15,'s07a1','Bournemouth','Fifteen');
seg(7,1,['Bournemouth','Jordon','After'],[['N','s7.1:Eddie-.1','EDDIE HOWE','s7.1:Bournemouth-.15'],['N','s7.1:Jordon-.1','JORDON IBE','s7.1:After-.15'],['T','s7.1:nothing-.1','LEFT FOR £0']],till_({s:'s7.1:record-.1',name:'BOURNEMOUTH',rows:[['s7.1:fifteen-.1','BOUGHT 2016','£15M'],['s7.1:nothing-.1','GOT BACK','£0']],tot:['s7.1:nothing+.5','£15M']}));
seg(7,2,['For','And'],[['K','s7.2:eleven-.1','ABOUT 11,000 SEATS','s7.2:For-.15'],['B','s7.2:thousand/2-.1','£1,000 FOR EVERY FAN','s7.2:And-.15'],['B','s7.2:pie-.1','+ 1 PIE']]);
/* 13 */
club(8,13,'LEEDS UNITED','£15.5M',15.5,'s08a1','Leeds','Fifteen');
seg(8,1,['Jean','contract','He','Leeds/3','But','Leipzig/2','end'],[['N','s8.1:Marcelo-.1','MARCELO BIELSA','s8.1:borrowed-.1'],['N','s8.1:Augustin-.4','JEAN-KÉVIN AUGUSTIN','s8.1:contract-.2'],['T','s8.1:must-.1','UP = YOU MUST BUY HIM','s8.1:He-.15'],['Y','s8.1:up/2-.1','2020: UP !','s8.1:But-.15'],['T','s8.1:late-.1','"SORRY, TOO LATE"','s8.1:Leipzig/2-.15'],['T','s8.1:court-.1','COURT: PAY, PLEASE']],till_({s:'s8.1:borrowed-.1',name:'LEEDS UNITED',rows:[['s8.1:borrowed+.1','BORROWED','2020'],['s8.1:forty-.1','MINUTES PLAYED','48'],['s8.1:pay-.1','HAD TO PAY','£15.5M']],tot:['s8.1:million+.5','£15.5M']}));
seg(8,2,['I'],[['B','s8.2:three-.1','£320,000 A MINUTE','s8.2:I-.15'],['K','s8.2:crying-.1','TEARS OF JOY']]);
/* 12 */
club(9,12,'ASTON VILLA','£18M',18,'s09a1','Aston','Eighteen');
seg(9,1,['In/3','Wonderful','Then','Brighton','Derby','And/3'],[['N','s9.1:Darren-.1','DARREN BENT','s9.1:In/3-.15'],['Y','s9.1:winning-.1','1 - 0 !','s9.1:Then-.15'],['T','s9.1:Fulham-.1','LENT TO FULHAM','s9.1:Brighton-.25'],['T','s9.1:Brighton-.2','LENT TO BRIGHTON','s9.1:Derby-.25'],['T','s9.1:Derby-.2','LENT TO DERBY']],till_({s:'s9.1:expensive-.1',name:'ASTON VILLA',rows:[['s9.1:expensive+.1','BOUGHT 2011','£18M'],['s9.1:nothing-.1','GOT BACK','£0']],tot:['s9.1:nothing+.5','£18M']}));
seg(9,2,['that'],[['B','s9.2:borrowed-.1','BORROWED. AGAIN.']]);
/* 11 */
club(10,11,'NOTTINGHAM FOREST','£20M',20,'s10a1','Nottingham','Twenty');
seg(10,1,['And','Emmanuel','And/2','Later','In/2'],[['T','s10.1:came-.1','BACK AFTER 23 YEARS','s10.1:And-.15'],['N','s10.1:Steve-.1','STEVE COOPER','s10.1:Emmanuel-.15'],['N','s10.1:Emmanuel-.1','EMMANUEL DENNIS','s10.1:number-.1'],['Y','s10.1:number-.1','NEW PLAYER No. 14','s10.1:Later-.15'],['T','s10.1:three-.2','LENT OUT 3 TIMES']],till_({s:'s10.1:Emmanuel-.1',name:'FOREST',rows:[['s10.1:fourteen-.1','BOUGHT 2022','£20M'],['s10.1:ended-.1','GOT BACK','£0']],tot:['s10.1:contract+.45','£20M']}));
seg(10,2,['when'],[['B','s10.2:hungry-.1','HUNGRY ?']]);
/* half time: the oldest complaint, then the first ten receipts */
CLUBAT.push([at('s11.0-.3'),0]);
seg(11,0,['clay','He'],[['K','s11.0:British-.1','BRITISH MUSEUM','s11.0:clay-.15'],['W','s11.0:four-.1','ALMOST 4,000 YEARS OLD','s11.0:He-.15'],['K','s11.0:bad-.1','BAD COPPER','s11.0:It-.15'],['B','s11.0:oldest-.1','THE FIRST COMPLAINT']]);
seg(11,1,['But'],[['B','s11.1:eighty-.1','£89 MILLION']]);
L(11,2,[],t=>{list(t,'s11.2',{from:11,sum:'£113 MILLION',rs:'s11.2:hundred-.1',step:.09});const a=at('s11.2:Which')-.1;if(t>a){X.fillStyle=`rgba(8,6,8,${.86*cl((t-a)/.25)})`;X.fillRect(0,0,W,H);sign(t,a,'WHICH TWO ?',960,300,220);const b=endOf('s11.2')+.05,n=Math.min(5,Math.floor(5-(t-b)/.64)+1);if(t>b&&n>0)dig(n,840,470,460,'#ff3b2f')}},{dim:.4});cue('print','s11.2');cue('sign','s11.2:Which-.1');[0,1,2,3,4].forEach(k=>cue('beep',endOf('s11.2')+.05+k*.64));
/* 10 */
club(12,10,'LIVERPOOL','£20M',20,'s12a1','Liverpool','Twenty');
seg(12,1,['Chelsea','So','They','papers','Two'],[['T','s12.1:thirty-.1','31 JANUARY 2011','s12.1:Chelsea-.15'],['N','s12.1:Fernando-.1','FERNANDO TORRES: £50M','s12.1:So-.15'],['N','s12.1:Kenny-.1','KENNY DALGLISH','s12.1:They-.15'],['N','s12.1:Andy-.1','ANDY CARROLL','s12.1:papers-.15'],['Y','s12.1:eleven-.3','CLOSING IN 5 MINUTES','s12.1:Two-.15'],['T','s12.1:West-.1','TO WEST HAM']],till_({s:'s12.1:They-.1',name:'LIVERPOOL',rows:[['s12.1:thirty/2-.1','BOUGHT 2011','£35M'],['s12.1:fifteen-.1','GOT BACK 2013','£15M']],tot:['s12.1:fifteen+.6','£20M']}));
seg(12,2,['staff'],[['K','s12.2:closes-.1','CLOSING TIME','s12.2:staff-.15'],['B','s12.2:anything-.1','THEY WILL SELL YOU ANYTHING']]);
/* 9 */
club(13,9,'CRYSTAL PALACE','£22M',22,'s13a1','Crystal','twenty');
seg(13,1,['Christian','Seventeen','Then','Later','But','Wayne'],[['N','s13.1:Christian-.1','CHRISTIAN BENTEKE','s13.1:Seventeen-.15'],['T','s13.1:three-.15','3 GOALS','s13.1:one-.2'],['T','s13.1:one-.15','1 GOAL','s13.1:two-.2'],['T','s13.1:two-.15','2 GOALS','s13.1:Later-.15'],['T','s13.1:Washington-.1','TO WASHINGTON','s13.1:Wayne-.15'],['N','s13.1:Wayne-.1','WAYNE ROONEY']],till_({s:'s13.1:paid-.1',name:'CRYSTAL PALACE',rows:[['s13.1:twentyseven-.1','BOUGHT 2016','£27M'],['s13.1:Seventeen-.1','GOALS, SEASON 1','17'],['s13.1:two-.1','NEXT 3 SEASONS','6'],['s13.1:Washington-.1','GOT BACK, ABOUT','£5M']],tot:['s13.1:Washington+.7','£22M']}));
seg(13,2,['I'],[['B','s13.2:one-.1','WORKS FOR 1 YEAR','s13.2:I-.15'],['K','s13.2:guarantee-.1','GUARANTEE: OVER']]);
/* 8 */
club(14,8,'FULHAM','£25M',25,'s14a1','Fulham','Twenty');
seg(14,1,['One','Everybody','Then','They','And/2'],[['N','s14.1:Jean-.1','JEAN MICHAËL SERI','s14.1:One-.15'],['T','s14.1:Barcelona-.1','ALMOST BARCELONA','s14.1:Everybody-.15'],['T','s14.1:down-.1','2019: DOWN','s14.1:They-.15'],['T','s14.1:Istanbul-.1','LENT TO ISTANBUL','s14.1:Bordeaux-.25'],['T','s14.1:Bordeaux-.2','LENT TO BORDEAUX','s14.1:And/2-.15']],till_({s:'s14.1:bought-.2',name:'FULHAM',rows:[['s14.1:Jean+.3','BOUGHT 2018','£25M'],['s14.1:nothing-.1','GOT BACK','£0']],tot:['s14.1:nothing+.5','£25M']}));
seg(14,2,[],[['B','s14.2:twice-.1','LOOK TWICE']]);
/* 7 */
club(15,7,'EVERTON','£27M',27,'s15a1','Everton','Twenty');
seg(15,1,['Cenk','Three','lent','And'],[['N','s15.1:Sam-.1','SAM ALLARDYCE','s15.1:Cenk-.15'],['N','s15.1:Cenk-.1','CENK TOSUN','s15.1:Three-.15'],['T','s15.1:lent-.1','LENT TO BESIKTAS','s15.1:And-.15'],['Y','s15.1:nothing-.1','BACK FOR £0']],till_({s:'s15.1:bought-.1',name:'EVERTON',rows:[['s15.1:reported-.1','BOUGHT 2018','£27M'],['s15.1:nothing-.1','GOT BACK','£0']],tot:['s15.1:nothing+.5','£27M']}));
seg(15,2,['They'],[['K','s15.2:sell-.1','SOLD ?','s15.2:They-.15'],['B','s15.2:rented-.1','RENTED: £27M']]);
/* 6 */
club(16,6,'MANCHESTER CITY','£32M',32,'s16a1','Manchester','Thirty');
seg(16,1,['Eliaquim','Two','Then','And'],[['T','s16.1:record-.1','A RECORD FOR A DEFENDER','s16.1:Eliaquim-.15'],['N','s16.1:Eliaquim-.1','ELIAQUIM MANGALA','s16.1:Two-.15'],['T','s16.1:Valencia-.1','LENT TO VALENCIA','s16.1:Then-.15'],['T','s16.1:Everton-.1','LENT TO EVERTON','s16.1:And-.15'],['Y','s16.1:nothing-.1','TO VALENCIA FOR £0']],till_({s:'s16.1:record-.1',name:'MAN CITY',rows:[['s16.1:record+.1','BOUGHT 2014','£32M'],['s16.1:nothing-.1','GOT BACK','£0']],tot:['s16.1:nothing+.5','£32M']}));
seg(16,2,['That'],[['K','s16.2:Try-.05','TRY IT AT HOME','s16.2:That-.15'],['B','s16.2:mattress-.1','A MATTRESS SHOP']]);
/* 5 */
club(17,5,'COVENTRY CITY','£33M',33,'s17a1','Coventry','Thirty');
seg(17,1,['Mike','new','So','In/2'],[['T','s17.1:sale-.2','STADIUM FOR SALE','s17.1:Mike-.15'],['N','s17.1:Mike-.1','MIKE ASHLEY','s17.1:new-.15'],['T','s17.1:late-.1','TOO LATE','s17.1:So-.15'],['T','s17.1:guests-.1','GUESTS AT HOME','s17.1:In/2-.15']],till_({s:'s17.1:sale-.1',name:'COVENTRY CITY',lab:'EXTRA',rows:[['s17.1:seventeen-.1','ASHLEY PAID','£17M'],['s17.1:twentyfive-.1','KING OFFERED','£25M'],['s17.1:fifty-.1','KING PAID','£50M']],tot:['s17.1:million/2+.6','£33M']}));
seg(17,2,[],[['B','s17.2:traffic-.1','£33 MILLION TRAFFIC JAM']]);
/* 4 */
club(18,4,'TOTTENHAM','£55M',55,'s18a1','Tottenham','Fifty');
seg(18,1,['Tanguy','Fifty','To/2','Naples','Istanbul','And'],[['N','s18.1:Mauricio-.1','MAURICIO POCHETTINO','s18.1:Tanguy-.15'],['N','s18.1:Tanguy-.1','TANGUY NDOMBELE','s18.1:Fifty-.15'],['T','s18.1:Lyon/2-.2','LENT TO ... LYON','s18.1:Naples-.3'],['Y','s18.1:champion-.1','CHAMPION OF ITALY','s18.1:Istanbul-.3'],['Y','s18.1:champion/2-.1','CHAMPION OF TURKEY','s18.1:And-.15']],till_({s:'s18.1:expensive-.1',name:'TOTTENHAM',rows:[['s18.1:Fifty-.1','BOUGHT 2019','£55M'],['s18.1:lent-.1','LENT OUT','3 TIMES'],['s18.1:ended-.1','GOT BACK','£0']],tot:['s18.1:contract+.45','£55M']}));
seg(18,2,['Only'],[['B','s18.2:two-.1','2 TITLES','s18.2:Only-.15'],['K','s18.2:not-.1','0 WITH TOTTENHAM']]);
/* 3 */
club(19,3,'ARSENAL','£72M',72,'s19a1','Arsenal','Seventy');
seg(19,1,['Nicolas','It','Unai','Wilfried','After'],[['N','s19.1:Nicolas-.1','NICOLAS PÉPÉ','s19.1:It-.15'],['T','s19.1:slowly-.1','PAID OVER 5 YEARS','s19.1:Unai-.15'],['N','s19.1:Unai-.1','UNAI EMERY','s19.1:Wilfried-.15'],['N','s19.1:Wilfried-.1','WANTED: WILFRIED ZAHA','s19.1:After-.15']],till_({s:'s19.1:bought-.1',name:'ARSENAL',rows:[['s19.1:Lille-.1','BOUGHT 2019','£72M'],['s19.1:five-.1','YEARS TO PAY','5'],['s19.1:nothing-.1','GOT BACK','£0']],tot:['s19.1:nothing+.5','£72M']}));
seg(19,2,['But'],[['K','s19.2:gone-.1','PHONE: GONE','s19.2:But-.15'],['B','s19.2:paying-.1','STILL PAYING']]);
/* 2 */
club(20,2,'CHELSEA','£72.5M',72.5,'s20a1','Chelsea','Seventy');
seg(20,1,['Everton','bought','Thomas','One','And'],[['N','s20.1:Romelu-.1','ROMELU LUKAKU','s20.1:bought-.15'],['N','s20.1:Thomas-.1','THOMAS TUCHEL','s20.1:Ninety-.15'],['T','s20.1:sent-.1','AWAY AGAIN','s20.1:And-.15'],['T','s20.1:Naples-.1','TO NAPLES']],till_({s:'s20.1:sold-.1',name:'CHELSEA',rows:[['s20.1:twentyeight-.1','SOLD 2014','£28M'],['s20.1:Ninety-.1','BOUGHT 2021','£97.5M'],['s20.1:twentyfive-.1','SOLD 2024, ABOUT','£25M']],tot:['s20.1:twentyfive+.8','£72.5M']}));
seg(20,2,['Bought','Sold/2','If'],[['K','s20.2:low-.1','SOLD: LOW','s20.2:Bought-.15'],['B','s20.2:high-.1','BOUGHT: HIGH','s20.2:Sold/2-.15'],['K','s20.2:low/2-.1','SOLD: LOW','s20.2:If-.15'],['B','s20.2:wallet-.1','HOLD YOUR WALLET']]);
/* 1 */
club(21,1,'MANCHESTER UNITED','£89M',89,'s21a1','Manchester','Eighty');
{const R=till_({s:'s21.1:contract-.1',name:'MAN UNITED',rows:[['s21.1:nothing-.1','LEFT 2012 FOR','ALMOST £0'],['s21.1:eighty-.1','BOUGHT 2016','£89M'],['s21.2:nothing-.1','LEFT 2022 FOR','£0']],tot:['s21.2:nothing+.5','£89M']});
seg(21,1,['Alex','goes','Jos','price','At'],[['T','s21.1:nineteen-.1','19 YEARS OLD','s21.1:contract-.2'],['N','s21.1:Alex-.1','ALEX FERGUSON','s21.1:goes-.15'],['T','s21.1:Juventus-.1','TO JUVENTUS','s21.1:Four-.15'],['N','s21.1:Jos-.1','JOSÉ MOURINHO','s21.1:price-.15'],['Y','s21.1:world-.1','WORLD RECORD']],R);
seg(21,2,['And/2'],[['T','s21.2:leaves-.1','GONE AGAIN','s21.2:And/2-.15'],['Y','s21.2:Juventus-.1','JUVENTUS !']],R)}
seg(21,3,['sold','got/2','If'],[['K','s21.3:almost-.1','IN: ALMOST £0','s21.3:sold-.15'],['B','s21.3:eighty-.1','OUT: £89 MILLION','s21.3:got/2-.15'],['K','s21.3:nothing/2-.1','BACK IN: £0','s21.3:If-.15'],['W','s21.3:quiet-.1','NOBODY IS HOME']]);
/* the end */
CLUBAT.push([at('s22.0-.3'),0]);
L(22,0,['And'],t=>{if(t<at('s22.0:And')-.15)list(t,'s22.0',{sum:'£560 MILLION',rs:'s22.0:five-.1'});else sign(t,'s22.0:January-.1','JANUARY: OPEN',960,890,190)},{dim:.35});cue('print','s22.0');cue('ching','s22.0:five');cue('sign','s22.0:January-.1');
seg(22,1,['And','Send','And/3'],[['B','s22.1:biggest-.1','WHICH ONE WAS THE WORST ?','s22.1:Write-.15'],['W','s22.1:comments-.1','TELL ME IN THE COMMENTS','s22.1:Send-.15'],['K','s22.1:friend-.1','SEND IT TO A FRIEND','s22.1:And/3-.15'],['B','s22.1:subscribe-.1','SUBSCRIBE: CLUBOPEDIA']]);
seg(22,2,[],[['B','s22.2:return-.1','NO RETURNS']]);
