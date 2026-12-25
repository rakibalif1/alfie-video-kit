#!/usr/bin/env python3
"""Picture repeat check. python3 tools/photo_repeat.py ../NAME/video.md
FAILS when one photo is a background twice in the same video; lists photos other videos already used (swap the most used ones for new)."""
import re,sys,glob,os,collections
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
def P(f): return [w for l in re.findall(r'^\s*>\s*(?:@\S+ )?bg (.+)$',open(f,encoding='utf8').read(),re.M) for w in l.split()]
f=os.path.realpath(sys.argv[1]);me=P(f);use=collections.defaultdict(set)
for g in glob.glob(R+'/*/video.md'):
    if os.path.realpath(g)!=f:
        for p in set(P(g)): use[p].add(g.split('/')[-2])
d=[p for p,n in collections.Counter(me).items() if n>1]
if d: print('FAIL twice in this video:',' '.join(d))
ph=[p for p in dict.fromkeys(me) if not p.startswith('scr_')]
old=sorted([(len(use[p]),p) for p in ph if use[p]],reverse=True)
print(f'{len(ph)} photos, {len(ph)-len(old)} never used in another video, {len(old)} reused:');print(' '.join(f'{p}({n})' for n,p in old))
sys.exit(bool(d))
