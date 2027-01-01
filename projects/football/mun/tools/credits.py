# credits.py : every picture in the film -> credits.json {KEY:[title,licence,author,page]}; prints what has no credit
import json,re,os
H='/home/user/mun/';R='/home/user/alfie-video-kit/projects/football/mun/';L=json.load(open(H+'lic.json'));C={};S=open(R+'engine/film.js').read()
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1}
E={}
for l in open(H+'ekcredits.txt'):
    q=[x.strip() for x in l.split(' | ')];lic=q[2].strip('/');lic=('Public domain' if 'publicdomain' in lic else re.sub(r'licenses/([\w-]+)/([\d.]+).*',lambda m:'CC '+m[1].upper()+' '+m[2],lic));E[q[0]]=[q[1],lic,q[3] or q[4],q[5]]
for f in os.listdir(H+'full/page/pics'):
    k=f[:-4]
    if k.startswith('ht_') or not re.search(r"'%s'"%k,S):continue
    if k in E:C[k]=E[k]
    elif k in W and W[k] in L:q=L[W[k]];C[k]=[W[k],q['lic'],q['by'].replace('Unknown author Unknown author','unknown'),q['page']]
    else:print('NO CREDIT',k)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),sorted({v[1] for v in C.values()}))
