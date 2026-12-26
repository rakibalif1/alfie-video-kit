// the film: every club at its lowest point. pictures: see ../credits.json
const FRONTP=[];['xnew2','team','hul5','bha3','ars1','ars2'].forEach(use);const PR=(r,n,rot,f)=>{use(n);scene(r,(t,u)=>{desk();const z=1+.012*(t-at(r));X.save();X.translate(960,500);X.scale(z,z);X.translate(-960,-500);paste(n,960,480,1180,{rot,r,t});X.restore();f(t)},'desk')};const Fr=(r,o)=>{use(o.p);FRONTP.push(o.p);front(r,o)};
const S=(r,s,x,y,z,o)=>{cue('stamp',r);return t=>strip(t,r,s,x,y,z,o)},R_=(r,s,x,y,z,o)=>{cue('stamp',r);return t=>redS(t,r,s,x,y,z,o)};
const A=(...f)=>(t,m,u)=>f.forEach(q=>q(t,m,u));
const RES=(r,name,lv,pos,o)=>{cue('tick',at(r)+.75);return t=>result(t,r,name,lv,pos,o)};
const PEN=(r,P,o)=>{cue('pen',r);return t=>pen(t,r,P,o)},HAND=(r,s,x,y,z,o)=>{cue('pen',r);return t=>hand(t,r,s,x,y,z,o)},BIG=(r,s,x,y,z,c,o)=>{cue('stamp',r);return t=>big(t,r,s,x,y,z,c,o)};
// ---------------- opening
Fr(-.5,{h:['ONE SEASON','TO FORGET'],p:'crowd',d:'Page 1',fly:'drop',rot:-1.5,push:'s0.0:would-.2',on:t=>burn(pr(t,'s0.0:burn-.15',1.5)),clean:1});cue('burn','s0.0:burn-.2');
Fr('s0.1-.1',{h:'LOST 9-1',p:'ice',d:'On ice',fly:'left',rot:1.4,mk:(t,P)=>{const a=P.m(800,P.e.y-140);pen(t,'s0.1:ice-.1',ring(a[0],a[1],640,150),{w:16})}});cue('pen','s0.1:ice-.1');
Fr('s0.1:table-.35',{h:'MINUS 17',p:'pier',d:'Before the first match',fly:'spin',rot:-1.2,mk:mUnder('s0.1:seventeen-.1',150,1450)});cue('pen','s0.1:seventeen-.1');
const T98=(n1,n2)=>[[20,'Swansea City',50],[21,'Cardiff City',50],[22,n1,41],[23,n2,35],[24,'Doncaster Rovers',20]];
table('s0.1:nineteen-.2',{title:'LEVEL 4, FINAL TABLE',sub:'May 1998. The last floor of the league',rows:T98('?  ?  ?','?  ?  ?'),z:1.22,y0:400,y1:415,hl:[],on:t=>{pen(t,'s0.1:two-.05',ring(960,700,850,125),{w:20})}});cue('pen','s0.1:two-.05');
shot('s0.1:today-.1','plstad',[.5,.5,1.05],[.5,.5,1.2],A(R_('s0.1:both','BOTH ARE HERE TODAY',960,560,150,{rot:-3})));
Fr('s0.2-.1',{h:['20 CLUBS.','20 BAD YEARS.'],p:'newspapers',d:'All of them',fly:'spin',push:'s0.2:every-.2',on:(t,z)=>{if(z>.9){strip(t,'s0.2:not-.1','not so bad',560,380,150,{rot:-5});redS(t,'s0.2:oh-.1','OH NO',1340,650,280,{rot:5})}}});cue('stamp','s0.2:not-.1');cue('stamp','s0.2:oh-.1');
shot('s0.2:your-.1','fans1',[.45,.5,1.1],[.55,.5,1.25],A(S('s0.2:nobody-.1','NOBODY ESCAPES',960,860,170)));
floors('s0.3',1,1,{});floors('s0.3:level/2-.25',1,4,{at2:'s0.3:level/2+.25'});
scene('s0.3:fall-.1',(t,u)=>{SC.find(q=>q[2]=='s0.3:level/2-.25')[1](t,9);X.fillStyle='rgba(10,8,7,.72)';X.fillRect(0,0,W,H);ball(960+u*60,-80+u*u*620+u*200,90,u*7);redS(t,'s0.3:out-.15','OUT',960,520,420,{rot:-6})},'floors');cue('whoosh','s0.3:fall');cue('stamp','s0.3:out-.15');
// ---------------- 20 Arsenal
CLUBAT.push([at('s1.0')-.45,20]);shot('s1.0-.45','xone',[.55,.2,1.35],[.42,.85,1.1],A(S('s1.0:less-.1','THE SMALLEST FALL',1240,900,110)));cue('whoosh','s1.0-.4');
Fr('s1.0:But-.35',{h:'LOST 8-0',p:'ars1',d:'12 December 1896',push:'s1.1-.1',on:(t,z)=>z>.9&&strip(t,'s1.1:eighteen-.1','STARTED BY GUN FACTORY WORKERS',960,950,84),mk:(t,P)=>{const a=P.m(1075,P.e.y-110);pen(t,'s1.0:eight-.1',ring(a[0],a[1],300,130),{w:16})}});cue('pen','s1.0:eight-.1');
shot('s1.1:they-.1','lough',[.5,.5,1.05],[.5,.45,1.2],A(S('s1.1:Loughborough-.1','LOUGHBOROUGH 8, ARSENAL 0',960,900,110)));
shot('s1.1:now-.1','ars2',[.4,.5,1.1],[.6,.5,1.25],A(HAND('s1.1:same-.1','the same day',960,300,170),R_('s1.1:Five-.1','ARSENAL 5-0',960,800,220,{rot:-3})));
scene('s1.1:two-.25',(t,u)=>{desk();paste('ars1',500,480,800,{rot:-4,r:'s1.1:two-.2',t});paste('ars2',1420,480,800,{rot:4,r:'s1.1:two+.1',t});redS(t,'s1.1:teams-.1','LOST 0-8',500,860,130,{rot:-4});strip(t,'s1.1:teams+.15','WON 5-0',1420,860,130,{rot:3})});cue('stamp','s1.1:two-.2');cue('stamp','s1.1:teams-.1');
shot('s1.2-.1','highb',[.5,.5,1.1],[.5,.4,1.25],A(RES('s1.2:tenth-.3','Arsenal',2,'10th')));
Fr('s1.2:little-.45',{h:'WON 12-0',p:'ars3',d:'12 March 1900',fly:'right',rot:1.2,n:0,push:'s1.2:Arsenal/2+1.1',mk:mUnder('s1.2:twelve-.1',160,1440),on:(t,z)=>z>.9&&hand(t,'s1.2:forgotten-.4','not forgotten.',960,860,150)});cue('pen','s1.2:twelve-.1');cue('pen','s1.2:forgotten-.4');
// ---------------- 19 Liverpool
Fr('s2.0-.45',{h:'NINE ON ICE',p:'ice',d:'11 December 1954',n:19,fly:'up',rot:1.2,push:'s2.0:ice-.1'});
shot('s2.1-.1','stand',[.5,.5,1.05],[.5,.5,1.2],A(HAND('s2.1:Birmingham','Birmingham City',960,930,130)));
shot('s2.1:pitch-.1','frost',[.5,.6,1.1],[.5,.5,1.3],A(R_('s2.1:nine-.1','9-1',960,480,420,{rot:-5})));
shot('s2.1:they-.1','kop',[.5,.45,1.05],[.5,.5,1.18],A(RES('s2.1:eleventh-.3','Liverpool',2,'11th')));
shot('s2.2-.1','goodi',[.5,.3,1.0],[.45,.28,1.12],A(HAND('s2.2:Everton-.1','at Everton',960,220,130),S('s2.2:four-.1','EVERTON 0, LIVERPOOL 4',960,880,120)));
shot('s2.2:Nine-.1','lfans',[.5,.75,1.0],[.5,.7,1.15],A(R_('s2.2:champions-.1','CHAMPIONS 1964',960,890,170)));
// ---------------- 18 Tottenham
Fr('s3.0-.45',{h:'NEVER AGAIN',p:'cup02',d:'The year 1901',n:18,fly:'spin',push:'s3.0:done-.1'});
shot('s3.1-.1','cup01',[.4,.5,1.1],[.6,.5,1.25],A(S('s3.1:won-.1','FA CUP WINNERS 1901',960,880,140),HAND('s3.1:before-.1','not even in the league!',960,200,120)));
shot('s3.1:no-.1','spurs',[.5,.5,1.05],[.45,.5,1.2]);
shot('s3.2-.1','spurs2',[.5,.5,1.05],[.5,.5,1.2],A(RES('s3.2:twelfth-.3','Tottenham',2,'12th')));
Fr('s3.2:manager-.4',{h:'BOSS QUITS',p:'office',d:'November 1929',fly:'left',rot:-1.4,push:'s3.2:then-.1',on:(t,z)=>z>.9&&(strip(t,'s3.2:stayed-.1','AND STAYS.',960,860,170))});cue('stamp','s3.2:stayed-.1');
// ---------------- 17 Everton
Fr('s4.0-.45',{h:'4-0 DOWN',p:'eve1',d:'Half time',n:17,fly:'right',rot:1.3,push:'s4.0:would-.15',on:(t,z)=>z>.9&&hand(t,'s4.0:go-.1','home?',960,560,320)});cue('pen','s4.0:go-.1');
shot('s4.1-.1','eve2',[.5,.5,1.05],[.5,.45,1.25],A((t)=>{const n=['s4.1:once','s4.1:twice','s4.1:three'].filter(r=>t>=at(r)-.05).length;const last=n?['s4.1:once','s4.1:twice','s4.1:three'][n-1]:'s4.1:Bolton';if(t>at('s4.1:Bolton'))strip(t,at(last)-.05,`BOLTON 4, EVERTON ${n}`,960,880,140,{from:1.25})},R_('s4.1:lose-.1','OUT',960,430,330,{rot:-7})));for(const w of['once','twice','three'])cue('kick','s4.1:'+w);
shot('s4.2-.1','hudd',[.5,.5,1.05],[.5,.5,1.2],A(S('s4.2:eight-.1','HUDDERSFIELD 8, EVERTON 2',960,240,110),RES('s4.2:sixteenth-.3','Everton',2,'16th')));
shot('s4.2:One-.1','eve3',[.45,.5,1.05],[.55,.5,1.2]);
shot('s4.2:never-.15','joyc',[.5,.3,1.0],[.5,.35,1.12],A(S('s4.2:never-.1','UP SINCE 1954',960,930,150)));
// ---------------- 16 Chelsea
Fr('s5.0-.45',{h:'CLUB FOR SALE: £1',p:'xche',d:'The year 1982',n:16,fly:'drop',push:'s5.0:whole-.2'});
shot('s5.1-.1','che1',[.5,.28,1.0],[.5,.62,1.0]);
shot('s5.1:two-.15','xche3',[.5,.5,1.05],[.5,.5,1.25],A(S('s5.1:nil-.1','BOLTON 0, CHELSEA 0',960,880,140,{end:'s5.1:scores-.1'}),HAND('s5.1:minute-.1',"72'",960,430,300,{end:'s5.1:Clive-.1'}),t=>goalFx(t,'s5.1:scores',{y:430,pre:.9}),R_('s5.1:scores-.1','BOLTON 0, CHELSEA 1',960,880,150)));cue('kick','s5.1:scores-.15');cue('cheer','s5.1:scores');
shot('s5.2-.1','che2',[.5,.5,1.05],[.55,.5,1.2],A(RES('s5.2:eighteenth-.3','Chelsea',2,'18th')));
shot('s5.2:twenty-.1','xche11',[.5,.45,1.0],[.5,.5,1.2],A(HAND('s5.2:twenty+.3','a Chelsea team, long before',1040,140,110),R_('s5.2:champions-.1','CHAMPIONS OF EUROPE 2012',960,880,120)));
// ---------------- 14 Newcastle / Manchester United
const VS=(t,u,q)=>{desk();paste('xnew2',490,470,840,{rot:-4,r:q[0],t});paste('team',1430,470,840,{rot:4,r:q[1],t});strip(t,q[0],'NEWCASTLE',490,820,120,{rot:-4});strip(t,q[1],'MAN UNITED',1430,820,120,{rot:4})};
scene('s6.0-.45',(t,u)=>{VS(t,u,[at('s6.0')-.4,at('s6.0')-.2]);redS(t,'s6.0:say-.1','SAY IT NOW',960,970,120,{rot:-2});badge('?',960,300,120,cl((t-at('s6.0:worse')+.2)/.3))},'desk');CLUBAT.push([at('s6.0-.45'),14]);cue('stamp','s6.0-.4');cue('stamp','s6.0:say-.1');
Fr('s6.1-.3',{h:'KEEGAN IS HERE',p:'keeg',d:'February 1992',fly:'left',push:'s6.1:Keegan+.2',on:(t,z)=>z>.9&&strip(t,'s6.1:help-.1','KEVIN KEEGAN, 1951-2026',960,965,110)});
shot('s6.1:last-.3','leic',[.5,.5,1.05],[.5,.5,1.2],A(S('s6.1:late-.1','LEICESTER 1, NEWCASTLE 2',960,880,120),HAND('s6.1:own-.1','own goal!',960,330,200)));cue('kick','s6.1:own-.2');
shot('s6.1:next-.1','new2',[.45,.5,1.05],[.55,.5,1.2],A(R_('s6.1:eleven-.1','11 WINS IN A ROW',960,860,170)));
Fr('s6.2-.3',{h:['WIN OR','GO DOWN'],p:'mill',d:'5 May 1934',fly:'right',rot:1.3,push:'s6.2:Millwall+.4'});
shot('s6.2:they-.1','hoops',[.5,.45,1.05],[.5,.45,1.2],A(HAND('s6.2:cherry-.1','new shirts, new luck?',960,930,120)));
shot('s6.2:United/3-.15','mun2',[.5,.5,1.05],[.5,.5,1.2],A(R_('s6.2:two-.1','MILLWALL 0, UNITED 2',960,860,150)));cue('cheer','s6.2:two');
scene('s6.3-.2',(t,u)=>{VS(t,u,[-1,-1]);redS(t,'s6.3:twentieth-.1','20th',490,500,300,{rot:-6});redS(t,'s6.3:twentieth/2-.1','20th',1430,500,300,{rot:5});strip(t,'s6.3:draw-.15','A DRAW',960,985,150,{rot:-2})},'desk');for(const w of['twentieth-.1','twentieth/2-.1','draw-.15'])cue('stamp','s6.3:'+w);
// ---------------- floor three, 13 Manchester City
shot('s7.0-.2','fogkeeper',[.5,.4,1.05],[.5,.4,1.2],A(HAND('s7.0:hold-.1','hold on!',960,860,230)));
floors('s7.0:From-.25',2,3,{at2:'s7.0:down-.1'});
Fr('s7.1-.45',{h:'LOST AT YORK',p:'york',d:'19 December 1998',n:13,push:'s7.1:York-.1'});
shot('s7.1:level-.1','york2',[.5,.5,1.05],[.5,.5,1.2],A(S('s7.1:level-.05','IN LEVEL 3',960,860,170)));
shot('s7.1:other-.2','manc',[.4,.5,1.05],[.6,.5,1.2],A(HAND('s7.1:three-.1','3 trophies',960,420,260)));
shot('s7.2-.1','maine',[.5,.5,1.05],[.5,.5,1.2],A(RES('s7.2:third-.3','Manchester City',3,'3rd')));
shot('s7.2:play-.1','wembold',[.5,.5,1.05],[.5,.45,1.25],A(t=>{const n=['s7.2:score','s7.2:again'].filter(r=>t>=at(r)-.05).length;if(t>at('s7.2:two-.1'))strip(t,at(n==2?'s7.2:again':n==1?'s7.2:score':'s7.2:two')-.05,`GILLINGHAM 2, CITY ${n}`,960,880,140,{from:1.25})},HAND('s7.2:Ninety-.1',"90'",960,440,300,{end:'s7.2:two+.3'}),t=>goalFx(t,'s7.2:score',{y:430,pre:.7,keep:1.0,gx:-.5,from:1}),t=>goalFx(t,'s7.2:again',{y:430,pre:.7,keep:1.1,gx:.5,gy:.3}),R_('s7.2:City/2-.05','CITY WIN',960,440,300,{rot:-5})));cue('kick','s7.2:score');cue('kick','s7.2:again');cue('cheer','s7.2:again');
shot('s7.3-.1','safe',[.5,.38,1.0],[.5,.37,1.1],A(R_('s7.3:champions-.1','CHAMPIONS 2012',960,860,170),HAND('s7.3:added-.1','of course.',1540,170,140)));
// ---------------- 12 Villa
Fr('s8.0-.45',{h:'UNITED ARE OUT',p:'avl1',d:'The League Cup',n:12,fly:'up',push:'s8.0:knocked-.1'});
shot('s8.1-.1','avl2',[.5,.5,1.05],[.5,.5,1.2]);
PR('s8.1:final-.2','wemb71',-2.5,A(RES('s8.1:fourth-.3','Aston Villa',3,'4th')));
shot('s8.2-.1','ticket',[.5,.5,1.05],[.5,.5,1.2]);
shot('s8.2:next-.1','avl3',[.4,.5,1.05],[.6,.5,1.25],A(S('s8.2:forty-.1','48,000 PEOPLE',960,860,190)));
shot('s8.2:eleven-.1','avl4',[.5,.5,1.05],[.5,.45,1.2],A(R_('s8.2:champions-.1','CHAMPIONS OF EUROPE 1982',960,880,120)));
// ---------------- 11 Leeds
Fr('s9.0-.45',{h:'MINUS 15',p:'xlee',d:'August 2007',n:11,fly:'drop',push:'s9.1-.1',mk:mUnder('s9.0:minus-.1',160,1440)});cue('pen','s9.0:minus-.1');
shot('s9.1:Six-.1','xhigh',[.4,.45,1.05],[.6,.45,1.25],A(HAND('s9.1:Champions-.1','2001: Champions League',960,220,120)));
shot('s9.1:Now-.1','xjoy2',[.6,.6,1.05],[.72,.68,1.5],A(R_('s9.1:minus-.1','START: -15',960,250,170,{end:'s9.1:they/3-.1'}),t=>{const a=at('s9.1:win'),n=Math.min(7,Math.floor((t-a)/.18)+1);if(t>a)for(let i=0;i<n;i++)badge('W',270+i*230,840,100,cl((t-a-i*.18)/.2))}));for(let i=0;i<7;i++)cue('tick',at('s9.1:win')+i*.18);
shot('s9.2-.1','xlee2',[.5,.52,1.55],[.56,.52,2.0],A(RES('s9.2:fifth-.3','Leeds United',3,'5th'),HAND('s9.2:second-.1','should be 2nd',1330,300,130)));
shot('s9.2:play-.3','wembley',[.5,.5,1.05],[.5,.5,1.2],A(S('s9.2:lost-.1','DONCASTER 1, LEEDS 0',960,860,140)));
// ---------------- 10 Forest
Fr('s10.0-.45',{h:'A NEW RECORD',p:'nfo1',d:'Nobody wants it',n:10,fly:'left',push:'s10.0:nobody-.1'});
shot('s10.1-.1','clough',[.5,.4,1.05],[.5,.4,1.2],A(S('s10.1:Europe-.1','CHAMPIONS OF EUROPE 1979, 1980',960,880,100)));
shot('s10.1:first-.1','nfo2',[.5,.5,1.05],[.5,.5,1.2],A(HAND('s10.1:third-.1','level 3?!',960,360,230)));
shot('s10.1:One-.1','yeov',[.5,.5,1.05],[.5,.5,1.2],A(S('s10.1:three-.1','YEOVIL 3, FOREST 0',960,860,150)));
shot('s10.2-.1','nfo3',[.5,.5,1.05],[.5,.5,1.2],A(RES('s10.2:seventh-.3','Nottm Forest',3,'7th',{end:'s10.2:but-.05'}),R_('s10.2:semi-.2','EUROPEAN SEMI-FINAL 2026',960,860,120)));
// ---------------- 9 Sunderland
Fr('s11.0-.45',{h:'FOOTBALL STOPS',p:'xoff',d:'Spring 2020',n:9,fly:'spin',push:'s11.0:nobody-.1'});
shot('s11.1-.1','xmap',[.4,.45,1.0],[.62,.5,1.3],A(HAND('s11.1:Sunderland','Sunderland',1300,250,170)));
shot('s11.1:spring-.15','sun2',[.5,.45,1.0],[.45,.42,1.15],A(HAND('s11.1:football-.1','closed.',1500,250,190)));
shot('s11.1:final-.2','calc',[.5,.5,1.05],[.5,.5,1.2],A(S('s11.1:Points-.1','59 POINTS : 36 MATCHES',960,250,120),RES('s11.1:eighth-.3','Sunderland',3,'8th')));
shot('s11.2-.1','xcrowd',[.5,.5,1.0],[.5,.62,1.35],A(S('s11.2:forty-.1','46,039 PEOPLE. IN LEVEL 3',960,860,120)));
shot('s11.2:And-.1','sun4',[.5,.5,1.05],[.5,.5,1.2],A(R_('s11.2:seventh-.1','7th IN 2026',960,840,190)));
// ---------------- 8 Ipswich
Fr('s12.0-.45',{h:'LIKE A FILM',p:'ips1',d:'The year 1952',n:8,fly:'up',rot:1.2,push:'s12.0:nobody-.1'});
shot('s12.1-.1','ips2',[.5,.5,1.05],[.5,.5,1.2],A(RES('s12.1:seventeenth-.3','Ipswich Town',3,'17th')));
shot('s12.1:Then-.1','ramsey',[.5,.35,1.05],[.5,.35,1.15],A(S('s12.1:Alf-.1','ALF RAMSEY',960,900,150)));
floors('s12.2-.1',3,1,{at2:'s12.2:up-.1',big:t=>redS(t,'s12.2:champions-.1','CHAMPIONS 1962',960,560,230,{rot:-4})});cue('stamp','s12.2:champions-.1');cue('cheer','s12.2:champions');
shot('s12.2:four-.3','wc66',[.5,.45,1.05],[.5,.45,1.2],A(R_('s12.2:World-.1','WORLD CUP 1966',960,880,170)));
// ---------------- floor four, 7 Coventry
floors('s13.0-.2',3,4,{at2:'s13.0:dark-.1'});
Fr('s13.1-.45',{h:'A GIANT IS COMING',p:'cov1',d:'6 January 2018',n:7,push:'s13.1:January-.1'});
shot('s13.1:they-.1','xwalk',[.45,.5,1.05],[.55,.5,1.2],A(HAND('s13.1:Stoke-.1','Stoke City',960,900,170)));
shot('s13.1:Coventry/2-.15','cov2',[.5,.5,1.05],[.5,.5,1.2],A(S('s13.1:two-.1','COVENTRY 2, STOKE 1',960,860,150)));cue('cheer','s13.1:two');
PR('s13.2-.1','cov3',-2,A(RES('s13.2:sixth-.3','Coventry City',4,'6th')));
shot('s13.2:first-.3','cov4',[.45,.5,1.05],[.55,.5,1.2],A(HAND('s13.2:fifty-.1','after 51 years',960,300,190),R_('s13.2:back-.1','PREMIER LEAGUE 2026',960,860,140)));
// ---------------- 6 Palace
Fr('s14.0-.45',{h:'WON 9-0',p:'cry1',d:'10 October 1959',n:6,fly:'right',rot:1.2,push:'s14.0:worst-.1'});
shot('s14.1-.1','cry2',[.4,.42,1.0],[.45,.42,1.08],A(S('s14.1:Nine-.1','PALACE 9, BARROW 0',1180,930,110))); 
shot('s14.1:and-.15','xpal',[.5,.4,1.0],[.5,.4,1.15],A(RES('s14.1:eighth-.3','Crystal Palace',4,'8th')));
shot('s14.2-.1','flood',[.5,.7,1.05],[.5,.8,1.25]);
shot('s14.2:Real-.2','real',[.5,.62,1.0],[.5,.62,1.08],A(S('s14.2:Real-.1','REAL MADRID',960,985,130)));
shot('s14.2:Puskas-.15','pusk',[.45,.5,1.0],[.45,.48,1.08],A(S('s14.2:Puskas-.05','FERENC PUSKAS',960,960,130)));
shot('s14.2:Di-.15','dist',[.5,.42,1.0],[.5,.42,1.08],A(S('s14.2:Di-.05','ALFREDO DI STEFANO',960,920,130,{end:'s14.2:Palace-.1'}),S('s14.2:Palace-.05','PALACE 3, REAL MADRID 4',960,920,120)));
shot('s14.2:and/3-.1','cry3',[.5,.5,1.05],[.5,.5,1.2],A(R_('s14.2:won-.1','EUROPEAN CUP WINNERS 2026',960,860,110)));
// ---------------- 5 Fulham
Fr('s15.0-.45',{h:'91st v 92nd',p:'xful',d:'3 February 1996',n:5,fly:'spin',push:'s15.0:nineteen-.1'});
shot('s15.0:team-.2','xtoss',[.5,.4,1.05],[.5,.4,1.25],A(S('s15.0:ninety/2-.1','91st',420,880,190,{rot:-3}),S('s15.0:ninety/3-.1','92nd',1480,880,190,{rot:3})));
shot('s15.1-.1','xful2',[.4,.4,1.15],[.5,.42,1.5]);
shot('s15.1:lost-.2','torq2',[.5,.25,1.0],[.6,.3,1.1],A(R_('s15.1:Two-.1','TORQUAY 2, FULHAM 1',960,860,140)));
shot('s15.2-.1','ful2',[.5,.5,1.05],[.5,.5,1.2],A(RES('s15.2:seventeenth-.3','Fulham',4,'17th')));
shot('s15.2:Fourteen-.1','ful3',[.5,.5,1.05],[.5,.5,1.2],A(R_('s15.2:final-.2','EUROPEAN FINAL 2010',960,860,140)));
// ---------------- 4 Brentford
Fr('s16.0-.45',{h:'SOLD TO UNITED',p:'bre1',d:'December 1973',n:4,fly:'left',push:'s16.0:worst-.1'});
shot('s16.1-.1','bre2',[.5,.5,1.05],[.5,.5,1.2]);
shot('s16.1:bottom-.4','rainman',[.45,.6,1.05],[.55,.6,1.25],A(S('s16.1:bottom-.1','92nd OF 92',960,900,170)));
shot('s16.1:they/2-.1','mun3',[.5,.5,1.05],[.5,.5,1.2],A(R_('s16.1:down-.15','UNITED GO DOWN TOO',960,860,140)));
shot('s16.2-.1','bre3',[.5,.5,1.05],[.5,.5,1.2],A(RES('s16.2:nineteenth-.3','Brentford',4,'19th')));
shot('s16.2:Four-.15','pub',[.5,.5,1.05],[.5,.45,1.2],A(t=>{[[260,240],[1660,240],[260,840],[1660,840]].forEach((q,i)=>strip(t,at('s16.2:pub')-.1+i*.16,'PUB',q[0],q[1],120,{rot:i%2?4:-4}))},HAND('s16.2:helps-.1','it helps.',960,560,220)));for(let i=0;i<4;i++)cue('stamp',at('s16.2:pub')-.1+i*.16);
// ---------------- 3 Bournemouth
Fr('s17.0-.45',{h:'MINUS 17',p:'pier',d:'August 2008',n:3,fly:'drop',mk:mUnder('s17.0:minus-.1',150,1450),push:'s17.1-.1'});cue('pen','s17.0:minus-.1');
shot('s17.1:Minus-.1','bou1',[.5,.5,1.05],[.5,.5,1.2],A(R_('s17.1:Minus-.05','-17 POINTS',960,250,180)));
shot('s17.1:they-.1','howe',[.5,.42,1.3],[.47,.36,1.75],A(S('s17.1:Eddie-.1','EDDIE HOWE (31 THEN)',960,930,120)));
shot('s17.2-.1','xnew',[.5,.42,1.05],[.55,.45,1.35],A(S('s17.2:one-.1','BOURNEMOUTH 1, GRIMSBY 1',960,880,120),HAND('s17.2:ten-.1',"80'",960,430,300)));
shot('s17.2:ball-.15','xnet',[.62,.45,1.0],[.42,.4,1.25],A(HAND('s17.2:thirty-.1','36 years old',1350,930,130,{end:'s17.2:scores-.8'}),R_('s17.2:scores-.1','BOURNEMOUTH 2, GRIMSBY 1',960,880,130)));cue('kick','s17.2:scores-.15');cue('cheer','s17.2:scores');
shot('s17.2:Bournemouth-.1','bou4',[.5,.35,1.0],[.5,.35,1.12],A(HAND('s17.2:safe-.1','SAFE!',960,330,300)));
shot('s17.3-.1','xjoy',[.5,.6,1.0],[.5,.72,1.3],A(RES('s17.3:twenty-.3','Bournemouth',4,'21st',{end:'s17.3:Six-.05'}),R_('s17.3:Premier-.1','PREMIER LEAGUE 2015',960,860,140)));
// ---------------- 2 Hull
table('s18.0-.3',{title:'LEVEL 4, FINAL TABLE',sub:'May 1998. The last floor of the league',rows:T98('?  ?  ?','?  ?  ?'),z:1.22,y0:400,y1:415,hl:[],on:t=>pen(t,'s18.0:two/2-.05',ring(960,700,850,125),{w:20})});cue('pen','s18.0:two/2-.05');CLUBAT.push([at('s18.0-.3'),0]);
Fr('s18.1-.45',{h:'HULL: 22nd OF 24',p:'hul1',d:'May 1998',n:2,fly:'up',push:'s18.1:nineteen-.1'});
shot('s18.1:twenty-.2','hul2',[.5,.5,1.05],[.5,.5,1.2],A(HAND('s18.1:twenty+.2','their old ground, now gone',1100,200,120),RES('s18.1:twenty-.15','Hull City',4,'22nd')));
shot('s18.1:owner-.2','court',[.45,.42,1.0],[.5,.42,1.1],A(HAND('s18.1:tennis-.1','a tennis star',1330,330,150)));
shot('s18.2-.15','balls',[.5,.35,1.0],[.5,.35,1.15],A(R_('s18.2:Tennis-.1','TENNIS BALLS!',960,250,200,{rot:-3})));
shot('s18.2:they-.15','xpitch',[.5,.5,1.05],[.5,.5,1.2],t=>{const a=at('s18.2:they')-.1;for(let i=0;i<26;i++){const u=t-a-i*.07;if(u<0||u>3)continue;const x0=(i%2?-60:W+60),x=mix(x0,200+rnd(i)*1520,cl(u/1.1)),g=780+rnd(i+40)*240,y=u<1.1?g-Math.sin(cl(u/1.1)*Math.PI)*(420+rnd(i+9)*300)-(1-cl(u/1.1))*200:g-Math.abs(Math.sin((u-1.1)*6))*60*Math.exp(-(u-1.1)*2.4),r=18+(g-780)*.07;X.save();X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=12;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle='#d7e64a';X.fill();X.shadowColor='transparent';X.clip();X.strokeStyle='#fff';X.lineWidth=r*.16;X.beginPath();X.arc(x-r*1.1,y,r,0,7);X.stroke();X.beginPath();X.arc(x+r*1.1,y,r,0,7);X.stroke();X.restore()}});for(let i=0;i<9;i++)cue('tick',at('s18.2:they')+.9+i*.17);
shot('s18.2:match-.15','refwait',[.5,.5,1.1],[.5,.5,1.25],A(HAND('s18.2:match-.1','please wait',1480,170,150)));
Fr('s18.2:same-.4',{h:'CLUB SOLD',p:'xdeal',d:'November 1998',fly:'right',rot:1.2});
// ---------------- 1 Brighton
Fr('s19.0-.45',{h:['LAST OF ALL','92 CLUBS'],p:'gull',d:'December 1996',n:1,fly:'spin',push:'s19.0:December-.1'});
shot('s19.0:eleven-.2','bha1',[.5,.5,1.05],[.5,.5,1.2],A(S('s19.0:eleven-.1','11 POINTS BEHIND',960,250,150),R_('s19.0:sold-.15','SOLD',960,720,340,{rot:-7})));
Fr('s19.1-.35',{h:['LOSER','GOES OUT'],p:'heref',d:'3 May 1997',fly:'left',push:'s19.1:Hereford-.1'});
shot('s19.1:loser-.15','heref2',[.5,.5,1.05],[.5,.5,1.3],A(S('s19.1:one-.1','HEREFORD 1, BRIGHTON 0',960,880,130,{end:'s19.1:scores-.1'}),t=>goalFx(t,'s19.1:scores',{y:430,pre:1,gx:-.45,from:1}),R_('s19.1:scores-.1','HEREFORD 1, BRIGHTON 1',960,880,135)));cue('kick','s19.1:scores-.15');cue('cheer','s19.1:scores');
scene('s19.1:they-.1',(t,u)=>{desk();hand(t,'s19.1:they+.8','so... who goes out?',960,780,190,{end:'s19.1:scored-.1'});for(const[i,n,p,g,r]of[[0,'HEREFORD',47,50,'s19.1:they-.1'],[1,'BRIGHTON',47,53,'s19.1:they+.1']]){const x=490+i*940;strip(t,r,n,x,230,150,{rot:i?2:-2});strip(t,at(r)+.25,p+' points',x,480,130,{rot:i?-2:2});const e=at('s19.1:scored');if(t>e)(i?redS:strip)(t,e+i*.12,g+' goals',x,760,i?200:150,{rot:i?-3:2})}},'desk');for(const r of['s19.1:they-.1','s19.1:they+.15','s19.1:scored'])cue('stamp',r);
shot('s19.2-.1','bha2',[.5,.5,1.05],[.5,.5,1.2],A(RES('s19.2-.05','Brighton',4,'23rd'),HAND('s19.2:again-.2','twice!',1420,560,200)));
shot('s19.2:this-.1','gill',[.5,.5,1.05],[.5,.5,1.2],A(S('s19.2:seventy-.1','HOME: 70 MILES AWAY',960,860,140)));
table('s19.3-.2',{title:'LEVEL 4, FINAL TABLE',sub:'May 1998. The last floor of the league',rows:T98('Hull City','Brighton'),z:1.22,y0:400,y1:415,hl:[['Hull City','s19.3:Hull-.1'],['Brighton','s19.3:Brighton-.1'],['Doncaster Rovers','s19.3:below-.2','#57503f']]});for(const w of['Hull-.1','Brighton-.1','below-.2'])cue('stamp','s19.3:'+w);
scene('s19.3:Today-.2',(t,u)=>{desk();paste('hul5',490,470,840,{rot:-4,r:'s19.3:Today-.15',t});paste('bha3',1430,470,840,{rot:4,r:'s19.3:Today+.1',t});strip(t,'s19.3:Today-.05','HULL',490,820,130,{rot:-4});strip(t,'s19.3:Today+.2','BRIGHTON',1430,820,130,{rot:4});redS(t,'s19.3:Premier-.1','PREMIER LEAGUE 2026/27',960,965,120,{rot:-1.5})},'desk');cue('stamp','s19.3:Today-.15');cue('stamp','s19.3:Today+.1');cue('stamp','s19.3:Premier-.1');CLUBAT.push([at('s20.0')-.6,0]);
// ---------------- end
Fr('s20.0-.4',{h:'KEEP THIS PAPER',p:'reader',d:'For better days',fly:'up',push:'s20.0:keep-.2'});
shot('s20.1-.1','joyo',[.45,.45,1.05],[.5,.45,1.2],A(HAND('s20.1:worst-.1','your worst match?',960,300,170),S('s20.1:comments-.2','TELL US BELOW',960,850,160)));
Fr('s20.1:subscribe-.4',{h:'SUBSCRIBE',p:'crowd',d:'Clubopedia',fly:'spin',mk:(t,P)=>{const a=P.m(800,P.e.y-120);pen(t,'s20.1:subscribe',ring(a[0],a[1],760,170),{w:18})}});
shot('s20.1:share-.25','fans2',[.35,.45,1.1],[.6,.5,1.2],A(HAND('s20.1:share-.1','share it with a friend',960,170,150),R_('s20.1:whose-.1','SUBSCRIBE TO CLUBOPEDIA',960,950,130)));cue('pen','s20.1:subscribe');cue('whoosh','s20.1:share-.2');cue('stamp','s20.1:whose-.1');
