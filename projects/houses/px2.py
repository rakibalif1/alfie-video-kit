import json,subprocess,urllib.parse as U
from concurrent.futures import ThreadPoolExecutor as TP
P=dict(leeds=(53.8,-1.56),manc=(53.46,-2.24),liver=(53.40,-2.94),bham=(52.47,-1.88),lwest=(51.51,-0.20),least=(51.53,-.06),lsouth=(51.45,-.12),lnw=(51.60,-.33),brighton=(50.83,-.15),bristol=(51.455,-2.6),shef=(53.375,-1.48),worth=(50.815,-.38),nott=(52.955,-1.16),cardiff=(51.49,-3.18),york=(53.955,-1.08),oxford=(51.75,-1.25),camb=(52.2,.13),bath=(51.38,-2.36),norwich=(52.63,1.29),newc=(54.98,-1.6))
def one(a):
    k,la,lo,i,j=a;s=.03;x=lo+(i-1)*s*1.4;y=la+(j-1)*s*.9
    u='https://api.panoramax.xyz/api/search?'+U.urlencode(dict(bbox=f'{x-.7*s},{y-.45*s},{x+.7*s},{y+.45*s}',limit=60))
    r=subprocess.run(['curl','-s','-m','25',u],capture_output=True,text=True).stdout
    try:F=json.loads(r)['features']
    except Exception:return k,[]
    o=[]
    for f in F:
        p=f['properties'];o.append(dict(th=f['assets'].get('thumb',{}).get('href'),hd=f['assets']['hd']['href'],lic=p.get('license'),by=[q.get('name') for q in f.get('providers',[])],date=p.get('datetime','')[:10],fov=(p.get('pers:interior_orientation') or {}).get('field_of_view'),id=f['id'],seq=f.get('collection')))
    return k,o
D={}
with TP(5) as e:
    for k,o in e.map(one,[(k,*v,i,j) for k,v in P.items() for i in range(3) for j in range(3)]):D.setdefault(k,[]).extend(o)
json.dump(D,open('px2.json','w'))
for k,o in D.items():print(k,len(o),'flat',sum(x['fov']!=360 for x in o),'seqs',len({x['seq'] for x in o}))
