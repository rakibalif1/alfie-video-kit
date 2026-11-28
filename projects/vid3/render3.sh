#!/bin/bash
# version 3 of Part 2: waits for the v2 render queue, renders segs3, joins with dissolves
V=/home/user/jobguide; export CHROME=/opt/pw-browsers/chromium
until grep -q FINAL $V/render_progress.txt 2>/dev/null; do sleep 30; done
for s in $(python3 -c "import json;print(' '.join(m['scene'] for m in json.load(open('$V/segs3/manifest.json'))))"); do
  if [ ! -s $V/segs3/$s/out.mp4 ]; then (cd $V/segs3/$s && npx --yes hyperframes@0.9.102 render . -o out.mp4 --workers 3 > render.log 2>&1); fi
  echo "$s done $(date +%H:%M:%S)" >> $V/render3_progress.txt
done
python3 /home/user/vid3/assemble3.py $V how_to_get_a_job_in_the_uk_part2_v3_illustrated_grain_dissolves_ambience.mp4 && echo "FINAL3 $(date +%H:%M:%S)" >> $V/render3_progress.txt
