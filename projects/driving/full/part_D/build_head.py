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
