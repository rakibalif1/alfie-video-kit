#!/usr/bin/env python3
"""Do SMALL channels win on a topic? usage: small_channel_scan.py "search 1" "search 2" ...
For each search: median views of 20 results, and how many of the hits (15,000+ views, top 10 by views)
come from channels under 100,000 subscribers. A sample of search results, not search volume."""
import json,re,statistics as st,subprocess,sys,urllib.request,concurrent.futures as cf
def find(q):
    r=subprocess.run(['yt-dlp','--flat-playlist','-j',f'ytsearch20:{q}'],capture_output=True,text=True,timeout=120).stdout
    return q,[json.loads(l) for l in r.splitlines()]
def size(u):
    try:
        t=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en','Cookie':'SOCS=CAI'}),timeout=20).read().decode('utf8','ignore')
        # only the number followed by the video count is the channel itself; others are neighbours or the second channel
        m=re.search(r'"accessibilityLabel":"([\d.,]+) ?(thousand|million)? subscribers?, [\d.,]+',t)
        return u,float(m.group(1).replace(',',''))*{None:1,'thousand':1e3,'million':1e6}[m.group(2)] if m else None
    except Exception: return u,None
V=lambda a:a.get('view_count') or 0
with cf.ThreadPoolExecutor(4) as ex: R=dict(ex.map(find,sys.argv[1:]))
hits={q:[a for a in sorted(v,key=V,reverse=True)[:10] if V(a)>=15000 and a.get('channel_url')] for q,v in R.items()}
with cf.ThreadPoolExecutor(6) as ex: S=dict(ex.map(size,{a['channel_url'] for h in hits.values() for a in h}))
for q,h in hits.items():
    sm=[a for a in h if S[a['channel_url']] and S[a['channel_url']]<1e5]
    print(f"{q} | median {int(st.median([V(a) for a in R[q]] or [0])):,} | small channels {len(sm)} of {len(h)} hits (size unknown {sum(S[a['channel_url']] is None for a in h)})")
    for a in sm[:3]: print(f"   {V(a):,} views, {int(S[a['channel_url']]):,} subs: {a['title'][:70]} [{a.get('channel')}]")
