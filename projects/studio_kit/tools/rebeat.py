"""rebeat.py VIDEO.md V : only photos or cards changed? put the new beats into V/timeline.json without a second speech check"""
import sys,json,os
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from speech import parse
f,V=sys.argv[1:3];T=json.load(open(V+'/timeline.json'));p=parse(f);T['meta']=p['meta']|{k:v for k,v in T['meta'].items() if k not in p['meta']}
for a,b in zip(T['scenes'],p['scenes']):
    assert len(a['lines'])==len(b['lines']),'lines changed: run timeline.py'
    for x,y in zip(a['lines'],b['lines']):
        assert [k['w'] for k in x['toks']]==y['toks'],'words changed: run timeline.py';x['beats']=y['beats']
json.dump(T,open(V+'/timeline.json','w'))
