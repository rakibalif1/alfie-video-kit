# every picture of the film -> ../credits.json {key:[title,licence,author,page]}
import json,re,os
H='/home/user/ron/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';D=json.load(open(H+'lic.json'));O=json.load(open(H+'cred.json'));C={}
W={q[0].strip():q[1].strip().replace('_',' ') for q in (l.split('|') for l in open(H+'want.txt')) if len(q)>1}
for k in json.load(open(R+'used.json')):
    if k in O:C[k]=O[k]
    elif k in W and W[k] in D:d=D[W[k]];C[k]=[re.sub(r'\.\w+$','',W[k]),d['lic'],re.sub(r'\s+',' ',d['by']).strip() or 'author not stated',d['page']]
    elif k[0]!='_':print('NO CREDIT',k)
for k,n in(('thumb_messi',W['m26c']),('thumb_ronaldo',W['r26b'])):d=D[n];C[k]=[n[:-4],d['lic'],d['by'].strip(),d['page']]
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),[k for k,v in C.items() if not v[2] or v[2]=='?'])
