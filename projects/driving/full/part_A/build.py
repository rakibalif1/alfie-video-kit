import json,re,sys,os
from lib import *
import lib
A="../audio/"
W=json.load(open(A+"words.json")); SEC=json.load(open(A+"sections.json"))
def norm(s): return re.sub(r"[^a-z0-9]","",s.lower())
TOK=[norm(w["w"]) for w in W]
def sec(prefix):
    for k,v in SEC.items():
        if k.upper().startswith(prefix.upper()): return v
    raise SystemExit("no section "+prefix)
END=round(sec("THE 12")[0],2); WG0=sec("WHICH")[0]
cur=[0]
def T(phrase):
    ws=[norm(x) for x in phrase.split()]
    for i in range(cur[0],len(TOK)-len(ws)+1):
        if TOK[i:i+len(ws)]==ws: cur[0]=i+1; return W[i]["s"]
    raise SystemExit(f"anchor not found after idx {cur[0]}: {phrase}  (near: {' '.join(TOK[cur[0]:cur[0]+8])})")
X=cross=lambda x,y,w,h,at,thick=26:(f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">'
   f'<div style="position:absolute;left:0;top:{h/2-thick/2}px;width:{w}px;height:{thick}px;background:{RED};transform:rotate(32deg);box-shadow:3px 5px 0 rgba(0,0,0,.35)"></div>'
   f'<div style="position:absolute;left:0;top:{h/2-thick/2}px;width:{w}px;height:{thick}px;background:{RED};transform:rotate(-32deg);box-shadow:3px 5px 0 rgba(0,0,0,.35)"></div></div>')
CC=[(CREAM,NAVY),("#fff",NAVY),(SAF,NAVY)]
S=[]  # (anchor_time, bg, fn(t0,t1)->body)
def add(anchor,bg,fn): S.append((0.0 if anchor is None else T(anchor),bg,fn))
# ================= HOOK =================
add(None,NAVY,lambda a,b: block(60,90,760,820,SAF,-3,a,3)+photo("hook_stamp.jpg",230,120,980,760,-3,"50% 50%",a,label="UK ENTRY STAMP, HEATHROW")+photo("heathrow.jpg",1130,560,640,380,3,"50% 50%",a,tape=False,label="LANDED")+ransom("12",1180,110,300,4,a+0.1)+ransom("MONTHS",1130,430,130,-3,a+0.25))
add("driving",CREAM,lambda a,b: block(1000,150,800,700,BLUE,2,a,5)+card("YOUR COUNTRY",220,260,1.6,a,-4)+ransom("DRIVING",1020,200,120,4,a+0.15)+ransom("LICENCE",1060,360,120,-3,a+0.35,cols=[(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)]))
add("and a clock",NAVY,lambda a,b: block(1100,120,700,780,RED,3,a,8)+photo("clock.jpg",260,110,780,790,-2,"50% 40%",a,label="THE CLOCK")+ransom("TICK",1130,200,170,4,a+0.5)+ransom("TOCK",1150,420,170,-5,a+0.9))
add("just started",CREAM,lambda a,b: block(100,140,760,740,RED,-2,a,9)+photo("countdown.jpg",900,110,860,700,2,"50% 50%",a,label="COUNTDOWN CLOCK")+ransom("STARTED",120,200,120,-3,a+0.1)+ransom("TICKING",140,400,120,3,a+0.45))
add("for 12",SAF,lambda a,b: block(1000,100,800,820,NAVY,-2,a,11)+photo("calendar_wall.jpg",150,120,860,780,-2,"50% 50%",a,label="12 MONTHS")+ransom("12",1060,150,280,3,a+0.1)+ransom("MONTHS",1030,480,140,-2,a+0.35,cols=[(CREAM,NAVY),(SAF,NAVY),("#fff",NAVY)]))
add("you can drive",NAVY,lambda a,b: block(80,600,900,330,TEAL,2,a,12)+photo("lookleft.jpg",620,100,700,820,2,"50% 55%",a,label="LONDON: CARS KEEP LEFT")+ransom("DRIVE",1010,200,150,-4,a+0.05)+ransom("HERE",1050,420,150,3,a+0.3)+tag("KEEP LEFT",140,700,a+0.5,SAF,NAVY,50,-5))
add("after that",RED,lambda a,b: block(60,120,640,740,NAVY,-3,a,2)+photo("calendar_sheet.jpg",150,150,640,640,3,"50% 50%",a,label="AFTER THAT")+ransom("AFTER",760,200,200,-4,a+0.05,cols=CC+[(NAVY,CREAM)])+ransom("THAT",900,500,200,3,a+0.3,cols=CC+[(NAVY,CREAM)]))
add("your insurance",CREAM,lambda a,b: block(1000,120,820,760,RED,2,a,13)+photo("insurance_green.png",110,160,1000,640,-2,"50% 50%",a,label="INSURANCE",fit="contain",bg=CREAM)+ransom("INSURANCE",990,250,100,-2,a+0.1)+tag("MOTOR INSURANCE CARD",1160,540,a+0.5,SAF,NAVY,48,3))
add("may not cover",RED,lambda a,b: block(1050,110,760,420,NAVY,2,a,14)+photo("crash_airbags.jpg",120,110,1060,720,-2,"50% 50%",a,label="AFTER A CRASH")+ransom("NOT",1100,560,170,3,a+0.05,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY)])+ransom("COVERED",1110,740,100,-2,a+0.3,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY)])+tag("INSURANCE?",1250,150,a+0.6,SAF,NAVY,52,4))
def country(flag,name,cardcol,hdr,bg,seed,cross_it=False):
    return lambda a,b: block(900,120,900,800,cardcol,2,a,seed)+photo(flag,110,150,900,640,-2,"50% 50%",a,label=name.title()+" flag",kb=1.05)+card(name,930,300,1.25,a,3,hdr=hdr)+ransom(name,140,780,130,-2,a+0.08)
add("if youre",CREAM,country("flag_in.jpg","INDIA",SAF,NAVY,CREAM,21))
add("pakistan",NAVY,country("flag_pk.png","PAKISTAN",TEAL,NAVY,NAVY,22))
add("bangladesh",CREAM,country("flag_bd.jpg","BANGLADESH",RED,NAVY,CREAM,23))
add("nigeria",NAVY,country("flag_ng.jpg","NIGERIA",TEAL,NAVY,NAVY,24))
def grid(a,b):
    g=""
    for k,(f,n) in enumerate([("flag_in.jpg","INDIA"),("flag_pk.png","PAKISTAN"),("flag_bd.jpg","BANGLADESH"),("flag_ng.jpg","NIGERIA")]):
        x=150+k*430; g+=photo(f,x,110,380,260,[-2,2,-1,3][k],"50% 50%",a,tape=False,kb=1.03)+card(n,x+10,300,0.62,a+0.05*k,[2,-2,2,-2][k])
    return g+ransom("THIS VIDEO",200,600,130,-2,a+0.2,stag=0.03)
add("this video",NAVY,grid)
add("especially",CREAM,lambda a,b: block(100,130,1720,760,SAF,0,a,31,False)+card("YOUR COUNTRY",200,230,1.5,a,-3)+photo("passports.jpg",1040,150,700,500,3,"50% 50%",a,label="FOR YOU")+ransom("FOR YOU",1000,680,190,-2,a+0.2))
add("so which",CREAM,lambda a,b: block(1000,120,820,800,BLUE,-2,a,33)+photo("fork.jpg",110,120,1160,780,-2,"50% 50%",a,label="WHICH WAY?")+ransom("WHICH",1010,200,150,3,a+0.1)+ransom("RULE?",1050,420,150,-3,a+0.5))
add("it depends",NAVY,lambda a,b: block(1100,160,720,700,RED,5,a,3)+card("ONE THING",160,250,1.6,a,-3)+ransom("ONE",1130,200,260,-3,a+0.1)+ransom("THING",1150,520,200,3,a+0.45,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("where your",TEAL,lambda a,b: block(120,130,820,820,CREAM,-2,a,41,False)+card("INDIA",260,300,1.9,a,-2,hi=True)+ransom("WHERE IT",1000,180,120,3,a+0.1)+ransom("WAS ISSUED",1000,380,100,-2,a+0.5)+tag("NOT YOUR PASSPORT",1020,640,a+1.4,SAF,NAVY,46,3))
add("this video is",NAVY,lambda a,b: block(60,150,900,740,SAF,-2,a,51)+photo("unionbridge.jpg",110,170,760,540,-3,"50% 50%",a,label="SCOTLAND TO ENGLAND")+photo("map_gb.svg",1000,100,700,800,2,"50% 50%",a,tape=False,kb=1.04,bg=CREAM)+ransom("GREAT",120,730,110,-3,a+0.3)+ransom("BRITAIN",480,730,110,2,a+0.6))
add("england",CREAM,lambda a,b: block(100,120,760,780,BLUE,-2,a,61)+photo("map_gb.svg",980,90,800,820,-2,"50% 40%",a,tape=False,kb=1.3,bg=NAVY,origin="50% 60%")+tag("ENGLAND",1330,500,a+0.02,SAF,NAVY,50,-3)+tag("SCOTLAND",1230,260,a+0.9,TEAL,"#fff",50,3)+tag("WALES",1060,560,a+1.35,RED,"#fff",50,-4)+ransom("THE 3",150,200,150,-2,a+0.1)+ransom("NATIONS",150,420,130,2,a+0.4))
add("northern",NAVY,lambda a,b: block(1020,110,820,760,"#9a9a9a",-2,a,71)+photo("map_gb.svg",1050,90,700,800,2,"22% 52%",a,tape=False,kb=1.9,bg=CREAM,origin="30% 56%")+tag("NORTHERN IRELAND",1070,420,a+0.05,"#9a9a9a",NAVY,46,-3)+ransom("NORTHERN",130,250,130,-3,a+0.2,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)])+ransom("IRELAND",150,460,130,3,a+0.4,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)]))
add("separate",CREAM,lambda a,b: block(100,130,900,760,"#9a9a9a",3,a,72)+photo("map_gb.svg",1000,110,700,780,-2,"30% 60%",a,tape=False,kb=1.5,bg=NAVY,origin="30% 60%")+ransom("SEPARATE",130,230,150,-3,a+0.05,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)])+ransom("RULES",150,460,170,3,a+0.35,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)])+tag("NOT IN THIS VIDEO",160,720,a+1.0,SAF,NAVY,44,-2))
# ================= WHICH GROUP =================
add("there are",CREAM,lambda a,b: block(1100,140,720,700,SAF,5,a,2)+photo("passports.jpg",150,150,900,640,-3,"50% 50%",a,label="THREE GROUPS")+ransom("THREE",180,640,200,-3,a+0.05)+ransom("GROUPS",600,700,130,3,a+0.4))
def gb(x,col,lab,at,cname,sub,hdr,hc,s=0):
    return block(x,150,520,740,col,0,at,s)+card(cname,x+10,200,0.88,at,[-3,2,-2][s%3],sub=sub,hdr=hdr,hdrc=hc)+ransom(lab,x+60,560,130,-3,at+0.1,cols=[("#fff",col),(CREAM,NAVY),(NAVY,CREAM)])
add("blue",NAVY,lambda a,b: gb(150,BLUE,"BLUE",a,"EU / EEA","EU LICENCE",BLUE,"#fff",0)+gb(700,TEAL,"GREEN",a+0.5,"CANADA","DESIGNATED",TEAL,"#fff",1)+gb(1250,RED,"RED",a+1.0,"INDIA","EVERYONE ELSE",RED,"#fff",2))
add("blue",BLUE,lambda a,b: block(1000,110,800,780,CREAM,2,a,91,False)+photo("map_eu.svg",1010,130,760,720,2,"50% 50%",a,tape=False,kb=1.05,bg=CREAM)+ransom("BLUE",120,200,260,-3,a+0.05,cols=[(CREAM,NAVY),("#fff",BLUE),(SAF,NAVY),(NAVY,CREAM)])+tag("EU + EEA COUNTRIES",140,620,a+0.7,SAF,NAVY,48,-3))
add("european",CREAM,lambda a,b: block(80,640,1760,300,BLUE,0,a,95,False)+photo("lic_de.jpg",450,120,1000,520,-3,"50% 50%",a,label="GERMANY (EU)",fit="contain",bg=CREAM)+ransom("EU",120,700,130,-2,a+0.05,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)]))
add("european economic",CREAM,lambda a,b: block(80,640,1760,300,BLUE,0,a,96,False)+photo("lic_no.jpg",450,120,1000,520,3,"50% 50%",a,label="NORWAY (EEA)",fit="contain",bg=CREAM)+ransom("EEA",1000,700,130,-2,a+0.05,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)]))
add("you can drive",NAVY,lambda a,b: block(100,130,900,780,BLUE,-2,a,101)+photo("lic_at.jpg",170,260,780,520,-3,"50% 50%",a,label="AUSTRIA (EU)",fit="contain",bg=CREAM)+ransom("UNTIL",1080,180,130,3,a+0.6)+ransom("70",1160,380,380,-4,a+1.3,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
add("if you were",CREAM,lambda a,b: block(1000,120,820,780,TEAL,2,a,111)+photo("lic_no.jpg",120,200,850,540,2,"50% 50%",a,label="NORWAY (EEA)",fit="contain",bg=CREAM)+ransom("UNDER",1040,190,130,-3,a+0.1)+ransom("67",1110,400,320,3,a+0.35,cols=[(SAF,NAVY),(NAVY,CREAM),("#fff",NAVY)])+tag("WHEN YOU MOVED",1060,780,a+0.7,NAVY,CREAM,44,-2))
add("when you became",TEAL,lambda a,b: block(1000,120,820,780,SAF,3,a,112)+photo("terraced.jpg",120,150,900,700,-3,"50% 50%",a,label="BECAME A RESIDENT")+ransom("BECAME",1040,200,150,-3,a+0.1,cols=CC+[(NAVY,CREAM)])+ransom("RESIDENT",1020,430,130,3,a+0.5,cols=CC+[(NAVY,CREAM)]))
add("swapping",CREAM,lambda a,b: block(90,130,1740,760,SAF,0,a,121,False)+card("EU",150,300,1.25,a,-4,sub="YOUR EU LICENCE",hdr=BLUE,hdrc="#fff")+photo("lic_uk.jpg",1000,260,700,450,3,"50% 50%",a,label="UK LICENCE",fit="contain",bg=CREAM)+ransom("OPTIONAL",360,730,130,-2,a+0.3)+tag("→ SWAP",830,440,a+0.1,NAVY,CREAM,70,0))
# GREEN
add("green",TEAL,lambda a,b: block(100,120,1720,780,CREAM,0,a,131,False)+card("CANADA",150,230,1.0,a,-3,hdr=TEAL,hdrc="#fff",sub="SAMPLE LICENCE")+card("JAPAN",700,310,1.0,a+0.12,2,hdr=TEAL,hdrc="#fff")+card("AUSTRALIA",1200,230,1.0,a+0.24,-2,hdr=TEAL,hdrc="#fff")+ransom("GREEN",120,720,150,-3,a+0.1,cols=[("#fff",TEAL),(NAVY,CREAM),(SAF,NAVY)])+ransom("DESIGNATED",600,760,100,2,a+0.5,cols=[("#fff",TEAL),(NAVY,CREAM),(SAF,NAVY)]))
add("swap",CREAM,lambda a,b: block(90,130,1740,760,TEAL,0,a,141,False)+card("CANADA",150,300,1.1,a,-4,hdr=TEAL,hdrc="#fff")+photo("lic_uk.jpg",1000,260,700,450,3,"50% 50%",a,label="BRITISH LICENCE",fit="contain",bg=CREAM)+tag("→ SWAP",830,440,a+0.1,NAVY,CREAM,70,0))
add("with no",NAVY,lambda a,b: block(1050,110,760,780,TEAL,3,a,151)+photo("practical_centre.jpg",110,130,1000,700,-2,"50% 50%",a,label="PRACTICAL TEST CENTRE")+cross(260,230,700,500,a+0.1)+ransom("NO",1100,160,330,3,a+0.15,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+ransom("TEST",1100,500,220,-2,a+0.4))
add("if you do",CREAM,lambda a,b: block(1000,120,820,780,SAF,2,a,161)+photo("calendar_wall.jpg",120,140,860,760,-2,"50% 50%",a,label="THE 5-YEAR WINDOW")+ransom("5",1060,170,380,3,a+0.4,cols=[(NAVY,CREAM),(TEAL,"#fff")])+ransom("YEARS",1020,560,150,-2,a+0.7))
add("of becoming",TEAL,lambda a,b: block(100,120,820,780,CREAM,-2,a,171,False)+photo("terraced.jpg",960,130,820,700,3,"50% 50%",a,label="BECOMING A RESIDENT")+ransom("RESIDENT",110,250,150,-3,a+0.1,cols=CC+[(NAVY,CREAM)])+ransom("SINCE DAY 1",150,500,100,2,a+0.5))
add("leave",NAVY,lambda a,b: block(1000,120,820,780,RED,3,a,181)+photo("hourglass.jpg",120,140,860,760,-2,"50% 50%",a,label="TIME RUNS OUT")+ransom("TOO",1060,200,170,-3,a+0.1)+ransom("LONG?",1050,440,170,3,a+0.4))
add("and you take",CREAM,lambda a,b: block(100,120,820,780,TEAL,-2,a,191)+photo("theory_centre.jpg",900,130,880,700,2,"50% 50%",a,label="THEORY TEST CENTRE")+ransom("TESTS",110,230,200,-3,a+0.1)+tag("THEORY + PRACTICAL",120,560,a+0.6,SAF,NAVY,46,-2))
# RED
add("red",NAVY,lambda a,b: block(100,120,1720,780,RED,0,a,201,False)+photo("passports.jpg",150,170,820,600,-3,"50% 50%",a,label="EVERYONE ELSE")+ransom("RED",1000,170,330,3,a+0.1,cols=[("#fff",RED),(CREAM,NAVY),(NAVY,CREAM)])+ransom("EVERYONE",1000,520,110,-2,a+0.4)+ransom("ELSE",1100,680,110,2,a+0.6))
def redc(flag,name,seed):
    def f(a,b):
        body=block(900,120,900,800,RED,2,a,seed)+photo(flag,110,150,900,640,-2,"50% 50%",a,label=name.title()+" flag",kb=1.05) if flag else block(900,120,900,800,RED,2,a,seed)
        return body+card(name,930,300,1.25,a,3,hdr=NAVY)+cross(960,290,520,330,a+0.1,22)+tag("NOT DESIGNATED",150,780,a+0.2,SAF,NAVY,50,-3)+ransom(name,140,640,110,-2,a+0.05)
    return f
add("india",CREAM,redc("flag_in.jpg","INDIA",211))
add("pakistan",NAVY,redc("flag_pk.png","PAKISTAN",212))
add("bangladesh",CREAM,redc("flag_bd.jpg","BANGLADESH",213))
add("nigeria",NAVY,redc("flag_ng.jpg","NIGERIA",214))
add("the u",CREAM,lambda a,b: block(90,130,1740,760,RED,0,a,221,False)+card("USA",200,280,1.5,a,-3)+cross(230,270,800,440,a+0.1)+ransom("USA",1050,220,260,3,a+0.1)+tag("NOT DESIGNATED",1050,560,a+0.4,SAF,NAVY,52,-3))
add("none of",NAVY,lambda a,b: block(100,130,1720,740,RED,0,a,231,False)+card("INDIA",150,230,0.7,a,-3)+card("PAKISTAN",650,300,0.7,a+0.05,2)+card("NIGERIA",1150,230,0.7,a+0.1,-2)+cross(200,200,1500,600,a+0.1,34)+ransom("NONE",120,720,120,-3,a+0.3)+ransom("DESIGNATED",520,750,100,2,a+0.55))
add("the country",TEAL,lambda a,b: block(120,130,820,820,CREAM,-2,a,241,False)+card("INDIA",260,300,1.9,a,-2,hi=True)+ransom("COUNTRY",1000,180,130,3,a+0.1)+ransom("OF ISSUE",1000,380,120,-2,a+0.5)+tag("THAT COUNTS",1020,640,a+1.2,SAF,NAVY,50,3))
add("not your",NAVY,lambda a,b: block(1000,120,820,780,RED,3,a,251)+photo("passports.jpg",110,150,1000,720,-2,"50% 50%",a,label="PASSPORT")+cross(180,200,860,560,a+0.1,30)+ransom("NOT",1060,200,200,3,a+0.1)+ransom("PASSPORT",1020,480,110,-2,a+0.4))
add("find",CREAM,lambda a,b: gb(150,BLUE,"BLUE",a,"EU / EEA","EU LICENCE",BLUE,"#fff",0)+gb(700,TEAL,"GREEN",a+0.08,"CANADA","DESIGNATED",TEAL,"#fff",1)+gb(1250,RED,"RED",a+0.16,"INDIA","EVERYONE ELSE",RED,"#fff",2))
add("everything",NAVY,lambda a,b: block(100,130,1720,740,SAF,0,a,261,False)+photo("passports.jpg",150,180,640,520,-3,"50% 50%",a,tape=False,label="YOUR COLOUR")+ransom("EVERYTHING",760,190,120,-2,a+0.1)+ransom("DEPENDS",820,380,150,2,a+0.45)+ransom("ON IT",900,580,150,-3,a+0.8))
# ----- assemble -----
tm=[s[0] for s in S]+[END]; dur=[]
for i,(t0,bg,fn) in enumerate(S):
    t1=tm[i+1]; d=t1-t0; dur.append(d)
    if d>3.0: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s >3s")
    if d<0.5: print(f"WARN shot {i} {t0:.2f}-{t1:.2f} = {d:.2f}s very short")
    shot(round(t0,2),round(t1,2),bg,fn(round(t0,2),round(t1,2)))
open("shots_times.json","w").write(json.dumps([[round(s[0],2),round(tm[i+1],2)] for i,s in enumerate(S)]))
exec(open("html_tpl.py").read())
