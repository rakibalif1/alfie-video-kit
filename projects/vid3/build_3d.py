# build_3d.py <video_dir> [scene ...] -> <video_dir>/segs3d/<scene>/index.html (3D hand-painted Ghibli pages, one per scene, t=0 shifted)
import json, os, shutil, sys
V = os.path.abspath(sys.argv[1]); want = sys.argv[2:]; SRC = '/home/user/vid3/src'
ep = json.load(open(V + '/episode.json')); tl = json.load(open(V + '/tl.json')); lip = json.load(open(V + '/lip.json'))
man = json.load(open(V + '/segs/manifest.json')); OFF = 0.5
js = lambda f: open(f'{SRC}/{f}').read()
import glob
EXT = [os.path.relpath(f, SRC) for f in sorted(glob.glob(SRC + '/ww/*.js'))]  # WW add-ons: envs (window.ENVX), cast, gags, map layer, camera beats
common = ''.join(js(f) + '\n' for f in ['kit.js', 'pop.js', 'world3d.js'] + EXT + ['scene3d.js'])
names = [m['scene'] for m in man]; out = []
for idx, m in enumerate(man):
    n = m['scene']
    if want and n not in want: continue
    t0, D = m['t0'], m['dur']; outro = n == 'outro'; lines = []
    for gi, (l, q) in enumerate(zip(ep['lines'], tl['lines'])):
        if l['scene'] == n: lines.append({'who': l['who'], 'text': l['text'], 'emo': l.get('emotion', 'calm'), 'start': round(q['start'] + OFF - t0, 2), 'dur': round(q['dur'], 2), 'scene': n, 'cues': lip.get(str(gi), [])})
    flags = {'scene': n, 'badge': (idx >= 2 and not outro and ep.get('badge', True)), 'first': idx == 0, 'last': idx == len(names) - 2, 'outro': outro, 'v3': True}
    spec = '' if outro else open(f'{V}/specs/{n}.js').read()
    head = js('head3.html').replace('{{DUR}}', str(D)).replace('{{SCENES}}', f'      <div id="s_{n}" class="scene clip" data-start="0" data-duration="{D}" data-track-index="1"></div>')
    data = f"const SC = {json.dumps({n: {'t0': 0, 't1': D}})};\nconst LINES = {json.dumps(lines)};\nconst DUR = {D};\nconst OFF = {OFF};\nconst MONTH = {json.dumps(ep.get('month', ''))};\nconst EPCHECKS = {json.dumps(ep.get('checks', {}))};\nconst EPNEXT = {json.dumps(ep.get('next', ''))};\nconst FLAGS = {json.dumps(flags)};\nwindow.KEYMAP = {json.dumps(ep.get('keymap', {}))};\nwindow.LNAMES = {json.dumps(ep.get('lnames', {}))};\nwindow.LCOLS = {json.dumps(ep.get('lcols', {}))};\nconst OUTRO = {json.dumps(json.load(open(V + '/outro.json')) if os.path.exists(V + '/outro.json') else None)};\nwindow.KEYMAP = {json.dumps(ep.get('keymap'))};\nwindow.NAMES = {json.dumps(ep.get('names', {}))};\nwindow.COLS = {json.dumps(ep.get('cols', {}))};\n"
    tail = "\nif (window.__finishInit) window.__finishInit();\nwindow.renderAt = (t) => { window.__timelines.main.time(t, false); draw3d(t); };\nwindow.READY = true;\n"
    page = head + data + common + spec + '\n' + js('final3.js') + tail + '\n    </script>\n  </body>\n</html>\n'
    d = f'{V}/segs3d/{n}'; os.makedirs(d + '/assets', exist_ok=True); open(d + '/index.html', 'w').write(page)
    for f in ['gsap.min.js', 'three.iife.js']: shutil.copy(f'{SRC}/{f}', f'{d}/{f}')
    for f in ['vo.wav', 'music.wav']:
        s = f'{V}/segs/{n}/assets/{f}'
        if os.path.exists(s): shutil.copy(s, f'{d}/assets/{f}')
    out.append({'scene': n, 't0': t0, 't1': m['t1'], 'dur': D})
os.makedirs(V + '/segs3d', exist_ok=True); json.dump(man, open(V + '/segs3d/manifest.json', 'w'), indent=1); print('built', len(out), 'pages')
