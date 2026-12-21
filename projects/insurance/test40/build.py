import random, json
R=random.Random(7)
NAVY,CREAM,SAF,BLUE,TEAL,RED,MIST="#14213D","#F4EDE1","#F2A541","#3A6EA5","#2A9D8F","#D1495B","#E8E6E1"
DUR=52.0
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

.nm{{position:absolute;display:flex;align-items:center;gap:14px;background:#fff;border:4px solid {NAVY};border-radius:50px;padding:8px 30px 8px 10px;box-shadow:5px 7px 0 rgba(0,0,0,.35)}}
.nm i{{width:70px;height:70px;border-radius:50%;color:#fff;font:700 44px Bangers;text-align:center;line-height:74px;font-style:normal}}
.nm b{{font:700 56px Bangers;color:{NAVY};letter-spacing:3px}}
.cert{{position:absolute;width:560px;height:360px;background:#f7f3ea;border:4px solid {NAVY};border-radius:10px;padding:0;box-shadow:6px 10px 14px rgba(0,0,0,.4);font-family:Inter}}
.chd{{background:{NAVY};color:{SAF};font:700 26px Inter;padding:14px 20px;letter-spacing:2px}}
.cl{{margin:22px 24px 0;font:600 26px Inter;color:#5b6b7a}}
.ins{{position:absolute;left:90px;top:210px;border:8px solid {TEAL};color:{TEAL};font:700 80px Bangers;padding:0 22px;transform:rotate(-8deg);letter-spacing:4px}}
.void{{position:absolute;left:60px;top:190px;background:{RED};color:#fff;font:700 120px Bangers;padding:0 30px;transform:rotate(-12deg);letter-spacing:6px;opacity:0}}
.crk{{position:absolute;left:30px;top:30px;width:500px;height:330px}}
.tk{{position:absolute;display:flex;align-items:center;gap:20px;font:700 56px Bangers;color:#fff;letter-spacing:2px}}
.tk i{{width:80px;height:80px;border-radius:50%;text-align:center;line-height:84px;font-size:56px;font-style:normal;color:#fff}}
.lap{{position:absolute;width:720px}}
.scr{{width:700px;height:420px;background:#fff;border:14px solid {NAVY};border-radius:18px 18px 0 0;padding:20px 30px;box-sizing:border-box}}
.fh{{font:700 54px Bangers;color:{NAVY}}}
.ff{{height:44px;background:#d9e1e8;margin:18px 0;border-radius:6px}}
.fb{{width:160px;background:{TEAL};color:#fff;font:700 44px Bangers;text-align:center;border-radius:8px;margin-top:20px}}
.base{{width:760px;height:26px;background:#8795a1;margin-left:-20px;border-radius:0 0 24px 24px}}
.qc{{position:absolute;width:600px;height:520px;background:#fff;border:4px solid {NAVY};border-radius:16px;text-align:center;box-shadow:6px 10px 14px rgba(0,0,0,.4)}}
.qh{{background:{TEAL};color:#fff;font:700 50px Bangers;padding:12px;letter-spacing:3px}}
.qv{{font:700 220px Bangers;color:{TEAL}}}
.qa{{font:700 120px Bangers;color:{TEAL}}}
#badge{{position:absolute;left:20px;top:20px;width:430px;height:42px;line-height:42px;background:{NAVY};color:{MIST};font:700 20px Inter;text-align:center;border-radius:8px;z-index:50;border:2px solid {SAF}}}
#tracker{{position:absolute;left:1560px;top:20px;width:340px;height:58px;z-index:50;display:flex;gap:8px}}
#tracker div{{flex:1;line-height:58px;text-align:center;font:700 26px Bangers;letter-spacing:2px;color:#fff;border-radius:8px;opacity:.45;border:3px solid {NAVY}}}
'''
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>insurance test40</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1920" data-height="1080">
{chr(10).join(shots)}
<div id="badge" class="clip" data-start="0" data-duration="{DUR}" data-track-index="2">Info as of December 2026 · check GOV.UK</div>
<audio id="vo" src="audio/mix.wav" data-start="0" data-duration="{DUR}" data-track-index="4"></audio>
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
document.querySelectorAll('.void,.crk').forEach(e=>{{const at=parseFloat((e.dataset.at||e.getAttribute('data-at')));tl.to(e,{{opacity:1,duration:.12}},at);}});
window.__timelines['main']=tl;
</script></body></html>'''
open("index.html","w").write(html)
print(len(shots),"shots")
