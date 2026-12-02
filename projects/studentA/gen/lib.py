import json, sys
EP = json.load(open('/home/user/studentA/episode.json'))
START = {}
for i, l in enumerate(EP['lines']):
    START.setdefault(l['scene'], i)

def A(scene, rel, text=None, **kw):
    """time anchor: rel = zero-based line index within the scene; engine needs the episode index, so it is converted here."""
    d = {'line': START[scene] + rel}
    if text is not None: d['text'] = text
    d.update(kw)
    return d

def write(scene, spec):
    json.dump(spec, open(f'/home/user/studentA/specs/{scene}.json', 'w'), indent=1, ensure_ascii=False)
    print('wrote', scene)
