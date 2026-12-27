# casecheck.py DIR/full FILM.js : cue words that take a word in other letters (one / One) although the exact spelling comes at another place
import json,re,sys
T=json.load(open(sys.argv[1]+'/tl.json'));S={}
for l in T['lines']:S.setdefault(l['scene'],[]).append(l)
c=lambda s:re.sub(r'[^a-z0-9]','',s.lower());e=lambda s:re.sub(r'[^A-Za-z0-9]','',s);src=open(sys.argv[2]).read();R=set(re.findall(r"(s\d+)\.(\d+):([A-Za-z0-9]+)(?:/(\d))?",src))
for a,i,j,ws in re.findall(r"\b(seg|L|club)\((\d+),(\d+)?[^\[]*\[([^\]]*)\]",src):
    for w in re.findall(r"'([A-Za-z0-9]+)(?:/(\d))?'",ws):R.add(('s'+i,j if a!='club' else '0',w[0],w[1]))
for s,j,w,n in sorted(R):
    try:l=S[s][int(j)]
    except Exception:continue
    m=[x[1] for x in l['words'] if c(x[1]).startswith(c(w))];k=int(n or 1)-1
    if k<len(m) and e(m[k])!=w and any(e(x)==w for x in m):print(f'{s}.{j}:{w}/{k+1} takes',m[k],m)
