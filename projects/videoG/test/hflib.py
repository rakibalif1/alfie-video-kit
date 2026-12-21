#!/usr/bin/env python3
"""V2: generate index.html + sfx.json from words.json (whisper words of the sped-up voice). Run from /home/user/videoE/test40."""
import json, re, random, sys, os
BASE = os.path.dirname(os.path.abspath(__file__))
AUD="/home/user/videoG/audio"
W = json.load(open(f"{AUD}/words.json"))          # [{w,s,e}]
VO_END = 241.0
norm = lambda s: re.sub(r"[^a-z0-9£]", "", s.lower())
TOK = [(norm(x["w"]), x["s"], x["e"]) for x in W]
TOK = [t for t in TOK if t[0]]
_used = {}
def _find(phrase, occ=0, after=0.0):
    ws = [norm(p) for p in phrase.split()]
    n = 0
    for i in range(len(TOK) - len(ws) + 1):
        if TOK[i][1] < after - 1e-6: continue
        if all(TOK[i + j][0] == ws[j] for j in range(len(ws))):
            if n == occ: return i, i + len(ws) - 1
            n += 1
    raise SystemExit("anchor not found: %r occ=%d after=%.2f" % (phrase, occ, after))
def T(phrase, occ=0, after=0.0, off=0.0):  # start of phrase
    a, b = _find(phrase, occ, after); return round(TOK[a][1] + off, 3)
def E(phrase, occ=0, after=0.0, off=0.0):  # end of phrase
    a, b = _find(phrase, occ, after); return round(TOK[b][2] + off, 3)

CLIPS = []   # html strings
TW = []      # js lines
SFX = []     # (t, file, gain_db)
def sfx(t, f, g=-12): SFX.append((round(t, 3), f, g))
_id = [0]
def nid(p="e"):
    _id[0] += 1; return f"{p}{_id[0]}"

def clip(start, end, inner, z=5, cls="", extra=""):
    """A timed full-frame layer. inner is html. returns id"""
    i = nid("c")
    CLIPS.append(f'<div id="{i}" class="clip layer {cls}" data-start="{start:.3f}" data-duration="{end-start:.3f}" data-track-index="{z}" style="z-index:{z}" {extra}>{inner}</div>')
    return i
def tw(js): TW.append(js)
BXSET=set()
def FT(sel, frm, to, at, dur=0.4, ease="power3.out"):
    if sel.startswith("#bx") and "backgroundColor" in frm and sel not in BXSET: BXSET.add(sel); tw(f'tl.set("{sel}",{json.dumps(frm)},0);')
    if sel.startswith("#bx"): to = {**to, "immediateRender": False}
    tw(f'tl.fromTo("{sel}",{json.dumps(frm)},{json.dumps({**to,"duration":dur,"ease":ease})},{at:.3f});')

rnd = random.Random(7)
FONTS = ["'Archivo Black'", "'Oswald'", "'Playfair Display'", "'Space Mono'", "'League Gothic'", "'Montserrat'"]
PAPERS = [("#f6f1e4", "#111"), ("#111", "#f6f1e4"), ("#d8372b", "#fff"), ("#f3c623", "#111"), ("#fff", "#111"), ("#1d4e89", "#fff")]
def ransom(text, size=120, at=0.0, rid=None, stagger=0.045, gap=6, wrap=False):
    """html for ransom-note letters; returns (html, id). tween added by ransom_in"""
    rid = rid or nid("r")
    out = []
    for ch in text:
        if ch == " ": out.append(f'<span class="sp" style="width:{size*0.35}px"></span>'); continue
        f = rnd.choice(FONTS); bg, fg = rnd.choice(PAPERS); rot = rnd.uniform(-5, 5); dy = rnd.uniform(-8, 8)
        fs = size * rnd.uniform(0.9, 1.08)
        out.append(f'<span class="L" style="font-family:{f};background:{bg};color:{fg};font-size:{fs:.0f}px;margin:0 {gap/2}px;transform:rotate({rot:.1f}deg) translateY({dy:.0f}px)">{ch}</span>')
    return f'<div id="{rid}" class="ransom">{"".join(out)}</div>', rid
def ransom_in(rid, at, stagger=0.05, dur=0.32):
    # fromTo with y/scale; letter keeps its CSS rotation by animating child via x/y/scale only? CSS transform conflict -> use wrapper-free properties: opacity+scale using GSAP set of rotation too
    tw(f'document.querySelectorAll("#{rid} .L").forEach(function(el,i){{var r=parseFloat((el.style.transform.match(/rotate\\(([-0-9.]+)deg/)||[0,0])[1]);el.style.transform="none";tl.fromTo(el,{{opacity:0,y:60,scale:0.4,rotation:r*3}},{{opacity:1,y:0,scale:1,rotation:r,duration:{dur},ease:"back.out(2)"}},{at:.3f}+i*{stagger});}});')

def strip(text, x, y, at, size=84, bg="#111", fg="#f6f1e4", rot=-1.5, hold_end=None, w=None, sid=None, bold="'Archivo Black'"):
    """Kinetic mask-reveal text strip. returns html"""
    sid = sid or nid("s")
    wcss = f"width:{w}px;" if w else ""
    h = f'<div id="{sid}" class="strip" style="left:{x}px;top:{y}px;{wcss}background:{bg};color:{fg};font-family:{bold};font-size:{size}px;"><span class="stxt" id="{sid}t">{text}</span></div>'
    tw(f'tl.fromTo("#{sid}",{{clipPath:"inset(0 100% 0 0)",rotation:{rot},opacity:0}},{{clipPath:"inset(0 0% 0 0)",opacity:1,rotation:{rot},duration:0.45,ease:"power4.out"}},{at:.3f});')
    tw(f'tl.fromTo("#{sid}t",{{x:-80}},{{x:0,duration:0.55,ease:"power4.out"}},{at:.3f});')
    return h

def card(img, x, y, w, rot, at, frm="right", sid=None, shadow=True, dur=0.55):
    sid = sid or nid("k")
    h = f'<img id="{sid}" class="card" src="assets/p/{img}" style="left:{x}px;top:{y}px;width:{w}px">'
    dx, dy = {"right": (900, 0), "left": (-900, 0), "up": (0, -700), "down": (0, 700), "pop": (0, 0)}[frm]
    if frm == "pop":
        tw(f'tl.fromTo("#{sid}",{{opacity:0,scale:0.6,rotation:{rot-8}}},{{opacity:1,scale:1,rotation:{rot},duration:{dur},ease:"back.out(1.7)"}},{at:.3f});')
    else:
        tw(f'tl.fromTo("#{sid}",{{x:{dx},y:{dy},rotation:{rot+14*(1 if dx>=0 else -1)},opacity:0.01}},{{x:0,y:0,rotation:{rot},opacity:1,duration:{dur},ease:"power3.out"}},{at:.3f});')
    sfx(at, "paper_slide.wav", -20)
    return h

def tag(text, x, y, at, rot=-3, bg="#f3c623", fg="#111", size=44, tid=None, font="'Kalam'"):
    tid = tid or nid("t")
    tw(f'tl.fromTo("#{tid}",{{opacity:0,scale:0.5,rotation:{rot-10}}},{{opacity:1,scale:1,rotation:{rot},duration:0.35,ease:"back.out(2.2)"}},{at:.3f});')
    return f'<div id="{tid}" class="tag" style="left:{x}px;top:{y}px;background:{bg};color:{fg};font-size:{size}px;font-family:{font}">{text}</div>'

def circle(x, y, w, h, at, color="#d8372b", sw=9, cid=None, dur=0.5):
    cid = cid or nid("o")
    # hand-drawn loop: slightly off ellipse path
    cx, cy, rx, ry = w/2, h/2, w/2 - 6, h/2 - 6
    d = f"M {cx+rx*0.95:.0f} {cy-ry*0.25:.0f} C {cx+rx} {cy-ry*1.3:.0f}, {cx-rx*0.9:.0f} {cy-ry*1.25:.0f}, {cx-rx:.0f} {cy:.0f} C {cx-rx*1.05:.0f} {cy+ry*1.2:.0f}, {cx+rx*0.9:.0f} {cy+ry*1.3:.0f}, {cx+rx:.0f} {cy-ry*0.1:.0f} C {cx+rx*1.03:.0f} {cy-ry*0.5:.0f}, {cx+rx*0.5:.0f} {cy-ry*1.0:.0f}, {cx-rx*0.2:.0f} {cy-ry*0.95:.0f}"
    tw(f'tl.fromTo("#{cid} path",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:{dur},ease:"power2.inOut"}},{at:.3f});')
    return f'<svg id="{cid}" class="ink" style="left:{x}px;top:{y}px" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><path d="{d}" pathLength="1" stroke="{color}" stroke-width="{sw}" fill="none" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg>'

def arrow(x1, y1, x2, y2, at, color="#d8372b", sw=9, aid=None, dur=0.45, bend=60):
    aid = aid or nid("a")
    mx, my = (x1+x2)/2 + bend, (y1+y2)/2 - bend
    import math
    ang = math.atan2(y2-my, x2-mx)
    hx1 = x2 - 34*math.cos(ang-0.5); hy1 = y2 - 34*math.sin(ang-0.5)
    hx2 = x2 - 34*math.cos(ang+0.5); hy2 = y2 - 34*math.sin(ang+0.5)
    d1 = f"M {x1} {y1} Q {mx:.0f} {my:.0f} {x2} {y2}"
    d2 = f"M {hx1:.0f} {hy1:.0f} L {x2} {y2} L {hx2:.0f} {hy2:.0f}"
    tw(f'tl.fromTo("#{aid} .p1",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:{dur},ease:"power2.out"}},{at:.3f});')
    tw(f'tl.fromTo("#{aid} .p2",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:0.2,ease:"power2.out"}},{at+dur:.3f});')
    return f'<svg id="{aid}" class="ink" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080"><path class="p1" d="{d1}" pathLength="1" stroke="{color}" stroke-width="{sw}" fill="none" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/><path class="p2" d="{d2}" pathLength="1" stroke="{color}" stroke-width="{sw}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg>'

def cross(x, y, s, at, color="#d8372b", sw=18, cid=None):
    cid = cid or nid("x")
    tw(f'tl.fromTo("#{cid} .p1",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:0.18,ease:"power2.out"}},{at:.3f});')
    tw(f'tl.fromTo("#{cid} .p2",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:0.18,ease:"power2.out"}},{at+0.16:.3f});')
    return f'<svg id="{cid}" class="ink" style="left:{x}px;top:{y}px" width="{s}" height="{s}" viewBox="0 0 {s} {s}"><path class="p1" d="M 8 8 L {s-8} {s-8}" pathLength="1" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1" fill="none"/><path class="p2" d="M {s-8} 8 L 8 {s-8}" pathLength="1" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1" fill="none"/></svg>'

def fade_out(sel, at, dur=0.2): tw(f'tl.to("{sel}",{{opacity:0,duration:{dur}}},{at:.3f});')

# ------------------------------------------------------------------ timeline of the film

def rpos(text, x, y, size, at, stagger=0.05, gap=6):
    h, rid = ransom(text, size, gap=gap)
    ransom_in(rid, at, stagger)
    return f'<div class="rp" style="left:{x}px;top:{y}px">{h}</div>', rid

class Board:
    n = 0
    def __init__(s, t0, t1, w, h, cls, blocks="", z=5):
        Board.n += 1; s.id = f"bd{Board.n}"; s.t0, s.t1, s.w, s.h, s.cls, s.z = t0, t1, w, h, cls, z
        s.items = [blocks]; s.cx = s.cy = s.s = None
    def add(s, html): s.items.append(html)
    def cam(s, t, cx, cy, sc, dur=0.7, ease="power3.inOut", whip=False, snd=True):
        _ov = json.load(open(BASE+'/cam_over.json')) if os.path.exists(BASE+'/cam_over.json') else {}
        _k = f'{s.id}@{t:.3f}'
        if _k in _ov: cx, cy, sc = _ov[_k]
        CAMLOG.append(dict(id=s.id, key=_k, t=t, dur=dur, cx=cx, cy=cy, sc=sc))
        x, y = 850 - cx * sc, 590 - cy * sc
        if s.s is None:
            tw(f'tl.set("#{s.id}",{{x:{x:.1f},y:{y:.1f},scale:{sc},transformOrigin:"0 0"}},0);')
        else:
            px, py = 850 - s.cx * s.s, 590 - s.cy * s.s
            tw(f'tl.fromTo("#{s.id}",{{x:{px:.1f},y:{py:.1f},scale:{s.s}}},{{x:{x:.1f},y:{y:.1f},scale:{sc},duration:{dur},ease:"{ease}",immediateRender:false}},{t:.3f});')
            if whip:
                lo = min(s.s, sc) * 0.82
                # dip in scale on the whip (extra zoom-out) via a separate tween on a wrapper-free prop: use filter blur pulse
                tw(f'tl.fromTo("#{s.id}",{{filter:"blur(0px)"}},{{filter:"blur(3px)",duration:{dur/2:.2f},yoyo:true,repeat:1,ease:"sine.inOut",immediateRender:false}},{t:.3f});')
            if snd: sfx(t, "whoosh.wav", -17 if whip else -21)
        s.cx, s.cy, s.s = cx, cy, sc
    def render(s):
        clip(s.t0, s.t1, f'<div id="{s.id}" class="board {s.cls}" style="width:{s.w}px;height:{s.h}px">{"".join(s.items)}</div>', z=s.z)

def blk(x, y, w, h, color, rot=0, extra=""):
    return f'<div class="blk" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{color};transform:rotate({rot}deg);{extra}"></div>'

def pin(b, img, x, y, w, rot, at, tape=True, kind="pin", pid=None, snd=True, tapes=1):
    pid = pid or nid("pn")
    tp = '<i class="tape" style="left:42%;top:-22px;transform:rotate(-4deg)"></i>' if tape else ''
    b.add(f'<div id="{pid}" class="pin" style="left:{x}px;top:{y}px;width:{w}px"><img src="assets/p/{img}" style="width:100%;display:block">{tp}</div>')
    tw(f'tl.fromTo("#{pid}",{{opacity:0,scale:1.35,rotation:{rot+7},y:-70}},{{opacity:1,scale:1,rotation:{rot},y:0,duration:0.38,ease:"power3.out"}},{at:.3f});')
    if snd: sfx(at, "paper_slide.wav", -17)
    return pid

def pcard(b, html, x, y, w, h, rot, at, pid=None, frm="down"):
    pid = pid or nid("pc")
    b.add(f'<div id="{pid}" class="pcard" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">{html}</div>')
    dy = {"down": -420, "up": 420}.get(frm, 0); dx = {"left": -520, "right": 520}.get(frm, 0)
    tw(f'tl.fromTo("#{pid}",{{opacity:0,x:{dx},y:{dy},rotation:{rot+9}}},{{opacity:1,x:0,y:0,rotation:{rot},duration:0.45,ease:"power3.out"}},{at:.3f});')
    sfx(at, "paper_slide.wav", -17)
    return pid

def btag(b, text, x, y, at, rot=-3, bg="#f3c623", fg="#111", size=46):
    b.add(tag(text, x, y, at, rot=rot, bg=bg, fg=fg, size=size, font="'Archivo Black'"))
def bstrip(b, text, x, y, at, size=84, bg="#111", fg="#f6f1e4", rot=-1.5):
    b.add(strip(text, x, y, at, size=size, bg=bg, fg=fg, rot=rot)); sfx(at, "swipe.wav", -20)
def bransom(b, text, x, y, size, at, stagger=0.05):
    r, rid = rpos(text, x, y, size, at, stagger=stagger); b.add(r); return rid

def count(eid, to, at, dur, prefix="£"):
    tw(f'(function(){{var o={{v:0}},el=document.getElementById("{eid}");el.textContent="{prefix}0";tl.to(o,{{v:{to},duration:{dur},ease:"power2.out",onUpdate:function(){{el.textContent="{prefix}"+Math.round(o.v).toLocaleString("en-GB");}}}},{at:.3f});}})();')
    for k in range(6): sfx(at + k * dur / 6, "count.wav", -22)

def bigno(b, eid, x, y, at, bg="#f3c623", fg="#111", size=230, rot=-2, init="£0"):
    b.add(f'<div id="{eid}" class="bigno" style="left:{x}px;top:{y}px;background:{bg};color:{fg};font-size:{size}px">{init}</div>')
    tw(f'tl.fromTo("#{eid}",{{opacity:0,scale:0.5,rotation:{rot-8}}},{{opacity:1,scale:1,rotation:{rot},duration:0.35,ease:"back.out(2)"}},{at:.3f});')
    sfx(at, "swipe.wav", -20)

def receipt(b, x, y, w, rows, at, total, pid):
    lines = ''.join(f'<div class="rrow" id="{pid}r{i}"><span>{a}</span><span class="rl"></span></div>' for i, a in enumerate(rows))
    h = 120 + 78 * len(rows) + 90
    html = f'<div class="pt" style="font-size:34px;margin-bottom:12px">MONTHLY COSTS</div>{lines}<div class="rtot" id="{pid}t"><span>TOTAL</span><span>{total}</span></div>'
    pcard(b, html, x, y, w, h, -2, at, pid=pid, frm="up")
    for i in range(len(rows)):
        tw(f'tl.fromTo("#{pid}r{i}",{{opacity:0,x:-40}},{{opacity:1,x:0,duration:0.22}},{at + 0.3 + i * 0.3:.3f});')
        sfx(at + 0.3 + i * 0.3, "tick.wav", -22)
    tw(f'tl.fromTo("#{pid}t",{{opacity:0,scale:0.7}},{{opacity:1,scale:1,duration:0.25,ease:"back.out(2)"}},{at + 0.3 + len(rows) * 0.3:.3f});')

