#!/bin/bash
# voice.sh : records all lines, restarts by itself, writes VOICE_DONE
cd /home/user/parking/full
for k in 1 2 3 4 5 6; do ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py >> voice.log 2>&1 && { echo VOICE_DONE >> voice.log; break; }; echo RESTART $k >> voice.log; sleep 5; done
