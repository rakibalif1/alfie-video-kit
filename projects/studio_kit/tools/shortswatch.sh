#!/bin/bash
# shortswatch.sh NAME : render the Shorts in NAME/shorts.args, restart if it stops
V=/home/user/$1; cd /home/user/alfie-video-kit/projects/studio_kit; mapfile -t A < $V/shorts.args; rm -f $V/shorts.log
for i in $(seq 1 6); do ./shorts.sh $V "${A[@]}" >> $V/shorts.log 2>&1; [ $(ls $V/final/short_*.mp4 2>/dev/null | wc -l) -ge ${#A[@]} ] && break; sleep 5; done; echo SHORTS_END >> $V/shorts.log; tail -8 $V/shorts.log; ls -la $V/final/short_*.mp4
