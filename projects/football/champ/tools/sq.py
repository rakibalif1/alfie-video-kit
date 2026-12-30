import re,json,unicodedata as u,glob
N=lambda s:u.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
exec(open('names.py').read().split('pg=')[0].split('C=dict')[1].join(['C=dict','']))
R=json.load(open('names.json'));F=[p for p in glob.glob('wiki/*F.C..html') if 'History' not in p]
S={}
for p in F:
    h=open(p).read();ids=[(m.start(),m[1]) for m in re.finditer(r'<h[23][^>]*id="([^"]+)"',h)]
    cur='';loan=''
    for i,(a,n) in enumerate(ids):
        b=ids[i+1][0] if i+1<len(ids) else len(h);x=N(re.sub('<[^>]+>',' ',h[a:b]))
        if re.search(r'(?i)loan',n):loan+=x
        elif re.search(r'(?i)^(current_squad|first[-_]team|squad|players|current_first|first_team_squad|senior)',n) or re.search(r'(?i)current.*(squad|players)',n):cur+=x
    S[p.split('/')[1][:12]]=(cur,loan,len(cur))
print({k:v[2] for k,v in S.items()})
for k,n in R.items():
    c=C[k[:3]].replace('_',' ').lower();q=N(n);s=next(v for a,v in S.items() if a.replace('_',' ').lower().startswith(c[:6]) and (c[:4]!='west' or a.replace('_',' ').lower().startswith(c[:7])))
    w=[a for a,v in S.items() if q in v[0]]
    print(k,n,'OK' if q in s[0] else 'LOAN' if q in s[1] else '-- '+str(w),end=' | ')
print('\n=====')
W=open('want.txt').read();D=json.load(open('cats.json'));allf={f:c for c,L in D.items() for f in L}
for a,v in S.items():
    if v[2]<100:continue
    o={}
    for f,c in allf.items():
        m=re.match(r"^([^\d(,]+?) (?:\d{8}|\d+)",f)
        if m and ' ' in m[1] and N(m[1]) in v[0] and f not in W:o.setdefault(m[1],[]).append(f)
    print('#',a,' ; '.join(f'{n}[{len(l)}] {sorted(l)[0][-22:]}' for n,l in o.items() if n not in R.values()))
