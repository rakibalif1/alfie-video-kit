#!/bin/bash
# go.sh LOOK FIRSTLINE : when its 4 voice lines are recorded: times, sound, film, finish -> looks/out/LOOK.mp4
R=/home/user/alfie-video-kit/projects/football/looks; k=$1; export VD=/home/user/looks/$k NODE_PATH=$(npm root -g); cd $VD; mkdir -p ../out
~/.alfie/asrvenv/bin/python $R/post.py $k $2 $3 && node $R/cues.cjs && ~/.alfie/cbvenv/bin/python $R/sound.py $k || { echo FAIL $k; exit 1; }
D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])"); W=${W:-4} bash /home/user/alfie-video-kit/projects/football/clubage/engine/render.sh pic 0 $D
ffmpeg -v error -y -i pic.mp4 -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:v libx264 -crf 20 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ../out/$k.mp4; ls -la ../out/$k.mp4; echo GO_DONE $k
