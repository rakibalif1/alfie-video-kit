#!/bin/bash
# voicewatch.sh NAME LINES : keep the voice running until every line exists, then build the timeline
V=/home/user/$1; N=$2; K=/home/user/alfie-video-kit
for i in $(seq 1 3000); do
  n=$(ls $V/audio/cache/*.npy 2>/dev/null | wc -l)
  if ! pgrep -f tools/chatterbox_voice.py >/dev/null; then
    [ $n -ge $N ] && [ $i -gt 1 -o -s $V/audio/timing.json ] && break
    (cd $V; setsid nohup ~/.alfie/cbvenv/bin/python $K/tools/chatterbox_voice.py >> voice.log 2>&1 &)
  fi; sleep 30
done
echo "lines $n of $N"; ls -la $V/audio | tail -8
cd $K/projects/studio_kit && ~/.alfie/asrvenv/bin/python timeline.py ../$1/video.md $V 2>&1 | tail -100
