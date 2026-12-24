#!/bin/bash
# gate.sh NAME LINES : when no other voice runs, record NAME's voice; freeze it while any heavier job (render, mix, sheets) runs. Heavy jobs never overlap.
exec 9>/tmp/gate.lock; flock -n 9 || { echo "gate already running"; exit; }
H='hyperframes.*render|mix\.py|look\.py|scene\.mjs|shorts\.sh|thumb\.mjs|ffmpeg-skill'
while pgrep -f voicewatch.sh >/dev/null; do sleep 5; done
setsid nohup nice -n 10 /home/user/voicewatch.sh $1 $2 > /home/user/$1/watch.log 2>&1 9>&- &
sleep 5; st=run
while pgrep -f "voicewatch.sh $1" >/dev/null; do
  p=$(pgrep -f tools/chatterbox_voice.py)
  if pgrep -f "$H" >/dev/null; then [ -n "$p" ] && kill -STOP $p; [ $st = run ] && { st=stop; echo "$(date +%T) paused"; }
  else [ -n "$p" ] && kill -CONT $p; [ $st = stop ] && { st=run; echo "$(date +%T) resumed"; }; fi
  sleep 4
done; echo "$(date +%T) voice $1 finished"
