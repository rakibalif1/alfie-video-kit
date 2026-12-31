import json,re,subprocess,urllib.parse as U,time
from concurrent.futures import ThreadPoolExecutor
def api(p):
    for i in range(5):
        o=subprocess.run(['curl','-s','-m','25','-A','explainer-video-fact-check/1.0 (curl)','https://en.wikipedia.org/w/api.php?format=json&'+p],capture_output=True,text=True).stdout
        try:return json.loads(o)
        except Exception:time.sleep(4)
    return {}
clubs=[]
for t in ('2026–27 Premier League','2026–27 EFL Championship','2026–27 EFL League One','2026–27 EFL League Two'):
    d=api('action=parse&prop=wikitext&redirects=1&page='+U.quote(t));w=d.get('parse',{}).get('wikitext',{}).get('*','')
    i=w.lower().find('stadi');c=[]
    for m in re.finditer(r'\[\[([^\]|]*(?:F\.C\.|A\.F\.C\.)[^\]|]*)',w):
        n=m[1].split('#')[0]
        if n not in c:c.append(n)
    print(t,len(w),len(c));clubs+=[(t[8:],x) for x in c[:30]]
json.dump(clubs,open('clubs.json','w'),ensure_ascii=False);print([x for _,x in clubs])
