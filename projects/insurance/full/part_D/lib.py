import random, json
R=random.Random(7)
NAVY,CREAM,SAF,BLUE,TEAL,RED,MIST="#14213D","#F4EDE1","#F2A541","#3A6EA5","#2A9D8F","#D1495B","#E8E6E1"
DUR=45.0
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
    for k in range(n): o+=f'<div class="tk pop" data-at="{at+0.25*k:.2f}" style="left:{x}px;top:{y+k*125}px"><i style="background:{col}">{sym}</i><span>{labs[k]}</span></div>'
    return o
