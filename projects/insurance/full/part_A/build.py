import json,re,math,sys,os
from lib import *
import lib
HERE=os.path.dirname(os.path.abspath(__file__))
AUD=os.path.join(HERE,"..","audio")
SEC_NAMES=["HOOK","AISHA STORY"]
SCN=(1,2)
if os.path.exists(AUD+"/words.json") and os.path.exists(AUD+"/sections.json"):
    sec=json.load(open(AUD+"/sections.json")); B0=sec[SEC_NAMES[0]][0]; B1=sec[SEC_NAMES[-1]][1]
    W=[w for w in json.load(open(AUD+"/words.json")) if w["s"]>=B0-0.05 and w["s"]<B1]
    for w in W: w["s"]=round(w["s"]-B0,2); w["e"]=round(w["e"]-B0,2)
    PROV=False
else:
    ep=json.load(open(HERE+"/../episode.json")); W=[]; t=0.0
    for l in ep["lines"]:
        if l["scene"] not in SCN: continue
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
# ---- dialogue shots with puppets ----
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

def hook1(t):
    return block(70,130,1780,780,CREAM,-1,0,41,False)+ransom("£300",150,170,300,-3,t+0.05,stag=.03)+ransom("+ 6 POINTS",160,520,210,2,t+0.15)+f'<div class="void pop" data-at="{t+0.9}" style="position:absolute;left:1080px;top:720px;font:700 100px Bangers;color:{RED};border:12px solid {RED};padding:10px 30px;transform:rotate(-8deg);background:rgba(255,255,255,.6)">NO INSURANCE</div>'
def police(t): return std("police_uk.jpg",RED,["NO","INSURANCE"],"50% 50%","UK ROADSIDE STOP",size=100)(t)
def certv(t):
    return block(60,120,1800,800,NAVY,0,0,42,False)+cert(560,230,t+0.02,void_at=t+1.6)+ransom("PAID ≠ COVERED",330,740,120,-2,t+1.7)
def split(t):
    return block(60,130,1800,780,NAVY,0,0,43,False)+ticks(150,300,t+0.02,"✓",TEAL,3,["LEGAL FIX 1","LEGAL FIX 2","LEGAL FIX 3"])+ticks(1050,300,t+1.0,"✗",RED,3,["TRAP 1","TRAP 2","TRAP 3"])+ransom("5 LEGAL · 3 VOID",420,170,110,-2,t+0.08,cols=[(CREAM,NAVY),(SAF,NAVY)])
def feed(t): return std("phone_feed.jpg",SAF,["IN YOUR","FEED?"],"50% 50%","A SOCIAL FEED",side="R",size=130)(t)
def aisha(t):
    return block(1000,130,820,780,SAF,2,0,44,True)+photo("karachi.jpg",90,130,950,700,-2,"50% 50%",t,label="KARACHI",kb=1.06)+ransom("AISHA",1060,200,200,3,t+0.3)+tag("FICTIONAL EXAMPLE",1090,520,t+0.9,NAVY,CREAM,50,-3)
def licpass(t): return std("passports.jpg",BLUE,["CLEAN","LICENCE"],"50% 50%","LICENCE + PASSPORT",size=130)(t)
def licyrs(t): return kin(["5 YEARS","CAREFUL"],TEAL,150,tg="CLEAN RECORD",img="learner_car.jpg")(t)
def quote(t):
    return block(60,130,1800,780,NAVY,0,0,45,False)+f'<div class="cw pop" data-at="{t+0.02}" style="left:560px;top:180px"><div class="qc" style="position:relative;width:800px;height:640px"><div class="qh">YOUR QUOTE</div><div class="qv" style="font-size:260px;color:{RED}">£???</div><div class="qa" style="font-size:150px;color:{RED}">▲</div></div></div>'+ransom("STARES",130,150,150,-4,t+0.5)
def classmate(t): return std("learner_car.jpg",TEAL,["MUCH","LOWER?"],"50% 50%","SAME AGE · SAME CAR",side="R",size=150)(t)
def mistake(t): return std("puzzled.jpg",RED,["MISTAKE?"],"50% 40%","AISHA",size=170)(t)
SH=[]
def S(anchors,bg,*lays): SH.append((anchors,bg,list(lays)))
S(("three hundred","300"),CREAM, hook1)
S(("thats the penalty","that's the penalty"),NAVY, police)
S(("but you can pay",),NAVY, certv, lambda t: kin(["PAID","BUT NOT","COVERED"],RED,150,"POLICY VOID")(t))
S(("in this video",),CREAM, split, lambda t: kin(["5 LEGAL","FIXES"],TEAL,190,"LOWER QUOTE",img="calc.jpg")(t), lambda t: kin(["3 TRAPS","VOID COVER"],RED,170,"AVOID",img="signing.jpg")(t))
S(("one of them",),NAVY, feed, lambda t: kin(["ONE IS IN","YOUR FEED"],SAF,150,img="man_phone.jpg")(t))
S(("meet aisha",),CREAM, aisha, lambda t: std("karachi.jpg",TEAL,["KARACHI","TO UK"],"50% 50%","MASTERS STUDENT",side="R",size=130)(t))
S(("she has a clean",),NAVY, licpass, licyrs)
S(("she gets her",),NAVY, quote)
S(("her classmate",),CREAM, classmate, lambda t: kin(["SAME AGE","SAME CAR"],BLUE,150,img="hatch_uk.jpg")(t))
S(("aisha thinks",),NAVY, mistake)
S(("sam is the quote","sam is"),CREAM, dlg("alf","sam","",""), dlg("alf","sam","",""))
S(("good question",),CREAM, dlg("sam","alf","",""), dlg("sam","alf","",""))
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
a_start=starts[10]; s_start=starts[11]
WJ=json.dumps([{"who":"alf" if a_start-0.05<=w["s"]<s_start-0.05 else ("sam" if s_start-0.05<=w["s"]<DUR+1 else "n"),"a":w["s"],"b":w["e"]} for w in W])
css=open(HERE+"/style.css").read()+PJ["css"]+".fig{opacity:1}\n#badge{height:46px;line-height:46px;width:560px;font-size:24px}"
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>part_A</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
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
