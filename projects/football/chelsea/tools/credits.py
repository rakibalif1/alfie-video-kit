# credits.py : every picture used in film.js -> credits.json {KEY:[title,licence,author,page]}; prints what has no credit
import json,re
H='/home/user/che/';R='/home/user/alfie-video-kit/projects/football/chelsea/';L=json.load(open(H+'lic.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1};S={q[0]:q[1:] for q in (l.strip().split('|') for l in open(H+'cccredits.txt'))}
N={q[0]:[q[1],q[2],q[3],q[-1]] for q in ([x.strip() for x in l.split(' | ')] for l in []) if len(q)>4}
XC=dict(xst1='stm52',xnt4='nto04',xen2='q02',xro1='q11',xro2='q12',xne1='q15',xen1='q03',xpa1='pp1062',xpa2='pp1060',xpa3='q06')
for k in XC:W[k]=W[XC[k]]
for k in sorted(set(json.load(open(R+'used.json')))&(set(W)|set(S))):
    if k in W and W[k] in L:q=L[W[k]];C[k]=[W[k],q['lic'],q['by'],q['page']]
    elif k in S:C[k]=[S[k][0],'CC0',S[k][1],S[k][1]]
    elif k in N:C[k]=N[k]
    else:print('NO CREDIT',k)
for k,b in dict(obk07='LoopZilla',ogp03='François Haffner',stm30='inkiboo').items():
    if k in C:C[k][2]=b
for k,s in dict(tbo02=1,tbo03=1).items():q=L[W[k]];C[k]=[W[k],q['lic'],q['by'],q['page']]
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),sorted({v[1] for v in C.values()}))
