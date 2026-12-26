#!/bin/bash
# render.sh VIDEO_DIR [sN ...]  renders scenes one at a time; skips scenes already newer than their page. Safe to re-run after a stop.
V=$1; shift; export CHROME=${CHROME:-/opt/pw-browsers/chromium}
for s in ${@:-$(ls $V/scenes)}; do cd $V/scenes/$s || continue
 if [ out.mp4 -nt index.html ]; then echo "$s up to date"; continue; fi
 for k in 1 2 3; do flock /tmp/hf_render.lock npx --yes hyperframes@0.9.102 render . -o tmp.mp4 --fps 24 --workers ${WORKERS:-3} > render.log 2>&1 && [ -s tmp.mp4 ] && mv tmp.mp4 out.mp4 && echo "$s done" && break; echo "$s retry $k: $(tail -1 render.log | cut -c1-200)"; done
done; echo RENDER_END
