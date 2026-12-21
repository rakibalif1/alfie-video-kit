import json,re,math,sys,os
from lib import *
import lib
HERE=os.path.dirname(os.path.abspath(__file__))
AUD=os.path.join(HERE,"..","audio")
SEC_KEYS=["THREE TRAPS","AISHA + 12-MONTH","RECAP + END"]
if os.path.exists(AUD+"/words.json") and os.path.exists(AUD+"/sections.json"):
    sec=json.load(open(AUD+"/sections.json")); B0=min(sec[k][0] for k in SEC_KEYS); B1=max(sec[k][1] for k in SEC_KEYS)
    W=[w for w in json.load(open(AUD+"/words.json")) if w["s"]>=B0-0.05 and w["s"]<B1]
    for w in W: w["s"]=round(w["s"]-B0,2); w["e"]=round(w["e"]-B0,2)
    PROV=False
else:  # provisional timing for preview only
    ep=json.load(open(HERE+"/../episode.json")); W=[]; t=0.0
    for l in ep["lines"]:
        if l["scene"]<5: continue
        if l.get("joke"): t+=0 
        for x in l["text"].split():
            W.append({"w":x,"s":round(t,2),"e":round(t+.3,2)}); t+=.31
        t+=.35
        if l.get("joke"): t+=3.2
    B0,B1=0,round(t+.6,2); PROV=True
DUR=round(B1-B0,2) if not PROV else B1
lib.DUR=DUR
def norm(x):
    x=re.sub(r"[^a-z0-9']","",x.lower().replace("\u2019","'")).replace("'","")
    return {"uk":"youkay","kay":"youkay","ukay":"youkay"}.get(x,x)
NW=[norm(w["w"]) for w in W]
cur=[0]
def find(*alts,end=False):
    for phrase in alts:
        toks=[norm(t) for t in phrase.split()]
        for i in range(cur[0],len(NW)-len(toks)+1):
            if NW[i:i+len(toks)]==toks:
                cur[0]=i+1; print("ANCH",phrase,round(W[i]["s"],1)); return W[i+len(toks)-1]["e"] if end else W[i]["s"]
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

def pp(t,col,words,img,lab,side="L",size=150,tg=None,pos="50% 50%"): return std(img,col,words,pos,lab,side,size,tg)(t)
def P(img,col,words,lab,side="L",size=150,tg=None,pos="50% 50%"):
    return std(img,col,words,pos,lab,side,size,tg)
def certL(void,col=TEAL):
    def f(t):
        b=block(60,140,1800,780,col,0,0,41,False)+cert(330,70,t+0.02,t+0.9 if void else None).replace('class="cert pop"','class="cert pop" data-z="1"',1).replace('style="','style="zoom:1.9;',1)
        return b+ransom("VOID" if void else "COVER?",90,200,150,-3,t+0.3) if False else b
    return f
def big(words,col,size=170,tg=None,img=None,ix=1000):
    def f(t):
        b=block(60,130,1800,780,col,0,0,hash(str(words))%40,False)
        if img: b+=photo(img,ix,170,820,660,2,"50% 50%",t+0.02,kb=1.05)
        y=190
        for i,wd in enumerate(words):
            b+=ransom(wd,110,y,size,[-3,3,-2][i%3],t+0.02+0.3*i); y+=size*1.5
        if tg: b+=tag(tg,110,min(y+30,740),t+0.8,SAF if col!=SAF else NAVY,NAVY if col!=SAF else CREAM,56,-3)
        return b
    return f
def lst(items,col,sym,symcol,title=None,size=1):
    def f(t):
        b=block(60,130,1800,780,col,0,0,43,False)
        if title: b+=ransom(title,120,160,110,-2,t+0.02)
        return b+ticks(220,330,t+0.15,sym,symcol,len(items),items)
    return f
def gag1(t):
    return block(0,0,1920,1080,NAVY,0,0,45,False)+photo("titanic.jpg",110,130,820,760,-3,"50% 50%",t+0.02,label="NOT A REAL FACT, A JOKE",kb=1.05)+ransom("FRONTING:",980,200,100,3,t+0.08)+ransom("THE TITANIC",980,400,88,-3,t+0.55)+ransom("OF INSURANCE",980,600,80,2,t+0.9)
def gag2(t):
    return block(0,0,1920,1080,NAVY,0,0,46,False)+photo("titanic.jpg",110,130,820,760,-3,"50% 50%",t,label="NOT A REAL FACT, A JOKE",kb=1.05)+ransom("LOOKS FINE",980,230,100,3,t+0.02)+ransom("UNTIL IT",980,450,110,-3,t+0.15)+ransom("DOESN'T.",980,670,115,2,t+0.7,cols=[(RED,"#fff"),(CREAM,RED)])
def disc(t):
    return block(0,0,1920,1080,NAVY,0,0,47,False)+f'<div class="cw pop" data-at="{t+0.02}" style="left:200px;top:230px;width:1520px;color:#fff;text-align:center"><div style="font:700 96px Bangers;letter-spacing:4px;color:{SAF}">GENERAL INFORMATION</div><div style="font:600 66px Inter,sans-serif;line-height:1.3;margin-top:30px">Not financial or legal advice.<br>Check GOV.UK and the FCA<br>for your own case.</div></div>'
def sub(t):
    return block(0,0,1920,1080,NAVY,0,0,48,False)+ransom("SUBSCRIBE",260,230,220,-2,t+0.02)+tag("DESI THINKERS UK - MORE GUIDES LIKE THIS",330,640,t+0.7,SAF,NAVY,58,-2)
def aisha(t):
    b=block(60,130,1800,780,TEAL,0,0,49,False)+photo("karachi.jpg",110,170,860,680,-2,"50% 50%",t+0.02,label="AISHA'S STORY",kb=1.05)
    return b+ransom("REAL",1060,200,190,3,t+0.3)+ransom("PAYS OUT",1010,450,170,-3,t+0.7)+tag("COMPARED WIDELY. TRUE DETAILS.",1010,720,t+1.2,SAF,NAVY,44,-3)
def dlg(*a):
    def f(t):
        s=block(60,120,1800,800,BLUE,0,0,31,False)
        s+=f'<div class="dlgp" data-who="sam">{pup("samP"+str(int(t*10)),"sam",330,150,1.35)}</div>'
        s+=f'<div class="dlgp" data-who="alf">{pup("alfP"+str(int(t*10)),"alf",1170,150,1.35)}</div>'
        return s+nm("SAM",440,125,t,TEAL)+nm("ALFIE",1280,125,t,BLUE)
    return f
PJ=json.load(open(HERE+"/pup.json"))
def pup(idn,who,x,y,sc,flip=False):
    h=PJ[who].replace('id="sam"',f'id="{idn}"').replace('id="alf"',f'id="{idn}"')
    h=h.replace('left:0px;top:0px',f'left:{x}px;top:{y}px;opacity:1;')
    return h.replace('transform-origin:50% 96%',f'transform-origin:50% 96%;zoom:{sc}')
def dlg(a,b,txtA,txtB):
    def f(t):
        s=block(60,120,1800,800,BLUE if a=="alf" else TEAL,0,0,31,False)
        s+=f'<div class="dlgp" data-who="sam">{pup("samP"+str(int(t*10)),"sam",330,150,1.35)}</div>'
        s+=f'<div class="dlgp" data-who="alf">{pup("alfP"+str(int(t*10)),"alf",1170,150,1.35)}</div>'
        s+=nm("SAM",440,125,t,TEAL)+nm("ALFIE",1280,125,t,BLUE)
        return s
    return f


SH=[]
def S(anchors,bg,*lays,who=None,end=False): SH.append((anchors,bg,list(lays),who,end))
D=dlg("alf","sam","","")
S(("now the three","now the"),NAVY, certL(True), big(["3","CROSSES"],RED,230,"VOID YOUR COVER"))
S(("one fronting","fronting"),CREAM, P("wheel2.jpg",SAF,["FRONTING"],"WHO REALLY DRIVES?",size=110,tg=("PARENT NAMED, YOU DRIVE",NAVY)), big(["MAIN","DRIVER"],BLUE,200,"ON PAPER: A PARENT"))
S(("on paper","on paper cheaper"),NAVY, P("signing.jpg",RED,["FALSE","STATEMENT"],"IN LAW",side="R",size=130), big(["CAN BE","FRAUD"],RED,190,"INSURERS + POLICE WARN",img="police_uk.jpg"))
S(("fraud",),NAVY, gag1, gag2, end=True)
S(("if the cover is void","if the cover"),CREAM, certL(True,RED), P("police_uk.jpg",BLUE,["UNINSURED"],"UK POLICE CAR",size=120))
S(("that may mean","three hundred"),NAVY, big(["£300","+ 6 POINTS"],RED,180,"OR A COURT"), big(["UNLIMITED","FINE + BAN"],SAF,150,"IN COURT"))
S(("but sam my uncle","but sam"),CREAM, D, who="alf")
S(("no alfie","no alfie a named"),CREAM, D, who="sam")
S(("two the cheaper","two"),NAVY, P("laptop_phone.jpg",BLUE,["WRONG","JOB"],"STUDENT? OR DELIVERY?",size=150), P("terraced.jpg",SAF,["FRIEND'S","ADDRESS"],"A CHEAPER POSTCODE",side="R",size=110,tg=("MISREPRESENTATION",CREAM)))
S(("the law says","law says"),CREAM, P("laptop.jpg",TEAL,["TELL THE","TRUTH"],"REASONABLE CARE",size=120), big(["DELIBERATE =","NO CLAIMS"],RED,130,"INSURER KEEPS PREMIUM"))
S(("you paid and","you paid"),NAVY, big(["PAID","GOT NOTHING"],RED,200))
S(("even careless","careless"),CREAM, P("puzzled.jpg",BLUE,["EVEN","CARELESS"],"AN HONEST MISTAKE",size=150,tg=("CAN CUT YOUR PAYOUT",NAVY)))
S(("three ghost","ghost brokers"),NAVY, P("phone_feed.jpg",RED,["GHOST","BROKERS"],"A STRANGER ONLINE",size=140), big(["TOO GOOD","TO BE TRUE"],SAF,160))
S(("the f c a","the fca","fca has"),CREAM, P("man_phone.jpg",TEAL,["FAKE","COVER"],"SOLD ON SOCIAL MEDIA",side="R",size=150,tg=("FCA WARNING",CREAM)))
S(("the policy may","policy may not"),NAVY, certL(False,RED), big(["MAY NOT","EXIST"],RED,200))
S(("sam what if","sam what"),CREAM, D, who="alf")
S(("then ask why","then ask"),CREAM, D, who="sam")
S(("buy from a firm","buy from"),NAVY, lst(["FIND THEM ON THE FCA REGISTER","NO PRIVATE BANK TRANSFER TO STRANGERS"],TEAL,"✓",TEAL,"CHECK"), lst(["FCA REGISTER","NEVER A STRANGER'S ACCOUNT"],NAVY,"✓",TEAL))
S(("back to aisha","aisha"),CREAM, aisha, big(["REAL","COVER"],TEAL,200,"PAYS OUT"))
S(("one more link","more link"),NAVY, P("calendar.jpg",SAF,["12","MONTHS"],"THE LICENCE CLOCK",size=190), big(["LAST VIDEO:","12-MONTH CLOCK"],BLUE,130))
S(("tell your insurer","tell your"),CREAM, P("passports.jpg",BLUE,["WHICH","LICENCE?"],"AND THE DATE YOU BECAME RESIDENT",size=140), big(["TELL","THEM"],TEAL,220,"LICENCE + DATE"))
S(("insurers decide","decide what"),NAVY, P("letterbox.jpg",RED,["ASK IN","WRITING"],"KEEP THE REPLY",side="R",size=130), P("laptop.jpg",SAF,["KEEP","THE REPLY"],"EMAIL TRAIL",size=130))
S(("then tell them","tell them again","then tell"),CREAM, P("testcentre.jpg",TEAL,["SWAP OR","PASS?"],"A UK TEST CENTRE",size=140,tg=("TELL THEM AGAIN",NAVY)))
S(("and remember","remember pass"),RED, big(["6 POINTS","IN 2 YEARS"],NAVY,170,"LICENCE CANCELLED",img="learner_car.jpg"), big(["NEW DRIVER","RULE"],SAF,170))
S(("so sam does","so sam"),CREAM, D, who="alf")
S(("i cant promise","i can't promise"),CREAM, D, who="sam")
S(("quick recap","recap"),NAVY, big(["QUICK","RECAP"],TEAL,230))
S(("one compare","compare widely"),CREAM, lst(["COMPARE WIDELY","DON'T AUTO-RENEW BLINDLY","PAY ANNUALLY IF YOU CAN","GIVE TRUE DETAILS","ASK: NO-CLAIMS + BLACK BOX"],TEAL,"✓",TEAL,"5 LEGAL FIXES"))
S(("three crosses","crosses"),NAVY, lst(["FRONTING","WRONG JOB OR POSTCODE","GHOST BROKERS"],RED,"✗",RED,"3 CROSSES"))
S(("the cheapest quote","cheapest quote"),SAF, big(["CHEAP ONLY IF","IT PAYS OUT"],NAVY,150))
S(("today do three","today do"),CREAM, lst(["QUOTES FROM 3+ PLACES","YOUR TRUE DETAILS ON 1 PAGE","REMINDER BEFORE RENEWAL"],BLUE,"✓",TEAL,"TODAY"))
S(("always check","always"),NAVY, disc)
S(("subscribe",),NAVY, sub)
starts=[]
cur[0]=0
for k,(an,bg,lays,who,en) in enumerate(SH):
    t=find(*an,end=en); starts.append(0.0 if k==0 else (t+0.15 if en else t))
if any(s is None for s in starts): sys.exit(1)
starts.append(DUR)
for i in range(1,len(starts)-1):
    if starts[i]<=starts[i-1]+0.2: print("ORDER problem",SH[i][0]); sys.exit(1)
wst=[w["s"] for w in W]
snap=lambda x:min(wst,key=lambda s:abs(s-x))
n=0;dl=[]
for i,(an,bg,lays,who_,en_) in enumerate(SH):
    t0,t1=starts[i],starts[i+1]; d=t1-t0
    k_=max(1,math.ceil(d/2.9))
    cuts=sorted(set([t0]+[round(snap(t0+d*k/k_),2) for k in range(1,k_)]+[t1]))
    if len(lays)<len(cuts)-1: print(f"WARN {an[0]} {d:.1f}s needs {len(cuts)-1} layouts, has {len(lays)}")
    for k in range(len(cuts)-1):
        lay=lays[k%len(lays)]
        if "dlg" in lay.__qualname__: dl.append((cuts[k],cuts[k+1]))
        lib.shot(cuts[k],cuts[k+1],bg,lay(cuts[k])); n+=1
for x in lib.shots:
    d=float(re.search(r'data-duration="([\d.]+)',x).group(1))
    if d>3.05: print("LONG SHOT",d)
WS=[(starts[i],starts[i+1],SH[i][3]) for i in range(len(SH)) if SH[i][3]]
def whof(s):
    for a_,b_,w_ in WS:
        if a_-0.05<=s<b_-0.05: return w_
    return "n"
WJ=json.dumps([{"who":whof(w["s"]),"a":w["s"],"b":w["e"]} for w in W])
css=open(HERE+"/style.css").read()+PJ["css"]+".fig{opacity:1}\n#badge{height:46px;line-height:46px;width:560px;font-size:24px}"
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>part_D</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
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
json.dump({"shots":n,"dur":DUR,"prov":PROV,"abs_start":B0,"laugh_at_abs":None if not os.path.exists(AUD+"/laughs.json") else json.load(open(AUD+"/laughs.json"))["laughs"]},open(HERE+"/build_info.json","w"))
print(n,"shots, dur",DUR,"PROVISIONAL" if PROV else "")
