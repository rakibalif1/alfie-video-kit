# wel.py find SHEET key=words ... | keep key#n=name : Wellcome Collection pictures in full size (iiif)
import sys,json,subprocess,urllib.parse as U,io,os
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor as TP
g=lambda u,t=40:subprocess.run(['curl','-s','-L','-m',str(t),u],capture_output=True).stdout
A='https://api.wellcomecollection.org/catalogue/v2/images?pageSize=24&include=source.contributors&query=';F='wel.json';D=json.load(open(F)) if os.path.exists(F) else {}
if sys.argv[1]=='find':
    def s(a):
        k,q=a.split('=');j=json.loads(g(A+U.quote(q)) or '{}');return k,[dict(id=r['id'],th=r['thumbnail']['url'].replace('/info.json',''),lic=(r['thumbnail'].get('license')or{}).get('id'),t=r['source']['title'],w=r['source']['id']) for r in j.get('results',[])]
    with TP(4) as p: R=list(p.map(s,sys.argv[3:]))
    c=[]
    for k,r in R: D[k]=r;print(k,len(r));c+=[(k,i,x) for i,x in enumerate(r)]
    json.dump(D,open(F,'w'))
    def th(q):
        try:I=Image.open(io.BytesIO(g(q[2]['th']+'/full/240,/0/default.jpg'))).convert('RGB');I.thumbnail((186,120));return I
        except Exception: return Image.new('RGB',(10,10))
    with TP(8) as p: T=list(p.map(th,c))
    S=Image.new('RGB',(1520,-(-len(c)//8)*150));d=ImageDraw.Draw(S)
    for n,(q,i) in enumerate(zip(c,T)): S.paste(i,(n%8*190,n//8*150));d.text((n%8*190,n//8*150+121),f"{q[0]}#{q[1]} {q[2]['lic']}\n{q[2]['t'][:30]}".encode('latin1','ignore').decode('latin1'),fill='yellow')
    S.save(sys.argv[2],quality=85)
else:
    for a in sys.argv[2:]:
        s,n=a.split('=');k,i=s.split('#');r=D[k][int(i)];b=g(r['th']+'/full/!2400,2400/0/default.jpg');I=Image.open(io.BytesIO(b)).convert('RGB');I.save(f'raw/{n}.jpg',quality=93);L={'pdm':'Public domain','cc-0':'CC0','cc-by':'CC BY 4.0'}.get(r['lic'],r['lic'])
        o=f"{n} | {r['t']} | {L} | Wellcome Collection | | https://wellcomecollection.org/works/{r['w']}";open('nacredits.txt','a').write(o+'\n');print(I.size,o)
