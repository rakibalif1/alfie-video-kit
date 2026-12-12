import json, os
OUT = '/home/user/ww2p2video/specs'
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
    return [dict(key='kiran', x=h, **({'hide': True} if hide else {})), dict(key='ben', x=b, **({'hide': True} if hide else {}))]
def ACT(key, l, clip, dt=0.0, **kw):   # mocap act (mocap_ww.js): clip name, loop/hold optional
    b = {'t': 'act', 'key': key, 'l': l, 'dt': dt, 'clip': clip}; b.update(kw); return b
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
EPJ = json.load(open('/home/user/ww2p2video/episode.json'))
def write(name, s, var=None, pre='', post=''):
    s['mocap'] = True
    managed = {b['key'] for b in s['beats'] if b.get('t') in ('enter', 'exit')}
    for c in s['cast']:
        if c['key'] in managed: c.pop('hide', None)
    hid = [c['key'] for c in s['cast'] if c.pop('hide', False)]
    s['beats'] = [{'t': 'hide', 'key': k} for k in hid] + s['beats']
    txt = ''
    if var is not None: txt += "window.SPVAR = '%s';\n" % var
    txt += pre
    txt += 'buildSceneI(%s, %s);\n' % (json.dumps(name), json.dumps(s, ensure_ascii=False))
    txt += post
    open(f'{OUT}/{name}.js', 'w').write(txt)
cnt = lambda a, b, sub='Simplified map': {'from': a, 'to': b, 'sub': sub}
RIGHT = 880   # cards on the right when hosts stand left
# helper code (run after buildSceneI): a line of extra walkers / props, timed from the scene's own lines
def LT(i): return "(LINES.filter((l) => l.scene === SCN_NAME)[%d] || {start: 0}).start" % i
CODE_LINE_WALKERS = r"""
{ const SCN_NAME = %(name)s, t0 = %(t0)s, N = %(n)d, mk = (k, i) => { const P = makeChar(C3[k]); SCN.add(P.root); return P; };
  const W = []; for (let i = 0; i < N; i++) { const P = mk(%(key)s, i); W.push(P); }
  A3((t) => { W.forEach((P, i) => { const v = %(v)s, x0 = %(x0)s - i * %(gap)s, xe = %(xe)s - i * %(gapE)s, tt = Math.max(0, t - t0 - i * 0.12), x = Math.min(xe, x0 + v * tt), moving = x < xe - 0.001 && t >= t0; P.root.position.set(x, 0, %(z)s + (i %% 2) * 0.35); P.root.rotation.y = %(face)s; P.root.visible = t >= t0 - 0.05 || %(always)s;
      if (moving) walkPose(P, x - x0, 1, i); else if (window.MOCAP) { MOCAP.apply(P, MOCAP.sample('idle' , t + i * 0.7, true)); } else walkPose(P, 0, 1, 0); }); }); }
"""
NM = '"%s"'
# ===== s01 cold open: Shumshu =====
n = 's01_cold_open_shumshu_18_aug'
write(n, dict(set='shumshu_shore', cast=[], gags=[],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'wide', dt=0.3), CAM(2, 'wide', x=0.5, y=1.5, z=5.5, tx=0.0, ty=1.2, tz=-18, dur=1.4), CAM(3, 'wide', dt=0.2), CAM(4, 'wide', x=-1.0, y=1.3, z=4.0, tx=0.5, ty=1.0, tz=-18, dur=1.2), CAM(5, 'establish', len=12)],
  beats=[C(0, '18 AUGUST 1945', until=1, dt=0.4, x=640, y=150, w=620, h=110, size=50, bg=SOFT),
         C(0, 'Shumshu, Kuril Islands', until=1, dt=1.2, x=640, y=264, w=600, h=76, size=32, bg=SOFT),
         C(1, '3 days after Japan said the war was over', until=2, dt=0.6, x=640, y=150, w=860, h=90, size=32, bg=SOFT)]))

# ===== s02 recap and August 1945 (map_room) =====
n = 's02_recap_and_august_1945'
write(n, dict(set='map_room', cast=host(190, 400), gags=['map_pin_falls', 'cat_on_map'],
  cam=[CAM(0, 'establish', len=7, dur=0.01), CAM(1, 'medium', key='ben'), CAM(2, 'top', x=0, z=2, y=9, dur=1.2), CAM(4, 'top', x=0, z=2, y=8.5, dur=1.0), CAM(5, 'medium', key='kiran', dt=0.3), CAM(6, 'close', key='kiran', dur=1.4)],
  beats=[EN('kiran', 'pop', at=0.4, frm='left'), EN('ben', 'drop', at=1.0, frm='right'),
    TITLE(0, dt=0.6, y=110, h=220, lines=['THE WAR THAT', 'REFUSED TO END'], sub='World War 2, Simplified · Part 2'),
    C(2, '6 AUG · HIROSHIMA', until=2, dt=1.2, x=RIGHT + 150, y=170, w=420, h=80, size=30, bg=SOFT),
    C(2, '9 AUG · NAGASAKI', until=2, dt=4.2, x=RIGHT + 150, y=170, w=420, h=80, size=30, bg=SOFT),
    C(3, 'Estimates: 110,000 to 210,000 people', until=3, dt=0.6, x=RIGHT + 100, y=250, w=620, h=90, size=30, bg=SOFT),
    M(2, 0.2, until=2, view='asia', title='6 and 9 August 1945', counter=cnt(1945, 1945), legend=False,
      pins=[{'at': [132.45, 34.39], 'label': 'Hiroshima', 'dt': 2.6}, {'at': [129.87, 32.75], 'label': 'Nagasaki', 'dt': 5.4}]),
    M(3, 0.0, until=3, view='asia', title='Hiroshima and Nagasaki', counter=cnt(1945, 1945), legend=False,
      pins=[{'at': [132.45, 34.39], 'label': 'Hiroshima', 'dt': 0.0}, {'at': [129.87, 32.75], 'label': 'Nagasaki', 'dt': 0.0}]),
    M(4, 0.0, until=4, view='asia', title='8 Aug · Soviet note: war from 9 Aug', counter=cnt(1945, 1945), legend=False,
      pins=[{'at': [132.45, 34.39], 'label': 'Hiroshima', 'dt': 0.0}, {'at': [129.87, 32.75], 'label': 'Nagasaki', 'dt': 0.0}],
      arrows=[{'from': [131.9, 43.1], 'to': [123.5, 44.2], 'color': '#a8332a', 'label': 'Soviet forces into Manchuria', 'dt': 2.0, 'bend': 0.15}, {'from': [118.0, 49.5], 'to': [123.5, 44.2], 'color': '#a8332a', 'dt': 2.4, 'bend': 0.1}])]))

# ===== s03 15 August: the speech (tokyo_radio_room, silent Hirohito beside the radio) =====
n = 's03_15_august_the_speech_tha'
write(n, dict(set='tokyo_radio_room', cast=[dict(key='hirohito', x=720, act='fold')] + host(180, 380, True), gags=[],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(1, 'medium', key='hirohito', dur=1.4), CAM(2, 'push', key='hirohito', len=10), CAM(3, 'close', key='hirohito', dur=1.8), CAM(4, 'medium', key='hirohito', dur=1.5), CAM(5, 'medium', key='ben'), CAM(6, 'medium', key='kiran')],
  beats=[EN('hirohito', 'walk', at=0.2, frm='right', d=2.6),
    EN('ben', 'walk', l=5, frm='left'), EN('kiran', 'walk', l=6, frm='left'),
    C(0, '15 AUG 1945 · NOON', until=0, dt=0.5, x=360, y=150, w=560, h=100, size=44, bg=SOFT),
    C(0, 'Emperor Hirohito<br><span style="font-size:22px">silent figure · words read by the narrator</span>', until=1, dt=3.0, x=360, y=478, w=680, h=104, size=27, bg=SOFT),
    C(1, 'Words from the historical record, read by the narrator', until=1, dt=0.4, x=360, y=250, w=640, h=110, size=26, bg=SOFT),
    C(2, '"The war situation has developed not necessarily to Japan\'s advantage."<br><span style="font-size:20px">official English translation</span>', until=2, dt=0.6, x=340, y=230, w=560, h=190, size=28, bg=SOFT),
    C(3, '"...by enduring the unendurable and suffering what is insufferable."<br><span style="font-size:20px">official English translation</span>', until=3, dt=0.8, x=340, y=230, w=560, h=190, size=28, bg=SOFT),
    C(4, 'He never used the word "surrender"', until=4, dt=1.2, x=340, y=230, w=560, h=100, size=30, bg=SOFT)]))

# ===== s04 2 September and the surrenders (missouri_deck) =====
n = 's04_2_september_and_the_surr'
PINS = [('Tokyo Bay · 2 Sept', [139.8, 35.4]), ('Nanjing · 9 Sept', [118.8, 32.06]), ('Singapore · 12 Sept', [103.85, 1.29]), ('Hong Kong · 16 Sept', [114.17, 22.3])]
def sp_pin(upto, newdt=0.4): return [{'at': PINS[i][1], 'label': PINS[i][0], 'dt': (0.0 if i < upto else newdt)} for i in range(upto + 1)]
write(n, dict(set='missouri_deck', cast=host(190, 400, True), gags=[],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'establish', len=9), CAM(1, 'close', dt=6.0, x=-1.0, y=1.5, z=2.5, tx=-1.0, ty=1.0, tz=-2.0, dur=1.3), CAM(2, 'medium', key='ben'), CAM(3, 'medium', key='kiran'), CAM(4, 'wide', dt=0.3), CAM(5, 'pan', len=7), CAM(6, 'wide'), CAM(7, 'low', len=6), CAM(8, 'wide', dur=1.8)],
  beats=[EN('ben', 'hop', l=2, frm='right', ex=EX(l=3, how='walk', to='right')), EN('kiran', 'walk', l=3, frm='left', ex=EX(l=3, how='walk', to='left')),
    C(1, '2 SEPT 1945 · TOKYO BAY', until=1, dt=0.4, x=RIGHT + 100, y=150, w=620, h=100, size=40, bg=SOFT),
    M(4, 0.0, until=4, view='asia', title='9 Sept · Nanjing', counter=cnt(1945, 1945), legend=False, pins=sp_pin(1)),
    M(5, 0.0, until=5, view='asia', title='12 Sept · Singapore', counter=cnt(1945, 1945), legend=False, pins=sp_pin(2)),
    M(6, 0.0, until=6, view='asia', title='16 Sept · Hong Kong', counter=cnt(1945, 1945), legend=False, pins=sp_pin(3)),
    C(7, 'Singapore · joy came first', until=7, dt=0.4, x=RIGHT + 100, y=170, w=560, h=90, size=30, bg=SOFT),
    C(8, 'Then hunger, and little money', until=8, dt=0.4, x=RIGHT + 100, y=170, w=600, h=90, size=30, bg=SOFT)]))

# ===== s05 the war that ended on paper (archive office) =====
n = 's05_the_war_that_ended_on_pa'
write(n, dict(set='library', cast=host(190, 400, True), gags=[],
  cam=[CAM(0, 'establish', len=8, dur=0.01), CAM(1, 'pan', len=9), CAM(2, 'medium', key='ben'), CAM(3, 'medium', key='kiran'), CAM(4, 'wide', dur=1.4)],
  beats=[EN('ben', 'hop', l=2, frm='right', ex=EX(l=2, how='walk', to='right')), EN('kiran', 'walk', l=3, frm='left', ex=EX(l=3, how='walk', to='left')),
    C(0, 'UK ended state of war with Germany · 9 July 1951', until=0, dt=0.6, x=640, y=150, w=980, h=90, size=30, bg=SOFT),
    C(0, 'USA · 19 Oct 1951', until=0, dt=5.2, x=640, y=250, w=520, h=80, size=30, bg=SOFT),
    C(1, 'Japan peace treaty signed · 8 Sept 1951<br><span style="font-size:22px">in force 28 Apr 1952</span>', until=1, dt=0.6, x=640, y=160, w=900, h=120, size=30, bg=SOFT),
    M(3, 0.2, until=4, view='asia', title='Russia and Japan: no peace treaty', counter=cnt(1956, 2026, 'state of war ended 1956'), legend=True,
      groups={'Russia': {'color': '#6c9a58', 'countries': [643]}, 'Japan': {'color': '#c4574a', 'countries': [392]}},
      pins=[{'at': [146.0, 46.5], 'label': '?', 'dt': 1.5}])]))

# ===== s06 the ones who stayed (Yokoi, Onoda) =====
n = 's06_the_ones_who_stayed_in_t'
write(n, dict(set='guam_jungle', cast=[dict(key='yokoi', x=470), dict(key='onoda', x=850, flip=True)], gags=[],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'medium', key='yokoi', dur=1.5), CAM(2, 'close', key='yokoi', dur=1.5), CAM(3, 'push', key='yokoi', len=8), CAM(4, 'close', key='yokoi', dur=1.6), CAM(5, 'pan', len=8, x=0), CAM(6, 'medium', key='onoda', dur=1.4), CAM(7, 'medium', key='onoda', dur=1.6)],
  beats=[EN('yokoi', 'walk', l=1, frm='left', d=3.2), EN('onoda', 'walk', l=5, frm='right', d=3.0),
    ACT('yokoi', 2, 'hurt', dt=0.2), ACT('yokoi', 3, 'fold', dt=0.0),
    C(1, 'Shoichi Yokoi · Guam · January 1972<br><span style="font-size:22px">real person, stylised</span>', until=2, dt=0.4, x=830, y=170, w=660, h=110, size=26, bg=SOFT),
    C(3, 'Words from the historical record, voiced by an actor', until=3, dt=1.0, x=840, y=170, w=640, h=100, size=26, bg=SOFT),
    C(4, '"It is with much embarrassment that I return."<br><span style="font-size:20px">translated</span>', until=4, dt=0.6, x=840, y=170, w=640, h=150, size=28, bg=SOFT),
    C(5, 'Hiroo Onoda · Lubang, Philippines · March 1974<br><span style="font-size:22px">real person, stylised</span>', until=5, dt=0.4, x=830, y=170, w=700, h=110, size=26, bg=SOFT),
    C(6, 'Words from the historical record, voiced by an actor', until=6, dt=0.6, x=840, y=170, w=640, h=100, size=26, bg=SOFT),
    C(7, '"For thirty years I had thought I was doing something for my country, but now it looked as though I had just caused a lot of people a lot of trouble."<br><span style="font-size:20px">he later wrote · translated</span>', until=7, dt=0.8, x=330, y=200, w=560, h=250, size=26, bg=SOFT)],),
  post="{ const P = CHARS.onoda; if (P) { P.root.rotation.y = 2.5; P.rry = 2.5; } }\n")

# ===== s07 back to Morotai: Nakamura =====
n = 's07_back_to_morotai_nakamura'
write(n, dict(set='morotai_garden', cast=[dict(key='nakamura', x=720)] + host(190, 370, True), gags=[],
  cam=[CAM(0, 'low', key='nakamura', len=6, dur=0.01), CAM(1, 'wide', dur=1.4), CAM(2, 'establish', len=9), CAM(3, 'medium', key='nakamura', dur=1.4), CAM(4, 'close', key='nakamura', dur=1.8), CAM(5, 'wide', dur=1.6), CAM(6, 'medium', key='nakamura', dur=1.5), CAM(7, 'medium', key='ben'), CAM(8, 'medium', key='kiran')],
  beats=[EN('nakamura', 'walk', at=0.3, frm='right', d=3.0), ACT('nakamura', 0, 'pickup', dt=1.2), ACT('nakamura', 2, 'idle2', dt=0.0),
    EN('ben', 'walk', l=7, frm='left'), EN('kiran', 'walk', l=8, frm='left'),
    C(1, 'Teruo Nakamura · Amis people, Taiwan<br><span style="font-size:22px">real person, stylised</span>', until=1, dt=0.5, x=830, y=170, w=700, h=110, size=26, bg=SOFT),
    C(2, '18 DECEMBER 1974', until=2, dt=0.6, x=RIGHT + 100, y=250, w=560, h=100, size=42, bg=SOFT),
    C(3, 'Words from the historical record, voiced by an actor', until=3, dt=0.3, x=330, y=170, w=600, h=100, size=26, bg=SOFT),
    C(4, '"I made one simple wrong judgment, and it cost me thirty years."<br><span style="font-size:20px">he later said · translated</span>', until=4, dt=0.6, x=330, y=200, w=560, h=170, size=28, bg=SOFT),
    C(5, '8 JANUARY 1975 · back in Taiwan', until=5, dt=0.4, x=RIGHT + 100, y=170, w=640, h=100, size=34, bg=SOFT)],),
  post="""{ const SCN_NAME = %s, t0 = (LINES.filter((l) => l.scene === SCN_NAME)[2] || {start: 0}).start + 0.3; const W = [];
  for (let i = 0; i < 11; i++) { const P = makeChar(C3[['japanese_civilian_1945', 'west_african_soldier', 'indian_soldier_ww2'][i %% 3]]); SCN.add(P.root); W.push(P); }
  A3((t) => { W.forEach((P, i) => { const x0 = -17 - i * 0.9, xe = -3.2 - i * 0.62, v = 0.8, x = Math.min(xe, x0 + v * Math.max(0, t - t0)), moving = x < xe - 0.001 && t >= t0; P.root.position.set(x, 0, -1.7 + (i %% 2) * 0.3); P.root.rotation.y = Math.PI / 2; P.root.visible = t >= t0 - 0.05;
    if (moving) walkPose(P, x - x0, 0.6, i); else if (window.MOCAP) MOCAP.apply(P, MOCAP.sample('idle', t + i * 0.7, true)); else walkPose(P, 0, 0.6, 0); P.root.scale.setScalar(0.62); }); }); }
""" % json.dumps(n))

# ===== s08 Accra, 28 February 1948 =====
n = 's08_accra_28_february_1948'
write(n, dict(set='westafrica_road', cast=[dict(key='kwame', x=560)] + host(190, 380, True), gags=[],
  cam=[CAM(0, 'establish', len=9, dur=0.01), CAM(1, 'wide', dur=1.4), CAM(1, 'pan', dt=6, len=8), CAM(2, 'push', len=9), CAM(3, 'close', key='kwame', dur=1.8), CAM(4, 'wide', dur=1.6), CAM(5, 'medium', key='kiran')],
  beats=[EN('kwame', 'walk', at=0.0, frm='left', d=6.0), ACT('kwame', 3, 'pickup', dt=0.4), EN('kiran', 'walk', l=5, frm='left'),
    C(0, 'Kwame Mensah<br><span style="font-size:22px">fictional composite (small details are invented)</span>', until=0, dt=0.8, x=830, y=170, w=680, h=110, size=26, bg=SOFT),
    C(1, 'ACCRA · 28 FEBRUARY 1948', until=1, dt=0.5, x=RIGHT + 100, y=250, w=640, h=100, size=36, bg=SOFT),
    C(2, 'Adjetey · Attipoe · Odartey Lamptey', until=2, dt=3.2, x=640, y=170, w=820, h=90, size=30, bg=SOFT),
    C(4, 'Ghana independence · 6 March 1957', until=4, dt=0.5, x=RIGHT + 100, y=170, w=640, h=90, size=30, bg=SOFT)]),
  post="""{ const SCN_NAME = %s, L = LINES.filter((l) => l.scene === SCN_NAME), t1 = (L[1] || {start: 0}).start, t3 = (L[3] || {start: 0}).start;
  const M = []; for (let i = 0; i < 6; i++) { const P = makeChar(C3[['west_african_soldier', 'accra_man', 'west_african_soldier'][i %% 3]]); SCN.add(P.root); M.push(P); }
  const PL = []; for (let i = 0; i < 4; i++) { const P = makeChar(C3.british_soldier_ww2); SCN.add(P.root); P.root.position.set(5.2 + i * 0.9, 0, -3.0 + (i %% 2) * 0.3); P.root.rotation.y = -Math.PI / 2 + 0.2; PL.push(P); }
  A3((t) => { M.forEach((P, i) => { const x0 = -18 - i * 1.0, xe = 2.5 - i * 0.9, v = 0.85, x = Math.min(xe, x0 + v * Math.max(0, t - t1)), moving = x < xe - 0.001 && t >= t1; P.root.position.set(x, 0, -2.6 + (i %% 2) * 0.35); P.root.rotation.y = Math.PI / 2; P.root.visible = t >= t1 - 0.05 && t < t3 - 0.5;
      if (moving) walkPose(P, x - x0, 1, i); else if (window.MOCAP) MOCAP.apply(P, MOCAP.sample('idle', t + i * 0.7, true)); else walkPose(P, 0, 1, 0); });
    PL.forEach((P, i) => { P.root.visible = t >= t1 && t < t3 - 0.5; if (window.MOCAP) MOCAP.apply(P, MOCAP.sample('idle2', t + i * 0.9, true)); }); });
  const un = new THREE.Group(); const cl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.36), toon({ color: 0xb0a068 })); cl.position.y = 0.14; un.add(cl); const cp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.2), toon({ color: 0xa89a5e })); cp.position.set(0, 0.23, 0); un.add(cp); const cr = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.46), toon({ color: 0x6b4423 })); cr.position.y = -0.0; un.add(cr);
  SCN.add(un); A3((t) => { const K = CHARS.kwame; un.position.set((K ? K.root.position.x : 0) + 0.7, 0.1, 0.35); un.visible = t >= t3 + 0.3; }); }
""" % json.dumps(n))

# ===== s09 the end of empires (map room) =====
n = 's09_the_end_of_empires'
FREE = {'1947 India and Pakistan': {'color': '#6c9a58', 'countries': [356, 586]}, '1948 Burma and Ceylon': {'color': '#4fa59a', 'countries': [104, 144]}, '1957 Ghana': {'color': '#dba43c', 'countries': [288]}, '1960 Nigeria': {'color': '#9d75ab', 'countries': [566]}}
write(n, dict(set='map_room', cast=host(190, 400, True), gags=['map_pin_falls', 'cat_on_map'],
  cam=[CAM(0, 'top', x=0, z=2, y=9, dur=0.01), CAM(1, 'top', x=0, z=2, y=8.5, dur=1.2), CAM(3, 'wide', dur=1.8), CAM(4, 'medium', key='kiran'), CAM(5, 'medium', key='ben'), CAM(6, 'medium', key='kiran'), CAM(6, 'wide', dt=6.0, dur=2.0)],
  beats=[EN('kiran', 'pop', l=4, frm='left'), EN('ben', 'drop', l=5, frm='right'),
    M(0, 0.0, until=0, view='asia', title='Bombay · Feb 1946 · Royal Indian Navy ratings strike', counter=cnt(1946, 1946), legend=False, pins=[{'at': [72.85, 18.95], 'label': 'Bombay', 'dt': 0.8}, {'at': [67.0, 24.85], 'label': 'Karachi', 'dt': 6.0}]),
    M(1, 0.0, until=3, view='world', groups='MAP1914', only=['British Empire'], legend=False, title='Colour fades as dates appear', counter=cnt(1947, 1960), gstep=1.2,
      then={'dt': 2.0, 'groups': FREE}),
    L(3, 'FREE', ['1948 Burma and Ceylon', '1957 Ghana', '1960 Nigeria'], until=3, dt=0.6, x=1050, y=170, w=440, stagger=1.8, rowh=52)]))

# ===== s10 so when did it end =====
n = 's10_so_when_did_it_end'
write(n, dict(set='map_room', cast=host(200, 420), gags=['cat_on_map', 'map_pin_falls'],
  cam=[CAM(0, 'wide', dur=0.01), CAM(1, 'medium', key='ben'), CAM(2, 'close', x=0.5, y=1.7, z=4.0, tx=0.5, ty=0.95, tz=2.1, dur=1.4), CAM(5, 'medium', key='kiran'), CAM(6, 'medium', key='ben'), CAM(7, 'establish', len=12, dur=1.8)],
  beats=[EN('kiran', 'walk', at=0.2, frm='left'), EN('ben', 'walk', at=0.8, frm='right'),
    CAL(2, ['7 May · Reims', '9 May · Berlin / Victory Day', '16 May · Alderney', '15 Aug · Japan\'s broadcast', '2 Sept · Tokyo Bay', '4 Sept · Svalbard', '1951 · legal end', '18 Dec 1974 · Nakamura'],
        {'l': 2, 'dt': 0.6}, {'l': 4, 'dt': 0.4}, dt=0.6, final='18 Dec 1974 · Nakamura', title='WHEN DID IT END?', w=330),
    TITLE(7, dt=2.5, y=130, h=250, lines=['NOT ONE DAY.', 'MANY DAYS.'], sub='For many people.')]))
print('wrote', len(os.listdir(OUT)))
