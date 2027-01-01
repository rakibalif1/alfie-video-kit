#!/usr/bin/env python3
"""Validate specs: JSON parses, scene is in episode.json, every {line,text} anchor occurs in that line, line belongs to the scene.
Lines in the spec files are EPISODE line indices (what build_lineart.py resolves); the generator in gen/ writes them from scene-relative ones."""
import json, re, sys, glob, os
D = '/home/user/studentA'
EP = json.load(open(f'{D}/episode.json')); L = EP['lines']
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
bad = 0
def err(f, m):
    global bad; bad += 1; print(f'ERR {os.path.basename(f)}: {m}')
def walk(o, f, sc, path=''):
    if isinstance(o, dict):
        if 'line' in o or 'text' in o and set(o) <= {'line', 'text', 'offset', 'word'}:
            chk(o, f, sc, path)
        for k, v in o.items():
            if k == 'at' or k == 'until' or k.endswith('At'): pass
            walk(v, f, sc, path + '/' + k)
    elif isinstance(o, list):
        for i, v in enumerate(o): walk(v, f, sc, f'{path}[{i}]')
def chk(a, f, sc, path):
    if 'line' in a:
        i = a['line']
        if not (0 <= i < len(L)) or L[i]['scene'] != sc: return err(f, f'{path}: line {i} not in scene {sc}')
        cand = [i]
    else: cand = [j for j, l in enumerate(L) if l['scene'] == sc]
    if 'text' in a:
        want = [norm(x) for x in a['text'].split() if norm(x)]
        ok = False
        for j in cand:
            t = [norm(x) for x in L[j]['text'].split() if norm(x)]
            if any(t[k:k + len(want)] == want for k in range(len(t) - len(want) + 1)): ok = True
        if not ok: err(f, f'{path}: text "{a["text"]}" not in line(s) {cand}')
    if 'word' in a and 'line' in a and a['word'] >= len(L[a['line']]['text'].split()): err(f, f'{path}: word index too big')
scenes = sorted({l['scene'] for l in L}); seen = set()
for f in sorted(glob.glob(f'{D}/specs/*.json')):
    sc = os.path.basename(f)[:-5]; seen.add(sc)
    try: s = json.load(open(f))
    except Exception as e: err(f, f'parse: {e}'); continue
    if sc not in scenes: err(f, 'unknown scene'); continue
    walk(s, f, sc)
    for b in s.get('beats', []):
        if 'at' not in b: err(f, f'beat without at: {b.get("type")}')
print('missing specs:', [x for x in scenes if x not in seen])
print('FAIL' if bad else 'OK', bad, 'errors,', len(seen), 'files'); sys.exit(1 if bad else 0)
