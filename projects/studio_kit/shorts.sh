#!/bin/bash
# shorts.sh VIDEO_DIR 'name:from-to:Title' ...   re-laid-out vertical Shorts (720x1280) made from script lines from..to; audio cut from the finished mix
K=$(cd $(dirname $0);pwd); V=$1; shift; export CHROME=${CHROME:-/opt/pw-browsers/chromium}
for x in "$@"; do n=${x%%:*}; SHORT=$x node $K/engine/scene.mjs $V || exit 1; [ -n "$PAGES_ONLY" ] && continue; cd $V/shorts/$n
 [ out.mp4 -nt index.html ] || flock /tmp/hf_render.lock npx --yes hyperframes@0.9.102 render . -o out.mp4 --fps 24 --workers 3 > render.log 2>&1 || { tail -3 render.log; continue; }
 read a b < <(python3 -c "import json;print(*json.load(open('window.json')))")
 ffmpeg -v error -y -i out.mp4 -ss $a -to $b -i $V/final/mix.wav -map 0:v -map 1:a -af "afade=t=in:d=0.05,loudnorm=I=-14:TP=-1.3:LRA=9" -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $V/final/short_$n.mp4 && echo "short_$n.mp4 ok"; done
