# build_illus.py <video_dir> [scene ...]  -> <video_dir>/segs/<scene>/index.html (+ manifest.json). One page per scene (shifted to t=0).
import json, os, sys
V3 = bool(os.environ.get('V3')); SEG = 'segs3' if V3 else 'segs'; V = os.path.abspath(sys.argv[1]); want = sys.argv[2:]; SRC = '/home/user/vid3/src'
ep = json.load(open(V + '/episode.json')); tl = json.load(open(V + '/tl.json'))
lip = json.load(open(V + '/lip.json')) if os.path.exists(V + '/lip.json') else {}
OFF, TAIL = 0.5, 10.0
order = []
for l, m in zip(ep['lines'], tl['lines']):
    if l['scene'] not in [o[0] for o in order]: order.append((l['scene'], m['start'] + OFF))
voice_end = tl['dur'] + OFF; SC = {}
for i, (n, t0) in enumerate(order):
    t1 = order[i + 1][1] if i + 1 < len(order) else voice_end + 1.0
    SC[n] = (0.0 if i == 0 else round(t0, 2), round(t1, 2))
DUR = round(voice_end + TAIL, 2); SC['outro'] = (SC[order[-1][0]][1], DUR)
names = [o[0] for o in order] + ['outro']
js = lambda f: open(f'{SRC}/{f}').read()
common = ''.join(js(f) + '\n' for f in ['kit.js', 'illus.js', 'cast2.js', 'perspective.js', 'bg_sky.js', 'bg_shops.js', 'bg_street.js', 'bg_gags.js', 'room.js', 'pop.js', 'sceneillus.js'])
manifest = []
for idx, n in enumerate(names):
    if want and n not in want: continue
    t0, t1 = SC[n]; D = round(t1 - t0, 2); outro = n == 'outro'
    lines = []
    for gi, (l, m) in enumerate(zip(ep['lines'], tl['lines'])):
        if l['scene'] == n: lines.append({'who': l['who'], 'text': l['text'], 'emo': l.get('emotion', 'calm'), 'start': round(m['start'] + OFF - t0, 2), 'dur': round(m['dur'], 2), 'scene': n, 'cues': lip.get(str(gi), [])})
    flags = {'scene': n, 'badge': (idx >= 2 and not outro), 'last': idx == len(names) - 2, 'outro': outro, 'v3': V3}
    spec = '' if outro else open(f'{V}/specs/{n}.js').read()
    head = open(SRC + ('/head2.html' if V3 else '/head.html')).read().replace('{{DUR}}', str(D)).replace('{{SCENES}}', f'      <div id="s_{n}" class="scene clip" data-start="0" data-duration="{D}" data-track-index="1"></div>')
    data = f"const SC = {json.dumps({n: {'t0': 0, 't1': D}})};\nconst LINES = {json.dumps(lines)};\nconst DUR = {D};\nconst OFF = {OFF};\nconst MONTH = {json.dumps(ep.get('month', ''))};\nconst EPCHECKS = {json.dumps(ep.get('checks', {}))};\nconst EPNEXT = {json.dumps(ep.get('next', ''))};\nconst FLAGS = {json.dumps(flags)};\n"
    page = head + data + common + spec + '\n' + js('final2.js') + '\n    </script>\n  </body>\n</html>\n'
    d = f'{V}/{SEG}/{n}'; os.makedirs(d + '/assets', exist_ok=True); open(d + '/index.html', 'w').write(page)
    for f in ['hyperframes.json', 'meta.json', 'package.json']: open(f'{d}/{f}', 'w').write((open(f'/home/user/jobguide/project/{f}').read() if os.path.exists(f'/home/user/jobguide/project/{f}') else (open(f'/home/user/alfie-video-kit/projects/hyperframes-queue/{f}').read() if os.path.exists(f'/home/user/alfie-video-kit/projects/hyperframes-queue/{f}') else '{}')))
    manifest.append({'scene': n, 't0': t0, 't1': t1, 'dur': D})
json.dump({'SC': {k: {'t0': v[0], 't1': v[1]} for k, v in SC.items()}, 'DUR': DUR, 'order': names}, open(V + '/scenes_i.json', 'w'), indent=1)
json.dump(manifest, open(V + f'/{SEG}/manifest.json', 'w'), indent=1); print('built', len(manifest), 'pages; DUR', DUR)
