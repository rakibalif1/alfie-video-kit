#!/bin/bash
# render3d_all.sh <final_ukguide.mp4> <final_jobguide.mp4>: renders every missing 3D scene (4 at a time, longest first), then joins each video
U=/home/user/ukguide; J=/home/user/jobguide; export NODE_PATH=/opt/node-tools/node_modules
for v in $U $J; do for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$v/segs3d/manifest.json'))))"); do [ -s $v/segs3d/$s/out.mp4 ] || echo "$(python3 -c "import json;print([m['dur'] for m in json.load(open('$v/segs3d/manifest.json')) if m['scene']=='$s'][0])") $v/segs3d/$s"; done; done | sort -rn | cut -d' ' -f2 | xargs -P 4 -I{} bash -c 'cd {} && node /home/user/vid3/render3d_scene.js . > render.log 2>&1; echo "$(basename {}) done $(date +%H:%M:%S)" >> $(dirname $(dirname {}))/render3d_progress.txt'
join() { v=$1; out=$2; for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$v/segs3d/manifest.json'))))"); do echo "file '$v/segs3d/$s/out.mp4'"; done > $v/concat3d.txt
  ffmpeg -v error -y -f concat -safe 0 -i $v/concat3d.txt -c copy $v/joined3d.mp4 && ffmpeg -v error -y -i $v/joined3d.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k $v/out/$out && echo "FINAL $out $(date +%H:%M:%S)" >> $v/render3d_progress.txt; }
join $U "$1"; join $J "$2"
