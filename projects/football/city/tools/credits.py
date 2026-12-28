# credits.py : every picture used in film.js -> credits.json {KEY:[title,licence,author,page]}; prints what has no credit
import json,re
H='/home/user/city/';R='/home/user/alfie-video-kit/projects/football/city/';L=json.load(open(H+'lic.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1};S={q[0]:q[1:] for q in (l.strip().split('|') for l in open(H+'cccredits.txt'))}
for k in sorted(set(re.findall(r"'([cx]_\w+)'",open(R+'engine/film.js').read()))):
    if k in W and W[k] in L:q=L[W[k]];C[k]=[W[k],q['lic'],q['by'],q['page']]
    elif k in S:C[k]=[S[k][0],'CC0',S[k][1],S[k][1]]
    else:print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),sorted({v[1] for v in C.values()}))
