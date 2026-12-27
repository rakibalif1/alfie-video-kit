# out.py FILTER "search" ... : outliers = videos far bigger than their channel. FILTER: month=EgQIBBAB year=EgQIBRAB
import json,re,subprocess,sys,urllib.request,urllib.parse as U,concurrent.futures as cf,os
F={'month':'EgQIBBAB','year':'EgQIBRAB'}[sys.argv[1]]
def find(q):
    try:r=subprocess.run(['yt-dlp','--flat-playlist','-j','--playlist-end','30',f'https://www.youtube.com/results?search_query={U.quote(q)}&sp={F}'],capture_output=True,text=True,timeout=50).stdout
    except Exception:return []
    return [json.loads(l) for l in r.splitlines()]
def size(u):
    try:
        t=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en','Cookie':'SOCS=CAI'}),timeout=15).read().decode('utf8','ignore')
        m=re.search(r'"accessibilityLabel":"([\d.,]+) ?(thousand|million)? subscribers?, [\d.,]+',t);v=re.search(r'subscribers?, ([\d.,]+) videos?',t)
        return u,(float(m[1].replace(',',''))*{None:1,'thousand':1e3,'million':1e6}[m[2]] if m else None),(v[1] if v else '')
    except Exception:return u,None,''
A={}
with cf.ThreadPoolExecutor(4) as ex:
    for r in ex.map(find,sys.argv[2:]):
        for a in r:
            if (a.get('view_count') or 0)>=5000 and (a.get('duration') or 0)>=180 and a.get('channel_url'):A[a['id']]=a
C=json.load(open('subs.json')) if os.path.exists('subs.json') else {}
with cf.ThreadPoolExecutor(6) as ex:
    for u,s,v in ex.map(size,{a['channel_url'] for a in A.values()}-set(C)):
        if s:C[u]=[s,v]
json.dump(C,open('subs.json','w'))
R=sorted(((a['view_count']/max(C[a['channel_url']][0],50),a) for a in A.values() if a['channel_url'] in C and C[a['channel_url']][0]<60000),key=lambda x:-x[1]['view_count'])
print(len(A),'videos over 5,000;',len(R),'from channels under 60,000')
for k,a in R[:32]:print(f"{a['view_count']:>9,} | {int(C[a['channel_url']][0]):>6,} subs {C[a['channel_url']][1]:>4} vids | {int(a['duration']//60)} min | {a['title'][:88]} [{a['channel'][:22]}]")
