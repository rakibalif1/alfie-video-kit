#!/bin/bash
# voice -> faster voice, word times, page times, cues
cd /home/user/parking/full; SP=${1:-1.2}; export NODE_PATH=$(npm root -g)
[ -f audio/lines_raw.json ] && ~/.alfie/cbvenv/bin/python pace.py $SP ${2:-1.08}
ffmpeg -v error -y -i audio/vo.wav -af atempo=$SP vo.wav; ffmpeg -v error -y -i vo.wav -ar 16000 -ac 1 -f f32le v16.raw
~/.alfie/asrvenv/bin/python asr.py $SP && ~/.alfie/cbvenv/bin/python timing.py SP=$SP && node cues.cjs
