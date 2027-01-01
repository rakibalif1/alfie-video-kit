import json,re,sys,os,shutil
from lib import *
import lib
A=os.environ.get("AUDIO","../audio/")
W=json.load(open(A+"words.json")); SEC=json.load(open(A+"sections.json"))
def norm(s): return re.sub(r"[^a-z0-9]","",s.lower())
TOK=[norm(w["w"]) for w in W]
def sec(prefix):
    for k,v in SEC.items():
        if k.upper().startswith(prefix.upper()): return v
    raise SystemExit("no section "+prefix)
C0=sec("THE SURPRISE")[0]; C1=sec("MISTAKES")[0]
END=round(C1-C0,2)
cur=[0]
# anchors are searched from the section start; T returns LOCAL time (global - C0)
cur[0]=next(i for i,w in enumerate(W) if w["s"]>=C0-0.02)
def T(phrase):
    for alt in phrase.split("|"):
        ws=[norm(x) for x in alt.split()]
        for i in range(cur[0],len(TOK)-len(ws)+1):
            if TOK[i:i+len(ws)]==ws: cur[0]=i+1; return round(W[i]["s"]-C0,2)
    raise SystemExit(f"anchor not found after idx {cur[0]}: {phrase}  (near: {' '.join(TOK[cur[0]:cur[0]+8])})")
def cross(x,y,w,h,at,thick=26):
    return (f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">'
   f'<div style="position:absolute;left:0;top:{h/2-thick/2}px;width:{w}px;height:{thick}px;background:{RED};transform:rotate(32deg);box-shadow:3px 5px 0 rgba(0,0,0,.35)"></div>'
   f'<div style="position:absolute;left:0;top:{h/2-thick/2}px;width:{w}px;height:{thick}px;background:{RED};transform:rotate(-32deg);box-shadow:3px 5px 0 rgba(0,0,0,.35)"></div></div>')
def govhl(w,h,posx,posy,x0,y0,x1,y1,at,col=SAF,iw=1040,ih=1186,px=100,py=130):
    """highlight rectangle over a cover-fitted screenshot (image coords x0..x1,y0..y1)"""
    s=max(w/iw,h/ih); ox=(iw*s-w)*posx; oy=(ih*s-h)*posy
    L=px+14+x0*s-ox; Tp=py+14+y0*s-oy
    return f'<div class="cw pop" data-at="{at}" style="left:{L:.0f}px;top:{Tp:.0f}px;width:{(x1-x0)*s:.0f}px;height:{(y1-y0)*s:.0f}px;border:6px solid {RED};background:rgba(242,165,65,.35);border-radius:6px;box-shadow:0 0 0 4px rgba(255,255,255,.6)"></div>'
def credit(text="Contains public sector information licensed under the Open Government Licence v3.0"):
    return f'<div class="cw" style="left:0;top:0"></div>'
OGL='<div class="lab" style="bottom:-46px;font-size:20px;white-space:nowrap">GOV.UK · Contains public sector information licensed under the OGL v3.0</div>'
CC=[(CREAM,NAVY),("#fff",NAVY),(SAF,NAVY)]
GL=dict(w=880,h=640)
S=[]
LAST=[0.0]
def add(anchor,bg,fn,off=0.0):
    t=(0.0 if anchor is None else T(anchor))+off; LAST[0]=t; S.append((t,bg,fn))
def addp(off,bg,fn,after=None):
    S.append((round(LAST[0]+off,2),bg,fn))
def gov(a,x=100,y=130,w=880,h=640,posy=.22,posx=0,kb=1.0,rot=0,hi=None,label="GOV.UK: NON-GB LICENCE LIST"):
    ex=OGL
    body=photo("gov_list.png",x,y,w,h,rot,f"{int(posx*100)}% {int(posy*100)}%",a,tape=False,kb=kb,label=label,extra=ex)
    return body
# ================= THE SURPRISE LIST =================
def gov2(a,hix0,hiy0,hix1,hiy1,x=210,y=130,w=1500,h=358,col=RED,at2=0.5):
    return photo("gov_list_crop.png",x,y,w,h,0,"0% 0%",a,tape=False,kb=1.0,label="GOV.UK: NON-GB LICENCE LIST",extra=OGL)+govhl(w,h,0,0,hix0,hiy0,hix1,hiy1,a+at2,col=col,iw=670,ih=160,px=x,py=y)
add(None,NAVY,lambda a,b: block(60,590,1800,350,SAF,1,a,301)+gov2(a,18,12,652,150,at2=0.4)+ransom("THE LIST DECIDES",150,620,120,-2,a+0.1)+ransom("TEST OR NO TEST",660,780,92,2,a+0.7,cols=[(CREAM,NAVY),("#fff",NAVY),(NAVY,CREAM)]))
add("one name",CREAM,lambda a,b: block(60,590,1800,350,TEAL,-1,a,302)+gov2(a,262,118,566,148,at2=0.3)+ransom("ONE NAME",150,620,130,-2,a+0.1)+ransom("SURPRISES PEOPLE",560,780,92,2,a+0.5,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)]))
def cty(photo_img,name,cardcol,bg,seed,variant,label):
    def f(a,b):
        if variant==0: return block(1000,130,820,760,cardcol,2,a,seed)+photo(photo_img,110,130,1000,700,-2,"50% 50%",a,label=label,kb=1.06)+ransom(name,130,790,90,-2,a+0.05)+tag("DESIGNATED",1180,300,a+0.15,SAF,NAVY,52,-4)
        if variant==1: return block(80,130,820,760,cardcol,-2,a,seed)+photo(photo_img,830,130,980,700,2,"50% 50%",a,label=label,kb=1.06)+ransom(name,140,300,90,3,a+0.05)+tag("DESIGNATED",160,480,a+0.15,SAF,NAVY,52,3)
        return block(100,780,1720,170,cardcol,0,a,seed,False)+photo(photo_img,360,120,1200,640,-1.5,"50% 50%",a,label=label,kb=1.06)+ransom(name,330,800,100,-1,a+0.05)
    return f
CT=[("andorra|andora|andorah","sky_ad.jpg","ANDORRA","ANDORRA LA VELLA"),("australia","sky_au.jpg","AUSTRALIA","SYDNEY"),("barbados","sky_bb.jpg","BARBADOS","BRIDGETOWN"),("canada","sky_ca.jpg","CANADA","TORONTO"),("hong kong","sky_hk.jpg","HONG KONG","HARBOUR"),("japan","sky_jp.jpg","JAPAN","TOKYO"),("new zealand","sky_nz.jpg","NEW ZEALAND","AUCKLAND"),("singapore","sky_sg.jpg","SINGAPORE","SINGAPORE"),("south africa","sky_za.jpg","SOUTH AFRICA","TABLE MOUNTAIN"),("switzerland","sky_ch.jpg","SWITZERLAND","ZURICH"),("taiwan","sky_tw.jpg","TAIWAN","TAIPEI"),("ukraine","sky_ua.jpg","UKRAINE","KYIV"),("zimbabwe","sky_zw.jpg","ZIMBABWE","HARARE")]
BGS=[(CREAM,BLUE),(NAVY,TEAL),(CREAM,RED),(NAVY,SAF)]
for k,(an,img,nm,lb) in enumerate(CT):
    bg,cc=BGS[k%4]
    add(an,bg,cty(img,nm,cc,bg,310+k,k%3,lb))
add("and a few",CREAM,lambda a,b: block(60,590,1800,350,BLUE,1,a,330)+gov2(a,18,12,652,150,at2=0.2)+ransom("AND A FEW MORE",150,620,120,-2,a+0.1)+ransom("ON GOV.UK",900,780,100,2,a+0.6))
add("and the united",NAVY,lambda a,b: block(1000,130,820,760,TEAL,3,a,331)+photo("dubai_burj.jpg",110,130,1000,720,-2,"50% 40%",a,label="DUBAI",kb=1.07)+ransom("UAE",1060,180,300,-3,a+0.05,cols=[("#fff",TEAL),(CREAM,TEAL),(NAVY,"#fff")])+tag("DESIGNATED",1120,560,a+0.6,SAF,NAVY,56,-3))
addp(1.7,NAVY,lambda a,b: block(80,130,820,760,TEAL,-2,a,3311)+photo("dubai_sky.jpg",800,130,1000,720,2,"50% 50%",a,label="UNITED ARAB EMIRATES",kb=1.06)+ransom("GREEN",120,230,190,-3,a+0.05,cols=[("#fff",TEAL),(CREAM,TEAL),(NAVY,"#fff")])+tag("NO TEST?",160,520,a+0.5,SAF,NAVY,56,3))
add("some desi|some dz|workers spend",CREAM,lambda a,b: block(1000,140,820,740,SAF,2,a,332)+photo("dubai_workers.jpg",110,130,1000,720,-2,"50% 50%",a,label="WORKING IN DUBAI",kb=1.06)+ransom("SOME",1060,200,150,3,a+0.1)+ransom("DESI",1050,420,150,-3,a+0.35)+ransom("WORKERS",1030,640,110,2,a+0.6))
addp(1.8,CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,3321)+photo("dubai_sky.jpg",110,130,1000,720,-2,"50% 50%",a,label="DUBAI",kb=1.06)+ransom("YEARS",1060,200,150,3,a+0.05)+ransom("IN DUBAI",1040,420,130,-3,a+0.3)+tag("FIRST",1180,640,a+0.7,SAF,NAVY,56,-3))
add("if thats you",NAVY,lambda a,b: block(80,140,820,740,TEAL,-2,a,333)+photo("dubai_workers2.jpg",800,130,1000,720,2,"50% 50%",a,label="IF THAT IS YOU",kb=1.06)+ransom("LISTEN",120,220,150,-3,a+0.1)+ransom("CLOSELY",130,440,150,3,a+0.45))
add("did you get",CREAM,lambda a,b: block(100,130,1720,760,TEAL,0,a,340,False)+card("UAE",170,260,1.5,a,-3,hdr=TEAL,hdrc="#fff")+photo("dubai_burj.jpg",1050,150,700,500,3,"50% 50%",a,label="DUBAI",kb=1.06)+ransom("A LICENCE",1000,690,110,-2,a+0.1)+ransom("IN DUBAI?",1100,810,100,2,a+0.5))
add("if youre inside",NAVY,lambda a,b: block(1000,120,820,780,SAF,2,a,341)+photo("countdown.jpg",120,140,860,760,-2,"50% 50%",a,label="THE 5-YEAR WINDOW")+ransom("5",1060,170,380,3,a+0.1,cols=[(NAVY,CREAM),(TEAL,"#fff")])+ransom("YEARS",1020,560,150,-2,a+0.4))
add("that licence can|that license can|that license",CREAM,lambda a,b: block(90,130,1740,760,TEAL,0,a,342,False)+card("UAE",150,290,1.15,a,-4,hdr=TEAL,hdrc="#fff")+photo("lic_uk.jpg",1000,250,700,450,3,"50% 50%",a,label="BRITISH LICENCE",fit="contain",bg=CREAM)+tag("→ SWAP",830,440,a+0.15,NAVY,CREAM,70,0)+ransom("NO TEST",420,730,130,-2,a+0.6,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)]))
def magn(a):
    return f'<div class="cw pop" data-at="{a}" style="left:560px;top:520px;width:260px;height:260px;border:16px solid {NAVY};border-radius:50%;background:rgba(255,255,255,.18);box-shadow:6px 10px 14px rgba(0,0,0,.4)"></div><div class="cw pop" data-at="{a}" style="left:760px;top:730px;width:150px;height:26px;background:{NAVY};transform:rotate(45deg);transform-origin:0 50%"></div>'
add("one catch",NAVY,lambda a,b: block(100,130,1720,740,SAF,0,a,350,False)+photo("lic_uk.jpg",150,190,880,570,-2,"50% 50%",a,label="DATE OF ISSUE",fit="contain",bg=CREAM,tape=False)+magn(a+0.3)+ransom("ONE CATCH",1110,200,95,3,a+0.1)+ransom("WAS IT AN",1130,380,90,-2,a+0.6)+ransom("EXCHANGE?",1110,540,90,2,a+0.95))
add("check the",CREAM,lambda a,b: block(1000,130,820,740,BLUE,2,a,351)+photo("lic_uk.jpg",110,200,850,550,-2,"50% 50%",a,label="D V L A RULES",fit="contain",bg=CREAM)+ransom("CHECK",1040,200,150,-3,a+0.1)+ransom("D V L A",1050,420,150,3,a+0.45)+tag("RULES",1100,660,a+0.9,SAF,NAVY,52,-2))
add("if your|if you",NAVY,lambda a,b: block(100,130,1720,740,SAF,0,a,3511,False)+card("UAE",170,260,1.4,a,-3,hdr=TEAL,hdrc="#fff")+card("UAE",330,330,1.4,a+0.15,3,hdr=TEAL,hdrc="#fff")+ransom("WAS IT AN",1000,200,110,-2,a+0.1)+ransom("EXCHANGE?",1000,400,130,3,a+0.5)+tag("ITSELF",1250,640,a+1.0,NAVY,CREAM,56,-3))
def redc(flag,name,seed):
    def f(a,b):
        body=block(900,120,900,800,RED,2,a,seed)+(photo(flag,110,150,900,640,-2,"50% 50%",a,label=name.title()+" flag",kb=1.05) if flag else '')
        return body+card(name,930,300,1.25,a,3,hdr=NAVY)+cross(960,290,520,330,a+0.1,22)+tag("NOT DESIGNATED",150,780,a+0.2,SAF,NAVY,50,-3)
    return f
NI=len(S)
add("notice",NAVY,lambda a,b: block(100,130,1720,740,RED,0,a,360,False)+photo("passports.jpg",150,180,720,520,-3,"50% 50%",a,tape=False,label="WHO IS MISSING?")+ransom("NOTICE",900,190,140,-2,a+0.1)+ransom("WHO'S",900,390,140,3,a+0.35)+ransom("MISSING",900,590,140,-3,a+0.6))
add("india",CREAM,redc("flag_in.jpg","INDIA",361))
add("pakistan",NAVY,redc("flag_pk.png","PAKISTAN",362))
add("bangladesh",CREAM,redc("flag_bd.jpg","BANGLADESH",363))
add("nigeria",NAVY,redc("flag_ng.jpg","NIGERIA",364))
add("the usa|the u",CREAM,lambda a,b: block(90,130,1740,760,RED,0,a,365,False)+card("USA",200,280,1.5,a,-3)+cross(230,270,800,440,a+0.1)+ransom("USA",1050,220,260,3,a+0.1)+tag("NOT DESIGNATED",1050,560,a+0.4,SAF,NAVY,52,-3))
add("not designated",NAVY,lambda a,b: block(100,130,1720,740,RED,0,a,366,False)+card("INDIA",150,230,0.7,a,-3)+card("PAKISTAN",650,300,0.7,a+0.05,2)+card("NIGERIA",1150,230,0.7,a+0.1,-2)+cross(200,200,1500,600,a+0.1,34)+ransom("NOT DESIGNATED",300,730,110,-2,a+0.3))
add("no swap",CREAM,lambda a,b: block(100,130,1720,740,NAVY,0,a,3661,False)+photo("practical_centre.jpg",150,170,760,520,-3,"50% 50%",a,tape=False,label="NO SWAP: SIT THE TESTS")+ransom("NO SWAP",960,190,170,3,a+0.05,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)])+ransom("TESTS",980,430,200,-3,a+0.8,cols=[(SAF,NAVY),("#fff",RED),(CREAM,NAVY)]))
addp(1.7,NAVY,lambda a,b: block(1000,130,820,760,RED,2,a,3662)+photo("theory_centre.jpg",110,130,1000,700,-2,"50% 50%",a,label="THEORY + PRACTICAL",kb=1.05)+ransom("TESTS",1030,230,190,3,a+0.05,cols=[(SAF,NAVY),("#fff",RED),(CREAM,NAVY)])+tag("YOUR ONLY ROUTE",1080,560,a+0.6,SAF,NAVY,48,-3))
RT=len(S)  # index where retest section starts (tracker label)
# ================= IF YOU MUST RETEST =================
def stepblk(n,lab,col,x,a):
    return block(x,200,400,640,col,[-2,2,-1,3][n-1],a,380+n)+ransom(str(n),x+40,230,220,-3,a+0.05,cols=[("#fff",col),(CREAM,NAVY),(NAVY,CREAM)])+tag(lab,x+20,600,a+0.1,CREAM,NAVY,50,-2)
add("if you must",CREAM,lambda a,b: stepblk(1,"PROVISIONAL",BLUE,100,a)+stepblk(2,"THEORY",TEAL,550,a+0.25)+stepblk(3,"PRACTICAL",RED,1000,a+0.5)+stepblk(4,"BOOK",SAF,1450,a+0.75))
addp(2.0,CREAM,lambda a,b: block(1000,130,820,760,RED,2,a,3801)+photo("checklist.png",110,130,1000,720,-2,"50% 30%",a,label="4 STEPS",kb=1.06)+ransom("4 STEPS",1040,230,170,-3,a+0.05)+tag("YOU CAN DO THIS",1080,520,a+0.5,SAF,NAVY,52,3))
add("step one",NAVY,lambda a,b: block(1000,130,820,760,BLUE,2,a,390)+photo("gov_provisional.png",110,130,860,720,-2,"50% 0%",a,tape=False,kb=1.0,label="GOV.UK: FIRST PROVISIONAL LICENCE",extra=OGL)+ransom("STEP 1",1040,190,150,-3,a+0.1)+ransom("PROVISIONAL",1030,400,90,3,a+0.4))
add("apply",CREAM,lambda a,b: block(1000,130,820,760,SAF,-2,a,3901)+photo("lic_prov_uk.jpg",120,200,760,490,2,"50% 50%",a,label="PROVISIONAL LICENCE",fit="contain",bg=CREAM)+ransom("APPLY",1040,200,160,3,a+0.1)+tag("FIRST PROVISIONAL",1050,460,a+0.5,NAVY,CREAM,50,-3))
add("you can apply",CREAM,lambda a,b: block(1000,130,820,760,TEAL,-2,a,391)+photo("gov_provisional.png",110,130,860,720,2,"50% 45%",a,tape=False,kb=1.0,label="GOV.UK",extra=OGL)+ransom("PERMISSION",1030,200,110,3,a+0.1)+ransom("TO LIVE",1040,380,130,-3,a+0.45)+tag("IN GREAT BRITAIN",1080,600,a+1.0,SAF,NAVY,44,-2))
add("at least",NAVY,lambda a,b: block(1000,130,820,760,TEAL,2,a,3911)+photo("calendar_wall.jpg",110,130,860,760,-2,"50% 50%",a,label="185 DAYS",kb=1.05)+ransom("185",1060,180,300,3,a+0.1,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)])+ransom("DAYS",1050,550,170,-2,a+0.4))
add("it costs",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,392)+photo("lic_prov_uk.jpg",120,200,640,410,-3,"50% 50%",a,label="PROVISIONAL LICENCE",fit="contain",bg=CREAM)+ransom("£34",1060,160,230,3,a+0.1,cols=[(NAVY,CREAM),("#fff",NAVY)])+tag("ONLINE",1100,470,a+0.3,NAVY,CREAM,56,-3)+photo("phone.jpg",120,660,300,200,2,"50% 50%",a,tape=False,label="ONLINE"))
add("43|fortythree|forty three|forty",CREAM,lambda a,b: block(1000,130,820,760,RED,-2,a,393)+photo("lic_prov_uk.jpg",120,200,760,490,2,"50% 50%",a,label="BY POST",fit="contain",bg=CREAM)+ransom("£43",1060,160,230,-3,a+0.1,cols=[(CREAM,NAVY),("#fff",NAVY)])+tag("BY POST",1100,470,a+0.3,NAVY,CREAM,56,3))
add("step two",NAVY,lambda a,b: block(1000,130,820,760,TEAL,2,a,394)+photo("theory_bodmin.jpg",110,130,1000,700,-2,"50% 50%",a,label="THEORY TEST CENTRE",kb=1.06)+ransom("STEP 2",1060,190,150,-3,a+0.1)+ransom("THEORY",1050,400,150,3,a+0.4))
add("it stays",CREAM,lambda a,b: block(1000,130,820,760,BLUE,-2,a,395)+photo("theory_oxford.jpg",110,130,1000,700,2,"50% 50%",a,label="THEORY TEST CENTRE",kb=1.06)+ransom("VALID",1060,190,150,3,a+0.1)+ransom("2 YEARS",1050,400,130,-3,a+0.4,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)]))
add("step three",NAVY,lambda a,b: block(80,130,820,760,RED,-2,a,396)+photo("lplate_car.jpg",800,110,720,820,2,"50% 40%",a,label="L PLATES",kb=1.05)+ransom("STEP 3",120,200,150,-3,a+0.1)+ransom("PRACTICAL",110,420,120,3,a+0.4))
add("62|sixtytwo|sixty two|sixty",CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,397)+photo("testcentre.jpg",110,130,1000,700,-2,"50% 50%",a,label="DRIVING TEST CENTRE",kb=1.05)+ransom("£62",1060,170,220,3,a+0.1)+tag("WEEKDAY",1100,470,a+0.4,SAF,NAVY,54,-3))
LP=1
add("75|seventyfive|seventy five|seventy",NAVY,lambda a,b: block(1000,130,820,760,SAF,-2,a,398)+photo("lplate_car2.jpg",110,110,640,820,-2,"50% 45%",a,label="EVENING / WEEKEND",kb=1.05)+ransom("£75",1060,170,220,-3,a+0.1,cols=[(NAVY,CREAM),("#fff",NAVY)])+tag("EVENING",880,470,a+0.4,NAVY,CREAM,48,2)+tag("WEEKEND",880,560,a+1.0,NAVY,CREAM,48,-2)+tag("BANK HOLIDAY",880,650,a+1.6,NAVY,CREAM,48,2))
addp(1.8,NAVY,lambda a,b: block(80,130,820,760,SAF,-2,a,3971)+photo("calendar_sheet.jpg",800,130,1000,720,2,"50% 50%",a,label="BANK HOLIDAYS",kb=1.05)+ransom("£75",120,230,230,-3,a+0.05,cols=[(NAVY,CREAM),("#fff",NAVY)])+tag("COSTS MORE",160,560,a+0.6,NAVY,CREAM,50,3))
add("you can take",CREAM,lambda a,b: block(1000,130,820,760,TEAL,-2,a,3981)+photo("hourglass.jpg",110,130,1000,720,2,"50% 50%",a,label="WAIT FIRST",kb=1.05)+ransom("185",1060,170,260,3,a+0.1,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)])+ransom("DAYS",1050,520,160,-2,a+0.4)+tag("IN GB FIRST",1100,740,a+0.9,SAF,NAVY,48,-3))
addp(1.8,NAVY,lambda a,b: block(1000,130,820,760,BLUE,2,a,3982)+photo("gov_provisional.png",110,130,860,720,-2,"50% 45%",a,tape=False,kb=1.0,label="GOV.UK",extra=OGL)+ransom("185",1060,180,300,3,a+0.05,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)])+ransom("DAYS",1050,550,170,-2,a+0.3)+tag("LIVED HERE",1090,780,a+0.7,SAF,NAVY,48,-2))
def receipt(a,n=1):
    r2=f'<div style="margin-top:22px">+ PRACTICAL £62</div>' if n>=2 else ''
    r3=f'<div style="margin-top:34px;border-top:6px solid {NAVY};padding-top:20px;font-size:100px;color:{RED}">= £96</div><div style="font:600 26px Inter;margin-top:30px">+ theory test + lessons</div>' if n>=3 else ''
    return f'<div class="cw pop" data-at="{a}" style="left:560px;top:130px;width:800px;height:790px;background:#fbf7ee;box-shadow:8px 12px 14px rgba(0,0,0,.45);clip-path:{jag(800,790,12,40,77)};font:700 60px Bangers;color:{NAVY};padding:50px 60px;box-sizing:border-box;letter-spacing:2px"><div style="font:700 34px Inter;letter-spacing:4px;border-bottom:4px dashed {NAVY};padding-bottom:16px">LICENCE RECEIPT</div><div style="margin-top:40px">PROVISIONAL £34</div>{r2}{r3}</div>'
add("add it up",CREAM,lambda a,b: block(100,130,1720,760,SAF,0,a,399,False)+receipt(a,1)+ransom("ADD",110,250,170,-3,a+0.1)+ransom("IT UP",1370,250,170,3,a+0.35))
add("plus",NAVY,lambda a,b: block(100,130,1720,760,TEAL,0,a,3991,False)+receipt(a,2)+tag("+ £62",150,250,a+0.1,CREAM,NAVY,70,-3)+ransom("TEST",1390,250,140,3,a+0.35))
add("96|ninety six",CREAM,lambda a,b: block(100,130,1720,760,RED,0,a,3992,False)+receipt(a,3)+tag("TOTAL",150,250,a+0.1,CREAM,NAVY,70,-3)+ransom("£96",1390,250,170,3,a+0.35,cols=[(NAVY,CREAM),("#fff",NAVY),(SAF,NAVY)]))
add("before the",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,3993)+photo("lplate_car.jpg",110,110,700,820,-2,"50% 45%",a,label="LESSONS",kb=1.05)+ransom("+ THEORY",1020,200,120,3,a+0.1)+ransom("+ LESSONS",1020,400,120,-3,a+0.45)+tag("NOT INCLUDED",1060,620,a+0.9,RED,"#fff",52,-3))
addp(1.7,CREAM,lambda a,b: block(100,130,1720,760,TEAL,0,a,3994,False)+photo("lplate_car2.jpg",150,110,540,830,-3,"50% 45%",a,label="LESSONS",kb=1.05)+ransom("EXTRA",760,230,200,3,a+0.05)+ransom("COSTS",800,520,200,-3,a+0.4))
add("step four",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,400)+photo("gov_booktest.png",110,130,860,720,-2,"50% 0%",a,tape=False,kb=1.0,label="GOV.UK: BOOK A DRIVING TEST",extra=OGL)+ransom("STEP 4",1040,190,150,-3,a+0.1)+ransom("BOOK IT",1030,400,130,3,a+0.4)+ransom("RIGHT",1060,590,150,-3,a+0.7))
add("since this",CREAM,lambda a,b: block(1000,130,820,760,RED,2,a,401)+photo("gov_booktest.png",110,130,860,720,2,"50% 30%",a,tape=False,kb=1.0,label="GOV.UK",extra=OGL)+ransom("2026",1060,190,230,-3,a+0.1,cols=[(NAVY,CREAM),("#fff",NAVY),(SAF,NAVY)])+tag("NEW D V S A RULES",1050,520,a+0.5,SAF,NAVY,50,-3))
def phone(a,img="gov_booktest.png"):
    return f'<div class="cw pop" data-at="{a}" style="left:1180px;top:130px;width:420px;height:780px;background:{NAVY};border-radius:50px;box-shadow:8px 12px 16px rgba(0,0,0,.45)"><div style="position:absolute;left:18px;top:70px;width:384px;height:640px;overflow:hidden;background:#fff"><img src="assets/img/{img}" style="width:384px;display:block"></div><div style="position:absolute;left:18px;top:24px;width:384px;height:38px;background:#eee;border-radius:19px;font:600 20px Inter;line-height:38px;text-align:center;color:{NAVY}">www.gov.uk</div></div>'
def lst(txt,y,a,col=CREAM):
    return ransom(txt,110,y,80,-2,a,cols=[(col,NAVY),("#fff",NAVY),(SAF,NAVY)],stag=.015)
addp(1.5,NAVY,lambda a,b: block(1000,130,820,760,BLUE,-2,a,4011)+photo("gov_booktest.png",110,130,860,720,2,"50% 60%",a,tape=False,kb=1.0,label="GOV.UK: BOOK A DRIVING TEST",extra=OGL)+f'<div class="cw pop" data-at="{a+0.15}" style="left:560px;top:420px;transform:rotate(-12deg);border:10px solid {RED};color:{RED};background:rgba(255,255,255,.9);font:700 110px Bangers;padding:8px 30px;letter-spacing:4px;white-space:nowrap;box-shadow:6px 8px 0 rgba(0,0,0,.3)">2026 CHANGES</div>'+ransom("NEW RULES",1040,220,120,3,a+0.1)+tag("D V S A",1100,720,a+0.6,SAF,NAVY,56,-3))
add("only the learner",NAVY,lambda a,b: block(100,130,1500,780,BLUE,0,a,402,False)+phone(a)+lst("ONLY THE",200,a+0.1)+lst("LEARNER BOOKS",330,a+0.4))
add("nobody",CREAM,lambda a,b: block(100,130,1500,780,RED,0,a,4021,False)+phone(a)+cross(1180,200,420,600,a+0.3,30)+lst("NOBODY",200,a+0.1)+lst("BOOKS FOR YOU",330,a+0.4))
add("you can change",CREAM,lambda a,b: block(100,130,1500,780,TEAL,0,a,403,False)+phone(a)+lst("2 CHANGES",200,a+0.1)+lst("MAX",330,a+0.4)+tag("NOBODY BOOKS FOR YOU",120,560,a+0.9,SAF,NAVY,44,-2))
add("and you can only",NAVY,lambda a,b: block(100,130,1500,780,SAF,0,a,404,False)+phone(a)+lst("3 NEAREST",200,a+0.1)+lst("CENTRES",330,a+0.4)+tag("MOVING A TEST",120,560,a+0.9,NAVY,CREAM,44,-2))
add("to the three|the three",CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,4051)+photo("testcentre.jpg",110,130,1000,700,-2,"50% 50%",a,label="DRIVING TEST CENTRE",kb=1.05)+ransom("3",1060,160,330,3,a+0.1,cols=[(SAF,NAVY),("#fff",NAVY),(CREAM,NAVY)])+ransom("NEAREST",1030,520,110,-2,a+0.4)+ransom("CENTRES",1030,680,110,2,a+0.7))
add("book only",CREAM,lambda a,b: block(1000,130,820,760,BLUE,2,a,405)+photo("gov_nongb.png",110,140,860,700,-2,"50% 0%",a,tape=False,kb=1.0,label="GOV.UK ONLY",extra=OGL)+ransom("BOOK ONLY",1030,200,110,3,a+0.1)+ransom("ON GOV.UK",1020,400,110,-3,a+0.5))
add("waiting",NAVY,lambda a,b: block(1000,130,820,760,SAF,-2,a,406)+photo("clock.jpg",110,130,1000,700,2,"50% 40%",a,label="WAITING TIMES",kb=1.05)+ransom("WAITING",1040,190,130,-3,a+0.1)+ransom("TIMES",1050,390,130,3,a+0.4)+ransom("CHANGE",1030,600,130,-2,a+0.75))
addp(1.6,CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,4061)+photo("phone.jpg",110,130,1000,700,-2,"50% 50%",a,label="CHECK WHEN YOU BOOK",kb=1.1)+ransom("CHECK",1040,210,150,3,a+0.1)+ransom("WHEN YOU",1030,420,120,-3,a+0.4)+ransom("BOOK",1060,620,150,2,a+0.7))
#add("waiting",NAVY,lambda a,b: block(1000,130,820,760,SAF,-2,a,406)+photo("calendar2.jpg",110,130,1000,700,2,"50% 60%",a,label="CHECK WHEN YOU BOOK",kb=1.05)+ransom("WAITING",1040,190,130,-3,a+0.1)+ransom("TIMES",1050,390,130,3,a+0.4)+ransom("CHANGE",1030,600,130,-2,a+0.75))
# ----- assemble -----
tm=[s[0] for s in S]+[END]; dur=[]
for i,(t0,bg,fn) in enumerate(S):
    t1=tm[i+1]; d=t1-t0; dur.append(d)
    if d>3.0: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s >3s")
    if d<0.5: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s very short")
    shot(round(t0,2),round(t1,2),bg,fn(round(t0,2),round(t1,2)))
json.dump([[round(s[0],2),round(tm[i+1],2)] for i,s in enumerate(S)],open("shots_times.json","w"))
tR=S[RT][0]
tmiss=S[NI][0]
def lab(n,a,b): return f"tl.to('#l{n}',{{opacity:1,duration:.01}},{a:.2f}).to('#l{n}',{{opacity:0,duration:.01}},{max(b-0.02,a):.2f});"
def hl(id,a,b): return f"tl.to('#{id}',{{opacity:1,scale:1.1,duration:.2}},{a:.2f}).to('#{id}',{{opacity:.45,scale:1,duration:.2}},{b:.2f});"
TRK=hl("trG",0,tmiss)+hl("trR",tmiss,END-0.2)+lab(0,0,tR)+lab(1,tR,END)
exec(open("html_tpl.py").read())
# copy only used images
used=set(re.findall(r'assets/img/([^"\)]+)',html))
for u in used:
    src="../assets/"+u
    if not os.path.exists(src): src="../../test40/assets/img/"+u
    if not os.path.exists(src): raise SystemExit("missing "+u)
    shutil.copy(src,"assets/img/"+u)
print("copied",len(used),"images; C0",C0,"C1",C1)
