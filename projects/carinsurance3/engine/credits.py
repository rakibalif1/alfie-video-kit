# pictures used in spec.js + thumbs.mjs -> credits_all.txt (every title) and credits_short.txt (names by licence, for the description)
import re,json,collections
H='/home/user/ins3/';F=H+'full/';s=open(F+'page/spec.js').read()
TH=open('/home/user/alfie-video-kit/projects/carinsurance3/thumbs.mjs').read()
U=re.findall(r"'(\w+?)(?:@[^']*)?'",s[s.index('function SPEC'):])+re.findall(r"(?:im)\('(\w+)'",TH)
W={a.strip():b.strip() for a,b in (l.replace('_',' ',0).split('|',1) for l in open(F+'want_all.txt') if '|' in l)};L=json.load(open(F+'lic.json'));C=json.load(open(F+'cc0used.json'));M={}
S=json.load(open(F+'shots.json')) if __import__('os').path.exists(F+'shots.json') else []
U=U+S
U=[u for u in dict.fromkeys(U) if u in {l.split('|')[0].strip() for l in open(F+'want_all.txt')} or u in C]
A=[];G=collections.defaultdict(list);bad=[]
W={k:v.replace('_',' ') for k,v in W.items()}
clean=lambda b:re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',b or '')).strip()
for u in U:
    if u in W and W[u] in L:
        d=L[W[u]];by=clean(d['by']);li=d['lic'];A.append(f"{W[u]} | {by} | {li} | {d['page']}")
        if li.startswith('CC BY'):
            if not by or by=='?':bad.append((u,W[u]))
            G[li].append(re.split(r'[,(]| from | at ',by)[0].replace('This image was made by White Writer . Please credit this with : " White Writer','White Writer').strip()[:32])
    elif u in C:A.append(f"{C[u][0].split('/')[-1]} | {C[u][1]} | CC0")
    elif u[2:] in M:
        d=M[u[2:]];A.append(f"{d['t']} | {d.get('who') or d.get('by','')} | {d['lic']} | {d.get('page','')}")
        if d['lic'].startswith('CC BY'):G[d['lic']].append((d.get('by') or d.get('who',''))[:40])
    else:bad.append(u)
open(H+'credits_all.txt','w').write('Picture credits: Car Insurance 2027: Every Part of the UK Ranked\n\n'+'\n'.join(sorted(A))+'\n')
t='Wikimedia Commons and Negative Space (CC0). Photographers:\n'+'\n'.join(k+': '+', '.join(sorted(set(v),key=str.lower)) for k,v in sorted(G.items()))
t+='\nPhotos are cropped and coloured. Every title and link: CREDITS file in the pinned comment or on request.'.replace(' in the pinned comment or','')
open(H+'credits_short.txt','w').write(t);print(len(U),'pictures, short',len(t),'bad',bad);print({k:len(set(v)) for k,v in G.items()})
bl=[a for a in A if re.search(r'\bN[CD]\b|fair|GFDL',a)];print('check',bl)
