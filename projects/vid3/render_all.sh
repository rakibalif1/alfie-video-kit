#!/bin/bash
# renders every scene segment (skips finished ones), then joins them: render_all.sh <video_dir> <final_name>
V=$1; export CHROME=/opt/pw-browsers/chromium
for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$V/segs/manifest.json'))))"); do
  if [ ! -s $V/segs/$s/out.mp4 ]; then (cd $V/segs/$s && npx --yes hyperframes@0.9.102 render . -o out.mp4 --workers 3 > render.log 2>&1); fi
  echo "$s done $(date +%H:%M:%S)" >> $V/render_progress.txt
done
for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$V/segs/manifest.json'))))"); do echo "file '$V/segs/$s/out.mp4'"; done > $V/concat.txt
ffmpeg -v error -y -f concat -safe 0 -i $V/concat.txt -c copy $V/joined.mp4 && ffmpeg -v error -y -i $V/joined.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k $V/out/$2 && echo "FINAL $2 $(date +%H:%M:%S)" >> $V/render_progress.txt
