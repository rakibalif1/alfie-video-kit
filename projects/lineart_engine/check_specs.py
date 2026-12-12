#!/usr/bin/env python3
"""usage: python3 check_specs.py <video_dir>  : lint specs/*.json against the engine vocabulary (locations, cast keys, gags, beat types, camera keys)."""
import json, os, re, sys, glob
E = os.path.dirname(os.path.abspath(__file__)); V = sys.argv[1]
src = lambda f: open(f'{E}/engine/src/{f}').read()
locs = set(re.findall(r"^  (\w+): (?:stubBuilder|campus|lecture|kitchen|highStreet)", src('locations.ts').split('export const LOCATIONS')[1], re.M)) | set(re.findall(r"^  (\w+): stubBuilder\('", src('locations.ts'), re.M)) | {'campus_quad', 'lecture_hall', 'kitchen', 'high_street', 'post_box_doorstep'}
cast_keys = set(re.findall(r"^  (\w+): \{ id:", src('cast.ts'), re.M)) | set(re.findall(r"^  (alif|sam):", src('cast.ts'), re.M))
gags = set(re.findall(r"^  (\w+): \(g", src('locations.ts'), re.M)) | set(re.findall(r"^  (\w+): \(\w+, \w+\)", src('locations.ts'), re.M))
beats = set(re.findall(r"T === '(\w+)'", src('overlays.ts')))
bad = 0
ep = json.load(open(f'{V}/episode.json')); scenes = list(dict.fromkeys(l['scene'] for l in ep['lines']))
for sc in scenes:
    p = f'{V}/specs/{sc}.json'
    if not os.path.exists(p): print('MISSING spec', sc); bad += 1; continue
    d = json.load(open(p)); msgs = []
    if d.get('location') not in locs: msgs.append(f"location {d.get('location')} unknown")
    for c in d.get('cast', []):
        if c['key'] not in cast_keys: msgs.append(f"cast {c['key']} unknown")
    for g in d.get('gags', []):
        n = g if isinstance(g, str) else g['name']
        if n not in gags: msgs.append(f'gag {n} unknown')
    for b in d.get('beats', []):
        if b['type'] not in beats: msgs.append(f"beat type {b['type']} unknown")
        if b['type'] == 'photo' and not glob.glob(f"{V}/inserts/src/{b.get('src', '?')}.*"): msgs.append(f"photo src {b.get('src')} missing in inserts/src")
    for c in d.get('camera', []):
        if 'shot' in c and c['shot'] not in ('wide', 'medium', 'single', 'ots', 'close', 'split'): msgs.append(f"shot {c['shot']} unknown")
    print(('OK  ' if not msgs else 'WARN') , sc, '; '.join(msgs)); bad += bool(msgs)
print('beat types:', sorted(beats)); print('locations:', sorted(locs)); print('gags:', sorted(gags))
