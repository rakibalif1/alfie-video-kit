#!/usr/bin/env python3
"""Video G (UK eVisa) builder. Generates index.html + sfx.json from words.json anchors.
Structured per section/step: hook(), what_is(), step1() ... later step2()..step5(), travel() etc.
TEST CLIP: END=61.2 (env G_END overrides). Steps whose start >= END are skipped."""
import os, sys, json
BASE = os.path.dirname(os.path.abspath(__file__))
exec(open(BASE + "/hflib.py").read())
CAMLOG = []
END = float(os.environ.get("G_END", "61.2"))
YEL, RED_, PAP, NAV, BLK, BLU, GRN = "#f3c623", "#d8372b", "#f6f1e4", "#15346b", "#111", "#1d6fd8", "#1f9d3a"
LINES = lambda ws, mt=22: ''.join(f'<div class="cl" style="margin:{mt}px 0"><span class="ln" style="width:{w}px"></span></div>' for w in ws)
def O(c, r): return c * 1920, r * 1080

# ---------------------------------------------------------------- grid helpers
def sboard(t0, t1, cols, rows, cls, z=5): return Board(t0, t1, cols * 1920, rows * 1080, cls, blocks="", z=z)
def bg2(b, c, r, c1, c2, r1=-0.6, r2=1.2, alt=0):
    ox, oy = O(c, r)
    b.add(blk(ox + 60, oy + 70, 1800, 940, c1, r1))
    if alt == 0: b.add(blk(ox + 960, oy + 380, 900, 630, c2, r2))
    elif alt == 1: b.add(blk(ox + 60, oy + 560, 900, 450, c2, r2))
    elif alt == 3: pass
    else: b.add(blk(ox + 60, oy + 70, 720, 940, c2, r2))
def go(b, c, r, t, dur=0.55, whip=True, sc=1.0, dx=0, dy=0, ease="power3.inOut", snd=True):
    """centre cell (c,r) (+dx,dy) on screen at scale sc. cam anchor convention: board pt (cx,cy) at screen (850,590)."""
    ox, oy = O(c, r)
    if whip: dur = 0.38; t = t + 0.2
    b.cam(t, ox + 960 + dx - 110 / sc, oy + 540 + dy + 50 / sc, sc, dur, ease, whip=whip, snd=snd)
def first(b, c, r, sc=1.0):
    ox, oy = O(c, r); b.cam(0, ox + 960 - 110 / sc, oy + 540 + 50 / sc, sc)
def ximg(b, src, x, y, w, rot, at, frm="down", sfxg=-17, shadow=True):
    """mock/cutout png (own transparency) pop-in."""
    pid = nid("im")
    b.add(f'<img id="{pid}" class="pin" src="assets/p/{src}" style="left:{x}px;top:{y}px;width:{w}px">')
    dx, dy = {"down": (0, -500), "up": (0, 500), "left": (-700, 0), "right": (700, 0), "pop": (0, 0)}[frm]
    if frm == "pop": FT("#" + pid, {"opacity": 0, "scale": 0.55, "rotation": rot - 8}, {"opacity": 1, "scale": 1, "rotation": rot}, at, 0.45, "back.out(1.8)")
    else: FT("#" + pid, {"opacity": 0, "x": dx, "y": dy, "rotation": rot + 8}, {"opacity": 1, "x": 0, "y": 0, "rotation": rot}, at, 0.5, "power3.out")
    if sfxg: sfx(at, "paper_slide.wav", sfxg)
    return pid
def stamp(b, text, x, y, at, size=120, col=RED_, rot=-10, sid=None, snd=-8):
    sid = sid or nid("st")
    b.add(f'<div id="{sid}" class="stamp" style="left:{x}px;top:{y}px;font-size:{size}px;color:{col};border-color:{col};border-width:{max(8,size//8)}px;padding:0 {size//4}px">{text}</div>')
    FT("#" + sid, {"opacity": 0, "scale": 3, "rotation": rot + 6}, {"opacity": 1, "scale": 1, "rotation": rot}, at, 0.2, "power4.in")
    sfx(at + 0.05, "stamp.wav", snd); return sid
def stile(b, x, y, n, at, rot=-4, col=BLU):
    sid = nid("sq")
    b.add(f'<div id="{sid}" class="stile" style="left:{x}px;top:{y}px"><div class="a">STEP</div><div class="b" style="color:{col}">{n}</div><div class="c">OF 5</div></div>')
    FT("#" + sid, {"opacity": 0, "scale": 2.4, "rotation": rot + 12}, {"opacity": 1, "scale": 1, "rotation": rot}, at, 0.3, "power4.in")
    sfx(at + 0.1, "stamp.wav", -6)
def cross_img(b, x, y, s, at, color=RED_, sw=20): b.add(cross(x, y, s, at, color=color, sw=sw)); sfx(at, "swipe.wav", -20)
def mini_check(b, x, y, at, col=GRN, size=200):
    sid = nid("tk")
    b.add(f'<div id="{sid}" style="position:absolute;left:{x}px;top:{y}px;font:900 {size}px \'Archivo Black\';color:{col};text-shadow:6px 8px 0 #111;line-height:1">✓</div>')
    FT("#" + sid, {"opacity": 0, "scale": 3}, {"opacity": 1, "scale": 1}, at, 0.25, "power4.in"); sfx(at + 0.05, "stamp.wav", -10)

def stopwatch(b, sid, x, y, w, at, spin_from=None, spin_to=None, rot=-5):
    h = int(w * 470 / 420)
    b.add(f'<div id="{sid}" style="position:absolute;left:{x}px;top:{y}px"><svg width="{w}" height="{h}" viewBox="0 0 420 470"><rect x="170" y="8" width="80" height="34" rx="8" fill="#222"/><circle cx="210" cy="260" r="190" fill="#f6f1e4" stroke="#111" stroke-width="14"/><g id="{sid}h"><line x1="210" y1="260" x2="210" y2="110" stroke="#d8372b" stroke-width="12" stroke-linecap="round"/></g><circle cx="210" cy="260" r="16" fill="#111"/></svg></div>')
    FT(f"#{sid}", {"opacity": 0, "scale": 0.5, "rotation": rot - 14}, {"opacity": 1, "scale": 1, "rotation": rot}, at, 0.5, "back.out(1.8)")
    sfx(at, "pop.wav", -14)
    if spin_from is not None:
        tw(f'tl.fromTo("#{sid}h",{{rotation:0,transformOrigin:"210px 260px"}},{{rotation:{360*max(1,int((spin_to-spin_from)/2.2))},duration:{spin_to-spin_from:.2f},ease:"none",immediateRender:false}},{spin_from:.3f});')
def wipe(t, col, dur=0.8):
    sid = nid("wp"); t0 = t - dur / 2
    clip(t0 - 0.05, t0 + dur + 0.05, f'<div id="{sid}" style="position:absolute;left:0;top:0;width:1920px;height:1080px;background:{col};box-shadow:-18px 0 28px rgba(0,0,0,.45)"></div>', z=40)
    tw(f'tl.fromTo("#{sid}",{{x:-2000}},{{x:2000,duration:{dur},ease:"sine.inOut",immediateRender:false}},{t0:.3f});')
    sfx(t0 + 0.05, "paper_tear.wav", -10)

# ---------------------------------------------------------------- persistent layers
clip(0, END, '<div class="ground"></div>', z=1)
clip(0, END, '<div class="badge2"><b>INFO AS OF DEC 2026</b><span>check GOV.UK</span></div>', z=30)
TRK = []   # (t, label, colour)
def tracker_set(t, label, col=BLU): TRK.append((t, label, col))

# ================================================================= SECTION A / HOOK  (0 - 12.65)
def hook():
    t0, t1 = 0.0, T("first")          # "First, what is an eVisa" starts the next board
    t_exp = T("expired"); t_not = T("your visa has not"); t_proof = T("your proof of status"); t_on = T("online now")
    t_ten = T("10"); t_five = T("five steps"); t_three = T("three mistakes")
    B = sboard(t0, t1, 3, 2, "bgR")
    for c, r, c1, c2, a in [(0, 0, NAV, YEL, 2), (1, 0, YEL, NAV, 0), (2, 0, PAP, NAV, 1), (0, 1, NAV, RED_, 0), (1, 1, PAP, YEL, 2), (2, 1, NAV, PAP, 1)]: bg2(B, c, r, c1, c2, alt=a)
    # b1: brp card cracks (0 - t_not)
    ox, oy = O(0, 0); first(B, 0, 0, 1.0)
    cid = ximg(B, "brp_card.png", ox + 960, oy + 330, 800, 4, 0.05, "right", -17)
    crk = nid("im")
    B.add(f'<img id="{crk}" class="pin" src="assets/p/brp_cracked.png" style="left:{ox+960}px;top:{oy+330}px;width:800px;opacity:0;transform:rotate(4deg)">')
    FT("#" + crk, {"opacity": 0, "scale": 1.12, "rotation": 4}, {"opacity": 1, "scale": 1, "rotation": 4}, t_exp + 0.02, 0.12, "power4.in")
    tw(f'tl.fromTo("#{cid}",{{x:0}},{{x:0,opacity:0,duration:0.05}},{t_exp + 0.1:.3f});')
    tw(f'tl.fromTo("#{crk}",{{y:0}},{{y:0,duration:0.5,keyframes:{{"0%":{{x:0,y:0}},"20%":{{x:-18,y:10}},"40%":{{x:16,y:-8}},"60%":{{x:-10,y:6}},"100%":{{x:0,y:0}}}}}},{t_exp + 0.14:.3f});')
    sfx(t_exp, "paper_tear.wav", -9)
    r1 = bransom(B, "YOUR PLASTIC", ox + 110, oy + 170, 84, 0.15)
    r2 = bransom(B, "VISA CARD", ox + 110, oy + 330, 84, T("visa") + 0.0)
    r3 = bransom(B, "HAS EXPIRED", ox + 110, oy + 490, 84, T("has expired") if False else T("has"))
    stamp(B, "EXPIRED", ox + 150, oy + 700, t_exp + 0.3, size=130, col="#fff", rot=-6)
    # b2: visa has not -> phone
    ox, oy = O(1, 0); go(B, 1, 0, t_not - 0.3, 0.5)
    ximg(B, "phone_evisa.png", ox + 1180, oy + 100, 420, 3, t_not - 0.05, "up")
    bstrip(B, "YOUR VISA", ox + 150, oy + 230, t_not, size=110, bg=BLK, fg=PAP, rot=-2)
    bstrip(B, "HAS NOT", ox + 150, oy + 430, T("has", after=t_not) - 0.1, size=110, bg=GRN, fg="#fff", rot=1.5)
    stamp(B, "STILL VALID", ox + 150, oy + 650, T("not", after=t_not) - 0.1, size=120, col=GRN, rot=-7)
    # b3: online now -> laptop
    ox, oy = O(2, 0); go(B, 2, 0, t_proof - 0.3, 0.5)
    ximg(B, "laptop_ukvi.png", ox + 110, oy + 240, 1060, -2, t_proof - 0.05, "left")
    bstrip(B, "YOUR PROOF OF STATUS", ox + 250, oy + 130, t_proof, size=84, bg=BLK, fg=PAP, rot=-1.5)
    bransom(B, "ONLINE", ox + 1150, oy + 330, 110, t_on - 0.2)
    bransom(B, "NOW", ox + 1150, oy + 520, 150, t_on + 0.05)
    btag(B, "no plastic needed", ox + 1180, oy + 790, t_on + 0.5, rot=-3, size=48, bg="#fff")
    # b4: ten minutes
    ox, oy = O(0, 1); go(B, 0, 1, t_ten - 0.3, 0.55)
    sid = "sw10"; stopwatch(B, sid, ox + 200, oy + 200, 560, t_ten - 0.25, spin_from=t_ten - 0.2, spin_to=T("to", after=t_ten) + 0.2)
    B.add(f'<img src="assets/p/blank.png" style="position:absolute;left:{ox+200}px;top:{oy+200}px;width:560px;height:626px;opacity:.999">')
    bigno(B, "n10", ox + 900, oy + 250, t_ten, bg=YEL, fg=BLK, size=330, rot=-3, init="10")
    bstrip(B, "MINUTES", ox + 960, oy + 640, T("minutes") - 0.05, size=130, bg=BLK, fg=PAP, rot=2)
    btag(B, "to set up", ox + 1250, oy + 820, T("set") - 0.1, rot=-3, size=52, bg="#fff")
    # b5: five steps
    ox, oy = O(1, 1); go(B, 1, 1, t_five - 0.3, 0.55)
    bstrip(B, "FIVE STEPS", ox + 170, oy + 150, t_five - 0.1, size=130, bg=BLK, fg=PAP, rot=-2)
    for k in range(5):
        tx = ox + 150 + k * 340; ty = oy + 430 + (k % 2) * 40
        sid = nid("n5")
        B.add(f'<div id="{sid}" style="position:absolute;left:{tx}px;top:{ty}px;width:290px;height:340px;background:{[BLU,RED_,YEL,GRN,NAV][k]};border:8px solid #111;box-shadow:8px 10px 0 rgba(0,0,0,.35);font:900 220px/330px \'Archivo Black\';text-align:center;color:{"#111" if k==2 else "#fff"}">{k+1}</div>')
        FT("#" + sid, {"opacity": 0, "scale": 2.6, "rotation": 8}, {"opacity": 1, "scale": 1, "rotation": [-3, 2, -2, 3, -1][k]}, t_five + 0.1 + k * 0.22, 0.22, "power4.in")
        sfx(t_five + 0.12 + k * 0.22, "stamp.wav", -16)
    # b6: three mistakes
    ox, oy = O(2, 1); go(B, 2, 1, t_three - 0.3, 0.55)
    bstrip(B, "THREE MISTAKES", ox + 160, oy + 140, t_three - 0.1, size=120, bg=RED_, fg="#fff", rot=-2)
    for k in range(3):
        sid = nid("m3"); tx = ox + 170 + k * 560
        B.add(f'<div id="{sid}" class="pcard" style="left:{tx}px;top:{oy+420}px;width:500px;height:440px;border:8px solid #111;text-align:center"><div style="font:900 190px/1.1 \'Archivo Black\';color:{RED_}">✗</div><div style="font:900 56px \'Archivo Black\'">MISTAKE {k+1}</div>{LINES([300],20)}</div>')
        FT("#" + sid, {"opacity": 0, "y": 400, "rotation": 8}, {"opacity": 1, "y": 0, "rotation": [-3, 2, -2][k]}, t_three - 0.05 + k * 0.3, 0.4, "power3.out")
        sfx(t_three - 0.05 + k * 0.3, "stamp.wav", -14)
    B.render()
    tear_sfx(t1 - 0.2)

def tear_sfx(t): wipe(t + 0.2, "#1f8a4c")

# ================================================================= SECTION A / WHAT IS AN eVISA (12.65 - 37.9)
def what_is():
    t0 = T("first"); t1 = T("step 1")
    tw_ = T("what is an"); t_dig = T("digital record"); t_who = T("who you are"); t_imm = T("immigration status")
    t_all = T("what you are allowed"); t_work = T("work", after=t_all); t_study = T("study", after=t_work)
    t_rep = T("it replaced"); t_allbrp = T("all brps"); t_stick = T("if your visa has"); t_valid = T("stays valid")
    t_set = T("setting up"); t_free = T("free", after=t_set); t_gov = T("always start")
    B = sboard(t0 - 0.5, t1, 4, 3, "bgD", z=4)
    cols = [(YEL, NAV, 0), (PAP, RED_, 1), (NAV, YEL, 2), (PAP, BLU, 0), (RED_, PAP, 1), (YEL, NAV, 0), (NAV, PAP, 2), (PAP, YEL, 1), (BLU, BLU, 3), (YEL, RED_, 2), (NAV, YEL, 1), (PAP, NAV, 0)]
    for i, (a, b2, al) in enumerate(cols): bg2(B, i % 4, i // 4, a, b2, alt=al)
    # w1 what is an eVisa
    ox, oy = O(0, 0); first(B, 0, 0)
    bransom(B, "WHAT IS", ox + 130, oy + 170, 120, t0 - 0.4)
    bransom(B, "AN eVISA?", ox + 130, oy + 400, 140, T("is", after=tw_) - 0.1)
    ximg(B, "phone_evisa.png", ox + 1250, oy + 100, 420, 4, t0 - 0.4, "right")
    btag(B, "online, not plastic", ox + 110, oy + 740, T("e", after=tw_) + 0.3, rot=-3, size=44, bg="#fff")
    ximg(B, "laptop_ukvi.png", ox + 600, oy + 600, 600, -2, t0 - 0.1, "up")
    # w2 digital record of who you are
    ox, oy = O(1, 0); go(B, 1, 0, t_dig - 0.3, 0.55)
    ximg(B, "passport_uk_c.png", ox + 1000, oy + 90, 640, 4, t_dig - 0.05, "up")
    bstrip(B, "A DIGITAL RECORD", ox + 130, oy + 200, t_dig - 0.1, size=100, bg=BLK, fg=PAP, rot=-2)
    bstrip(B, "OF WHO YOU ARE", ox + 160, oy + 440, t_who - 0.05, size=100, bg=YEL, fg=BLK, rot=1.5)
    ximg(B, "phone_evisa.png", ox + 400, oy + 560, 360, -4, t_dig + 0.2, "up") if False else None
    # w3 immigration status
    ox, oy = O(2, 0); go(B, 2, 0, t_imm - 0.3, 0.5)
    card_ = f'<div class="pt" style="font-size:56px">IMMIGRATION STATUS</div><div style="font:900 74px \'Archivo Black\';background:{GRN};color:#fff;padding:14px 26px;margin:10px 0 24px;text-align:center">PERMISSION TO STAY</div>{LINES([520,420,480],24)}<div class="ex" style="position:absolute;right:26px;bottom:24px;font-size:36px">EXAMPLE</div>'
    pcard(B, card_, ox + 330, oy + 200, 860, 640, -3, t_imm - 0.2, pid=nid("pc"), frm="right")
    bransom(B, "YOUR STATUS", ox + 700, oy + 880, 70, t_imm + 0.3) if False else None
    btag(B, "what you can do here", ox + 1220, oy + 120, t_imm + 0.6, rot=3, size=44, bg=YEL)
    # w4 allowed to do: work / study
    ox, oy = O(3, 0); go(B, 3, 0, t_all - 0.25, 0.55)
    bstrip(B, "ALLOWED TO DO", ox + 160, oy + 120, t_all - 0.05, size=100, bg=BLK, fg=PAP, rot=-2)
    for sx, rt, col, fg, lab in [(110, -3, YEL, BLK, "WORK"), (990, 3, BLU, "#fff", "STUDY")]:
        _t = nid('wt'); B.add(f'<div id="{_t}" style="opacity:0;position:absolute;left:{ox+sx}px;top:{oy+380}px;width:820px;height:540px;background:{col};color:{fg};transform:rotate({rt}deg);border:8px solid #111;box-shadow:8px 10px 0 rgba(0,0,0,.3);font:900 150px/524px \'Archivo Black\';text-align:center">{lab}</div>')
        FT("#" + _t, {"opacity": 0}, {"opacity": 1}, t_all - 0.05, 0.2, "none")
    ximg(B, "office_london_c.png", ox + 110, oy + 360, 820, -3, t_work - 0.3, "left")
    btag(B, "WORK", ox + 160, oy + 320, t_work, rot=-3, size=64, bg=YEL)
    ximg(B, "students_library_c.png", ox + 960, oy + 420, 840, 3, t_study - 0.15, "right")
    btag(B, "STUDY", ox + 1480, oy + 380, t_study, rot=3, size=64, bg="#fff")
    go(B, 3, 0, t_work - 0.35, 0.8, whip=False, sc=1.0, dx=-20, ease="power1.inOut", snd=False) if False else None
    # w5 replaced BRP
    ox, oy = O(0, 1); go(B, 0, 1, t_rep - 0.25, 0.55)
    ximg(B, "brp_card.png", ox + 110, oy + 450, 760, -5, t_rep - 0.1, "left")
    bstrip(B, "IT REPLACED", ox + 130, oy + 150, t_rep, size=110, bg=BLK, fg=PAP, rot=-2)
    bransom(B, "BRP CARD", ox + 130, oy + 290, 110, T("brp") - 0.1)
    ximg(B, "phone_evisa.png", ox + 1290, oy + 100, 420, 4, T("card", after=t_rep) - 0.3, "right")
    B.add(arrow(ox + 900, oy + 620, ox + 1220, oy + 560, T("card", after=t_rep) + 0.0, color=RED_, sw=16, bend=-40))
    # w6 all BRPs expired
    ox, oy = O(1, 1); go(B, 1, 1, t_allbrp - 0.25, 0.5)
    ximg(B, "brp_cracked.png", ox + 140, oy + 300, 760, -4, t_allbrp - 0.1, "down")
    ximg(B, "brp_cracked.png", ox + 800, oy + 600, 520, 5, T("brps") + 0.15, "up")
    ximg(B, "phone_evisa.png", ox + 1400, oy + 250, 360, 4, T("brps") + 0.35, "up")
    bransom(B, "ALL BRPs", ox + 160, oy + 120, 100, t_allbrp)
    stamp(B, "NOW EXPIRED", ox + 940, oy + 150, T("expired", after=t_allbrp) - 0.1, size=78, col=RED_, rot=-6)
    # w7 sticker in passport
    ox, oy = O(2, 1); go(B, 2, 1, t_stick - 0.3, 0.55)
    ximg(B, "visa_sticker_c.png", ox + 120, oy + 200, 820, -3, t_stick - 0.05, "left")
    ximg(B, "passport_uk_c.png", ox + 1100, oy + 100, 600, 4, T("passport", after=t_stick) - 0.3, "right")
    bstrip(B, "A STICKER", ox + 130, oy + 120, t_stick, size=84, bg=BLK, fg=PAP, rot=-2)
    btag(B, "IN YOUR PASSPORT", ox + 1090, oy + 800, T("passport", after=t_stick) + 0.1, rot=-3, size=48, bg=YEL)
    # w8 stays valid until runs out
    ox, oy = O(3, 1); go(B, 3, 1, t_valid - 0.3, 0.55)
    bstrip(B, "STAYS VALID", ox + 150, oy + 140, t_valid - 0.1, size=120, bg=GRN, fg="#fff", rot=-2)
    bar = f'<div class="pt" style="font-size:44px">VALID UNTIL IT RUNS OUT</div><div style="height:90px;border:8px solid #111;background:#fff;position:relative;overflow:hidden"><div id="vbar" style="position:absolute;left:0;top:0;bottom:0;width:100%;background:{GRN};transform-origin:0 0"></div></div><div style="display:flex;justify-content:space-between;font:900 40px \'Space Mono\';margin-top:14px"><span>TODAY</span><span>EXPIRY</span></div><div class="ex" style="position:absolute;right:26px;bottom:24px;font-size:34px">EXAMPLE</div>'
    pcard(B, bar, ox + 150, oy + 440, 1100, 400, -2, t_valid + 0.2, pid="vcard", frm="up")
    FT("#vbar", {"scaleX": 1}, {"scaleX": 0.12}, T("until") , max(T("out", after=t_valid) - T("until"), 1.0), "power1.inOut")
    stamp(B, "STILL VALID", ox + 1130, oy + 160, T("out", after=t_valid) - 0.3, size=96, col=GRN, rot=7)
    # w9 free
    ox, oy = O(0, 2); go(B, 0, 2, t_set - 0.3, 0.55)
    bransom(B, "SETTING UP", ox + 130, oy + 140, 100, t_set - 0.15)
    bigno(B, "nq", ox + 150, oy + 340, t_set + 0.35, bg="#fff", fg=BLK, size=300, rot=-3, init="£?")
    fade_out("#nq", T("is", after=t_set) - 0.12, 0.05)
    bigno(B, "nfree", ox + 150, oy + 340, T("is", after=t_set) - 0.1, bg=YEL, fg=BLK, size=300, rot=-3, init="£0")
    ximg(B, "phone_evisa.png", ox + 1250, oy + 100, 420, 4, t_set - 0.1, "right")
    bransom(B, "FREE", ox + 160, oy + 700, 190, t_free - 0.1)
    # w10 gov.uk/e-visa  -> browser w/ url reveal
    ox, oy = O(1, 2); go(B, 1, 2, t_gov - 0.3, 0.55)
    ximg(B, "laptop_gov_c.png", ox + 960, oy + 520, 860, 2, t_gov - 0.1, "right")
    bransom(B, "ALWAYS START HERE", ox + 130, oy + 150, 90, t_gov)
    btag(B, "the official site only", ox + 150, oy + 760, T("slash") - 0.2, rot=-3, size=56, bg=YEL)
    B.add(f'<div id="urlb" class="url" style="left:{ox+130}px;top:{oy+380}px;font-size:96px;padding:18px 44px"><span id="urlt" style="display:inline-block">gov.uk/e-visa</span></div>')
    FT("#urlb", {"opacity": 0, "y": 40}, {"opacity": 1, "y": 0}, T("gov") - 0.1, 0.3)
    tw(f'tl.fromTo("#urlt",{{clipPath:"inset(0 100% 0 0)"}},{{clipPath:"inset(0 0% 0 0)",duration:{max(E("visa",after=T("slash"))-T("gov"),0.8):.2f},ease:"none",immediateRender:false}},{T("gov"):.3f});')
    B.render()
    wipe(t1, "#2c68b8")

# ================================================================= STEP 1 (37.9 - 61.2)
def step1():
    t0 = T("step 1"); t1 = END
    t_chk = T("check you do not"); t_may = T("you may have one"); t_app = T("uk immigration"); t_made = T("made an account")
    t_eu = T("applied for"); t_try = T("try signing"); t_stop = T("if you get in"); t_sec = T("do not make")
    t_each = T("each person"); t_par = T("partner"); t_chi = T("children")
    tracker_set(t0, "STEP 1/5 · CHECK ACCOUNT", BLU)
    B = sboard(t0 - 0.5, t1, 4, 3, "bgB", z=4)
    cols = [(YEL, NAV, 0), (PAP, RED_, 1), (NAV, YEL, 2), (PAP, RED_, 0), (RED_, PAP, 2), (YEL, NAV, 1), (NAV, NAV, 3), (PAP, YEL, 2), (YEL, NAV, 0), (NAV, RED_, 1), (PAP, NAV, 2), (YEL, RED_, 0)]
    for i, (a, b2, al) in enumerate(cols): bg2(B, i % 4, i // 4, a, b2, alt=al)
    # s1a step tile
    ox, oy = O(0, 0); first(B, 0, 0)
    stile(B, ox + 110, oy + 250, 1, t0 - 0.3)
    bransom(B, "CHECK", ox + 700, oy + 150, 150, t0 - 0.15)
    bstrip(B, "FIRST", ox + 720, oy + 400, t0 + 0.3, size=100, bg=BLK, fg=PAP, rot=2)
    ximg(B, "phone_signin.png", ox + 1450, oy + 110, 360, 3, t_chk - 0.15, "up")
    bransom(B, "ALREADY", ox + 700, oy + 590, 80, T("already") - 0.2)
    bransom(B, "HAVE ONE?", ox + 700, oy + 740, 80, T("have", after=T("already")) - 0.1)
    # s2 ID check app
    ox, oy = O(2, 0); go(B, 2, 0, t_may - 0.3, 0.55)
    bstrip(B, "YOU MAY HAVE ONE IF YOU...", ox + 130, oy + 120, t_may, size=70, bg=BLK, fg=PAP, rot=-1.5)
    ximg(B, "phone_idcheck.png", ox + 1150, oy + 110, 420, 3, t_may + 0.0, "right")
    btag(B, "1  USED THE", ox + 130, oy + 320, t_app - 0.1, rot=-3, size=52, bg=YEL)
    bransom(B, "UK IMMIGRATION", ox + 130, oy + 470, 78, t_app + 0.2)
    bransom(B, "ID CHECK APP", ox + 130, oy + 640, 78, T("id") + 0.1)
    # s3 visa application
    ox, oy = O(3, 0); go(B, 3, 0, t_made - 0.3, 0.55)
    ximg(B, "laptop_form_c.png", ox + 140, oy + 250, 900, -3, t_made - 0.1, "left")
    btag(B, "2  MADE AN ACCOUNT", ox + 130, oy + 170, t_made + 0.05, rot=-3, size=56, bg=YEL)
    bstrip(B, "IN YOUR VISA", ox + 1050, oy + 300, T("visa", after=t_made) - 0.1, size=84, bg=BLK, fg=PAP, rot=2)
    bstrip(B, "APPLICATION", ox + 1000, oy + 480, T("application") - 0.1, size=84, bg=RED_, fg="#fff", rot=-2)
    # s4 EU settlement scheme: coded EU-style star ring
    ox, oy = O(0, 1); go(B, 0, 1, t_eu - 0.3, 0.55)
    import math
    stars = ''.join(f'<div style="position:absolute;left:{250+190*math.sin(math.radians(k*30))-30:.0f}px;top:{250-190*math.cos(math.radians(k*30))-36:.0f}px;font:900 70px Arial;color:{YEL}">★</div>' for k in range(12))
    B.add(f'<div id="euf" style="position:absolute;left:{ox+130}px;top:{oy+250}px;width:620px;height:480px;background:#16408f;border:8px solid #111;box-shadow:10px 14px 0 rgba(0,0,0,.35);transform:rotate(-4deg)"><div style="position:absolute;left:60px;top:-10px;width:500px;height:500px">{stars}</div></div>')
    FT("#euf", {"opacity": 0, "scale": 0.5, "rotation": -14}, {"opacity": 1, "scale": 1, "rotation": -4}, t_eu - 0.2, 0.45, "back.out(1.8)"); sfx(t_eu - 0.2, "pop.wav", -14)
    btag(B, "3  APPLIED FOR", ox + 900, oy + 190, t_eu, rot=-3, size=56, bg=YEL)
    bransom(B, "EU", ox + 900, oy + 370, 170, T("eu") - 0.1)
    bstrip(B, "SETTLEMENT SCHEME", ox + 860, oy + 650, T("settlement") - 0.1, size=62, bg=BLK, fg=PAP, rot=2)
    # s5 sign in at view-status page
    ox, oy = O(1, 1); go(B, 1, 1, t_try - 0.3, 0.55)
    ximg(B, "laptop_ukvi.png", ox + 110, oy + 330, 1000, -2, t_try - 0.1, "left")
    bstrip(B, "TRY SIGNING IN", ox + 130, oy + 140, t_try, size=96, bg=BLK, fg=PAP, rot=-2)
    btag(B, "view your immigration status", ox + 1010, oy + 640, T("view") - 0.1, rot=3, size=48, bg=YEL)
    B.add(circle(ox + 165, oy + 590, 420, 140, T("signing") + 0.3, sw=10, cid=nid("o")))
    bransom(B, "SIGN IN", ox + 1150, oy + 250, 130, T("signing") - 0.1)
    # s6 if you get in, stop
    ox, oy = O(2, 1); go(B, 2, 1, t_stop - 0.3, 0.5)
    B.add(f'<div id="oct" class="octw" style="left:{ox+170}px;top:{oy+260}px"><div class="oct">STOP</div></div>')
    FT("#oct", {"opacity": 0, "scale": 2.8, "rotation": -10}, {"opacity": 1, "scale": 1, "rotation": -5}, t_stop + 0.05, 0.25, "power4.in"); sfx(t_stop + 0.1, "stamp.wav", -8)
    bransom(B, "YOU GOT IN", ox + 760, oy + 200, 100, t_stop-0.1)
    mini_check(B, ox + 1020, oy + 640, T("stop") + 0.3, size=240)
    bstrip(B, "DONE", ox + 800, oy + 520, T("stop") + 0.1, size=130, bg=GRN, fg="#fff", rot=2)
    ximg(B, "phone_evisa.png", ox + 1330, oy + 110, 400, 4, t_stop + 0.1, "up")
    # s7 do not make a second account
    ox, oy = O(3, 1); go(B, 3, 1, t_sec - 0.3, 0.5)
    ximg(B, "phone_signin.png", ox + 330, oy + 120, 400, -4, t_sec - 0.1, "up")
    ximg(B, "phone_signin.png", ox + 760, oy + 150, 400, 5, T("second") - 0.35, "up")
    B.add(cross(ox + 790, oy + 300, 340, T("second") + 0.1, sw=26))
    bstrip(B, "NO 2ND ACCOUNT", ox + 1150, oy + 330, t_sec + 0.1, size=64, bg=RED_, fg="#fff", rot=3)
    # s8a each person  (3 phones) / s8b partner + children (family photo)
    ox, oy = O(0, 2); go(B, 0, 2, t_each - 0.3, 0.55)
    bstrip(B, "EACH PERSON", ox + 130, oy + 120, t_each, size=100, bg=BLK, fg=PAP, rot=-2)
    bstrip(B, "NEEDS THEIR OWN", ox + 150, oy + 300, T("needs") - 0.05, size=100, bg=YEL, fg=BLK, rot=1.5)
    for k in range(3):
        ximg(B, "phone_evisa.png", ox + 520 + k * 420, oy + 420 + (k % 2) * 20, 280, [-4, 2, -2][k], t_each - 0.05 + k * 0.3, "up", -20)
    ox, oy = O(1, 2); go(B, 1, 2, T("including") - 0.3, 0.5)
    ximg(B, "family_airport_1.jpg", ox + 130, oy + 200, 1000, -2, T("including") - 0.2, "left") if False else None
    ximg(B, "airport_plane_yellow_ht.png", ox + 110, oy + 220, 1000, -2, T("including") - 0.2, "left")
    btag(B, "YOUR PARTNER", ox + 1180, oy + 250, t_par - 0.1, rot=-3, size=60, bg=YEL)
    btag(B, "YOUR CHILDREN", ox + 1180, oy + 460, t_chi - 0.1, rot=3, size=60, bg="#fff")
    bstrip(B, "1 ACCOUNT EACH", ox + 1130, oy + 700, t_chi + 0.2, size=60, bg=BLK, fg=PAP, rot=-2)
    B.render()

# ---------------------------------------------------------------- run steps in order
STEPS = [("hook", hook, 0.0), ("what", what_is, 12.6), ("step1", step1, 38.0)]
for nm, fn, st in STEPS:
    if st < END: fn()
tracker_set(0.0, "5 STEPS · 3 MISTAKES", NAV) if False else None
# tracker: ONE small label (360x70). Intro label until step 1.
t_first = TRK[0][0] if TRK else END
clip(0.4, t_first, '<div id="trk0" class="trk1" style="background:#14213D">START HERE · 5 STEPS</div>', z=20)
FT("#trk0", {"opacity": 0, "y": -60}, {"opacity": 1, "y": 0}, 0.4, 0.4, "back.out(1.6)")
for i, (t, lab, col) in enumerate(TRK):
    te = TRK[i + 1][0] if i + 1 < len(TRK) else END
    clip(t, te, f'<div id="trk{i+1}" class="trk1" style="background:{col}">{lab}</div>', z=20)
    FT(f"#trk{i+1}", {"opacity": 0, "y": -60}, {"opacity": 1, "y": 0}, t, 0.4, "back.out(1.6)"); sfx(t, "swipe.wav", -20)

CSS = open(f"{BASE}/style_G.css").read()
html = f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080">
<script src="assets/js/gsap.min.js"></script>
<style>{CSS}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{END:.3f}" data-width="1920" data-height="1080">
{chr(10).join(CLIPS)}

</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{paused:true}});
{chr(10).join(TW)}
window.__timelines["main"] = tl;
</script></body></html>'''
open(f"{BASE}/index.html", "w").write(html)
json.dump(dict(cams=CAMLOG), open(f"{BASE}/cams.json", "w"))
SF = BASE + "/assets/sfx/"
json.dump([dict(t=t, file=SF + f, gain_db=g) for t, f, g in SFX if t < END], open(f"{BASE}/sfx.json", "w"))
print("ok clips", len(CLIPS), "tw", len(TW), "sfx", len(SFX))
