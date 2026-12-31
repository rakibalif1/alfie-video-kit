import subprocess,re,json,time,html,urllib.parse as U
G=dict(vic='Victorian architecture in Nottingham|Terraced houses in Bristol|Terraced houses in York|Victorian architecture in Manchester|Terraced houses in Nottingham|Terraced houses in Norwich')
old=open('oldcredits.txt').read().lower();have=set(json.load(open('lic.json')));W=[]
for g,cs in G.items():
    n=1
    for c in cs.split('|'):
        t=subprocess.run(['curl','-s','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout
        F=[html.unescape(U.unquote(x)).replace('_',' ') for x in re.findall(r'href="/wiki/File:([^"#?]+)"',t)]
        F=[f for f in dict.fromkeys(F) if re.search(r'\.jpe?g$',f,re.I) and f.lower() not in old and f not in have]
        print(g,c,len(F),flush=True);time.sleep(1.5)
        for f in F[:7]:W.append(f'{g}{n} | {f}');n+=1
open('want_all.txt','a').write('\n'.join(W)+'\n');print(len(W))
