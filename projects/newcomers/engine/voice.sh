#!/bin/bash
cd /home/user/newcomers/full; for k in $(seq 1 30); do ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py >> voice.log 2>&1 && { echo VOICE_DONE >> voice.log; break; }; sleep 3; done
