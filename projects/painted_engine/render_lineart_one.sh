#!/bin/bash
# render_lineart_one.sh <video_dir> <final.mp4>
# Renders the missing scene pages (PAR at a time, longest first; each scene is chunked into 10 s resumable parts), then joins
# the silent scene videos and muxes audio/mix.wav (already ~ -14 LUFS) -> V/out/<final.mp4>.
#   PAR=3 (default 4)   SIZE=1920x1080 (default)   FPS=24
V=$(cd "$1" && pwd); F=$2; E=$(cd "$(dirname "$0")" && pwd); PAR=${PAR:-4}; export SIZE=${SIZE:-1920x1080} FPS=${FPS:-24}
M=$V/segs_la/manifest.json
python3 -c "import json;[print(m['dur'],'$V/segs_la/'+m['scene']) for m in json.load(open('$M'))]" | while read d p; do [ -s $p/silent.mp4 ] || echo "$d $p"; done | sort -rn | cut -d' ' -f2 \
 | xargs -r -P $PAR -I{} bash -c 'cd {} && node '$E'/render_lineart_scene.js . > render.log 2>&1; echo "$(basename {}) done $(date +%H:%M:%S)" >> '$V'/render_la_progress.txt'
for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$M'))))"); do [ -s $V/segs_la/$s/silent.mp4 ] || { echo "scene $s missing silent.mp4"; exit 1; }; echo "file '$V/segs_la/$s/silent.mp4'"; done > $V/concat_la.txt
mkdir -p $V/out
ffmpeg -v error -y -f concat -safe 0 -i $V/concat_la.txt -i $V/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest $V/out/$F && echo "FINAL $F $(date +%H:%M:%S)" >> $V/render_la_progress.txt
