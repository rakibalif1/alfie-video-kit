# prep.py : d/*.jpg (+ kit photos) -> full/page/ph/NAME.jpg (cropped, max 2300) + d_NAME.jpg (depth) ; and page/meta.js (credits line per picture)
import os,sys,re,json,subprocess
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None
H='/home/user/newcomers/';P=H+'full/page/ph/';K='/home/user/alfie-video-kit/projects/studio_kit/'
use=list(dict.fromkeys(re.findall(r"i:'(\w+)'",open(H+'full/page/shots.js').read())))
CR=json.load(open(H+'ph/crop.json'))
KIT='oldcases2 waveblue stormcoast crowdsun citybusred arrivalswalk terminal darkwater olddoorhandle babyhand currybowl redspice pierpeople cobbles meadow aerialfields stationcrowd neistskye walesforest'.split();A={'flee1685':'w/flee1685.jpg','revocation':'w/revocation_big.jpg','regina1':'w/regina1_big.jpg','embank':'w/08580.tif','lbridge':'w/08569.tif','parl':'w/08560.tif','caesar':'w/caesar.jpg','stone1880':'w/stone1880.jpg'}
miss=[]
for n in use:
    src=K+f'photos/{n}.jpg' if n in KIT else H+'ph/'+A.get(n,f'd/{n}.jpg')
    if not os.path.exists(src): miss.append(n);continue
    o=P+n+'.jpg';tag=P+n+'.crop';c=CR.get(n);key=json.dumps(c)
    if os.path.exists(o) and os.path.exists(tag) and open(tag).read()==key: continue
    im=ImageOps.exif_transpose(Image.open(src)).convert('RGB');w,h=im.size
    if c: im=im.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h)))
    im.thumbnail((2300,2600));im.save(o,quality=90);open(tag,'w').write(key)
    if os.path.exists(P+f'd_{n}.jpg'): os.remove(P+f'd_{n}.jpg')
    print('prep',n,im.size)
print('MISSING',len(miss),' '.join(miss))
