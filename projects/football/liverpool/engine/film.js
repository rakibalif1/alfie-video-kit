// Liverpool, the most expensive kitchen in England: what happens when. q(scene, line, [[first word, picture, focus, labels, options], ..])
const mid=[.5,.5,1],LR='#d0162d',BL='#7fb6e6';
const three=(t,p,L)=>{[['isak1',340,[.5,.2,1.5]],['wirtz4',960,[.5,.25,1.25]],['barc2',1580,[.5,.22,1.35]]].forEach(([n,x,v],i)=>{print(n,x,415,530,{t,asp:1.15,v,rot:[-2,1,2][i]});if(L)sign(t,L[i][0],L[i][1],x,790,92)});if(p)sign(t,p,'£331 MILLION',960,945,150,{k:'n'})};
/* 1 opening */
q(1,0,[[0,'isak1',mid,[],{bg:1,g:t=>{three(t,'s1.0:Three/2-.1');sign(t,-1,'3 FOOTBALLERS',960,945,130,{end:'s1.0:Three/2-.1'})}}]]);
q(1,1,[[0,'anf2',mid,[['17','17 MATCHES','w'],['eleven','11 GOALS TOGETHER','n']],{dim:.35,g:t=>balls(t,'s1.1:eleven-.2','s1.1:goals+.2',11,11,310,420,130,54)}]]);
q(1,2,[[0,'isak4',[.5,.35,1.1],[['thirty','1 GOAL = £30 MILLION']]]]);
q(1,3,[[0,'k_kit3',mid,[]],['cook','k_br',mid,[['dinner','DINNER IS READY','w']]]]);
q(1,4,[[0,'isak1',mid,[],{bg:1,g:t=>three(t,0,[['s1.4+.05','ISAK'],['s1.4:Florian-.05','WIRTZ'],['s1.4:Bradley-.05','BARCOLA']])}],['They','anf7',mid,[['Liverpool','LIVERPOOL','n']]]]);
q(1,5,[[0,'szo2',[.6,.35,1.15],[['Boxing','BOXING DAY 2026','w']]],['24','hul1',mid,[],{dim:.45,g:t=>hbars(t,'LEAGUE GOALS, 17 MATCHES',[['s1.5:24-.2','LIVERPOOL',24,'24',LR],['s1.5:Hull-.1','HULL CITY',23,'23','#f59a23']],26)}]]);
q(1,6,[[0,'hul4',[.6,.35,1.1],[['second','HULL: SECOND DIVISION','s']]],['In','hul3',[.35,.35,1.1],[['seventeen','17 NEW PLAYERS','w']]],['All','hul5',[.55,.4,1.1],[['less','LESS THAN HALF THE MONEY']]]]);
q(1,7,[[0,'anf6',mid,[['wrong','WHAT IS WRONG ?','r']]],['One','k_cook',mid,[],{bg:1,g:t=>{pot(t,960,430,1.35,{q:t>at('s1.7:missing')-.1?'?':0});sign(t,'s1.7:missing','1 INGREDIENT IS MISSING',960,985,112)}}],['And','isak3',[.55,.4,1.1],[['striker','NOT A STRIKER','n']]]]);
/* 2 the rule */
q(2,0,[[0,'k_kit',mid,[['most','THE MOST EXPENSIVE KITCHEN']]]]);
q(2,1,[[0,'liv2',mid,[['Liverpool','LIVERPOOL','n']]],['It','sco1',[.5,.5,1.1],[['scouse','SCOUSE']]],['meat','k_meat2',mid,[['meat','MEAT','n']]],['potatoes','k_pot',mid,[['potatoes','POTATOES','w']]],['carrots','k_car2',mid,[['carrots','CARROTS']]],['onions','k_oni',mid,[['onions','ONIONS','w']]],['Cheap','k_pots',mid,[['Cheap','CHEAP AND VERY GOOD','s']]]]);
q(2,2,[[0,'fin2',mid,[['Scousers','SCOUSERS !','n']]]]);
q(2,3,[[0,'fin3',mid,[['lucky','LUCKY !']]],['could','k_cab',mid,[['boiled','BOILED CABBAGE','w']]]]);
q(2,4,[[0,'k_stew',mid,[['rule','THE RULE']]],['Nobody','k_but',mid,[['cost','NOT: WHAT DID IT COST ?','r']]],['You','k_spoon3',mid,[['missing','WHAT IS MISSING ?']]]]);
q(2,5,[[0,'car4',mid,[['forgot','FORGOTTEN ONCE','r']]],['Then','cups',mid,[['won','AND THEN: EVERYTHING']]],['I','k_tas',mid,[['both','BOTH STORIES','w']]]]);
/* 3 the cheap shopping */
q(3,0,[[0,'k_mar2',mid,[['cheap','CHEAP SHOPPING'],['1971','1971','n']]],['Liverpool','glan1',[.5,.55,1.1],[['Scunthorpe','SCUNTHORPE|(TODAY)','s'],['fourth','FOURTH|DIVISION','w']]],['Kevin','kee1',[.38,.45,1.15],[['Kevin','KEVIN KEEGAN'],['33','£33,000','n']]]]);
q(3,1,[[0,'anf3',mid,[['three','3 LEAGUE TITLES']]],['And','kee2',mid,[['European','AND THE EUROPEAN CUP','n']]]]);
const KG=t=>{const u=cl((t-at('s3.2:you')+.1)/1.5),n=Math.ceil(u*66);X.save();for(let i=0;i<n;i++){const x=(i%11)*175-2,y=Math.floor(i/11)*180;X.save();X.translate(x,y);X.beginPath();X.rect(3,3,169,174);X.clip();photo('kee1',[.27,.33,3.2],{w:172,h:177});X.restore()}X.restore()};
q(3,2,[[0,'isak5',[.3,.4,1.15],[['Isak','ISAK: £125 MILLION','n']]],['you','kee1',mid,[['Keegans','3,787 KEEGANS']],{bg:1,g:KG}],['But','bus2',mid,[['full','FULL !','r']]]]);
const R1={n:'1977',h:'Liverpool without Keegan',rows:[['s3.3:Now','Missing','A STAR'],['s3.3:man','Bought','DALGLISH'],['s3.3:440','Price','£440,000',1]],big:['s3.3:fits+.3','IT FITS','#1c7a4d']};
q(3,3,[[0,'kee5',[.5,.4,1],[['leaves','TO|GERMANY','w'],['hole','A HOLE !','r']],{nm:'KEVIN KEEGAN'}],['And','dal1',[.33,.4,1.25],[['Kenny','KENNY DALGLISH']],{page:R1}]]);
q(3,4,[[0,'dal4',[.5,.3,1.05],[['Six','6 LEAGUE|TITLES'],['Three','3 EUROPEAN|CUPS','n']],{nm:'KENNY DALGLISH'}]]);
q(3,5,[[0,'k_meat',mid,[['fine','EXPENSIVE IS FINE']]],['if','dal7',mid,[['fills','IF IT FILLS THE HOLE','w']]]]);
/* 4 the bad shopping */
const CLK=(t,x,y,r,h0,m0,v)=>{X.save();X.translate(x,y);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=40;X.fillStyle='#fdfbf2';X.beginPath();X.arc(0,0,r,0,7);X.fill();X.shadowColor='transparent';X.strokeStyle=LR;X.lineWidth=r*.09;X.stroke();X.fillStyle=INK;for(let i=0;i<12;i++){X.save();X.rotate(i*Math.PI/6);X.fillRect(-r*.02,-r*.86,r*.04,r*(i%3?.09:.17));X.restore()}const m=m0+v,h=h0+m/60;for(const[a,l,w,c]of[[h/12,.5,.06,INK],[m/60,.74,.04,INK],[(t%60)/60*1,.8,.018,LR]]){X.save();X.rotate(a*Math.PI*2);X.fillStyle=c;X.fillRect(-r*w/2,-r*l,r*w,r*l*1.12);X.restore()}X.beginPath();X.arc(0,0,r*.05,0,7);X.fill();X.restore()};
q(4,0,[[0,'tesco',mid,[['bad','THE BAD SHOPPING','r'],['31st','31 JANUARY 2011','w']]],['The/5','k_closed',mid,[['close','11 PM: CLOSED']]]]);
q(4,1,[[0,'tor1',[.5,.4,1.05],[['Fernando','FERNANDO TORRES']]],['Chelsea','tor2',[.62,.4,1.1],[['fifty','£50 MILLION','n']]],['The','k_night',mid,[],{dim:.35,g:t=>{CLK(t,960,470,350,10,48,(t-at('s4.1:The'))*2.2);sign(t,'s4.1:ticking','TICK, TICK, TICK',960,960,130,{k:'n'})}}]]);
q(4,2,[[0,'sua1',[.5,.55,1.2],[['two','2 NEW STRIKERS','w']]],['Luis','sua3',[.45,.35,1.15],[['Luis','LUIS SUÁREZ'],['23','£22.8 MILLION','n']]],['And/2','car1',[.5,.3,1.05],[['35','£35|MILLION','n']],{nm:'ANDY CARROLL'}]]);
q(4,3,[[0,'car2',[.5,.45,1.1],[['expensive','THE EXPENSIVE ONE']]]]);
q(4,4,[[0,'car3',[.55,.4,1.05],[['44','44 MATCHES','w'],['six','6 GOALS','r']]]]);
q(4,5,[[0,'sua2',mid,[],{dim:.35,g:t=>{balls(t,'s4.5:scored-.2','s4.5:one',31,11,330,250,126,46);sign(t,'s4.5:31','LUIS SUÁREZ: 31 GOALS',960,860,140)}}]]);
q(4,6,[[0,'k_aisle',mid,[['customer','WE ALL KNOW HIM','w']]],['He/2','k_fries',mid,[['hungry','HUNGRY','n']]],['And','k_bur',mid,[['biggest','THE BIGGEST THING !']]]]);
/* 5 the best shopping */
q(5,0,[[0,'k_mar',mid,[['best','THE BEST SHOPPING'],['January','JANUARY 2018','n']]]]);
q(5,1,[[0,'cou3',[.5,.3,1.05],[['Philippe','PHILIPPE|COUTINHO']]],['the','cou2',mid,[['142','£142 MILLION','n']]]]);
q(5,2,[[0,'cou4',mid,[['yes','SOLD !','r']]],['They','k_chef',mid,[['best','THE BEST COOK','w']]]]);
q(5,3,[[0,'k_pia2',mid,[['artist','ANOTHER ARTIST ?','w'],['No','NO !','r']]],['A','vvd3',mid,[['defender','A DEFENDER'],['75','£75 MILLION','n']]],['Virgil','vvd13',[.55,.2,1.15],[['Virgil','VIRGIL|VAN DIJK']]]]);
q(5,4,[[0,'ali3',mid,[['goalkeeper','A GOALKEEPER'],['67','£67 MILLION','n']]],['Alisson','ali2',[.5,.2,1.2],[['Alisson','ALISSON|BECKER']]]]);
q(5,5,[[0,'k_cook',mid,[],{bg:1,g:t=>{sign(t,'s5.5-.1','NOW COUNT',960,480,190,{end:'s5.5:75-.12'});tags(t,[['s5.5:75-.1','VAN DIJK','£75m'],['s5.5:67-.1','ALISSON','£67m'],['s5.5:142-.1','TOGETHER','£142m','#fdfbf2']],420);if(t>at('s5.5:67'))txt('+',670,470,150,'#fff');if(t>at('s5.5:142'))txt('=',1250,470,150,'#fff');sign(t,'s5.5:Exactly','EXACTLY ONE COUTINHO',960,830,150,{k:'n'})}}]]);
q(5,6,[[0,'k_pia3',mid,[['piano','SOLD: ONE PIANO','r']]],['bought','k_roof2',mid,[['roof','BOUGHT: ONE ROOF']]],['Until','k_umb',mid,[['rains','AND THEN IT RAINS','n']]]]);
q(5,7,[[0,'par1',mid,[['2019','2019']]],['champions','fin1',mid,[['Europe','CHAMPIONS OF EUROPE']]],['In/2','anf8',mid,[['champions/2','2020: CHAMPIONS OF ENGLAND','n'],['thirty','FIRST TIME IN 30 YEARS']]]]);
q(5,8,[[0,'k_oni2',mid,[['not','NOT THE EXPENSIVE ONE','r']]],['Buy/2','k_spi',mid,[['missing','THE MISSING|ONE']]]]);
q(5,9,[[0,'k_steam',mid,[],{bg:1,g:t=>{pot(t,960,440,1.3,{q:t>at('s5.9:You')-.1&&t<at('s5.9:Subscribe')?'YOU':0});sign(t,'s5.9:You-.05','MISSING: YOU',960,975,130,{end:'s5.9:Subscribe-.06'});sign(t,'s5.9:Subscribe-.05','SUBSCRIBE',960,975,150,{k:'n'})}}],['It/2','k_fr',mid,[['nothing','PRICE: £0']]],['That','isak8',mid,[['125','£125 MILLION LESS','w']],{side:0}]]);
/* 6 the new cook */
q(6,0,[[0,'k_chef2',mid,[['taste','THE STEW OF TODAY','w']]],['The/2','ira3',[.5,.3,1.05],[['Andoni','ANDONI|IRAOLA']]],['He','ira5',[.5,.25,1.05],[['Bournemouth','FROM|BOURNEMOUTH','w']]]]);
const RUN=(t,a,b,c)=>{pitch();const u=io((t-a)/1),v=io((t-b)/.55),g=io((t-c)/.5),w=Math.sin(t*1.5)*10;for(const p of[[1690,540],[1500,250],[1520,820],[1180,300+w]])man(...p,'#f2f2f2','');const O=[1320,560];man(...O,'#f2f2f2','');for(const[x,y]of[[900,360],[920,780],[1010,560]])man(mix(x,O[0]-(1010-x)*.35-92,u),mix(y,O[1]+(y-560)*.42,u),LR,'');man(420,300+w,LR,'');man(430,780-w,LR,'');const S=[1430,400];man(mix(1100,S[0],v),mix(200,S[1],v),LR,'');const B=v<=0?[mix(O[0]+56,O[0]-50,cl((t-b+.35)/.3)),O[1]]:g<=0?[mix(O[0]-50,S[0]+50,v),mix(O[1],S[1]+30,v)]:[mix(S[0]+50,1850,g),mix(S[1]+30,500,g)];ball(...B,20)};
q(6,1,[[0,'ngu2',mid,[['fast','FAST AND WILD']]],['Win','anf5',mid,[],{full:1,g:t=>{RUN(t,at('s6.1:Win'),at('s6.1:attack')-.1,at('s6.1:once')+.2);sign(t,'s6.1:high-.1','1. WIN IT HIGH UP',620,960,110,{end:'s6.1:attack-.06'});sign(t,'s6.1:attack-.05','2. ATTACK AT ONCE',620,960,110,{k:'n'})}}],['before','k_cat',mid,[['woken','NOT AWAKE YET','w']]]]);
q(6,2,[[0,'k_br2',mid,[['family','EVERY MORNING','w']]],['Every/2','k_br3',mid,[['ten','7:50 !','r']]]]);
q(6,3,[[0,'anf9',mid,[['gone','ONE NAME IS GONE','r']]],['Mohamed','sal8',[.42,.45,1.25],[['Mohamed','MOHAMED SALAH'],['Nine','9 YEARS','w']]],['He','sal6',[.5,.25,1.1],[['37','£37|MILLION','n'],['paid','PAID BACK|WITH GOALS']],{nm:'MOHAMED SALAH'}]]);
q(6,4,[[0,'wirtz2',[.5,.35,1.05],[['Florian','FLORIAN WIRTZ'],['player','PLAYER OF THE MONTH','n']]],['Against','wirtz3',[.55,.35,1.15],[['ten','10 CHANCES !']]],['Four','wirtz1',[.45,.3,1.05],[['Four','4-0 V|UNITED','n']],{nm:'FLORIAN WIRTZ'}]]);
q(6,5,[[0,'vvd6',[.47,.45,1.25],[['defence','A GOOD DEFENCE']]],['Only','ali1',[.45,.35,1.05],[['Only','ONLY 3 CLUBS|ARE BETTER','w']],{nm:'ALISSON BECKER'}]]);
q(6,6,[[0,'k_kit2',mid,[['hot','THE FOOD IS HOT']]],['But','k_plate',[.5,.4,1],[['nobody','NOBODY|SERVES IT','r']]]]);
/* 7 the problem */
const R2={n:'ISAK',h:'his last 7 league matches',rows:[['s7.0:seven','Matches','7'],['s7.0:almost','He should have','ALMOST 5'],['s7.1','He has','0',1]]};
q(7,0,[[0,'isak3',[.55,.35,1.35],[['Alexander','ALEXANDER ISAK']]],['In','isak2',[.75,.3,1.2],[],{page:R2}]]);
q(7,1,[[0,'isak2',[.75,.3,1.2],[],{keep:1,cut:1,page:R2}]]);
const MISS=t=>{pitch();const u=io((t-at('s7.2:ball'))/.5),v=io((t-at('s7.2:hit'))/.4);man(1590,540,'#f2a93b','GOALKEEPER');man(1330,320,'#f2a93b','');man(1310,790,'#f2a93b','');man(1180,240,LR,'');man(1350,560,LR,'ISAK');ball(u<1?mix(1180,1400,u):mix(1400,1538,v),u<1?mix(290,540,u):540,20)};
q(7,2,[[0,'hul2',mid,[['Hull','AT HULL','s'],['seven','MINUTE 7','w']]],['the','anf5',mid,[],{full:1,g:t=>{MISS(t);sign(t,'s7.2:straight-.1','STRAIGHT AT HIM',620,960,120,{k:'r'})}}]]);
q(7,3,[[0,'isakn3',mid,[['fair','BE FAIR','w'],['54','54 GOALS FOR NEWCASTLE']]],['You','isak1',mid,[['forget','YOU DO NOT|FORGET THAT','n']],{nm:'ALEXANDER ISAK'}]]);
q(7,4,[[0,'ron1',[.35,.4,1.1],[['Cristiano','CRISTIANO RONALDO']]],['Goals','ketb',[.5,.45,1.05],[['ketchup','GOALS =|KETCHUP','n']]],['You','k_ket',mid,[['nothing','NOTHING COMES','w']]]]);
const SPL=t=>{const u=out((t-at('s7.5:all')+.1)/.25);if(u<=0)return;X.fillStyle='#c41420';for(let i=0;i<26;i++){const a=i*2.4,d=(150+rnd(i)*760)*u,r=(40+rnd(i+50)*130)*u;X.beginPath();X.arc(960+Math.cos(a)*d,430+Math.sin(a)*d*.55,r,0,7);X.fill()}X.beginPath();X.arc(960,430,330*u,0,7);X.fill();X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.ellipse(840,300,90*u,34*u,-.5,0,7);X.fill()};
q(7,5,[[0,'k_res2',mid,[],{bg:1,g:t=>{sign(t,'s7.5-.1','AND THEN ...',960,480,190,{k:'w',end:'s7.5:once-.12'});SPL(t);sign(t,'s7.5:once-.1','ALL AT ONCE !',960,480,190)}}]]);
q(7,6,[[0,'ira1',[.5,.3,1.05],[['expensive','THE MOST|EXPENSIVE|KETCHUP']]],['They','k_res',mid,[],{bg:1,g:t=>{const h=at('s7.6:hit'),a=t>h?Math.sin((t-h)*22)*Math.exp(-(t-h)*1.6)*.12:0;X.save();X.translate(960,480);X.rotate(a);print('ketb',0,0,560,{t,rot:0,v:[.5,.5,1.05]});X.restore();sign(t,'s7.6:hit-.05','HIT THE BOTTLE',960,985,120,{k:'n'})}}]]);
q(7,7,[[0,'gak1',[.5,.3,1.05],[['real','THE REAL|PROBLEM','r']],{nm:'CODY GAKPO'}],['Behind','mac1',[.45,.3,1.05],[['nobody','NOBODY|HAS MORE|THAN 3','n']],{nm:'ALEXIS MAC ALLISTER'}]]);
q(7,8,[[0,'barc2',[.5,.3,1.05],[['had','1 GOAL','w'],['106','£106|MILLION','n']],{nm:'BRADLEY BARCOLA'}]]);
q(7,9,[[0,'eki1',[.5,.2,1.6],[['17','17 GOALS|LAST SEASON'],['out','OUT UNTIL|FEBRUARY','r']],{nm:'HUGO EKITIKE'}]]);
/* 8 January */
q(8,0,[[0,'k_win',mid,[['January','JANUARY','w']]],['Buy','barc3',[.35,.45,1.1],[['striker','ANOTHER STRIKER ?','w'],['Stop','STOP !','r']]],['Remember','k_spoon2',mid,[['missing','WHAT IS MISSING ?']]]]);
const HO=(t,on)=>{pitch();const w=Math.sin(t*1.5)*8;man(150,540,'#1c7a4d','ALISSON');for(const[x,y,s]of[[420,240,''],[380,440,'VAN DIJK'],[380,660,''],[420,860,'']])man(x,y+w,LR,s);for(const[x,y,s]of[[1100,540,'WIRTZ'],[1200,220,''],[1200,860,'BARCOLA'],[1500,540,'ISAK']])man(x,y-w,LR,s);if(on){const k=1+.06*Math.sin(t*5);X.save();X.translate(740,540);X.scale(k,k);X.fillStyle='rgba(255,216,77,.28)';X.strokeStyle=GOLD;X.lineWidth=12;X.setLineDash([26,18]);X.beginPath();X.arc(0,0,130,0,7);X.fill();X.stroke();X.setLineDash([]);txt('?',0,52,170,'#fff');X.restore()}};
q(8,1,[[0,'anf5',mid,[],{full:1,g:t=>{HO(t,t>at('s8.1:front')-.1);sign(t,'s8.1:front','IN FRONT OF THE DEFENCE',960,975,105)}}],['That','grav1',[.45,.3,1.05],[['Ryan','RYAN|GRAVENBERCH'],]],['But','grav2',[.55,.3,1.05],[['injured','INJURED','r'],['nobody','BACK: ?','w']],{nm:'RYAN GRAVENBERCH'}]]);
const WINB=t=>{pitch();const a=at('s8.2:Because'),u=io((t-a)/.8),v=io((t-at('s8.2:chance')+.35)/.7),w=Math.sin(t*1.5)*8;man(900,540,'#f2f2f2','');man(1560,360+w,'#f2f2f2','');man(1560,720-w,'#f2f2f2','');man(1080,250+w,LR,'WIRTZ');man(1100,840-w,LR,'');const Z=[mix(640,820,u),540];X.save();X.shadowColor=GOLD;X.shadowBlur=50;man(...Z,GOLD,'THE MISSING MAN');X.restore();man(1460,540,LR,'ISAK');ball(mix(mix(960,880,u),1400,v),540-Math.sin(v*3.14)*90,20)};
q(8,2,[[0,'ira4',[.5,.3,1.05],[['needs','NEEDS A|BALL WINNER']],{nm:'ANDONI IRAOLA'}],['Because','anf5',mid,[],{full:1,g:t=>{WINB(t);sign(t,'s8.2:one-.05','ONE MORE CHANCE',960,960,120,{k:'n'})}}]]);
q(8,3,[[0,'k_news',mid,[['newspapers','THE NEWSPAPERS SAY','w']]],['Lamine','cam2',[.5,.25,1.15],[['Lamine','LAMINE|CAMARA'],['22','22 YEARS|OLD','w']]],['and','mon2',mid,[['Monaco','MONACO','s'],['rumour','THIS IS A RUMOUR','r']]]]);
q(8,4,[[0,'cam1',[.45,.4,1.1],[['Chelsea','ALMOST AT CHELSEA','s'],['47','£47 MILLION']]],['At','mon1',mid,[['no','MONACO SAID NO','r']]]]);
q(8,5,[[0,'mhar1',mid,[['stay','STILL IN MONACO','w']]],['In','k_par',mid,[]],['Poor','k_sun',mid,[['Poor','POOR MAN']]]]);
q(8,6,[[0,'fen6',mid,[],{dim:.5,g:t=>hbars(t,'THE PRICE',[['s8.6:price-.1','CAMARA (SEPTEMBER)',47,'£47m',GOLD],['s8.6:Barcola-.3','BARCOLA',106,'£106m',LR]],112)}]]);
q(8,7,[[0,'k_roof',mid,[['roof','THE ROOF !','w']]],['The/2','vvd11',[.5,.3,1],[['Van','VIRGIL|VAN DIJK'],['end','CONTRACT|ENDS IN|SUMMER','r']]]]);
/* 9 the verdict */
q(9,0,[[0,'ira2',[.5,.3,1.05],[['believe','WHAT I|BELIEVE','w']],{nm:'ANDONI IRAOLA'}],['Liverpool','fen9',mid,[['far','NOT FAR AWAY'],['fourth','PLACE 4','n']]]]);
q(9,1,[[0,'szo1',[.45,.3,1.05],[['Two','2 MORE|GOALS']],{nm:'DOMINIK SZOBOSZLAI'}],['at','fen3',mid,[],{dim:.5,g:t=>hbars(t,'POINTS AFTER 17 MATCHES',[['s9.1:one-.1','LIVERPOOL',t<at('s9.1:Everton')?30:t<at('s9.1:Hull')?32:34,t<at('s9.1:Everton')?'30':t<at('s9.1:Hull')?'32':'34',LR],['s9.1:Manchester-.2','MANCHESTER CITY',34,'34',BL]],38)}]]);
q(9,2,[[0,'wirtz5',[.45,.4,1.05],[['not','NOT MORE MONEY','r']]],['It','k_salt2',mid,[['salt','SALT !']]],['Salt/2','k_sjar',mid,[['cheap','CHEAP','w'],['boring','AND BORING','w']]],['and','k_salt',mid,[['nothing','BUT YOU NEED IT','n']]]]);
q(9,3,[[0,'fen8',mid,[],{dim:.55,g:t=>{tags(t,[['s9.3:striker-.1','A','STRIKER'],['s9.3:midfielder-.1','B','MIDFIELD'],['s9.3:nothing-.1','C','NOTHING']],430);sign(t,'s9.3:Write','WRITE A, B OR C',960,840,150,{k:'n'})}}],['And','k_man',mid,[['next','WHAT NEXT ?','w']]]]);
q(9,4,[[0,'sal7',mid,[['Subscribe','SUBSCRIBE','n']]],['this','sal10',mid,[['friend','SEND IT TO A FRIEND']]]]);
q(9,5,[[0,'sco2',mid,[['scouse','A PLATE OF SCOUSE ?','w'],['cost','DO NOT ASK !','r']]]]);
['s1.0+.05','s1.7:One','s5.9+.1'].forEach(r=>cue('pan',r));['s1.1:eleven','s4.5:scored','s7.2:hit','s6.1:once'].forEach(r=>cue('kick',r));cue('splat','s7.5:all');cue('splat','s7.6:hit');for(let i=0;i<5;i++)cue('clock',at('s4.1:The')+i*.5);['s8.1:front','s8.2:Because'].forEach(r=>cue('pan',r));
['wirtz4','barc2','isak1'].forEach(use);
