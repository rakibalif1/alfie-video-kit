# clean cel-shaded layers (2x supersampled, 2-3 tone steps, no blur-blobs). Own code, seeded.
import numpy as np, json
from PIL import Image, ImageDraw, ImageFilter
W,H=1500,850;S=2
def band_sky(stops,steps=7):
    # stepped gradient (cel bands) so the sky reads as painted tone steps
    y=np.linspace(0,1,H)[:,None];st=np.floor(y*steps)/(steps-1);st=np.clip(st,0,1)
    out=np.zeros((H,W,3))
    for c in range(3):out[:,:,c]=np.interp(st[:,0],[s[0] for s in stops],[s[1][c] for s in stops])[:,None]
    return Image.fromarray(out.astype('uint8')).convert('RGBA')
def cloud(d,cx,cy,sc,base,lit,shade):
    # union of circles: 3 tones (shade belly, base, lit rim)
    parts=[(-1.2,.15,.7),(-.5,-.15,1.0),(.3,-.3,1.15),(1.1,-.05,.9),(1.8,.18,.65),(.2,.25,.95)]
    for col,dy,dx in ((shade,.16,0),(base,0,0),(lit,-.07,.04)):
        sh=1.0 if col!=lit else .86
        for px,py,r in parts:
            R=r*sc*40*sh;x=cx+px*sc*40+dx*sc*40;y=cy+py*sc*40+dy*sc*40
            d.ellipse([(x-R)*S,(y-R*.8)*S,(x+R)*S,(y+R*.8)*S],fill=col)
        if col==base: d.rectangle([(cx-2.2*sc*40)*S,(cy+.35*sc*40)*S,(cx+3*sc*40)*S,(cy+1.6*sc*40)*S],fill=(0,0,0,0)) if False else None
def sky(theme):
    P={'gold':dict(stops=[(0,(92,150,214)),(.5,(168,196,226)),(1,(255,214,170))],cb=(255,244,232,255),cl=(255,255,255,255),cs=(238,196,190,255),sun=(255,232,170)),
       'dusk':dict(stops=[(0,(24,34,76)),(.55,(70,66,128)),(1,(176,110,128))],cb=(104,96,160,255),cl=(168,140,190,255),cs=(66,64,120,255),sun=(255,190,130))}[theme]
    img=band_sky(P['stops']);big=img.resize((W*S,H*S),Image.NEAREST);d=ImageDraw.Draw(big,'RGBA')
    sx,sy=1020,360
    for r,a in ((170,34),(120,50),(86,80)):d.ellipse([(sx-r)*S,(sy-r)*S,(sx+r)*S,(sy+r)*S],fill=P['sun']+(a,))
    d.ellipse([(sx-44)*S,(sy-44)*S,(sx+44)*S,(sy+44)*S],fill=P['sun']+(255,))
    for cx,cy,sc in ((260,170,2.1),(760,110,1.6),(1250,200,2.3),(520,330,1.2),(1380,70,1.2)):cloud(d,cx,cy,sc,P['cb'],P['cl'],P['cs'])
    return big.resize((W,H),Image.LANCZOS).convert('RGB')
def roofs(theme,seed,y0,hmin,hmax,tones,windows=False,sw=(90,170),spire=None):
    rng=np.random.default_rng(seed);big=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(big);win=[]
    wall,side,roof,chim=tones;x=-30
    while x<W:
        w=int(rng.integers(*sw));h=int(rng.integers(hmin,hmax));y=y0-h;rh=int(w*.32)
        d.rectangle([x*S,y*S,(x+w)*S,H*S],fill=wall)
        d.rectangle([(x+w-int(w*.22))*S,y*S,(x+w)*S,H*S],fill=side)          # shade step
        d.polygon([((x-5)*S,y*S),((x+w//2)*S,(y-rh)*S),((x+w+5)*S,y*S)],fill=roof)
        d.polygon([((x+w//2)*S,(y-rh)*S),((x+w+5)*S,y*S),((x+w//2+6)*S,y*S)],fill=side)
        cxp=x+int(w*(.2+.45*rng.integers(0,2)));d.rectangle([cxp*S,(y-rh-14)*S,(cxp+12)*S,(y-rh*.45)*S],fill=chim)
        if windows:
            for i in range(2):
                for j in range(int((h-30)//44)):
                    wx=x+16+i*(w//2-4);wy=y+18+j*44
                    d.rectangle([wx*S,wy*S,(wx+20)*S,(wy+26)*S],fill=(30,34,66,255))
                    if rng.random()<.3:win.append([wx,wy,20,26])
        x+=w-3
    if spire:
        sx,sy,sh=spire;d.polygon([(sx*S,(sy)*S),((sx+16)*S,(sy-sh)*S),((sx+32)*S,sy*S)],fill=tones[2]);d.rectangle([sx*S,sy*S,(sx+32)*S,H*S],fill=tones[0])
    return big.resize((W,H),Image.LANCZOS),win
out={}
for th in ('gold','dusk'):
    sky(th).save(f'assets/sky_{th}.jpg',quality=93)
    if th=='gold':
        far,_=roofs(th,11,H-250,70,150,((150,160,200,255),(132,142,186,255),(120,126,176,255),(116,122,170,255)),spire=(1190,H-300,230))
        near,win=roofs(th,12,H-110,110,200,((86,92,148,255),(66,72,124,255),(58,60,108,255),(50,54,98,255)),windows=True)
    else:
        far,_=roofs(th,13,H-250,70,150,((70,70,128,255),(58,58,112,255),(50,50,100,255),(46,46,94,255)),spire=(1190,H-300,230))
        near,win=roofs(th,14,H-110,110,200,((34,38,80,255),(26,30,66,255),(22,24,56,255),(18,20,48,255)),windows=True)
    far.save(f'assets/far_{th}.png');near.save(f'assets/near_{th}.png');out[th]=win
json.dump(out,open('assets/windows.json','w'))
# ground + lamp posts for the dusk street (clean shapes)
g=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(g)
d.rectangle([0,(H-120)*S,W*S,H*S],fill=(30,32,66,255));d.rectangle([0,(H-120)*S,W*S,(H-108)*S],fill=(58,56,104,255));d.rectangle([0,(H-60)*S,W*S,H*S],fill=(22,24,52,255))
for x in (150,560,950,1340):
    d.rectangle([x*S,(H-430)*S,(x+8)*S,(H-118)*S],fill=(14,16,36,255));d.rectangle([(x-6)*S,(H-122)*S,(x+14)*S,(H-112)*S],fill=(14,16,36,255))
    d.ellipse([(x-20)*S,(H-460)*S,(x+28)*S,(H-410)*S],fill=(255,226,150,255))
g.resize((W,H),Image.LANCZOS).save('assets/ground_dusk.png')
# bokeh discs (clean circles) for dusk
b=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(b);rng=np.random.default_rng(21)
for i in range(34):
    x=rng.uniform(0,W);y=rng.uniform(160,640);r=rng.uniform(16,46);c=[(255,196,120),(255,150,110),(255,226,160),(150,170,255)][i%4]
    d.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill=c+(70,),outline=c+(110,),width=3)
b.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.5)).save('assets/bokeh.png')
