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
C0=sec("MISTAKES")[0]; END=round(sec("TODAY")[1]-C0,2)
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
AL=[(CREAM,NAVY),("#fff",NAVY),(SAF,NAVY)]
S=[]
ST={}
def add(anchor,bg,fn):
    t=0.0 if anchor is None else T(anchor); S.append((t,bg,fn)); ST[anchor]=t
def T_(a): return ST[a]
def tri(x,y,n,at,s=1.0):
    w=int(250*s);h=int(220*s)
    return (f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;filter:drop-shadow(5px 8px 6px rgba(0,0,0,.45))">'
            f'<div style="position:absolute;inset:0;background:{CREAM};clip-path:polygon(50% 0,100% 100%,0 100%)"></div>'
            f'<div style="position:absolute;left:{int(w*.09)}px;top:{int(h*.17)}px;width:{int(w*.82)}px;height:{int(h*.78)}px;background:{RED};clip-path:polygon(50% 0,100% 100%,0 100%)"></div>'
            f'<div style="position:absolute;left:0;top:{int(h*.38)}px;width:{w}px;text-align:center;font:{int(110*s)}px Bangers;color:#fff">{n}</div></div>')
def ring(x,y,w,h,at,col=RED,th=9):
    return f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border:{th}px solid {col};border-radius:50%;box-shadow:0 0 0 3px rgba(255,255,255,.55)"></div>'
def tick(x,y,at,s=1.0):
    d=int(110*s)
    return f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{d}px;height:{d}px;border-radius:50%;background:{TEAL};border:6px solid #fff;color:#fff;font:700 {int(76*s)}px/{int(d-12)}px Inter;text-align:center;box-shadow:4px 6px 0 rgba(0,0,0,.35)">&#10003;</div>'
def full(a,lines,bg=NAVY,size=96):
    """full-screen white-on-navy text card (disclaimer)"""
    h=''.join(f'<div class="cw pop" data-at="{a+0.1*i}" style="position:relative;font:700 {sz}px/1.12 Inter,sans-serif;color:{c};margin:10px 0;text-align:center">{t}</div>' for i,(t,sz,c) in enumerate(lines))
    return f'<div class="cw" style="left:90px;top:120px;width:1740px;height:800px;display:flex;flex-direction:column;justify-content:center;align-items:center;border:8px solid {SAF};border-radius:18px;background:{bg}">{h}</div>'
def logo(x,y,a,s=1.0):
    return (f'<div class="cw pop" data-at="{a}" style="left:{x}px;top:{y}px;transform:scale({s});transform-origin:0 0;background:{SAF};color:{NAVY};font:700 64px Bangers;letter-spacing:4px;padding:8px 34px;box-shadow:6px 8px 0 rgba(0,0,0,.4);transform:rotate(-2deg) scale({s})">DESI THINKERS UK</div>')
def sub(x,y,a,done=False):
    t="SUBSCRIBED" if done else "SUBSCRIBE"; c=("#555" if done else "#e62117")
    return (f'<div class="cw pop" data-at="{a}" style="left:{x}px;top:{y}px;background:{c};color:#fff;font:700 70px Inter;padding:18px 54px;border-radius:14px;box-shadow:6px 8px 0 rgba(0,0,0,.4)">{t}</div>'
            f'<div class="cw pop" data-at="{a+0.3}" style="left:{x+560}px;top:{y-6}px;width:92px;height:92px;border-radius:50%;background:{CREAM};color:{NAVY};font:60px/92px Inter;text-align:center;box-shadow:4px 6px 0 rgba(0,0,0,.4)">&#128276;</div>')
def clipb(img,x,y,w,h,rot,pos,a,**k): return photo(img,x,y,w,h,rot,pos,a,**k)
def lic(country,x,y,sc,a,rot,sub_="SAMPLE LICENCE",hdr=NAVY,hdrc=SAF): return card(country,x,y,sc,a,rot,sub=sub_,hdr=hdr,hdrc=hdrc)

# ================= MISTAKES THAT COST YOU =================
# 0 "Four mistakes": four numbered triangles over a road photo
add(None,NAVY,lambda a,b: block(60,110,1800,840,RED,1,a,501,False)+photo("lookleft.jpg",560,125,800,780,2,"50% 70%",a,tape=False,kb=1.04,label="FOUR MISTAKES")+tri(120,240,1,a+0.35)+tri(120,560,2,a+0.65)+tri(1490,240,3,a+0.95)+tri(1490,560,4,a+1.25)+ransom("4",760,640,250,-3,a+0.1,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("each one",CREAM,lambda a,b: block(1000,130,820,760,SAF,2,a,502)+photo("banknote.png",100,180,1100,560,-2,"50% 50%",a,label="COSTS MONEY",kb=1.06,fit="contain",bg=CREAM)+ransom("COSTS",1080,180,150,3,a+0.1)+ransom("MONEY",1100,380,150,-3,a+0.45)+tag("£££",1250,640,a+0.8,NAVY,CREAM,80,-3))
add("or cover",NAVY,lambda a,b: block(100,130,820,760,TEAL,-2,a,503)+photo("insurance_green.png",760,130,1000,700,2,"50% 30%",a,label="MOTOR INSURANCE CARD",kb=1.05)+ransom("OR",150,200,170,-3,a+0.1)+ransom("COVER",150,420,170,3,a+0.35))
add("one counting",CREAM,lambda a,b: block(60,580,1800,370,BLUE,1,a,504)+photo("stamps_multi.jpg",330,120,1260,650,-1.5,"50% 50%",a,label="PASSPORT ENTRY STAMPS",kb=1.05)+tag("FIRST",120,170,a+0.3,SAF,NAVY,64,-5)+cross(100,150,300,110,a+0.4,16)+tag("LAST",1500,500,a+1.3,TEAL,"#fff",64,4)+ransom("1  NOT FIRST",250,640,120,-2,a+0.1,cols=AL))
add("for a visitor",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,505)+photo("arrivals_t4.jpg",110,130,1000,700,-2,"50% 50%",a,label="A VISITOR ARRIVES",kb=1.06)+ransom("VISITOR",1030,200,140,3,a+0.1)+ransom("CLOCK",1060,420,140,-3,a+0.6))
add("from your last",CREAM,lambda a,b: block(100,130,820,760,RED,-2,a,506)+photo("hook_stamp.jpg",780,130,1000,700,2,"50% 50%",a,label="LAST ENTRY",kb=1.05)+ring(1020,430,700,230,a+0.2)+ransom("YOUR",150,200,160,-3,a+0.1)+ransom("LAST",150,420,160,3,a+0.4))
add("two waiting",NAVY,lambda a,b: block(1000,130,820,760,TEAL,2,a,507)+photo("calendar2.jpg",110,120,1000,720,-2,"50% 82%",a,label="THE LAST WEEK",kb=1.1,origin="50% 90%")+ransom("TWO",1050,200,150,3,a+0.1)+ransom("LAST WEEK",1030,420,110,-3,a+0.5)+ring(380,560,450,110,a+0.7)+tag("TOO LATE",1230,700,a+1.4,RED,"#fff",56,-3))
add("plan your",CREAM,lambda a,b: block(60,590,1800,350,SAF,1,a,508)+photo("theory_centre.jpg",160,130,1000,620,-2,"50% 50%",a,label="THEORY",kb=1.06)+ransom("PLAN",1180,200,170,3,a+0.1)+ransom("THEORY",1130,430,130,-3,a+0.35))
add("and practical",NAVY,lambda a,b: block(1000,130,820,760,BLUE,2,a,509)+photo("practical_centre.jpg",110,130,1000,700,-2,"50% 50%",a,label="PRACTICAL",kb=1.06)+ransom("AND",1050,200,150,3,a+0.05)+ransom("PRACTICAL",1030,420,110,-3,a+0.2))
add("before the clock",RED,lambda a,b: block(110,130,820,760,NAVY,-2,a,510)+photo("clock.jpg",880,130,900,700,2,"50% 40%",a,label="BEFORE IT RUNS OUT",kb=1.08)+ransom("RUNS",140,200,170,-3,a+0.05)+ransom("OUT",150,420,170,3,a+0.25))
add("three",CREAM,lambda a,b: block(1000,130,820,760,RED,2,a,511)+photo("lic_uk.jpg",110,220,1000,640,-2,"50% 50%",a,label="DESIGNATED LICENCE",kb=1.05,fit="contain",bg=CREAM)+ransom("3",1130,170,420,-3,a+0.1,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("missing",NAVY,lambda a,b: block(100,300,1720,350,SAF,0,a,512,False)+photo("calendar_wall.jpg",560,120,800,780,-2,"50% 80%",a,tape=False,kb=1.04,label="5 YEARS")+ransom("MISSING",120,170,130,-3,a+0.05)+ransom("5 YEARS",1230,520,100,3,a+0.4)+tag("DEADLINE",1380,230,a+0.9,RED,"#fff",54,3))
add("on a designated",CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,513)+photo("sky_jp.jpg",110,130,1000,700,-2,"50% 50%",a,label="DESIGNATED COUNTRY LICENCE",kb=1.06)+lic("JAPAN",1060,260,1.0,a+0.1,3,sub_="DESIGNATED LICENCE")+ransom("DESIGNATED",130,770,90,-2,a+0.2))
add("after that",RED,lambda a,b: block(1000,130,820,760,NAVY,-2,a,514)+photo("lplate_car2.jpg",110,120,760,760,-2,"50% 55%",a,label="TESTS",kb=1.06)+ransom("AFTER",950,200,170,3,a+0.1)+ransom("THAT:",960,410,170,-3,a+0.35)+ransom("TESTS",1000,650,170,2,a+0.7,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("four letting",CREAM,lambda a,b: block(1000,130,820,760,BLUE,2,a,515)+photo("phone.jpg",110,130,1000,700,-2,"50% 50%",a,label="BOOKING APP",kb=1.06)+cross(300,230,500,420,a+0.9,30)+ransom("4",1070,170,300,-3,a+0.1,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+ransom("LETTING",1030,560,110,3,a+0.4)+ransom("SOMEONE",1040,730,110,-2,a+0.8))
add("your test",NAVY,lambda a,b: block(100,130,820,760,SAF,-2,a,516)+photo("gov_booktest.png",860,130,900,700,2,"50% 0%",a,tape=False,kb=1.0,label="BOOK A DRIVING TEST",extra=OGL)+ransom("YOUR",150,200,160,-3,a+0.05)+ransom("TEST",150,420,160,3,a+0.25))
add("only the learner",CREAM,lambda a,b: block(1000,130,820,760,TEAL,2,a,517)+photo("lplate_car.jpg",110,130,1000,700,-2,"50% 60%",a,label="ONLY THE LEARNER",kb=1.06)+ransom("ONLY",1050,200,150,3,a+0.1)+ransom("THE LEARNER",1010,420,100,-3,a+0.45)+ransom("CAN BOOK",1040,600,110,2,a+1.2))
# ================= TODAY AND RECAP =================
RT=len(S)
add("today",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,520)+photo("checklist.png",110,130,900,740,-2,"50% 50%",a,label="TODAY",kb=1.05,fit="contain",bg=CREAM)+ransom("3 THINGS",1020,200,150,3,a+0.1)+tick(1480,470,a+0.9,1.2))
add("find your",CREAM,lambda a,b: block(100,130,820,760,BLUE,-2,a,521)+photo("gov_nongb.png",720,130,1040,700,2,"50% 0%",a,tape=False,kb=1.0,label="GOV.UK",extra=OGL)+ransom("1  FIND",130,200,130,-3,a+0.1)+ransom("YOUR COLOUR",130,400,100,3,a+0.5)+tick(1650,100,a+1.2,.9))
add("write down",NAVY,lambda a,b: block(1000,130,820,760,RED,2,a,522)+photo("hook_stamp.jpg",110,130,1000,700,-2,"50% 50%",a,label="LAST ENTRY STAMP",kb=1.06)+ransom("2  WRITE",1030,200,130,3,a+0.1)+ransom("DOWN THE",1030,400,100,-3,a+0.45)+ransom("LAST ENTRY",1040,560,110,2,a+0.9)+tick(1400,720,a+1.5,1.0))
add("put the",CREAM,lambda a,b: block(100,130,820,760,TEAL,-2,a,523)+photo("phone.jpg",760,130,1000,700,2,"50% 50%",a,label="PHONE REMINDER",kb=1.06)+ransom("3  PUT",130,200,130,-3,a+0.1)+ransom("12 MONTHS",130,400,110,3,a+0.5)+tag("IN YOUR PHONE",130,620,a+1.2,SAF,NAVY,52,-3)+tick(1500,700,a+1.7,1.0))
add("12 months one|twelve months one",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,524)+photo("hook_stamp.jpg",110,130,1000,700,-2,"50% 50%",a,label="ONE CLOCK",kb=1.1)+ransom("12",1070,160,300,3,a+0.05)+ransom("MONTHS",1030,500,140,-3,a+0.3)+ransom("ONE CLOCK",1040,700,110,2,a+0.9))
def gb3(a,hi=None):
    s=''
    for k,(x,col,lab) in enumerate([(150,BLUE,"BLUE"),(700,TEAL,"GREEN"),(1250,RED,"RED")]):
        s+=block(x,150,520,720,col,0,a+0.1*k,530+k)+ransom(lab,x+40,420,110,-3,a+0.15+0.1*k,cols=[("#fff",col),(CREAM,NAVY),(NAVY,CREAM)])
    return s
add("know your",CREAM,lambda a,b: gb3(a)+tag("KNOW YOUR COLOUR",640,730,a+1.0,SAF,NAVY,56,-2))
add("quick recap",NAVY,lambda a,b: ransom("QUICK",200,170,290,-3,a+0.05)+ransom("RECAP",520,520,290,3,a+0.4,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+block(1450,160,380,280,TEAL,5,a+0.3,3)+tick(1520,230,a+0.9,1.3))
add("blue european",CREAM,lambda a,b: block(100,130,820,760,BLUE,-2,a,541)+photo("lic_de.jpg",740,130,1020,700,2,"50% 50%",a,label="EU / EEA LICENCE",kb=1.05,fit="contain",bg=CREAM)+ransom("BLUE",130,190,200,-3,a+0.05,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)])+ransom("EU + EEA",130,470,110,3,a+0.4,cols=AL)+tick(1620,110,a+1.3,1.0))
add("drive until",NAVY,lambda a,b: block(1000,130,820,760,BLUE,2,a,542)+photo("lic_at.jpg",110,200,1000,640,-2,"50% 50%",a,label="EU LICENCE",kb=1.05,fit="contain",bg=CREAM)+ransom("DRIVE UNTIL",1020,200,110,3,a+0.1)+ransom("70",1130,380,380,-3,a+0.45,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("swap if",CREAM,lambda a,b: block(90,130,1740,760,BLUE,0,a,543,False)+lic("EU",150,300,1.1,a+0.05,-4,sub_="YOUR EU LICENCE",hdr=BLUE,hdrc="#fff")+photo("lic_uk.jpg",1000,260,700,450,3,"50% 50%",a+0.3,label="UK LICENCE",fit="contain",bg=CREAM)+ransom("SWAP IF YOU LIKE",250,700,100,-2,a+0.5,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)])+tag("→",830,440,a+0.4,NAVY,CREAM,90,0))
add("green designated",NAVY,lambda a,b: block(1000,130,820,760,TEAL,2,a,544)+photo("sky_jp.jpg",110,130,560,700,-2,"60% 50%",a,label="JAPAN",kb=1.06)+photo("dubai_burj.jpg",690,130,520,700,2,"55% 40%",a+0.1,label="UAE",kb=1.06)+ransom("GREEN",1030,190,190,-3,a+0.05,cols=[("#fff",TEAL),(CREAM,NAVY),(SAF,NAVY)])+ransom("DESIGNATED",1000,440,100,3,a+0.4,cols=AL)+tick(1620,640,a+1.2,1.0))
add("swap with",CREAM,lambda a,b: block(100,130,820,760,TEAL,-2,a,545)+photo("lic_uk.jpg",740,200,1020,660,2,"50% 50%",a,label="BRITISH LICENCE",fit="contain",bg=CREAM,kb=1.05)+ransom("NO",130,180,260,-3,a+0.05,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+ransom("TEST",130,440,260,3,a+0.25,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("within five",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,546)+photo("calendar_wall.jpg",110,130,1000,720,-2,"50% 50%",a,label="WITHIN 5 YEARS",kb=1.06)+ransom("5",1130,150,420,3,a+0.1,cols=[(TEAL,"#fff"),(CREAM,NAVY),("#fff",NAVY)])+ransom("YEARS",1040,600,150,-3,a+0.35))
add("red everyone",CREAM,lambda a,b: block(60,590,1800,350,RED,1,a,547)+photo("flag_in.jpg",110,130,520,430,-3,"50% 50%",a,tape=False,label="INDIA",kb=1.04)+photo("flag_pk.png",690,130,520,430,2,"50% 50%",a+0.1,tape=False,label="PAKISTAN",kb=1.04)+photo("flag_ng.jpg",1270,130,520,430,-2,"50% 50%",a+0.2,tape=False,label="NIGERIA",kb=1.04)+ransom("RED: EVERYONE ELSE",150,640,110,-2,a+0.2,cols=[("#fff",RED),(CREAM,NAVY),(NAVY,CREAM)]))
add("12 months then|twelve months then",NAVY,lambda a,b: block(1000,130,820,760,RED,2,a,548)+photo("calendar_wall.jpg",110,130,1000,720,-2,"50% 60%",a,label="12 MONTHS",kb=1.05)+ransom("12",1070,170,330,3,a+0.05)+ransom("MONTHS",1040,560,140,-3,a+0.3))
add("then provisional",CREAM,lambda a,b: block(100,130,820,760,BLUE,-2,a,549)+photo("lic_prov_uk.jpg",740,230,1000,620,2,"50% 50%",a,label="PROVISIONAL",fit="contain",bg=CREAM,kb=1.04)+ransom("1  PROVISIONAL",130,300,100,-3,a+0.05,cols=AL))
add("theory",NAVY,lambda a,b: block(1000,130,820,760,TEAL,2,a,550)+photo("theory_centre.jpg",110,130,1000,700,-2,"50% 50%",a,label="THEORY",kb=1.06)+ransom("2  THEORY",1030,300,120,3,a+0.05,cols=AL))
add("practical",CREAM,lambda a,b: block(100,130,820,760,SAF,-2,a,551)+photo("practical_centre.jpg",740,130,1020,700,2,"50% 50%",a,label="PRACTICAL",kb=1.06)+ransom("3  PRACTICAL",130,300,100,-3,a+0.05,cols=AL))
add("for visitors",NAVY,lambda a,b: block(1000,130,820,760,SAF,2,a,552)+photo("arrivals_t3.jpg",110,130,1000,700,-2,"50% 50%",a,label="VISITORS",kb=1.06)+ransom("VISITORS",1030,300,120,3,a+0.05))
add("clock runs",CREAM,lambda a,b: block(100,130,820,760,RED,-2,a,553)+photo("hook_stamp.jpg",780,130,1000,700,2,"50% 50%",a,label="LAST ENTRY",kb=1.06)+ring(1000,430,740,240,a+0.3)+ransom("CLOCK RUNS",130,200,110,-3,a+0.05)+ransom("FROM YOUR",130,400,110,3,a+0.4)+ransom("LAST ENTRY",130,600,110,-2,a+0.8))
add("and after|after 12|after twelve",NAVY,lambda a,b: block(1000,130,820,760,BLUE,2,a,554)+photo("calendar_wall.jpg",110,130,1000,720,-2,"50% 60%",a,label="AFTER 12 MONTHS",kb=1.05)+ransom("AFTER",1050,200,150,3,a+0.05)+ransom("12 MONTHS",1030,420,110,-3,a+0.3))
add("your insurance",RED,lambda a,b: block(100,130,820,760,NAVY,-2,a,555)+photo("insurance_green.png",760,130,1000,700,2,"50% 30%",a,label="MOTOR INSURANCE CARD",kb=1.05)+ransom("MAY NOT",130,200,130,-3,a+0.2,cols=AL)+ransom("COVER",130,400,170,3,a+0.6,cols=AL)+cross(900,230,560,420,a+1.2,26))
add("always check",NAVY,lambda a,b: full(a,[("CHECK GOV.UK",170,"#fff")])+photo("gov_nongb.png",1330,150,420,330,3,"50% 0%",a+0.3,tape=False,kb=1.0,label="GOV.UK",extra=OGL))
add("for your own",NAVY,lambda a,b: full(a,[("for your own case",120,SAF),("Rules as of December 2026",58,"#fff")]))
add("this is general",NAVY,lambda a,b: full(a,[("General information,",100,"#fff"),("not legal advice.",100,"#fff"),("Rules as of December 2026.",60,SAF)]))
add("subscribe",NAVY,lambda a,b: block(60,110,1800,840,TEAL,1,a,560,False)+logo(330,200,a+0.05,1.5)+sub(520,480,a+0.5)+ransom("MORE GUIDES",480,700,120,-2,a+0.9,cols=[(CREAM,NAVY),("#fff",NAVY),(SAF,NAVY)]))
add("uk for",NAVY,lambda a,b: block(60,110,1800,840,SAF,-1,a,561,False)+logo(330,200,a+0.0,1.5)+sub(480,480,a+0.0,True)+ransom("DESI THINKERS UK",300,700,100,2,a+0.2,cols=[(NAVY,CREAM),("#fff",NAVY),(CREAM,NAVY)]))
# ----- assemble -----
tm=[s[0] for s in S]+[END]; dur=[]
for i,(t0,bg,fn) in enumerate(S):
    t1=tm[i+1]; d=t1-t0; dur.append(d)
    if d>3.0: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s >3s")
    if d<0.5: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s very short")
    shot(round(t0,2),round(t1,2),bg,fn(round(t0,2),round(t1,2)))
json.dump([[round(s[0],2),round(tm[i+1],2)] for i,s in enumerate(S)],open("shots_times.json","w"))
tR=S[RT][0]
def lab(n,a,b): return f"tl.to('#l{n}',{{opacity:1,duration:.01}},{a:.2f}).to('#l{n}',{{opacity:0,duration:.01}},{max(b-0.02,a):.2f});"
def hl(id,a,b): return f"tl.to('#{id}',{{opacity:1,scale:1.1,duration:.2}},{a:.2f}).to('#{id}',{{opacity:.45,scale:1,duration:.2}},{b:.2f});"
tb0=T_("blue european"); tg0=T_("green designated"); tr0=T_("red everyone"); tre=T_("for visitors")
TRK=hl("trB",tb0,tg0)+hl("trG",tg0,tr0)+hl("trR",tr0,tre)+lab(0,0,tR)+lab(1,tR,END)
exec(open("html_tpl.py").read().replace("THE SURPRISE LIST","MISTAKES THAT COST YOU").replace("IF YOU MUST RETEST","TODAY AND RECAP").replace("part_C","part_D"))
used=set(re.findall(r'assets/img/([^"\)]+)',html))
for u in used:
    src="../assets/"+u
    if not os.path.exists(src): src="../../test40/assets/img/"+u
    if not os.path.exists(src): raise SystemExit("missing "+u)
    shutil.copy(src,"assets/img/"+u)
print("copied",len(used),"images; C0",C0,"END",END)
