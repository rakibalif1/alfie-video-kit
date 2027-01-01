#!/bin/bash
# after_voice.sh : in the video's full/ folder, when the voice is done: 1.08x speed (TEMPO=1.15 for fast films), speech check, real timing, page check.  SCRIPT=... VD=... needed for films other than clubage
E=/home/user/alfie-video-kit/projects/football/clubage/engine; export VD=${VD:-/home/user/clubage/full}; cd $VD; export NODE_PATH=$(npm root -g)
ffmpeg -v error -y -i audio/vo.wav -af atempo=${TEMPO:-1.08} vo.wav && ffmpeg -v error -y -i vo.wav -ac 1 -ar 16000 -f f32le v16.raw
~/.alfie/asrvenv/bin/python $E/asr.py > asr.txt 2>asr.err; ~/.alfie/cbvenv/bin/python $E/timing.py && node ${CHECK:-$E/check.cjs} > check.txt; tail -2 check.txt; echo AFTER_VOICE_DONE
