# raw/KEY.jpg + pb/KEY.jpg -> full/page/pics (max 1920 wide) and ht_KEY.jpg (newspaper dots) for the front pages
import re,os,glob,numpy as np
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None
J=open('/home/user/alfie-video-kit/projects/football/lowest/engine/film.js').read();FP=set(re.findall(r"p:'(\w+)'",J));O='full/page/pics/'
src={}
for d in('pb','raw','own'):
    for f in glob.glob(d+'/*.jpg'): src[os.path.basename(f)[:-4]]=f
for k,f in src.items():
    o=O+k+'.jpg'
    if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(f) and (k not in FP or os.path.exists(O+'ht_'+k+'.jpg')): continue
    try:I=ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    except Exception as e: print('BAD',k,e);continue
    if I.width>2200: I=I.resize((2200,round(2200*I.height/I.width)),Image.LANCZOS)
    if I.width<1500: I=I.resize((1600,round(1600*I.height/I.width)),Image.LANCZOS)
    I.save(o,quality=90)
    if k in FP:
        g=ImageOps.autocontrast(ImageOps.grayscale(I),cutoff=1);W=1700;H=round(W*I.height/I.width);a=np.asarray(g.resize((W,H)),float)/255;a=np.clip((a-.5)*1.15+.56,0,1);y,x=np.mgrid[0:H,0:W];c=np.cos(.785);s=np.sin(.785);q=2*np.pi/8.5;u=(x*c+y*s)*q;v=(-x*s+y*c)*q;m=np.clip((a-((np.cos(u)+np.cos(v))/4+.5))*4+.5,0,1)[...,None]
        Image.fromarray((np.array([28,25,23])*(1-m)+np.array([232,224,205])*m).astype('uint8')).save(O+'ht_'+k+'.jpg',quality=88)
    print('new',k,I.size)
