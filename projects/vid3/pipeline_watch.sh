#!/bin/bash
# pipeline_watch.sh <video_dir> <final.mp4>: ONE watcher for a whole video. Every 60 s it checks the stage and (re)starts it if it stopped:
#   voice (Chatterbox, resumable) -> prep (timing, lip-sync, pages, audio) -> render (chunked, resumable) -> FINAL.  Prints an event line on each change.
V=$1; F=$2; K=/home/user/alfie-video-kit; PY=/tmp/alfie-test/venv/bin/python; last=""
say(){ [ "$1" != "$last" ] && { echo "$1"; last="$1"; }; }
while true; do
  if grep -q "FINAL $F" $V/render3d_progress.txt 2>/dev/null; then say "DONE: $F ready $(date +%H:%M)"; sleep 300; continue; fi
  if [ ! -s $V/audio/lines.json ] || [ $V/episode.json -nt $V/audio/lines.json ]; then
    if ! pgrep -f "chatterbox_voice.py" >/dev/null; then (cd $V && setsid nohup ~/.alfie/cbvenv/bin/python $K/tools/chatterbox_voice.py > voice.log 2>&1 < /dev/null &); say "voice: (re)started $(date +%H:%M)"; else say "voice: running $(tail -n 1 $V/voice.log | cut -c1-40)"; fi
  elif [ ! -s $V/segs3d/manifest.json ] || [ $V/audio/lines.json -nt $V/segs3d/manifest.json ]; then
    if ! pgrep -f "prep.py $V" >/dev/null && ! pgrep -f "build_3d.py $V" >/dev/null; then (setsid nohup bash -c "python3 /home/user/vid3/prep.py $V && python3 /home/user/vid3/build_3d.py $V && python3 /home/user/vid3/audio3d.py $V" > $V/prep.log 2>&1 < /dev/null &); say "prep: (re)started $(date +%H:%M)"; else say "prep: running"; fi
  else
    if [ $(pgrep -f "render3d_one.sh $V" | wc -l) -eq 0 ]; then (cd /home/user/vid3 && setsid nohup ./render3d_one.sh $V $F > /tmp/q_$(basename $V).log 2>&1 < /dev/null &); say "render: (re)started $(date +%H:%M) $(python3 /home/user/vid3/prog3d_one.py $V)"; else say "render: running $(python3 /home/user/vid3/prog3d_one.py $V)"; fi
  fi
  sleep 60
done
