# pictures used in spec.js + thumbs.mjs -> credits_all.txt (every title) and credits_short.txt (names by licence, for the description)
import re,json,collections
H='/home/user/jobs/';F=H+'full/';s=open(F+'page/spec.js').read()
U=re.findall(r"S\(\d+,(?:null|'[^']*'),'(\w+)'",s)+re.findall(r"N\(.*?kd\([^)]*\),'(\w+)'",s)+re.findall(r"J\('(\w+)'\)",open('/home/user/alfie-video-kit/projects/jobs2027/thumbs.mjs').read())
U=list(dict.fromkeys('fu_swan' if u=='fu_swanb' else u for u in U))
W={a.strip():b.strip() for a,b in (l.replace('_',' ',0).split('|',1) for l in open(F+'want.txt') if '|' in l)};L=json.load(open(F+'lic.json'));C=json.load(open(F+'cc0used.json'));M=json.load(open(H+'find/meta.json'))
A=[];G=collections.defaultdict(list);bad=[]
W={k:v.replace('_',' ') for k,v in W.items()}
clean=lambda b:re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',b or '')).strip()
for u in U:
    if u in W and W[u] in L:
        d=L[W[u]];by=clean(d['by']);li=d['lic'];A.append(f"{W[u]} | {by} | {li} | {d['page']}")
        if li.startswith('CC BY'):
            if not by or by=='?':bad.append((u,W[u]))
            G[li].append(re.split(r'[,(]| from | at ',by)[0].strip()[:32])
    elif u in C:A.append(f"{C[u][0].split('/')[-1]} | {C[u][1]} | CC0")
    elif u[2:] in M:
        d=M[u[2:]];A.append(f"{d['t']} | {d.get('who') or d.get('by','')} | {d['lic']} | {d.get("page","")}")
        if d['lic'].startswith('CC BY'):G[d['lic']].append((d.get('by') or d.get('who',''))[:40])
    else:bad.append(u)
open(H+'credits_all.txt','w').write('Picture credits: Highest Paying UK Jobs Without a Degree\nNumbers: ONS, Annual Survey of Hours and Earnings 2026 (provisional), Table 14, Open Government Licence v3.0\n\n'+'\n'.join(sorted(A))+'\n')
t='Wikimedia Commons, museums and libraries (public domain), Negative Space (CC0). Photographers:\n'+'\n'.join(k+': '+', '.join(sorted(set(v),key=str.lower)) for k,v in sorted(G.items()))
t+='\nPhotos are cropped and coloured. Every title and link: CREDITS file in the pinned comment or on request.'.replace(' in the pinned comment or','')
open(H+'credits_short.txt','w').write(t);print(len(U),'pictures, short',len(t),'bad',bad);print({k:len(set(v)) for k,v in G.items()})
bl=[a for a in A if re.search(r'\bN[CD]\b|fair|GFDL',a)];print('check',bl)
