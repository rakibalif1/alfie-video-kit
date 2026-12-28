// Arsenal and the crown that always breaks: what happens when. q(scene, line, [[first word, picture, focus, labels, options], ..])
const mid=[.5,.5,1];
/* 1 opening */
q(1,0,[[0,'a_troph',[.5,.4,1],[['champions','CHAMPIONS OF ENGLAND']]],['And','a_eze',[.5,.3,1.1],[['top','TOP|AGAIN','n']],{nm:'EBERECHI EZE'}]]);
q(1,1,[[0,'x_nerv',mid,[['nervous','NERVOUS ?']]],['Because','p_05',[.4,.9,1.35],[['1935','1935','n']],{dim:.45}]]);
q(1,2,[[0,'b_hb6',[.5,.4,1],[['won','CHAMPIONS'],['again','AND AGAIN','n']]],['Since','x_shelf',mid,[],{bg:1,g:t=>shelf(t,'s1.2:Since-.1')}]]);
q(1,3,[[0,'x_shelf',mid,[],{bg:1,cut:1,g:t=>shelf(t,'s1.2','s1.3:Ten')}],['This','a_ptr1',mid,[['eleven','NUMBER 11','n']],{dim:.3,g:t=>crown(960,430,2.1*back((t-at('s1.3:This'))/.4))}]]);
q(1,4,[[0,'x_shop',mid,[['repair','THE CROWN REPAIR SHOP','s']]],['We/2','x_tools',mid,[]],['look','x_hands',mid,[['broke','WHAT BROKE ?','r']]]]);
q(1,5,[[0,'x_table',mid,[],{dim:.25,g:t=>crown(960,470,2.4)}],['you','x_crack',mid,[['crack','A NEW CRACK','r']]]]);
/* 2 the one time it worked */
q(2,0,[[0,'b_hb1',mid,[['worked','ONE TIME, IT WORKED']]],['1933','b_rcf',[.5,.35,1],[],{full:1,dim:.42,g:t=>crowns(t,[['s2.0:1933-.05','1933'],['s2.0:1934-.05','1934'],['s2.0:1935-.05','1935']])}]]);
q(2,1,[[0,'b_team',mid,[['already','ALREADY THE BEST']]],['And','x_buy',mid,[['shopping','SHOPPING !','n']]]]);
q(2,2,[[0,'a_drk3',[.2,.36,1.55],[['striker','A NEW STRIKER','w'],['Ted','TED DRAKE']]],['Six','x_coin2',mid,[['Six','£6,500']]]]);
q(2,3,[[0,'n_s2',mid,[],{full:1,dim:.62,g:t=>{balls(t,'s2.3:scored-.1','s2.3:goals',42,14,310,250,100,42);sign(t,'s2.3:goals-.1','42 GOALS, 41 MATCHES',960,830,150)}}]]);
q(2,4,[[0,'x_dog',mid,[['tired','HIS DAY OFF']]]]);
q(2,5,[[0,'x_man',mid,[['rule','RULE 1','n']]],['Buy','x_shopw',mid,[['goals','BUY GOALS WHILE YOU WIN']]],['Remember','x_cal',[.5,.4,1],[['January','JANUARY','n']]]]);
/* 3 the shelf, black and white */
const P1={n:'1935/36',h:'CROWN NUMBER 1',rows:[['s3.0:seven','Drake at Villa','7 GOALS',1],['s3.1:sixth','The end','PLACE 6']],big:['s3.1:sixth+.35','BROKEN']};
q(3,0,[[0,'x_shelf',mid,[['shelf','THE SHELF']]],['Crown','a_drk2',mid,[['Drake','TED DRAKE']],{page:P1}],['away','n_g4',mid,[['record','STILL A RECORD']],{keep:1,page:P1}]]);
q(3,1,[[0,'n_k1',mid,[],{keep:1,page:P1}],['One','n_g2',mid,[['one','6 PLACES, 7 GOALS']],{keep:1,page:P1}]]);
q(3,2,[[0,'n_s1',mid,[['champions','1938: CHAMPIONS']]],['And','x_pig',mid,[['expensive','A RECORD PRICE','w']]],['Bryn','x_coin',mid,[['Bryn','BRYN JONES: £14,000']]]]);
const P2={n:'1938/39',h:'THE EXPENSIVE STAR',rows:[['s3.3:four','Bryn Jones','4 GOALS'],['s3.3:twenty','The team','−22 GOALS',1],['s3.3:Fifth','The end','PLACE 5']],big:['s3.3:Fifth+.1','BROKEN']};
q(3,3,[[0,'n_g1',mid,[],{page:P2}],['whole','n_k3',mid,[],{keep:1,page:P2}]]);
q(3,4,[[0,'x_mono',mid,[['goal','£3,500 FOR 1 GOAL']]],['For','x_oldball',mid,[['keep','MY BALL','n']]]]);
const P3={n:'1953/54',h:'THE WORST CROWN',rows:[['s3.5:eight','First 8 matches','0 WINS'],['s3.6:seven','At Sunderland','1-7',1],['s3.6:bottom','The table','LAST']],big:['s3.6:bottom+.35','BROKEN']};
q(3,5,[[0,'x_crown3',mid,[['1953','1953','r']]],['champions','n_g3',mid,[],{page:P3}]]);
q(3,6,[[0,'b_rok',mid,[['Sunderland','SUNDERLAND’S OLD HOME']],{keep:1,page:P3}],['champions','n_g5',mid,[],{keep:1,page:P3}]]);
q(3,7,[[0,'x_note',mid,[],{bg:1,g:t=>{flip(t,'s3.7','s3.7:upside-.15');sign(t,'s3.7:front-.05','THE FRONT PAGE',1560,300,84,{end:'s3.7:upside-.3'})}}]]);
/* 4 the shelf, in colour */
const P4={n:'1989/90',h:'THE GOALS STOP',rows:[['s4.0:23','Alan Smith, before','23 GOALS'],['s4.0:ten','Alan Smith, after','10 GOALS',1]],big:['s4.0:ten+.15','BROKEN']};
q(4,0,[[0,'x_shop2',mid,[['colour','NOW IN COLOUR']]],['1989','b_hb3',mid,[['best','TOP SCORER: ALAN SMITH']],{page:P4}],['next','b_marb',mid,[],{keep:1,page:P4}]]);
const P5={n:'1991/92',h:'THE BIG STAR',rows:[['s4.1:fourth','The league','PLACE 4'],['s4.2:cup','The cup','WREXHAM',1]],big:['s4.2:lose+.4','BROKEN']};
q(4,1,[[0,'b_s92',mid,[['one','ONLY 1 DEFEAT']]],['They','a_wri2',[.5,.4,1.1],[['Ian','IAN WRIGHT']]],['But','b_hb4',mid,[],{page:P5}]]);
q(4,2,[[0,'a_wrx1',mid,[],{keep:1,page:P5}],['year','a_wrx2',mid,[['92','PLACE 92 OF 92','n']]]]);
q(4,3,[[0,'x_park',mid,[['park','THE NEXT OPPONENT ?']]]]);
q(4,4,[[0,'a_wen5',[.5,.3,1.15],[['Wenger','ARSÈNE|WENGER']]],['food','x_broc',mid,[['food','NEW FOOD','w']]],['training','a_wen6',[.4,.3,1],[['training','NEW|TRAINING','w']]],['He/2','b_p98',mid,[['three','3 TITLES','n']]]]);
q(4,5,[[0,'a_wen4',mid,[['Not','NOT ONCE TWICE IN A ROW','r']]],['And/2','x_dark',mid,[],{bg:1,g:t=>crowns(t,[['s4.5:these-.1','1999'],['s4.5:three','2003'],['s4.5:crowns','2005']],430,1.35,'s4.5:hurt-.4')}]]);
/* 5 the three that hurt */
const P6={n:'1998/99',h:'ONE STRIKER SHORT',rows:[['s5.0:30','Arsenal pay','£30,000'],['s5.0:40','Kluivert wants','£40,000',1],['s5.1:17','Goals against','ONLY 17'],['s5.1:one','Missing','1 POINT',1]],big:['s5.1:one+.15','BROKEN']};
q(5,0,[[0,'a_klu1',[.5,.4,1.1],[['Patrick','PATRICK KLUIVERT']]],['But','b_hb8',mid,[],{page:P6}]]);
q(5,1,[[0,'b_camp',mid,[['Barcelona','TO BARCELONA']],{keep:1,page:P6}],['Arsenal','x_net',mid,[],{keep:1,page:P6}]]);
q(5,2,[[0,'x_sofa',mid,[['sofa','£10,000 IN HERE ?']]]]);
const P7={n:'2002/03',h:'EIGHT POINTS IN FRONT',rows:[['s5.3:eight','In March','+8 POINTS'],['s5.3:ends','At Bolton','2-2'],['s5.4:five','At the end','−5 POINTS',1]],big:['s5.4:five+.45','BROKEN']};
q(5,3,[[0,'b_hb2',mid,[['March','MARCH 2003']],{page:P7}],['In/2','b_bol',mid,[['Bolton','BOLTON']],{keep:1,page:P7}]]);
q(5,4,[[0,'a_fer1',[.5,.3,1.1],[['Alex','ALEX|FERGUSON']]],['At','b_ot1',mid,[],{keep:1,page:P7}]]);
q(5,5,[[0,'a_inv',mid,[['Invincibles','THE INVINCIBLES','n']]],['49','b_49',mid,[['49','49 WITHOUT DEFEAT']]],['Thierry','a_hen2',mid,[['Thierry','THIERRY HENRY']]],['Patrick','a_vie3',[.5,.5,1],[['Patrick','PATRICK|VIEIRA']],{port:1}],['Dennis','a_ber3',mid,[['Dennis','DENNIS BERGKAMP']]]]);
q(5,6,[[0,'b_ot3',mid,[['50','NUMBER 50, OLD TRAFFORD','n']]],['Manchester','b_roo1',[.45,.35,1.1],[['two','UNITED 2|ARSENAL 0','r']],{nm:'WAYNE ROONEY'}],['And','b_ot2',mid,[]],['somebody','x_pizza',mid,[['pizza','A PIZZA !']]],['It','a_fer3',[.5,.25,1.2],[['Alex','DIRECT|HIT','n']],{nm:'ALEX FERGUSON'}]]);
q(5,7,[[0,'x_phone',mid,[['told','2017','w']]],['It','a_fab1',[.5,.28,1.1],[['Cesc','CESC|FÀBREGAS'],['17','17 YEARS|OLD','n']]]]);
q(5,8,[[0,'a_fab3',[.5,.3,1.1],[['manager','THE|MANAGER','w']],{nm:'CESC FÀBREGAS'}],['I','x_spoon',mid,[['small','NO KNIFE, NO PIZZA']]]]);
q(5,9,[[0,'x_shelf',mid,[],{bg:1,g:t=>{const b=Math.max(0,back((t-at('s5.9:seven'))/.3));crown(960,430,2.5,b,cl((t-at('s5.9'))/.9)*.8);sign(t,'s5.9+.2','2004/05',960,870,150,{k:'r'})}}],['Eight','x_rain',mid,[],{dim:.45,g:t=>{boxes(t,'s5.9:Eight-.2','LDDWDLWD',330);sign(t,'s5.9:only-.05','8 MATCHES, 2 WINS',960,620,150,{k:'r'})}}],['The/2','a_wen7',mid,[['Chelsea','CHELSEA|WERE GONE','s']],{nm:'ARSÈNE WENGER'}]]);
q(5,10,[[0,'x_spanner',mid,[['breaks','IT BREAKS, TOO','w'],['subscribe/1','SUBSCRIBE NOW','n']]],['This','x_drill',mid,[['free','REPAIRED FOR FREE']]]]);
/* 6 why, and the new crown */
q(6,0,[[0,'x_think',mid,[['why','WHY ?']]],['It','x_board',mid,[['four','1 OF 4 THINGS']]]]);
q(6,1,[[0,'x_hole',mid,[['goals','1. THE GOALS STOP']]],['1939','x_night',mid,[],{dim:.2,g:t=>crowns(t,[['s6.1:1939-.05','1939'],['s6.1:1990-.05','1990'],['s6.1:1999-.05','1999']],430,1.35,'s6.1:1999+.35')}]]);
q(6,2,[[0,'x_bulb',mid,[['star','2. A NEW STAR']]],['Three','x_wash',mid,[['night','3. ONE BAD NIGHT']]]]);
q(6,3,[[0,'x_sofa2',mid,[['neighbour','4. THE NEIGHBOUR']]],['Ferguson','a_fer4',mid,[['United','FERGUSON’S UNITED','r']]],['Mourinho','b_mou1',[.5,.35,1.05],[['Chelsea','MOURINHO’S|CHELSEA','s']]]]);
q(6,4,[[0,'x_plane',mid,[],{dim:.35,g:t=>crown(960,440,2.3*back((t-at('s6.4:new'))/.4))}],['Arsenal','p_42',[.5,.7,1.1],[['season','SEASON 2026/27','n']]],['And','x_sew',mid,[['four','4 TESTS']]]]);
/* 7 this season */
q(7,0,[[0,'p_36',[.5,.85,1.35],[['won','CHAMPIONS 2026','n']]],['Mikel','a_art2',[.62,.3,1.05],[['Arteta','MIKEL|ARTETA']]],['And','x_wall2',mid,[['bored','A BORED WALL','w']]],['it/2','a_emir',[.5,.4,1],[['corner','CORNER !','n']]]]);
q(7,1,[[0,'a_gab',[.5,.3,1.1],[['19','19 GOALS|FROM CORNERS'],],{nm:'GABRIEL'}],['record','a_ck1',mid,[['record','A LEAGUE RECORD','n']]]]);
q(7,2,[[0,'x_cor3',mid,[['afraid','NO, THANKS !','w']]]]);
q(7,3,[[0,'x_corner',mid,[['stopped','THE TRICK STOPPED','r']]],['In','x_corner2',mid,[],{dim:.3,g:t=>hundred(t,[['s7.3:Last-.1',9,'LAST SEASON',GOLD],['s7.3:In-.1',2,'THIS SEASON','#ff5a6a']])}]]);
const PL=(t,on)=>{pitch();const a=at('s7.4:finds'),u=t<at('s7.4:and')?out((t-a)/1.4)*.72:mix(.72,1,io((t-at('s7.4:runs'))/.9)),v=io((t-at('s7.4:runs'))/.9),w=Math.sin(t*1.4)*12;for(const p of[[1330,250],[1300,430+w],[1300,660-w],[1330,850],[1020,340-w],[1040,760+w]])man(...p,'#2b4c9b','');for(const p of[[700,200+w],[620,540],[700,880-w],[1180,170]])man(...p,'#c8102e','');if(on){const O=[960,545],E=[1500,545],C=[1130,560];line(O,E,u,'#ffe27a');man(...O,'#c8102e','ØDEGAARD');const K=[mix(C[0],E[0],v),mix(C[1]+120,E[1],v)];line([C[0],C[1]+120],K,1,'rgba(255,255,255,.8)',1);man(...K,'#c8102e','HAVERTZ');ball(mix(O[0]+60,E[0]+66,u),545,18)}else{const k=cl((t-at('s7.4:More'))/1.6)*3,Q=[[620,540],[960,545],[1130,600],[960,545]],i=Math.min(2,Math.floor(k)),f=k-i;for(let j=0;j<=i;j++)line(Q[j],Q[j+1],j<i?1:f,'#ffe27a');man(960,545,'#c8102e','');man(1130,600,'#c8102e','');ball(mix(Q[i][0],Q[i+1][0],f),mix(Q[i][1],Q[i+1][1],f)-50,18)}};
q(7,4,[[0,'a_art4',mid,[['plan','A NEW PLAN']]],['More','x_corner',mid,[['middle','THROUGH THE MIDDLE']],{full:1,g:t=>PL(t,0)}],['The/2','a_ode1',[.5,.3,1.15],[['captain','THE|CAPTAIN','n']],{nm:'MARTIN ØDEGAARD'}],['finds','x_corner',mid,[],{full:1,g:t=>PL(t,1)}],['and','a_hav2',[.5,.32,1.15],[['Kai','KAI|HAVERTZ']]],['runs','x_cor3',mid,[],{full:1,g:t=>PL(t,1)}]]);
q(7,5,[[0,'b_zub1',[.5,.35,1.2],[['worked','IT|WORKED','n']],{nm:'MARTÍN ZUBIMENDI'}],['Arsenal','a_hav1',mid,[],{dim:.5,g:t=>bars(t,'POINTS AFTER 9 MATCHES',[['s7.5:24-.2','ARSENAL NOW',24,'#c8102e'],['s7.5:25-.2','THE INVINCIBLES',25,GOLD]],27)}],['same','a_mad',[.5,.3,1.15],[['same','NEARLY|THE SAME']],{nm:'NONI MADUEKE'}]]);
q(7,6,[[0,'x_crack2',mid,[['crack','HERE IS THE CRACK','r']]],['matches','a_fk1',mid,[],{dim:.55,g:t=>{card(150,110,760,800,'rgba(32,20,14,.9)');txt('FIRST 10 MATCHES',530,215,72,GOLD);balls(t,'s7.6:five-.2','s7.6:five+.4',5,5,250,400,140,56);if(t>at('s7.6:five'))txt('5 AGAINST',530,820,130,'#fff');if(t>at('s7.6:next')-.1){card(1010,110,760,800,'rgba(122,13,28,.94)');txt('NEXT 7 MATCHES',1390,215,72,GOLD);balls(t,'s7.6:next','s7.6:ten/2+.2',10,5,1110,400,140,56);if(t>at('s7.6:ten/2'))txt('10 AGAINST',1390,820,130,'#fff')}}}]]);
const HOLE=t=>{const u=back((t-at('s7.7:hole'))/.3);if(u<=0)return;X.save();X.translate(960,430);X.scale(u,u);X.fillStyle='#120a07';X.beginPath();[[-230,-120],[-120,-210],[40,-180],[180,-230],[260,-70],[210,60],[250,170],[60,200],[-60,150],[-210,190],[-270,40]].forEach(p=>X.lineTo(...p));X.closePath();X.fill();X.restore();const v=cl((t-at('s7.7:hole')-.1)/.7);ball(mix(700,1180,v)+0,mix(700,430,v)-Math.sin(v*3.14)*120,mix(90,46,v))};
q(7,7,[[0,'a_ray1',[.5,.3,1.1],[['Nine','9 MATCHES'],],{nm:'DAVID RAYA, GOALKEEPER'}],['The','x_wall',mid,[['wall','THE WALL HAS A HOLE','r']],{g:HOLE}],['Number','b_sel1',mid,[['Crystal','CRYSTAL PALACE','s']]],['and','b_sel4',mid,[['cost','NO WIN','r']]]]);
q(7,8,[[0,'b_sel3',mid,[['front','PALACE 0, ARSENAL 1']]],['Then','a_dis2',[.5,.3,1.1],[['One','1-1','r']],{nm:'AXEL DISASI'}],['And','a_par1',[.95,.36,1.8],[['Arteta','MIKEL ARTETA'],['mirror','“LOOK IN THE MIRROR”','w']]]]);
q(7,9,[[0,'x_mirror',mid,[['difficult','THE EASY PART']]]]);
q(7,10,[[0,'x_kick',mid,[['bad','ONE BAD NIGHT','r']]],['against','b_flt1',mid,[['Fleetwood','FLEETWOOD, FOURTH DIVISION']]],['Penalties','x_ball2',mid,[['Penalties','PENALTIES','w'],['Out','OUT !','r']]]]);
q(7,11,[[0,'a_wrx3',mid,[['Wrexham','WREXHAM: FAMOUS']]],['now','b_flt2',mid,[['Fleetwood','FLEETWOOD: FAMOUS','n']]],['They','x_crowd',mid,[]]]);
/* 8 neighbours and January */
q(8,0,[[0,'x_sofa3',mid,[['neighbours','TEST 4: THE NEIGHBOURS']]],['good','a_ric2',[.35,.4,1],[['good','GOOD NEWS','n']],{nm:'DECLAN RICE'}]]);
q(8,1,[[0,'a_wen2',[.5,.3,1.05],[['2004','BACK TO|2004']],{nm:'ARSÈNE WENGER'}],['Arsenal','b_hb7',mid,[],{dim:.45,g:t=>bars(t,'2004, AFTER 17 MATCHES',[['s8.1:35-.2','ARSENAL',35,'#c8102e'],['s8.1:Chelsea-.1','CHELSEA',40,'#3f6fd8']],42)}]]);
q(8,2,[[0,'a_cal',[.5,.3,1.15],[['season','THIS|SEASON','n']],{nm:'RICCARDO CALAFIORI'}],['Arsenal','p_30',mid,[],{dim:.45,g:t=>bars(t,'NOW, AFTER 17 MATCHES',[['s8.2:38-.2','ARSENAL',38,'#c8102e'],['s8.2:Manchester-.1','MANCHESTER CITY',34,'#79bfe8']],42)}]]);
q(8,3,[[0,'a_saka2',[.5,.3,1.1],[['no','NO GIANT|NEXT DOOR']],{nm:'BUKAYO SAKA'}],['Everybody','x_down',mid,[['dropping','EVERYBODY DROPS POINTS','r']]],['Maybe','x_tiara',mid,[['perfect','NOT PERFECT','w']]],['It','x_clock',mid,[['later','JUST BREAK LATER']]]]);
q(8,4,[[0,'x_cart',mid,[['rule','RULE 1','n'],['Buy','BUY WHILE YOU WIN']]],['That','x_news3',mid,[['January','JANUARY','n']]]]);
q(8,5,[[0,'a_nus1',[.5,.3,1.15],[['Antonio','ANTONIO|NUSA']]],['He','a_nus3',[.55,.3,1.05],[['Leipzig','LEIPZIG','w']],{nm:'ANTONIO NUSA'}],['The/2','x_plane2',mid,[['100','€100 MILLION ?']]]]);
q(8,6,[[0,'x_news',mid,[['rumour','A RUMOUR','r']]],['In','a_nus2',[.55,.3,1.1],[['before','NOT BEFORE|SUMMER','w']],{nm:'ANTONIO NUSA'}]]);
q(8,7,[[0,'a_nus4',[.5,.3,1.15],[['left','NUSA LEFT|BRUGES'],],{nm:'ANTONIO NUSA'}],['the','a_bru',mid,[['new','CLUB BRUGES: A NEW MAN','s']]],['Christos','a_tzo1',[.45,.4,1.15],[['Christos','CHRISTOS TZOLIS']]],['And/2','a_tzo2',mid,[['Arsenal','TZOLIS TO ARSENAL','n']]]]);
q(8,8,[[0,'a_tzo1',mid,[],{bg:1,g:t=>{print('a_tzo1',500,420,460,{t,asp:1,v:[.45,.32,1.9],rot:-3,r:'s8.8'});print('a_nus1',1420,420,460,{t,asp:1,v:[.5,.25,1],rot:3,r:'s8.8:man'});sign(t,'s8.8+.3','TZOLIS',500,770,96);sign(t,'s8.8:man+.2','NUSA',1420,770,96);arrow(t,'s8.8:new-.1',[1180,300],[760,300],{h:90});if(t>at('s8.8:new'))txt('TZOLIS CAME',970,325,46,'#ffe9c9');arrow(t,'s8.8:for-.1',[760,560],[1180,560],{h:-90});if(t>at('s8.8:for'))txt('NUSA AGAIN ?',970,545,46,'#ffe9c9')}}],['That/2','x_fam',mid,[['family','A FAMILY TREE']]]]);
q(8,9,[[0,'a_vin1',[.5,.3,1.15],[['Real','VINÍCIUS|JÚNIOR']]],['One','x_news2',mid,[['ask','STILL ASKING','w']]],['Another','a_vin2',mid,[['over','OVER','r']]],['So','x_pencil',mid,[['pencil','ONLY IN PENCIL']]]]);
/* 9 the verdict */
q(9,0,[[0,'b_sal1',[.5,.3,1.1],[['believe','WHAT I|BELIEVE']],{nm:'WILLIAM SALIBA'}],['The/2','b_gold',[.5,.4,1],[['better','THEY WERE|BETTER']],{nm:'THE INVINCIBLES’ TROPHY'}]]);
q(9,1,[[0,'p_32',[.45,.7,1.1],[['best','BEST CHANCE SINCE 1935']]],['If','x_wall3',mid,[['close','1. CLOSE THE HOLE','w']]],['and','a_gyo2',[.5,.28,1.15],[['new','2. NEW|GOALS','n']],{nm:'VIKTOR GYÖKERES'}]]);
q(9,2,[[0,'b_can2',mid,[['last','THE LAST DAY'],['thirtieth','30 MAY, AT HOME','n']]],['Brighton','b_mit1',[.5,.35,1.1],[['three','BRIGHTON 3|ARSENAL 0','s']],{nm:'KAORU MITOMA'}]]);
q(9,3,[[0,'x_table',mid,[],{bg:1,g:t=>{const w=at('s9.3:break-.1'),k=t>w?1:0;crown(960,400,2.6,0,cl((t-at('s9.3:eleven'))/.8)*.6);sign(t,'s9.3:hold-.05','HOLD ?',470,820,170,{k:'y'});sign(t,'s9.3:break-.05','BREAK ?',1420,820,170,{k:'r',rot:2})}}],['Write','p_38',[.5,.8,1.2],[['Write','WRITE HOLD OR BREAK'],],{}],['and','x_phone2',mid,[['next','WHAT NEXT ?','n']]]]);
q(9,4,[[0,'a_par2',mid,[['Subscribe','SUBSCRIBE','n']]],['and','b_flag',mid,[['friend','SEND IT TO A FRIEND']]]]);
q(9,5,[[0,'x_pizza2',mid,[['hide','HIDE THE PIZZA']]]]);
/* sounds of breaking crowns and new crowns */
for(let i=0;i<10;i++)cue('break',at('s1.3:Ten')+i*.15+.05);for(let i=0;i<3;i++){cue('break',at('s4.5:hurt-.4')+i*.2+.05);cue('break',at('s6.1:1999')+.4+i*.2)}
['s1.3:This','s1.5+.1','s2.0:1933','s2.0:1934','s2.0:1935','s6.4:new','s9.3+.1'].forEach(r=>cue('crown',r));
['s3.7:upside','s8.8','s8.8:man'].forEach(r=>cue('page',r));['s1.5:crack','s7.6:crack','s7.7:hole','s5.9:seven','s9.3:eleven'].forEach(r=>cue('break',r));
