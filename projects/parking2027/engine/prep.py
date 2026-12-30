# raw/* + museum finds -> page/pic/KEY.jpg (max 1700 px, light contrast fix) + page/pics.js
import glob,os,json
from PIL import Image,ImageOps
from concurrent.futures import ProcessPoolExecutor as PP
Image.MAX_IMAGE_PIXELS=None
CROP=json.load(open('crop.json')) if os.path.exists('crop.json') else {}
def f(p):
    k=os.path.splitext(os.path.basename(p))[0];k=('m_'+k) if '/find/' in p else k;o='page/pic/%s.jpg'%k
    src=max(os.path.getmtime(p),os.path.getmtime('crop.json') if k in CROP else 0)
    if not os.path.exists(o) or os.path.getmtime(o)<src:
        try:im=ImageOps.exif_transpose(Image.open(p))
        except Exception as e:return k,None
        if im.mode in('RGBA','LA','P'):im=im.convert('RGBA');b=Image.new('RGBA',im.size,'#e9e3d5');b.alpha_composite(im);im=b
        im=im.convert('RGB')
        if k in CROP:c=CROP[k];im=im.crop([int(c[0]*im.width),int(c[1]*im.height),int(c[2]*im.width),int(c[3]*im.height)])
        im.thumbnail((1700,1700),Image.LANCZOS)
        if k[:2]!='f_':im=ImageOps.autocontrast(im,cutoff=.4,preserve_tone=True)
        im.save(o,quality=93)
    return k,Image.open(o).size
os.makedirs('page/pic',exist_ok=True);P=glob.glob('raw/*')+glob.glob('../find/d/*.jpg')
with PP(2) as e:R=dict(e.map(f,P))
print('bad',[k for k in R if not R[k]]);R={k:v for k,v in R.items() if v};open('page/pics.js','w').write('window.PICS='+json.dumps(R));print(len(R))
