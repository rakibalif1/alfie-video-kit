"""fake_timeline.py VIDEO.md OUTDIR -> a timeline.json with guessed word times, to look at pages BEFORE the voice exists: then node engine/scene.mjs OUTDIR, ./sheets.sh OUTDIR s1"""
import json,sys,os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from speech import parse
p=parse(sys.argv[1]);os.makedirs(sys.argv[2],exist_ok=True);t=.1;i=0;out=[]
for s in p['scenes']:
    o={k:v for k,v in s.items() if k!='lines'}|dict(t0=round(t-.1,3),lines=[])
    for l in s['lines']:
        a=t;tk=[]
        for w in l['toks']:
            d=.15+.045*len(w)+(.5 if w[0]=='£' else 0);tk.append(dict(w=w,a=round(t,3),b=round(t+d,3)));t+=d
        o['lines'].append(dict(i=i,who=l['who'],emotion=l['emotion'],joke=l['joke'],beats=l['beats'],toks=tk,a=a,b=t));i+=1;t+=.3+(1.2 if l['joke'] else 0)
    o['t1']=round(t-.1,3);out.append(o)
json.dump(dict(meta=p['meta'],scenes=out,total=t),open(sys.argv[2]+'/timeline.json','w'))
