# pictures used (usedkeys.txt from keys.cjs + thumbs) -> credits_all.txt (every title) and credits_short.txt (names by licence, for the description)
import re,json,collections
H='/home/user/jobs/';F=H+'full/'
U=open(F+'usedkeys.txt').read().split()
W={a.strip():b.strip().replace('_',' ') for a,b in (l.split('|',1) for l in open(F+'want.txt') if '|' in l)};L=json.load(open(F+'lic.json'));C=json.load(open(F+'cc0used.json'))
X={'trench1':('Polyethylene gas main.jpg','Andrew Dunn','CC BY-SA 2.0'),'city1':('Canary Wharf at Sunset.jpg','Matthew Kimemia','CC BY-SA 3.0'),'az_front':('Class 801 approaching leeds.jpg','Chlorosis','CC BY 4.0'),'wig1':('Legal wigs today.jpg','Oxfordian Kissuth','CC BY-SA 3.0')}
A=[];G=collections.defaultdict(list);bad=[]
clean=lambda b:re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',b or '')).strip()
url=lambda t:'https://commons.wikimedia.org/wiki/File:'+t.replace(' ','_')
for u in U:
    if u in X:t,by,li=X[u]
    elif u in C:A.append(f"{C[u][0].split('/')[-1]} | {C[u][1]} | CC0");continue
    elif u in W and W[u] in L:t=W[u];d=L[t];by=clean(d['by']);li=d['lic']
    else:bad.append(u);continue
    A.append(f"{t} | {by} | {li} | {url(t)}")
    if li.startswith('CC BY'):
        if not by or by in('?','Own work'):bad.append((u,t,li))
        G[li].append(re.split(r'[,(]| from | at ',by)[0].strip()[:32])
open(H+'credits_all.txt','w').write('Picture credits: Highest Paying UK Jobs Without a Degree\nNumbers: Office for National Statistics, Annual Survey of Hours and Earnings 2026 (provisional), Table 14, Open Government Licence v3.0\n\n'+'\n'.join(sorted(A))+'\n')
t='Wikimedia Commons, Geograph photographers and Negative Space (CC0). Photographers:\n'+'\n'.join(k+': '+', '.join(sorted(set(v),key=str.lower)) for k,v in sorted(G.items()))
t+='\nPhotos are cropped and coloured. Full list with links on request.'
open(H+'credits_short.txt','w').write(t);print(len(U),'pictures, short',len(t),'bad',bad);print({k:len(set(v)) for k,v in G.items()})
print('check',[a for a in A if re.search(r'\bN[CD]\b|fair|GFDL',a)])
