// Lazio, the empty theatre: what happens when. q(scene, line, [[first word, picture, focus, labels, options], ..])
const mid=[.5,.5,1],LZ='#8fcbf5',OP='#f3efe6',DK='#23305a';
/* number of people under the seat map */
const crowdNo=(t,r0,r1,a,b,s='')=>{const n=Math.round(mix(a,b,io((t-at(r0))/(at(r1)-at(r0)))));card(700,900,520,150,'#fffaf0');txt(n.toLocaleString('en-GB')+s,960,1018,124,INK)};
/* 1 opening */
q(1,0,[[0,'cag1',[.45,.55,1.12],[['best','THE BEST TEAM IN ITALY','s']]]]);
q(1,1,[[0,'nos2',[.33,.4,1.05],[['Sixteen','16 LEAGUE MATCHES'],['Not','0 DEFEATS','n']]]]);
q(1,2,[[0,'oli10',mid,[['stadium','AND THIS IS THE STADIUM','w']]]]);
q(1,3,[[0,'oli19',mid,[['Seventy','70,000 SEATS']]],['On','c_op1',mid,[],{bg:1,g:t=>{bowl(t,0,.087,'s1.3:On','s1.3:people');crowdNo(t,'s1.3:On','s1.3:people',0,6058);sign(t,'s1.3:people-.2','6,058 PEOPLE',960,450,120)}}]]);
q(1,4,[[0,'oli8',mid,[['ten','10 EMPTY SEATS FOR EVERY PERSON','w']]]]);
q(1,5,[[0,'c_hang',mid,[['coat','1 FOR YOUR COAT','w']]],['One/2','c_seat3',mid,[['bag','1 FOR YOUR BAG','w']]],['And','c_legs2',mid,[['legs','8 FOR YOUR LEGS']]]]);
q(1,6,[[0,'oli12',mid,[['forget','THEY DID NOT FORGET','w']]],['They/2','c_seat1',mid,[['purpose','ON PURPOSE !','r']]],['Because','c_paint',[.5,.5,1.1],[['one','BECAUSE OF ONE MAN','n']]]]);
q(1,7,[[0,'c_tiber',mid,[['Lazio','LAZIO, FROM ROME','s']],{full:1}],['So','c_op3',mid,[['walk','WHY WALK OUT ?','n']]]]);
/* 2 the theatre and its owner */
q(2,0,[[0,'c_op2',mid,[['theatre','A CLUB = A THEATRE']]],['stage','op2',mid,[['stage','A STAGE','w']]],['actors','fra1',[.5,.3,1],[['actors','ACTORS','s']]],['You/3','op3',mid,[['people','PEOPLE IN THE SEATS']]]]);
q(2,1,[[0,'op6',mid,[['upstairs','SOMEWHERE UPSTAIRS','w'],['owns','THE OWNER','n']]]]);
const R0={n:'THE OWNER',h:'Claudio Lotito',rows:[['s2.2:He-.1','President since','2004'],['s2.3:Latin-.1','Likes to speak','LATIN'],['s2.3:three-.1','Telephones','THREE'],['s2.3:WhatsApp-.1','WhatsApp','NONE',1]]};
q(2,2,[[0,'lotB',[.5,.4,1],[['Claudio','CLAUDIO LOTITO']],{page:R0}]]);
q(2,3,[[0,'c_stat',[.5,.35,1.1],[],{keep:1,page:R0}],['And','c_ph4',mid,[['three','3 TELEPHONES','w']],{keep:1,page:R0}],['He/3','lotC',[.5,.4,1],[['said','HE SAID IT HIMSELF']],{keep:1,page:R0}]]);
q(2,4,[[0,'c_ph2',mid,[['answer','NO ANSWER ?','w'],['personally','IT IS NOT YOU !']]]]);
q(2,5,[[0,'c_calc',mid,[['fair','LET US BE FAIR','w'],['broke','ALMOST BROKE','r']]],['There','c_coins',mid,[['tax','A TAX BILL'],['23','23 YEARS TO PAY','n']]]]);
q(2,6,[[0,'c_let',mid,[['last','THE LAST PAYMENTS: 2027']]]]);
q(2,7,[[0,'c_ball',mid,[['younger','YOUNGER THAN THE BILL','s']],{full:1}]]);
q(2,8,[[0,'c_euro',mid,[['paid','BILLS PAID','w']]],['and','jer00',mid,[['cups','CUPS WON','s']]],['That','lotA',[.5,.35,1],[['side','HIS SIDE','w']],{nm:'CLAUDIO LOTITO'}]]);
q(2,9,[[0,'sup1',mid,[['differently','THE FANS: NO','n']]],['Two','c_flood',mid,[['Two','2 SEASONS WITHOUT EUROPE','r']]],['They/2','sup9',[.45,.55,1.05],[['sell','SELL THE CLUB !'],['He','HE SAYS NO','r']]]]);
/* 3 nobody comes */
q(3,0,[[0,'sup4',[.4,.6,1.05],[['January','JANUARY 2026','w']]],['They/2','c_legs',mid,[['home','THEY STAYED AT HOME','n']]]]);
const NO=(t)=>{[['s3.1:season','SEASON TICKETS',0],['s3.1:home','HOME MATCHES',0],['s3.1:away','AWAY MATCHES',1]].forEach(([r,s,ok],i)=>{const u=out(pr(t,r+'-.15',.3));if(u<=0)return;const y=250+i*245;X.save();X.globalAlpha=u;X.translate((1-u)*-120,0);card(300,y-96,1320,192,ok?'#8fcbf5':'#f8f0dc');txt(s,360,y+38,112,INK,'left');X.restore();if(ok)hand(t,r+'+.25','YES !',1470,y+38,120,{c:'#0c5a2c'});else cross(t,r+'+.25',1480,y,70,60,24,{c:'#c01530'})})};
q(3,1,[[0,'sup10',mid,[['rule','THE RULE','w']]],['No','c_op1',mid,[],{bg:1,g:NO}]]);
q(3,2,[[0,'c_road',mid,[['seven','700 KILOMETRES']]],['Turin','tor1',[.5,.3,1.1],[['Turin','TO TURIN:|YES','s']]],['But','c_rome2',[.5,.55,1.05],[['across','ACROSS|THE STREET:|NO !','r']]]]);
q(3,3,[[0,'oli16',mid,[],{dim:.5,g:t=>hbars(t,'SEASON TICKETS',[['s3.3:Last-.1','LAST SEASON',29918,'29,918',LZ],['s3.4:This-.1','THIS SEASON',4600,'under 5,000','#e0435b']],36000)}]]);
q(3,4,[[0,'oli16',mid,[],{cut:1,dim:.5,g:t=>{hbars(t,'SEASON TICKETS',[['s3.3:Last-.1','LAST SEASON',29918,'29,918',LZ],['s3.4:This-.1','THIS SEASON',4600,'under 5,000','#e0435b']],36000)}}],['Nine','oli13',mid,[['Nine','9 OUT OF 10: GONE','r']]]]);
q(3,5,[[0,'lot2',[.5,.25,1.05],[['respects','"I RESPECT|THEIR CHOICE"'],['force','"I CANNOT|FORCE|ANYBODY"','w']],{nm:'CLAUDIO LOTITO'}]]);
q(3,6,[[0,'op5',mid,[['no','NO AUDIENCE','r'],['director','WANTED: A DIRECTOR']]],['Who','c_door',mid,[['want','WHO WANTS THIS JOB ?','w']]]]);
/* 4 Gattuso */
q(4,0,[[0,'gat3',[.5,.35,1.05],[['Gennaro','GENNARO|GATTUSO']]],['As','gat1',[.45,.3,1.05],[['champion','WORLD|CHAMPION|2006','n']],{nm:'GENNARO GATTUSO'}],['Not','gat5',[.4,.4,1.05],[['elegant','NOT THE|MOST|ELEGANT','w']],{nm:'V EDGAR DAVIDS'}]]);
q(4,1,[[0,'gat14',mid,[['nervous','EVERYBODY IS NERVOUS','w']],{full:1}],['So','c_sn1',mid,[['snail','A SNAIL'],['ate','HE ATE IT','n']]]]);
q(4,2,[[0,'gat4',[.5,.2,1.4],[['worse','"I HAVE DONE|WORSE THINGS"']],{nm:'GENNARO GATTUSO'}],['Nobody','c_sn3',mid,[['list','NO LIST, THANK YOU','w']]]]);
q(4,3,[[0,'gat2',[.5,.3,1],[['coach','THE COACH|OF ITALY','s']],{nm:'GENNARO GATTUSO'}],['Against','bos1',[.5,.45,1.05],[['Bosnia','BOSNIA','w'],['Penalties','PENALTIES','r']]]]);
q(4,4,[[0,'rov1',mid,[['home','NO WORLD CUP','r'],['third','THE THIRD TIME IN A ROW','n']]]]);
q(4,5,[[0,'c_umb',[.5,.45,1.05],[['Three','3 DAYS|LATER','w'],['job','NO JOB','r']]],['And','c_rome1',[.5,.55,1.05],[['Lazio','JUNE:|LAZIO|CALLS','s']]]]);
q(4,6,[[0,'cag2',mid,[['ninth','PLACE 9','w']]],['Nobody','c_rome3',mid,[['danced','NOBODY DANCED'  ,'w']],{full:1}]]);
q(4,7,[[0,'oli5',mid,[['first','THE FIRST NIGHT']]],['against','mnt1',mid,[['Mantova','LITTLE MANTOVA','w'],['second','SECOND DIVISION','s']]]]);
q(4,8,[[0,'c_net',mid,[['Nil','LAZIO 0  MANTOVA 2','r'],['August','OUT OF THE CUP. IN AUGUST','w']]]]);
q(4,9,[[0,'oli6',[.5,.8,1.05],[['few','NOBODY|SAW IT']]]]);
/* 5 the run */
q(5,0,[[0,'c_op1',mid,[],{bg:1,g:t=>{beam(960);sign(t,'s5.0:something','AND THEN ...',960,520,170)}}]]);
q(5,1,[[0,'c_trevi',mid,[['stopped','THEY STOPPED LOSING','s']]]]);
q(5,2,[[0,'bol1',mid,[['One','BOLOGNA 0  LAZIO 1','s']]],['One/2','oli4',[.5,.55,1.05],[['Genoa','LAZIO 1  GENOA 0','s'],['6','AND 6,058 PEOPLE SAW IT','w']],{full:1}]]);
q(5,3,[[0,'juv1',[.5,.35,1],[['Three','JUVENTUS 0|LAZIO 3','s']]],['Six','sas1',mid,[['Six','SASSUOLO 2  LAZIO 6','s']]],['Then','fro1',mid,[['six','FROSINONE 2  LAZIO 6','s']]]]);
const R1={n:'SERIE A',h:'after 16 matches',rows:[['s5.4:Thirteen-.1','Won','13'],['s5.4:three-.1','Drawn','3'],['s5.4:no-.1','Lost','0',1],['s5.4:Five-.1','Points','LAZIO 42'],['s5.4:Inter-.1','Points','INTER 37']]};
q(5,4,[[0,'cag1',[.7,.7,1.5],[['Five','5 POINTS AHEAD','s']],{page:R1}]]);
q(5,5,[[0,'c_op1',mid,[],{bg:1,g:t=>{print('sc74',960,440,1180,{t,asp:.513});sign(t,'s5.5:best','THE BEST START EVER',960,930,130);sign(t,'s5.5:126','126 YEARS OLD',960,140,110,{k:'s'})}}]]);
q(5,6,[[0,'gat6',[.5,.3,1],[['five','5 MATCHES,|0 DEFEATS','w']],{nm:'GENNARO GATTUSO'}],['we','c_str',mid,[['27','"27 MORE POINTS TO STAY UP"','r']]]]);
q(5,7,[[0,'op1',mid,[['nobody','WE KNOW THIS FEELING','w']]],['So','op7',mid,[['subscribe','SUBSCRIBE','n']]],['We/2','c_op1',mid,[['first','ALL IN THE FIRST ROW']]]]);
/* 6 three tricks */
const TR=(t,s,r)=>sign(t,r,s,960,975,108);
const BK=(t)=>{const w=Math.sin(t*1.4)*9;return w};
q(6,0,[[0,'com1',mid,[['how','HOW DO THEY DO IT ?','w']]],['Three','tay1',[.5,.35,1.05],[['Three','3 SIMPLE|TRICKS']],{nm:'KENNETH TAYLOR'}]]);
/* other team = white, they attack to the left */
const P1=(t)=>{pitch();const a=at('s6.1:And'),k=io((t-a)/2.2),w=BK(t),sh=mix(0,-330,k),O=[[1050,240],[1090,540],[1050,850],[1330,330],[1360,760]].map(([x,y],i)=>[x+sh,y+(i%2?w:-w)]),B=[[330,200],[300,430],[300,650],[330,880],[560,300],[600,540],[560,780]];if(k>.3){X.fillStyle=`rgba(143,203,245,${.42*cl((t-at('s6.2:lot')+.3)/.4)})`;X.fillRect(1180,60,670,960)}B.forEach(([x,y])=>man(x,y+w*.6,LZ,''));man(140,540,'#f2a93b','');O.forEach(p=>man(...p,OP,''));const n=Math.floor(t/.62),u=io((t/.62-n)*1.5),i=[0,3,1,4,2,1,3,0][n%8],j=[0,3,1,4,2,1,3,0][(n+1)%8];ball(mix(O[i][0],O[j][0],u)-50,mix(O[i][1],O[j][1],u),20)};
q(6,1,[[0,'lau1',[.5,.4,1.05],[['Trick','TRICK 1'],['ball','LET THEM HAVE THE BALL','w']]],['They','cag2',mid,[],{full:1,g:t=>{P1(t);sign(t,'s6.1:closer','CLOSER AND CLOSER',960,975,110)}}]]);
q(6,2,[[0,'cag2',mid,[],{cut:1,full:1,g:t=>{P1(t);sign(t,'s6.2:lot','A LOT OF GRASS !',1490,540,72,{k:'s'})}}]]);
const P2=(t)=>{pitch();const a=at('s6.3:They'),u=io((t-a+.3)/.5),v=io((t-at('s6.3:run')+.1)/1),w=BK(t);[[330,200],[300,430],[300,650],[330,880]].forEach(([x,y])=>man(x,y+w,LZ,''));[[700,260],[760,540],[720,820],[1000,420],[1030,700]].forEach(([x,y],i)=>man(x+v*[120,150,120,260,260][i],y,OP,''));man(1770,540,'#f2a93b','');const Z=[mix(760,1530,v),140],I=[mix(760,1480,v),940];line([760,140],[1530,140],v,LZ);line([760,940],[1480,940],v,LZ);man(...Z,LZ,'ZACCAGNI');man(...I,LZ,'');sign(t,'s6.3:They','ISAKSEN',I[0],I[1]-86,46,{k:'w',rot:0});man(560,540,LZ,'');ball(mix(610,Z[0]+52,u),mix(540,Z[1],u),20)};
q(6,3,[[0,'c_change',mid,[],{bg:1,g:t=>{sign(t,'s6.3:Trick','TRICK 2',960,200,150,{end:'s6.3:On-.1'});sign(t,'s6.3:Use','USE THE GRASS',960,560,170,{k:'s',end:'s6.3:On-.1'});if(t>at('s6.3:On')-.12)print('zac1',500,510,470,{t,r:'s6.3:On-.1',asp:1.4,v:[.5,.4,1],nm:'MATTIA ZACCAGNI'});const u=out(pr(t,'s6.3:On/2-.1',.35));if(u>0){X.save();X.translate(1420,510+(1-u)*140);X.globalAlpha=u;X.translate(-235,-329);gilt(470,658,20);const g=X.createLinearGradient(0,0,0,658);g.addColorStop(0,'#d21f35');g.addColorStop(1,'#8c0f22');X.fillStyle=g;X.fillRect(0,0,470,658);X.fillStyle='#fff';X.fillRect(130,0,70,658);X.fillRect(0,250,470,70);X.fillStyle='rgba(28,8,16,.93)';X.fillRect(0,582,470,76);txt('GUSTAV ISAKSEN',235,636,fitn('GUSTAV ISAKSEN',56,440),GOLD);X.restore()}sign(t,'s6.3:On-.05','LEFT',960,400,110,{k:'w'});sign(t,'s6.3:On/2-.05','RIGHT',960,600,110,{k:'w'})}}],['They','cag2',mid,[],{full:1,g:t=>{P2(t);sign(t,'s6.3:wide-.05','STAY WIDE. AND RUN',960,560,110)}}]]);
const P3=(t)=>{pitch();const v=io((t-at('s6.4:then')+.15)/1.1),w=BK(t),f=t>at('s6.4:door')-.1;[[1400,300],[1420,540],[1400,780]].forEach(([x,y])=>man(x,y+w,OP,''));man(1770,540,'#f2a93b','');man(1530,330+w,LZ,'');man(1550,760-w,LZ,'STRIKER');man(1500,130,LZ,'');line([880,650],[1590,560],v,LZ,1);X.save();X.shadowColor=LZ;X.shadowBlur=45;man(mix(880,1590,v),mix(650,560,v),LZ,'FRATTESI');X.restore();const u=io((t-at('s6.4:walks')+.1)/.7);ball(mix(1555,1600,u),mix(130,505,u),20)};
q(6,4,[[0,'c_vespa',mid,[['Trick','TRICK 3'],['late','THE LATE ONE','w']]],['Davide','fra4',[.535,.24,2],[['Davide','DAVIDE FRATTESI']]],['The/2','cag2',mid,[],{full:1,g:t=>{P3(t);sign(t,'s6.4:back-.05','THROUGH THE BACK DOOR',960,975,104)}}]]);
q(6,5,[[0,'fra6',[.5,.3,1.05],[['Six','6 GOALS','s']],{nm:'DAVIDE FRATTESI'}]]);
q(6,6,[[0,'c_party2',mid,[['party','EVERY PARTY HAS ONE','w']]],['he','c_cake',mid,[['cake','THE BEST PIECE']]]]);
q(6,7,[[0,'nos1',[.45,.25,1.05],[['Tijjani','TIJJANI|NOSLIN'],['best','THE BEST ONE ?','w']],{nm:'TIJJANI NOSLIN'}],['Seven','c_op1',mid,[],{bg:1,g:t=>{balls(t,'s6.7:Seven-.1','s6.7:goals+.5',7,7,360,430,200,84);sign(t,'s6.7:goals-.1','7 GOALS',960,700,170,{k:'s'});sign(t,'s6.7:Verona-.2','FROM VERONA',960,920,110,{k:'w'})}}]]);
/* 7 December */
q(7,0,[[0,'c_col1',mid,[['December','DECEMBER','w']]],['And/2','sup12',[.5,.25,1.05],[['month','ONE MONTH:|WE COME|BACK','s']]]]);
q(7,1,[[0,'c_op3',mid,[['owner','NOT FOR THE OWNER','r'],['team','FOR THE TEAM','s']]]]);
q(7,2,[[0,'c_op1',mid,[],{bg:1,g:t=>{bowl(t,.087,.62,'s7.2:the/2','s7.2:43+.3');crowdNo(t,'s7.2:the/2','s7.2:43+.3',6058,43168);sign(t,'s7.2:6th','6 DECEMBER',960,450,100,{k:'w'})}}]]);
q(7,3,[[0,'oli1',[.5,.4,1.05],[['see','AND THEN ?','w'],['Nil','0-2 !','r']]]]);
q(7,4,[[0,'oli2',mid,[['almost','FIRST TIME IN A YEAR ...','w'],['fault','... AND IT IS YOUR FAULT']]]]);
q(7,5,[[0,'oli7',[.5,.75,1.1],[['sang','THEY SANG'],['Two','2-2','s']]]]);
q(7,6,[[0,'c_col2',mid,[['derby','THE DERBY OF ROME','n']]],['64','oli18',mid,[['64','64,000 PEOPLE']]],['Noslin','nos2',[.33,.35,1.45],[['four','MINUTE 4: 1-0','s']]],['Then','c_spot',mid,[],{bg:1,g:t=>{print('zac1',560,470,540,{t,asp:1.4,v:[.5,.4,1],nm:'MATTIA ZACCAGNI'});sign(t,'s7.6:penalty-.05','PENALTY',1320,400,150);sign(t,'s7.6:Two-.05','2-1 !',1320,680,230,{k:'s'})}}]]);
q(7,7,[[0,'c_milan',mid,[['22nd','22 DECEMBER, MILAN','w']]],['the/2','mil2',mid,[['Super','THE SUPER CUP','n']]],['Isaksen','mil1',mid,[['Isaksen','ISAKSEN ! 1-0','s'],['again','AND AGAIN ! 2-0','s']]],['The/3','c_show',mid,[['first','FIRST TROPHY IN 7 YEARS']]]]);
/* 8 can they win it */
q(8,0,[[0,'oli14',mid,[['league','CHAMPIONS OF ITALY ?','w']]],['In','ch1',[.5,.3,1.05],[['1974','1974']],{nm:'GIORGIO CHINAGLIA'}],['And','eri1',[.5,.3,1.05],[['2000','2000'],['strangest','THE|STRANGEST|LAST DAY','n']],{nm:'SVEN-GÖRAN ERIKSSON'}]]);
q(8,1,[[0,'gat5',[.6,.45,1.35],[['two','JUVENTUS:|+2 POINTS','w']]],['They','per3',mid,[['Perugia','ONE WIN IN PERUGIA','r']]],['And','c_cloud2',mid,[['rain','AND THEN THE RAIN','n']]]]);
const RAIN=t=>{X.save();X.strokeStyle='rgba(215,232,245,.55)';X.lineWidth=3;X.beginPath();for(let i=0;i<150;i++){const x=(rnd(i)*2100-t*260)%2100,y=(rnd(i+500)*1300+t*1900*(.8+rnd(i+90)*.4))%1300-120;X.moveTo((x+2100)%2100,y);X.lineTo((x+2100)%2100-10,y+62)}X.stroke();X.restore()};
q(8,2,[[0,'per1',mid,[['hour','STOPPED FOR AN HOUR','w']],{full:1,dim:.35,g:RAIN}],['The/2','c_lake2',mid,[['lake','A LAKE','s']],{g:RAIN}]]);
q(8,3,[[0,'oli11',mid,[['already','LAZIO: ALREADY WON','s']]],['The','c_umb2',mid,[['waited','WAITING ...','w']]],['The/3','c_rad1',mid,[['radios','LISTENING ...']]]]);
q(8,4,[[0,'c_kick',mid,[],{bg:1,g:t=>{beam(960);sign(t,'s8.4:scored-.1','PERUGIA 1  JUVENTUS 0',960,430,130,{k:'w'});sign(t,'s8.4:champions-.1','LAZIO: CHAMPIONS !',960,680,150,{k:'s'})}}]]);
q(8,5,[[0,'c_cloud',mid,[['best','BEST PLAYER|OF THE SEASON','w'],['cloud','A CLOUD !']],{port:1}]]);
q(8,6,[[0,'alb1',mid,[['careful','BE CAREFUL','r']]],['They','oli17',mid,[],{dim:.5,g:t=>hbars(t,'GOALS IN 16 MATCHES',[['s8.6:forty-.1','THEY SCORED',40,'40',LZ],['s8.6:chances-.1','THE CHANCES WERE WORTH',27,'27','#e9b949']],42)}],['That','c_vespa2',mid,[['tired','LUCK GETS TIRED','w']]]]);
q(8,7,[[0,'c_closed',mid,[['closed','JANUARY: CLOSED ?','w']]],['The/2','c_euro',[.3,.6,1.5],[['five','A GAP OF 5 MILLION EUROS','r']]],['The/3','lotC',[.5,.4,1],[['no','"THERE IS|NO BAN"']],{nm:'CLAUDIO LOTITO',port:1}]]);
q(8,8,[[0,'c_open',mid,[['opens','IF IT OPENS','w']]],['they','fra5',[.17,.25,2],[['Frattesi','KEEP FRATTESI'],['ten','€10 MILLION','n'],['midfielder','+ 1 MIDFIELDER','w'],['rumour','THIS IS A RUMOUR','r']],{full:1}]]);
/* 9 the end */
q(9,0,[[0,'c_eagle',mid,[['fans','THE FANS:','w'],['One','ONE MONTH','n']]],['December','oli15',mid,[['over','DECEMBER IS OVER','r']]]]);
q(9,1,[[0,'oli19',[.5,.6,1.3],[['title','PLAYING FOR THE TITLE','s'],['silent','IN SILENCE','w']]]]);
q(9,2,[[0,'gat10',[.5,.35,1],[['said','GENNARO|GATTUSO','w'],['For','"FOOTBALL|WITHOUT FANS|IS NOT|FOOTBALL"']],{nm:'GENNARO GATTUSO'}]]);
q(9,3,[[0,'c_op1',mid,[],{bg:1,g:t=>{tags(t,[['s9.3:Go-.1','GO IN','AND SING'],['s9.3:stay-.1','STAY OUT','UNTIL HE SELLS']],400,'#f8f0dc');sign(t,'s9.3:comments-.2','WRITE IT IN THE COMMENTS',960,800,120,{k:'n'})}}],['And/2','op4',mid,[['next','WHAT NEXT ?','w']]]]);
q(9,4,[[0,'torta',mid,[['Subscribe','SUBSCRIBE','n'],['friend','SEND IT TO A FRIEND']]]]);
q(9,5,[[0,'c_seat3',[.6,.6,1.4],[['staying','THANK YOU !','w']]],['In','c_op1',mid,[],{bg:1,g:t=>{bowl(t,0,1,'s9.5:theatre','s9.5:full+.2');sign(t,'s9.5:full-.1','FULL HOUSE',960,450,130)}}]]);
for(let i=2;i<10;i++){const a=at('s'+i+'.0')-.2;ACTS.push(a);cue('curtain',a-.35)}
['s1.3:On','s7.2:the/2'].forEach(r=>cue('seats',r));cue('phone','s2.3:three');cue('phone','s2.4+.1');['s8.1:rain','s8.2+.1'].forEach(r=>cue('rain',r));['s6.4:walks','s6.3:They','s7.7:Isaksen','s7.7:again'].forEach(r=>cue('kick',r));['s8.4:champions','s7.7:first','s9.5:full'].forEach(r=>cue('clap',r));
['zac1','sc74'].forEach(k=>USED.add(k));
