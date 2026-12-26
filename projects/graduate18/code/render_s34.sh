#!/bin/bash
export CHROME=/opt/pw-browsers/chromium
for s in s3 s4; do cd /home/user/graduate18/video/scenes/$s && flock /tmp/hf_render.lock npx --yes hyperframes@0.9.102 render . -o out.mp4 --fps 24 > render.log 2>&1; done
echo done > /home/user/graduate18/video/scenes/render_s34.done
