# pictures for the page: best copy of each photo (sharp one first), 1100 px, plus small repairs (a beer advert is blurred).  python3 pics.py
import glob,os
from PIL import Image,ImageFilter
D='/home/user/lostclubs/pics/';O='/home/user/lostclubs/full/page/pics/'
BL={'gretnafinal':[(0,.23,.60,.345),(0,.33,.09,.48),(.77,.29,1,.41)],'gigg':[(.48,.42,.80,.47)]}
CR={'fcainter':(0,.24,1,.84),'worldcup1888':(0,.04,1,.86),'facup1896':(0,.1,1,.92)}   # crop: left, top, right, bottom
for f in sorted(glob.glob(D+'d/*.jpg')+glob.glob(D+'big/d/*.jpg')):
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGB')
    if '/big/' not in f and os.path.exists(D+'big/d/'+n+'.jpg'): continue
    for x0,y0,x1,y1 in BL.get(n,[]):
        b=tuple(round(v) for v in(x0*im.width,y0*im.height,x1*im.width,y1*im.height));im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(im.width/60)),b)
    if n in CR: x0,y0,x1,y1=CR[n];im=im.crop((round(x0*im.width),round(y0*im.height),round(x1*im.width),round(y1*im.height)))
    q=1100/max(im.size)
    if q>1: im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS)
    im.save(O+n+'.jpg',quality=90)
print(len(os.listdir(O)))
