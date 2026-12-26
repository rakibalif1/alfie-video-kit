# prep3.py <video_dir>: version 3 (grain, vignette, ambience): pages -> music+ambience -> audio slices into segs3
import json, os, subprocess, sys
V = os.path.abspath(sys.argv[1]); PY = '/tmp/alfie-test/venv/bin/python'; env = dict(os.environ, V3='1')
subprocess.run([PY, '/home/user/vid3/build_illus.py', V], check=True, env=env)
man = json.load(open(V + '/segs3/manifest.json')); sc = json.load(open(V + '/scenes_i.json')); DUR = sc['DUR']
lev = {}
for m in man:
    n = m['scene']; sp = '' if n == 'outro' else open(f'{V}/specs/{n}.js').read()
    lev[n] = 0.35 if '"set": "room"' in sp else (0.0 if n == 'outro' else 1.0)
json.dump(lev, open(V + '/amb.json', 'w'))
subprocess.run([PY, '/home/user/alfie-video-kit/tools/popmusic.py', V + '/scenes_i.json', V + '/sfx.json', V + '/assets/music3.wav', V + '/moods.json'], check=True, env=dict(os.environ, AMB=V + '/amb.json'))
for m in man:
    d = f"{V}/segs3/{m['scene']}/assets"; os.makedirs(d, exist_ok=True)
    for f, src in [('vo', 'vo'), ('music', 'music3')]: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m['t0']), '-t', str(m['dur']), '-i', f'{V}/assets/{src}.wav', '-c:a', 'pcm_s16le', f'{d}/{f}.wav'], check=True)
print('prep3 done')
