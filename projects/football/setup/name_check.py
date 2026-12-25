#!/usr/bin/env python3
"""name_check.py "Name One" "Name Two" ... : is the YouTube handle in use, and which channels already carry the name?
Handle: HTTP status of youtube.com/@handle (404 = no public channel there; YouTube may still refuse it when you sign up)."""
import sys,re,json,urllib.request,urllib.parse,urllib.error
H={"User-Agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36","Accept-Language":"en-GB,en","Cookie":"SOCS=CAI; CONSENT=YES+1"}
def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=30) as r: return r.status,r.read().decode("utf8","replace")
    except urllib.error.HTTPError as e: return e.code,""
    except Exception as e: return str(e)[:60],""
def walk(o):
    if isinstance(o,dict):
        if "channelRenderer" in o:
            c=o["channelRenderer"]; t=lambda k:(c.get(k) or {}).get("simpleText") or "".join(r["text"] for r in (c.get(k) or {}).get("runs",[]))
            yield t("title"),t("subscriberCountText"),t("videoCountText"),t("descriptionSnippet")[:70]
        for v in o.values(): yield from walk(v)
    elif isinstance(o,list):
        for v in o: yield from walk(v)
def check(n):
    h=re.sub(r"[^A-Za-z0-9]","",n); out=[]
    for x in (h,h+"Football") if "football" not in h.lower() else (h,):
        s,b=get("https://www.youtube.com/@"+x); out.append(f"@{x}: {'FREE' if s==404 else s}")
    s,b=get("https://www.youtube.com/results?sp=EgIQAg%3D%3D&search_query="+urllib.parse.quote(n)); m=re.search(r"var ytInitialData = (\{.*?\});</script>",b)
    head=f"\n## {n}   "+"  ".join(out)
    if not m: return head+f"\n  search failed {s}"
    return head+"".join("\n   - "+" | ".join(t) for t in list(walk(json.loads(m[1])))[:5])
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(5) as p:
    for r in p.map(check,sys.argv[1:]): print(r)
