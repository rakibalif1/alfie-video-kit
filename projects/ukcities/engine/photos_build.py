# gather the photos that arrived + kit photos -> page/ph and credits.json. Missing ones are left out (the 3D city shows instead).
import json,os,re,sys
from PIL import Image
P='/home/user/alfie-video-kit/projects/studio_kit/photos/';O='/home/user/cities/full/page/ph/';D='/home/user/cities/ph/d/'
A=json.load(open(D+'add.json'));K={}
for l in open(P+'CREDITS.txt'):
    v=[x.strip() for x in l.split('|')]
    if len(v)>=4:K[v[0]]=(v[3],v[2],v[1])
cl=lambda s:re.sub(r'\s*[:(].*$','',s).split(',')[0][:34]
KIT=dict(aberdeen='aberdeen_harbour',london='stpauls_night',oxford='oxf_shel',cambridge2='camb1',engine='jetengine',flatmates='friends_talk',familysofa='family_baby',football='football',feast='curry_bowls')
names=sys.argv[1:] or re.findall(r"\w+",open('/home/user/cities/ph/names').read());cr={};full={};miss=[]
for f in os.listdir(O): os.remove(O+f)
for n in names:
    if n=='terrace': Image.open('/home/user/cities/ph/street.png').convert('RGB').save(O+n+'.jpg',quality=92);continue
    if n!='aber2' and os.path.exists(D+n+'.jpg'): src=D+n+'.jpg';a=A[n];c=(a['by'],a['lic'],a['title'])
    elif n in KIT and os.path.exists(P+KIT[n]+'.jpg'): src=P+KIT[n]+'.jpg';c=K.get(KIT[n],('?','?','?'))
    else: miss.append(n);continue
    im=Image.open(src).convert('RGB');w,h=im.size;im.resize((1920,round(h*1920/w)),Image.LANCZOS).save(O+n+'.jpg',quality=88) if w/h<2.2 else im.save(O+n+'.jpg',quality=88)
    cr[n]=f'{cl(c[0])}, {c[1]}' if c[1]!='CC0' else f'{cl(c[0])}, CC0';full[n]=c
json.dump(cr,open('/home/user/cities/ph/credits.json','w'));json.dump(full,open('/home/user/cities/ph/full_credits.json','w'),indent=1)
print(len(cr),'photos; missing:',miss);print(cr)
