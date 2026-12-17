#!/usr/bin/env python3
"""Preview locations: python3 locsheet.py <outdir> [location ...]  -> <outdir>/locations_sheet.png (one frame per location, hosts in a medium two-shot).
Uses the same page template as build_lineart.py (minimal data, no voice needed). One Chromium at a time."""
import base64, json, os, subprocess, sys
E = os.path.dirname(os.path.abspath(__file__)); out = os.path.abspath(sys.argv[1]); os.makedirs(out, exist_ok=True)
names = sys.argv[2:] or ['post_box_doorstep', 'doorstep_inside', 'lecture_hall', 'kitchen', 'high_street', 'council_office', 'student_house', 'bus_stop', 'bedroom_laptop', 'park', 'supermarket', 'bank', 'campus_quad']
font = base64.b64encode(open(f'{E}/engine/assets/Kalam-Bold.ttf', 'rb').read()).decode()
PAGE = open(f'{E}/build_lineart.py').read().split("PAGE = '''")[1].split("'''")[0]
eng = open(f'{E}/engine/dist/engine.js').read(); gs = open(f'{E}/engine/assets/gsap.min.js').read()
extra = {'bedroom_laptop': {'tod': 'night', 'glow': [660, 250]}, 'bus_stop': {'weather': 'rain'}, 'high_street': {'weather': 'rain'}}
snaps = []
for n in names:
    d = {'scene': n, 'dur': 4, 'fps': 24, 'location': n, 'tod': 'day', 'weather': 'clear', 'crowd': 'normal', 'seed': 3, 'cast': [{'key': 'sam', 'x': 330}, {'key': 'alif', 'x': 620}], 'extras': [], 'gags': [], 'camera': [{'t': 0, 'shot': 'medium', 'on': None, 'move': 'static'}], 'beats': [], 'acts': [], 'lines': [], 'badge': False, 'fadeIn': False, 'fadeOut': False, **extra.get(n, {})}
    sd = f'{out}/{n}'; os.makedirs(sd, exist_ok=True)
    open(f'{sd}/index.html', 'w').write(PAGE % {'title': n, 'font': font, 'gsap': gs, 'data': json.dumps(d), 'engine': eng})
    env = dict(os.environ, SNAPS='2', SIZE='1280x720')
    r = subprocess.run(['node', f'{E}/render_lineart_scene.js', sd, '24', '1280', '720'], env=env, capture_output=True, text=True); print(n, (r.stdout + r.stderr).strip()[:300])
    snaps.append(f'{sd}/snap_2.png')
ins = sum([['-i', s] for s in snaps], [])
cols = 4; rows = (len(snaps) + cols - 1) // cols
fl = ''.join(f'[{i}]scale=480:-1[s{i}];' for i in range(len(snaps))) + ''.join(f'[s{i}]' for i in range(len(snaps))) + f'xstack=inputs={len(snaps)}:layout=' + '|'.join(f'{(i % cols) * 480}_{(i // cols) * 270}' for i in range(len(snaps)))
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', fl, f'{out}/locations_sheet.png'], check=True); print('sheet', f'{out}/locations_sheet.png')
