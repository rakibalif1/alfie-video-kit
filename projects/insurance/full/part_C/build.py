import json,re,math,sys,os
from lib import *
import lib
HERE=os.path.dirname(os.path.abspath(__file__))
AUD=os.path.join(HERE,"..","audio")
SEC_NAME="FIVE FIXES"
if os.path.exists(AUD+"/words.json") and os.path.exists(AUD+"/sections.json"):
    sec=json.load(open(AUD+"/sections.json")); B0,B1=sec[SEC_NAME]
    W=[w for w in json.load(open(AUD+"/words.json")) if w["s"]>=B0-0.05 and w["s"]<B1]
    for w in W: w["s"]=round(w["s"]-B0,2); w["e"]=round(w["e"]-B0,2)
    PROV=False
else:  # provisional timing for preview only
    ep=json.load(open(HERE+"/../episode.json")); W=[]; t=0.0
    for l in ep["lines"]:
        if l["scene"]!=4: continue
        for x in l["text"].split():
            W.append({"w":x,"s":round(t,2),"e":round(t+.3,2)}); t+=.31
        t+=.35
    B0,B1=0,round(t+.6,2); PROV=True
DUR=round(B1-B0,2) if not PROV else B1
lib.DUR=DUR
def norm(x):
    x=re.sub(r"[^a-z0-9']","",x.lower().replace("\u2019","'")).replace("'","")
    return {"uk":"youkay","kay":"youkay","ukay":"youkay"}.get(x,x)
NW=[norm(w["w"]) for w in W]
cur=[0]
def find(*alts):
    for phrase in alts:
        toks=[norm(t) for t in phrase.split()]
        for i in range(cur[0],len(NW)-len(toks)+1):
            if NW[i:i+len(toks)]==toks:
                cur[0]=i+1; return W[i]["s"]
    print("MISSING anchor:",alts); return None
def std(img,col,words,pos="50% 50%",lab="",side="L",size=150,tg=None,fit_="cover",bg=None):
    def f(t):
        px=100 if side=="L" else 800; rx=1010 if side=="L" else 110
        b=block(1000 if side=="L" else 80,130,800,780,col,2,0,hash(str(words))%50,True)
        b+=photo(img,px,120,1000 if side=="L" else 1000,760,-2 if side=="L" else 2,pos,t,label=lab,fit=fit_,bg=bg)
        y=200
        for i,wd in enumerate(words):
            b+=ransom(wd,rx if side=="L" else 120,y,size,[3,-3][i%2],t+0.15+0.35*i); y+=size*1.9
        if tg: b+=tag(tg[0],rx if side=="L" else 120,max(y,700),t+0.8,SAF,NAVY,52,-3)
        return b
    return f
def kin(words,col_blk,size=190,tg=None,img=None,qc=False):
    def f(t):
        b=block(1050,130,740,780,col_blk,2,0,3,True)
        if qc: b+=f'<div class="cw pop" data-at="{t+0.08}" style="left:1090px;top:200px"><div class="qc" style="position:relative;width:640px;height:560px"><div class="qh">YOUR QUOTE</div><div class="qv" style="font-size:230px">£££</div><div class="qa" style="font-size:130px;color:{RED}">▲</div></div></div>'
        if img: b+=photo(img,1000,170,820,660,2,"50% 50%",t+0.02,kb=1.05)
        y=170
        for i,wd in enumerate(words):
            b+=ransom(wd,120,y,size,[-3,3,-2][i%3],t+0.02+0.3*i); y+=size*1.55
        if tg: b+=tag(tg,1090,430,t+0.7,SAF,NAVY,56,-4)
        return b
    return f

def numcard(n,words,col,img,lab,tg=None,side="L",size=130):
    def f(t):
        px=90 if side=="L" else 830; rx=1030 if side=="L" else 110
        s=block(60 if side=="L" else 800,120,1060 if side=="L" else 1060,800,col,2,0,40+n,True)
        s+=photo(img,px+30,170,900,700,-2 if side=="L" else 2,"50% 50%",t,label=lab,kb=1.06) if side=="L" else photo(img,px+130,170,900,700,2,"50% 50%",t,label=lab,kb=1.06)
        s+=f'<div class="tk pop" data-at="{t+0.08}" style="left:{1000 if side=="L" else 100}px;top:160px"><i style="background:{TEAL};width:150px;height:150px;line-height:156px;font-size:110px">{n}</i></div>'
        y=360
        for i,wd in enumerate(words):
            s+=ransom(wd,rx if side=="L" else 110,y,size,[3,-3][i%2],t+0.35+0.3*i); y+=size*1.6
        if tg: s+=tag(tg,rx if side=="L" else 110,max(y,780),t+1.0,SAF,NAVY,48,-3)
        return s
    return f
def tickcard(n,labs,col=TEAL):
    def f(t):
        s=block(300,120,1320,800,col,-1,0,60+n,True)+ransom("FIX "+str(n),380,170,170,-2,t)
        s+=ticks(400,420,t+0.5,"✓",SAF,len(labs),labs).replace('class="tk pop"','class="tk pop" ')
        return s
    return f
def tickall(t):
    labs=["COMPARE WIDELY","CHECK BEFORE RENEWAL","PAY ANNUALLY IF YOU CAN","TELL THE TRUTH","ASK 2 QUESTIONS"]
    return block(280,110,1360,820,NAVY,0,0,70,True)+ransom("5 LEGAL FIXES",360,150,120,-2,t)+ticks(420,330,t+0.15,"✓",TEAL,5,labs)
def cooling(t):
    return block(1000,130,820,780,SAF,2,0,71,True)+photo("calendar.jpg",90,150,860,700,-2,"50% 50%",t,label="SHORT COOLING-OFF PERIOD",kb=1.05)+ransom("CHECK",1060,230,190,3,t+0.3)+ransom("YOURS",1060,480,190,-3,t+0.6)
def dlg_(t):
    s=block(60,120,1800,800,TEAL,0,0,31,False)
    s+=f'<div class="dlgp" data-who="sam">{pup("samP"+str(int(t*10)),"sam",330,150,1.35)}</div>'
    s+=f'<div class="dlgp" data-who="alf">{pup("alfP"+str(int(t*10)),"alf",1170,150,1.35)}</div>'
    return s+nm("SAM",440,125,t,TEAL)+nm("ALFIE",1280,125,t,BLUE)
def pup(idn,who,x,y,sc,flip=False):
    h=PJ[who].replace('id="sam"',f'id="{idn}"').replace('id="alf"',f'id="{idn}"')
    h=h.replace('left:0px;top:0px',f'left:{x}px;top:{y}px;opacity:1;')
    return h.replace('transform-origin:50% 96%',f'transform-origin:50% 96%;zoom:{sc}')
PJ=json.load(open(HERE+"/pup.json"))
def rn(t): return block(1000,130,820,780,RED,-2,0,72,True)+ransom("AUTO-RENEW",1030,200,105,-3,t)+ransom("= NO CHECK",1030,430,100,3,t+0.15)+photo("phone_feed.jpg",90,160,860,680,-2,"50% 50%",t,label="SET A PHONE REMINDER",kb=1.05)
def anyes(t): return block(60,120,1800,800,BLUE,0,0,73,False)+ransom("MONTHLY",160,200,200,-3,t)+ransom("COSTS MORE",160,470,170,3,t+0.15)+f'<div class="cw pop" data-at="{t+0.8}" style="left:1280px;top:220px"><div class="qc" style="position:relative;width:480px;height:480px"><div class="qh">A.P.R.</div><div class="qv" style="font-size:150px">%</div><div class="qa" style="font-size:90px;color:{RED}">CHECK</div></div></div>'
def paid(t): return block(60,120,1800,800,NAVY,0,0,74,False)+ransom("PAY ANNUALLY",160,180,170,-2,t)+ransom("IF YOU CAN",160,420,170,3,t+0.15)+tag("CAN'T? JUST KNOW THE COST",160,700,t+1.0,SAF,NAVY,56,-2)
def truth(t): return block(1020,130,800,780,TEAL,2,0,75,True)+photo("odometer.jpg",90,150,880,700,-2,"50% 50%",t,label="REAL MILEAGE",kb=1.06)+ransom("TRUTH",1060,200,200,3,t+0.3)+ransom("PRECISELY",1060,450,150,-3,t+0.7)
def night(t): return block(90,130,780,780,SAF,-2,0,76,True)+ransom("WHERE IT",110,190,140,-3,t)+ransom("SLEEPS",120,400,170,3,t+0.15)+photo("terraced.jpg",900,150,900,700,2,"50% 50%",t,label="THE CAR'S OVERNIGHT SPOT",kb=1.06)
def group(t): return block(1020,130,800,780,RED,2,0,77,True)+photo("hatch_uk.jpg",90,150,880,700,-2,"50% 50%",t,label="CHECK INSURANCE GROUP FIRST",kb=1.06)+ransom("BEFORE",1060,200,170,3,t)+ransom("YOU BUY",1060,440,170,-3,t+0.15)
def claim(t): return block(90,130,780,780,BLUE,-2,0,78,True)+ransom("HONEST",110,190,140,-3,t)+ransom("= PROTECTED",110,430,72,3,t+0.15)+photo("signing.jpg",900,150,900,700,2,"50% 50%",t,label="AT CLAIM TIME",kb=1.06)
def q1(t): return block(90,130,780,780,TEAL,-2,0,79,True)+ransom("Q1",110,180,230,-3,t)+ransom("OVERSEAS",110,470,108,3,t+0.3)+ransom("NO-CLAIMS?",110,650,80,-2,t+0.6)+photo("letterbox.jpg",900,150,900,700,2,"50% 50%",t,label="YOU MAY NEED A LETTER",kb=1.06)
def q2(t): return block(1020,130,800,780,SAF,2,0,80,True)+ransom("Q2",1060,180,230,3,t)+ransom("BLACK BOX?",1060,470,95,-3,t+0.3)+photo("blackbox.jpg",90,150,880,700,-2,"50% 50%",t,label="TELEMATICS: ASK THE RULES",kb=1.06)
def compare(t): return block(60,120,1000,800,BLUE,-2,0,81,True)+photo("laptop.jpg",110,160,900,680,-2,"50% 50%",t,label="COMPARE WIDELY",kb=1.06)+ransom("COMPARE",1100,200,170,3,t+0.08)+ransom("THE COVER",1100,440,150,-3,t+0.6)+tag("NOT JUST THE PRICE",1100,700,t+1.1,SAF,NAVY,52,-3)
def direct(t): return block(1000,130,820,780,NAVY,2,0,82,True)+photo("man_phone.jpg",90,150,880,700,-2,"50% 50%",t,label="SOME SELL ONLY DIRECT",kb=1.06)+ransom("NOT ON",1060,220,160,3,t)+ransom("COMPARISON",1060,430,100,-3,t+0.15)+ransom("SITES",1060,620,160,2,t+0.8)
def sign(t): return block(60,120,1800,800,CREAM,0,0,83,False)+photo("signing.jpg",110,160,900,680,-2,"50% 50%",t,label="GET IT IN WRITING",kb=1.06)+ransom("IN",1100,230,200,3,t+0.08)+ransom("WRITING",1100,470,125,-3,t+0.5)
def ugh(t): return block(60,120,1800,800,RED,0,0,84,False)+ransom("CHEAPEST WINDOW",160,200,130,-2,t)+ransom("WEEKS BEFORE",160,420,150,3,t+0.15)+tag("NO GUARANTEE",160,700,t+0.9,CREAM,NAVY,60,-3)
SH=[]
def S(anchors,bg,*lays): SH.append((anchors,bg,list(lays)))
S(("five legal fixes","five legal"),NAVY, tickall)
S(("one compare","one","compare widely"),CREAM, numcard(1,["COMPARE","WIDELY"],BLUE,"laptop.jpg","COMPARISON SITES"), compare)
S(("some sell only","some sell"),NAVY, direct, compare)
S(("once you buy",),CREAM, cooling, numcard(1,["COOLING","OFF"],TEAL,"calendar.jpg","CHECK YOURS",side="R"))
S(("two never","two"),NAVY, numcard(2,["CHECK","BEFORE","RENEWAL"],SAF,"calendar.jpg","A FEW WEEKS AHEAD",side="R",size=120), rn, ugh, numcard(2,["SET A","REMINDER"],BLUE,"phone_feed.jpg","PHONE ALERT"))
S(("sam what if",),CREAM, dlg_)
S(("easier alfie",),CREAM, dlg_)
S(("three pay annually","three"),NAVY, numcard(3,["PAY","ANNUALLY"],TEAL,"calc.jpg","ADD IT UP"), anyes, paid)
S(("if you cant","if you can't"),CREAM, paid, anyes)
S(("four tell the","four"),NAVY, numcard(4,["TELL THE","TRUTH"],RED,"odometer.jpg","REAL MILEAGE",side="R"), truth, night)
S(("and check the cars","and check the car's"),CREAM, group, night)
S(("honest details",),NAVY, claim)
S(("five ask two","five"),CREAM, numcard(5,["ASK TWO","QUESTIONS"],BLUE,"letterbox.jpg","SHORT QUESTIONS"), q1, sign)
S(("second would","second"),NAVY, q2, q1, numcard(5,["BLACK BOX","POLICY?"],SAF,"blackbox.jpg","TELEMATICS",side="R"))
S(("sam my cousin",),CREAM, dlg_)
S(("not never alfie","not never"),CREAM, dlg_, sign)
starts=[]
cur[0]=0
for k,(an,bg,lays) in enumerate(SH):
    t=find(*an); starts.append(0.0 if k==0 else t)
if any(s is None for s in starts): sys.exit(1)
starts.append(DUR)
for i in range(1,len(starts)-1):
    if starts[i]<=starts[i-1]+0.2: print("ORDER problem",SH[i][0]); sys.exit(1)
wst=[w["s"] for w in W]
snap=lambda x:min(wst,key=lambda s:abs(s-x))
n=0;dl=[]
for i,(an,bg,lays) in enumerate(SH):
    t0,t1=starts[i],starts[i+1]; d=t1-t0
    k_=max(1,math.ceil(d/2.9))
    cuts=sorted(set([t0]+[round(snap(t0+d*k/k_),2) for k in range(1,k_)]+[t1]))
    if len(lays)<len(cuts)-1: print(f"WARN {an[0]} {d:.1f}s needs {len(cuts)-1} layouts, has {len(lays)}")
    for k in range(len(cuts)-1):
        lay=lays[k%len(lays)]
        if lay.__name__=="f" and "dlg" in lay.__qualname__: dl.append((cuts[k],cuts[k+1]))
        lib.shot(cuts[k],cuts[k+1],bg,lay(cuts[k])); n+=1
for x in lib.shots:
    d=float(re.search(r'data-duration="([\d.]+)',x).group(1))
    if d>3.05: print("LONG SHOT",d)
# who speaks: Alfie from 'so sam' shot until 'well get to'; Sam after
def spk(w):
    for ai,si,ei in ((5,6,7),(14,15,16)):
        if starts[ai]-0.05<=w["s"]<starts[si]-0.05: return "alf"
        if starts[si]-0.05<=w["s"]<starts[ei]-0.05: return "sam"
    return "n"
WJ=json.dumps([{"who":spk(w),"a":w["s"],"b":w["e"]} for w in W])
css=open(HERE+"/style.css").read()+PJ["css"]+".fig{opacity:1}\n#badge{height:46px;line-height:46px;width:560px;font-size:24px}"
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>part_C</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1920" data-height="1080">
{chr(10).join(lib.shots)}
<div id="badge" class="clip" data-start="0" data-duration="{DUR}" data-track-index="2">Info as of December 2026 · check GOV.UK</div>
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
const W={WJ};
document.querySelectorAll('.shot').forEach(s=>{{
  const t0=parseFloat(s.dataset.start),d=parseFloat(s.dataset.duration);
  s.querySelectorAll('.pw').forEach((p,i)=>{{const a=t0+(parseFloat(p.dataset.at)>t0?parseFloat(p.dataset.at)-t0:0);
    tl.fromTo(p,{{scale:.88,y:40,opacity:.9}},{{scale:1,y:0,opacity:1,duration:.3,ease:'back.out(1.6)'}},a+0.02*i);
    const im=p.querySelector('img');gsap.set(im,{{transformOrigin:im.dataset.or||'50% 50%'}});tl.fromTo(im,{{scale:1}},{{scale:parseFloat(im.dataset.kb||1.06),duration:d,ease:'none'}},t0);}});
  s.querySelectorAll('.pop,.blk').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=at>t0?at:t0;
    tl.fromTo(p,{{scale:.7,opacity:.7}},{{scale:1,opacity:1,duration:.28,ease:'back.out(1.8)'}},a);}});
  s.querySelectorAll('.rs').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=Math.max(at,t0);
    tl.fromTo(p.querySelectorAll('.rl'),{{scale:1.9,opacity:0,y:-30}},{{scale:1,opacity:1,y:0,duration:.16,ease:'power3.out',stagger:parseFloat(p.dataset.stag)}},a);}});
  // puppets: idle, blink, talk
  s.querySelectorAll('.dlgp').forEach(dp=>{{const who=dp.dataset.who,f=dp.querySelector('.fig'),id='#'+f.id;
    const H=(a,b)=>{{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)}};
    tl.fromTo(id+' .sw',{{y:30,scale:.94}},{{y:0,scale:1,duration:.35,ease:'back.out(1.6)'}},t0);
    for(let t=t0+.2,i=0;t<t0+d;t+=1.3,i++){{tl.to(id+' .bd,'+id+' .hd',{{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'}},t);tl.to(id+' .sw',{{rotation:(i%2?1:-1)*1.2,duration:1.3,ease:'sine.inOut'}},t)}}
    [1.0,2.4].forEach(b=>{{const t=t0+b+(who=='sam'?.4:0);if(t<t0+d-.2)tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{{opacity:1}},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{{opacity:0}},t+.1)}});
    const sp=W.filter(x=>x.who===who&&x.a>=t0-.02&&x.a<t0+d);
    if(sp.length){{ // speaking: face, arm gesture
      tl.set(id+' .face',{{opacity:0}},t0).set(id+' .'+(who=='alf'?'fC':'fH'),{{opacity:1}},t0);
      tl.to(id+' .armR',{{rotation:-22,svgOrigin:'204 220',duration:.3,ease:'power3.out'}},sp[0].a).to(id+' .armR',{{rotation:0,svgOrigin:'204 220',duration:.5}},sp[sp.length-1].b);
      tl.to(id+' .hd',{{rotation:who=='alf'?-4:3,svgOrigin:'150 190',duration:.4}},sp[0].a);
    }} else {{ tl.to(id+' .hd',{{rotation:who=='alf'?6:-4,svgOrigin:'150 190',duration:.5}},t0+.3); }}
    sp.forEach((x,i)=>{{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+H(i,3)*8;
      tl.set(id+' .mth',{{opacity:1,attr:{{ry:1}}}},x.a).to(id+' .mth',{{attr:{{ry:amp}},duration:o,ease:'sine.out'}},x.a).to(id+' .mth',{{attr:{{ry:2}},duration:Math.max(.05,dur-o),ease:'sine.in'}},x.a+o).set(id+' .mth',{{opacity:0}},x.b+.04)}});
  }});
}});
window.__timelines['main']=tl;
</script></body></html>'''
open(HERE+"/index.html","w").write(html)
json.dump({"shots":n,"dur":DUR,"prov":PROV},open(HERE+"/build_info.json","w"))
print(n,"shots, dur",DUR,"PROVISIONAL" if PROV else "")
