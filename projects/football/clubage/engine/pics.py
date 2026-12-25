"""raw pictures -> page/pics/*.jpg (cropped, cleaned, max 1500 px).  python3 pics.py   (run again any time new files arrive)"""
import os
from PIL import Image,ImageOps
R='/home/user/clubage/';P=R+'pics/d/';I=R+'ia/';O=R+'full/page/pics/'
# name: (file, crop box in source pixels or None, rotate, scale factor of the box)
B={'stbernard':(I+'illustratedbooko00shawrich/d81.jpg',(29,39,414,546),0,4.227),'cycleclub':(I+'cyclingc00alberich/c111.jpg',(18,16,427,276),0,3.565),
'rugbyscrum':(I+'shearman/x/s-333.jpg',(24,189,337,408),0,4.888),'corner':(I+'shearman/x/s-371.jpg',(12,60,354,560),-90,4.888),'heading':(I+'shearman/x/s-383.jpg',(9,180,344,448),0,4.888),'shot':(I+'shearman/x/s-381.jpg',(20,175,335,441),0,4.888),'goalmouth':(I+'shearman/x/s-393.jpg',(21,150,331,437),0,4.888),
'smoky':(I+'cu31924052531781/m30.jpg',(62,173,316,326),0,6.04),'rowing':(I+'boatingb00woodrich/b47.jpg',(52,26,342,214),0,4.65),'brighton':(I+'pictorialdescrip00unse/t71.jpg',(20,16,348,190),0,4.18),'bournemouth':(I+'pictorialdescrip00war/w125.jpg',(74,24,608,310),0,2.857),'cricket':(I+'cricketc00steerich/k411.jpg',(44,14,596,354),0,2.766),'mill':(I+'cu31924052531781/m26.jpg',(45,34,335,238),0,7.93)}
W={'sund1884':(0,0,500,374),'liverpool1892':(0,0,1280,612),'singerad':(0,0,1280,1900),'united1905':(160,200,1760,1240),'newton1892':None,'palace1905':None,'clintonplaque':None,'hotspur':(250,300,1700,2000)}
S=R+'pics/s/d/'
for f in os.listdir(S):
    if not os.path.exists(P+f): B.setdefault(f[:-4],(S+f,W.get(f[:-4]),0,1))
for f in os.listdir(P):
    n=f[:-4]
    if n in('cottage','county1862'): continue
    B.setdefault(n,(P+f,W.get(n),0,1))
os.makedirs(O,exist_ok=True);k=0
for n,(f,b,r,s) in B.items():
    o=O+n+'.jpg'
    if not os.path.exists(f) or (os.path.exists(o) and os.path.getmtime(o)>max(os.path.getmtime(f),os.path.getmtime(__file__))): continue
    im=Image.open(f).convert('RGB')
    if b: im=im.crop([int(q*s) for q in b])
    if r: im=im.rotate(r,expand=True)
    if I in f:
        im=ImageOps.autocontrast(im.convert('L'),cutoff=(1,4));im=ImageOps.colorize(im,'#1c1712','#fbf2dc','#8d8272')
    if max(im.size)>1500: im.thumbnail((1500,1500),Image.LANCZOS)
    elif max(im.size)<900: q=1100/max(im.size);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS)
    im.save(o,quality=90);k+=1
print(k,'new,',len(os.listdir(O)),'ready')
