#!/usr/bin/env python3
"""Free photo finder (Wikimedia Commons, reuse licences only). Shared library = studio_kit/photos/ + CREDITS.txt (use it first: photos.py list).
 photos.py find OUTDIR "key=short query" ...   -> OUTDIR/key.jpg (numbered) + cands.json. Combine topics with OR; Commons allows about 1 search a minute, so run it in the background
 photos.py keep OUTDIR key#n[:newname] ...     -> saves 1600px copies into studio_kit/photos/ with credit
 photos.py list                                -> library names"""
import sys,os,json,re,io,urllib.parse,urllib.request,urllib.error,time
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image,ImageDraw,ImageOps
K=os.path.dirname(os.path.abspath(__file__));LIB=K+'/photos'
UA={'User-Agent':'collage-skill/1.0 (photo research for a personal video)'}
OK=re.compile(r'public domain|cc0|cc by|no restrictions|pdm',re.I)
cl=lambda s:re.sub(r'\s+',' ',re.sub('<[^>]+>','',str(s or ''))).strip()
def get(u):
    for k in range(25):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read()
        except urllib.error.HTTPError as e: err=e; time.sleep(min(90,int(e.headers.get('Retry-After') or 0)+1 or 10))
        except Exception as e: err=e; time.sleep(3)
    raise err
def find(kq,n=40):
    k,q=kq.split('=',1)
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(format='json',action='query',generator='search',gsrnamespace=6,gsrlimit=50,gsrsearch=q+' filetype:bitmap',prop='imageinfo',iiprop='url|size|extmetadata',iiextmetadatafilter='LicenseShortName|Artist',iiurlwidth=330))
    for _ in range(20):
        R=json.loads(get(u))
        if 'query' in R or 'batchcomplete' in R: break
        print(k,'busy:',str(R)[:120],flush=True);time.sleep(15)
    r=[]
    for p in sorted(R.get('query',{}).get('pages',{}).values(),key=lambda p:p['index']):
        i=p['imageinfo'][0];lic=cl(i['extmetadata'].get('LicenseShortName',{}).get('value'))
        if OK.search(lic) and i['width']>=1000 and 1.15<i['width']/i['height']<2.4: r.append(dict(key=k,title=p['title'],lic=lic,by=cl(i['extmetadata'].get('Artist',{}).get('value'))[:80],th=i['thumburl'],url=i['url'],w=i['width']))
    return r[:n]
def main():
    c=sys.argv[1]
    if c=='list': print(' '.join(sorted(f[:-4] for f in os.listdir(LIB) if f.endswith('.jpg'))));return
    d=sys.argv[2];os.makedirs(d,exist_ok=True)
    if c=='find':
        J=json.load(open(d+'/cands.json')) if os.path.exists(d+'/cands.json') else {}
        def th(x):
            try: return ImageOps.fit(Image.open(io.BytesIO(get(x['th']))).convert('RGB'),(190,107))
            except Exception: return Image.new('RGB',(190,107),'red')
        for q in sys.argv[3:]:
            k=q.split('=')[0]
            if not J.get(k): J[k]=find(q);json.dump(J,open(d+'/cands.json','w'))
            if not J[k] or os.path.exists(f'{d}/{k}.jpg'): continue
            S=Image.new('RGB',(1900,(len(J[k])+9)//10*122));D=ImageDraw.Draw(S)
            with TP(2) as ex: T=list(ex.map(th,J[k]))
            for x,t in enumerate(T): S.paste(t,(x%10*190,x//10*122));D.text((x%10*190+3,x//10*122+108),f'{k}#{x}',fill='yellow')
            S.save(f'{d}/{k}.jpg',quality=80);print(k,len(J[k]),flush=True)
    if c=='keep':
        J=json.load(open(d+'/cands.json'))
        def kp(a):
            m=re.match(r'(\w+)#(\d+)(?::(\w+))?$',a);x=J[m[1]][int(m[2])];n=m[3] or m[1]+m[2]
            im=Image.open(io.BytesIO(get(re.sub(r'/330px-','/1280px-',x['th']) if x['w']>1280 else x['url']))).convert('RGB');im.thumbnail((1500,1500));im.save(f'{LIB}/{n}.jpg',quality=82)
            return f"{n} | {x['title']} | {x['lic']} | {x['by']} | commons.wikimedia.org\n"
        with TP(1) as ex: R=list(ex.map(kp,sys.argv[3:]))
        open(LIB+'/CREDITS.txt','a').writelines(R);print(len(R),'saved')
main()
