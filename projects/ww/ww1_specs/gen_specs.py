import json, os
OUT = '/home/user/ww1video/specs'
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
EPJ = json.load(open('/home/user/ww1video/episode.json'))
SPK = {}
for _l in EPJ['lines']: SPK.setdefault(_l['scene'], []).append(_l['who'])
LETTERS = {'kiran': ['K'], 'chidi': ['B'], 'jaswant': ['J'], 'jaswant_letter': ['J'], 'kamau': ['M'], 'samuel': ['S']}
def _timing(scene):   # (line (start, dur) list, scene DUR) read from the built scene page, if it exists
    try:
        import re
        t = open(f'/home/user/ww1video/segs3d/{scene}/index.html').read()
        L = json.loads(re.search(r'LINES\s*=\s*(\[.*?\]);', t, re.S).group(1)); D = float(re.search(r'DUR\s*=\s*([\d.]+)', t).group(1))
        return [(l['start'], l['dur']) for l in L], D
    except Exception: return None, 1e9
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
IA = [[-5.4, 6.2]]

# 1 hook ------------------------------------------------------------------
write('hook', dict(set='westafrica_road', cast=[dict(key='grunshi', x=560)] + host(170, 330, True), gags=['weaver_bird_lead', 'goat_termite'],
  cam=[CAM(0, 'low', key='grunshi', len=6, dur=0.01), CAM(1, 'establish', len=7), CAM(2, 'wide', dur=1.2), CAM(3, 'pan', len=8, x=560 and -2), CAM(4, 'medium', key='grunshi'), CAM(5, 'medium', key='chidi'), CAM(6, 'medium', key='kiran'), CAM(7, 'push', key='kiran', len=5), CAM(8, 'wide', dt=0.5), CAM(9, 'establish', len=8)],
  beats=[EN('grunshi', 'walk', at=0.0, frm='left', d=3.0, ex=EX(l=4, how='walk', to='right')),
    C(0, '7 AUGUST 1914', until=1, dt=1.0, x=640, y=118, w=640, h=120, size=52, bg=SOFT),
    C(0, 'Togoland, West Africa', until=1, dt=1.7, x=640, y=222, w=600, h=76, size=32, bg=SOFT),
    C(4, 'Alhaji Grunshi<br><span style="font-size:22px">Gold Coast Regiment</span>', until=4, dt=0.5, x=360, y=478, w=660, h=104, size=27, bg=SOFT),
    H(7, 'THE REAL QUESTION', until=7, dt=0.2),
    L(8, 'WHO GOT PULLED IN?', ['Farmers from Punjab', 'Porters from Kenya', 'Volunteers from Jamaica'], until=8, dt=0.6, stagger=2.2, x=1050, w=400, y=170),
    TITLE(9, dt=1.5, y=90, h=250)]), var='')

# 2 empires ---------------------------------------------------------------
write('empires', dict(set='map_room', cast=host(190, 400), gags=['map_pin_falls', 'cat_on_map', 'telegraph_boy'],
  cam=[CAM(0, 'top', x=0, z=2, y=9, dur=0.01), CAM(0, 'wide', dt=3.5, dur=1.8), CAM(1, 'wide'), CAM(2, 'medium', key='chidi'), CAM(3, 'medium', key='kiran'), CAM(4, 'wide'), CAM(5, 'top', x=0, z=2, y=8, dur=1.2), CAM(6, 'wide', dt=0.5)],
  beats=[M(1, 0.0, until=1, view='world', title="Empires = the war's wiring", counter=dict(**{'from': 1914, 'to': 1914, 'sub': 'Simplified map'})),
    H(2, "EMPIRES = THE WAR'S WIRING", until=3, dt=0.2, x=640, y=60, size=42, w=1100),
    M(4, 0.0, until=6, view='africa', title='Togoland, August 1914', counter=dict(**{'from': 1914, 'to': 1914, 'sub': 'Simplified map'}), legend=False,
      pins=[{'at': [3.4, 6.5], 'label': 'Lagos', 'dt': 0.8}, {'at': [74.3, 31.5], 'label': 'Lahore', 'dt': 1.6}, {'at': [1.2, 6.5], 'label': 'Togoland', 'dt': 5.0}, {'at': [0.6, 7.2], 'label': 'Kamina radio station', 'dt': 7.5}],
      arrows=[{'from': [-0.2, 5.6], 'to': [1.0, 6.4], 'color': '#a8332a', 'label': 'Gold Coast patrol', 'dt': 5.5, 'bend': 0.1}])]))

# 3 spark -----------------------------------------------------------------
write('spark', dict(set='city1914', cast=host(190, 430), gags=['pigeon_cap', 'waiter_glass', 'kids_sticks_called_in'],
  cam=[CAM(0, 'establish', len=7, dur=0.01), CAM(0, 'medium', dt=7, x=1.8, y=1.7, z=-0.2, tx=1.8, ty=1.5, tz=-5, dur=1.2), CAM(1, 'wide'), CAM(3, 'wide', dur=1.0), CAM(4, 'push', key='kiran', len=5), CAM(5, 'wide', dt=0.3), CAM(6, 'low', len=6)],
  beats=[C(0, '28 June 1914 · Sarajevo', until=0, dt=0.6, y=200, w=560, h=100, size=34),
    M(1, 0.5, until=2, view='europe', title='Alliances: the dominoes fall', counter={'from': 1914, 'to': 1914, 'sub': '28 July to 4 August'}, legend=False,
      pins=[{'at': [16.4, 48.2], 'label': 'Austria-Hungary', 'dt': 0.5}, {'at': [20.5, 44.8], 'label': 'Serbia', 'dt': 1.5}, {'at': [30.3, 59.9], 'label': 'Russia', 'dt': 3.0}, {'at': [13.4, 52.5], 'label': 'Germany', 'dt': 4.5}, {'at': [2.35, 48.9], 'label': 'France', 'dt': 6.0}, {'at': [-0.1, 51.5], 'label': 'Britain', 'dt': 8.5}],
      arrows=[{'from': [16.4, 48.2], 'to': [20.5, 44.8], 'color': '#9d75ab', 'dt': 1.5, 'bend': 0.1}, {'from': [30.3, 59.9], 'to': [20.5, 44.8], 'color': '#6c9a58', 'dt': 3.0, 'bend': 0.15}, {'from': [13.4, 52.5], 'to': [16.4, 48.2], 'color': '#6b6f68', 'dt': 4.5, 'bend': 0.1}, {'from': [2.35, 48.9], 'to': [30.3, 59.9], 'color': '#5b80b8', 'dt': 6.0, 'bend': 0.2}, {'from': [-0.1, 51.5], 'to': [4.35, 50.85], 'color': '#c4574a', 'dt': 8.5, 'bend': 0.1}]),
    L(3, 'ALLIANCES = DOMINOES', ['Austria-Hungary', 'Serbia', 'Russia', 'Germany', 'France', 'Britain'], until=4, dt=0.8, x=1050, w=400, y=200, stagger=1.3, rowh=44, size=24),
    S(5, 'OVER BY CHRISTMAS?', until=5, dt=1.0, x=800, y=440, w=520, size=40),
    H(6, 'IT LASTED MORE THAN FOUR YEARS', until=6, dt=0.3, size=44)]), var='1914')

# 4 stuck -----------------------------------------------------------------
FRONT = [[2.75, 51.13], [2.88, 50.85], [2.88, 50.68], [2.78, 50.29], [2.65, 50.0], [3.0, 49.58], [3.32, 49.38], [4.03, 49.25], [5.38, 49.16], [5.55, 48.88], [6.3, 48.7], [7.0, 48.3], [7.3, 47.5]]
write('stuck', dict(set='trench_line', cast=host(190, 420), gags=['larks_rise', 'mule_carrot'],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(1, 'pan', len=10, x=0), CAM(2, 'wide'), CAM(3, 'medium', key='chidi'), CAM(4, 'medium', key='kiran'), CAM(5, 'wide', dt=0.3), CAM(6, 'push', key='kiran', len=6)],
  beats=[M(0, 2.5, until=0, view='westfront', legend=False, title='Germany: the quick-win plan', arrows=[{'from': [6.3, 50.9], 'to': [3.6, 48.9], 'color': '#6b6f68', 'label': 'German advance', 'dt': 0.8, 'bend': 0.1}]),
    M(1, 0.0, until=2, view='westfront', legend=False, title='From the sea to Switzerland', counter={'from': 1914, 'to': 1914, 'sub': 'Simplified map'}, arrows=[{'from': [6.3, 50.9], 'to': [3.6, 48.9], 'color': '#6b6f68', 'label': 'German advance', 'dt': 0.3, 'bend': 0.1}], pins=[{'at': [3.5, 48.85], 'label': 'Marne, Sept 1914', 'dt': 1.8}], front={'pts': FRONT, 'dt': 6.0, 'label': 'Western Front'}),
    H(5, 'WORN DOWN. NEEDS MEN. FAST.', until=5, dt=0.3, size=46),
    M(6, 0.5, until=6, view='world', title='Nearest big trained army: India', arrows=[{'from': [74.0, 30.5], 'to': [2.0, 49.5], 'color': '#c4574a', 'label': 'India', 'dt': 1.0, 'bend': 0.2}], legend=False)]), var='day')

# 5 india (village) + india_quay (harbour)
write('india', dict(set='indian_village', cast=[dict(key='jaswant', x=500)], gags=['buffalo_garland'],
  cam=[CAM(0, 'medium', key='jaswant', dur=0.01), CAM(0, 'wide', dt=3.0, dur=1.2), CAM(1, 'close', key='jaswant', dur=1.2)],
  beats=[EN('jaswant', 'dig', at=0.0),
    C(0, 'Jaswant Singh<br><span style="font-size:22px">fictional composite, based on real soldiers\' letters</span>', until=0, dt=0.4, x=360, y=478, w=660, h=104, size=27, bg=SOFT),
    H(1, 'OUR FAMILY HAS ALWAYS SERVED', until=1, dt=0.8, size=40, color='#f4efe0')]), var='')
write('india_quay', dict(set='harbour', cast=host(190, 400), gags=['child_sweet_quay', 'cook_vs_gull'],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(1, 'pan', len=8), CAM(2, 'medium', key='chidi'), CAM(3, 'medium', key='kiran'), CAM(4, 'wide', dt=0.3)],
  beats=[C(0, 'Late September 1914', until=0, dt=0.3, y=200, w=520, h=90, size=34),
    M(0, 3.0, until=0, view='world', legend=False, title='Punjab to Marseille', arrows=[{'from': [74.3, 31.0], 'to': [5.4, 43.3], 'color': '#c4574a', 'label': 'India to Marseille', 'dt': 0.8, 'bend': 0.15}], pins=[{'at': [5.4, 43.3], 'label': 'Marseille', 'dt': 2.0}]),
    C(1, 'Almost a third<br><span style="font-size:22px">of the British force in France, end of 1914</span>', until=1, dt=0.5, y=150, w=640, h=130, size=34),
    H(4, 'WELL OVER 1,000,000 SERVED', until=4, dt=0.3, size=46),
    S(4, 'VOLUNTEERS', until=4, dt=2.0, x=800, y=300, w=420, size=40)]), var='')

# 6 khudadad -----------------------------------------------------------------
write('khudadad', dict(set='trench_line', cast=[dict(key='khudadad', x=470)], gags=['robin_sandbag'],
  cam=[CAM(0, 'establish', len=7, dur=0.01), CAM(1, 'push', key='khudadad', len=9), CAM(2, 'medium', key='khudadad'), CAM(3, 'close', key='khudadad', dur=1.5), CAM(4, 'wide', dur=1.8)],
  beats=[EN('khudadad', 'drop', at=0.0, d=1.6, ex=EX(l=4, how='rocket', dt=-1.0, d=1.7, to='right')),
    C(0, 'Hollebeke, Belgium · 31 October 1914', until=0, dt=0.8, x=830, y=200, w=720, h=90, size=30, bg=SOFT),
    C(2, 'Khudadad Khan<br><span style="font-size:22px">129th Baluchis · born in today\'s Pakistan</span>', until=2, dt=0.5, x=360, y=478, w=660, h=104, size=27, bg=SOFT),
    C(4, 'VICTORIA CROSS<br><span style="font-size:22px">first soldier from India to win it</span>', until=4, dt=0.6, x=830, y=250, w=600, h=130, size=34, bg=SOFT)]), var='night')

# 7 letters -------------------------------------------------------------------
write('letters', dict(set='field_hospital', cast=[dict(key='jaswant_letter', x=900)] + host(150, 320), gags=['nurse_tea_trolley', 'turban_lesson', 'gulls_pier'],
  cam=[CAM(0, 'wide', x=0, y=2.6, z=9.5, tx=0, ty=3.6, tz=-2, dur=0.01), CAM(0, 'medium', dt=6, key='jaswant_letter', dur=1.5), CAM(1, 'medium', key='chidi'), CAM(2, 'medium', key='kiran'), CAM(3, 'medium', key='jaswant_letter', dur=1.3), CAM(4, 'wide', dur=1.2), CAM(5, 'pan', len=6), CAM(6, 'medium', key='jaswant_letter'), CAM(7, 'wide', dur=1.5), CAM(8, 'wide', dur=1.8)],
  beats=[EN('jaswant_letter', 'pop', l=3, dt=0.3, cover='blanket', frm='right', ex=EX(l=7, how='pop')),
    C(0, 'Royal Pavilion, Brighton · December 1914', until=0, dt=0.8, x=420, y=200, w=700, h=90, size=30, bg=SOFT),
    C(2, 'Separate kitchens for<br>Hindus, Muslims and Sikhs', until=2, dt=0.8, x=420, y=85, w=620, h=110, size=32, bg=SOFT),
    H(5, 'A BATTLE BECAME A "WEDDING"', until=5, dt=0.3, size=44, color='#f4efe0'),
    {'t': 'hide', 'key': 'kiran', 'l': 7, 'dt': 0.0}, {'t': 'hide', 'key': 'chidi', 'l': 7, 'dt': 0.0},
    C(7, 'Real letter, Brighton hospital, 18 Jan 1915', until=8, dt=0.1, x=400, y=130, w=700, h=70, size=24, bg=SOFT),
    C(7, '"Tell my mother not to go wandering madly because her son, my brother, is dead. To be born and to die is God\'s order."', until=8, dt=0.5, x=400, y=330, w=720, h=210, size=28, bg=SOFT)]), var='', pre="window.KEYMAP = { K: 'kiran', B: 'chidi', J: 'jaswant_letter', M: 'kamau', S: 'samuel' };\n")

# 8 world ---------------------------------------------------------------------
cnt = lambda a, b: {'from': a, 'to': b, 'sub': 'Simplified map'}
write('world', dict(set='map_room', cast=host(190, 400), gags=['cat_on_map', 'map_pin_falls'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'top', x=0, z=2, y=9), CAM(6, 'wide', dt=3), CAM(7, 'medium', key='chidi'), CAM(8, 'medium', key='kiran')],
  beats=[M(1, 0.0, until=1, view='asia', title='China · Tsingtao, November 1914', counter=cnt(1914, 1915), legend=False, pins=[{'at': [120.3, 36.1], 'label': 'Tsingtao, Nov 1914', 'dt': 1.2}], arrows=[{'from': [135, 36], 'to': [121, 36.1], 'color': '#dc8aa2', 'label': 'Japan', 'dt': 0.6, 'bend': 0.15}]),
    M(2, 0.0, until=2, view='mediterranean', title='Gallipoli, Turkey · 1915', counter=cnt(1915, 1915), legend=False, pins=[{'at': [26.3, 40.3], 'label': 'Gallipoli, 1915', 'dt': 1.0}]),
    M(3, 0.0, until=3, view='asia', title='Nepal: never ruled by Britain', counter=cnt(1915, 1915), legend=False, pins=[{'at': [85.3, 27.7], 'label': 'Nepal', 'dt': 1.0}], arrows=[{'from': [85.3, 27.7], 'to': [26.3, 40.3], 'color': '#c4574a', 'label': 'Gurkhas to Gallipoli', 'dt': 2.0, 'bend': 0.2}]),
    M(4, 0.0, until=4, view='asia', title='Kut, Iraq · 1916', counter=cnt(1916, 1916), legend=False, pins=[{'at': [46.0, 32.5], 'label': 'Kut, 1916', 'dt': 1.0}]),
    M(5, 0.0, until=5, view='asia', title='Bengal medics in Iraq', counter=cnt(1916, 1916), legend=False, pins=[{'at': [46.0, 32.5], 'label': 'Field hospital', 'dt': 1.8}], arrows=[{'from': [88.4, 22.6], 'to': [46.0, 32.5], 'color': '#5b80b8', 'label': 'Bengal', 'dt': 0.6, 'bend': 0.2}]),
    M(6, 0.0, until=6, view='africa', title='Cameroon (to Feb 1916) · East Africa', counter=cnt(1916, 1916), legend=False, pins=[{'at': [12.5, 4.5], 'label': 'Cameroon', 'dt': 1.0}, {'at': [36.0, -6.0], 'label': 'East Africa', 'dt': 3.0}, {'at': [79.9, 7.5], 'label': 'Ceylon', 'dt': 5.0}]),
    H(7, "ANYWHERE IT DIDN'T GO?", until=7, dt=0.2, size=48)]), var='')

# 9 boats ---------------------------------------------------------------------
write('boats', dict(set='lake_tanganyika', cast=host(190, 400), gags=['ox_eats_grass', 'hippo_unimpressed', 'canoe_overtakes'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'pan', len=9), CAM(2, 'wide', dt=0.5), CAM(3, 'medium', key='chidi', dt=2.5), CAM(4, 'medium', key='chidi'), CAM(5, 'wide', dt=0.3), CAM(6, 'medium', key='chidi'), CAM(7, 'establish', len=8)],
  beats=[M(2, 0.5, until=2, view='africa', legend=False, title='1915: dragged across Africa', arrows=[{'from': [18.4, -33.9], 'to': [29.7, -4.9], 'color': '#a8332a', 'label': 'Cape Town to Lake Tanganyika', 'dt': 1.0, 'd': 2.2}], pins=[{'at': [29.7, -4.9], 'label': 'Lake Tanganyika', 'dt': 3.5}]),
    C(3, '<s>CAT and DOG</s>', until=4, dt=0.3, y=230, w=520, h=110, size=40, bg=SOFT),
    S(3, 'ADMIRALTY: NO', until=4, dt=1.6, x=800, y=440, w=420, size=38),
    C(5, 'MIMI and TOUTOU', until=6, dt=0.4, y=230, w=560, h=110, size=40, bg=BLUE),
    H(7, 'LAKE TANGANYIKA · DECEMBER 1915', until=7, dt=0.3, size=40)]), var='')

# 10 carriers -------------------------------------------------------------------
write('carriers', dict(set='eastafrica_bush', cast=[dict(key='kamau', x=470), dict(key='kiran', x=250, hide=True)], gags=['boy_runs_column', 'turaco_flash'],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'wide'), CAM(2, 'push', key='kamau', len=7, dur=1.2), CAM(3, 'close', key='kamau', dur=1.5), CAM(4, 'wide', dur=1.5), CAM(5, 'pan', len=8), CAM(6, 'wide'), CAM(7, 'close', key='kamau', dur=1.5), CAM(8, 'medium', key='kiran')],
  beats=[EN('kamau', 'dig', l=2, ex=EX(l=3, how='walk', to='right')), EN('kamau', 'walk', l=7, frm='left', ex=EX(l=7, how='walk', to='right')),
    C(2, 'Kamau<br><span style="font-size:22px">fictional composite, based on real carriers\' accounts</span>', until=2, dt=0.5, x=360, y=478, w=660, h=104, size=27, bg=SOFT),
    C(4, '"Their mothers were crying as they went. We were left weeping, mourning."<br><span style="font-size:22px">Leah Nyamuiru Karuga, 1969</span>', until=4, dt=0.6, x=840, y=210, w=700, h=170, size=28, bg=SOFT),
    C(5, 'over 1,000,000 carriers and labourers<br><span style="font-size:22px">British, East Africa</span>', until=5, dt=0.4, y=220, w=640, h=130, size=32, bg=SOFT),
    C(6, 'Over 100,000 died<br><span style="font-size:22px">mostly from disease and exhaustion</span>', until=6, dt=0.5, y=220, w=640, h=130, size=32, bg=SOFT)]), var='rain')

# 11 turning (map_room) + turning_quay (harbour, atlantic)
write('turning', dict(set='map_room', cast=host(190, 400), gags=['cat_on_map', 'telegraph_boy'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'close', x=0.5, y=1.7, z=4.0, tx=0.5, ty=0.95, tz=2.1, dur=1.2)],
  beats=[H(0, 'TWO THINGS CHANGED THE WAR', until=0, dt=0.8, size=46),
    C(1, 'Zimmermann Telegram<br><span style="font-size:22px">decoded by Room 40</span>', until=1, dt=0.4, y=250, w=620, h=130, size=34)]), var='')
write('turning_quay', dict(set='harbour', cast=host(190, 400), gags=['cook_vs_gull'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'pan', len=8), CAM(2, 'wide'), CAM(3, 'wide', dt=0.3), CAM(4, 'wide', dt=0.5)],
  beats=[M(0, 0.2, until=0, view='world', title='US enters the war · 6 April 1917', counter=cnt(1917, 1918), legend=False, arrows=[{'from': [-74, 40.7], 'to': [-4.5, 48.4], 'color': '#7aa6cf', 'label': 'US troops to France', 'dt': 1.0, 'bend': 0.2}], pins=[{'at': [-77, 38.9], 'label': '6 April 1917', 'dt': 0.6}]),
    M(1, 0.0, until=1, view='easteurope', title='Russia leaves the war · early 1918', counter=cnt(1917, 1918), legend=False, pins=[{'at': [23.7, 52.1], 'label': 'Brest-Litovsk, March 1918', 'dt': 1.0}]),
    H(3, 'ONE LAST HUGE ATTACK', until=3, dt=0.3, size=48),
    M(4, 0.0, until=4, view='westfront', title='From August 1918: the Allies push forward', counter=cnt(1918, 1918), legend=False, arrows=[{'from': [3.0, 49.0], 'to': [4.2, 50.4], 'color': '#c4574a', 'label': 'Allied advance', 'dt': 1.0, 'bend': 0.1}])]), var='atlantic')

# 12 eleven (trench dawn, lines 0-4) + eleven_bells (city bells, lines 0-1)
write('eleven', dict(set='trench_line', cast=[dict(key='civ1914_watch', x=560)] + host(190, 400, True), gags=['larks_rise', 'bugler_friend', 'mist_lift'],
  cam=[CAM(0, 'close', x=-0.5, y=1.2, z=1.3, tx=-0.55, ty=1.1, tz=0.1, dur=0.01), CAM(0, 'wide', dt=6, dur=1.5), CAM(2, 'establish', len=9), CAM(3, 'wide', dt=0.5), CAM(4, 'medium', key='chidi')],
  beats=[SHOW(4, 'chidi'), SHOW(4, 'kiran'),
    C(0, '11 November 1918 · about 5 am: armistice signed', until=0, dt=0.8, y=200, w=760, h=100, size=30, bg=SOFT),
    {'t': 'watch', 'l': 1, 'dt': 0.2, 'until': 2, 'from': '10:55', 'to': '11:00', 'x': 640, 'y': 420, 'size': 250},
    C(2, 'The fighting continued until then', until=2, dt=1.0, x=420, y=450, w=560, h=90, size=30, bg=SOFT),
    H(3, 'SILENCE', until=3, dt=0.6, size=72, color='#f4efe0')]), var='dawn11')
write('eleven_bells', dict(set='city1914', cast=host(190, 430), gags=['baker_rolls'],
  cam=[CAM(0, 'establish', len=6, dur=0.01), CAM(1, 'low', len=5, dur=1.0)],
  beats=[H(0, 'BELLS · CROWDS · RELIEF', until=0, dt=0.3, size=44, color='#f4efe0'),
    C(1, 'Or was it?', until=1, dt=0.5, y=250, w=460, h=110, size=46, bg=SOFT)]), var='bells')

# 13 kept -------------------------------------------------------------------------
write('kept', dict(set='eastafrica_bush', cast=[dict(key='kiran', x=250, hide=True)], gags=['tortoise_parade', 'woman_pot_child'],
  cam=[CAM(0, 'push', len=44, dur=1.0)],   # one very slow push, wide to medium, settled for the last ~4 s
  beats=[SHOW(5, 'kiran'),
    CAL(0, ['%d Nov' % d for d in range(12, 26)], {'l': 2, 'dt': 0.2}, {'l': 3, 'dt': 0.9}, dt=0.8, final='25 Nov \u00b7 Abercorn'),
    C(3, 'Abercorn, Northern Rhodesia (today\'s Mbala, Zambia) · 25 November 1918', until=3, dt=0.3, y=200, w=780, h=110, size=28, bg=SOFT),
    C(4, '1,168 askari (one account) · porters and women too', until=4, dt=0.4, y=200, w=760, h=100, size=30, bg=SOFT),
    C(6, 'Many askari: not paid in cash for almost two years', until=6, dt=0.4, y=220, w=700, h=110, size=28, bg=SOFT),
    dict(C(7, '1964: back pay reportedly sent<br><span style="font-size:22px">one source: Western Front Association</span>', dt=0.4, y=220, w=700, h=130, size=30, bg=SOFT), hold=4.9)]), var='abercorn')

# 14 taranto ------------------------------------------------------------------------
write('taranto', dict(set='italy_camp', cast=[dict(key='samuel', x=470), dict(key='kiran', x=250, hide=True)], gags=['gull_biscuit', 'letter_crate'],
  cam=[CAM(0, 'medium', key='samuel', dur=0.01), CAM(1, 'wide', dur=1.2), CAM(2, 'pan', len=7), CAM(3, 'close', key='samuel', dur=1.5), CAM(4, 'wide', dur=1.5), CAM(5, 'medium', key='samuel'), CAM(6, 'medium', key='kiran')],
  beats=[EN('samuel', 'pop', at=0.0, cover='crate', d=1.6, ex=EX(l=3, how='hop', to='right')),
    C(0, 'Samuel Grant<br><span style="font-size:22px">fictional composite, based on real accounts</span>', until=0, dt=0.5, x=360, y=478, w=660, h=104, size=27, bg=SOFT),
    C(1, 'British West Indies Regiment<br><span style="font-size:22px">over 15,600 volunteers</span>', until=1, dt=0.4, x=830, y=250, w=640, h=130, size=30, bg=SOFT),
    C(2, 'Taranto, Italy · December 1918', until=2, dt=0.2, x=830, y=200, w=560, h=90, size=30, bg=SOFT),
    C(2, 'A pay rise: refused', until=2, dt=2.0, x=830, y=340, w=420, h=90, size=30, bg=SOFT),
    H(4, 'DECEMBER 1918: SOME REFUSED ORDERS', until=4, dt=0.3, size=38, color='#f4efe0'),
    C(5, 'The Caribbean League<br><span style="font-size:22px">formed by sergeants</span>', until=5, dt=0.4, x=830, y=250, w=560, h=130, size=30, bg=SOFT)]), var='')

# 15 cost -------------------------------------------------------------------------------
NEW = {'Poland': {'color': '#c4574a', 'countries': [616]}, 'Czechoslovakia': {'color': '#5b80b8', 'countries': [203, 703]}, 'Austria': {'color': '#9d75ab', 'countries': [40]}, 'Hungary': {'color': '#dba43c', 'countries': [348]}, 'Yugoslavia': {'color': '#6c9a58', 'countries': [688, 191, 705, 70, 499, 807]}, 'Baltic states and Finland': {'color': '#4fa59a', 'countries': [233, 428, 440, 246]}, 'Turkey': {'color': '#b98558', 'countries': [792]}, 'Germany (smaller)': {'color': '#8a8f86', 'countries': [276]}, 'Soviet Russia': {'color': '#d9776b', 'countries': [643, 804, 112]}, 'Mandates (Britain and France)': {'color': '#7aa6cf', 'countries': [760, 422, 368, 376, 400]}}
write('cost', dict(set='city1914', cast=host(190, 400), gags=['child_flower_memorial', 'posters_peel', 'sweeper_cap'],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'wide'), CAM(2, 'pan', len=7), CAM(3, 'medium', key='kiran'), CAM(4, 'medium', key='chidi'), CAM(5, 'close', x=3.9, y=0.95, z=-0.6, tx=3.9, ty=0.8, tz=-2.15, dur=2.5)],
  beats=[C(0, 'About 9 to 10 million soldiers died<br><span style="font-size:22px">civilians: millions more (estimates vary)</span>', until=0, dt=0.8, x=800, y=250, w=700, h=140, size=32, bg=SOFT),
    M(1, 0.0, until=2, view='versailles', groups='MAP1914', only=['Russian Empire', 'German Empire', 'Austro-Hungarian Empire', 'Ottoman Empire'], legend=False, title='Four empires collapse', counter={'from': 1914, 'to': 1919, 'sub': 'Simplified map'}, cracks=True, gstep=0.5,
      then={'dt': 3.6, 'groups': NEW}, pins=[{'at': [21, 52.2], 'label': 'Poland', 'dt': 6.5}, {'at': [32.8, 39.9], 'label': 'Turkey', 'dt': 7.2}]),
    H(4, "WHY WEREN'T WE FREE?", until=4, dt=0.3, size=50, color='#f4efe0')]), var='1919')

# 16 payoff (red road, today) -------------------------------------------------------------
write('payoff', dict(set='westafrica_road', cast=[dict(key='jaswant', x=470, hide=True), dict(key='kamau', x=640, hide=True), dict(key='samuel', x=810, hide=True), dict(key='kiran', x=190, hide=True), dict(key='chidi', x=330, hide=True)], gags=['weaver_bird_lead', 'goat_termite'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'pan', len=8), CAM(3, 'wide'), CAM(4, 'close', key='jaswant', dur=1.5), CAM(5, 'close', key='kamau', dur=1.2), CAM(6, 'close', key='samuel', dur=1.2), CAM(7, 'wide', dur=2.5), CAM(8, 'medium', key='kiran'), CAM(9, 'medium', key='chidi'), CAM(9, 'establish', dt=6, len=8, dur=2.0)],
  beats=[EN('jaswant', 'pop', l=4), EN('kamau', 'dig', l=5), EN('samuel', 'hop', l=6, frm='right'),
    C(0, 'Togo · today', until=0, dt=0.6, x=360, y=520, w=420, h=70, size=28, bg=SOFT),
    L(2, 'WHAT THEY LEFT US', ['A letter from Brighton', 'A carrier\'s load', 'Victoria Cross, 1914', 'The West Indies Regiment'], until=3, dt=0.5, x=1050, w=420, y=170, stagger=1.6, rowh=54),
    H(7, "THE FIRST SHOTS WEREN'T FIRED IN EUROPE", until=7, dt=0.4, size=44, w=1100, x=640),
    MONT(8, [dict(name='Lahore', at=[74.35, 31.55], icon='letter', dx=-13, dy=-24, anchor='end', ix=-6), dict(name='Lagos', at=[3.4, 6.5], icon='load', dx=13, dy=-10, ix=26, iy=14),
             dict(name='Kathmandu', at=[85.3, 27.7], icon='hat', dx=-13, dy=-24, anchor='end', ix=-4, iy=-4), dict(name='Kingston', at=[-76.8, 18.0], icon='badge', dx=-13, dy=-22, anchor='end'),
             dict(name='Dhaka', at=[90.4, 23.8], icon='medal', dx=13, dy=-22, ix=14), dict(name='Accra', at=[-0.2, 5.6], icon='badge', dx=-13, dy=4, anchor='end', ix=-24, iy=24), dict(name='Colombo', at=[79.85, 6.9], icon='letter', dx=13, dy=-22)],
         [586, 566, 524, 388, 50, 288, 144], until=8),
    H(9, 'WHERE DOES YOUR FAMILY\'S STORY BEGIN?', until=9, dt=0.3, size=40, w=1100, x=640),
    C(9, 'Fictional witnesses are composites; all facts are sourced in the description', until=9, dt=2.0, x=640, y=300, w=800, h=110, size=26, bg=SOFT)]), var='today')
print('wrote', len(os.listdir(OUT)))
