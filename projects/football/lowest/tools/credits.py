# credits.py : nacredits + lic2 (Commons) + pb -> projects/football/lowest/credits.json {KEY:[title,licence,author,page]}
import json,re,os,glob
H='/home/user/low/';R='/home/user/alfie-video-kit/projects/football/lowest/';L=json.load(open(H+'lic2.json'));C={}
S=open(R+'engine/film.js').read();rows=lambda f:[[x.strip() for x in l.split('|')] for l in open(H+f) if '|' in l] if os.path.exists(H+f) else []
used=[k[:-4] for k in os.listdir(H+'full/page/pics') if not k.startswith('ht_') and re.search(r"'%s'"%k[:-4],S)]
EX={'pier':['Bournemouth Pier (8721974520).jpg','CC BY-SA 2.0','NMOS332'],'hul1':['Boothferry park last day.jpg','CC BY-SA 2.0','Andy Beecroft'],'eve3':['Hill Dickinson Stadium, Liverpool Waterfront - geograph.org.uk - 8170881.jpg','CC BY-SA 2.0','David Dixon'],'che2':['Chelsea vs Aston Villa (2003) - geograph.org.uk - 7979321.jpg','CC BY-SA 2.0','Mr Ignavy']}
n0={q[0]:q for q in rows('nacredits.txt')};pb={q[0]:q for q in rows('pb/credits.txt')};w={q[0]:q for q in rows('late.txt')};w.update({q[0]:q for q in rows('top.txt')})
for k in used:
    raw=os.path.exists(H+f'raw/{k}.jpg')
    if raw and k in n0: q=n0[k];C[k]=[q[1],q[2],q[3].replace('Fotograaf Onbekend, ',''),q[5]]
    elif raw and k in EX: C[k]=EX[k]+['https://commons.wikimedia.org/wiki/File:'+EX[k][0].replace(' ','_')]
    elif raw and k in w and w[k][1] in L: r=L[w[k][1]];C[k]=[w[k][1],r['lic'],re.sub('Unknown author Unknown author','unknown',r['by']),r['page']]
    elif k in pb: q=pb[k];C[k]=[q[1],q[2],q[3],'']
    else: print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),'of',len(used))
for k,v in sorted(C.items()):
    if not v[0].startswith(('Voetbal','Amsterdam')): print(k,'|',v[0][:70],'|',v[1],'|',v[2][:40])
