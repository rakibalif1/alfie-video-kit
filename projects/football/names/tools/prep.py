# pics.txt: KEY | source file | ax,ay,az | bx,by,bz | box x0,y0,x1,y1 (part of the picture that is used)  -> full/page/pics/KEY.jpg + pics.js (P,V).  then the engine uses P.KEY, ...V.KEY
import os,re,json
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=None
H='/home/user/names/';R='/home/user/alfie-video-kit/projects/football/names/';O=H+'full/page/pics/';os.makedirs(O,exist_ok=True)
need=sorted(set(re.findall(r'\bP\.(\w+)',open(R+'engine/film.js').read())));V={};P={};src={}
nums=lambda s:[float(x) for x in s.split(',')] if s.strip() else None
for l in open(R+'pics.txt'):
    if '|' not in l or l[0]=='#': continue
    q=[x.strip() for x in l.split('|')]+['']*4;k,f,a,b,box=q[:5];p=next((H+d+f+'.jpg' for d in('raw/','pa/oa/d/') if os.path.exists(H+d+f+'.jpg')),None)
    if not p: continue
    if f in src: print('SAME PICTURE TWICE',k,src[f])
    src[f]=k;o=O+k+'.jpg';tagf=O+k+'.'+re.sub(r'[^\w]','_',f+box+('r90' if 'r90' in q else ''))
    P[k]=k;a=nums(a) or[.5,.5,1];b=nums(b) or[a[0],a[1],a[2]*1.07];V[k]=[a,b]
    if os.path.exists(tagf) and os.path.getmtime(o)>=os.path.getmtime(p): continue
    for z in os.listdir(O):
        if z.startswith(k+'.'): os.remove(O+z)
    I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    if nums(box): x=nums(box);I=I.crop((int(x[0]*I.width),int(x[1]*I.height),int(x[2]*I.width),int(x[3]*I.height)))
    if 'r90' in q: I=I.rotate(-90,expand=True)
    m=min(2200,I.width)if I.width>=1500 else 1600
    I=I.resize((m,round(m*I.height/I.width)),Image.LANCZOS);I.save(o,quality=90);open(tagf,'w');print('new',k,I.size)
open(H+'full/page/pics.js','w').write('const P=new Proxy('+json.dumps(P)+',{get:(o,k)=>o[k]||k}),V=new Proxy('+json.dumps(V)+',{get:(o,k)=>o[k]||[[.5,.5,1],[.5,.5,1.07]]});')
m=[k for k in need if k not in P];print(len(need)-len(m),'of',len(need),'ready. MISSING:',' '.join(m));x=[k for k in P if k not in need];x and print('not used:',x)
