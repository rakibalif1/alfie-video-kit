#!/bin/bash
# re-slice the full music+ambience bed into segs3d scenes (run after any build_3d.py, which copies music without ambience)
cd /home/user/ww1video && python3 -c "
import json,subprocess
V='/home/user/ww1video'
for m in json.load(open(V+'/segs3d/manifest.json')):
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(m['t0']),'-t',str(m['dur']),'-i',V+'/assets/music_full.wav','-c:a','pcm_s16le',f\"{V}/segs3d/{m['scene']}/assets/music.wav\"],check=True)
print('remixed')"
