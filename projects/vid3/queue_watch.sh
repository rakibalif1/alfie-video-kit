#!/bin/bash
# queue_watch.sh: every minute, keep the first unfinished video in queue.txt rendering (restarts after container pauses); prints events
Q=/home/user/vid3/queue.txt
while true; do
  next=""; while read -r d f; do [ -z "$d" ] && continue; grep -q "FINAL $f" $d/render3d_progress.txt 2>/dev/null || { next="$d $f"; break; }; done < $Q
  [ -z "$next" ] && { echo "queue empty: all renders finished"; sleep 300; continue; }
  set -- $next
  if [ $(pgrep -f "render3d_one.sh $1" | wc -l) -eq 0 ]; then (cd /home/user/vid3 && setsid nohup ./render3d_one.sh $1 $2 > /tmp/q_$(basename $1).log 2>&1 < /dev/null &); echo "started/resumed $(basename $1) $(date +%H:%M) $(python3 /home/user/vid3/prog3d_one.py $1)"; fi
  for d in $(cut -d' ' -f1 $Q); do grep -h FINAL $d/render3d_progress.txt 2>/dev/null; done | sort -u > /tmp/q_finals.txt; cmp -s /tmp/q_finals.txt /tmp/q_finals_prev.txt || { cat /tmp/q_finals.txt | tail -n 1 | sed 's/^/done: /'; cp /tmp/q_finals.txt /tmp/q_finals_prev.txt; }
  sleep 60
done
