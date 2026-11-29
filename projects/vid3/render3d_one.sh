#!/bin/bash
# render3d_one.sh <video_dir> <final.mp4>: renders missing 3D scenes (4 at a time, longest first, chunked + resumable), then joins + loudnorm
V=$1; export NODE_PATH=/opt/node-tools/node_modules
python3 -c "import json;[print(m['dur'],'$V/segs3d/'+m['scene']) for m in json.load(open('$V/segs3d/manifest.json'))]" | while read d p; do [ -s $p/out.mp4 ] || echo "$d $p"; done | sort -rn | cut -d' ' -f2 | xargs -P 4 -I{} bash -c 'cd {} && node /home/user/vid3/render3d_scene.js . > render.log 2>&1; echo "$(basename {}) done $(date +%H:%M:%S)" >> '$V'/render3d_progress.txt'
for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$V/segs3d/manifest.json'))))"); do echo "file '$V/segs3d/$s/out.mp4'"; done > $V/concat3d.txt
mkdir -p $V/out; ffmpeg -v error -y -f concat -safe 0 -i $V/concat3d.txt -c copy $V/joined3d.mp4 && ffmpeg -v error -y -i $V/joined3d.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k $V/out/$2 && echo "FINAL $2 $(date +%H:%M:%S)" >> $V/render3d_progress.txt
