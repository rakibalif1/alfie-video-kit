use(P.punch);use(P.cpold);use(P.plate80);
/* s0 hook */
{const t0=.02;cue('clank',.1);cue('flap','s0.0:Manchester/2-.1',17);cue('flap','s0.1:became',17);cue('bell','s0.1:became+.7');
shot(0,P.mcr1902,...V.mcr1902,t=>{board(t,{n:'1902',t0:-.6,ph:'MANCHESTER ?',clue:'MANCHESTER CELTIC',ca:'s0.0:Manchester/2-.15',name:'MANCHESTER UNITED',rev:'s0.1:became-.1',ask:99,lab:'NEW NAME ?',lab2:'NEW NAME'});S(t,'s0.0:needs-.1','NEEDS A NEW NAME',960,870,190)});sc('s0.0:needs-.1');
shot('s0.0:One-.3',P.mpeter,...V.mpeter,t=>board(t,{n:'1902',t0:-.6,ph:'MANCHESTER ?',clue:'MANCHESTER CELTIC',ca:'s0.0:Manchester/2-.15',name:'MANCHESTER UNITED',rev:'s0.1:became-.1',ask:99,lab:'NEW NAME ?',lab2:'NEW NAME'}));
shot('s0.1-.1',P.mo_mun3,...V.mo_mun3,t=>{board(t,{n:'1902',t0:-.6,ph:'MANCHESTER ?',clue:'MANCHESTER CELTIC',ca:'s0.0:Manchester/2-.15',name:'MANCHESTER UNITED',rev:'s0.1:became-.1',ask:99,lab:'NEW NAME ?',lab2:'NEW NAME'});wht(t,'s0.1:became+.9','BRUNO FERNANDES',960,1000,90)});}
shot('s0.2-.1',P.mo_liv2,...V.mo_liv2,t=>who(t,'RIO NGUMOHA','s0.2'));
shot('s0.2:One-.1',P.chelsea2,...V.chelsea2,t=>S(t,'s0.2:London-.1','LONDON FC ?',960,860,190));sc('s0.2:London-.1');
shot('s0.2:One/2-.1',P.palaceA,...V.palaceA,t=>print(P.punch,960,520,560,{r:'s0.2:comedy-.4',t,rot:-4}));pc('s0.2:comedy-.4');
shot('s0.2:still-.3',P.battle,...V.battle,t=>S(t,'s0.2:battle-.1','1403',960,850,230));sc('s0.2:battle-.1');
shot('s0.3-.1',P.station,...V.station,t=>wall(t,'s0.3-.1','s0.3:twenty-.2',{hide:1,step:.05}),{dim:.35});cue('clank','s0.3+.2');cue('flap','s0.3:twenty-.2',34);
{const c='s0.4:clue-.1',r='s0.4:letters+.1';for(const d of[0,.8,1.6])cue('lamp',at('s0.4:three-.1')+d);cue('flap',c,12);cue('flap',r,17);cue('bell',at(r)+.8);
shot('s0.4-.1',P.guess,...V.guess,t=>{board(t,{n:'20',t0:'s0.4-.1',clue:'THE CLUE',ca:c,name:'THE CLUB',rev:r,ask:at('s0.4:three-.1')+3,lab:'OLD NAME OR MEANING',lab2:'TODAY',y:760});hand(t,'s0.4:count','keep count!',960,690,130)});}
/* 20 Leeds */
club(1,20,P.monk,'LOIDIS','LEEDS UNITED','s1.0:this','WRITTEN IN 731',...V.monk);
shot(after(1,20),P.mo_lee1,...V.mo_lee1,t=>who(t,'DANIEL JAMES'));
shot('s1.2-.1',P.leeds2,...V.leeds2,t=>{S(t,'s1.2:United-.1','UNITED',960,800,210);hand(t,'s1.2:nobody-.1','with... nobody',960,1000,120,{rot:-2})});sc('s1.2:United-.1');nc('s1.2:nobody-.1');
shot('s1.2:old-.2',P.leedscity,...V.leedscity,t=>no(t,'s1.2:Leeds-.1','s1.2:thrown-.1','LEEDS CITY',960,880,170));sc('s1.2:Leeds-.1');nc('s1.2:thrown-.1');
shot('s1.2:We-.1',P.library,...V.library,t=>hand(t,'s1.2:why-.1','why United?',960,560,230));nc('s1.2:why-.1');
shot('s1.3-.1',P.bull,...V.bull,t=>no(t,'s1.3:Leeds-.1','s1.3:Bulls+.2','LEEDS RED BULLS',960,890,170));
shot('s1.3:chairman-.1',P.moneyman,...V.moneyman,t=>no(t,'s1.3:Leeds-.1','s1.3:Bulls+.2','LEEDS RED BULLS',960,890,170));sc('s1.3:Leeds-.1');nc('s1.3:Bulls+.2');
/* 19 Ipswich */
club(2,19,P.ips1,'GIPESWIC','IPSWICH TOWN','s2.0:Read-.1','OLD NAME',...V.ips1);
shot(after(2,19,2.2),P.ips2,...V.ips2,t=>{S(t,'s2.1:Ipswich/2-.1','A TOWN',620,860,170);no(t,'s2.1:city-.1','s2.1:always','A CITY',1330,860,170)});sc('s2.1:Ipswich/2-.1','s2.1:city-.1');nc('s2.1:always');
shot('s2.2-.1',P.ips3,...V.ips3,t=>blk(t,'s2.2:title-.1','UK CITY OF CULTURE',960,870,150));sc('s2.2:title-.1');
shot('s2.2:So-.1',P.ips4,...V.ips4,t=>{S(t,'s2.2:twenty-.1','£25,000',960,560,260);hand(t,'s2.2:Culture/2-.1','of culture',960,860,140)});sc('s2.2:twenty-.1');nc('s2.2:Culture/2-.1');
/* 18 Newcastle */
club(3,18,P.uncle,'STANLEY','NEWCASTLE UNITED','s3.0:Stanley-.1','FIRST NAME, 1881',...V.uncle);
shot(after(3,18),P.castle1,...V.castle1,t=>S(t,'s3.1:ten-.1','NEW IN 1080',960,880,170));sc('s3.1:ten-.1');
shot('s3.2-.1',P.castle2,...V.castle2);
shot('s3.2:railway-.2',P.castletrain,...V.castletrain,t=>hand(t,'s3.2:right-.1','right through!',960,960,140));cue('train','s3.2:railway-.2');
shot('s3.3-.1',P.newc1,...V.newc1,t=>{no(t,'s3.3:Newcastle-.1','s3.3:They','NEWCASTLE CITY',960,250,140);no(t,'s3.3:Newcastle/2-.1','s3.3:They+.12','NEWCASTLE RANGERS',960,500,140);S(t,'s3.3:United-.1','NEWCASTLE UNITED',960,790,170)});
shot('s3.3:They-.1',P.newcA,...V.newcA,t=>{no(t,'s3.3:Newcastle-.1','s3.3:They','NEWCASTLE CITY',960,250,140);no(t,'s3.3:Newcastle/2-.1','s3.3:They+.12','NEWCASTLE RANGERS',960,500,140);S(t,'s3.3:United-.1','NEWCASTLE UNITED',960,790,170)});sc('s3.3:Newcastle-.1','s3.3:Newcastle/2-.1','s3.3:United-.1');nc('s3.3:They');
/* 17 Manchester City */
club(4,17,P.gorton1,"ST MARK'S",'MANCHESTER CITY','s4.0:Saint-.1','FIRST NAME',...V.gorton1);
shot(after(4,17),P.gorton2,...V.gorton2,t=>{blk(t,'s4.1:Mark-.3',"ST MARK'S",960,230,130);blk(t,'s4.1:Gorton-.1','GORTON',960,440,140);blk(t,'s4.1:Ardwick-.1','ARDWICK',960,660,150);hand(t,'s4.1:Small','small places',960,930,120)});sc('s4.1:Mark-.3','s4.1:Gorton-.1','s4.1:Ardwick-.1');
shot('s4.2-.1',P.mcity1,...V.mcity1);
shot('s4.2:took-.4',P.mo_mci2,...V.mo_mci2,t=>{wht(t,'s4.2:took-.3','RÚBEN DIAS',960,1010,80);S(t,'s4.2:whole-.2','THE WHOLE CITY',960,850,150)});sc('s4.2:whole-.2');
shot('s4.3-.1',P.nich,...V.nich,t=>{blk(t,'s4.3:brand-.2','A NEW CLUB ?',470,900,130);wht(t,'s4.3:name-.4','A NEW NAME ?',1450,900,130)});sc('s4.3:brand-.2','s4.3:name-.4');
/* 16 Fulham */
club(5,16,P.church,"ST ANDREW'S",'FULHAM','s5.0:Saint/2-.1','FIRST NAME',...V.church);
shot(after(5,16,1.5),P.mo_ful1,...V.mo_ful1,t=>who(t,'ANTONEE ROBINSON'));
shot('s5.1:But-.1',P.ful2,...V.ful2);
shot('s5.2-.1',P.ful3,...V.ful3,t=>{blk(t,'s5.2+.1','1910',400,94,110);no(t,'s5.2:Fulham-.1','s5.2:Arsenal+.5','FULHAM ARSENAL',960,860,170)});sc('s5.2:Fulham-.1');nc('s5.2:Arsenal+.5');
shot('s5.3-.1',P.loftus,...V.loftus,t=>{blk(t,'s5.3:nineteen-.1','1987',400,94,110);no(t,'s5.3:Fulham-.1','s5.3:died-.1','FULHAM PARK RANGERS',960,860,160)});
shot('s5.3:new-.3',P.bush,...V.bush,t=>{blk(t,'s5.3:nineteen-.1','1987',400,94,110);no(t,'s5.3:Fulham-.1','s5.3:died-.1','FULHAM PARK RANGERS',960,860,160)});
shot('s5.3:fans-.1',P.mo_ful2,...V.mo_ful2,t=>{wht(t,'s5.3:fans-.1','ALEX IWOBI',960,1010,80);blk(t,'s5.3:nineteen-.1','1987',400,94,110);no(t,'s5.3:Fulham-.1','s5.3:died-.1','FULHAM PARK RANGERS',960,860,160)});sc('s5.3:Fulham-.1');nc('s5.3:died-.1');
/* 15 Liverpool */
club(6,15,P.mud,'THE MUDDY POOL','LIVERPOOL','s6.0:muddy-.2','WHAT IT MEANS',...V.mud);
shot(after(6,15,1.4),P.mo_liv1,...V.mo_liv1,t=>who(t,'VIRGIL VAN DIJK'));
shot('s6.2-.1',P.liv2,...V.liv2,t=>{blk(t,'s6.2:eighteen-.1','1892',400,94,110);no(t,'s6.2:Everton-.1','s6.2:not-.1','EVERTON',960,860,190)});
shot('s6.2:Everton-.4',P.livexc,...V.livexc,t=>{blk(t,'s6.2:eighteen-.1','1892',400,94,110);no(t,'s6.2:Everton-.1','s6.2:not-.1','EVERTON',960,860,190)});sc('s6.2:Everton-.1');nc('s6.2:not-.1');
shot('s6.2:So-.1',P.mo_liv3,...V.mo_liv3,t=>{wht(t,'s6.2:So','RYAN GRAVENBERCH',960,1010,80);S(t,'s6.2:whole-.2','LIVERPOOL',960,820,180)});sc('s6.2:whole-.2');
/* 14 Brentford */
club(7,14,P.ford,'RIVER CROSSING','BRENTFORD','s7.0:River-.1','WHAT IT MEANS',...V.ford);
shot(after(7,14,1.4),P.ford2,...V.ford2,t=>hand(t,'s7.1:shallow','a ford',1300,300,170));nc('s7.1:shallow');
shot('s7.1:river/2-.3',P.brent,...V.brent,t=>{blk(t,'s7.1:Brent/3-.1','BRENT',620,860,190);S(t,'s7.1:ford/3-.1','FORD',1280,860,190)});sc('s7.1:Brent/3-.1','s7.1:ford/3-.1');
shot('s7.2-.1',P.bre1,...V.bre1,t=>blk(t,'s7.2:nineteen-.1','1967',400,94,110));
shot('s7.2:Queens-.1',P.bre2,...V.bre2,t=>{no(t,'s7.2:Brentford-.1','s7.2:more-.1','BRENTFORD',960,860,190);hand(t,'s7.2:Them-.1','them again!',1000,280,160)});sc('s7.2:Brentford-.1');nc('s7.2:more-.1');
shot('s7.3-.1',P.bre3,...V.bre3,t=>{blk(t,'s7.3+.1','1968',400,94,110);no(t,'s7.3:Brentford-.1','s7.3:found-.1','BRENTFORD BOROUGH',960,860,160)});sc('s7.3:Brentford-.1');nc('s7.3:found-.1');
shot('s7.3:And/2-.1',P.mo_bre2,...V.mo_bre2,t=>{wht(t,'s7.3:And/2','KEVIN SCHADE',960,1010,80);S(t,'s7.3:still-.1','STILL BRENTFORD',960,820,170)});sc('s7.3:still-.1');
/* 13 Sunderland */
club(8,13,P.teachers,'THE TEACHERS','SUNDERLAND','s8.0:teachers-.2','FIRST NAME',...V.teachers);
shot(after(8,13,1.4),P.mo_sun1,...V.mo_sun1,t=>who(t,'GRANIT XHAKA'));
shot('s8.1:In/2-.1',P.sun1,...V.sun1,t=>no(t,'s8.1:cut-.2','s8.1:teachers/2-.1','AND TEACHERS',960,860,170));sc('s8.1:cut-.2');nc('s8.1:teachers/2-.1');
shot('s8.2-.1',P.sun2,...V.sun2,t=>S(t,'s8.2:land-.1','LAND SET APART',960,860,180));sc('s8.2:land-.1');
shot('s8.2:If-.1',P.mo_sun2,...V.mo_sun2,t=>{wht(t,'s8.2:If','BRIAN BROBBEY',960,1010,80);hand(t,'s8.2:cold-.1','a cold Tuesday night',960,860,140)});nc('s8.2:cold-.1');
/* 12 Bournemouth */
club(9,12,P.bou1,'BOSCOMBE','BOURNEMOUTH','s9.0:Boscombe-.1','FIRST NAME',...V.bou1);
shot('s9.1:exact-.4',P.bou2,...V.bou2,t=>{S(t,'s9.1:AFC-.1','AFC',500,860,220);hand(t,'s9.1:AFC/2-.1','= ?',1040,900,260)});CLUBAT.push([at('s9.1:exact-.4'),12]);sc('s9.1:AFC-.1');
shot('s9.2-.1',P.abc,...V.abc,t=>hand(t,'s9.2:nothing-.1','nothing!',960,600,260));nc('s9.2:nothing-.1');
{const L=[['s9.2:wanted-.1',['ARSENAL','ASTON VILLA','BOURNEMOUTH','BRENTFORD','BRIGHTON']],['s9.2:three-.1',['AFC BOURNEMOUTH','ARSENAL','ASTON VILLA','BRENTFORD','BRIGHTON'],['r']]];cue('flap',L[0][0],40);cue('flap',L[1][0],40);cue('bell','s9.3:top');
shot('s9.2:first-.6',P.bou3,...V.bou3,t=>{list(t,'s9.2:first-.6',L,{y:130});hand(t,'s9.3:single-.1','wins needed: 0',960,1000,130)},{dim:.35});
shot('s9.3-.1',P.mo_bou2,...V.mo_bou2,t=>{list(t,'s9.2:first-.6',L,{y:130});hand(t,'s9.3:single-.1','wins needed: 0',960,1000,130)},{dim:.35});}
/* 11 Manchester United */
club(10,11,P.railmen,'NEWTON HEATH','MANCHESTER UNITED','s10.0:Newton-.1','FIRST NAME',...V.railmen);
shot(after(10,11),P.mo_mun1,...V.mo_mun1,t=>who(t,'MATHEUS CUNHA'));
shot('s10.1:nineteen-.2',P.nh2,...V.nh2,t=>blk(t,'s10.1:nineteen-.1','1902',400,94,110,{end:99999}));
shot('s10.2-.1',P.central,...V.central,t=>{no(t,'s10.2:Central-.2','s10.2:Central+.35','CENTRAL',960,250,170);no(t,'s10.2:Celtic-.2','s10.2:Celtic+.35','CELTIC',960,540,170);S(t,'s10.2:United-.1','UNITED',960,850,200)});sc('s10.2:Central-.2','s10.2:Celtic-.2','s10.2:United-.1');nc('s10.2:Central+.35','s10.2:Celtic+.35');
shot('s10.2:A-.1',P.rocca,...V.rocca,t=>hand(t,'s10.2:his-.1','my idea!',960,260,170));nc('s10.2:his-.1');
shot('s10.3-.1',P.engine80,...V.engine80,t=>{wht(t,'s10.3:club-.1','THE CLUB SAYS',960,240,120);S(t,'s10.3:seventy-.5','1878',960,480,230)});sc('s10.3:club-.1','s10.3:seventy-.5');
shot('s10.3:But-.1',P.oldgame,...V.oldgame,t=>{blk(t,'s10.3:first-.1','FIRST KNOWN MATCH',960,120,110);S(t,'s10.3:November-.1','NOVEMBER 1880',1530,970,104)});sc('s10.3:first-.1','s10.3:November-.1');
shot('s10.3:One-.1',P.map81,...V.map81,t=>{print(P.plate80,960,440,1000,{r:'s10.3:One',t,rot:-3,asp:.6});wht(t,'s10.3:Saint-.2',"ST MARK'S: ONE WEEK EARLIER",960,910,120)},{dim:.35});pc('s10.3:One');sc('s10.3:Saint-.2');
CLUBAT.push([at('s10.4-.1'),0]);shot('s10.4-.1',P.mo_new2,...V.mo_new2,t=>{wht(t,'s10.4+.2','ANTHONY ELANGA',960,1010,80);S(t,'s10.4:ten-.1','10 CLUBS',520,850,140);wht(t,'s10.4:points-.2','YOUR POINTS ?',1330,850,140)});sc('s10.4:ten-.1','s10.4:points-.2');
/* 10 Everton */
club(11,10,P.boar,'WILD BOAR FARM','EVERTON','s11.0:Wild-.1','WHAT IT MEANS',...V.boar);
shot(after(11,10,1.0),P.mo_eve1,...V.mo_eve1,t=>{wht(t,-9,'JORDAN PICKFORD',960,1010,80);no(t,'s11.1:not-.1','s11.1:Everton/2+.3','IN EVERTON',960,820,170)});sc('s11.1:not-.1');nc('s11.1:Everton/2+.3');
shot('s11.1:hundred-.05',P.eve2,...V.eve2,t=>S(t,'s11.1:Walton-.1','WALTON',960,860,180));sc('s11.1:Walton-.1');
shot('s11.1:Now-.1',P.eve3,...V.eve3,t=>S(t,'s11.1:Vauxhall-.1','VAUXHALL',960,860,180));sc('s11.1:Vauxhall-.1');
shot('s11.2-.1',P.chile1,...V.chile1,t=>S(t,'s11.2:Chile-.1','EVERTON, CHILE',960,860,180));sc('s11.2:Chile-.1');
shot('s11.2:In/2-.1',P.ship,...V.ship,t=>blk(t,'s11.2:nineteen-.1','1909',400,94,110));cue('train','s11.2:In/2-.1');
shot('s11.2:some-.1',P.chile2,...V.chile2);
shot('s11.2:Most-.1',P.chile4,...V.chile4);
shot('s11.3-.1',P.chile3,...V.chile3,t=>hand(t,'s11.3:good-.1','good weather!',960,240,170));nc('s11.3:good-.1');
/* 9 Coventry */
club(12,9,P.singer1,'SINGERS','COVENTRY CITY','s12.0:Singers-.1','FIRST NAME',...V.singer1,{y:790});
shot(after(12,9),P.singer2,...V.singer2);
shot('s12.2-.1',P.fordh,...V.fordh,t=>blk(t,'s12.2:nineteen-.1','1981',400,94,110));
shot('s12.2:car-.3',P.talbot,...V.talbot,t=>{blk(t,'s12.2:nineteen-.1','1981',400,94,110);no(t,'s12.2:Coventry-.1','s12.3:no-.1','COVENTRY TALBOT',960,870,170)});sc('s12.2:Coventry-.1');nc('s12.3:no-.1');
shot('s12.3:So-.1',P.cov1,...V.cov1,t=>bigT(t,'s12.3:giant-.2'),{dim:.25});sc('s12.3:giant-.2');
/* 8 Aston Villa */
club(13,8,P.farm,'EAST FARM HOUSE','ASTON VILLA','s13.0:East-.1','WHAT IT MEANS',...V.farm);
shot(after(13,8,1.3),P.mo_vil2,...V.mo_vil2,t=>{wht(t,-9,'JOHN McGINN',960,1010,80);S(t,'s13.1:farm-.1','ASTON = EAST FARM',960,840,130)});sc('s13.1:farm-.1');
shot('s13.1:And-.1',P.villa,...V.villa,t=>S(t,'s13.1:house-.1','VILLA = HOUSE',960,870,160));sc('s13.1:house-.1');
shot('s13.2-.1',P.aston2,...V.aston2,t=>{const Q=[['s13.2:house-.1','THE HOUSE'],['s13.2:area-.1','THE AREA'],['s13.2:chapel-.1','THE CHAPEL'],['s13.2:football-.1','THE CLUB']];Q.forEach((q,j)=>{(j==3?sign:wht)(t,q[0],q[1],960,190+j*225,j==3?170:140);if(j)arrow(t,q[0],[960,190+j*225-140],[960,190+j*225-92],{h:0,w:12})})},{dim:.25});sc('s13.2:house-.1','s13.2:area-.1','s13.2:chapel-.1','s13.2:football-.1');
shot('s13.3-.1',P.aston3,...V.aston3,t=>S(t,'s13.3:European-.1','EUROPEAN CUP 1982',960,870,170));sc('s13.3:European-.1');
/* 7 Brighton */
club(14,7,P.sheep,"BEORHTHELM'S FARM",'BRIGHTON','s14.0:This-.1','WHAT IT MEANS',...V.sheep,{lab2:'BRIGHTON & HOVE ALBION'});
shot(after(14,7,2),P.bri1,...V.bri1,t=>S(t,'s14.1:farm-.1','THE FARM',960,870,170));sc('s14.1:farm-.1');
shot('s14.1:Hove/2-.1',P.hove,...V.hove,t=>S(t,'s14.1:next-.2','THE NEIGHBOURS',960,870,170));sc('s14.1:next-.2');
shot('s14.1:And/2-.1',P.cliffs,...V.cliffs,t=>S(t,'s14.1:Britain-.2','THE ISLAND',960,870,170));sc('s14.1:Britain-.2');
shot('s14.2-.1',P.britain,...V.britain);
shot('s14.3-.1',P.bri2,...V.bri2,t=>no(t,'s14.3:Brighton-.1','s14.3:gone-.1','BRIGHTON & HOVE UNITED',960,870,150));
shot('s14.3:In-.1',P.queens,...V.queens,t=>no(t,'s14.3:Brighton-.1','s14.3:gone-.1','BRIGHTON & HOVE UNITED',960,870,150));
shot('s14.3:Another-.1',P.mo_bri2,...V.mo_bri2,t=>{wht(t,'s14.3:Another','JACK HINSHELWOOD',960,1010,76);no(t,'s14.3:Brighton-.1','s14.3:gone-.1','BRIGHTON & HOVE UNITED',960,850,130)});sc('s14.3:Brighton-.1');nc('s14.3:gone-.1');
/* 6 Hull */
club(15,6,P.edward,"KING'S TOWN",'HULL CITY',"s15.0:King/2-.1",'WHAT IT MEANS',...V.edward);
shot(after(15,6,1.3),P.hul1,...V.hul1,t=>S(t,'s15.1:Kingston-.1','KINGSTON UPON HULL',960,870,160));sc('s15.1:Kingston-.1');
shot('s15.2-.1',P.hul2,...V.hul2,t=>letters(t,'s15.2:letters-.2','s15.2:A/4-.2','s15.2:O/2-.2','s15.2:There-.1'),{dim:.45});sc('s15.2:letters-.2');
shot('s15.2:Out-.1',P.mo_hul2,...V.mo_hul2,t=>{wht(t,'s15.2:Out','BROOKE NORTON-CUFFY',960,1010,80);S(t,'s15.2:ninety-.1','1 OF 92',960,800,210)});sc('s15.2:ninety-.1');
shot('s15.3-.1',P.tiger,...V.tiger,t=>{blk(t,'s15.3+.1','2013',400,94,110);wht(t,'s15.3:Hull-.1','HULL TIGERS',960,870,200)});sc('s15.3:Hull-.1');
shot('s15.4-.1',P.hul4,...V.hul4,t=>{hand(t,'s15.4:City-.1','City till we die',960,330,190);no(t,'s15.4:no-.4','s15.4:no','HULL TIGERS',960,760,190);blk(t,'s15.4:Twice-.1','TWICE',1480,960,120,{rot:-6})});sc('s15.4:no-.4','s15.4:Twice-.1');nc('s15.4:City-.1','s15.4:no');
/* 5 Chelsea */
club(16,5,P.chelsea1,'CHALK LANDING','CHELSEA','s16.0:Chalk-.1','WHAT IT MEANS',...V.chelsea1);
shot(after(16,5,1.3),P.che1,...V.che1,t=>no(t,'s16.1:not-.1','s16.1:Chelsea/2+.4','IN CHELSEA',960,870,170));sc('s16.1:not-.1');nc('s16.1:Chelsea/2+.4');
shot('s16.1:stadium-.2',P.che2,...V.che2,t=>S(t,'s16.1:Fulham-.1','IN FULHAM',960,870,180));sc('s16.1:Fulham-.1');
shot('s16.1:So-.1',P.lonmap,...V.lonmap,t=>S(t,'s16.1:name-.1','CHELSEA',960,870,190));sc('s16.1:name-.1');
shot('s16.2-.1',P.che3,...V.che3,t=>{wht(t,'s16.2:Kensington-.1','KENSINGTON FC',960,220,130,{end:'s16.2:Think'});wht(t,'s16.2:Stamford-.1','STAMFORD BRIDGE FC',960,450,130,{end:'s16.2:Think'});S(t,'s16.2:London-.1','LONDON FC',960,930,170)});sc('s16.2:Kensington-.1','s16.2:Stamford-.1','s16.2:London-.1');
shot('s16.2:The-.1',P.angry,...V.angry,t=>hand(t,'s16.2:angry-.1','still angry!',960,960,170));nc('s16.2:angry-.1');
/* 4 Nottingham Forest */
club(17,4,P.shinty,'SHINTY PLAYERS','NOTTINGHAM FOREST','s17.0:shinty-.2','WHO THEY WERE',...V.shinty);
shot(after(17,4),P.nfo1,...V.nfo1,t=>S(t,'s17.1:park-.1','THE FOREST',960,870,180));sc('s17.1:park-.1');
shot('s17.1:Long-.1',P.sherwood,...V.sherwood,t=>print(P.sherwood,960,530,600,{r:'s17.1:Long',t,rot:-2,v:[.5,.45,1],asp:1.35}),{dim:.45});pc('s17.1:Long');
shot('s17.1:Today-.1',P.nfo2,...V.nfo2);
shot('s17.1:And-.1',P.goose,...V.goose);
shot('s17.2-.1',P.nfo3,...V.nfo3,t=>S(t,'s17.2:City-.1','THE CITY GROUND',960,870,170));sc('s17.2:City-.1');
shot('s17.2:It-.1',P.nfo4,...V.nfo4,t=>{hand(t,'s17.2:not-.1','not in the city',960,250,160)});nc('s17.2:not-.1');
shot('s17.3-.1',P.nfo5,...V.nfo5,t=>{wht(t,'s17.3:Forest-.1','THE FOREST = A FIELD',960,150,140);wht(t,'s17.3:City-.1','THE CITY GROUND = NOT IN THE CITY',960,945,120)});sc('s17.3:Forest-.1','s17.3:City-.1');
/* 3 Arsenal */
club(18,3,P.dial,'DIAL SQUARE','ARSENAL','s18.0:Dial-.1','FIRST NAME, 1886',...V.dial);
shot(after(18,3,1.4),P.mo_ars1,...V.mo_ars1,t=>who(t,'BUKAYO SAKA'));
shot('s18.1:And-.1',P.ars2,...V.ars2,t=>S(t,'s18.1:Woolwich-.1','WOOLWICH',960,870,190));sc('s18.1:Woolwich-.1');
shot('s18.2-.1',P.ars3,...V.ars3,t=>blk(t,'s18.2:nineteen-.1','1913',400,94,110));
shot('s18.2:factory-.2',P.dialgate,...V.dialgate,t=>blk(t,'s18.2:nineteen-.1','1913',400,94,110));
shot('s18.2:There-.1',P.ars4,...V.ars4,t=>hand(t,'s18.2:never-.1','no arsenal here!',960,250,160));nc('s18.2:never-.1');
shot('s18.3-.1',P.tube0,...V.tube0,t=>blk(t,'s18.3:nineteen-.1','1932',400,94,110));cue('train','s18.3:underground-.3');
shot('s18.3:underground-.2',P.tube,...V.tube);
shot('s18.4-.1',P.gillespie,...V.gillespie,t=>S(t,'s18.4:Gillespie-.1','GILLESPIE ROAD',960,880,170));sc('s18.4:Gillespie-.1');
/* 2 Crystal Palace */
club(19,2,P.glazier,'THE GLAZIERS','CRYSTAL PALACE','s19.0:Glaziers-.1','OLD NICKNAME',...V.glazier);
shot(after(19,2),P.palace1,...V.palace1);
shot('s19.1:comedy-.3',P.palace2,...V.palace2,t=>{print(P.punch,520,560,600,{r:'s19.1:comedy-.2',t,rot:-4});hand(t,'s19.1:palace/2-.1','“a palace of crystal”',1310,560,110)},{dim:.2});pc('s19.1:comedy-.2');nc('s19.1:palace/2-.1');
shot('s19.2-.1',P.palace3,...V.palace3);
shot('s19.2:And/2-.1',P.palace4,...V.palace4);
shot('s19.3-.1',P.handel,...V.handel,t=>{wht(t,'s19.3:eighteen-.1','THE CLUB: 1861',480,900,118);blk(t,'s19.3:historians-.1','HISTORIANS: 1905 ?',1400,900,118)});sc('s19.3:eighteen-.1','s19.3:historians-.1');
shot('s19.4-.1',P.fire,...V.fire,t=>{print(P.cpold,960,560,900,{r:'s19.4-.1',t,rot:-2,v:[.5,.45,1],asp:.66});blk(t,'s19.4:nineteen-.1','1936',400,94,110)});
shot('s19.5-.1',P.ruins,...V.ruins,t=>{[['s19.5:nickname-.1','A NICKNAME'],['s19.5:building-.1','OF A BUILDING'],['s19.5:not-.3','THAT IS NOT THERE'],['s19.5:place-.1','IN ANOTHER PLACE']].forEach((q,j)=>(j==3?sign:wht)(t,q[0],q[1],1330,200+j*225,140))},{dim:.25});
shot('s19.5:not-.4',P.sphinx,...V.sphinx,t=>{[['s19.5:nickname-.1','A NICKNAME'],['s19.5:building-.1','OF A BUILDING'],['s19.5:not-.3','THAT IS NOT THERE'],['s19.5:place-.1','IN ANOTHER PLACE']].forEach((q,j)=>(j==3?sign:wht)(t,q[0],q[1],1330,200+j*225,140))},{dim:.1});sc('s19.5:nickname-.1','s19.5:building-.1','s19.5:not-.3','s19.5:place-.1');
/* 1 Tottenham */
club(20,1,P.knight,'HENRY PERCY','TOTTENHAM HOTSPUR','s20.0:Henry-.1','A MAN',...V.knight,{y:790});
shot(after(20,1),P.percy,...V.percy,t=>S(t,'s20.1:Hotspur/2-.1','HARRY HOTSPUR',960,880,170));sc('s20.1:Hotspur/2-.1');
shot('s20.1:In-.1',P.battle2,...V.battle2,t=>blk(t,'s20.1:In','1403',400,94,110));
shot('s20.1:Shakespeare-.1',P.shake,...V.shake);
shot('s20.2-.1',P.boys,...V.boys,t=>blk(t,'s20.2:Four+.1','1882',400,94,110));
shot('s20.2:knight-.2',P.alnwick,...V.alnwick);
shot('s20.2:So-.1',P.tot1,...V.tot1,t=>S(t,'s20.2:Hotspur-.1','HOTSPUR',960,870,200));sc('s20.2:Hotspur-.1');
shot('s20.3-.1',P.post,...V.post,t=>hand(t,'s20.3:wrong-.1','wrong club!',960,250,170));nc('s20.3:wrong-.1');
shot('s20.3:So-.1',P.tot2,...V.tot2,t=>{S(t,'s20.3:Tottenham-.1','TOTTENHAM',960,640,190);wht(t,'s20.3:So','HOTSPUR',960,890,170)});sc('s20.3:Tottenham-.1');
shot('s20.4-.1',P.spurs,...V.spurs);
shot('s20.4:That-.1',P.tot3,...V.tot3);
/* end */
CLUBAT.push([at('s21.0-.1'),0]);cue('clank','s21.0+.2');cue('flap','s21.0+.1',60);
shot('s21.0-.1',P.station2,...V.station2,t=>wall(t,'s21.0-.1','s21.0+.1'),{dim:.35});
shot('s21.0:Fifteen-.1',P.mo_mun2,...V.mo_mun2,t=>{wht(t,'s21.0:Fifteen','KOBBIE MAINOO',960,1010,80);S(t,'s21.0:Fifteen-.1','15 OR MORE',960,850,160)});sc('s21.0:Fifteen-.1');
shot('s21.0:Under-.1',P.sad,...V.sad,t=>wht(t,'s21.0:Under-.1','UNDER 5',960,900,170));sc('s21.0:Under-.1');
shot('s21.1-.1',P.mo_for2,...V.mo_for2,t=>{wall(t,'s20.3','s20.3:So');S(t,'s21.1:strangest-.2','WHICH IS THE STRANGEST ?',960,1018,70)},{dim:.35});sc('s21.1:strangest-.2');
{const r='s21.1:subscribe-.1',q='s21.1:Club-.15';cue('clank',r);cue('flap',r,17);cue('flap',q,17);cue('bell',at(q)+.8);
shot('s21.1:subscribe-.4',P.crowdD,...V.crowdD,t=>{board(t,{n:'1',t0:'s21.1:subscribe-.4',clue:'SUBSCRIBE',ca:r,name:'CLUBOPEDIA',rev:q,ask:99999,lab:'NEXT STOP',lab2:'SHARE IT WITH A FRIEND',y:360})});}
