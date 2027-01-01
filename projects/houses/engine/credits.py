# pictures really used (shots.json + thumbnails) -> credits_all.txt (every title + link) and credits_short.txt (for the description)
import json,re,collections
H='/home/user/houses/';F=H+'full/';U=list(dict.fromkeys([x[1] for x in json.load(open(F+'shots.json'))]+['old24']))
W={a.strip():b.strip().replace('_',' ') for a,b in (l.split('|',1) for l in open(F+'want_all.txt') if '|' in l)};L=json.load(open(F+'lic.json'));C={a:(c,b,0) for a,b,_,c in (l.strip().split(' | ') for l in open(F+'credits_neg.txt'))}
A=[];G=collections.defaultdict(list);bad=[];clean=lambda b:re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',b or '')).strip()
FIX={'w042':'Dickbauch','w215':'Dickbauch','w122':'Wellcome Collection'}
for u in U:
    if u in W and W[u] in L:
        d=L[W[u]];by=clean(d['by']);by=by if by and by!='?' else FIX.get(u,'');li=d['lic'];A.append(f"{W[u]} | {by} | {li} | {d['page']}")
        if not li.startswith(('CC0','Public')):
            if not by or by=='?':bad.append((u,W[u]))
            G[li].append(re.split(r'[,(]| from | at |http',by)[0].strip()[:36])
    elif u in C:A.append(f"{C[u][0].split('/')[-1]} | {C[u][1]} | CC0")
    else:bad.append(u)
open(H+'credits_all.txt','w').write('Picture credits: Every Type of British House, Ranked by Cold\nMost photos are from Wikimedia Commons (many first shown on geograph.org.uk). They are cropped, coloured, and number plates are hidden.\n\n'+'\n'.join(sorted(A))+'\n')
t='Wikimedia Commons, Geograph (via Commons), Negative Space (CC0).\nThumbnails A and B: street photos by Peter Bremer (Panoramax, CC BY-SA 4.0).\nPhotographers:\n'+'\n'.join(k+': '+', '.join(sorted(set(v),key=str.lower)) for k,v in sorted(G.items()))
t+='\nCropped, coloured, number plates hidden.'
open(H+'credits_short.txt','w').write(t);print(len(U),'pictures, short',len(t),'bad',bad);print({k:len(set(v)) for k,v in G.items()});print('check',[a for a in A if re.search(r'\bN[CD]\b|fair',a)])
