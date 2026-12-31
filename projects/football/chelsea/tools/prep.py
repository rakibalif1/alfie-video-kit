# raw/KEY.jpg -> full/page/pics/KEY.jpg (only the pictures that film.js uses). CROP = part of the picture that is used (0..1)
import re,os,sys
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None;H='/home/user/che/';O=H+'full/page/pics/'
CROP={'sup4':(0,.3,.7,.95)}
F=open('/home/user/alfie-video-kit/projects/football/chelsea/engine/film.js').read();A={l.split('|')[0].strip() for f in('want.txt','cccredits.txt') for l in open(H+f)}|{q[:-4] for q in os.listdir(H+'raw') if q[0]=='x'};K=sorted(set(re.findall(r"\w+",F))&A);miss=[]
for k in K:
    p=H+f'raw/{k}.jpg';o=O+k+'.jpg'
    if not os.path.exists(p): miss.append(k);continue
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p) and len(sys.argv)<2: continue
    I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    if k in CROP: a,b,c,d=CROP[k];I=I.crop((int(a*I.width),int(b*I.height),int(c*I.width),int(d*I.height)))
    m=2100
    if max(I.size)>m*1.2: s=m/I.width if I.width>I.height else 1500/I.width;I=I.resize((round(I.width*s),round(I.height*s)),Image.LANCZOS)
    I.save(o,quality=91)
import json
V=dict(l.split() for l in open(os.path.dirname(os.path.abspath(__file__))+'/views.txt') if l.strip())
open(H+'full/page/pics.js','w').write('const SZ='+json.dumps({k:Image.open(O+k+'.jpg').size for k in K if os.path.exists(O+k+'.jpg')})+',VW='+json.dumps({k:[float(x) for x in v.split(',')] for k,v in V.items()})+';')
print(len(K),'pictures, missing:',*miss)
