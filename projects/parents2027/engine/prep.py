# raw/* + museum finds -> page/pic/KEY.jpg (max 1700 px, light contrast fix) + page/pics.js
import glob,os,json
from PIL import Image,ImageOps,ImageFilter
from concurrent.futures import ProcessPoolExecutor as PP
Image.MAX_IMAGE_PIXELS=None
CROP=json.load(open('crop.json')) if os.path.exists('crop.json') else {}
PL=json.load(open('plates.json')) if os.path.exists('plates.json') else {};EX=json.load(open('blur.json')) if os.path.exists('blur.json') else {}
def hide(im,b):
    W,H=im.size;mx=(b[2]-b[0])*W*.09+2;my=(b[3]-b[1])*H*.14+2;q=[max(0,int(b[0]*W-mx)),max(0,int(b[1]*H-my)),min(W,int(b[2]*W+mx)),min(H,int(b[3]*H+my))]
    c=im.crop(q);w,h=c.size
    if w<4 or h<4:return
    c=c.resize((max(1,w//max(4,h//2)),2),Image.BOX).resize((w,h),Image.BICUBIC);im.paste(c.filter(ImageFilter.GaussianBlur(max(1,h/8))),q[:2])
def f(p):
    k=os.path.splitext(os.path.basename(p))[0];k=('m_'+k) if '/find/' in p else k;o='page/pic/%s.jpg'%k
    src=max(os.path.getmtime(p),os.path.getmtime('crop.json') if k in CROP else 0)
    if not os.path.exists(o) or os.path.getmtime(o)<src:
        try:im=ImageOps.exif_transpose(Image.open(p))
        except Exception as e:return k,None
        if im.mode in('RGBA','LA','P'):im=im.convert('RGBA');b=Image.new('RGBA',im.size,'#e9e3d5');b.alpha_composite(im);im=b
        im=im.convert('RGB')
        for b in PL.get(k,[])*(k[:2] not in('n_','x_','dc','pp'))+EX.get(k,[]):hide(im,b)
        if k in CROP:c=CROP[k];im=im.crop([int(c[0]*im.width),int(c[1]*im.height),int(c[2]*im.width),int(c[3]*im.height)])
        im.thumbnail((1700,1700),Image.LANCZOS)
        if k[:2]!='f_':im=ImageOps.autocontrast(im,cutoff=.4,preserve_tone=True)
        im.save(o,quality=93)
    return k,Image.open(o).size
os.makedirs('page/pic',exist_ok=True);P=glob.glob('raw/*')+glob.glob('../find/d/*.jpg')
with PP(4) as e:R=dict(e.map(f,P))
print('bad',[k for k in R if not R[k]]);R={k:v for k,v in R.items() if v};open('page/pics.js','w').write('window.PICS='+json.dumps(R));print(len(R))
