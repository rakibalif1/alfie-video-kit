import subprocess,re,json,time,html,urllib.parse as U
G=dict(tower='High-rise buildings in England|Residential buildings in Sheffield|Park Hill, Sheffield|Trellick Tower|Balfron Tower|Tower blocks in Birmingham|Tower blocks in Glasgow',
b2b='Back-to-back houses in England|Birmingham Back to Backs|Back-to-backs in Leeds|Harehills',
old='Timber-framed buildings in Lavenham|Lavenham|Royal Crescent, Bath|Bedford Square|Georgian buildings in Bath|Saltaire',
endt='Gables in England|Ginnels|Side walls|Ghost signs in England',
cold='Snow in Sheffield|Snow in Leeds|Snow in Manchester|December 2010 snow in England|Snow in Bristol',
mob='Merton College, Oxford - Mob Quad|Radcliffe Camera|Corpus Christi College, Cambridge - Old Court',
bits='Windows bricked up|Blind windows in England|Brickworks in England|Coal fires|Loft conversions|Attics in England|Front doors in England|Letterboxes in front doors',
newb='Prefabricated houses in England|Housing estates in England|Construction of houses in the United Kingdom|Semi-detached houses under construction')
old=open('oldcredits.txt').read().lower();have=set(json.load(open('lic.json')));W=[]
for g,cs in G.items():
    n=40
    for c in cs.split('|'):
        t=subprocess.run(['curl','-s','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout
        F=[html.unescape(U.unquote(x)).replace('_',' ') for x in re.findall(r'href="/wiki/File:([^"#?]+)"',t)]
        F=[f for f in dict.fromkeys(F) if re.search(r'\.jpe?g$',f,re.I) and f.lower() not in old and f not in have]
        print(g,c,len(F),flush=True);time.sleep(1.5)
        for f in F[:10]:W.append(f'{g}{n} | {f}');n+=1
open('want_all.txt','a').write('\n'.join(W)+'\n');print(len(W))
