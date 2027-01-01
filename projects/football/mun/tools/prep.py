# raw/KEY.jpg + pb/KEY.jpg -> full/page/pics (max 1920 wide) and ht_KEY.jpg (newspaper dots) for the front pages
import re,os,glob,numpy as np
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None
J=open('/home/user/alfie-video-kit/projects/football/mun/engine/film.js').read();FP=set(re.findall(r"p:'(\w+)'",J));O='full/page/pics/'
CROP=dict(muajax1=(.0,.05,1,1),headd=(.02,.02,.97,1),lineup=(.05,.06,.86,.94),mug=(0,0,1,.95),dive1=(0,.06,1,1),mufey=(0,.09,1,1),umbphoto=(0,.12,1,1),lifebelt=(0,.05,1,1),wetkeep=(0,.14,1,1),flood=(.02,.02,.98,1),muold=(.09,.1,.93,.9),crowd36=(0,.05,1,.95),nerves=(0,.06,1,1),climber=(.06,.06,.94,.94),climber2=(.06,.06,.94,.94),xmtree=(0,.05,1,1),xmkids=(.03,.05,.97,1),swstand=(0,0,.96,.93),snow1=(.03,.03,1,.97),snow3=(.02,.02,.98,.97),elink=(0,.06,.96,.95),sadkeep=(.01,.06,.95,.97),window=(.02,.02,.98,.98),newsman=(.01,.01,.99,.99),umbgirls=(.02,.02,.97,.97),newsprint=(.04,.03,.96,.97))
src={}
for d in('raw','own'):
    for f in glob.glob(d+'/*.jpg'): src[os.path.basename(f)[:-4]]=f
for k,f in src.items():
    o=O+k+'.jpg'
    if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(f) and (k not in FP or os.path.exists(O+'ht_'+k+'.jpg')): continue
    try:I=ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    except Exception as e: print('BAD',k,e);continue
    if k in CROP:
        a=CROP[k];I=I.crop((round(a[0]*I.width),round(a[1]*I.height),round(a[2]*I.width),round(a[3]*I.height)))
    if I.width>2200: I=I.resize((2200,round(2200*I.height/I.width)),Image.LANCZOS)
    if I.width<1500: I=I.resize((1600,round(1600*I.height/I.width)),Image.LANCZOS)
    I.save(o,quality=90)
    if k in FP:
        g=ImageOps.autocontrast(ImageOps.grayscale(I),cutoff=1);W=1700;H=round(W*I.height/I.width);a=np.asarray(g.resize((W,H)),float)/255;a=np.clip((a-.5)*1.15+.56,0,1);y,x=np.mgrid[0:H,0:W];c=np.cos(.785);s=np.sin(.785);q=2*np.pi/8.5;u=(x*c+y*s)*q;v=(-x*s+y*c)*q;m=np.clip((a-((np.cos(u)+np.cos(v))/4+.5))*4+.5,0,1)[...,None]
        Image.fromarray((np.array([28,25,23])*(1-m)+np.array([232,224,205])*m).astype('uint8')).save(O+'ht_'+k+'.jpg',quality=88)
    print('new',k,I.size)
