# refcheck.py DIR FILM.js : cue words that catch the beginning of another word although the exact word exists in the line
import json,re,sys
T=json.load(open(sys.argv[1]+'/tl.json'));s=open(sys.argv[2]).read();C=lambda x:re.sub(r'[^a-z0-9]','',__import__('unicodedata').normalize('NFD',x).lower())
R=set(re.findall(r"'(s\d+)\.(\d+):([A-Za-z0-9]+)(?:/(\d))?",s))
for m in re.finditer(r"L\((\d+),(\d+),\[([^\]]*)\]",s):
    for w in re.findall(r"'([A-Za-z0-9]+)(?:/(\d))?'",m[3]): R.add(('s'+m[1],m[2],w[0],w[1]))
for a,b,w,n in sorted(R):
    l=[l for l in T['lines'] if l['scene']==a]
    if int(b)>=len(l): continue
    ws=[q for q in l[int(b)]['words'] if C(q[1]).startswith(C(w))];N=int(n or 1)
    if not ws or len(ws)<N: print('MISSING',a,b,w,n);continue
    q=ws[N-1]
    if C(q[1])!=C(w) and any(C(z[1])==C(w) for z in ws): print(f"{a}.{b}:{w}/{n or 1} takes '{q[1]}'",[z[1] for z in ws])
