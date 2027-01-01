# raw/KEY.jpg -> full/page/pics/KEY.jpg (only the pictures that film.js uses). CROP = part of the picture that is used (0..1)
import re,os,sys
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None;H='/home/user/ars/';O=H+'full/page/pics/'
CROP={'n_ca':(.05,.04,.95,.9),'n_g1':(0,.06,.9,1),'n_g2':(.1,.05,1,.95),'n_g3':(0,0,.94,1),'n_g4':(0,0,1,.86),'n_g5':(0,0,1,.94),'n_k1':(.04,.06,1,.86),'n_k2':(.1,.05,1,.95),'n_k3':(0,.04,1,.97),'n_s3':(.14,.03,1,1),'n_s2':(.03,.03,1,1)}
F=open('/home/user/alfie-video-kit/projects/football/arsenal/engine/film.js').read();K=sorted(set(re.findall(r"'((?:[abpnx]_)\w+)'",F)));miss=[]
for k in K:
    p=H+f'raw/{k}.jpg';o=O+k+'.jpg'
    if not os.path.exists(p): miss.append(k);continue
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p) and len(sys.argv)<2: continue
    I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    if k in CROP: a,b,c,d=CROP[k];I=I.crop((int(a*I.width),int(b*I.height),int(c*I.width),int(d*I.height)))
    m=2100
    if max(I.size)>m*1.2: s=m/I.width if I.width>I.height else 1500/I.width;I=I.resize((round(I.width*s),round(I.height*s)),Image.LANCZOS)
    I.save(o,quality=91)
print(len(K),'pictures, missing:',*miss)
