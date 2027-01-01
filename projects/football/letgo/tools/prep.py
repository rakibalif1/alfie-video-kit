# raw photos -> full/page/pics + pics.js (P, V, POOL). run in /home/user/go with cbvenv
import os,re,json
from PIL import Image,ImageOps,ImageFilter,ImageEnhance
H='/home/user/';B=H+'go/';O=B+'full/page/pics/';os.makedirs(O,exist_ok=True)
src={}
for f in sorted(os.listdir(B+'raw')):
    if f.endswith('.jpg'):src[f[:-4]]=(B+'raw/'+f,None)
# other cut of the same picture: NEW=OLD:x0,y0,x1,y1
for l in open(os.path.dirname(os.path.abspath(__file__))+'/crops.txt'):
    m=re.match(r'(\w+)=(\w+):([\d.,]+)',l)
    if m and m[2] in src:src[m[1]]=(src[m[2]][0],[float(x) for x in m[3].split(',')])
PD={a:[float(v) for v in b.split(',')] for a,b in (l.split() for l in open(os.path.dirname(os.path.abspath(__file__))+'/pads.txt') if l.strip())}
def pad(I,a,b):  # big face in a tall photo: the whole head on a soft wide background
    if b>1:  # room under the chin for a card: the rest is a soft copy
        J=I.crop((0,int(a*I.height),I.width,I.height));s=1080/((b-a)*I.height);J=J.resize((round(J.width*s),round(J.height*s)),Image.LANCZOS);B=ImageEnhance.Brightness(I.resize((1920,round(I.height*1920/I.width))).crop((0,0,1920,1080)).filter(ImageFilter.GaussianBlur(38))).enhance(.5);M=Image.new('L',J.size,0);M.paste(255,(40,0,J.width-40,J.height-60));B.paste(J,((1920-J.width)//2,0),M.filter(ImageFilter.GaussianBlur(22)));return B
    I=I.crop((0,int(a*I.height),I.width,int(b*I.height)));I=I.resize((round(1080*I.width/I.height),1080),Image.LANCZOS);r=1920/I.width;B=I.resize((1920,round(1080*r))).crop((0,round(540*r-540),1920,round(540*r-540)+1080)).filter(ImageFilter.GaussianBlur(38));B=ImageEnhance.Brightness(B).enhance(.55);M=Image.new('L',I.size,0);M.paste(255,(45,0,I.width-45,1080));B.paste(I,((1920-I.width)//2,0),M.filter(ImageFilter.GaussianBlur(20)));return B
bad=set(open(os.path.dirname(os.path.abspath(__file__))+'/bad.txt').read().split());VW=dict(l.split() for l in open(os.path.dirname(os.path.abspath(__file__))+'/views.txt') if l.strip())
P={};V={};PO={};NM=json.load(open(B+'names.json'))
for k,(p,box) in src.items():
    if k in bad:continue
    if min(Image.open(p).size)<260 or Image.open(p).width<480:print('small',k);continue
    o=O+k+'.jpg'
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
        I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
        if box:I=I.crop((int(box[0]*I.width),int(box[1]*I.height),int(box[2]*I.width),int(box[3]*I.height)))
        if k in NM and k not in PD and I.width/I.height<1.2:PD[k]=[0,min(1,1.25*I.width/I.height)]
        if I.width<700 and k not in PD:  # small picture: a print on its own soft background
            J=ImageEnhance.Brightness(I.resize((1920,round(I.height*1920/I.width))).crop((0,0,1920,1080)).filter(ImageFilter.GaussianBlur(40))).enhance(.45);z=min(820/I.height,1500/I.width);K=ImageOps.expand(I.resize((round(I.width*z),round(I.height*z)),Image.LANCZOS),12,'#fbf7ec');J.paste(K,((1920-K.width)//2,40));J.save(o,quality=90);I=J
        elif k in PD:pad(I,*PD[k]).save(o,quality=90);I=Image.open(o)
        else:w=min(2000,max(1600 if I.width/I.height>1.2 else 1300,I.width));I=I.resize((w,round(w*I.height/I.width)),Image.LANCZOS);I.save(o,quality=88)
    else:I=Image.open(o)
    a=I.width/I.height;P[k]=k;v=[float(x) for x in VW[k].split(',')] if k in VW else ([.5,.27,1] if a<.95 else [.5,.4,1]);V[k]=[v,v]
    m=re.match(r'([a-z]{3})\d',k)
    if m and not k.startswith(('bk_','kee')):PO.setdefault({'bo2':'bou','br2':'bre','su2':'sun','le2':'lee','ne2':'new','fu2':'ful','ev2':'eve'}.get(m[1],m[1]),[]).append(k)
for c in PO:PO[c].sort(key=lambda k:(hash(k)*0+sum(map(ord,k))*7919%101))
AL=dict(gen='ots trc uni fan man')
for a,b in AL.items():
    L=[PO.get(c,[]) for c in b.split()];n=max(map(len,L));PO[a]=[l[i] for i in range(n) for l in L if i<len(l)]  # one pool per pair, brothers in turn
PO['x']=[]  # stock pictures only where film.js names them
open(B+'full/page/pics.js','w').write('window.NAMES='+open(B+'names.json').read()+';const P='+json.dumps(P)+',V='+json.dumps(V)+',POOL='+json.dumps(PO)+';');print(len(P),{c:len(v) for c,v in PO.items()})
