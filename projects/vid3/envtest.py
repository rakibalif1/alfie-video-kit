# envtest.py <out_dir> <spec.js|set_name> [dur]: build a stand-alone 3D test page (no voice needed) for checking an env, cast, gags, camera or map beats.
# If arg 2 is a set name, uses a default spec with Kiran + Ben(chidi). Then: cd <out_dir> && NODE_PATH=/opt/node-tools/node_modules SNAPS=1,5,9 node /home/user/vid3/render3d_scene.js .
import json, os, shutil, sys, glob
O = os.path.abspath(sys.argv[1]); arg = sys.argv[2]; D = float(sys.argv[3]) if len(sys.argv) > 3 else 12; SRC = '/home/user/vid3/src'
js = lambda f: open(f'{SRC}/{f}').read()
EXT = [os.path.relpath(f, SRC) for f in sorted(glob.glob(SRC + '/ww/*.js'))]
common = ''.join(js(f) + '\n' for f in ['kit.js', 'pop.js', 'world3d.js'] + EXT + ['scene3d.js'])
spec = open(arg).read() if arg.endswith('.js') else 'buildSceneI("test", ' + json.dumps({'set': arg, 'cast': [{'key': 'kiran', 'x': 380}, {'key': 'chidi', 'x': 900, 'flip': True}], 'gags': [], 'beats': []}) + ');'
n = 'test'
for line in spec.splitlines():
    if line.startswith('buildSceneI("'): n = line.split('"')[1]; break
# fake lines: two speakers alternating every 3 s so the auto camera and lip-sync can be seen; a spec may define window.TEST_LINES instead
lines = [{'who': 'K' if i % 2 == 0 else 'C', 'text': 'test', 'emo': 'calm', 'start': 1 + i * 3.0, 'dur': 2.5, 'scene': n, 'cues': []} for i in range(int(D // 3))]
head = js('head3.html').replace('{{DUR}}', str(D)).replace('{{SCENES}}', f'      <div id="s_{n}" class="scene clip" data-start="0" data-duration="{D}" data-track-index="1"></div>')
data = f"const SC = {json.dumps({n: {'t0': 0, 't1': D}})};\nconst LINES = (window.TEST_LINES || {json.dumps(lines)});\nconst DUR = {D};\nconst OFF = 0.5;\nconst MONTH = '';\nconst EPCHECKS = {{}};\nconst EPNEXT = '';\nconst FLAGS = {json.dumps({'scene': n, 'badge': False, 'last': False, 'outro': False, 'v3': True})};\nconst OUTRO = null;\n"
tail = "\nwindow.renderAt = (t) => { window.__timelines.main.time(t, false); draw3d(t); };\nwindow.READY = true;\n"
page = head + data + common + spec + '\n' + js('final3.js') + tail + '\n    </script>\n  </body>\n</html>\n'
os.makedirs(O + '/assets', exist_ok=True); open(O + '/index.html', 'w').write(page)
for f in ['gsap.min.js', 'three.iife.js']: shutil.copy(f'{SRC}/{f}', f'{O}/{f}')
print('built', O)
