import subprocess,re,json,time,html,urllib.parse as U
G=dict(det='Detached houses in London|Houses in Buckinghamshire|Houses in Hertfordshire|Villas in England',
bed='Bedrooms in England|Beds in England|Landings (stairs)|Staircases in houses|Attic rooms',
tw='Tower blocks in Sheffield|Tower blocks in Leeds|Council housing in London|Lifts in England|Kitchens in England',
door='Red doors in England|Blue doors in England|Door knockers in England|Semi-detached houses in Manchester')
old=open('oldcredits.txt').read().lower();have=set(json.load(open('lic.json')));W=[]
for g,cs in G.items():
    n=1
    for c in cs.split('|'):
        t=subprocess.run(['curl','-s','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout
        F=[html.unescape(U.unquote(x)).replace('_',' ') for x in re.findall(r'href="/wiki/File:([^"#?]+)"',t)]
        F=[f for f in dict.fromkeys(F) if re.search(r'\.jpe?g$',f,re.I) and f.lower() not in old and f not in have]
        print(g,c,len(F),flush=True);time.sleep(1.5)
        for f in F[:12]:W.append(f'{g}{n} | {f}');n+=1
open('want_all.txt','a').write('\n'.join(W)+'\n');print(len(W))
