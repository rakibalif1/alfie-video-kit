import json, os
OUT = '/home/user/ww2p1video/specs'
SOFT = '#f4efe0'; WARM = '#ffe066'; BLUE = '#caf0f8'
def H(l, text, until=None, dt=0.2, x=830, y=100, size=50, color='#ffd166', w=800):
    b = {'l': l, 'dt': dt, 't': 'head', 'x': x, 'y': y, 'text': text, 'size': size, 'color': color, 'w': w}
    if until is not None: b['until'] = until
    return b
def C(l, html, until=None, dt=0.3, x=800, y=250, w=640, h=120, size=30, bg=WARM):
    b = {'l': l, 'dt': dt, 't': 'card', 'x': x, 'y': y, 'w': w, 'h': h, 'html': html, 'size': size, 'bg': bg}
    if until is not None: b['until'] = until
    return b
def S(l, text, until=None, dt=0.6, x=800, y=440, w=340, size=44):
    b = {'l': l, 'dt': dt, 't': 'stamp', 'x': x, 'y': y, 'text': text, 'w': w, 'size': size}
    if until is not None: b['until'] = until
    return b
def L(l, title, items, until=None, dt=0.3, x=820, y=250, w=600, stagger=2.0, rowh=52, size=26):
    b = {'l': l, 'dt': dt, 't': 'list', 'x': x, 'y': y, 'w': w, 'title': title, 'items': items, 'stagger': stagger, 'rowh': rowh, 'size': size}
    if until is not None: b['until'] = until
    return b
def M(l, dt=0.0, until=None, dur=None, view='world', groups='MAP1914', **kw):
    b = {'t': 'map', 'l': l, 'dt': dt, 'view': view, 'groups': groups}
    if until is not None: b['until'] = until
    if dur is not None: b['dur'] = dur
    b.update(kw); return b
def TITLE(l, dt=1.5, **kw):   # parchment title card (montage_ww.js)
    b = {'t': 'title', 'l': l, 'dt': dt, 'until': l}; b.update(kw); return b
def CAL(l, rows, lit, last, dt=0.8, **kw):   # left-edge calendar strip (montage_ww.js)
    b = {'t': 'cal', 'l': l, 'dt': dt, 'rows': rows, 'lit': lit, 'last': last}; b.update(kw); return b
def MONT(l, cities, countries, dt=0.0, until=None, **kw):   # map montage: pins drop with the spoken names (montage_ww.js)
    b = {'t': 'montage', 'l': l, 'dt': dt, 'cities': cities, 'countries': countries}
    if until is not None: b['until'] = until
    b.update(kw); return b
def SHOW(l, key, dt=0.0): return {'t': 'show', 'key': key, 'l': l, 'dt': dt}
def CAM(l, shot, dt=0, key=None, dur=0.9, **kw):
    c = {'l': l, 'shot': shot, 'dur': dur}
    if dt: c['dt'] = dt
    if key: c['key'] = key
    c.update(kw); return c
def host(h=190, b=400, hide=False):
    return [dict(key='kiran', x=h, **({'hide': True} if hide else {})), dict(key='chidi', x=b, **({'hide': True} if hide else {}))]
# ---- entrances / exits (beats handled by projects/vid3/src/ww/entrance_ww.js) -------------------------------------------------
EPJ = json.load(open('/home/user/ww2p1video/episode.json'))
SPK = {}
for _l in EPJ['lines']: SPK.setdefault(_l['scene'], []).append(_l['who'])
LETTERS = {'kiran': ['K'], 'ben': ['B'], 'kwame': ['W'], 'lepage': ['G'], 'churchill': ['C'], 'hitler': ['X'], 'stalin': ['Z'], 'jodl': ['D']}
import re as _re
def _words(t): return len(_re.findall(r"[A-Za-z0-9']+", t))
_LJ = '/home/user/ww2p1video/audio/lines.json'
TIM = {}
def _build_tim():
    by = {}
    for i, l in enumerate(EPJ['lines']): by.setdefault(l['scene'], []).append((i, l))
    real = None
    try: real = json.load(open(_LJ))
    except Exception: pass
    for sc, ls in by.items():
        out = []; t = 0.6
        if real and len(real) == len(EPJ['lines']):
            t0 = real[ls[0][0]]['start']
            out = [(real[i]['start'] - t0 + 0.6, real[i]['dur']) for i, _ in ls]
        else:
            for i, l in ls:
                d = _words(l['text']) / 2.35 + 0.35 + {'hush': 0.5, 'sad': 0.4}.get(l.get('emotion'), 0); out.append((t, d)); t += d + 0.3 + l.get('pause', 0)
        TIM[sc] = (out, out[-1][0] + out[-1][1] + 1.0)
_build_tim()
def _timing(scene): return TIM.get(scene, (None, 1e9))
def END(scene, l, back=2.0):   # dt so an event lands `back` s before the end of line l (re-run after the real voice exists)
    T, _ = TIM[scene]; return round(max(0.2, T[l][1] - back), 2)
DEN = {'walk': 2.4, 'pop': 0.9, 'hop': 1.8, 'drop': 1.7, 'rocket': 1.3, 'spin': 1.3, 'dig': 2.4}
DEX = {'walk': 2.2, 'pop': 0.8, 'hop': 1.6, 'spin': 1.1, 'rocket': 1.9, 'balloon': 2.8}
def EN(key, how, l=None, at=None, dt=0, frm='left', ex=None, **kw):
    b = {'t': 'enter', 'key': key, 'how': how, 'from': frm}
    if l is not None: b['l'] = l
    if at is not None: b['at'] = at
    if dt: b['dt'] = dt
    b.update(kw)
    if ex: b['exit'] = ex
    return b
def EX(l=None, how='walk', to='right', dt=0, at=None, **kw):
    b = {'how': how, 'to': to}
    if l is not None: b['l'] = l
    if at is not None: b['at'] = at
    if dt: b['dt'] = dt
    b.update(kw); return b
# per scene: key -> dict(en=[how per visit], frm=side, ex=[how per visit], to=side, first=line to appear at when the character never speaks, silent=True -> walks in at the start, never leaves)
ENT = {
  'hook': {'chidi': dict(en=['pop'], frm='right', ex=['hop'], to='right'), 'kiran': dict(en=['hop'], frm='left', ex=['drop'], to='left')},
  'empires': {'kiran': dict(en=['pop'], frm='left', ex=['walk'], to='left'), 'chidi': dict(en=['drop'], frm='right', ex=['drop'], to='right')},
  'spark': {'chidi': dict(en=['spin'], frm='right', ex=['pop'], to='right'), 'kiran': dict(en=['hop'], frm='left', ex=['walk'], to='left')},
  'stuck': {'chidi': dict(en=['walk'], frm='right', ex=['hop'], to='right'), 'kiran': dict(en=['drop'], frm='left', ex=['rocket'], to='left')},
  'india_quay': {'chidi': dict(en=['hop'], frm='right', ex=['spin'], to='right'), 'kiran': dict(en=['pop'], frm='left', ex=['walk'], to='left')},
  'letters': {'chidi': dict(en=['pop'], frm='right', ex=['drop'], to='right'), 'kiran': dict(en=['hop'], frm='left', ex=['walk'], to='left')},
  'world': {'kiran': dict(en=['pop', 'walk'], frm='left', ex=['hop', 'walk'], to='left'), 'chidi': dict(en=['drop'], frm='right', ex=['pop'], to='right')},
  'boats': {'kiran': dict(en=['pop'], frm='left', ex=['walk'], to='left'), 'chidi': dict(en=['drop'], frm='right', ex=['pop'], to='right')},
  'carriers': {'kiran': dict(en=['hop'], frm='left', ex=['walk'], to='left')},
  'turning': {'kiran': dict(en=['walk'], frm='left', silent=True), 'chidi': dict(en=['walk'], frm='right', silent=True)},
  'turning_quay': {'chidi': dict(en=['rocket'], frm='right', ex=['pop'], to='right'), 'kiran': dict(en=['spin'], frm='left', ex=['hop'], to='left')},
  'eleven': {'chidi': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', first=4)},
  'eleven_bells': {'kiran': dict(en=['walk'], frm='left', silent=True), 'chidi': dict(en=['walk'], frm='right', silent=True)},
  'kept': {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  'taranto': {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  'cost': {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'chidi': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  'payoff': {'kiran': dict(en=['hop'], frm='left', ex=['walk'], to='left'), 'chidi': dict(en=['drop'], frm='left', ex=['walk'], to='left')},
}
def _est_ex(how, x_px, to):
    bx = (x_px - 640) / 118; D = max(3.5, (9.2 - bx) if to == 'right' else (bx + 9.2)); how = {'drop': 'balloon', 'dig': 'rocket'}.get(how, how)
    if how == 'walk': return min(4.6, max(2.0, D / 2.7))
    if how == 'hop': return min(7, max(3, round(D / 1.6))) * 0.62
    return DEX[how]
def _needed(name, key, s, N):
    ls = set(i for i, w in enumerate(SPK.get(name, [])) if w in LETTERS.get(key, []))
    cams = sorted(set(c['l'] for c in s['cam']))
    for c in s['cam']:
        if c.get('key') == key:
            nxt = [x for x in cams if x > c['l']]; ls.update(range(c['l'], (nxt[0] if nxt else N)))
    return sorted(ls)
def _auto(name, s):
    T, D = _timing(name); N = len(SPK.get(name, []))
    for key, o in ENT.get(name, {}).items():
        need = _needed(name, key, s, N)
        if o.get('silent') or not need:
            b = EN(key, o['en'][0], at=o.get('at', 0.3), frm=o['frm']); 
            if o.get('first') is not None: b = EN(key, o['en'][0], l=o['first'], frm=o['frm'])
            s['beats'].append(b)
            if o.get('ex') and not o.get('silent'): s['beats'].append(dict(EX(l=N - 1, how=o['ex'][0], to=o['to']), t='exit', key=key))
            continue
        groups = [[need[0]]]
        for i in need[1:]:
            gap = (T[i][0] - (T[groups[-1][-1]][0] + T[groups[-1][-1]][1])) if T else 0
            (groups[-1].append(i) if gap < 14 else groups.append([i]))
        for v, g in enumerate(groups):
            en = o['en'][v % len(o['en'])]; ex = o.get('ex', [None])[v % len(o.get('ex', [None]))]
            ext = None
            if ex and T:
                t0x = T[g[-1]][0] + T[g[-1]][1] + 0.35; ex_how = {'drop': 'balloon', 'dig': 'rocket'}.get(ex, ex)
                xpx = [c['x'] for c in s['cast'] if c['key'] == key][0]
                if t0x + _est_ex(ex, xpx, o['to']) <= D - 0.15: ext = EX(l=g[-1], how=ex, to=o['to'])
            s['beats'].append(EN(key, en, l=g[0], frm=o['frm'], ex=ext))
def write(name, s, var=None, pre=''):
    managed = set(ENT.get(name, {})) | {b['key'] for b in s['beats'] if b.get('t') in ('enter', 'exit')}
    for c in s['cast']:
        if c['key'] in managed: c.pop('hide', None)
    s['beats'] = [b for b in s['beats'] if not (b.get('t') in ('hide', 'show') and b.get('key') in managed)]
    _auto(name, s)
    hid = [c['key'] for c in s['cast'] if c.pop('hide', False)]
    s['beats'] = [{'t': 'hide', 'key': k} for k in hid] + s['beats']
    txt = ''
    if var is not None: txt += "window.SPVAR = '%s';\n" % var
    txt += pre
    txt += 'buildSceneI(%s, %s);\n' % (json.dumps(name), json.dumps(s, ensure_ascii=False))
    open(f'{OUT}/{name}.js', 'w').write(txt)
# ============ WW2 PART 1 scenes (appended to the WW1 helper head) ============
_w = write
def write(name, s, var=None, pre=''): s['mocap'] = True; return _w(name, s, var, pre)
def host(h=190, b=400, hide=False, kiran=True, ben=True):
    o = []
    if kiran: o.append(dict(key='kiran', x=h, **({'hide': True} if hide else {})))
    if ben: o.append(dict(key='ben', x=b, **({'hide': True} if hide else {})))
    return o
_names = list(dict.fromkeys(l['scene'] for l in EPJ['lines']))
def N(prefix, suffix=None):
    c = [n for n in _names if n.startswith(prefix)]
    if suffix: c = [n for n in c if n.endswith(suffix)]
    else: c = [n for n in c if n.count('_') == min(x.count('_') for x in c)]
    return c[0]
def SPAN(sc, l0, l1): T, _ = TIM[sc]; return round(T[l1][0] - T[l0][0], 2)
ACT = lambda key, l, clip, dt=0.0, **kw: dict(t='act', key=key, l=l, dt=dt, clip=clip, **kw)
ACTOR = lambda l, dt=0.0, x=640, y=62: C(l, 'Words from the historical record, voiced by an actor', until=l, dt=dt, x=x, y=y, w=860, h=62, size=24, bg=SOFT)
NAMECARD = lambda l, who, sub, x, y=478, until=None, dt=0.5, w=640: C(l, who + '<br><span style="font-size:22px">' + sub + '</span>', until=l if until is None else until, dt=dt, x=x, y=y, w=w, h=104, size=27, bg=SOFT)
COMP = lambda l, who, sub, x, y=478, dt=0.5, until=None: C(l, who + '<br><span style="font-size:20px">' + sub + '</span>', until=l if until is None else until, dt=dt, x=x, y=y, w=760, h=110, size=27, bg=SOFT)
cnt = lambda a, b: {'from': a, 'to': b, 'sub': 'Simplified map'}
pre_maps = ("window.MAPWW2A = {'Japan': {color: '#dc8aa2', countries: [392, 410, 408]}, 'China': {color: '#c4574a', countries: [156]}};\n"
            "window.MAPWW2B = {'Germany': {color: '#8a8f86', countries: [276, 40]}, 'Poland': {color: '#c4574a', countries: [616]}, 'France': {color: '#5b80b8', countries: [250]}, 'Soviet Union': {color: '#6c9a58', countries: [643, 804, 112]}};\n")
HW = 'walk'
ENT = {   # scene -> key -> entrance plan (real people and witnesses walk; hosts pop/hop/drop only in light scenes)
  N('s02'): {'kiran': dict(en=['hop'], frm='left', ex=['walk'], to='left'), 'ben': dict(en=['pop'], frm='right', ex=['walk'], to='right')},
  N('s03'): {'kiran': dict(en=['pop'], frm='left', ex=['walk'], to='left')},
  N('s03', 'china'): {'ben': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  N('s04', 'map2'): {'ben': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  N('s05', 'town2'): {'ben': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'gurkha_soldier': dict(en=['walk'], frm='right', silent=True)},
  N('s06', 'letter'): {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'kwame': dict(en=['walk'], frm='right', silent=True)},
  N('s06'): {'kwame': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  N('s07'): {'stalin': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  N('s07', 'airfield'): {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'ulric_cross': dict(en=['walk'], frm='right', silent=True)},
  N('s08'): {'kiran': dict(en=['walk'], frm='right')},
  N('s09', 'reims'): {'jodl': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  N('s09', 'berlin'): {'ben': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'stalin': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  N('s10'): {'lepage': dict(en=['walk'], frm='left', ex=['walk'], to='left'), 'churchill': dict(en=['walk'], frm='right', ex=['walk'], to='right')},
  N('s10', 'alderney'): {'ben': dict(en=['walk'], frm='right', ex=['walk'], to='right'), 'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  N('s10', 'svalbard'): {'kiran': dict(en=['walk'], frm='left', ex=['walk'], to='left')},
  N('s10', 'morotai'): {'ben': dict(en=['walk'], frm='right')},
}
# 1 cold open: the garden ---------------------------------------------------------
s1 = N('s01')
write(s1, dict(set='jungle_garden', cast=[dict(key='nakamura', x=780)], gags=[],
  cam=[CAM(0, 'low', key='nakamura', len=6, dur=0.01), CAM(1, 'push', key='nakamura', len=7, dur=1.4), CAM(2, 'medium', key='nakamura'), CAM(3, 'close', x=2.45, y=1.55, z=-1.4, tx=2.45, ty=1.62, tz=-4.55, dur=1.3), CAM(4, 'wide', dur=2.2)],
  beats=[ACT('nakamura', 0, 'pickup', loop=True, hold=SPAN(s1, 0, 4) - 0.3), ACT('nakamura', 4, 'listen', dt=0.4),
    C(0, '18 December 1974', until=1, dt=0.3, x=640, y=150, w=640, h=110, size=50, bg=SOFT),
    C(0, 'Morotai, Indonesia', until=1, dt=1.0, x=640, y=250, w=560, h=76, size=30, bg=SOFT),
    NAMECARD(2, 'Teruo Nakamura', 'a real person, shown as a simple figure', 340, until=3, dt=0.6)]), var='')

# 2 the question ---------------------------------------------------------------------
s2 = N('s02')
write(s2, dict(set='map_room', cast=host(190, 400), gags=['map_pin_falls', 'cat_on_map', 'telegraph_boy'],
  cam=[CAM(0, 'top', x=0, z=2, y=9, dur=0.01), CAM(0, 'wide', dt=2.8, dur=1.8), CAM(1, 'medium', key='kiran'), CAM(2, 'wide'), CAM(3, 'medium', key='ben'), CAM(4, 'medium', key='kiran'), CAM(5, 'wide', dur=1.2), CAM(6, 'top', x=0, z=2, y=8, dur=1.2)],
  beats=[C(2, 'Hiroo Onoda<br><span style="font-size:22px">Philippines, March 1974</span>', until=2, dt=0.8, x=840, y=250, w=560, h=120, size=32, bg=SOFT),
    C(5, 'So when did World War Two actually end?', until=5, dt=0.3, x=800, y=170, w=720, h=96, size=34, bg=WARM),
    M(5, 1.5, until=5, view='world', groups=None, legend=False, title='Five endings', counter=cnt(1945, 1974),
      pins=[{'at': [4.03, 49.26], 'label': 'Reims', 'dt': 0.8}, {'at': [13.4, 52.5], 'label': 'Berlin', 'dt': 1.6}, {'at': [156.3, 50.8], 'label': 'Shumshu', 'dt': 2.4}, {'at': [139.8, 35.5], 'label': 'Tokyo Bay', 'dt': 3.2}, {'at': [128.4, 2.3], 'label': 'Morotai', 'dt': 4.0}]),
    TITLE(6, dt=0.5, y=60, h=270, lines=['WORLD WAR 2, SIMPLIFIED', 'THE WAR THAT REFUSED TO END'], sub='Part 1', size=34, w=980)]), var='')

# 3 how it began ---------------------------------------------------------------------
s3 = N('s03')
write(s3, dict(set='city1930s', cast=host(190, 400, ben=False), gags=[],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'wide', dur=1.0), CAM(2, 'medium', key='kiran')],
  beats=[C(0, 'Treaty of Versailles · 1919', until=0, dt=0.5, x=840, y=200, w=640, h=90, size=30, bg=SOFT),
    C(1, 'Great Depression · 1929', until=1, dt=0.5, x=840, y=200, w=640, h=90, size=30, bg=SOFT)]), var='')
s3c = N('s03', 'china')
write(s3c, dict(set='city1930s', cast=host(190, 400), gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'pan', len=9), CAM(2, 'wide', dur=1.2), CAM(3, 'medium', key='ben'), CAM(4, 'medium', key='kiran')],
  beats=[C(0, '1931 · Manchuria', until=0, dt=0.4, x=880, y=130, w=560, h=84, size=30, bg=SOFT),
    M(0, 0.2, until=1, view='asia', groups='MAPWW2A', legend=False, title='Japan in China', counter=cnt(1931, 1937),
      pins=[{'at': [123.4, 41.8], 'label': 'Manchuria, 1931', 'dt': 1.2}, {'at': [116.2, 39.85], 'label': 'Marco Polo Bridge, 1937', 'dt': SPAN(s3c, 0, 1) + 0.6}],
      arrows=[{'from': [135, 36], 'to': [123.4, 41.8], 'color': '#a8332a', 'label': 'Japan', 'dt': 0.6, 'bend': 0.15}, {'from': [123.4, 41.8], 'to': [116.2, 39.85], 'color': '#a8332a', 'label': '', 'dt': SPAN(s3c, 0, 1) + 0.2, 'bend': 0.1}]),
    C(1, '7 July 1937 · Marco Polo Bridge', until=1, dt=0.4, x=880, y=130, w=700, h=84, size=30, bg=SOFT),
    C(2, 'Millions of Chinese people died', until=2, dt=0.6, x=880, y=200, w=640, h=90, size=30, bg=SOFT)]), var='china', pre=pre_maps)

# 4 1939 to 1941 ----------------------------------------------------------------------
s4 = N('s04')
write(s4, dict(set='berlin_reichstag_1939', cast=[dict(key='hitler', x=640)], gags=[],
  cam=[CAM(0, 'establish', len=6, dur=0.01), CAM(0, 'push', key='hitler', len=9, dt=3.0, dur=1.6), CAM(1, 'medium', key='hitler', dur=1.4)],
  beats=[ACT('hitler', 1, 'idle', dt=0.0, loop=True), ACTOR(1, dt=0.0),
    NAMECARD(1, 'Adolf Hitler', 'German parliament · 1 September 1939 · a stylised figure', 330, y=478, dt=0.4, w=700)]), var='')
s4m = N('s04', 'map')
write(s4m, dict(set='map_room', cast=[], gags=['map_pin_falls'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'top', x=0, z=2, y=9, dur=1.2), CAM(2, 'wide', dur=1.0)],
  beats=[C(0, '"...Polish regular soldiers fired on our territory..."<br><span style="font-size:22px">Hitler, 1 September 1939</span>', until=0, dt=0.1, x=640, y=230, w=760, h=150, size=30, bg=SOFT),
    S(0, 'A LIE', until=0, dt=1.4, x=640, y=400, w=340, size=46),
    M(1, 0.0, until=1, view='europe', groups='MAPWW2B', legend=False, title='1 September 1939', counter=cnt(1939, 1939),
      pins=[{'at': [20.9, 52.2], 'label': 'Poland', 'dt': 1.0}], arrows=[{'from': [13.4, 52.5], 'to': [20.5, 52.0], 'color': '#a8332a', 'label': 'Germany invades', 'dt': 0.6, 'bend': 0.1}]),
    C(1, '3 September 1939<br><span style="font-size:22px">Britain and France declare war</span>', until=1, dt=2.2, x=1000, y=500, w=520, h=100, size=26, bg=SOFT),
    M(2, 0.0, until=2, view='europe', groups='MAPWW2B', legend=False, title='June 1940', counter=cnt(1940, 1940),
      pins=[{'at': [2.35, 48.85], 'label': 'France, June 1940', 'dt': 0.8}, {'at': [-0.12, 51.5], 'label': 'Battle of Britain', 'dt': 2.4}], arrows=[{'from': [9.0, 51.0], 'to': [2.35, 48.85], 'color': '#a8332a', 'label': '', 'dt': 0.5, 'bend': 0.1}])]), var='', pre=pre_maps)
s4c = N('s04', 'commons')
write(s4c, dict(set='london_commons_1940', cast=[dict(key='churchill', x=640)], gags=[],
  cam=[CAM(0, 'establish', len=5, dur=0.01), CAM(0, 'medium', key='churchill', dt=2.4, dur=1.5)],
  beats=[ACT('churchill', 0, 'idle2', loop=True), NAMECARD(0, 'Winston Churchill', 'House of Commons · 4 June 1940', 330, dt=1.8, w=620)]), var='')
s4h = N('s04', 'harbour')
write(s4h, dict(set='harbour_sunrise_1940', cast=[dict(key='churchill', x=520)], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(0, 'push', key='churchill', len=END(s4h, 0, 0.5), dt=0.5, dur=1.6)],
  beats=[ACT('churchill', 0, 'point', dt=END(s4h, 0, 5.2)), ACT('churchill', 0, 'fist', dt=END(s4h, 0, 3.4)), ACTOR(0, dt=0.0),
    NAMECARD(0, 'Winston Churchill', '4 June 1940', 1010, dt=0.6, w=460)]), var='')
s4w = N('s04', 'map2')
write(s4w, dict(set='map_room', cast=host(190, 400), gags=['cat_on_map'],
  cam=[CAM(0, 'top', x=0, z=2, y=9, dur=0.01), CAM(1, 'medium', key='ben'), CAM(2, 'medium', key='kiran'), CAM(3, 'top', x=0, z=2, y=8, dur=1.2)],
  beats=[M(0, 0.0, until=0, view='easteurope', groups='MAPWW2B', legend=False, title='22 June 1941', counter=cnt(1941, 1941),
      pins=[{'at': [37.6, 55.7], 'label': 'Soviet Union', 'dt': 1.6}], arrows=[{'from': [20.5, 52.0], 'to': [37.0, 54.5], 'color': '#a8332a', 'label': 'Germany invades', 'dt': 0.6, 'bend': 0.1}]),
    M(3, 0.0, until=3, view='world', groups=None, legend=False, title='7 and 8 December 1941', counter=cnt(1941, 1941),
      pins=[{'at': [-157.95, 21.37], 'label': 'Pearl Harbor, 7 Dec', 'dt': 1.0}, {'at': [121.0, 14.6], 'label': 'Philippines, 8 Dec', 'dt': 3.0}, {'at': [103.85, 1.3], 'label': 'Singapore, 8 Dec', 'dt': 4.4}],
      arrows=[{'from': [139.7, 35.7], 'to': [-157.95, 21.37], 'color': '#a8332a', 'label': '', 'dt': 0.6, 'bend': 0.2}]),
    C(3, 'One war. Every ocean.', until=3, dt=6.0, x=880, y=500, w=520, h=80, size=30, bg=WARM)]), var='')

# 5 an empire's army --------------------------------------------------------------------
s5 = N('s05')
write(s5, dict(set='indian_recruit_town', cast=[dict(key='indian_soldier_ww2', x=640)], gags=[],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(0, 'medium', key='indian_soldier_ww2', dt=3.0, dur=1.4)],
  beats=[ACT('indian_soldier_ww2', 0, 'reach', dt=3.2), C(0, 'More than 2,000,000 volunteers', until=0, dt=0.6, x=900, y=170, w=700, h=96, size=34, bg=SOFT)]), var='')
s5d = N('s05', 'dunkirk')
write(s5d, dict(set='dunkirk_beach_far', cast=[], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(0, 'pan', len=7, dt=0.5, dur=1.0)],
  beats=[C(0, 'Dunkirk 1940<br><span style="font-size:22px">about 300 Muslim soldiers from British India</span>', until=0, dt=0.5, x=840, y=190, w=660, h=116, size=32, bg=SOFT)]), var='')
s5t = N('s05', 'town2')
write(s5t, dict(set='indian_recruit_town', cast=[dict(key='gurkha_soldier', x=900)] + host(190, 400), gags=[],
  cam=[CAM(0, 'medium', key='gurkha_soldier', dur=0.01), CAM(1, 'medium', key='ben'), CAM(2, 'medium', key='kiran')],
  beats=[C(0, 'Gurkhas from Nepal<br><span style="font-size:22px">about 120,000 served (Gurkha Museum)</span>', until=0, dt=0.5, x=400, y=190, w=640, h=116, size=30, bg=SOFT),
    M(0, 1.2, until=0, view='asia', groups=None, legend=False, inset={'x': 820, 'y': 20, 'w': 440, 'h': 260}, pins=[{'at': [84.1, 28.4], 'label': 'Nepal', 'dt': 0.8}])]), var='')
s5c = N('s05', 'colombo')
write(s5c, dict(set='colombo_street', cast=[], gags=[],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(0, 'wide', dt=4.5, dur=1.8)],
  beats=[C(0, 'Colombo · Easter Sunday, 5 April 1942', until=0, dt=0.6, x=840, y=170, w=720, h=90, size=30, bg=SOFT)]), var='')
s5b = N('s05', 'bengal')
write(s5b, dict(set='indian_village', cast=[], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'establish', len=12, dur=2.0)],
  beats=[C(0, 'Bengal 1943', until=0, dt=0.4, x=640, y=170, w=520, h=90, size=40, bg=SOFT),
    C(1, 'About 1.5 to 3 million died<br><span style="font-size:22px">historians still argue about causes and numbers</span>', until=1, dt=1.0, x=640, y=200, w=720, h=120, size=30, bg=SOFT)]), var='')

# 6 Kwame in Burma ---------------------------------------------------------------------
s6 = N('s06')
write(s6, dict(set='burma_jungle', cast=[dict(key='kwame', x=520)], gags=[],
  cam=[CAM(0, 'low', key='kwame', dur=0.01), CAM(1, 'medium', key='kwame', dur=1.4), CAM(2, 'close', key='kwame', dur=1.6), CAM(3, 'wide', dur=1.6), CAM(4, 'wide', dur=1.2)],
  beats=[ACT('kwame', 3, 'point', dt=2.0), COMP(0, 'Kwame Mensah', 'fictional composite, based on real soldiers\' accounts (small details are invented)', 900, until=1, dt=0.5),
    M(3, 1.0, until=3, view='world', groups=None, legend=False, inset={'x': 800, 'y': 20, 'w': 460, 'h': 250}, arrows=[{'from': [-0.2, 5.6], 'to': [94.0, 21.0], 'color': '#a8332a', 'label': 'Gold Coast to Burma', 'dt': 0.8, 'bend': 0.25}]),
    C(4, '81st and 82nd West Africa Divisions', until=4, dt=0.5, x=860, y=170, w=700, h=84, size=28, bg=SOFT)]), var='rain')
s6k = N('s06', 'kohima')
write(s6k, dict(set='kohima_hill', cast=[], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(0, 'pan', len=10, dt=0.4, dur=1.0)],
  beats=[C(0, 'Kohima and Imphal<br><span style="font-size:22px">8 March to 18 July 1944</span>', until=0, dt=0.6, x=840, y=170, w=640, h=116, size=32, bg=SOFT)]), var='')
s6l = N('s06', 'letter')
write(s6l, dict(set='burma_jungle', cast=[dict(key='kwame', x=520)] + host(190, 400, ben=False), gags=[],
  cam=[CAM(0, 'close', key='kwame', dur=0.01), CAM(1, 'medium', key='kwame', dur=1.6), CAM(2, 'medium', key='kiran', dur=1.4), CAM(2, 'wide', dt=END(s6l, 2, 3.0), dur=2.5)],
  beats=[ACT('kwame', 0, 'hurt', dt=0.2, loop=True, hold=SPAN(s6l, 0, 2) - 0.4)]), var='rain')

# 7 the tide turns -------------------------------------------------------------------------
s7 = N('s07')
write(s7, dict(set='map_room', cast=[dict(key='stalin', x=820)], gags=['map_pin_falls'],
  cam=[CAM(0, 'top', x=0, z=2, y=9, dur=0.01), CAM(1, 'wide', dur=1.2), CAM(2, 'medium', key='stalin', dur=1.2), CAM(3, 'top', x=0, z=2, y=8, dur=1.2)],
  beats=[ACT('stalin', 2, 'idle', loop=True),
    M(0, 0.0, until=0, view='world', groups=None, legend=False, title='1942: the tide turns', counter=cnt(1942, 1942),
      pins=[{'at': [-177.4, 28.2], 'label': 'Midway, June 1942', 'dt': 1.0}, {'at': [28.9, 30.8], 'label': 'El Alamein, Oct 1942', 'dt': 5.0}]),
    ACTOR(2, dt=0.0), NAMECARD(2, 'Joseph Stalin', 'Stalingrad, 1942 · a stylised figure', 330, dt=0.5, w=620),
    M(3, 0.0, until=3, view='easteurope', groups=None, legend=False, title='Stalingrad', counter=cnt(1943, 1943), pins=[{'at': [44.5, 48.7], 'label': 'Stalingrad, Feb 1943', 'dt': 0.8}])]), var='')
s7a = N('s07', 'airfield')
write(s7a, dict(set='raf_airfield', cast=[dict(key='ulric_cross', x=800)] + host(190, 400, ben=False), gags=[],
  cam=[CAM(0, 'establish', len=7, dur=0.01), CAM(0, 'medium', key='kiran', dt=4.0, dur=1.2), CAM(1, 'close', key='ulric_cross', dur=1.5), CAM(1, 'wide', dt=END(s7a, 1, 3.5), dur=2.0)],
  beats=[ACT('ulric_cross', 1, 'salute', dt=0.4),
    NAMECARD(0, 'Ulric Cross', 'RAF navigator, Trinidad · real person', 960, y=478, until=1, dt=0.8, w=520),
    C(1, 'Two gallantry medals<br><span style="font-size:22px">DFC and DSO</span>', until=1, dt=1.0, x=980, y=250, w=460, h=116, size=30, bg=SOFT)]), var='')

# 8 the darkest part, told quietly (no cuts, no stamps, no music sting) -----------------
s8 = N('s08')
write(s8, dict(set='quiet_memorial', cast=[dict(key='kiran', x=900, hide=True)], gags=[],
  cam=[CAM(0, 'close', x=0.0, y=1.9, z=8.0, tx=0.0, ty=1.7, tz=-3.4, dur=0.01), CAM(0, 'close', x=0.0, y=1.75, z=3.4, tx=0.0, ty=1.65, tz=-3.4, dt=0.5, dur=SPAN(s8, 0, 3) - 1.0), CAM(3, 'close', x=0.3, y=1.9, z=9.0, tx=0.4, ty=1.45, tz=-1.0, dur=5.0)],
  beats=[C(0, 'Between 1933 and 1945', until=1, dt=1.0, x=1010, y=190, w=480, h=70, size=26, bg=SOFT),
    C(1, 'Six million Jewish men, women and children', until=2, dt=0.8, x=1010, y=290, w=480, h=110, size=26, bg=SOFT),
    C(2, 'Millions of others also murdered', until=3, dt=0.5, x=1010, y=410, w=480, h=84, size=26, bg=SOFT)]), var='')

# 9 1945 -----------------------------------------------------------------------------------
s9 = N('s09')
write(s9, dict(set='berlin_ruins_far', cast=[], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'wide', dur=2.0)],
  beats=[M(0, 0.4, until=0, view='europe', groups='MAPWW2B', legend=False, title='6 June 1944 · D-Day', counter=cnt(1944, 1945),
      pins=[{'at': [-0.8, 49.4], 'label': 'Normandy, 6 June 1944', 'dt': 1.2}], arrows=[{'from': [-1.0, 50.9], 'to': [-0.8, 49.4], 'color': '#5b80b8', 'label': '', 'dt': 0.8, 'bend': 0.1}, {'from': [35.0, 52.0], 'to': [14.0, 52.4], 'color': '#6c9a58', 'label': 'from the east', 'dt': 3.0, 'bend': 0.1}]),
    C(1, '30 April 1945 · Berlin', until=1, dt=0.4, x=840, y=170, w=640, h=84, size=30, bg=SOFT)]), var='', pre=pre_maps)
s9r = N('s09', 'reims')
write(s9r, dict(set='reims_school', cast=[dict(key='jodl', x=700)], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(0, 'close', x=0.2, y=1.55, z=-1.0, tx=0.2, ty=1.08, tz=-3.1, dt=3.0, dur=1.6), CAM(1, 'medium', key='jodl', dur=1.4), CAM(2, 'wide', dur=1.5)],
  beats=[ACT('jodl', 1, 'idle', loop=True), C(0, '7 May 1945 · Reims', until=0, dt=0.4, x=840, y=170, w=620, h=84, size=30, bg=SOFT),
    ACTOR(1, dt=0.0), NAMECARD(1, 'General Alfred Jodl', 'Reims · 7 May 1945 · a stylised figure', 330, dt=0.5, w=640)]), var='')
s9b = N('s09', 'berlin')
write(s9b, dict(set='reims_school', cast=[dict(key='stalin', x=800)] + host(190, 400), gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'medium', key='ben'), CAM(2, 'medium', key='kiran'), CAM(3, 'wide', dur=1.2), CAM(4, 'medium', key='stalin', dur=1.4), CAM(5, 'wide', dur=1.4), CAM(6, 'wide', dur=1.2)],
  beats=[C(0, 'Just after midnight · 9 May 1945 · Berlin', until=0, dt=0.4, x=840, y=170, w=760, h=84, size=28, bg=SOFT),
    {'t': 'watch', 'l': 0, 'dt': 1.2, 'until': 0, 'from': '00:44', 'to': '00:45', 'x': 640, 'y': 340, 'size': 170},
    C(2, 'VE Day · 8 May<br><span style="font-size:22px">Western Europe</span>', until=2, dt=1.0, x=900, y=200, w=420, h=110, size=30, bg=SOFT),
    C(2, 'Victory Day · 9 May<br><span style="font-size:22px">Russia</span>', until=2, dt=2.6, x=900, y=330, w=420, h=110, size=30, bg=SOFT),
    ACT('stalin', 4, 'idle', loop=True), ACTOR(4, dt=0.0), NAMECARD(4, 'Joseph Stalin', '9 May 1945 · a stylised figure', 1000, dt=0.5, w=520),
    C(6, 'VE Day<br>8 May', until=6, dt=0.5, x=420, y=230, w=380, h=110, size=34, bg=WARM),
    C(6, 'Victory Day<br>9 May', until=6, dt=1.4, x=860, y=230, w=380, h=110, size=34, bg=WARM)]), var='berlin')

# 10 the garrisons, the cliffhanger ---------------------------------------------------------
s10 = N('s10')
write(s10, dict(set='channel_island_harbour', cast=[dict(key='lepage', x=520), dict(key='churchill', x=860)], gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'close', key='lepage', dur=1.5), CAM(2, 'wide', dur=1.4), CAM(3, 'push', key='churchill', len=9, dur=1.6)],
  beats=[ACT('lepage', 1, 'reach', dt=0.2), COMP(0, 'Mrs Le Page', 'fictional composite', 250, y=500, dt=0.5, until=1),
    ACTOR(3, dt=0.0), NAMECARD(3, 'Winston Churchill', '8 May 1945', 330, dt=0.5, w=520),
    C(3, '9 May · Guernsey and Jersey free', until=3, dt=2.8, x=960, y=200, w=540, h=84, size=26, bg=SOFT)]), var='')
s10a = N('s10', 'alderney')
write(s10a, dict(set='alderney_beach', cast=host(190, 400), gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'pan', len=10), CAM(2, 'medium', key='ben', dur=1.2), CAM(3, 'medium', key='kiran', dur=1.2)],
  beats=[C(1, '16 May 1945 · Alderney<br><span style="font-size:22px">thousands of mines on the beaches</span>', until=1, dt=0.4, x=840, y=190, w=700, h=116, size=28, bg=SOFT)]), var='')
s10s = N('s10', 'svalbard')
write(s10s, dict(set='svalbard_arctic', cast=host(190, 400, ben=False), gags=[],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'medium', key='kiran', dur=1.4)],
  beats=[C(0, '4 September 1945 · Svalbard', until=0, dt=0.8, x=840, y=170, w=700, h=84, size=30, bg=SOFT)]), var='')
s10m = N('s10', 'morotai')
write(s10m, dict(set='jungle_garden', cast=[dict(key='nakamura', x=780)] + host(300, 400, kiran=False), gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'close', x=2.45, y=1.55, z=-1.4, tx=2.45, ty=1.62, tz=-4.55, dur=1.6), CAM(2, 'medium', key='ben', dur=1.2), CAM(3, 'wide', dur=1.5)],
  beats=[ACT('nakamura', 0, 'pickup', loop=True, hold=SPAN(s10m, 0, 3)),
    TITLE(3, dt=0.5, y=110, h=250, lines=['PART 2', 'THE WAR THAT WOULD NOT STOP'], sub='World War 2, Simplified', size=34, w=960)]), var='')
print('wrote', len(os.listdir(OUT)), 'specs')
