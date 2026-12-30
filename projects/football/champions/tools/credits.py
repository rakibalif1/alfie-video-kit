# every picture of the film -> ../credits.json {key:[title,licence,author,page]}
import json,re,os
H='/home/user/champ/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';D=json.load(open(H+'lic.json'));B=json.load(open(H+'bkcred.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1}
P=[f[:-4] for f in os.listdir(H+'full/page/pics') if f[0]!='_']
X=dict(l.split(':')[0].strip().split('=') for l in open(R+'tools/crops.txt') if '=' in l)
for k in X:
    if X[k] in W:W[k]=W[X[k]]
for k in P:
    if k in B:C[k]=[os.path.basename(B[k][0]),'CC0',B[k][1],B[k][0]]
    elif k in W and W[k] in D:d=D[W[k]];C[k]=[re.sub(r'\.\w+$','',W[k]),d['lic'],re.sub(r'\s+',' ',d['by']).strip() or 'author not stated',d['page']]
    else:print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),[k for k,v in C.items() if not v[2] or v[2]=='?'])
U=set(json.load(open(R+'used.json')))|{'wre18'}  # pictures really shown (SHOTS of the page) + thumbnail stadium
C={k:v for k,v in C.items() if k in U};C['thumb_rr33']=['Ryan Reynolds at the 2025 Toronto International Film Festival','CC BY-SA 4.0','Gabriel Hutchinson','https://commons.wikimedia.org/wiki/File:Ryan_Reynolds_at_the_2025_Toronto_International_Film_Festival.jpg']
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print('shown',len(C))
