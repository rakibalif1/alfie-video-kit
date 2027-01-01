# every picture of the film -> ../credits.json {key:[title,licence,author,page]}
import json,re,os
H='/home/user/ori/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';D=json.load(open(H+'lic.json'));B=json.load(open(H+'bkcred.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1}
P=[f[:-4] for f in os.listdir(H+'full/page/pics') if f[0]!='_']
X=dict(l.split(':')[0].strip().split('=') for l in open(R+'tools/crops.txt') if '=' in l)
for k in X:
    if X[k] in W:W[k]=W[X[k]]
O={}
NA={}
for l in open(H+'nacredits.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)>5:O[q[0]]=[q[1],q[2],q[3],q[5]]
M=json.load(open(H+'op/meta.json'))
for k in P:
    if k in M:C[k]=[M[k]['t'][:90],M[k]['lic'],M[k]['by'] or 'Library of Congress',M[k]['page']]
    elif k in O:C[k]=O[k]
    elif k in B:C[k]=[os.path.basename(B[k][0]),'CC0',B[k][1],B[k][0]]
    elif k in W and W[k] in D:d=D[W[k]];C[k]=[re.sub(r'\.\w+$','',W[k]),d['lic'],re.sub(r'\s+',' ',d['by']).strip() or 'author not stated',d['page']]
    else:print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),[k for k,v in C.items() if not v[2] or v[2]=='?'])
U=set(json.load(open(R+'used.json')))  # pictures really shown (SHOTS of the page)
C={k:v for k,v in C.items() if k in U};C.update(json.load(open(R+'thumb_credits.json')))
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print('shown',len(C))
