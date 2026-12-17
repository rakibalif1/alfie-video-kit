import json, re, glob, os, sys
sys.argv = ['x']; 
EP = json.load(open('/home/user/ww2p1video/episode.json')); OUT = '/home/user/ww2p1video/specs'
by = {}
for i, l in enumerate(EP['lines']): by.setdefault(l['scene'], []).append(l)
try: real = json.load(open('/home/user/ww2p1video/audio/lines.json')); print('REAL timings')
except Exception: real = None; print('estimated timings (no voice yet)')
src = open('/home/user/ww2-job/gen_specs_part1.py').read()
T = {}; ns = {}
exec(compile(src.split('# ============ WW2 PART 1 scenes')[0], 'h', 'exec'), ns); T = ns['TIM']
C3KEYS = set(re.findall(r"^\s{4}([a-z_0-9]+): \{", open('/home/user/vid3/src/ww/cast_ww2.js').read(), re.M)) | set(re.findall(r"^\s*([a-z_0-9]+): \{", open('/home/user/vid3/src/ww/cast_ww.js').read(), re.M)) | {'kiran', 'ben', 'chidi'}
bad = 0
names = [n for n in dict.fromkeys(l['scene'] for l in EP['lines'])]
for n in names:
    f = f'{OUT}/{n}.js'
    if not os.path.exists(f): print('MISSING SPEC', n); bad += 1; continue
    sp = json.loads(re.search(r'buildSceneI\("[^"]+", (.*)\);\s*$', open(f).read(), re.S).group(1)); t = T[n][0]; N = len(t)
    if not sp.get('mocap'): print(n, 'no mocap'); bad += 1
    keys = {c['key'] for c in sp['cast']}
    for k in keys:
        if k not in C3KEYS: print(n, 'unknown cast key', k); bad += 1
    spk = {'K': 'kiran', 'B': 'ben', 'W': 'kwame', 'G': 'lepage', 'C': 'churchill', 'X': 'hitler', 'Z': 'stalin', 'D': 'jodl'}
    for l in by[n]:
        if l['who'] in spk and spk[l['who']] not in keys: print(n, 'speaker not in cast', l['who']); bad += 1
    for kind in ('beats', 'cam'):
        for b in sp.get(kind, []):
            l = b.get('l')
            if kind == 'beats' and b.get('key') and b['t'] in ('act', 'enter', 'exit', 'show', 'hide') and b['key'] not in keys: print(n, 'beat key not in cast', b['key']); bad += 1
            if l is None: continue
            if l >= N: print(n, kind, 'l out of range', l, N); bad += 1; continue
            u = b.get('until')
            if u is not None and u >= N: print(n, 'until out of range', u); bad += 1
            if kind == 'beats' and b['t'] in ('card', 'head', 'stamp', 'list', 'map'):
                st = t[l][0] + b.get('dt', 0); end = (t[u][0] + t[u][1]) if u is not None else st + 6
                if st >= end - 0.3: print(n, 'beat starts after its end', b['t'], l, 'dt', b.get('dt'), 'line dur %.1f' % t[l][1]); bad += 1
                if b['t'] == 'map':
                    for p in b.get('pins', []) + b.get('arrows', []):
                        if st + p.get('dt', 0) >= end - 0.5: print(n, 'map item late', p.get('label'), p.get('dt'), 'avail %.1f' % (end - st)); bad += 1
                if b['t'] == 'card' and b['y'] + b['h'] / 2 > 590: print(n, 'card in caption zone', b['html'][:30]); bad += 1
            if kind == 'beats' and b['t'] == 'act' and b.get('dt', 0) > t[l][1] + 0.5: print(n, 'act dt beyond line', b['key'], l, b['dt'], 'line dur %.1f' % t[l][1]); bad += 1
            if kind == 'cam' and b.get('dt', 0) >= t[l][1]: print(n, 'cam dt beyond line', l, b['dt'], 'line dur %.1f' % t[l][1]); bad += 1
print('scenes', len(names), 'problems', bad)
