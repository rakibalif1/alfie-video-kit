# raw photos -> full/page/pics + pics.js (P, V, POOL). run in /home/user/broke with cbvenv
import os,re,json
from PIL import Image,ImageOps,ImageFilter,ImageEnhance
H='/home/user/';B=H+'broke/';O=B+'full/page/pics/';os.makedirs(O,exist_ok=True)
OLD=dict(mun=[39,17,23,13,11,2,33,24,19,12,43],mci=[10,11,17,0,14,26,31,42,41,32,3],ars=[1,0,16,23,43,46,47,18,39,31,33,12,35,37,28],tot=[14,3,4,12,0,10,15,1,16],cry=[2,0,3,14,17,19,1,18],ips=[0,4,15,16,10,5,3],cov=[0,4,8,12,13,3,1,2],avl=[2,13,1,5,6,8,9,10,11],che=[31,14,15,16,17,32,36,37,38,42,34,35,23,24,30],nfo=[1,3,2,0])
PL=json.load(open(B+'pool.json'));src={}
for f in sorted(os.listdir(B+'raw')):
    if f.endswith('.jpg'):src[f[:-4]]=(B+'raw/'+f,None)
for c,I in OLD.items():
    for i in I:src[f'x{c}{i}']=(H+PL[c][i][0],None)
S=H+'alfie-video-kit/projects/studio_kit/photos/'
for f in os.listdir(S):
    if f.startswith('bk_') and f.endswith('.jpg'):src[f[:-4]]=(S+f,None)
# other cut of the same picture: NEW=OLD:x0,y0,x1,y1
for l in open(os.path.dirname(os.path.abspath(__file__))+'/crops.txt'):
    m=re.match(r'(\w+)=(\w+):([\d.,]+)',l)
    if m and m[2] in src:src[m[1]]=(src[m[2]][0],[float(x) for x in m[3].split(',')])
PD={a:[float(v) for v in b.split(',')] for a,b in (l.split() for l in open(os.path.dirname(os.path.abspath(__file__))+'/pads.txt') if l.strip())}
def pad(I,a,b):  # big face in a tall photo: the whole head on a soft wide background
    I=I.crop((0,int(a*I.height),I.width,int(b*I.height)));I=I.resize((round(1080*I.width/I.height),1080),Image.LANCZOS);r=1920/I.width;B=I.resize((1920,round(1080*r))).crop((0,round(540*r-540),1920,round(540*r-540)+1080)).filter(ImageFilter.GaussianBlur(38));B=ImageEnhance.Brightness(B).enhance(.55);M=Image.new('L',I.size,0);M.paste(255,(45,0,I.width-45,1080));B.paste(I,((1920-I.width)//2,0),M.filter(ImageFilter.GaussianBlur(20)));return B
bad=set(open(os.path.dirname(os.path.abspath(__file__))+'/bad.txt').read().split());VW=dict(l.split() for l in open(os.path.dirname(os.path.abspath(__file__))+'/views.txt') if l.strip())
P={};V={};PO={}
for k,(p,box) in src.items():
    if k in bad:continue
    o=O+k+'.jpg'
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
        I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
        if box:I=I.crop((int(box[0]*I.width),int(box[1]*I.height),int(box[2]*I.width),int(box[3]*I.height)))
        if k in PD:pad(I,*PD[k]).save(o,quality=90);I=Image.open(o)
        else:w=min(2000,max(1600 if I.width/I.height>1.2 else 1300,I.width));I=I.resize((w,round(w*I.height/I.width)),Image.LANCZOS);I.save(o,quality=88)
    else:I=Image.open(o)
    a=I.width/I.height;P[k]=k;v=[float(x) for x in VW[k].split(',')] if k in VW else ([.5,.27,1] if a<.95 else [.5,.4,1]);V[k]=[v,v]
    m=re.match(r'x?([a-z]{2}[a-z2])\d',k)
    if m and not k.startswith(('bk','r_','o_')):PO.setdefault({'bo2':'bou','br2':'bre','su2':'sun','le2':'lee','ne2':'new','fu2':'ful','ev2':'eve'}.get(m[1],m[1]),[]).append(k)
for c in PO:PO[c].sort(key=lambda k:(hash(k)*0+sum(map(ord,k))*7919%101))
PO['x']=[k for k in P if k.startswith('bk_')]
open(B+'full/page/pics.js','w').write('const P='+json.dumps(P)+',V='+json.dumps(V)+',POOL='+json.dumps(PO)+';');print(len(P),{c:len(v) for c,v in PO.items()})
