#!/usr/bin/env python3
"""scene.mjs output on stdin -> which spoken words sit in every too-long still moment. usage: node engine/scene.mjs V | python3 tools/static.py V"""
import json,sys,re
T={s['id']:s for s in json.load(open(sys.argv[1]+'/timeline.json'))['scenes']}
for r in sys.stdin:
    m=re.match(r'(\w+): static ([\d.]+)s from ([\d.]+)s',r)
    if not m: print(r.rstrip());continue
    s=T[m[1]];a=s['t0']+float(m[3]);b=a+float(m[2])
    for l in s['lines']:
        w=[x['w'] for x in l['toks'] if a-.2<=x['a']<=b]
        if w: print(m[1],m[2]+'s','line',l['i'],' '.join(w))
