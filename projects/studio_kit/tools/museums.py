"""mus.py "words" ... : one search over open museums (Met, Art Institute of Chicago, Cleveland, Library of Congress, Wellcome); public domain / CC0 only.
Prints key | title | artist, date | size. Then: mus.py get KEY=name ... -> d/name.jpg + meta.json (licence, author, page)."""
import sys,os,re,json,subprocess,urllib.parse
from concurrent.futures import ThreadPoolExecutor as TP
F='mus.json';J=json.load(open(F)) if os.path.exists(F) else {}
def g(u,m=25): return subprocess.run(['curl','-s','-L','-m',str(m),'-A','explainer-video-photo-fetch/1.0 (curl)',u],capture_output=True).stdout
def js(u):
    try: return json.loads(g(u))
    except Exception: return {}
Q=urllib.parse.quote
def met(q):
    r=js('https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&isPublicDomain=true&limit=8&q='+Q(q));ids=r.get('objectIDs') or [x.get('objectID',x) if isinstance(x,dict) else x for x in r.get('results',r.get('data',[]))] or [];o=[]
    for i in ids[:7]:
        x=js(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{i}')
        if x.get('primaryImage') and x.get('isPublicDomain'): o.append(dict(k=f'met{i}',t=x['title'],by=x['artistDisplayName'] or x['culture'] or 'Unknown artist',date=x['objectDate'],url=x['primaryImage'],lic='CC0',src='The Metropolitan Museum of Art',page=x['objectURL']))
    return o
def aic(q):
    r=js('https://api.artic.edu/api/v1/artworks/search?q='+Q(q)+'&query%5Bterm%5D%5Bis_public_domain%5D=true&fields=id,title,image_id,artist_title,date_display&limit=6')
    return [dict(k=f"aic{x['id']}",t=x['title'],by=x['artist_title'] or 'Unknown artist',date=x['date_display'],url=f"https://www.artic.edu/iiif/2/{x['image_id']}/full/1686,/0/default.jpg",lic='CC0',src='The Art Institute of Chicago',page=f"https://www.artic.edu/artworks/{x['id']}") for x in r.get('data',[]) if x.get('image_id')]
def cma(q):
    r=js('https://openaccess-api.clevelandart.org/api/artworks/?cc0&has_image=1&limit=6&q='+Q(q));o=[]
    for x in r.get('data',[]):
        im=(x.get('images') or {});p=im.get('print') or im.get('web')
        if p: o.append(dict(k=f"cma{x['id']}",t=x['title'],by=', '.join(c['description'] for c in x.get('creators',[]))[:70] or 'Unknown artist',date=x.get('creation_date'),url=p['url'],lic='CC0',src='The Cleveland Museum of Art',page=x.get('url')))
    return o
def loc(q):
    r=js('https://www.loc.gov/photos/?fo=json&c=6&q='+Q(q));o=[]
    for x in r.get('results',[]):
        u=[z.split('#')[0] for z in x.get('image_url') or [] if '.jpg' in z]
        if u: o.append(dict(k='loc'+re.sub(r'\W','',x['id'].rstrip('/').split('/')[-1]),t=x['title'],by=', '.join(x.get('contributor') or [])[:70] or 'Unknown',date=x.get('date'),url=u[-1],lic='Public domain (check)',src='Library of Congress',page=x['id']))
    return o
def wel(q):
    r=js('https://api.wellcomecollection.org/catalogue/v2/images?locations.license=pdm,cc-0,cc-by&pageSize=6&query='+Q(q));o=[]
    for x in r.get('results',[]):
        l=x['locations'][0];b=l['url'].replace('/info.json','');s=x.get('source',{});o.append(dict(k='wel'+x['id'],t=s.get('title',''),by='Wellcome Collection',date='',url=b+'/full/1600,/0/default.jpg',lic=l['license']['label'],src='Wellcome Collection',page='https://wellcomecollection.org/works/'+s.get('id','')))
    return o
if sys.argv[1]=='get':
    M=json.load(open('meta2.json')) if os.path.exists('meta2.json') else {}
    def one(a):
        k,n=a.split('=');x=J.get(k) or {'url':'http://127.0.0.1:1'};r=g(x['url'],55)
        if len(r)<8000 or 't' not in x: return f'{n} FAILED {len(r)}'
        open(f'd/{n}.jpg','wb').write(r);M[n]=dict(t=x['t'],by=x['by'],lic=x['lic'],src=x['src'],page=x['page'],date=x['date']);return f'{n} {len(r)//1000} kB'
    with TP(4) as p: print(*p.map(one,sys.argv[2:]),sep='\n')
    json.dump(M,open('meta2.json','w'),indent=0)
else:
    S=[met,aic,cma,loc,wel]
    with TP(6) as p:
        R={(q,f.__name__):p.submit(f,q) for q in sys.argv[1:] for f in S}
        for q in sys.argv[1:]:
            print('##',q)
            for f in S:
                try: o=R[q,f.__name__].result()
                except Exception as e: print('  ',f.__name__,'error',str(e)[:80]);continue
                for x in o: J[x['k']]=x;print(' ',x['k'],'|',(x['t'] or '')[:70],'|',x['by'][:30],x['date'])
    N=json.load(open(F)) if os.path.exists(F) else {};N.update(J);json.dump(N,open(F,'w'))
