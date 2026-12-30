// Chelsea, the money board game: what happens when. q(scene, line, [[first word, picture, focus, labels, options], ..])
const mid=[.5,.5,1],BLU='#2f7bff',OP='#f3efe6',RD='#d8203a',GRN='#24a35f';
const money=(t,r0,r1,a,b,y=880,f=n=>'£'+n.toFixed(1)+' MILLION')=>{const u=io((t-at(r0))/(at(r1)-at(r0)));card(480,y-88,960,150,'#fffdf4');txt(f(mix(a,b,u)),960,y+26,112,INK)};
const pile=(t,r,n,x,y,w,s,c,d=.07)=>{for(let i=0;i<n;i++)note(x+(rnd(i+n)-.5)*w*.18,y-i*w*.045,w,s,{c,rot:(rnd(i*7+n)-.5)*14,k:(t-at(r)-i*d)/.25})};
/* 1 opening */
q(1,0,[[0,'stb4',[.45,.5,1.1],[['football','LOOK BESIDE THE STADIUM','w'],['two','THIS CLUB OWNED 2 HOTELS']],{g:t=>{hut(470,610,150,RD,(t-at('s1.0:two'))/.35);hut(700,650,150,RD,(t-at('s1.0:two')-.2)/.35)}}]]);
q(1,1,[[0,'c_hot1',mid,[['2023','2023: SOLD !','r']]],['For','c_board',mid,[],{bg:1,g:t=>{pile(t,'s1.1:For-.2',14,960,620,620,'£5M','#a8dfb4');money(t,'s1.1:For','s1.1:million',0,76.5,900)}}]]);
q(1,2,[[0,'c_cuff',[.5,.25,1],[['buyer','THE BUYER ?','w']]],['Another','c_off',[.5,.4,1],[['same','THE SAME|OWNERS !','n']]]]);
q(1,3,[[0,'c_bike2',mid,[['selling','1 BICYCLE. SOLD','w']]],['brother','c_bro2',mid,[['You','THE MONEY: YOURS','s']]],['And','c_ride',mid,[['ride','THE BICYCLE: ALSO YOURS ?']]]]);
q(1,4,[[0,'wom5',mid,[['women','THE WOMEN\'S TEAM','n']]],['For','wom4',mid,[['200','ALMOST £200 MILLION','s']]],['Guess','c_lob',mid,[['Guess','THE SAME BUYER','r']]]]);
q(1,5,[[0,'stb2',mid,[['Chelsea','CHELSEA','n']]],['And','c_board',mid,[['money','THE MONEY GAME']]]]);
q(1,6,[[0,'c_dice',mid,[['how','HOW DOES IT WORK ?','w']]],['Is','c_hot3',mid,[['clever','IS IT CLEVER ?']]],['And','pal5',[.5,.3,1.1],[['team','IS THE TEAM|BETTER ?','n']],{nm:'COLE PALMER'}]]);
/* 2 the rules */
q(2,0,[[0,'c_play',mid,[['box','OPEN THE BOX']],{full:1}],['one','c_dice2',mid,[['simple','THIS RULE IS SIMPLE','w']],{full:1}]]);
q(2,1,[[0,'c_board',mid,[],{bg:1,g:t=>{const u=back((t-at('s2.1')+.1)/.4);X.save();X.translate(960,500);X.scale(u,u);BND='#d8203a';X.translate(-700,-310);gilt(1400,620);X.restore();BND='#0f58c9';if(u>.9){txt('THE RULE',960,300,96,'#d8203a');txt('LOSE AT MOST',960,440,110,INK);const v=pr(t,'s2.1:105-.15',.25);if(v>0){X.globalAlpha=v;txt('£105 MILLION',960,600,190,INK);X.globalAlpha=1}const w=pr(t,'s2.1:three-.1',.25);if(w>0){X.globalAlpha=w;txt('IN 3 YEARS',960,740,110,'#0f58c9');X.globalAlpha=1}}}}]]);
q(2,2,[[0,'stb1',[.45,.5,1],[['2022','2022: NEW OWNERS','n'],['Two','£2.5 BILLION','s']]],['They','rog2',[.5,.3,1.05],[['players','NEW PLAYERS']],{nm:'MORGAN ROGERS'}],['a/2','enz1',[.5,.3,1.05],[['fast','FAST !','r']],{side:0,nm:'ENZO FERNÁNDEZ'}]]);
q(2,3,[[0,'c_tab',mid,[['cost','PLAYERS COST MONEY','w']]],['90','c_coin',mid,[['90','- £90 MILLION','r'],['one','IN ONE YEAR','w']]]]);
q(2,4,[[0,'c_board',mid,[],{bg:1,g:t=>{const u=io((t-at('s2.4:smaller')+.5)/.7),x=480;txt('THE LOSS',x,230,84,'#fff');card(300,280,360,600,'#07265c');X.fillStyle=RD;const h=mix(560,190,u);rr(320,860-h,320,h,8);X.fill();sign(t,'s2.4:trick-.1','THE TRICK',1300,220,130);hut(1300,640,260,RD,(t-at('s2.4:building')+.1)/.35);if(t>at('s2.4:counts')-.1){pile(t,'s2.4:counts-.1',8,1300,850,360,'+ £','#a8dfb4');arrow(t,'s2.4:counts',[1080,820],[690,700],{h:70,c:'#24a35f'})}}}]]);
q(2,5,[[0,'c_hot5',mid,[['price','THE PRICE ?','w'],['fine','FINE !','s']]],['It','c_fist',mid,[['allowed','ALLOWED BY THE RULES','s']]]]);
q(2,6,[[0,'wom3',[.5,.3,1.05],[['women','THE WOMEN\'S|TEAM','n']]],['And','c_board',mid,[],{bg:1,g:t=>{const v=t>at('s2.6:profit')-.25;sign(t,'s2.6:And-.1','LOSS',960,330,170,{k:'r',end:'s2.6:profit-.25'});sign(t,'s2.6:profit-.25','PROFIT',960,330,170,{k:'s'});if(v)money(t,'s2.6:profit-.2','s2.6:128+.3',-70,128,640,n=>(n<0?'- ':'+ ')+'£'+Math.abs(n).toFixed(0)+' MILLION');if(v)pile(t,'s2.6:128',9,960,960,420,'+ £','#a8dfb4')}}]]);
q(2,7,[[0,'c_chs2',mid,[['UEFA','UEFA: OTHER RULES','w']],{full:1}],['There','stb3',mid,[['not','IT DOES NOT COUNT','r']]],['Chelsea','c_board',mid,[],{bg:1,g:t=>{pile(t,'s2.7:Chelsea',12,960,560,560,'- €','#f4b6ad');sign(t,'s2.7:fine-.1','A FINE',960,210,170,{k:'r'});money(t,'s2.7:fine','s2.7:31+.5',0,31,880,n=>'€'+n.toFixed(0)+' MILLION')}}]]);
q(2,8,[[0,'c_ctl',mid,[['oldest','THE OLDEST PROBLEM','w']]],['At','c_bro',mid,[['different','MY HOUSE, MY RULES !','r']]]]);
/* 3 one pound */
q(3,0,[[0,'stb7',mid,[['cheapest','THE CHEAPEST CLUB','y']],{full:1}]]);
q(3,1,[[0,'sup1',mid,[['1982','1982','w'],['second','SECOND DIVISION'],['debts','BIG DEBTS','r']]],['A','c_board',mid,[],{bg:1,g:t=>{const u=back((t-at('s3.1:A')+.1)/.4);if(u>0){X.save();X.translate(960-420,150);X.scale(u,u);gilt(840,700);X.restore();if(u>.9){txt('KEN BATES',960,290,120,INK);txt('BUYS:',960,400,70,'#0f58c9');['THE TEAM','THE CLUB','THE DEBTS'].forEach((s,i)=>txt((t>at('s3.1:everything')-.3+i*.16?'✓ ':'')+s,960,530+i*115,88,INK))}}}}]]);
q(3,2,[[0,'c_board',mid,[],{bg:1,g:t=>{const u=back((t-at('s3.2:one')+.15)/.35);if(u>0){X.save();X.translate(960,500);X.scale(u,u);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=50;X.fillStyle='#c9a13b';X.beginPath();X.arc(0,0,330,0,7);X.fill();X.shadowColor='transparent';X.fillStyle='#f0d27a';X.beginPath();X.arc(0,0,295,0,7);X.fill();txt('£1',0,125,350,'#7b5a12');X.restore()}}}]]);
q(3,3,[[0,'c_hot4',mid,[['hotel','A HOTEL IN CHELSEA','w']],{full:1}],['that','c_wat2',mid,[['water','£1 ? NOT EVEN THIS','r']]]]);
q(3,4,[[0,'c_clk',mid,[['21','21 YEARS LATER','w'],['80','DEBTS: £80 MILLION','r']],{full:1}],['And','c_tab2',mid,[['one','ONE MATCH','y']]]]);
q(3,5,[[0,'c_board',mid,[],{bg:1,g:t=>{sign(t,'s3.5+.1','11 MAY 2003',960,520,230,{k:'w',end:'s3.5:Chelsea-.12'});sign(t,'s3.5:Chelsea-.12','11 MAY 2003',960,190,110,{k:'w'});sign(t,'s3.5:Chelsea-.1','CHELSEA',420,560,150,{k:'n',rot:-3});sign(t,'s3.5:against-.1','v',880,560,110);sign(t,'s3.5:Liverpool-.1','LIVERPOOL',1475,560,122,{k:'r',rot:3})}}],['The/2','c_chs3',mid,[['Champions','THE CHAMPIONS LEAGUE !']]]]);
q(3,6,[[0,'gro2',[.5,.35,1.2],[['Jesper','JESPER GRØNKJÆR']],{full:1}],['Two','gro1',[.6,.4,1.05],[['Two','2 - 1 !','s']]]]);
q(3,7,[[0,'abr3',[.5,.3,1.05],[['Roman','ROMAN|ABRAMOVICH'],['bought','BUYS IT','n']]],['And','abr1',mid,[['rich','THE RICH YEARS','s']]]]);
/* 4 time */
q(4,0,[[0,'c_din',mid,[['next','TRICK 2','w'],['time','TIME','y']],{full:1}]]);
q(4,1,[[0,'enz3',[.5,.3,1.05],[['buy','BUY A|PLAYER','w']],{nm:'ENZO FERNÁNDEZ'}],['You/2','c_board',mid,[],{bg:1,g:t=>{const n=5,k=io((t-at('s4.1:divide')+.1)/.6);for(let i=0;i<n;i++){const x=mix(960+(i-2)*4,960+(i-2)*340,k);note(x,470,mix(760,300,k),k>.9?'YEAR '+(i+1):'£',{rot:mix((i-2)*2,(rnd(i)-.5)*6,k)})}sign(t,'s4.1:years-.1','THE PRICE : THE YEARS',960,800,130)}}]]);
q(4,2,[[0,'mus1',mid,[['five','WHY 5 YEARS ?','w'],['eight','WHY NOT 8 AND A HALF ?','n']]]]);
q(4,3,[[0,'enz5',[.5,.4,1.05],[['107','£107|MILLION','y']],{nm:'ENZO FERNÁNDEZ'}],['In','c_board',mid,[],{bg:1,dim:.5,g:t=>hbars(t,'WHAT IT COSTS EVERY YEAR',[['s4.3:In-.1','IN 5 YEARS',21.4,'£21M',RD],['s4.3:eight-.1','IN 8 AND A HALF YEARS',12.6,'< £13M',GRN]],26)}]]);
q(4,4,[[0,'drs1',mid,[['changed','THE RULE CHANGED','r'],['five','5 YEARS AT MOST','w']]]]);
q(4,5,[[0,'pal4',[.4,.4,1.05],[['long','LONG|CONTRACTS','w']]],['Cole','pal1',[.5,.18,1.25],[['Cole','COLE|PALMER','n'],]],['Until','pal3',[.5,.2,1.1],[['2034','UNTIL|2034 !','y']],{side:0,nm:'COLE PALMER'}]]);
q(4,6,[[0,'c_cal',mid,[['2034','2034 !','r']]],['I','c_din2',[.5,.6,1.05],[['dinner','AND|TONIGHT ?','w']]]]);
/* 5 buy, sell, swap */
q(5,0,[[0,'c_board',mid,[],{bg:1,g:t=>{sign(t,'s5.0+.1','TRICK 3',960,540,230,{k:'w',end:'s5.0:Buy-.12'});[['Buy','BUY','s'],['Sell','SELL','r'],['Swap','SWAP','y'],['again','AND AGAIN !','n']].forEach(([w,s,k],i)=>sign(t,'s5.0:'+w+'-.1',s,i<3?380+i*580:960,i<3?400:760,i<3?150:180,{k,rot:[-5,3,-3,2][i]}))}}]]);
q(5,1,[[0,'cwt1',mid,[['forty','MORE THAN 40 PLAYERS','n']]],['More/2','cai1',[.5,.25,1.05],[['one','£1.5 BILLION|AND MORE','s']],{nm:'MOISÉS CAICEDO'}]]);
q(5,2,[[0,'rog4',[.5,.25,1.1],[['Morgan','MORGAN|ROGERS','n']]],['117','rog1',[.5,.25,1.1],[['117','£117|MILLION','y'],['most','THEIR|RECORD','r']],{side:0,nm:'MORGAN ROGERS'}]]);
q(5,3,[[0,'enz2',[.5,.25,1.1],[['Enzo','ENZO|FERNÁNDEZ','w'],['Manchester','TO MAN|CITY']]],['For','enz4',[.5,.25,1.1],[['125','£125|MILLION','s']],{side:0,nm:'ENZO FERNÁNDEZ'}]]);
q(5,4,[[0,'c_board',mid,[],{bg:1,g:t=>{hbars(t,'ENZO FERNÁNDEZ',[['s5.4+.1','BOUGHT FOR',107,'£107M',RD],['s5.4:more-.2','SOLD FOR',125,'£125M',GRN]],160);sign(t,'s5.4:forget-.2','OFTEN FORGOTTEN',960,930,110,{k:'w'})}}]]);
q(5,5,[[0,'c_board',mid,[],{bg:1,g:t=>{const v=out((t-at('s5.5:out')+.1)/1.1);for(let i=0;i<15;i++){const a=i/15*6.283+.2,q=(i%2?.75:1)*v;man(960+Math.cos(a)*(110+640*q),470+Math.sin(a)*(70+300*q),[BLU,'#d8203a','#24a35f','#f2a900','#8f3fc4'][i%5],'',40)}sign(t,'s5.5:fifteen-.1','ABOUT 15 ON LOAN',960,950,120,{k:'w'})}}]]);
q(5,6,[[0,'c_lib6',mid,[['library','A LIBRARY','w'],['footballers','WITH FOOTBALLERS','n'],['bring','BRING THEM BACK !','r']]]]);
q(5,7,[[0,'stb6',mid,[['nothing','THIS COSTS £0','s']]],['The','mas2',[.5,.3,1.05],[['subscribe','SUBSCRIBE','r'],['price','BEFORE THE|PRICE|GOES UP']]]]);
/* 6 the coach */
q(6,0,[[0,'c_cal2',mid,[['coach','AND THE COACH ?','w'],['often','THE CARD THAT CHANGES MOST','r']]]]);
const CO=(t,i,n,p,v,r)=>{const u=out(pr(t,r,.35));if(u<=0)return;X.save();X.translate(255+i*470,480+(1-u)*200);X.globalAlpha=u;X.rotate([-3,2,-2,3][i]*Math.PI/180);X.translate(-190,-260);gilt(380,520,16);X.beginPath();X.rect(0,0,380,520);X.clip();photo(use(p),v,{w:380,h:520});X.fillStyle='rgba(8,24,60,.94)';X.fillRect(0,440,380,80);txt(n,190,496,fitn(n,56,350),GOLD);X.restore()};
q(6,1,[[0,'c_board',mid,[],{bg:1,g:t=>{CO(t,0,'POTTER','pot2',[.5,.25,1.1],'s6.1:Graham-.15');CO(t,1,'POCHETTINO','poc2',[.4,.25,1.2],'s6.1:Mauricio-.15');CO(t,2,'MARESCA','mar1',[.45,.4,1.1],'s6.1:Enzo-.15');CO(t,3,'ROSENIOR','ros2',[.5,.3,1.1],'s6.1:Liam-.15')}}]]);
q(6,2,[[0,'c_board',mid,[],{bg:1,g:t=>{hbars(t,'LIAM ROSENIOR',[['s6.2:contract-.1','CONTRACT: UNTIL 2032',2001,'2,001 DAYS',BLU],['s6.2:stayed-.1','HE STAYED',106,'106 DAYS',RD]],2900)}}]]);
q(6,3,[[0,'c_yog',mid,[['yoghurts','SOME YOGHURTS LAST LONGER','w']],{full:1}]]);
q(6,4,[[0,'alo1',mid,[['five','NUMBER 5','w'],['Xabi','XABI ALONSO','n']]],['World','alo6',[.5,.25,1],[['World','WORLD|CHAMPION|2010']]],['And/2','alo3',mid,[['German','CHAMPION OF GERMANY','w'],['without','0 DEFEATS','s']]]]);
q(6,5,[[0,'alo5',[.5,.35,1],[['2006','2006:|LIVERPOOL','r']],{nm:'XABI ALONSO'}],['and','c_board',mid,[],{bg:1,g:t=>{pitch();const f=(r,y,n)=>{const u=cl((t-at(r)+.1)/1.25);if(u<=0)return;const x=mix(820,1835,u),h=Math.sin(u*Math.PI)*230*(1-(u>.8?0:0));line([820,y],[1835,540],u,'#ffd34d',1);ball(x,mix(y,540,u)-h,24+h*.05);man(820,y,RD,n)};f('s6.5:scored',420,'ALONSO');f('s6.5:did',760,'');sign(t,'s6.5:own-.1','FROM HIS OWN HALF',560,170,84,{k:'w'});sign(t,'s6.5:again-.1','AGAIN !',480,930,110)}}]]);
q(6,6,[[0,'alo4',[.7,.35,1.1],[['second','THE 2ND|WAS BETTER','w'],['bounced','THE 1ST ONE|BOUNCED !','y']]]]);
/* 7 the team */
q(7,0,[[0,'fvc2',mid,[['look','WHAT DOES IT LOOK LIKE ?','w'],['Three','3 IDEAS']]]]);
const DF=[[430,300],[400,540],[430,780]],MF=[[700,430],[700,650]];
q(7,1,[[0,'c_board',mid,[],{bg:1,g:t=>{pitch();const w=Math.sin(t*3)*230;DF.forEach(([x,y])=>man(x,y,BLU,''));MF.forEach(([x,y])=>man(x,y,BLU,''));man(150,540,'#f2a93b','');if(t>at('s7.1:two')-.1){for(const y of[130,950]){line([700+w-160,y],[700+w,y],1,GOLD);man(760+w,y,BLU,'')}}else{man(700,130,BLU,'');man(700,950,BLU,'')}man(1100,420,BLU,'');man(1100,660,BLU,'');man(1330,540,BLU,'');if(t>at('s7.1:Three')-.1&&t<at('s7.1:two'))ringd(t);sign(t,'s7.1:One-.1','1',1700,170,150);sign(t,'s7.1:wings-.1','UP AND DOWN. ALL DAY',1330,900,84,{k:'w'})}}]]);
const ringd=t=>{X.save();X.strokeStyle=GOLD;X.lineWidth=9;DF.forEach(([x,y])=>{X.beginPath();X.arc(x,y,62+Math.sin(t*8)*5,0,7);X.stroke()});X.restore()};
q(7,2,[[0,'c_board',mid,[],{bg:1,g:t=>{pitch();const v=io((t-at('s7.2:five')+.3)/.8);[[1000,300],[1000,540],[1000,780],[1180,430],[1180,650]].forEach(([x,y],i)=>man(x,y,BLU,''));[[1250,130,1560,130,''],[1300,400,1580,350,'ROGERS'],[1330,540,1610,540,''],[1300,690,1580,740,'PALMER'],[1250,950,1560,950,'']].forEach(([a,b,c,d,n],i)=>man(mix(a,c,v),mix(b,d,v),BLU,t>at('s7.2:Palmer')-.2?n:''));if(v>.95){X.save();X.strokeStyle='rgba(255,211,77,.8)';X.lineWidth=10;X.setLineDash([26,20]);X.beginPath();X.moveTo(1500,70);X.lineTo(1500,1010);X.stroke();X.restore()}man(1790,540,'#f2a93b','');sign(t,'s7.2:Two-.1','2',150,170,150);sign(t,'s7.2:five-.1','5 PLAYERS IN ONE LINE',470,930,84,{k:'w'})}}],['Joo','jpe1',[.45,.2,1.3],[['Joo','JOÃO PEDRO|WAITS','n']]]]);
q(7,3,[[0,'cai2',[.5,.25,1.05],[['Three','NUMBER 3'],['win','WIN IT BACK.|QUICKLY !','r']],{nm:'MOISÉS CAICEDO'}],['Because','cwc1',mid,[['space','A LOT OF SPACE','w']]]]);
q(7,4,[[0,'fvc3',mid,[['fun','SO MUCH FUN','y']]],['After','c_board',mid,[],{bg:1,g:t=>{txt('AFTER 18 MATCHES',960,120,80,'#fff');balls(t,'s7.4:After+.3','s7.4:goals',37,19,310,230,82,33);txt('SCORED',960,450,70,GOLD);if(t>at('s7.4:let')-.2)balls(t,'s7.4:let','s7.4:30+.3',30,17,310,590,82,33);if(t>at('s7.4:let'))txt('LET IN',960,810,70,'#ff8d96');sign(t,'s7.4:37-.1','37',1770,280,110,{k:'s'});sign(t,'s7.4:30-.1','30',1770,640,110,{k:'r'})}}]]);
q(7,5,[[0,'net2',[.5,.25,1.05],[['four','ALMOST|4 GOALS|A MATCH'],['half','MORE THAN|HALF:|CHELSEA !','n']],{nm:'PEDRO NETO'}]]);
q(7,6,[[0,'rog5',[.5,.25,1.05],[['Three','CHELSEA 3|LIVERPOOL 0','s'],['Three/2','MAN CITY 3|CHELSEA 3','w']],{nm:'MORGAN ROGERS'}],['But','fvc1',mid,[['four','CHELSEA 1  LEEDS 4','r']]]]);
q(7,7,[[0,'pal2',[.5,.2,1.2],[['seventh','PLACE 7','n']],{nm:'COLE PALMER'}],['Four','net1',[.5,.25,1.1],[['Four','4 POINTS|BEHIND 4TH','w']],{side:0,nm:'PEDRO NETO'}]]);
/* 8 the owners, January */
q(8,0,[[0,'cwc2',mid,[['fair','LET US BE FAIR','w']]],['In','cwc6',[.5,.3,1.05],[['Conference','2 CUPS|IN 2025','s']],{nm:'COLE PALMER'}],['then','cwc7',[.5,.3,1.05],[['World','CLUB|WORLD|CHAMPIONS !','s']],{side:0,nm:'ENZO FERNÁNDEZ'}]]);
q(8,1,[[0,'rog6',[.5,.25,1.05],[['long','THE PLAN','w'],],{nm:'MORGAN ROGERS'}],['Young','rog3',[.5,.25,1.05],[['Young','YOUNG|PLAYERS','n'],['contracts','LONG|CONTRACTS']],{side:0}]]);
q(8,2,[[0,'stb5',[.55,.45,1.25],[['nothing','NOTHING LEFT TO SELL ?','w']]],['The/2','c_board',mid,[],{bg:1,g:t=>{pile(t,'s8.2:The/2',16,960,990,520,'- £','#f4b6ad',.18);money(t,'s8.2:The/2','s8.2:262+.4',0,262,560,n=>'- £'+n.toFixed(0)+' MILLION');sign(t,'s8.2:record-.1','A RECORD',960,300,150,{k:'r'})}}]]);
q(8,3,[[0,'c_gra',mid,[['grass','THE GRASS ?','s'],['corner','THE CORNER FLAGS ?','w']]],['I','c_cof',mid,[['coffee','THE COFFEE MACHINE !','r']]]]);
q(8,4,[[0,'poc1',mid,[['January','JANUARY','w']]],['Alonso','alo2',mid,[['quiet','QUIET'],['defender','WANTED: A DEFENDER','n']]]]);
q(8,5,[[0,'qua1',[.5,.25,1.05],[['Jarell','JARELL|QUANSAH','n']]],['In','sco1',[.5,.2,1.1],[['Alex','ALEX|SCOTT','w'],]],['for','sco2',[.5,.25,1.1],[['80','£80 MILLION|OR MORE'],['rumour','A RUMOUR !','r']],{side:0,nm:'ALEX SCOTT'}]]);
/* 9 the end */
q(9,0,[[0,'c_board',mid,[],{bg:1,g:t=>{sign(t,'s9.0:clever-.1','CLEVER ?',470,540,150,{k:'s',rot:-4});sign(t,'s9.0:too-.1','TOO CLEVER ?',1400,540,135,{k:'r',rot:4})}}]]);
q(9,1,[[0,'ter1',[.5,.45,1.05],[['gap','A GAP IN|THE RULES','w'],['allowed','IT WAS|ALLOWED','s']]],['But','c_board',mid,[],{bg:1,g:t=>{hut(700,700,330,RD,(t-at('s9.1:hotel')+.1)/.35);hut(1220,700,330,RD,(t-at('s9.1:hotel')-.1)/.35);sign(t,'s9.1:once-.2','SOLD. ONLY ONCE',960,860,130)}}]]);
q(9,2,[[0,'cai3',[.5,.25,1.05],[['team','A GOOD|TEAM','n'],['yourself','NOT FOR|SALE','r']],{nm:'MOISÉS CAICEDO'}]]);
q(9,3,[[0,'c_board',mid,[],{bg:1,g:t=>{sign(t,'s9.3+.05','WHAT DO YOU THINK ?',960,520,170,{k:'w',end:'s9.3:clever-.25'});tags(t,[['s9.3:clever-.2','A: CLEVER','BUSINESS'],['s9.3:should-.2','B: SHOULD NEVER','BE ALLOWED']],400,'#fffdf4');sign(t,'s9.3:comments-.2','WRITE IT IN THE COMMENTS',960,800,110,{k:'n'})}}],['And','c_fam',mid,[['next','WHAT NEXT ?','y']]]]);
q(9,4,[[0,'mas1',[.5,.35,1.05],[['Subscribe','SUBSCRIBE','r'],['friend','SEND IT TO|A FRIEND']]]]);
q(9,5,[[0,'qua2',[.5,.35,1.05],[['like','NOT FOR|YOU ?','w']],{nm:'JARELL QUANSAH'}],['I','c_bike',mid,[['sell','SOLD TO MY BROTHER !','s']],{full:1}]]);
['pot2','poc2','mar1','ros2'].forEach(k=>USED.add(k));
for(const r of['s1.1:For','s2.4:counts','s2.6:128-.1','s2.7:fine','s4.1:divide','s8.2:The/2'])cue('note',r);for(const r of['s1.1:million','s2.6:128+.5','s3.2:one','s5.2:117','s5.3:125','s8.3:coffee'])cue('coin',r);
for(let i=2;i<10;i++){const a=at('s'+i+'.0')-.2;ACTS.push(a);cue('card',a-.35);cue('dice',a+.02)}
