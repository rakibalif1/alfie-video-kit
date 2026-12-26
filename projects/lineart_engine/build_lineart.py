#!/usr/bin/env python3
"""STEP 3 (build). usage: python3 build_lineart.py <video_dir>
Reads  V/episode.json, V/audio/lines.json, V/words.json, V/lip.json, V/specs/<scene>.json
Writes V/segs_la/<scene>/index.html   self-contained page (engine bundle + GSAP + font inlined, deterministic window.renderAt(t))
       V/segs_la/manifest.json        [{scene, t0, t1, dur, frames, location}]  (frame-grid aligned, same style as segs3d)
       V/segs_la/audio_plan.json      scenes, ambience tags and sfx cues for audio_lineart.py
Spec times: {"line": N, "word": K | "text": "nine hundred", "offset": 0.2}  (N = episode line index, K = word index in that line's text)."""
import shutil, base64, json, math, os, re, sys

V = os.path.abspath(sys.argv[1])
E = os.path.dirname(os.path.abspath(__file__))
FPS = int(os.environ.get('FPS', 24))
ep = json.load(open(f'{V}/episode.json'))
lines_meta = json.load(open(f'{V}/audio/lines.json'))
words = {l['i']: l for l in json.load(open(f'{V}/words.json'))['lines']}
lip = {i: l for i, l in enumerate(json.load(open(f'{V}/lip.json'))['lines'])}
warnings = []
warn = lambda s: (warnings.append(s), print('WARN', s))
SPK = {'A': {'key': 'alif', 'name': 'ALIF'}, 'S': {'key': 'sam', 'name': 'SAM'}, 'N': {'key': None, 'name': 'NARRATOR'},
       'X': {'key': 'slick_sid', 'name': 'SID'}, 'F': {'key': 'fake_officer', 'name': 'FAKE OFFICER'}, 'D': {'key': 'debt_collector', 'name': 'COLLECTOR'},
       'O': {'key': 'council_officer', 'name': 'COUNCIL OFFICER'}, 'U': {'key': 'uni_admin', 'name': 'UNI ADMIN'}}   # Video A defaults; override in episode.speakers
SPK.update({k: {**SPK.get(k, {}), **v} for k, v in ep.get('speakers', {}).items()})
NARR = ep.get('narrator', 'N')
if NARR in SPK and NARR != 'N': SPK[NARR]['key'] = None


def speaker(who):
    s = SPK.get(who)
    if s is None: return {'key': who.lower(), 'name': who.upper()}
    return {'key': s.get('key'), 'name': s.get('name') or (s.get('key') or who).upper()}


def norm(w): return re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))


def frame(t): return round(t * FPS) / FPS


# ------------------------------------------------------------------ scenes
order = []
for i, l in enumerate(ep['lines']):
    if l['scene'] not in order: order.append(l['scene'])
SC = {}
for sc in order:
    idx = [i for i, l in enumerate(ep['lines']) if l['scene'] == sc]
    SC[sc] = {'idx': idx, 'first': words[idx[0]]['start'], 'last': max(words[i]['end'] for i in idx), 'pause': max(float(ep['lines'][idx[-1]].get('pause', 0)), 0)}
vo_end = lines_meta[-1]['start'] + lines_meta[-1]['dur']
bounds = {}
t = 0.0
for k, sc in enumerate(order):
    nxt = SC[order[k + 1]]['first'] if k + 1 < len(order) else None
    end = (SC[sc]['last'] + (nxt - SC[sc]['last']) * 0.5) if nxt is not None else max(vo_end, SC[sc]['last']) + 0.9 + SC[sc]['pause'] * 0.3
    if nxt is not None: end = max(end, SC[sc]['last'] + 0.35)
    t1 = frame(end); bounds[sc] = (frame(t), t1); t = t1


def resolve(at, scene, default_line=None, end=False):
    """-> absolute seconds"""
    if at is None: return None
    if isinstance(at, (int, float)): return bounds[scene][0] + float(at)
    off = float(at.get('offset', 0))
    if 'seconds' in at and 'line' not in at and 'text' not in at: return bounds[scene][0] + float(at['seconds'])
    cand = [at['line']] if 'line' in at else SC[scene]['idx']
    if 'text' in at:
        want = [norm(x) for x in at['text'].split() if norm(x)]
        for li in cand:
            ws = words[li]['words']; toks = [norm(w['w']) for w in ws]
            for j in range(0, len(toks) - len(want) + 1):
                if toks[j:j + len(want)] == want:
                    return (ws[j + len(want) - 1]['t1'] if end else ws[j]['t0']) + off
        warn(f'text "{at["text"]}" not found in lines {cand} (scene {scene}); using line start'); li = cand[0]
        return words[li]['start'] + off
    li = at['line']; ws = words[li]['words']
    if 'word' in at: k = min(int(at['word']), len(ws) - 1); return (ws[k]['t1'] if end else ws[k]['t0']) + off
    return (words[li]['end'] if end else words[li]['start']) + off


def rel(x, scene): return round(x - bounds[scene][0], 3)


def until_of(b, scene, t_abs):
    u = b.get('until', None)
    if u == 'end': return rel(bounds[scene][1], scene) + 5
    if u is None: return rel(t_abs, scene) + float(b.get('dur', b.get('seconds', 4.0)))
    if isinstance(u, (int, float)): return rel(t_abs, scene) + float(u)
    if 'seconds' in u and 'line' not in u and 'text' not in u: return rel(t_abs, scene) + float(u['seconds'])
    return rel(resolve(u, scene, end=False), scene)


# ------------------------------------------------------------------ assets (inlined)
font_b64 = base64.b64encode(open(f'{E}/engine/assets/Kalam-Bold.ttf', 'rb').read()).decode()
engine_js = open(f'{E}/engine/dist/engine.js').read()
gsap_js = open(f'{E}/engine/assets/gsap.min.js').read()

PAGE = '''<!doctype html><html><head><meta charset="utf-8"><title>%(title)s</title>
<style>@font-face{font-family:Kalam;font-weight:700;src:url(data:font/ttf;base64,%(font)s) format('truetype')}
html,body{margin:0;height:100%%;background:#fdfcf8;overflow:hidden}#stage{position:absolute;inset:0}svg{display:block}text{font-family:Kalam,sans-serif}</style></head>
<body><div id="stage"></div><script>%(gsap)s</script><script>window.__DATA=%(data)s;</script><script>%(engine)s</script></body></html>'''

DEFAULT_CAST = [{'key': 'alif', 'x': 620}, {'key': 'sam', 'x': 350}]
manifest, plan_scenes, sfx = [], [], []
os.makedirs(f'{V}/segs_la', exist_ok=True)
locs = []
for k, sc in enumerate(order):
    t0, t1 = bounds[sc]; dur = round(t1 - t0, 3)
    sp_path = f'{V}/specs/{sc}.json'
    if os.path.exists(sp_path): spec = json.load(open(sp_path))
    else: warn(f'no specs/{sc}.json: using the episode location + both hosts'); spec = {'location': ep.get('locations', {}).get(sc, 'campus_quad')}
    spec.setdefault('location', ep.get('locations', {}).get(sc, 'campus_quad'))
    cast = spec.get('cast') or DEFAULT_CAST
    cast_keys = {c['key'] for c in cast}
    # lines
    L = []
    for i in SC[sc]['idx']:
        e = ep['lines'][i]; sp = speaker(e['who']); w = words[i]
        key = sp['key'] if sp['key'] in cast_keys else None
        if sp['key'] and key is None: warn(f'line {i}: speaker {e["who"]} ({sp["key"]}) is not in scene {sc} cast: heard off-screen')
        cues = [{'t': round(w['start'] + c['t'] - t0, 3), 'shape': c['shape'], **({'s': 1} if c.get('s') else {})} for c in lip[i]['cues']]
        L.append({'i': i, 'who': e['who'], 'speaker': key, 'name': sp['name'], 'emotion': e.get('emotion', 'calm'), 'text': e['text'], 'start': round(w['start'] - t0, 3), 'end': round(w['end'] - t0, 3), 'pause': float(e.get('pause', 0)),
                  'words': [{'w': x['w'], 't0': round(x['t0'] - t0, 3), 't1': round(x['t1'] - t0, 3), 'ti': x['ti']} for x in w['words']], 'cues': cues})
    # spec items with times
    def R(a, **kw): return rel(resolve(a, sc, **kw), sc)
    beats = []
    for b in spec.get('beats', []):
        ta = resolve(b['at'], sc); bb = {kk: vv for kk, vv in b.items() if kk not in ('at', 'until')}
        bb['t'] = rel(ta, sc); bb['until'] = until_of(b, sc, ta)
        def grab(o, what):                                            # copy the insert into segs_la/<scene>/img/ so the page can load it; pass its pixel size for the aspect
            sd = f'{V}/inserts/src'; fn = next((x for x in (f"{o.get('src')}{e}" for e in ('.jpg', '.jpeg', '.png', '.webp')) if os.path.exists(f'{sd}/{x}')), None)
            if not fn: warn(f"{sc}: {what} src '{o.get('src')}' not found in inserts/src"); return
            os.makedirs(f'{V}/segs_la/{sc}/img', exist_ok=True); shutil.copy(f'{sd}/{fn}', f'{V}/segs_la/{sc}/img/{fn}'); o['img'] = f'img/{fn}'
            try:
                from PIL import Image
                o['iw'], o['ih'] = Image.open(f'{sd}/{fn}').size
            except Exception: pass
        if bb.get('type') == 'photo': grab(bb, 'photo')
        if bb.get('type') == 'collage':
            bb['items'] = [dict(i2) for i2 in bb.get('items', [])]
            for i2 in bb['items']: grab(i2, 'collage item')
        for kk in [k2 for k2 in bb if k2.endswith('At') and isinstance(bb[k2], (dict, int, float))]: bb[kk] = R(bb[kk])
        for it in bb.get('items', []) if isinstance(bb.get('items'), list) else []:
            if isinstance(it, dict) and 'at' in it: it['t'] = R(it.pop('at'))
        for it in bb.get('pins', []) if isinstance(bb.get('pins'), list) else []:
            if isinstance(it, dict) and 'at' in it: it['t'] = R(it.pop('at'))
        for it in bb.get('callouts', []) if isinstance(bb.get('callouts'), list) else []:
            if isinstance(it, dict) and 'at' in it: it['t'] = R(it.pop('at'))
        beats.append(bb)
    acts = []
    for a in spec.get('acts', []):
        aa = {kk: vv for kk, vv in a.items() if kk != 'at'}; aa['t'] = R(a['at']); acts.append(aa)
    camera, freezes, punches = [], [], []
    for c in spec.get('camera', []):
        tt = R(c['at']) if 'at' in c else 0
        if 'freeze' in c:                                            # freeze frame (+ optional caption, soft record scratch)
            freezes.append({'t': tt, 'dur': float(c['freeze'])})
            if c.get('caption'): beats.append({'type': 'meme', 'text': c['caption'], 'x': c.get('x', 480), 'y': c.get('y', 105), 't': tt, 'until': tt + float(c['freeze']) + 0.3, **({'on': c['on']} if c.get('on') else {})})
            if c.get('scratch', True): sfx.append(['scratch', round(tt + t0, 3), 0.6])
            continue
        if 'shot' not in c and 'punch' in c:                         # zoom punch without a cut
            punches.append({'t': tt, 'amt': 0.16 if c['punch'] is True else float(c['punch'])}); sfx.append(['thud', round(tt + t0, 3), 0.4]); continue
        cc = {kk: vv for kk, vv in c.items() if kk != 'at'}; cc['t'] = tt; cc.setdefault('move', 'cut'); camera.append(cc)
        if c.get('whip'): sfx.append(['whoosh', round(tt + t0 - 0.12, 3), 0.5])
    for c in cast:
        c = dict(c)
    cast2 = []
    for c in cast:
        c = dict(c)
        if 'enter' in c and isinstance(c['enter'].get('at'), (dict, int, float)): c['enter'] = {**c['enter'], 'at': R(c['enter']['at'])}
        if 'moves' in c: c['moves'] = [{'t': R(m['at']), 'x': m['x']} for m in c['moves']]
        cast2.append(c)
    extras = []
    for x in spec.get('extras', []):
        x = dict(x)
        if isinstance(x.get('at'), (dict,)): x['at'] = R(x['at'])
        extras.append(x)
    tones = [{'t': R(x['at']), 'tod': x['tod']} for x in spec.get('tones', [])]
    for bb2 in beats:                                              # keyed times inside beats (grin steps, house rooms, calendar items)
        for key in ('steps', 'rooms'):
            for it in bb2.get(key, []) or []:
                if isinstance(it, dict) and isinstance(it.get('at'), (dict, int, float)): it['t'] = R(it.pop('at'))
    gags = [g if isinstance(g, str) else {**g, **({'at': R(g['at'])} if isinstance(g.get('at'), dict) else {})} for g in spec.get('gags', [])]
    loc = spec.get('location', 'campus_quad'); locs.append(loc)
    data = {'scene': sc, 'dur': dur, 'fps': FPS, 'location': loc, 'tod': spec.get('tod', 'day'), 'weather': spec.get('weather', 'clear'), 'crowd': spec.get('crowd', 'normal'), 'replaceCrowd': bool(spec.get('replace_crowd')),
            'glow': spec.get('glow'), 'pace': spec.get('pace'), 'tones': tones, 'freezes': freezes, 'punches': punches, 'seed': spec.get('seed', k + 1), 'cast': cast2, 'extras': extras, 'gags': gags, 'camera': camera, 'beats': beats, 'acts': acts, 'lines': L, 'keepOut': spec.get('keep_out', []),
            'badge': bool(ep.get('badge', False)) and bool(spec.get('badge', True)), 'month': ep.get('month', ''), 'closeZoom': spec.get('close_zoom'), 'wind': bool(spec.get('wind')), 'birds': spec.get('birds')}
    for dkey in [x for x in data if data[x] is None]: del data[dkey]
    # sfx cues (global times) for the audio step
    for b in beats:
        tg = round(b['t'] + t0, 3)
        typ = {'card': 'paper', 'letter': 'paper', 'note': 'paper', 'doc': 'paper', 'stamp': 'stamp', 'number': 'pop', 'tag': 'pop', 'banner': 'whoosh', 'arrow': 'swish', 'map': 'paper', 'strip': 'pop', 'search': 'tick', 'chat': 'pop', 'tick': 'chime', 'cross': 'thud', 'list': 'paper', 'meme': 'pop', 'price': 'pop', 'clapper': 'thud', 'calendar': 'paper', 'house': 'pop', 'videocall': 'pop', 'grin': 'pop', 'throw': 'swish', 'collage': b.get('sfx', 'thud')}.get(b['type'])
        if b['type'] == 'sfx': typ = b.get('name', 'pop')
        if b['type'] == 'collage':                                    # slam = thud (+ paper rustle), slide-out = paper, one tick per ransom letter
            sfx.append(['paper', round(tg + 0.02, 3), 0.6]); sfx.append(['paper', round(b['until'] + t0 - 0.3, 3), 0.5])
            if b.get('word'):
                for j, ch in enumerate(b['word']):
                    if ch != ' ': sfx.append(['tick', round(t0 + b.get('wordAt', b['t'] + 0.7) + j * 0.09 * 1.0, 3), 0.35])
        if b['type'] == 'throw': sfx.append(['thud', round(tg + float(b.get('dur', 0.7)), 3), 0.6])
        if typ: sfx.append([typ, tg, 0.9 if typ == 'stamp' else 0.7])
        if b['type'] == 'list':
            for j, it in enumerate(b.get('items', [])): sfx.append(['tick', round(tg + (it.get('t', b['t'] + 0.7 + j * 0.7) - b['t']) if isinstance(it, dict) else tg + 0.7 + j * 0.7, 3), 0.5])
        if b['type'] == 'chat':
            for j, it in enumerate(b.get('items', [])): sfx.append(['pop', round(t0 + (it.get('t') if isinstance(it, dict) and 'it' in it else b['t'] + 0.2 + j * b.get('step', 1.8)), 3), 0.5])
    for c in camera:
        if c.get('move') == 'pan': sfx.append(['swish', round(c['t'] + t0, 3), 0.4])
    html = PAGE % {'title': f'{ep.get("title", "video")} {sc}', 'font': font_b64, 'gsap': gsap_js, 'data': json.dumps(data), 'engine': engine_js}
    d = f'{V}/segs_la/{sc}'; os.makedirs(d, exist_ok=True)
    open(f'{d}/index.html', 'w').write(html)
    json.dump(data, open(f'{d}/data.json', 'w'))
    prev_loc = locs[k - 1] if k else None
    data['fadeIn'] = (k == 0) or prev_loc != loc
    nxt_spec = None
    manifest.append({'scene': sc, 't0': t0, 't1': t1, 'dur': dur, 'frames': round(dur * FPS), 'location': loc})
    plan_scenes.append({'name': sc, 't0': t0, 't1': t1, 'amb': loc, 'tod': data['tod'], 'weather': data['weather']})
# fade flags need the next scene's location: patch the pages (cheap re-write of the data blob)
for k, m in enumerate(manifest):
    d = f'{V}/segs_la/{m["scene"]}'; data = json.load(open(f'{d}/data.json'))
    data['fadeIn'] = (k == 0) or manifest[k - 1]['location'] != m['location']; data['fadeOut'] = (k == len(manifest) - 1) or manifest[k + 1]['location'] != m['location']
    html = PAGE % {'title': f'{ep.get("title", "video")} {m["scene"]}', 'font': font_b64, 'gsap': gsap_js, 'data': json.dumps(data), 'engine': engine_js}
    open(f'{d}/index.html', 'w').write(html); json.dump(data, open(f'{d}/data.json', 'w'))
json.dump(manifest, open(f'{V}/segs_la/manifest.json', 'w'), indent=1)
json.dump({'scenes': plan_scenes, 'dur': manifest[-1]['t1'], 'sfx': sorted(sfx, key=lambda x: x[1]), 'voice': f'{V}/audio/vo.wav'}, open(f'{V}/segs_la/audio_plan.json', 'w'), indent=1)
json.dump(warnings, open(f'{V}/segs_la/build_warnings.json', 'w'), indent=1)
print('built', len(manifest), 'scenes,', round(manifest[-1]['t1'], 2), 's,', len(warnings), 'warnings')
