import json,re,math,sys,os
from lib import *
import lib
HERE=os.path.dirname(os.path.abspath(__file__))
AUD=os.environ.get("AUD") or os.path.join(HERE,"..","audio")
sec=json.load(open(AUD+"/sections.json"))
key=[k for k in sec if "CLOCK" in k.upper()][0]
B0,B1=sec[key]
DUR=round(B1-B0,2)
W=[w for w in json.load(open(AUD+"/words.json")) if w["s"]>=B0-0.05 and w["s"]<B1]
for w in W: w["s"]=round(w["s"]-B0,2); w["e"]=round(w["e"]-B0,2)
NUM={"12":"twelve","11":"eleven","2":"two"}
def norm(x):
    x=re.sub(r"[^a-z0-9']","",x.lower().replace("’","'")).replace("'","")
    x=NUM.get(x,x)
    return {"license":"licence","dont":"dont","isnt":"isnt"}.get(x,x)
NW=[norm(w["w"]) for w in W]
cur=[0]
def find(phrase):
    toks=[norm(t) for t in phrase.split()]
    for i in range(cur[0],len(NW)-len(toks)+1):
        if NW[i:i+len(toks)]==toks:
            cur[0]=i+1; return W[i]["s"]
    print("MISSING anchor:",phrase); return None
# ---------- layouts: f(t) -> body html (t = local start of this sub-shot) ----------
def claim(x,y,sc,at,rot=0,hi=""):
    return f'''<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;transform:rotate({rot}deg)"><div style="transform:scale({sc});transform-origin:0 0"><div class="card"><div class="ch" style="background:{RED};color:#fff">CLAIM FORM (EXAMPLE)</div><div class="cb" style="display:block"><p style="font:600 24px Inter;margin:6px 0">DRIVER LICENCE: <b style="color:{RED}">{hi or "CHECKED"}</b></p><div class="bars" style="width:480px"></div><div class="bars" style="width:400px;margin-top:40px"></div></div><div class="cc">illustration, not a real document</div></div></div></div>'''
def circle(x,y,w,h,at):
    return f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border:9px solid {RED};border-radius:50%"></div>'
def tbar(x,y,w,at,lab):
    return f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:64px;background:{TEAL};border:4px solid {NAVY};box-shadow:4px 6px 0 rgba(0,0,0,.35);font:700 40px Bangers;letter-spacing:2px;color:#fff;line-height:64px;text-align:center">{lab}</div>'
def under(x,y,w,at):
    return f'<div class="cw pop" data-at="{at}" style="left:{x}px;top:{y}px;width:{w}px;height:14px;background:{RED};transform:rotate(-1.5deg)"></div>'

import calendar as _cal
MN=["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"]
def calph(year,month,ring=None,label=None,xs=None):
    """coded month calendar (Mon first, real dates); returns f(x,y,w,h,t)->html"""
    def f(x,y,w,h,t):
        off,nd=_cal.monthrange(year,month)
        rows=(off+nd+6)//7; hh=110; wd=60
        cw_=(w-40)/7; ch_=(h-hh-wd-30)/rows
        o=f'<div class="cw pop" data-at="{t}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:#fff;border:6px solid {NAVY};box-shadow:8px 10px 0 rgba(0,0,0,.35);transform:rotate(-1.5deg)">'
        o+=f'<div style="height:{hh}px;background:{RED};color:#fff;font:700 74px Bangers;letter-spacing:4px;line-height:{hh}px;text-align:center">{MN[month-1]} {year}</div>'
        for i,d in enumerate("MON TUE WED THU FRI SAT SUN".split()):
            o+=f'<div style="position:absolute;left:{20+i*cw_:.0f}px;top:{hh+8}px;width:{cw_:.0f}px;text-align:center;font:700 28px Inter;color:{NAVY}">{d}</div>'
        for d in range(1,nd+1):
            i=off+d-1; r,c=divmod(i,7)
            col=RED if c==6 else NAVY
            o+=f'<div style="position:absolute;left:{20+c*cw_:.0f}px;top:{hh+wd+r*ch_:.0f}px;width:{cw_:.0f}px;height:{ch_:.0f}px;text-align:center;font:700 {int(min(ch_*0.55,60))}px Inter;line-height:{ch_:.0f}px;color:{col}">{d}</div>'
        if ring:
            r,c=divmod(off+ring-1,7)
            rw=min(cw_,ch_)*1.05
            cx=x+20+c*cw_+cw_/2; cy=y+hh+wd+r*ch_+ch_/2
            o+=f'</div><div class="cw pop" data-at="{round(t+0.5,2)}" style="left:{cx-rw/2:.0f}px;top:{cy-rw/2:.0f}px;width:{rw:.0f}px;height:{rw:.0f}px;border:10px solid {RED};border-radius:50%;transform:rotate(-1.5deg)"></div>'
        else: o+='</div>'
        return o
    return f
def yearph(year=2026,xs=False,lab="12"):
    def f(x,y,w,h,t):
        o=f'<div class="cw pop" data-at="{t}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:#fff;border:6px solid {NAVY};box-shadow:8px 10px 0 rgba(0,0,0,.35);transform:rotate(-1.5deg)"><div style="height:90px;background:{BLUE};color:#fff;font:700 62px Bangers;letter-spacing:4px;line-height:90px;text-align:center">{year}: 12 MONTHS</div></div>'
        tw=(w-60)/4; th=(h-90-50)/3
        for m in range(12):
            r,c=divmod(m,4); tx=x+30+c*tw; ty=y+110+r*th
            o+=f'<div class="cw" style="left:{tx+6:.0f}px;top:{ty+6:.0f}px;width:{tw-12:.0f}px;height:{th-12:.0f}px;background:{CREAM};border:3px solid {NAVY};font:700 {int(tw/7.5)}px Bangers;letter-spacing:2px;color:{NAVY};text-align:center;line-height:{th-12:.0f}px;transform:rotate(-1.5deg)">{MN[m][:3]}</div>'
            if xs:
                o+=f'<div class="cw pop" data-at="{round(t+0.15+0.17*m,2)}" style="left:{tx+6:.0f}px;top:{ty+6:.0f}px;width:{tw-12:.0f}px;height:{th-12:.0f}px;background:rgba(209,73,91,.82);font:700 {int(th*0.8)}px Bangers;color:#fff;text-align:center;line-height:{th-12:.0f}px;transform:rotate(-1.5deg)">✗</div>'
        return o
    return f
def drainph(x,y,w,h,t):
    segs="".join(f'<div style="flex:1;border-right:4px solid {NAVY}"></div>' for _ in range(12))
    return (f'<div class="cw pop" data-at="{t}" style="left:{x}px;top:{y+120}px;width:{w}px;height:{h-240}px;background:#fff;border:6px solid {NAVY};box-shadow:8px 10px 0 rgba(0,0,0,.35);transform:rotate(-1.5deg);overflow:hidden">'
      f'<div class="drain" data-at="{t}" style="position:absolute;left:0;top:0;width:100%;height:100%;background:{TEAL};transform-origin:0 50%"></div>'
      f'<div style="position:absolute;left:0;top:0;width:100%;height:100%;display:flex">{segs}</div></div>'
      f'<div class="cw" style="left:{x}px;top:{y}px;width:{w}px;font:700 70px Bangers;letter-spacing:3px;color:{NAVY};text-align:center">12 MONTHS</div>'
      f'<div class="cw" style="left:{x}px;top:{y+h-100}px;width:{w}px;font:700 52px Bangers;letter-spacing:3px;color:{RED};text-align:center">GONE FAST</div>')
def std(img,col,words,pos="50% 50%",lab=None,side="L",tg=None,size=150,kb=1.07,fit_="cover",bg=None,rot=-2,pwid=1100):
    """photo big on one side, colour block + ransom words other side"""
    def f(t):
        px=110 if side=="L" else 1920-110-pwid-28
        tx=110+pwid-70 if side=="L" else 110
        av=1860-tx if side=="L" else px+40-tx
        b=block(tx-60 if side=="L" else 60,120,1860-tx+40 if side=="L" else px+120,800,col,2,0,hash(img)%90+1)
        b+=(img(px,120,pwid,760,t) if callable(img) else photo(img,px,120,pwid,760,rot,pos,t,label=lab,kb=kb,fit=fit_,bg=bg))
        y=190
        for i,wd in enumerate(words):
            sz=fit(wd,size,av)
            b+=ransom(wd,tx,y,sz,3-2*i,t+0.12+0.28*i); y+=sz*1.25
        if tg: b+=tag(tg[0],tx-20,max(y+20,700),t+0.7,tg[1] if len(tg)>1 else SAF,NAVY,44,-3)
        return b
    return f
def trio(imgs,col,words,tg=None):
    def f(t):
        b=block(60,740,1800,200,col,0,0,7,False)
        for k,im in enumerate(imgs):
            b+=photo(im,90+k*600,110,540,560,[-3,2,-2][k%3],"50% 50%",t+0.1*k,label=None,kb=1.04)
        b+=ransom(words,300,760,120,-1,t+0.3)
        if tg: b+=tag(tg,1380,830,t+0.8,SAF,NAVY,40,-3)
        return b
    return f
def typecard(bg,words,cols=None,extra=""):
    def f(t):
        b=extra
        y=170
        for i,wd in enumerate(words):
            b+=ransom(wd,180+i*260,y,230,[-4,3,-2][i%3],t+0.05+0.3*i,cols=cols); y+=270
        return b
    return f
def fit(text,size,avail):
    n=len(text.replace(" ",""))+0.6*text.count(" ")
    cap=(avail/max(n,1)-32)/0.56
    if cap<size*0.999 and cap<90: print("SMALL TEXT",text,int(cap))
    return int(min(size,max(cap,50)))
SH=[]  # (anchor, bg, [layouts])
def S(anchor,bg,*lays): SH.append((anchor,bg,list(lays)))
HR=[(CREAM,NAVY),(NAVY,CREAM),(SAF,NAVY),("#fff",NAVY)]
# 1 now the clock
S("now the clock",NAVY, std("arrivals_t4.jpg",SAF,["VISITOR"],"50% 50%","ARRIVALS HALL",size=170,tg=("THE CLOCK",CREAM)))
# 2 visiting
S("if youre visiting",CREAM,
  std("arrivals_t3.jpg",BLUE,["VISITOR"],"50% 50%","ARRIVALS",side="R",size=170,tg=("YOU CAN DRIVE",SAF)),
  std("lookleft.jpg",TEAL,["SMALL","VEHICLES"],"50% 55%","CARS KEEP LEFT",size=150),
  std("gov_nongb_B.png",SAF,["FULL","VALID"],"50% 0%","GOV.UK · Open Government Licence v3.0",side="R",size=150,tg=("12 MONTHS",CREAM),fit_="cover"))
# 3 last entry
S("twelve months from when",RED, std("countdown.jpg",NAVY,["FROM","WHEN?"],"50% 50%","THE COUNTDOWN",size=170))
S("from the last time",CREAM,
  std("stamps_multi.jpg",BLUE,["LAST","ENTRY"],"50% 50%","ENTRY STAMPS",size=160,tg=("LAST TIME YOU ENTERED",SAF)),
  std("stamp_leave.jpg",TEAL,["GREAT","BRITAIN"],"50% 50%","UK ENTRY STAMP",side="R",size=140))
S("not the first",NAVY, std("hook_stamp.jpg",RED,["NOT","FIRST"],"50% 50%","FIRST ENTRY",size=170,tg=("✗ NOT THIS ONE",CREAM)))
S("the last",SAF, std("hook_stamp.jpg",NAVY,["THE","LAST"],"50% 50%","LAST ENTRY",side="R",size=170,tg=("✓ THIS ONE",CREAM)))
# 4 example
S("example for a visitor",CREAM, std(calph(2026,3,ring=14),BLUE,["EXAMPLE"],size=150,tg=("A VISITOR",SAF)))
def tl(imgcol,mon,lab,t_,extra=""):
    return lambda t: std(*t_)(t)+extra
S("you land in march",NAVY, std("stamps_multi.jpg",TEAL,["MARCH"],"50% 50%","LANDING STAMP",size=190,tg=("LAND",SAF)))
S("fly home in june",CREAM, std("takeoff.jpg",RED,["JUNE"],"50% 50%","FLY HOME",side="R",size=190,tg=("DEPART",NAVY)))
S("and land again in september",NAVY, std("arrivals_t3.jpg",SAF,["SEPTEMBER"],"50% 50%","LAND AGAIN",size=130,tg=("NEW ENTRY",CREAM)))
S("your twelve months run",CREAM, lambda t: block(60,120,1800,800,BLUE,0,0,41,False)+calph(2026,9,ring=14)(110,130,900,700,t)+ransom("12 MONTHS",1050,200,fit("12 MONTHS",130,780),2,t+0.2)+ransom("FROM SEPT",1050,420,fit("FROM SEPT",130,780),-2,t+0.55)+tbar(1050,650,720,t+0.9,"MAR ✓  JUN ✓  SEP → +12"))
# 5 resident
S("living here",NAVY, std("terraced.jpg",SAF,["RESIDENT"],"50% 50%","UK TERRACED HOUSES",size=140,tg=("MOVED IN",CREAM)))
S("same twelve months",CREAM, std("clock.jpg",RED,["SAME","12 MONTHS"],"50% 40%","THE CLOCK",side="R",size=130))
S("then you must get",NAVY, std("prov_uk.jpg",TEAL,["PROVISIONAL"],"50% 50%","UK PROVISIONAL LICENCE",size=120,fit_="contain",bg=CREAM,tg=("STEP 1",SAF),pwid=760))
S("and pass the theory test",CREAM, std("theory_centre.jpg",BLUE,["THEORY","TEST"],"50% 50%","THEORY TEST CENTRE",side="R",size=150))
S("and the practical test",NAVY, std("practical_centre.jpg",RED,["PRACTICAL","TEST"],"50% 50%","PRACTICAL TEST CENTRE",size=140))
# 6 students
S("students are the same",CREAM, std("students_hull.jpg",TEAL,["STUDENT","= SAME"],"50% 40%","GRADUATES, UNIV. OF HULL",size=130))
S("drive for twelve months",NAVY, lambda t: block(900,110,900,800,SAF,2,0,5)+card("YOUR COUNTRY",200,300,1.6,t,-3,sub="FULL VALID LICENCE")+ransom("12",1000,180,330,3,t+0.15)+ransom("MONTHS",980,560,fit("MONTHS",170,820),-3,t+0.4))
S("then provisional",CREAM, lambda t: block(60,740,1800,200,TEAL,0,0,9,False)+photo("lplate_car.jpg",110,110,980,620,-2,"50% 50%",t,label="L PLATES",kb=1.06)+photo("prov_uk.jpg",1150,160,640,420,3,"50% 50%",t+0.25,label="PROVISIONAL",fit="contain",bg=CREAM,kb=1.03)+tag("YES. LEARNER PLATES. AGAIN.",330,790,t+0.7,SAF,NAVY,52,-2),
  trio(["prov_uk.jpg","theory_centre.jpg","practical_centre.jpg"],SAF,"AND BOTH TESTS"))
# 7 sounds long
S("twelve months sounds long",NAVY, std(yearph(2026),SAF,["SOUNDS","LONG"],size=150))
S("it isnt",RED, std(drainph,CREAM,["IT ISN'T"],size=140,side="R"))
S("once you add",CREAM, trio(["prov_uk.jpg","theory_centre.jpg","practical_centre.jpg"],BLUE,"ADD IT ALL UP",tg="3 STEPS"),
  std(yearph(2026,xs=True),TEAL,["ONE","YEAR","GONE"],side="R",size=130))
# 8 insurance
S("after twelve months",NAVY, std(calph(2027,3,ring=1),RED,["AFTER","12 MONTHS"],side="R",size=130))
S("driving without the right",CREAM, std("lookleft.jpg",BLUE,["NO VALID","LICENCE"],"50% 55%","ON A UK ROAD",size=120,tg=("NOT THE RIGHT ONE",RED)),
  std("lplate_car.jpg",RED,["WRONG","LICENCE"],"50% 50%","DRIVING ON A UK ROAD",side="R",size=130))
S("your insurance may",NAVY, std("insurance_green.png",SAF,["MAY NOT","COVER YOU"],"50% 50%","MOTOR INSURANCE CARD",side="R",size=120,fit_="contain",bg=CREAM))
# 9 crash
S("this is where it hurts",RED, std("crash_school.jpg",NAVY,["THIS IS","WHERE IT","HURTS"],"50% 50%","A REAL UK CRASH",size=100))
S("after a crash",CREAM, lambda t: block(60,120,1800,800,NAVY,0,0,51,False)+photo("crash_airbags.jpg",110,130,960,700,-2,"50% 50%",t,label="AFTER A CRASH",kb=1.06)+claim(1100,250,1.1,t+0.3,3)+ransom("INSURER",1120,640,fit("INSURER",120,700),-2,t+0.5),
  std("crash_school.jpg",SAF,["INSURER","CHECKS"],"50% 50%","A UK LEARNER CAR CRASH",side="R",size=130))
S("if it isnt valid",NAVY, lambda t: block(60,120,1800,800,SAF,0,0,53,False)+claim(160,200,1.5,t,-2,"NOT VALID")+photo("crash_school.jpg",1050,160,760,600,3,"50% 50%",t+0.2,kb=1.05)+ransom("VALID?",1100,700,150,-2,t+0.4))
S("you could be on your own",RED, std("crash_airbags.jpg",NAVY,["ON YOUR","OWN"],"50% 50%","WRECKED CAR",side="R",size=140))
# 10 last day
S("so dont gamble",CREAM, lambda t: block(60,120,1800,800,BLUE,0,0,61,False)+calph(2026,12,ring=31)(110,130,900,720,t)+ransom("DON'T",1050,160,160,3,t+0.15)+ransom("GAMBLE",1050,360,160,-3,t+0.5)+ransom("ON THE",1050,560,110,2,t+0.9)+ransom("LAST DAY",1050,700,110,-2,t+1.1))
# ---------- resolve times ----------
cur[0]=0
starts=[]
for a,bg,lays in SH:
    t=find(a); starts.append(0.0 if not starts else t)
if any(s is None for s in starts): sys.exit(1)
starts.append(DUR)
for i in range(1,len(starts)-1):
    if starts[i]<=starts[i-1]: print("ORDER problem",SH[i][0]); sys.exit(1)
wst=[w["s"] for w in W]
def snap(x): return min(wst,key=lambda s:abs(s-x))
n_shots=0
for i,(a,bg,lays) in enumerate(SH):
    t0,t1=starts[i],starts[i+1]; d=t1-t0
    n=max(1,math.ceil(d/2.9))
    cuts=[t0]+[round(snap(t0+d*k/n),2) for k in range(1,n)]+[t1]
    cuts=sorted(set(cuts))
    if len(lays)<len(cuts)-1: print(f"WARN '{a}' {d:.1f}s needs {len(cuts)-1} layouts, has {len(lays)}")
    for k in range(len(cuts)-1):
        lib.shot(cuts[k],cuts[k+1],bg,lays[k%len(lays)](cuts[k])); n_shots+=1
for k,(t0_,t1_) in enumerate([(float(re.search(r"data-start=\"([\d.]+)",x).group(1)),float(re.search(r"data-duration=\"([\d.]+)",x).group(1))) for x in lib.shots]):
    if t1_>3.05: print("LONG SHOT",t0_,t1_)
# fix: first picture must be visible from frame 1 -> start opacity .85
tr_lab=json.dumps("THE 12-MONTH CLOCK")
css=open(HERE+"/style.css").read()
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>part_B</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1920" data-height="1080">
{chr(10).join(lib.shots)}
<div id="badge" class="clip" data-start="0" data-duration="{DUR}" data-track-index="2">Info as of December 2026 · check GOV.UK</div>
<div id="tracker" class="clip" data-start="0" data-duration="{DUR}" data-track-index="3"><div id="trB" style="background:{BLUE}">BLUE</div><div id="trG" style="background:{TEAL}">GREEN</div><div id="trR" style="background:{RED}">RED</div><span id="trL">THE 12-MONTH CLOCK</span></div>
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
document.querySelectorAll('.shot').forEach(s=>{{
  const t0=parseFloat(s.dataset.start),d=parseFloat(s.dataset.duration);
  s.querySelectorAll('.pw').forEach((p,i)=>{{const a=t0+(parseFloat(p.dataset.at)>t0?parseFloat(p.dataset.at)-t0:0);
    tl.fromTo(p,{{scale:.88,y:40,opacity:.9}},{{scale:1,y:0,opacity:1,duration:.3,ease:'back.out(1.6)'}},a+0.02*i);
    const im=p.querySelector('img');gsap.set(im,{{transformOrigin:im.dataset.or||'50% 50%'}});tl.fromTo(im,{{scale:1}},{{scale:parseFloat(im.dataset.kb||1.06),duration:d,ease:'none'}},t0);}});
  s.querySelectorAll('.pop,.blk').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=at>t0?at:t0;
    tl.fromTo(p,{{scale:.7,opacity:.7}},{{scale:1,opacity:1,duration:.28,ease:'back.out(1.8)'}},a);}});
  s.querySelectorAll('.rs').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=Math.max(at,t0);
    tl.fromTo(p.querySelectorAll('.rl'),{{scale:1.9,opacity:0,y:-30}},{{scale:1,opacity:1,y:0,duration:.16,ease:'power3.out',stagger:parseFloat(p.dataset.stag)}},a);}});
}});
document.querySelectorAll('.drain').forEach(p=>{{const sh=p.closest('.shot');const t0=parseFloat(sh.dataset.start),d=parseFloat(sh.dataset.duration);tl.fromTo(p,{{scaleX:1}},{{scaleX:0.03,duration:Math.max(d-0.4,0.5),ease:'power2.in'}},t0+0.3);}});
tl.fromTo('#tracker',{{y:-80}},{{y:0,duration:.3,ease:'back.out(1.5)'}},0.2);
tl.to('#trG,#trR',{{opacity:1,scale:1.08,duration:.2}},0.5);
window.__timelines['main']=tl;
</script></body></html>'''
open(HERE+"/index.html","w").write(html)
print(n_shots,"shots, dur",DUR)
for s in lib.shots: pass
