import json,re
T=json.load(open('tree.json'));import os
A={f:c for c,F in T.items() for f in F}
for x in('cats.txt',):
    for l in open(x):
        if l.startswith('  F:'):
            for f in l[5:].split(' ; '):A.setdefault(f.strip(),x)
W=[];miss=[]
for l in open('pick.txt'):
    if '|' not in l:continue
    k,r=[x.strip() for x in l.split('|',1)]
    if r[0]=='=':W.append(f'{k} | {r[1:]}');continue
    m=[f for f in A if re.search(r,f)] or [f for f in A if r.lower() in f.lower()]
    m=m or [f for f in A if re.sub(r'\W','',r).lower() in re.sub(r'\W','',f).lower()]
    if m:W.append(f'{k} | {m[0]}')
    else:miss.append(l.strip())
open('../full/want.txt','w').write('\n'.join(W)+'\n');print(len(W),'missing:',miss)
