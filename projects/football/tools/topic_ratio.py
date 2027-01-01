# success ratio of small channels per topic: t.py NAME month|year "q1" "q2" ...
import json,re,subprocess,sys,statistics as st,urllib.request,urllib.parse as U,concurrent.futures as cf
n,per,*Q=sys.argv[1:];F={'month':'EgQIBBAB','year':'EgQIBRAB'}[per]
def find(q):
    try:r=subprocess.run(['yt-dlp','--flat-playlist','-j','--playlist-end','30',f'https://www.youtube.com/results?search_query={U.quote(q)}&sp={F}'],capture_output=True,text=True,timeout=60).stdout
    except Exception:return []
    return [json.loads(l) for l in r.splitlines()]
def size(u):
    try:
        t=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en','Cookie':'SOCS=CAI'}),timeout=15).read().decode('utf8','ignore')
        m=re.search(r'"accessibilityLabel":"([\d.,]+) ?(thousand|million)? subscribers?, [\d.,]+',t)
        return u,float(m[1].replace(',',''))*{None:1,'thousand':1e3,'million':1e6}[m[2]] if m else None
    except Exception:return u,None
A={}
with cf.ThreadPoolExecutor(3) as ex:
    for r in ex.map(find,Q):
        for a in r:
            if (a.get('duration') or 0)>=150 and a.get('channel_url'):A[a['id']]=a
with cf.ThreadPoolExecutor(8) as ex:C=dict(ex.map(size,{a['channel_url'] for a in A.values()}))
S=[a for a in A.values() if C[a['channel_url']] and C[a['channel_url']]<60000];V=lambda a:a.get('view_count') or 0
T=[a for a in S if C[a['channel_url']]<5000]
json.dump([[V(a),C[a['channel_url']],a['duration'],a['title'],a['channel']] for a in S],open(f'{n}_{per}.json','w'))
print(f"## {n} {per}: {len(A)} films, small(<60k) {len(S)}: median {int(st.median(map(V,S)) if S else 0):,}, over 10k: {sum(V(a)>=1e4 for a in S)}; tiny(<5k) {len(T)}: median {int(st.median(map(V,T)) if T else 0):,}, over 10k {sum(V(a)>=1e4 for a in T)}")
for a in sorted(S,key=V,reverse=True)[:7]:print(f"  {V(a):>8,} | {int(C[a['channel_url']]):>6,} | {int(a['duration']//60):>2}m | {a['title'][:85]} [{a['channel'][:20]}]")
