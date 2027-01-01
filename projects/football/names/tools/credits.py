# credits.py : every picture in the film -> ../credits.json {raw:[title,licence,author,page]}; prints what has no credit
import json,re,os,glob
H='/home/user/names/';R='/home/user/alfie-video-kit/projects/football/names/';M={}
for f in glob.glob(H+'**/meta.json',recursive=True):
    try:d=json.load(open(f))
    except Exception:continue
    for k,v in d.items():
        if isinstance(v,dict) and 't' in v: M.setdefault(k,[v['t'],v.get('lic',''),v.get('by') or v.get('who') or '',v.get('page') or ''])
def rows(f): return [[x.strip() for x in l.strip().split(' | ')] for l in open(H+f)] if os.path.exists(H+f) else []
for f in ('pa/want.txt','pb/want.txt','nacredits.txt'):
    for q in rows(f):
        if len(q)>=4: M[q[0]]=[q[1],q[2],q[3],next((x for x in q[4:] if x.startswith('http')),'')]
if os.path.exists(R+'credits_extra.json'): M.update(json.load(open(R+'credits_extra.json')))
L=json.load(open(H+'lic.json'))
for f in ('want.txt',):
    for q in rows(f):
        if len(q)>1 and q[1] in L and q[0].startswith('mo_'): v=L[q[1]];M[q[0]]=[q[1],v['lic'],v['by'],v['page']]
for k,o in {'mo_mun3b':'mo_mun3','boarw':'boar','brebr':'breb'}.items(): M[k]=M[o] # straightened / widened copies
S=re.sub(r"\['(mo_\w+)'",r'P.\1 ',open(R+'engine/board.js').read())+open(R+'engine/film.js').read()+open(R+'engine/run.js').read();C={}
for l in open(R+'pics.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)<2 or l.startswith('#') or not re.search(r'P\.%s\b'%re.escape(q[0]),S):continue
    r=q[1]
    if r in M: C[r]=[re.sub(r'\\"','"',M[r][0])]+M[r][1:]
    else: print('NO CREDIT',q[0],r)
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C))
from collections import Counter;print(Counter(v[1] for v in C.values()))
