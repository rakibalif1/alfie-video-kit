import random, json
R=random.Random(7)
NAVY,CREAM,SAF,BLUE,TEAL,RED,MIST="#14213D","#F4EDE1","#F2A541","#3A6EA5","#2A9D8F","#D1495B","#E8E6E1"
DUR=47.0
shots=[]   # html strings
def jag(w,h,j=9,step=46,seed=0):
    r=random.Random(seed);pts=[]
    nx=max(2,int(w/step));ny=max(2,int(h/step))
    for i in range(nx): pts.append((w*i/nx, r.uniform(0,j)))
    for i in range(ny): pts.append((w-r.uniform(0,j), h*i/ny))
    for i in range(nx): pts.append((w-w*i/nx, h-r.uniform(0,j)))
    for i in range(ny): pts.append((r.uniform(0,j), h-h*i/ny))
    return "polygon("+",".join(f"{x:.0f}px {y:.0f}px" for x,y in pts)+")"
_id=[0]
def nid(): _id[0]+=1; return f"e{_id[0]}"
def photo(img,x,y,w,h,rot=0,pos="50% 50%",at=0,zoom=1.0,tape=True,label=None,kb=1.07,fit="cover",bg=None,extra="",origin="50% 50%"):
    s=nid()
    lab=f'<div class="lab">{label}</div>' if label else ''
    tp=f'<div class="tape" style="left:{w*0.4:.0f}px;top:-18px;transform:rotate({R.uniform(-6,6):.1f}deg)"></div>' if tape else ''
    bgc=f"background:{bg};" if bg else ""
    return f'''<div class="pw" data-at="{at}" style="left:{x}px;top:{y}px;width:{w+28}px;height:{h+28}px;transform:rotate({rot}deg)"><div class="shadow"><div class="paper" style="width:{w+28}px;height:{h+28}px;clip-path:{jag(w+28,h+28,10,44,R.randint(0,999))}"></div><div class="ph" style="left:14px;top:14px;width:{w}px;height:{h}px;{bgc}clip-path:{jag(w,h,8,40,R.randint(0,999))}"><img src="assets/img/{img}" style="object-fit:{fit};object-position:{pos}" data-kb="{kb}" data-or="{origin}"></div></div>{tp}{lab}{extra}</div>'''
def ransom(text,x,y,size=96,rot=0,at=0,gap=1.0,cols=None,stag=0.022):
    r=random.Random(hash(text)%9999+int(x))
    fonts=["Bangers","KalamB","LoraB","Bangers","Inter"]
    cc=cols or [(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY),(BLUE,"#fff"),(RED,"#fff"),(TEAL,"#fff")]
    out=[]
    for ch in text:
        if ch==" ": out.append('<span class="sp"></span>');continue
        bgc,fc=r.choice(cc);f=r.choice(fonts);sz=size*r.uniform(.85,1.12)
        out.append(f'<span class="rl" style="background:{bgc};color:{fc};font-family:{f};font-size:{sz:.0f}px;transform:rotate({r.uniform(-6,6):.1f}deg) translateY({r.uniform(-6,6):.0f}px)">{ch}</span>')
    return f'<div class="rs" data-at="{at}" data-stag="{stag}" style="left:{x}px;top:{y}px;transform:rotate({rot}deg)">{"".join(out)}</div>'
def tag(text,x,y,at=0,bg=SAF,fc=NAVY,size=40,rot=-3):
    return f'<div class="tg pop" data-at="{at}" style="left:{x}px;top:{y}px;background:{bg};color:{fc};font-size:{size}px;transform:rotate({rot}deg)">{text}</div>'
def card(country,x,y,scale=1.0,at=0,rot=0,hi=False,hdr=NAVY,hdrc=SAF,sub="SAMPLE LICENCE",code="SMP-000-X"):
    circ='<div class="circ"></div>' if hi else ''
    return f'''<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;transform:rotate({rot}deg)"><div style="transform:scale({scale});transform-origin:0 0"><div class="card"><div class="ch" style="background:{hdr};color:{hdrc}">{sub}</div><div class="cb"><div class="cph"><i></i><b></b></div><div class="cf"><p>1. SAMPLE</p><p>2. HOLDER</p><p>3. 01.01.1990</p><p class="iss">4. ISSUED IN: {country}{circ}</p><div class="bars"></div></div></div><div class="cs">SAMPLE</div><div class="cc">{code} · not a real document</div></div></div></div>'''
def block(x,y,w,h,col,rot=0,at=0,seed=1,pop=True):
    return f'<div class="blk{" pop" if pop else ""}" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{col};transform:rotate({rot}deg);clip-path:{jag(w,h,12,50,seed)}"></div>'
def shot(t0,t1,bg,body,name=""):
    i=len(shots)
    shots.append(f'<div id="s{i}" class="clip shot" data-start="{t0}" data-duration="{round(t1-t0,2)}" data-track-index="1" style="background-color:{bg}">{body}</div>')

# ---- shots (times from whisper word timings on the 1.15x audio) ----
# A 0-1.1 Heathrow "You landed in Britain"
shot(0,1.15,NAVY, block(60,90,700,820,SAF,-3,0,3)+photo("heathrow.jpg",300,130,1360,720,-1.5,"40% 50%",0.0,label="HEATHROW ARRIVALS")+ransom("LANDED",120,760,120,-4,0.1))
# B 1.15-2.7 licence in bag
shot(1.15,2.7,CREAM, block(1000,150,800,700,BLUE,2,0,5)+card("YOUR COUNTRY",220,260,1.6,0.0,-4)+ransom("DRIVING",1020,200,120,4,0.25)+ransom("LICENCE",1060,360,120,-3,0.45,cols=[(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)]) )
# B2 2.7-5.5 clock (cut on "clock" 3.06 ... keep 'and a clock' at 2.68)
shot(2.68,5.5,NAVY, block(1100,120,700,780,RED,3,0,8)+photo("clock.jpg",260,110,780,790,-2,"50% 40%",0.0,label="THE CLOCK")+ransom("TICK",1130,200,170,4,3.4)+ransom("TOCK",1150,420,170,-5,3.9)+ransom("STARTED",1090,650,100,2,3.5),)
# C 5.5-6.65 stamp 12 months
shot(5.5,6.65,CREAM, block(900,100,880,820,SAF,-2,0,11)+photo("stamp.jpg",160,120,860,760,-3,"50% 50%",5.5,label="ENTRY STAMP")+ransom("12",1010,170,260,3,5.9)+ransom("MONTHS",1000,520,140,-2,6.15))
# D 6.65-7.7 drive here (London, taxi on the left)
shot(6.65,7.72,NAVY, block(80,600,900,330,TEAL,2,0,12)+photo("lookleft.jpg",620,100,700,820,2,"50% 55%",6.65,label="LONDON: CARS KEEP LEFT")+ransom("DRIVE",1010,200,150,-4,6.7)+ransom("HERE",1050,420,150,3,6.95)+tag("KEEP LEFT",140,700,7.1,SAF,NAVY,50,-5))
# E 7.72-8.55 after that (type card, red)
shot(7.72,8.6,RED, ransom("AFTER",300,200,220,-4,7.75,cols=[(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)])+ransom("THAT",620,500,220,3,7.95,cols=[(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)])+block(1400,700,420,200,NAVY,-4,7.9,2))
# F 8.6-11.35 crash not covered
shot(8.6,11.35,RED, block(1050,110,760,420,NAVY,2,0,13)+photo("crash3.jpg",120,110,1060,720,-2,"50% 60%",8.6,label="AFTER A CRASH")+ransom("NOT",1100,560,170,3,9.0,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY)])+ransom("COVERED",1110,740,110,-2,9.3,cols=[(CREAM,NAVY),("#fff",RED),(SAF,NAVY)])+tag("INSURANCE?",1250,150,9.1,SAF,NAVY,52,4))
# G1-G4 four countries
def country(t0,t1,flag,name,cardcol,hdr,bg,seed):
    shot(t0,t1,bg, block(900,120,900,800,cardcol,2,0,seed)+photo(flag,110,150,900,640,-2,"50% 50%",t0,label=name.title()+" flag",kb=1.05)+card(name,930,300,1.25,t0+0.05,3,hdr=hdr)+ransom(name,140,780,130,-2,t0+0.08))
country(11.3,12.45,"flag_in.jpg","INDIA",SAF,NAVY,CREAM,21)
country(12.45,13.1,"flag_pk.png","PAKISTAN",TEAL,NAVY,NAVY,22)
country(13.1,13.75,"flag_bd.jpg","BANGLADESH",RED,NAVY,CREAM,23)
country(13.75,14.55,"flag_ng.jpg","NIGERIA",TEAL,NAVY,NAVY,24)
# G5 grid
fl=[("flag_in.jpg","INDIA"),("flag_pk.png","PAKISTAN"),("flag_bd.jpg","BANGLADESH"),("flag_ng.jpg","NIGERIA")]
g="";
for k,(f,n) in enumerate(fl):
    x=150+k*430
    g+=photo(f,x,110,380,260,[-2,2,-1,3][k],"50% 50%",14.55+0.08*k,tape=False,kb=1.03)+card(n,x+10,300,0.62,14.65+0.08*k,[2,-2,2,-2][k])
shot(14.55,16.95,NAVY, g+ransom("THIS VIDEO",200,600,130,-2,15.2,stag=0.03)+ransom("IS FOR YOU",520,780,130,2,15.9,stag=0.03)) 
# I fork
shot(16.95,19.15,CREAM, block(1000,120,820,800,BLUE,-2,0,33)+photo("fork.jpg",110,120,1160,780,-2,"50% 50%",16.95,label="WHICH WAY?")+ransom("WHICH",1010,200,150,3,17.6)+ransom("RULE?",1050,420,150,-3,18.05))
# J one thing
shot(19.15,20.5,NAVY, ransom("ONE",200,160,300,-3,19.2)+ransom("THING",520,520,300,3,19.65,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)])+block(1450,160,380,280,RED,5,19.3,3))
# K country of issue
shot(20.5,23.05,TEAL, block(120,130,820,820,CREAM,-2,0,41,False)+card("INDIA",260,300,1.9,20.5,-2,hi=True,sub="SAMPLE LICENCE")+ransom("WHERE IT",1000,180,120,3,20.6)+ransom("WAS ISSUED",1000,380,100,-2,21.0)+tag("NOT YOUR PASSPORT",1020,640,21.9,SAF,NAVY,46,3))
# L map GB
def mapw(at,x=1000,y=100):
    return photo("map_gb.svg",x,y,700,800,2,"50% 50%",at,tape=False,kb=1.04,bg=CREAM)
shot(23.05,25.3,NAVY, block(60,150,900,740,SAF,-2,0,51)+mapw(23.05)+ransom("GREAT",120,200,150,-3,23.5)+ransom("BRITAIN",140,430,150,2,23.9)+tag("ENGLAND · SCOTLAND · WALES",120,700,24.3,CREAM,NAVY,44,-2))
# M zoom pins
shot(25.3,27.5,CREAM, block(100,120,760,780,BLUE,-2,0,61)+photo("map_gb.svg",980,90,800,820,-2,"50% 40%",25.3,tape=False,kb=1.3,bg=NAVY, extra="",origin="50% 60%")
   +tag("ENGLAND",1330,500,25.32,SAF,NAVY,50,-3)+tag("SCOTLAND",1230,260,26.22,TEAL,"#fff",50,3)+tag("WALES",1060,560,26.66,RED,"#fff",50,-4)
   +ransom("THE 3",150,200,150,-2,25.4)+ransom("NATIONS",150,420,130,2,25.7)  )
# N NI
shot(27.5,30.55,NAVY, block(1020,110,820,760,"#9a9a9a",-2,0,71)+photo("map_gb.svg",1050,90,700,800,2,"22% 52%",27.5,tape=False,kb=1.9,bg=CREAM,origin="30% 56%")+tag("NORTHERN IRELAND",1070,420,27.6,"#9a9a9a",NAVY,46,-3)
   +ransom("SEPARATE",130,220,150,-3,28.35,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)])+ransom("RULES",150,450,170,3,28.66,cols=[(CREAM,NAVY),("#9a9a9a",NAVY),("#fff",NAVY)])+tag("NOT IN THIS VIDEO",160,720,29.3,SAF,NAVY,44,-2))
# O1 3 groups
shot(30.55,31.8,CREAM, ransom("THREE",180,160,270,-3,30.6)+ransom("GROUPS",420,500,270,3,30.95)+block(1420,160,420,260,SAF,5,30.8,2))
# O2 three blocks
def gb(x,col,lab,at,fc="#fff",s=0):
    return block(x,150,520,720,col,0,at,s)+ransom(lab,x+50,420,150,-3,at+0.15,cols=[("#fff",col),(CREAM,NAVY),(NAVY,CREAM)]).replace('class="rs"','class="rs"')
shot(31.8,34.75,NAVY, gb(150,BLUE,"BLUE",31.86,s=81)+gb(700,TEAL,"GREEN",32.34,s=82)+gb(1250,RED,"RED",32.86,s=83))
# P EU map blue
shot(34.75,36.65,BLUE, block(1000,110,800,780,CREAM,2,0,91,False)+photo("map_eu.svg",1010,130,760,720,2,"50% 50%",34.75,tape=False,kb=1.05,bg=CREAM)+ransom("BLUE",120,200,260,-3,34.8,cols=[(CREAM,NAVY),("#fff",BLUE),(SAF,NAVY),(NAVY,CREAM)])+tag("EU + EEA COUNTRIES",140,620,35.6,SAF,NAVY,48,-3))
# Q EU licences
shot(36.65,39.15,CREAM, block(80,640,1760,300,BLUE,0,0,95,False)+photo("lic_de.jpg",110,120,820,520,-3,"50% 50%",36.65,label="GERMANY (EU)",fit="contain",bg=CREAM)+photo("lic_no.jpg",980,160,820,520,3,"50% 50%",37.6,label="NORWAY (EEA)",fit="contain",bg=CREAM)+ransom("EU or EEA",420,700,130,-2,37.1,cols=[("#fff",BLUE),(CREAM,NAVY),(SAF,NAVY)]))
# R 70
shot(39.15,41.25,NAVY, block(100,130,900,780,BLUE,-2,0,101)+photo("lic_at.jpg",170,260,780,520,-3,"50% 50%",39.15,label="AUSTRIA (EU)",fit="contain",bg=CREAM)+ransom("UNTIL",1080,180,130,3,39.75)+ransom("70",1160,380,380,-4,40.45,cols=[(SAF,NAVY),(CREAM,NAVY),("#fff",NAVY)]))
# S1 under 67
shot(41.25,42.95,CREAM, block(1000,120,820,780,TEAL,2,0,111)+photo("lic_no.jpg",120,200,850,540,2,"50% 50%",41.25,label="NORWAY (EEA)",fit="contain",bg=CREAM)+ransom("UNDER",1040,190,130,-3,41.7)+ransom("67",1110,400,320,3,41.95,cols=[(SAF,NAVY),(NAVY,CREAM),("#fff",NAVY)])+tag("WHEN YOU MOVED",1060,780,42.3,NAVY,CREAM,44,-2))
# S2 resident
shot(42.95,44.85,TEAL, ransom("BECAME",140,150,200,-3,43.05,cols=[(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)])+ransom("RESIDENT",330,480,200,3,43.45,cols=[(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)])+photo("stamp.jpg",1230,130,500,400,5,"50% 50%",43.2,label="ENTRY STAMP"))
# T optional swap
shot(44.85,DUR,CREAM, block(90,130,1740,760,SAF,0,0,121,False)+card("EU",150,300,1.25,44.9,-4,sub="YOUR EU LICENCE",hdr=BLUE,hdrc="#fff")+photo("lic_uk.jpg",1000,260,700,450,3,"50% 50%",45.35,label="UK LICENCE",fit="contain",bg=CREAM)+ransom("OPTIONAL",360,730,130,-2,45.65)+tag("→ SWAP",830,440,45.1,NAVY,CREAM,70,0))

css=f'''
@font-face{{font-family:Bangers;src:url(assets/fonts/Bangers-Regular.ttf)}}
@font-face{{font-family:KalamB;src:url(assets/fonts/Kalam-Bold.ttf)}}
@font-face{{font-family:LoraB;src:url(assets/fonts/Lora.ttf);font-weight:100 900}}
html,body{{margin:0;background:{NAVY}}}
#root{{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;background:{NAVY}}}
.shot{{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}}
.shot::before{{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(20,33,61,.14) 2.5px,transparent 3px) 0 0/26px 26px}}
.pw,.cw,.rs,.tg,.blk{{position:absolute}}
.shadow{{filter:drop-shadow(8px 12px 10px rgba(0,0,0,.45));position:absolute;left:0;top:0;width:100%;height:100%}}
.paper{{position:absolute;left:0;top:0;background:#fbf7ee}}
.ph{{position:absolute;overflow:hidden;background:#222}}
.ph img{{width:100%;height:100%;display:block}}
.tape{{position:absolute;width:150px;height:44px;background:rgba(242,165,65,.85);box-shadow:0 2px 4px rgba(0,0,0,.3)}}
.lab{{position:absolute;left:24px;bottom:-14px;background:{NAVY};color:{MIST};font:700 26px Inter,sans-serif;padding:6px 16px;letter-spacing:1px}}
.rs{{display:flex;flex-wrap:nowrap;white-space:nowrap;align-items:center;filter:drop-shadow(3px 5px 4px rgba(0,0,0,.4))}}
.rl{{display:inline-block;padding:2px 12px;margin:0 3px;line-height:1.05;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)}}
.sp{{display:inline-block;width:34px}}
.tg{{font-family:Bangers;padding:6px 24px;letter-spacing:2px;box-shadow:4px 6px 0 rgba(0,0,0,.35);white-space:nowrap}}
.card{{width:560px;height:350px;background:#e9eef2;border:3px solid {NAVY};border-radius:22px;position:relative;overflow:hidden;box-shadow:6px 10px 14px rgba(0,0,0,.4);font-family:Inter,sans-serif;color:{NAVY}}}
.ch{{height:54px;line-height:54px;font:700 28px Inter;padding-left:24px;letter-spacing:3px}}
.cb{{display:flex;padding:18px 22px;gap:22px}}
.cph{{width:150px;height:190px;background:#b9c3cc;position:relative;border-radius:6px}}
.cph i{{position:absolute;left:45px;top:26px;width:60px;height:60px;border-radius:50%;background:#8795a1}}
.cph b{{position:absolute;left:20px;top:100px;width:110px;height:90px;border-radius:55px 55px 0 0;background:#8795a1}}
.cf p{{margin:0 0 9px;font:600 22px Inter;position:relative;white-space:nowrap}}
.bars{{height:12px;width:260px;background:#c5ced6;margin-top:16px;box-shadow:0 22px 0 #c5ced6}}
.cs{{position:absolute;left:60px;top:120px;font:700 110px Bangers;color:rgba(209,73,91,.28);transform:rotate(-18deg);letter-spacing:6px}}
.cc{{position:absolute;left:22px;bottom:12px;font:600 17px Inter;color:#5b6b7a}}
.circ{{position:absolute;left:-12px;top:-8px;width:340px;height:42px;border:5px solid {RED};border-radius:50%}}
#badge{{position:absolute;left:20px;top:20px;width:430px;height:42px;line-height:42px;background:{NAVY};color:{MIST};font:700 20px Inter;text-align:center;border-radius:8px;z-index:50;border:2px solid {SAF}}}
#tracker{{position:absolute;left:1560px;top:20px;width:340px;height:58px;z-index:50;display:flex;gap:8px}}
#tracker div{{flex:1;line-height:58px;text-align:center;font:700 26px Bangers;letter-spacing:2px;color:#fff;border-radius:8px;opacity:.45;border:3px solid {NAVY}}}
'''
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>test40</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1920" data-height="1080">
{chr(10).join(shots)}
<div id="badge" class="clip" data-start="0" data-duration="{DUR}" data-track-index="2">Info as of December 2026 · check GOV.UK</div>
<div id="tracker" class="clip" data-start="30.55" data-duration="{round(DUR-30.55,2)}" data-track-index="3"><div id="trB" style="background:{BLUE}">BLUE</div><div id="trG" style="background:{TEAL}">GREEN</div><div id="trR" style="background:{RED}">RED</div></div>
<audio id="vo" src="audio/vo115.wav" data-start="0" data-duration="46.66" data-track-index="4"></audio>
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
document.querySelectorAll('.shot').forEach(s=>{{
  const t0=parseFloat(s.dataset.start),d=parseFloat(s.dataset.duration);
  s.querySelectorAll('.pw').forEach((p,i)=>{{const a=t0+(parseFloat(p.dataset.at)>t0?parseFloat(p.dataset.at)-t0:0);
    tl.fromTo(p,{{scale:.85,y:50,opacity:(t0<0.1?1:.4)}},{{scale:1,y:0,opacity:1,duration:.3,ease:'back.out(1.6)'}},a+0.02*i);
    const im=p.querySelector('img');gsap.set(im,{{transformOrigin:im.dataset.or||'50% 50%'}});tl.fromTo(im,{{scale:1}},{{scale:parseFloat(im.dataset.kb||1.06),duration:d,ease:'none'}},t0);}});
  s.querySelectorAll('.pop,.blk').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=at>t0?at:t0;
    tl.fromTo(p,{{scale:.7,opacity:(t0<0.1?1:.4)}},{{scale:1,opacity:1,duration:.28,ease:'back.out(1.8)'}},a);}});
  s.querySelectorAll('.rs').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=Math.max(at,t0);
    tl.fromTo(p.querySelectorAll('.rl'),{{scale:1.9,opacity:0,y:-30}},{{scale:1,opacity:1,y:0,duration:.16,ease:'power3.out',stagger:parseFloat(p.dataset.stag)}},a);}});
}});
tl.to('#trB',{{opacity:1,scale:1.08,duration:.2}},34.75).to('#trB',{{opacity:.45,scale:1,duration:.2}},46.5);
tl.fromTo('#tracker',{{y:-80}},{{y:0,duration:.3,ease:'back.out(1.5)'}},30.55);
window.__timelines['main']=tl;
</script></body></html>'''
open("index.html","w").write(html)
print(len(shots),"shots")
