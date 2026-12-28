// Manchester City: what happens when. q(scene, line, [[first word, picture, focus, labels, options], ..])
const mid=[.5,.5,1],DK={dim:.62},DRS={dim:.72,cut:1};
/* 1 opening */
q(1,0,[[0,'c_tr4',[.62,.3,1.05],[['second','SECOND PLACE']],{g:t=>board(t,34,34,'s1.0','s1.0+1',420,270)}]]);
q(1,1,[[0,'x_empty',mid,[['away','NOW TAKE AWAY 60','n']],{g:t=>board(t,34,-26,'s1.1:sixty-.1','s1.1:twenty+.2',960,440,1.35)}]]);
q(1,2,[[0,'c_st1',mid,[],{dim:.55,g:t=>ladder(t,'s1.2','s1.2:only+.2')}],['They','c_fu2',[.5,.75,1.25],[['nine','9 WINS|JUST TO GET|ABOVE ZERO']]]]);
q(1,3,[[0,'x_game',mid,[['not','NOT A GAME','n']]],['Money','x_calc1',mid,[['possible','POSSIBLE']]],['next','x_cal',[.5,.4,1],[['January','JANUARY']]]]);
q(1,4,[[0,'x_bk1',mid,[]],['nine','x_pages',mid,[['nine','958 PAGES']]],['We','x_gl',mid,[['matter','THE PAGES THAT MATTER','n']]]]);
q(1,5,[[0,'c_jus',[.5,.4,1],[['judges','WHAT THE JUDGES SAY','n']]],['What/2','c_st3',mid,[['answer','WHAT CITY ANSWER','s']]],['What/3','c_ha2',[.5,.3,1.3],[['Haaland','ERLING|HAALAND']]],['why','c_br1',[.5,.35,1.1],[['United','AND UNITED ?','r']]]]);
/* 2 the lemonade stand */
q(2,0,[[0,'x_lem4',[.5,.5,1.1],[['easy','AN EASY|EXAMPLE']]],['You','c_ls1',mid,[]],['Nobody','c_ls5',mid,[['Nobody','0 CUSTOMERS','n']]]]);
q(2,1,[[0,'x_unc1',[.5,.3,1],[['rich','A RICH UNCLE']]],['Every','x_wal',mid,[['own','HIS OWN MONEY','n']]],['book','x_wr1',mid,[['great','A GREAT DAY !'],]]]);
q(2,2,[[0,'x_ball2',mid,[]],['club','x_calc2',mid,[['much','SPEND = EARN']]],['present','x_boss',mid,[['present','A PRESENT|DOES NOT|COUNT','n']]]]);
q(2,3,[[0,'x_room',mid,[['Three','3 INDEPENDENT JUDGES','n']]],['they','c_st2',mid,[['exactly','THEY SAY: CITY DID THIS']]],['nine','c_mi1',[.4,.4,1],[['nine','9 SEASONS: 2009 TO 2018','s']]]]);
q(2,4,[[0,'c_ad1',mid,[],{page:{h:'MONEY FROM SPONSORS',rows:[['nine','City wrote down','£950M'],['nineteen-.3','Really from sponsors','£119M',1]]}}],['judges','x_dune',mid,[],{keep:1,page:{h:'MONEY FROM SPONSORS',rows:[['nine','City wrote down','£950M'],['nineteen-.3','Really from sponsors','£119M',1]]}}]]);
q(2,5,[[0,'c_ad3',mid,[],{keep:1,page:{h:'MONEY FROM SPONSORS',rows:[['s2.4','City wrote down','£950M'],['s2.4','Really from sponsors','£119M',1]],big:['eight','£830M','FROM THE OWNER’S COMPANY']}}],['So','x_coin1',mid,[],{dim:.45,g:t=>coins(t,'s2.5:customer-.15','s2.5:every','1 CUSTOMER','7 FROM THE UNCLE')}]]);
q(2,6,[[0,'c_ls6',mid,[]],['one','x_mum',[.5,.45,1],[['mum','MY BEST CUSTOMER']]]]);
q(2,7,[[0,'x_lock',mid,[]],['twenty','x_hack',mid,[['hacked','2017: HACKED','r']]],['One','x_news2',mid,[['printed','2018: IN PRINT']]]]);
q(2,8,[[0,'x_clock2',mid,[['four','4 YEARS OF QUESTIONS','n']]],['Then','x_room2',mid,[['Forty','42 DAYS OF HEARING']]],['needed','x_law',mid,[['two','ALMOST 2 YEARS OF WRITING','n']]]]);
q(2,9,[[0,'x_hw1',mid,[]],['But','x_book1',mid,[['nine','958 PAGES|LATE']]]]);
/* 3 pages from the book */
q(3,0,[[0,'x_bk3',mid,[]],['Page','c_sb1',mid,[],{page:{p:'17',h:'THE BIGGEST LOSS IN ONE SEASON',rows:[['Chelsea','Chelsea','−£140M',1]]}}]]);
q(3,1,[[0,'x_worry',mid,[['afraid','CITY WERE AFRAID','n']]],['without','x_rain',mid,[['would','THEY WOULD HAVE BROKEN IT']]]]);
const E1=[['s3.2:airline','The airline','ETIHAD'],['s3.3:sixty','The contract','£65M'],['s3.3:Minus','From the airline','−£8M',1]];
q(3,2,[[0,'c_et1',mid,[],{page:{p:'503',h:'THE SHIRT SPONSOR',rows:E1}}]]);
q(3,3,[[0,'c_et2',mid,[],{keep:1,page:{p:'503',h:'THE SHIRT SPONSOR',rows:E1}}],['email','x_type',mid,[],{keep:1,page:{p:'503',h:'THE SHIRT SPONSOR',rows:E1}}]]);
const E2=[['s3.4:Roberto','Manager of City','2009-13'],['s3.5:second','A second contract',''],['s3.5:four','The work, a year','4 DAYS'],['s3.5:one','The pay, a year','£1.75M',1]];
q(3,4,[[0,'c_mi3',[.42,.4,1.05],[['Roberto','ROBERTO MANCINI']],{page:{p:'543',h:'THE MANAGER',rows:E2}}],['won','c_mi5',[.45,.5,1],[['twenty','2012: CHAMPIONS','s']],{keep:1,page:{p:'543',h:'THE MANAGER',rows:E2}}]]);
q(3,5,[[0,'x_pl1',mid,[],{keep:1,page:{p:'543',h:'THE MANAGER',rows:E2}}],['pay','x_beach',mid,[],{keep:1,page:{p:'543',h:'THE MANAGER',rows:E2}}]]);
q(3,6,[[0,'c_mi2',[.5,.3,1.25],[['basic','MORE THAN|HIS BASIC PAY']]],['judges','x_sig2',mid,[['bill','CITY’S BILL, SAY THE JUDGES','n']]]]);
q(3,7,[[0,'x_lun2',mid,[['four','£437,500 A DAY']]],['lunch','x_lun1',mid,[['included','LUNCH|INCLUDED ?','n']]]]);
q(3,8,[[0,'c_wi2',mid,[],{page:{p:'488',h:'MAY 2013',rows:[['Wigan-.3','Cup final','WIGAN 1-0',1],['sacked-.2','Three days later','SACKED']]}}],['Three','c_mi4',[.5,.3,1],[],{keep:1,page:{p:'488',h:'MAY 2013',rows:[['Wigan-.3','Cup final','WIGAN 1-0',1],['sacked-.2','Three days later','SACKED']]}}]]);
q(3,9,[[0,'x_fall',mid,[['nearly','£9.9 MILLION SHORT','r']]],['With','x_clock3',mid,[['one','1 WEEK LEFT']]]]);
q(3,10,[[0,'x_wr2',mid,[['bigger','BIGGER CONTRACTS'],]],['judges','x_chair',mid,[['nobody','NOBODY|ASKED THE|SPONSORS','n']]]]);
q(3,11,[[0,'x_mail1',mid,[['Can','CAN WE DO THAT ?','w']]],['board','x_unc3',mid,[],{dim:.35,g:t=>mail(t,'s3.11:Of-.1','FROM A BOARD MEMBER, JUNE 2013','Of course - we can|do what we want',230,300,1460,{z:112})}]]);
q(3,12,[[0,'x_laugh',mid,[['sarcasm','ONLY A JOKE ?']]],['judges/2','x_think',[.5,.35,1],[['laugh','NOT FUNNY','n']]]]);
/* 4 the other side */
q(4,0,[[0,'x_king',mid,[['stop','STOP','r']]],['another','c_li3',[.5,.4,1],[['side','THE OTHER|SIDE','s']]]]);
q(4,1,[[0,'c_wo4',mid,[['nothing','CITY: WE DID NOTHING WRONG','s']]],['extra','c_ad4',mid,[['government','HELP FROM THE|GOVERNMENT','s']]],['Not','x_unc2',mid,[['Not','NOT FROM THE OWNER','s']]]]);
q(4,2,[[0,'c_jus2',[.5,.4,1],[['believe','THE JUDGES:|NO','n']]],['City','x_paper',mid,[['unsafe','CITY: THE JUDGMENT IS UNSAFE','s']]]]);
q(4,3,[[0,'c_tr6',[.5,.4,1],[]],['twenty','c_ue1',mid,[['threw','2020: OUT FOR 2 YEARS','r']]],['highest','c_cas',mid,[['cancelled','CANCELLED']]]]);
q(4,4,[[0,'c_rcj',mid,[['appealed','CITY|APPEALED','s']]],['three','x_meet2',mid,[['three','3 NEW JUDGES','n']]],['That','x_stair',mid,[['twentieth','ABOUT|20 JANUARY']]]]);
q(4,5,[[0,'c_tr5',mid,[['players','THESE PLAYERS: NOTHING TO DO WITH IT']]],['When','c_molde2',[.4,.45,1.1],[['seventeen','ERLING HAALAND, 17','s']]],['played','c_molde3',[.45,.5,1],[['Norway','MOLDE, NORWAY','s']]]]);
/* 5 three doors */
q(5,0,[[0,'x_doors',mid,[]],['three','x_flood',mid,[],{bg:1,g:t=>doors(t,'s5.0:three-.1')}]]);
q(5,1,[[0,'c_li1',[.5,.45,1],[['subscribe','SUBSCRIBE|IT IS FREE','r']]],['There','x_shake',mid,[['second','NO SECOND CONTRACT']]]]);
q(5,2,[[0,'x_flood',mid,[],{bg:1,g:t=>doors(t,'s5.2-3',1,'s5.2:City-.1')}],['Then','c_fu1',mid,[['fall','THE BIG CHARGES FALL','s']]],['half','x_walk',mid,[['sorry','SORRY !']]]]);
q(5,3,[[0,'x_flood',mid,[],{bg:1,g:t=>doors(t,'s5.3-3',2,'s5.3:City-.1')}],['But','x_news3',mid,[['Kieran','KIERAN MAGUIRE, MONEY EXPERT','w']]],['large','x_aer',mid,[['certain','POINTS: ALMOST CERTAIN']]]]);
q(5,4,[[0,'x_flood',mid,[],{bg:1,g:t=>doors(t,'s5.4-3',3,'s5.4:door-.1')}],['How','x_corner',mid,[['many','HOW MANY ?']]]]);
q(5,5,[[0,'c_ev2',mid,[['Minus','EVERTON: −6','r']]],['Nottingham','c_fo1',mid,[['four','FOREST: −4','r']]],['Both','c_ev3',mid,[['one','ONE BAD PERIOD','n']]]]);
q(5,6,[[0,'x_news1',mid,[['same','THE BBC DID THE SUM','n']]],['Minus','c_bu1',mid,[],{dim:.78,g:t=>minus(t,[['s5.6:Minus-.2','EVERTON',6,'#8fa3c8'],['s5.6:Minus-.05','FOREST',4,'#8fa3c8'],['s5.6:seventy-.2','CITY',77],['s5.6:forty-.3','CITY, SOFT SUM',42]])}]]);
q(5,7,[[0,'x_chess',mid,[['fifty','MAGUIRE: 50 TO 60','r']]],['university','x_book2',mid,[['university','UNIVERSITY OF READING','n']]],['hundred','x_game2',mid,[['thousand','100,000 SEASONS']]]]);
q(5,8,[[0,'c_wo2',mid,[['thirty','−30: MIDDLE OF THE TABLE','s']]],['Minus/2','x_down1',mid,[['fifty','−50: VERY LIKELY DOWN','r']]],['Minus/3','x_leave2',mid,[['sixty','−60: DOWN, 99 OF 100','r']]]]);
q(5,9,[[0,'x_light',mid,[['thrown','OUT OF THE LEAGUE ?','r']]],['But','x_road',mid,[['tomorrow','NOT TOMORROW','n']]],['First','x_bk2',mid,[],{dim:.5,g:t=>[['First','1. THE APPEAL','y'],['new','2. A NEW HEARING','w'],['lawyers','3. LAWYERS. AGAIN.','n']].forEach(([w,s,k],i)=>sign(t,'s5.9:'+w+'-.1',s,960,290+i*230,140,{k}))}]]);
q(5,10,[[0,'c_ha4',[.5,.3,1.2],[['striker','STRIKER ?']]],['It','x_phone1',mid,[['lawyer','LAWYER !','n']]]]);
/* 6 who smiles */
q(6,0,[[0,'c_sk1',[.5,.28,1.3],[['smiles','WHO|SMILES ?']]],['same','c_vd1',[.5,.4,1],[['answer','THE COMPUTER KNOWS','n']]]]);
q(6,1,[[0,'c_ars',mid,[['Arsenal','ARSENAL: CHAMPIONS AGAIN ?','r']]],['sixty','c_od1',[.5,.25,1],[],{full:1,dim:.6,g:t=>pct(t,'ARSENAL WIN THE LEAGUE',67,83,'s6.1:sixty-.1','s6.1:eighty-.15')}]]);
q(6,2,[[0,'c_mit',[.5,.4,1],[['Brighton','BRIGHTON: KAORU MITOMA','s']]],['thirty','c_bal',mid,[],{dim:.6,g:t=>pct(t,'BRIGHTON: CHAMPIONS LEAGUE',31,46,'s6.2:thirty-.1','s6.2:forty-.15')}],['Little','c_hz1',[.5,.3,1.1],[['Little','LITTLE|BRIGHTON']]]]);
q(6,3,[[0,'c_br2',[.5,.35,1.05],[['United','MANCHESTER UNITED','r']]],['danger','c_fu3',mid,[],{dim:.68,g:t=>pct(t,'UNITED GO DOWN',42,27,'s6.3:forty-.1','s6.3:twenty-.15')}]]);
q(6,4,[[0,'c_tr2',[.45,.35,1],[['save','CITY SAVE UNITED ?']]],['What','x_horse',mid,[['neighbours','GOOD NEIGHBOURS']]]]);
q(6,5,[[0,'c_wz1',[.5,.4,1],[['Liverpool','ARSENAL + LIVERPOOL','r']]],['United','c_lwb',[.5,.3,1.15],[['United','+ UNITED|+ TOTTENHAM','n']]],['letters','x_env',mid,[['letters','4 LETTERS']]],['they','x_coin3',mid,[['money','MONEY, PLEASE']]]]);
q(6,6,[[0,'c_kom',mid,[]],['Twenty/1','x_fire',mid,[],{g:t=>[['Twenty/1','2012'],['fourteen-.45','2014'],['eighteen-.45','2018']].forEach(([w,s],i)=>sign(t,'s6.6:'+w,s,430+i*530,540,210,{k:'s',rot:[-3,2,-2][i]}))}],['Nobody','c_pa5',mid,[['decided','NOTHING IS DECIDED','n']]],['For','c_agu',[.5,.3,1],[['counts','IT STILL|COUNTS']]]]);
/* 7 the manager and the football */
q(7,0,[[0,'c_wo3',mid,[]],['one','c_ma3',[.55,.3,1.15],[['Enzo','ENZO|MARESCA']]]]);
q(7,1,[[0,'c_pe2',[.62,.68,1.12],[['Pep','PEP GUARDIOLA: 10 YEARS','s']]],['singing','x_kar3',[.5,.72,1.15],[['karaoke','KARAOKE']]],['right','x_kar2',mid,[['real','THE REAL SINGER','n']]]]);
q(7,2,[[0,'c_ma1',[.5,.35,1],[]],['one','c_so1',[.5,.35,1],[['Socrates','SOCRATES','n']]],['only','c_so2',[.5,.35,1],[['only','“I KNOW THAT|I KNOW NOTHING”','w']]]]);
q(7,3,[[0,'x_meet',mid,[['happy','HAPPY LAWYERS']]]]);
const FM=[[300,250],[300,540],[300,830],[600,400],[600,680],[1050,120],[1090,330],[1120,540],[1090,750],[1050,960]];
const form=t=>{pitch(t);man(130,540,'#e0a100','');FM.forEach(([x,y],i)=>{const w=i<3?'s7.4:Three-.1':i<5?'s7.4:two-.1':'s7.4:five-.1',u=out((t-at(w)-(i%5)*.07)/.4);if(u>0)man(mix(130,x,u),mix(540,y,u),SKY,'',46)});[['Three','3',300],['two','2',600],['five','5',1090]].forEach(([w,s,x])=>{const u=back((t-at('s7.4:'+w))/.3);if(u>0){X.save();X.translate(x+(s=='5'?230:0),s=='5'?540:s=='2'?540:120);X.scale(u,u);txt(s,0,60,170,YL);X.restore()}})};
q(7,4,[[0,'c_ma4',[.45,.3,1.1],[['how','HOW DO|THEY PLAY ?','n']]],['With','c_pe3',[.6,.45,1],[['Guardiola','ALMOST LIKE GUARDIOLA','s']]],['Three','x_empty',mid,[],{g:form}]]);
const OP=[[1150,220],[1230,470],[1180,760],[820,330],[860,640],[640,880]];
const opp=(i,t)=>[OP[i][0]+Math.sin(t*1.3+i*2)*90,OP[i][1]+Math.cos(t*1.1+i*1.7)*70];
const zone=t=>{pitch(t);const u=out((t-at("s7.5:Guardiola-.1"))/.5);X.fillStyle=`rgba(121,191,232,${.32*u})`;rr(420,150,620,780,30);X.fill();X.strokeStyle=SKY;X.lineWidth=8;X.setLineDash([26,18]);rr(420,150,620,780,30);X.stroke();X.setLineDash([]);OP.forEach((o,i)=>man(...opp(i,t),RED,''));[[540,260],[540,540],[540,820],[920,260],[920,540],[920,820]].forEach(p=>man(...p,SKY,'',42))};
const mark=t=>{pitch(t);const a=at('s7.5:Maresca-.1');OP.forEach((o,i)=>{const p=opp(i,t),b=opp(i,t-.35),u=out((t-a-.1*i)/.6),s=[[540,260],[540,540],[540,820],[920,260],[920,540],[920,820]][[3,4,5,0,1,2][i]],x=mix(s[0],b[0]-78,u),y=mix(s[1],b[1]+18,u);X.strokeStyle='rgba(255,238,0,.9)';X.lineWidth=8;X.beginPath();X.moveTo(x,y);X.lineTo(...p);X.stroke();man(...p,RED,'');man(x,y,SKY,'',42)})};
q(7,5,[[0,'c_ps4',mid,[['new','THIS IS NEW']]],['Guardiola','c_ps1',mid,[['space','GUARDIOLA: A SPACE','s']],{g:zone}],['Maresca','c_ps1',mid,[['man','MARESCA: A MAN']],{g:mark}]]);
q(7,6,[[0,'x_bro',mid,[['little','WAIT FOR ME !']]]]);
const hole=t=>{pitch(t);const a=at('s7.7:loses-.1'),u=io((t-a)/2.2);OP.forEach((o,i)=>{const p=i==1?[mix(1230,360,u),mix(470,540,u)]:opp(i,t);const b=i==1?[mix(1150,1010,u),mix(490,610,u)]:[p[0]-78,p[1]+18];if(i!=1||u<.12){X.strokeStyle='rgba(255,238,0,.9)';X.lineWidth=8;X.beginPath();X.moveTo(...b);X.lineTo(...p);X.stroke()}man(...p,RED,'');man(...b,SKY,'',42)});man(120,540,'#e0a100','')};
q(7,7,[[0,'c_gu2',mid,[['brave','BRAVE']]],['if','c_ps1',mid,[['open','OPEN !','r']],{g:hole}],['Barcelona','c_ya1',[.5,.28,1.25],[['two','BARCELONA 2|CITY 1','r']]]]);
q(7,8,[[0,'c_pa4',mid,[]],['seven','c_ps3',mid,[],{dim:.66,g:t=>{sign(t,'s7.8:seven-.05','7 MATCHES, 7 WINS',960,170,110);boxes(t,'s7.8:seven/2-.1','WWWWWWW',370,.1);sign(t,'s7.8:ten-.05','10 MATCHES, 3 WINS',960,640,110,{k:'n'});boxes(t,'s7.8:three-.1','WWWNNNNNNN',840,.07)}}]]);
q(7,9,[[0,'c_ps5',mid,[['front','IN FRONT, 3 TIMES','s']]],['threw','c_ps7',mid,[['six','6 POINTS LOST','r']]],['about','c_do1',[.5,.3,1.2],[['Donnarumma','GIANLUIGI|DONNARUMMA']]],['we','c_ma2',[.5,.3,1.15],[['silly','“SILLY GOALS”','w']]]]);
q(7,10,[[0,'c_tr1',[.4,.35,1],[]],['Erling','c_tr3',[.42,.4,1.05],[['Erling','ERLING HAALAND']]],['Sixteen','c_ha8',[.5,.3,1.1],[['Sixteen','16 GOALS|17 MATCHES']]],['On','c_ha6',[.5,.35,1],[['seventh','7 MATCHES|IN A ROW']]]]);
/* 8 January */
q(8,0,[[0,'x_pl3',mid,[['January','JANUARY']]],['nobody','c_pa2',mid,[['division','WHICH DIVISION ?','n']]]]);
q(8,1,[[0,'c_en1',[.45,.28,1.2],[['Enzo','ENZO|FERNÁNDEZ','s'],]],['Elliot','c_an1',[.5,.3,1.35],[['Elliot','ELLIOT|ANDERSON','s']]],['January','c_ma5',[.5,.4,1],[['no','NO PLAN,|SAYS MARESCA','n']]]]);
q(8,2,[[0,'x_read',[.5,.35,1],[['else','THE PAPERS|SAY MORE','w']]],['write','c_ka2',mid,[['right','A RIGHT-BACK','n']]],['Michael','c_ka1',[.5,.2,1.4],[['Michael','MICHAEL|KAYODE']]],['But','x_office',mid,[['rumour','A RUMOUR, NOT A FACT','r']]]]);
q(8,3,[[0,'c_ha7',[.5,.3,1.2],[['biggest','THE BIGGEST|RUMOUR','r']]],['Spanish','c_cn1',mid,[['talked','SPANISH PAPERS SAY','w']]],['about','c_ya2',[.5,.3,1.2],[['summer','BARCELONA|IN SUMMER ?']]]]);
q(8,4,[[0,'c_ha5',[.62,.4,1.1],[['twenty','CONTRACT UNTIL 2034','s']]],['another','c_kam',[.5,.3,1.2],[['cannot','“WE CANNOT|PAY THAT”','w']]],['So','c_ha3',[.5,.25,1.3],[['stays','HE STAYS|FOR NOW']]]]);
q(8,5,[[0,'c_ha1',[.45,.25,1.1],[['second','HAALAND IN|DIVISION TWO ?']]],['goalkeepers','x_sad2',mid,[['rumour','I WANT TO LEAVE, TOO','n']]]]);
/* 9 the end */
q(9,0,[[0,'c_wo1',mid,[['believe','WHAT I|BELIEVE','n']]],['Two','c_ha11',[.45,.4,1],[['true','BOTH ARE TRUE']]]]);
q(9,1,[[0,'x_books',mid,[['clear','1. THE JUDGES WERE CLEAR','n']]],['And/2','c_ch2',mid,[['players','RAYAN CHERKI','s']]],['can','c_dk2',mid,[['really','2. THEY CAN REALLY PLAY']]]]);
q(9,2,[[0,'x_door2',mid,[['twentieth','ABOUT 20 JANUARY']]],['Then','x_flood',mid,[],{bg:1,g:t=>doors(t,'s9.2:Then-.1')}]]);
q(9,3,[[0,'c_ps2',mid,[],{dim:.4,g:t=>{sign(t,'s9.3:fair-.1','WHAT IS FAIR ?',960,200,150,{k:'n'});[['Zero','0'],['Forty','−42'],['Sixty','−60'],['out','OUT']].forEach(([w,s],i)=>sign(t,'s9.3:'+w+'-.05',s,330+i*420,560,190,{rot:[-3,2,-2,3][i],k:i==3?'r':'y'}))}}],['Write','c_ps6',mid,[['number','WRITE ONE NUMBER'],]]]);
q(9,4,[[0,'c_ps8',mid,[['Subscribe','SUBSCRIBE','r']]],['send','c_dk1',[.45,.4,1],[['friend','SEND IT TO A CITY FRIEND']]],['Be','c_an3',[.5,.3,1.2],[['kind','BE KIND','s']]]]);
q(9,5,[[0,'x_hw2',mid,[['nine','957 PAGES TO GO']]]]);
