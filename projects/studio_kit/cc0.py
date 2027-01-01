#!/usr/bin/env python3
"""Second photo finder, for when Wikimedia is busy: Negative Space (CC0, commercial use OK). StockSnap and ISO Republic refuse AI robots (checked 30 Dec 2026): left alone. Not UK-specific: check for foreign plugs, plates, signs.
 cc0.py find OUTDIR "key=words" ...   -> OUTDIR/key.jpg numbered sheets + cc0.json
 cc0.py keep OUTDIR key#n:newname ... -> photos/newname.jpg + credit (then depth.py newname)"""
import sys,os,json,re,io,time,urllib.parse,urllib.request
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image,ImageDraw,ImageOps
LIB=os.path.dirname(os.path.abspath(__file__))+'/photos'
def get(u,k=2):
    for i in range(k):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; studio-kit/1.0)'}),timeout=20).read()
        except Exception as e: err=e; time.sleep(2)
    raise err
def site(n,q):
    try:
        if n=='stocksnap':
            h=get('https://stocksnap.io/search/'+urllib.parse.quote(q.replace(' ','+'),safe='+')).decode('utf8','ignore')
            return [(x,x.replace('/280h/','/960w/'),'stocksnap.io') for x in dict.fromkeys(re.findall(r'https://cdn\.stocksnap\.io/img-thumbs/280h/[^"]+\.jpg',h))]
        d={'iso':'isorepublic.com','neg':'negativespace.co'}[n]
        h=get(f'https://{d}/?s='+urllib.parse.quote_plus(q)).decode('utf8','ignore')
        return [(x,re.sub(r'(-thumb-\d+)?-\d+x\d+(?=\.jpg)',r'\1',x),d) for x in dict.fromkeys(re.findall(rf'(?:data-src|src)="(https://{d}/wp-content/uploads/[^"]+\.jpg)"',h))]
    except Exception as e: print(n,q,repr(e)[:70]); return []
c,d=sys.argv[1:3];os.makedirs(d,exist_ok=True);jf=d+'/cc0.json';J=json.load(open(jf)) if os.path.exists(jf) else {}
if c=='find':
    def th(x):
        try: return ImageOps.fit(Image.open(io.BytesIO(get(x[0]))).convert('RGB'),(236,133))
        except Exception: return Image.new('RGB',(236,133),'red')
    for a in sys.argv[3:]:
        k,q=a.split('=')
        with TP(3) as ex: r=[y for z in ex.map(lambda n:site(n,q)[:28],['neg']) for y in z]
        J[k]=r;json.dump(J,open(jf,'w'))
        if not r: print(k,0); continue
        S=Image.new('RGB',(8*240,(len(r)+7)//8*150));D=ImageDraw.Draw(S)
        with TP(3) as ex: T=list(ex.map(th,r))
        for i,t in enumerate(T): S.paste(t,(i%8*240,i//8*150));D.text((i%8*240+3,i//8*150+136),f'{k}#{i}',fill='yellow')
        S.save(f'{d}/{k}.jpg',quality=82);print(k,len(r),flush=True);time.sleep(1)
if c=='keep':
    for a in sys.argv[3:]:
        m=re.match(r'(\w+)#(\d+):(\w+)$',a);t,f,s=J[m[1]][int(m[2])]
        try: b=get(f)
        except Exception: b=get(t)
        im=Image.open(io.BytesIO(b)).convert('RGB');im.thumbnail((1500,1500));im.save(f'{LIB}/{m[3]}.jpg',quality=82)
        open(LIB+'/CREDITS.txt','a').write(f"{m[3]} | {os.path.basename(f)} | CC0 | {s} | {s}\n");print(m[3],im.size)
