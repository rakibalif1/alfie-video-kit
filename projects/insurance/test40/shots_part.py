def nm(who,x,y,at,col,say=None):
    ini=who[0]
    s=f'<div class="nm pop" data-at="{at}" style="left:{x}px;top:{y}px"><i style="background:{col}">{ini}</i><b>{who}</b></div>'
    return s
def cert(x,y,at,void_at=None):
    v=f'<div class="void pop" data-at="{void_at}">VOID</div><svg class="crk" viewBox="0 0 500 330" style="opacity:0" data-at="{void_at}"><polyline points="250,0 230,70 275,120 225,190 270,250 240,330" fill="none" stroke="{RED}" stroke-width="7"/></svg>' if void_at else ''
    return f'<div class="cert pop" data-at="{at}" style="left:{x}px;top:{y}px"><div class="chd">MOTOR INSURANCE CERTIFICATE</div><div class="cl">Policy holder: ______</div><div class="cl">Cover: ______</div><div class="ins">INSURED</div>{v}</div>'
def ticks(x,y,at,sym,col,n,labs):
    o=''
    for k in range(n): o+=f'<div class="tk pop" data-at="{at+0.25*k:.2f}" style="left:{x}px;top:{y+k*100}px"><i style="background:{col}">{sym}</i><span>{labs[k]}</span></div>'
    return o
shot(0,2.4,CREAM, block(1050,120,720,820,RED,3,0,3)+ransom("£300",110,130,300,-3,0.0)+ransom("+ 6 POINTS",140,520,200,2,0.5)+tag("NO INSURANCE",1090,420,1.3,RED,"#fff",90,-8))
shot(2.4,5.6,NAVY, block(80,640,900,300,SAF,2,0,4)+photo("police.jpg",330,110,1300,760,-1.5,"50% 55%",2.4,label="THE PENALTY")+ransom("PENALTY",90,780,130,-3,3.2)+tag("DRIVING UNINSURED",1260,150,3.9,RED,"#fff",50,4))
shot(5.6,9.5,CREAM, block(1020,130,800,780,NAVY,2,0,5)+cert(180,260,5.6,7.85)+ransom("PAID",1090,180,200,3,6.4,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+ransom("NOTHING",1060,450,130,-2,7.8)+ransom("BACK",1180,640,150,3,8.1))
shot(9.5,12.2,NAVY, block(100,130,880,780,TEAL,-2,0,6)+ticks(170,190,9.8,"✔",NAVY,5,["COMPARE","RENEWAL","PAY","TRUTH","ASK"])+ransom("5 LEGAL",1010,200,180,3,10.6)+ransom("WAYS",1110,440,180,-3,11.0)+tag("LOWER YOUR QUOTE",1040,700,11.5,SAF,NAVY,52,-3))
shot(12.2,15.2,CREAM, block(900,130,920,780,RED,2,0,7)+ticks(960,200,12.5,"✘",NAVY,3,["FRONTING","FALSE ADDRESS","FAKE HISTORY"])+ransom("3 TRICKS",110,180,200,-3,12.5)+ransom("VOID",200,470,230,3,13.6,cols=[(RED,"#fff"),(NAVY,CREAM),("#fff",RED)])+ransom("YOUR COVER",150,760,100,-2,14.1))
shot(15.2,18.4,NAVY, block(80,130,700,780,SAF,-2,0,8)+photo("phone.jpg",760,110,1050,780,2,"50% 50%",15.2,label="YOUR FEED")+ransom("ONE OF",110,200,140,-3,15.3)+ransom("THEM?",150,420,170,3,15.9)+tag("RIGHT NOW",130,700,16.7,RED,"#fff",60,-4))
shot(18.4,20.0,CREAM, block(1000,140,780,780,TEAL,3,0,9)+ransom("AISHA",140,260,260,-3,18.5)+tag("FICTIONAL EXAMPLE",1030,420,19.0,NAVY,CREAM,50,-3))
shot(20.0,22.9,TEAL, block(90,640,1000,300,CREAM,0,0,10,False)+photo("karachi.jpg",130,110,1200,640,-2,"50% 50%",20.0,label="KARACHI")+ransom("THE UK",1130,230,190,3,20.5)+tag("MASTERS",1230,560,21.3,SAF,NAVY,58,-4))
shot(22.9,26.4,CREAM, block(1000,130,820,780,BLUE,2,0,11)+photo("lic.jpg",100,140,980,610,-2,"50% 50%",22.9,fit="contain",bg=CREAM,label="DRIVING LICENCE")+photo("stamp.jpg",640,520,420,330,5,"50% 50%",23.6,label="PASSPORT")+ransom("CLEAN",1040,190,170,3,23.5)+ransom("5 YEARS",1060,430,150,-3,24.4)+tag("CAREFUL DRIVING",1050,700,25.1,SAF,NAVY,50,-2))
shot(26.4,28.6,NAVY, block(1000,120,800,800,SAF,-2,0,12)+'<div class="lap pop" data-at="26.45" style="left:150px;top:200px"><div class="scr"><div class="fh">GET A QUOTE</div><div class="ff"></div><div class="ff"></div><div class="fb">GO</div></div><div class="base"></div></div>'+ransom("FIRST",1060,200,170,3,26.5)+ransom("QUOTE",1080,430,170,-3,27.7)+tag("UK",1500,700,27.8,RED,"#fff",70,3))
shot(28.6,30.9,RED, ransom("£ ???",300,200,360,-3,28.7,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY),(NAVY,CREAM)])+tag("STARES",1250,700,28.96,NAVY,CREAM,80,-4)+block(120,760,500,150,NAVY,2,28.8,3))
shot(30.9,33.4,CREAM, block(90,130,720,780,TEAL,-2,0,13)+photo("students.jpg",760,110,1050,780,2,"50% 40%",30.9,label="CLASSMATE")+ransom("SAME",110,200,170,-3,31.6)+ransom("AGE",150,420,170,3,31.85)+ransom("SAME CAR",110,640,100,-2,32.4))
shot(33.4,35.8,NAVY, block(1000,120,800,800,TEAL,2,0,14)+'<div class="qc pop" data-at="33.45" style="left:150px;top:200px"><div class="qh">CLASSMATE QUOTE</div><div class="qv">£ ?</div><div class="qa">▼</div></div>'+ransom("MUCH",1060,200,190,3,33.54)+ransom("LOWER",1080,440,190,-3,33.64))
shot(35.8,38.9,CREAM, block(1000,140,800,780,SAF,2,0,15)+photo("puzzled.jpg",90,140,880,700,-2,"50% 30%",35.8,label="IS IT A MISTAKE?")+nm("ALFIE",1030,170,35.85,BLUE)+ransom("WRONG?",1020,350,150,3,36.5)+tag("WHY SO HIGH?",1060,600,37.6,NAVY,CREAM,56,-3))
shot(38.9,40.3,NAVY, block(130,150,780,780,TEAL,-2,0,16)+nm("SAM",960,250,38.95,TEAL)+ransom("GOOD",150,200,180,3,39.1)+ransom("QUESTION",180,440,120,-3,39.5))
shot(40.3,43.6,CREAM, block(1050,140,740,780,BLUE,2,0,17)+nm("SAM",150,170,40.35,TEAL)+ransom("NOT WRONG",110,420,150,-2,40.4)+ransom("HOW INSURERS",120,640,100,2,41.1)+ransom("THINK",110,780,170,-3,41.8,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)]))
shot(43.6,46.7,NAVY, block(100,150,760,780,RED,-2,0,18)+photo("students.jpg",880,110,900,700,2,"20% 50%",43.6,kb=1.2,label="MY COUSIN SAYS")+nm("ALFIE",150,200,43.7,BLUE)+ransom("CHEAPER",160,380,110,3,44.3)+ransom("ADDRESS?",160,560,110,-2,45.3))
shot(46.7,47.7,CREAM, ransom("PROBLEM",200,200,210,-3,46.8)+ransom("SOLVED?",300,520,210,3,47.1,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+block(1450,760,380,180,RED,-4,46.9,2))
shot(47.7,49.6,NAVY, block(80,640,1000,300,SAF,0,0,19)+photo("titanic.jpg",470,110,1300,680,2,"50% 50%",47.7,label="FRONTING")+ransom("FRONTING:",90,180,130,-3,47.8)+tag("THE TITANIC OF INSURANCE PLANS.",110,700,48.3,CREAM,NAVY,52,-2))
shot(49.6,DUR,RED, photo("sink.jpg",470,110,1300,680,-2,"50% 50%",49.6,label="UNTIL IT DOESN'T")+ransom("LOOKS FINE",90,200,100,-3,49.7,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY)])+tag("UNTIL IT DOESN'T.",110,700,50.0,NAVY,CREAM,60,-2))
