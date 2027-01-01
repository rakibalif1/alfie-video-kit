import sys,json,subprocess,urllib.parse
from concurrent.futures import ThreadPoolExecutor as T
Q={'regina':'Regina tombstone Roman South Shields','regina_b':'Arbeia Regina','barates':'Barates Regina','cit':'British citizenship ceremony','welsh':'Welsh Bible 1588','road':'Roman road Blackstone Edge','edict':'Edict of Nantes revocation','raid':'Viking ship manuscript','kinder':'Kindertransport 1938','kent':'Kent field downs'}
def f(k):
    u='https://api.openverse.org/v1/images/?license=by,by-sa,cc0,pdm&page_size=12&q='+urllib.parse.quote(Q[k])
    r=subprocess.run(['curl','-s','-L','-m','25','-A','explainer-video-photo-fetch/1.0 (curl)',u],capture_output=True).stdout
    try: return k,json.loads(r)['results']
    except Exception: return k,r[:150]
for k,o in T(2).map(f,Q):
    if isinstance(o,bytes): print(k,o);continue
    json.dump(o,open(f'ov/{k}.json','w'))
    for n,x in enumerate(o[:9]): print(k,n,x['source'],x['license'],x['width'],x['height'],(x['title'] or '')[:70],'|',(x['creator'] or '')[:25])
