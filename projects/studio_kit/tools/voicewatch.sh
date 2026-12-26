#!/bin/bash
# voicewatch.sh NAME LINES: records the voice and starts it again if it stops (cache keeps finished lines)
cd /home/user/$1 || exit 1
for k in $(seq 1 12); do ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py >> voice.log 2>&1 && [ -s audio/vo.wav ] && break; echo "$(date +%T) restart $k"; sleep 5; done
echo "$(date +%T) VOICE_END"
