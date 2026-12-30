// what happens when. P = pictures of a line, FL = split-flap row with country and percentage, BIG = big flap number, BOARD = all 83 rows, K = stamps and signs
const css=(e,s)=>{e.style.cssText+=';'+s},el=(p,h,s,c)=>{const e=document.createElement('div');e.innerHTML=h;if(c)e.className=c;css(e,'position:absolute;'+(s||''));p.append(e);return e};
const AZ='ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789',HC=v=>`hsl(${v<25?lp(145,60,v/25):v<45?lp(60,30,(v-25)/20):lp(30,2,(v-45)/22)},85%,55%)`;
function flap(e,s,c){const b=el(e,[...s].map(()=>'<i></i>').join(''),'position:relative',c||'');b.classList.add('bx');b.S=[...s];return b}
function turn(b,p,off){[...b.children].forEach((x,i)=>{if(x.tagName!='I')return;const go=.1+(i+off)*.028,ch=p<go?AZ[Math.floor(rnd(Math.floor(p*24)*7+i*13+off)*AZ.length)]:b.S[i];x.textContent=ch;x.style.transform=p<go+.09?`scaleY(${p<go?.8:.8+.2*(p-go)/.09})`:''})}
// FL(line, word, name, next word, options)
function FL(l,w,name,w2,o={}){const r=RK.find(x=>x[1]==name);if(!r)throw Error(name);D(l,w,o.l2??l,w2||'end',{make(e){const f=el(e,'','','fl');css(f,'left:0;width:1920px;transform-origin:50% 100%');this.a=flap(f,String(r[0]),'no');this.b=flap(f,name.toUpperCase().replace(/ /g,'\u00a0'));this.c=flap(f,String(r[2]),'pc');this.c.insertAdjacentHTML('beforeend','<em>IN 100<br>REFUSED</em>');this.f=f},draw(e,p,q){turn(this.a,p,0);turn(this.b,p,2);turn(this.c,p,8);const z=this.z||(this.z=Math.min(1.42,1840/(this.a.offsetWidth+this.b.offsetWidth+this.c.offsetWidth+52)));this.f.style.transform=`scale(${z}) translateY(${(1-back(p/.24))*330+(q<.1?(1-q/.1)*330:0)}px)`}},{d:o.d,e:o.e});SFX.push([W(l,w),'slap']);for(let i=1;i<7;i++)SFX.push([W(l,w)+.06*i,'click'])}
// flags(line, [[word,name],...]) : one row after the other
function FLS(l,L,end='end'){L.forEach(([w,n],i)=>FL(l,w,n,i+1<L.length?L[i+1][0]:end))}
function BIG(l,w,l2,w2,txt,lab,o={}){D(l,w,l2,w2,{make(e){const f=el(e,'','','fl');css(f,`left:0;width:1920px;bottom:auto;top:${o.y||300}px;transform-origin:50% 50%`);this.b=flap(f,txt,'no');if(lab)this.t=el(e,lab,`left:0;width:1920px;top:${(o.y||300)+245}px;text-align:center`),this.t.innerHTML=`<span style="font:800 86px/1 Bar;background:#ffc400;color:#111;padding:6px 34px 12px;border-radius:12px">${lab}</span>`;this.f=f},draw(e,p,q){turn(this.b,p,0);const z=o.z||1.7;this.f.style.transform=`scale(${z*lp(1.25,1,back(p/.22))})`;e.style.opacity=cl(p/.06)*cl(q/.1);if(this.t)this.t.style.opacity=cl((p-.25)/.12)}},{e:o.e});SFX.push([W(l,w),'slap']);for(let i=1;i<9;i++)SFX.push([W(l,w)+.05*i,'click'])}
// the whole list as a departures board
function BOARD(l,w,l2,w2,o={}){D(l,w,l2,w2,{make(e){el(e,'','inset:0;background:rgba(6,7,9,.93)');el(e,'<span style="color:#ffc400">VISITOR VISAS REFUSED</span>, OUT OF 100 DECISIONS','left:0;right:0;top:20px;text-align:center;font:800 54px/1 Bar;letter-spacing:3px');this.r=[...RK].reverse().map((r,i)=>{const c=Math.floor(i/21),y=i%21,n=el(e,'',`left:${44+c*464}px;top:${88+y*41}px;width:444px;height:38px;border-radius:5px;background:#1b1c21;font:800 33px/38px Bar;overflow:hidden`);el(n,r[0],'left:0;width:46px;text-align:center;color:#8d9099');el(n,r[1].toUpperCase(),'left:54px;white-space:nowrap');el(n,r[2],`right:0;width:56px;text-align:center;background:${HC(r[2])};color:#111;font-size:36px`);return n})},draw(e,p,q){e.style.opacity=cl(p/.1)*cl(q/.1);this.r.forEach((n,i)=>{const k=cl((p-.05-i*(o.sp||.011))/.14);n.style.transform=`scaleY(${k})`})}},{e:o.e});for(let i=0;i<14;i++)SFX.push([W(l,w)+.07*i,'click'])}
const NO=(l,w,x,y,s,t='REFUSED',o={})=>K(l,w,t,'r',{x,y,s,ro:-9,...o});
const MI=(l,n,txt)=>{K(l,'mistake','MISTAKE '+n,'b',{y:.24,s:200,dur:1.5})};
const G='dark';
function SPEC(){
// hook
P(0,['st460',['ldn946@Britain'],['ldn396@never',{}],'ldn397@before',['st444@closed',{g:G}],'pp1024@visitors','er489@entire']);
K(0,'december','10 DECEMBER 2026','r',{y:.3,s:150,ro:-6});K(0,'never','NEVER BEFORE','b',{y:.26,s:170});K(0,'closed','CLOSED','r',{s:300,ro:-10,y:.42,dur:1.2});
P(1,['x_plane_10','x_family_14@family','x_table_17@business','er486@one',['st458@answer',{g:'red'}]]);K(1,'holiday','NO HOLIDAY','p',{y:.7,s:150});K(1,'family','NO FAMILY VISIT','p',{y:.7,s:150});K(1,'business','NO BUSINESS TRIP','p',{y:.7,s:150});K(1,'no/4','NO','r',{s:480,ro:-8});
P(2,['ldn418','ldn412@visitor',['x_phone_8@5'],'st448@one',['x_letter_18@2',{g:G}]]);K(2,'1','1 IN 5','b',{s:330,dur:1.3});K(2,'2','2 IN 3','r',{s:400,ro:-7,dur:1.6});
P(3,[['ldn438',{g:G}],'x_luggage_9@where']);BOARD(3,'83',3,'where',{e:.05});K(3,'where','WHERE IS YOURS?','b',{y:.34,s:190,dur:2});
// 83 to 72
P(4,['rs1136','rs1130@only','rs0@refused','rs1135@no','rs9@easier']);FL(4,'number','Serbia','no');K(4,'no','THE EASIEST','g',{y:.26,s:170});
P(5,['za14','za17@well','ua28@ukraine','ua30@6','ru497@russia','ru493@7']);FLS(5,[['south','South Africa'],['ukraine','Ukraine'],['russia','Russia']]);
P(6,['cn46','cn36@half','cn38','cn45@93','cn43']);FL(6,'china','China','half');BIG(6,'half',6,'93','532,352','DECISIONS IN ONE YEAR');K(6,'93','93 IN 100: YES','g',{y:.3,s:190,dur:1.5});
P(7,['by1175','by1173@8','mk53@north','mk59@9','tr1137@turkey','tr1142@10']);FLS(7,[['belarus','Belarus'],['north','North Macedonia'],['turkey','Turkey']]);
// how it is counted
P(8,['ldn423','ldn384@numbers','x_office_0@year','x_desk2_18@every',['x_calendar_2@1,000',{}]]);K(8,'own','OFFICIAL NUMBERS','n',{y:.28,s:160});K(8,'september','YEAR TO SEPTEMBER 2026','b',{y:.74,s:120});K(8,'1,000','1,000+ DECISIONS','p',{y:.28,s:150});
P(9,['dc922','ldn414@judge','st450@counts','dc937@papers']);K(9,'judge','NOT PEOPLE','r',{y:.3,s:190,ro:-6});K(9,'papers','PAPERS','n',{y:.3,s:210});
// 71 to 61
P(10,['id72','id76@11','th89@thailand','th87@12','kh105@cambodia','kh98@13']);FLS(10,[['indonesia','Indonesia'],['thailand','Thailand'],['cambodia','Cambodia']]);
P(11,['co119','co112@and','ph121@philippines','ph130@15','vn140@vietnam','vn139@16']);FLS(11,[['colombia','Colombia'],['philippines','Philippines'],['vietnam','Vietnam']]);
P(12,['inn732','inn152@16','inn739@low','inn741@nobody','inn742@more']);FL(12,'number','India','that');K(12,'sounds','SOUNDS LOW?','b',{y:.27,s:180});
P(13,['inn147',['pp1000@no',{g:G}],'inn727@103,469','inn144@times','ldn430@wembley','ldn433@biggest',['ldn434@90,000',{g:G}]]);BIG(13,'103,469',13,'wembley','103,469','TIMES NO');K(13,'90,000','90,000 SEATS','n',{y:.3,s:190,dur:1.5});
// mistake 1
P(14,['x_clock_12','st462@officers','x_read_20@guide','dc945@public','x_desk2_13@shows']);K(14,'guide','THE OFFICERS\' GUIDE','n',{y:.27,s:140});K(14,'5','5 MISTAKES','r',{y:.4,s:260,ro:-6,dur:1.4});
P(15,['dc911','x_bills_20@money','dc909@big','x_phone_22@bank','x_laptop_5@before','pp880@guide','x_desk2_19@check','x_wallet_2@from']);MI(15,1);K(15,'nowhere','MONEY FROM NOWHERE','p',{y:.74,s:130});K(15,'big','+ £5,000','g',{y:.3,s:230});K(15,'check','WHERE FROM?','b',{y:.27,s:180});
P(16,['x_suit_14','x_bills_8@secret','x_read_5@guide','st457@itself','x_desk2_12@no']);K(16,'secret','NO SECRET AMOUNT','b',{y:.27,s:160});K(16,'no/3','NO SET LEVEL OF FUNDS','n',{y:.3,s:125,dur:1.6});
P(17,['dc925','x_clock_10@older','x_smile2_12@application']);K(17,'older','OLD MONEY WINS','g',{y:.74,s:160});
// 59 to 43
P(18,['jo167','jo166@20','az175@azerbaijan','az171@21','eg188@egypt','ge199@23','al211@albania','al205@27']);FLS(18,[['jordan','Jordan'],['azerbaijan','Azerbaijan'],['egypt','Egypt'],['23','Georgia'],['albania','Albania']]);
P(19,['tn816','tn817@24','md819@moldova','zm669@zambia','zm830@27','dm795@dominica','dm804@small','dm802@surprise','dm799@28']);FLS(19,[['tunisia','Tunisia'],['moldova','Moldova'],['zambia','Zambia'],['dominica','Dominica']]);
P(20,['sc881',['x_plane_13@trip'],'x_money_16@wallet','x_worker_11@earn','ldn380@holiday','x_suit_6@4,000','x_letter_19@officer','dc935@how']);MI(20,2);K(20,'200','EARN £200','p',{y:.3,s:190});K(20,'4,000','SPEND £4,000','r',{y:.74,s:160,ro:-5});K(20,'how','HOW?','b',{y:.36,s:340,dur:1});
P(21,['px472','px475@leeds','px902@pays','dc936@write','px908@prove','px903@help',['x_worker_14@not',{}]]);K(21,'leeds','LEEDS','n',{y:.24,s:180});K(21,'write','WRITE IT DOWN','b',{y:.27,s:180});K(21,'help','NOT WRITTEN = NOT COUNTED','r',{y:.28,s:110,ro:-4,dur:1.7});
// 38 to 29
P(22,['lk682','lk685@31','ke865@kenya','ma240@morocco','kz507@kazakhstan','kz517@32']);FLS(22,[['number','Sri Lanka'],['kenya','Kenya'],['morocco','Morocco'],['kazakhstan','Kazakhstan']]);
P(23,['tz842','uz858@uzbekistan','rw834@rwanda','tz840@all','uz854@them','rw838@33']);FLS(23,[['tanzania','Tanzania'],['uzbekistan','Uzbekistan'],['rwanda','Rwanda']]);
P(24,['ldn441','ldn399@strangest','us246@united','us244@more','us247@refused']);K(24,'strangest','THE STRANGEST ONE','b',{y:.3,s:150});FL(24,'number','United States','end');
P(25,['us252','us250@never','x_phone2_13@small','x_phone2_12@phone','ldn411@few','x_worker_19@special']);K(25,'permit','A PERMIT ON THE PHONE','g',{y:.76,s:120});K(25,'special','SPECIAL CASES','n',{y:.28,s:170});
// mistake 3
P(26,['x_luggage_2','x_pension_11@go','x_table_9@officer','x_plane_19@leave',['x_plane_4@again',{}]]);MI(26,3);K(26,'reason','NO REASON TO GO HOME','p',{y:.74,s:125});K(26,'leave','WILL YOU LEAVE?','b',{y:.27,s:160});
P(27,['x_laptop_10','x_door_9@house','x_office_13@school','x_family_2@family','x_office_14@show']);K(27,'job','JOB','g',{y:.27,s:230});K(27,'house','HOUSE','g',{y:.27,s:230});K(27,'school','SCHOOL','g',{y:.27,s:230});K(27,'family','FAMILY','g',{y:.76,s:200});
P(28,['x_london_15','ldn386@love','ldn949@help','x_london_14@officer','ldn481@raining','ldn482@end']);K(28,'love','DEAR LONDON …','j',{y:.27,s:120});
P(29,['x_plane_17','ldn417@first','st454@refused','sc888@wrong','ldn1146@guide','dc930@papers']);K(29,'myth','MYTH 1','b',{y:.27,s:200});K(29,'first','FIRST TRIP = NO','p',{y:.27,s:170});K(29,'wrong','WRONG!','r',{y:.36,s:320,ro:-9});
P(30,['gm957','gm958@baby','x_baby2_2@can','x_baby2_9@short','x_baby2_21@job']);K(30,'myth','MYTH 2','b',{y:.78,s:200});K(30,'can','SHE CAN','g',{y:.74,s:220});K(30,'nanny','NO NANNY JOB','r',{y:.74,s:180,ro:-5});
P(31,['ldn381','x_family_5@home','x_london_17@forever','ldn404@rule','px468@lives','px895@gets']);K(31,'myth','MYTH 3','b',{y:.27,s:200});K(31,'forever','6 + 6 = ∞ ?','p',{y:.3,s:220});K(31,'such','NO SUCH RULE','n',{y:.27,s:170});K(31,'lives','LIVING HERE = NO','r',{y:.27,s:150,ro:-5,dur:1.6});
// 28 to 20
P(32,['np255','np265@35','zw668@zimbabwe','zw670@36','jm657@jamaica','jm656@38']);FLS(32,[['nepal','Nepal'],['zimbabwe','Zimbabwe'],['jamaica','Jamaica']]);
P(33,['ng633','ng635@38','ng642@year',['ng640@65,438',{g:G}],['ng279@times',{g:G}]]);FL(33,'number','Nigeria','in');BIG(33,'65,438',33,'end','65,438','TIMES NO');
P(34,['dz287','dz290@40','gh774@ghana','gh778@number','gh792@42']);FLS(34,[['algeria','Algeria'],['ghana','Ghana']]);
P(35,['x_money_9','gm978@single','sl535@every/2','x_coffee_15@person','px466@answer','sc884@gone']);K(35,'135','£135','b',{y:.36,s:380,dur:1.4});K(35,'gone','GONE','r',{y:.4,s:340,ro:-9});
P(36,[['ldn422',{g:G}],['st459@year',{}],['x_london_0@70',{g:G}],['px471@no',{g:'red'}]]);BIG(36,'558,000',36,'even','558,693','REFUSALS');BIG(36,'about',36,'for','£70 MILLION','',{z:1.45});K(36,'no','FOR A NO','r',{y:.4,s:260,ro:-7});
P(37,['x_suit_12','x_desk2_9@earliest','tr1139@trip','px467@answer','x_plane_22@never','ldn401@flight','x_plane_18@hope']);K(37,'3','3 MONTHS BEFORE','b',{y:.27,s:160});K(37,'3/2','3 WEEKS TO WAIT','n',{y:.27,s:160});K(37,'never','NO FLIGHT YET','r',{y:.27,s:180,ro:-5});
P(38,['sc882','gm973@hospital','gm970@pays','gm972@half']);K(38,'insurance','TRAVEL INSURANCE','g',{y:.27,s:150});K(38,'one','1½ TIMES THE PRICE','r',{y:.28,s:150,ro:-4,dur:1.5});
P(39,['x_happy_1','tea1165@costs','x_smile2_19@less']);K(39,'subscribe','SUBSCRIBE','r',{y:.78,s:190});K(39,'135','SAVE £135','g',{y:.27,s:200});
// mistake 4
P(40,['sc891','sc894@passport','dc926@mistake','gm955@mother','x_phone_15@writes','x_read_21@son','x_laptop_3@writes/2']);MI(40,4);K(40,'weeks','TWO WEEKS','g',{y:.27,s:210});K(40,'months','TWO MONTHS','r',{y:.27,s:210,ro:-6});
P(41,['st455','x_office_2@doubt','x_phone2_18@read','tea1169@table','x_pair_10@one/2','gm960@story']);K(41,'doubt','DOUBT','r',{y:.36,s:300,ro:-8});K(41,'one/2','ONE FAMILY','n',{y:.26,s:180});K(41,'one/3','ONE STORY','g',{y:.78,s:180});
// 17 to 7
P(42,['pk757','pk748@45','iq702@iraq','iq324@49','ug530@uganda','ug533@50','x_money_12@coin']);FLS(42,[['number','Pakistan'],['iraq','Iraq'],['uganda','Uganda']],'the');K(42,'coin','50 : 50','b',{y:.36,s:330});
P(43,['ldn398','gm979@more','ldn483@lose']);K(43,'lose','MORE LOSE THAN WIN','r',{y:.3,s:150,ro:-5,dur:1.6});
P(44,['sy334','sy326@51','ir344@iran','ir345@53',['ir348@one'],'pp1042@43']);FLS(44,[['syria','Syria'],['iran','Iran']],'one');K(44,'one','43 → 53','r',{y:.34,s:300,dur:1.8,ro:-4});
P(45,['sl1123','sl1126@54','gn548@guinea','ye1113@yemen','et354@are','et359@55']);FLS(45,[['sierra','Sierra Leone'],['guinea','Guinea'],['yemen','Yemen'],['are','Ethiopia']]);
P(46,['x_office_10','x_suit_4@next','x_laptop_17@ask','gm980@hide','st447@hidden','px477@worse']);K(46,'ask','EVER REFUSED?','p',{y:.27,s:160});K(46,'hide','DO NOT HIDE IT','r',{y:.27,s:170,ro:-5});K(46,'worse','HIDING IS WORSE','b',{y:.74,s:160});
// mistake 5
P(47,['x_suit_10','sc893@disaster','st464@false','dc938@fake','ldn395@britain',['st452@10',{g:'red'}]]);MI(47,5);K(47,'false','FALSE DOCUMENT','r',{y:.3,s:170,ro:-6});K(47,'10','10 YEARS','r',{y:.38,s:340,ro:-8});
P(48,['ldn394','x_money_2@agent','x_pension_1@you','sc886@10']);K(48,'agent','THE AGENT','p',{y:.27,s:180});K(48,'keeps','KEEPS THE MONEY','b',{y:.27,s:160});K(48,'keep','YOU KEEP THE 10 YEARS','r',{y:.27,s:130,ro:-4});
P(49,['dc934','x_phone2_22@form','x_suit_19@read']);K(49,'never','READ. THEN SIGN.','n',{y:.27,s:170,dur:1.7});
// 6 to 4
P(50,['bd572','bd573@57','bd576@one','pp1019@50','bd565@countries','bd567@often','pp1016@no']);FL(50,'number','Bangladesh','one');K(50,'one','50 → 57','r',{y:.34,s:300,ro:-4,dur:1.8});
P(51,['sn559','sn561@senegal','sn551@58']);FL(51,'number','Senegal','end');
P(52,['mm369','mm364@myanmar','mm723@59','mm721@biggest','mm363@list','mm719@only',['mm370@1']]);FL(52,'number','Myanmar','the');K(52,'biggest','THE BIGGEST JUMP','b',{y:.27,s:160});K(52,'only','33 → 59','r',{y:.34,s:300,ro:-4,dur:1.6});
// top 3
P(53,[['ldn480',{}],'sy709@war']);K(53,'top','TOP 3','b',{y:.36,s:360,dur:1.5});
P(54,['sd1054','sd1053@sudan','sd1057@62','so1078@number/2','so1061@somalia','so1079@65']);FLS(54,[['number','Sudan'],['number/2','Somalia']]);
P(55,['af600','af1193@afghanistan','af606@67','af1195@that','af601@2']);FL(55,'number','Afghanistan','end');K(55,'2','2 OUT OF 3','r',{y:.32,s:290,ro:-6,dur:1.8});
P(56,['af603','af609@lied','af1103@officer','so1065@home','so1080@prove','af1198@war']);K(56,'sure','NOT SURE = NO','n',{y:.27,s:170});
// eritrea
P(57,['er377','er487@door','er490@eritrea','er491@59','er492@already',['er613@almost',{g:'red'}]]);K(57,'59','59 IN 100','b',{y:.34,s:260});K(57,'stops','CLOSED','r',{y:.4,s:300,ro:-10});
P(58,['ldn400','ldn485@back','x_luggage_4@leave','er617@eritrea/2','er488@gimmick']);K(58,'political','“POLITICAL GIMMICK”','p',{y:.27,s:140,dur:1.6});
P(59,['x_read_11','gm971@organ','rcj1@court','x_smile2_16@compelling']);K(59,'exceptions','A FEW EXCEPTIONS','g',{y:.27,s:160});K(59,'organ','ORGAN DONOR','n',{y:.74,s:170});K(59,'court','COURT ORDER','n',{y:.74,s:170});K(59,'compelling','COMPELLING REASONS','n',{y:.8,s:130});
P(60,['hs1','hs2@let','ldn431@warning',['ldn406@countries',{}],'x_london_13@2027','x_london_18@list']);K(60,'home','SHABANA MAHMOOD, HOME SECRETARY','n',{y:.8,s:84,dur:Math.max(1.6,W(60,'warning')-W(60,'home')-.05),keep:1});K(60,'warning','“A WARNING”','r',{y:.27,s:200,ro:-5});K(60,'2027','2027','b',{y:.36,s:400,dur:1.4});
// close
P(61,['px465','x_coffee_2@panic','px901@appeal','x_happy_0@again','x_desk2_17@letter','x_table_19@answer']);K(61,'refused','REFUSED?','r',{y:.36,s:280,ro:-8});K(61,'again','APPLY AGAIN','g',{y:.27,s:200});K(61,'single','ANSWER EVERY POINT','n',{y:.27,s:145});
P(62,['x_family_12','sc889@4','ldn947@yes','x_london_16@more','sc892@visas']);K(62,'4','4 IN 5: YES','g',{y:.33,s:260,dur:1.6});BIG(62,'2',62,'end','2,240,271','VISAS IN ONE YEAR',{z:1.5});
P(63,[['ldn392',{g:G}],'tea1166@write']);BOARD(63,'where',63,'write',{e:.05,sp:.006});K(63,'write','WRITE IT BELOW','b',{y:.3,s:180});
P(64,['x_pair_21','tea1171@share','x_pair_7@friend','x_laptop_22@form']);K(64,'subscribe','SUBSCRIBE','r',{y:.78,s:190});K(64,'share','SHARE IT','g',{y:.27,s:200});
P(65,[['ldn440',{g:G}]]);
D(65,null,65,'end',{make(e){el(e,'','inset:0;background:rgba(6,7,9,.74)');el(e,'WATCH THIS NEXT','left:120px;top:130px;font:800 92px/1 Bar;color:#ffc400');el(e,'','left:120px;top:250px;width:1040px;height:585px;border:10px solid #fff;border-radius:18px;background:rgba(255,196,0,.12)');el(e,'SUBSCRIBE','left:1300px;top:262px;width:480px;text-align:center;font:800 84px/1 Bar');el(e,'','left:1360px;top:380px;width:360px;height:360px;border-radius:50%;border:34px solid #c4161c;background:rgba(255,255,255,.14)')},draw(e,p){e.style.opacity=cl(p/.3)}},{e:99});
}
