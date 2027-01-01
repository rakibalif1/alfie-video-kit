def G(w,after):
    for i,x in enumerate(TOK):
        if x==w and W[i]["s"]>after+0.01: return W[i]["s"]
    return END
tb=G("blue",WG0+2.5); tg=G("green",tb); tr=G("red",tg)
def lab(n,a,b): return f"tl.to('#l{n}',{{opacity:1,duration:.01}},{a:.2f}).to('#l{n}',{{opacity:0,duration:.01}},{max(b-0.02,a):.2f});"
def hl(id,a,b): return f"tl.to('#{id}',{{opacity:1,scale:1.1,duration:.2}},{a:.2f}).to('#{id}',{{opacity:.45,scale:1,duration:.2}},{b:.2f});"
TRK=hl("trB",tb,tg)+hl("trG",tg,tr)+hl("trR",tr,END-0.3)+lab(0,0,tb)+lab(1,tb,tg)+lab(2,tg,tr)+lab(3,tr,END)
css=f'''
@font-face{{font-family:Inter;src:url(assets/fonts/Inter.ttf);font-weight:100 900}}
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
#badge{{position:absolute;left:20px;top:20px;height:46px;line-height:46px;padding:0 22px;white-space:nowrap;background:{NAVY};color:{MIST};font:700 24px Inter,sans-serif;text-align:left;border-radius:8px;z-index:50;border:2px solid {SAF}}}
#tracker{{position:absolute;left:1560px;top:20px;width:340px;height:92px;z-index:50}}
#tdots{{display:flex;gap:8px;height:58px}}
#tlab span{{display:block;position:absolute;left:0;right:0;opacity:0}}#tlab span#l0{{opacity:1}}
#tlab{{position:relative;height:30px;margin-top:6px;background:{NAVY};color:{CREAM};font:700 20px Inter,sans-serif;text-align:center;border-radius:6px;padding:3px 0;letter-spacing:1px}}
#tdots div{{flex:1;line-height:58px;text-align:center;font:700 26px Bangers;letter-spacing:2px;color:#fff;border-radius:8px;opacity:.45;border:3px solid {NAVY}}}
'''
html=f'''<!doctype html><html><head><meta charset="utf-8"><title>test40</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{END}" data-width="1920" data-height="1080">
{chr(10).join(shots)}
<div id="badge" class="clip" data-start="0" data-duration="{END}" data-track-index="2">Info as of December 2026 · check GOV.UK</div>
<div id="tracker" class="clip" data-start="{WG0:.2f}" data-duration="{round(END-WG0,2)}" data-track-index="3"><div id="tdots"><div id="trB" style="background:{BLUE}">BLUE</div><div id="trG" style="background:{TEAL}">GREEN</div><div id="trR" style="background:{RED}">RED</div></div><div id="tlab"><span id="l0">FIND YOUR GROUP</span><span id="l1">EU / EEA</span><span id="l2">DESIGNATED COUNTRY</span><span id="l3">EVERYONE ELSE</span></div></div>
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
document.querySelectorAll('.shot').forEach(s=>{{
  const t0=parseFloat(s.dataset.start),d=parseFloat(s.dataset.duration);
  s.querySelectorAll('.pw').forEach((p,i)=>{{const a=t0+(parseFloat(p.dataset.at)>t0?parseFloat(p.dataset.at)-t0:0);
    tl.fromTo(p,{{scale:.9,y:30,opacity:1}},{{scale:1,y:0,opacity:1,duration:.3,ease:'back.out(1.6)'}},a+0.02*i);
    const im=p.querySelector('img');gsap.set(im,{{transformOrigin:im.dataset.or||'50% 50%'}});tl.fromTo(im,{{scale:1}},{{scale:parseFloat(im.dataset.kb||1.06),duration:d,ease:'none'}},t0);}});
  s.querySelectorAll('.pop,.blk').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=at>t0?at:t0;
    tl.fromTo(p,{{scale:.85,opacity:1}},{{scale:1,opacity:1,duration:.28,ease:'back.out(1.8)'}},a);}});
  s.querySelectorAll('.rs').forEach(p=>{{const at=parseFloat(p.dataset.at);const a=Math.max(at,t0);
    tl.fromTo(p.querySelectorAll('.rl'),{{scale:1.9,opacity:0,y:-30}},{{scale:1,opacity:1,y:0,duration:.16,ease:'power3.out',stagger:parseFloat(p.dataset.stag)}},a);}});
}});
{TRK}
tl.fromTo('#tracker',{{y:-120}},{{y:0,duration:.3,ease:'back.out(1.5)'}},{WG0:.2f});
window.__timelines['main']=tl;
</script></body></html>'''
open("index.html","w").write(html)
print(len(shots),"shots",END)
