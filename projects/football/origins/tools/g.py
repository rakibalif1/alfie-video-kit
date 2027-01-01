import json,re,subprocess,urllib.parse as U,time,os
C=list(dict.fromkeys([x for _,x in json.load(open('clubs.json'))]+[c+' F.C.' for c in 'Arsenal,Brentford,Chelsea,Crystal Palace,Everton,Fulham,Leeds United,Liverpool,Manchester City,Manchester United,Newcastle United,Nottingham Forest,Tottenham Hotspur,Aston Villa,Brighton & Hove Albion'.split(',')]+['Sunderland A.F.C.','AFC Bournemouth','AFC Wimbledon','Walsall F.C.','Walsall F.C.','Gillingham F.C.']))
T=[p for c in C for p in (c,'History of '+c)]
os.makedirs('w',exist_ok=True)
for i in range(0,len(T),40):
    q='|'.join(T[i:i+40])
    for k in range(5):
        o=subprocess.run(['curl','-s','-m','40','-A','explainer-video-fact-check/1.0 (curl)','--data-urlencode','titles='+q,'https://en.wikipedia.org/w/api.php?action=query&format=json&prop=revisions&rvprop=content&rvslots=main&redirects=1'],capture_output=True,text=True).stdout
        try:d=json.loads(o)['query']['pages'];break
        except Exception:time.sleep(5);d={}
    for p in d.values():
        if 'revisions' in p:open('w/'+p['title'].replace('/','_')+'.txt','w').write(p['revisions'][0]['slots']['main']['*'])
    time.sleep(1)
out=open('hits.txt','w');n=0
for c in C:
    H=[]
    for f in(c,'History of '+c):
        f='w/'+f+'.txt'
        if not os.path.exists(f):continue
        n+=1
        t=re.sub(r'<ref[^>]*?/>|<ref.*?</ref>|\{\{(?:cite|sfn|efn).*?\}\}','',open(f).read(),flags=re.S|re.I);t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t);t=re.sub(r"'''?|\n+",' ',t)
        for s in re.split(r'(?<=[.!?]) ',t):
            if len(s)<600 and re.search(r'cricket|rugby',s,re.I) and re.search(r'1[89]\d\d|found|form|origin|began|team',s,re.I) and not re.search(r'20[0-2]\d|196|197|198|199',s):H.append(s.strip()[:330])
    out.write('## '+c+'\n'+''.join('- '+h+'\n' for h in list(dict.fromkeys(H))[:5]))
print(len(C),'clubs',n,'pages')
