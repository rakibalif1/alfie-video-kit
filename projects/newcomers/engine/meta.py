# page/meta.js (short on-screen credit per picture) + credits_all.txt + credits_short.txt (for the description)
import json,re,html
H='/home/user/newcomers/';K='/home/user/alfie-video-kit/projects/studio_kit/photos/CREDITS.txt'
W=json.load(open(H+'ph/meta.json'));Q=json.load(open(H+'ph/meta2.json'));C={}
for l in open(K):
    p=[x.strip() for x in l.split('|')]
    if len(p)>=4: C[p[0]]=(p[3],p[2],p[1])
L={'embank':('Detroit Publishing Co., Library of Congress','Public domain','Thames Embankment, London'),'lbridge':('Detroit Publishing Co., Library of Congress','Public domain','London Bridge'),'parl':('Detroit Publishing Co., Library of Congress','Public domain','Houses of Parliament, London'),'caesar':('Wellcome Collection','Public domain','Julius Caesar landing in Britain'),'stone1880':('Wellcome Collection','Public domain','Stonehenge')}
use=list(dict.fromkeys(re.findall(r"i:'(\w+)'",open(H+'full/page/shots.js').read())));M={};F=[];G={}
cl=lambda s:re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',html.unescape(s or ''))).strip()
for n in use:
    if n in L: by,lic,t=L[n]
    elif n in W: by,lic,t=cl(W[n]['by']),W[n]['lic'],W[n]['t']
    elif n in Q: by,lic,t=cl(Q[n]['by']),Q[n]['lic'],Q[n]['t'];by=(by if by and by!='Unknown' else '')+(', ' if by and by!='Unknown' else '')+Q[n]['src'].replace('The Metropolitan Museum of Art','The Met')
    elif n in C: by,lic,t=C[n]
    else: print('NO CREDIT',n);continue
    lic=lic.replace(' (check)','').replace('OGL v1.0','Open Government Licence');by=re.sub(r'^(user|User):','',by);by=re.sub(r' from .*$','',by) if 'BY' in lic else by;by=re.sub(r'(Unknown author)+','Unknown author',by)
    by={'stone_sun':'Andrew Dunn','suttonship':'Ziko-C','clifford':'Grenavitar','persecuted':'British Library, Cotton Nero D ii'}.get(n,by)
    if not by or by=='?': print('CHECK AUTHOR',n,lic,t);by='Wikimedia Commons'
    M[n]=(by[:58]+('…' if len(by)>58 else ''))+' · '+lic;F.append(f'{n} | {t} | {lic} | {by}');G.setdefault(lic,set()).add(by)
open(H+'full/page/meta.js','w').write('window.META='+json.dumps(M,ensure_ascii=False)+';');open(H+'credits_all.txt','w').write('\n'.join(F))
short=' | '.join(f"{k}: {', '.join(sorted(v))}" for k,v in sorted(G.items()) if 'BY' in k or 'Gov' in k);open(H+'credits_short.txt','w').write(short);print(len(M),'credits, attribution text',len(short),{k:len(v) for k,v in G.items()})
