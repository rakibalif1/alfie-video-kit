# pictures of film2: old crops (sNNxN from version 1), club players (face in the upper half, above the name card), CC0 stock hf_*, three stadiums. -> /home/user/court/full/page/pics + pics.js + ../credits
import re,os,json,shutil
from PIL import Image,ImageFilter,ImageOps
B='/home/user/';O=B+'court/full/page/pics/';R='/home/user/alfie-video-kit/projects/football/trial/';K='/home/user/alfie-video-kit/projects/studio_kit/photos/'
FC={'trn_ars3':(.46,.13,.18),'trn_new1':(.36,.33,.5),'trn_ips2':(.51,.13,.13),'mo_cov1':(.48,.24,.27),'trn_ful3':(.5,.2,.27),'ms_14b':(.45,.25,.27),'mo_che2':(.61,.17,.15),'mo_ars1':(.49,.17,.27),'trn_tot1':(.54,.24,.25),'mo_mun3':(.52,.16,.24)}
ALT={'h_ars':'ars3','h_tot':'tot_1','h_mun':'mun_1'};VW={'hf_sad':(.5,.35,1),'hf_glasses':(.5,.35,1),'hf_letter':(.5,.6,1),'trn_ful1':(.5,.8,1),'trn_liv3':(.5,.1,1),'trn_bou2':(.2,.5,1.2)}
old=eval(re.search(r'V=new Proxy\((\{.*?\}),\{get',open(B+'trial/full/page/pics.js').read())[1])
def face(I,q):
    w,h=I.size;cx,cy,f=q;fh=f*h;hb=min(fh/.4,w*9/16)
    if fh/hb>.52: hb=fh/.52
    wb=hb*16/9;x0=cx*w-wb/2;y0=cy*h-hb*max(.25,fh/hb/2+.03)
    if wb<=w: x0=min(max(x0,0),w-wb)
    x0,y0,x1,y1=map(round,(x0,y0,x0+wb,y0+hb));C=I.crop((max(0,x0),max(0,y0),min(w,x1),min(h,y1)))
    if x0>=0 and y0>=0 and x1<=w: return C.resize((1920,1080),Image.LANCZOS)
    N=I.crop((max(0,x0),max(0,y0),min(w,x1),max(0,y0)+max(8,(y1-y0)//10))).resize((x1-x0,y1-y0)).filter(ImageFilter.GaussianBlur(60));M=Image.new('L',C.size,255);e=max(6,(x1-x0)//25);px=M.load();top=y0<0;le=x0<0;ri=x1>w
    for y in range(C.height):
        for x in list(range(e))+list(range(C.width-e,C.width)) if y>=e else range(C.width):
            d=min(y if top else e,x if le else e,C.width-1-x if ri else e,e);px[x,y]=int(255*d/e)
    N.paste(C,(max(0,-x0),max(0,-y0)),M);return N.resize((1920,1080),Image.LANCZOS)
F=open(R+'engine/film2.js').read();keys=[k for k in dict.fromkeys(re.findall(r"\b(?:hf_[a-z]+|h_[a-z]+|trn_\w+|m[ops]_\w+|s\d\d[a-h]\d)\b",F))]
V={};miss=[]
for k in keys:
    if k[0]=='s': shutil.copy(B+f'trial/full/page/pics/{k}.jpg',O);V[k]=old.get(k,[[.5,.5,1],[.5,.5,1.07]]);continue
    p=next((q for q in [K+k+'.jpg']+[B+d+'/raw/'+ALT.get(k,k)+'.jpg' for d in('post','houses','names')] if os.path.exists(q)),None)
    if not p: miss.append(k);continue
    I=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    if k in FC: I=face(I,FC[k])
    elif I.width>2200 or I.width<1600: m=2200 if I.width>2200 else 1600;I=I.resize((m,round(m*I.height/I.width)),Image.LANCZOS)
    I.save(O+k+'.jpg',quality=90);a=VW.get(k,(.5,.5,1));V[k]=[[*a],[a[0],a[1],a[2]*1.07]]
P={k:k for k in V};open(O+'../pics.js','w').write('const P=new Proxy('+json.dumps(P)+',{get:(o,k)=>o[k]||k}),V=new Proxy('+json.dumps(V)+',{get:(o,k)=>o[k]||[[.5,.5,1],[.5,.5,1.07]]});')
print(len(V),'pictures, missing:',miss)
