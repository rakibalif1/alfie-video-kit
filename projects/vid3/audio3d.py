# audio3d.py <video_dir>: music + sfx + street ambience for the whole video, then slice per scene into segs3d/<scene>/assets
import json, os, re, subprocess, sys
V = os.path.abspath(sys.argv[1]); PY = '/tmp/alfie-test/venv/bin/python'
sc = json.load(open(V + '/scenes_i.json')); man = json.load(open(V + '/segs3d/manifest.json')); amb = {}
for m in man:
    f = f"{V}/specs/{m['scene']}.js"; s = re.search(r'"set": "(\w+)"', open(f).read()).group(1) if os.path.exists(f) and re.search(r'"set": "(\w+)"', open(f).read()) else 'street'
    amb[m['scene']] = {'street': 0.5, 'dark': 0.3, 'plain': 0.45, 'room': 0.0, 'park': 0.45, 'campus': 0.4, 'hospital': 0.15, 'office': 0.1, 'kitchen': 0.05, 'library': 0.0, 'airport': 0.3, 'station': 0.5}.get(s, 0.0)
amb['outro'] = 0.45 if os.path.exists(V + '/specs/' + 'x') or not os.path.exists(V + '/outro.json') else 0.0; json.dump(amb, open(V + '/amb.json', 'w'))
env = dict(os.environ, AMB=V + '/amb.json')
subprocess.run([PY, '/home/user/alfie-video-kit/tools/popmusic.py', V + '/scenes_i.json', V + '/sfx.json', V + '/assets/music_amb.wav', V + '/moods.json'], check=True, env=env)
for m in man:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m['t0']), '-t', str(m['dur']), '-i', V + '/assets/music_amb.wav', '-c:a', 'pcm_s16le', f"{V}/segs3d/{m['scene']}/assets/music.wav"], check=True)
print('audio3d done', amb)
