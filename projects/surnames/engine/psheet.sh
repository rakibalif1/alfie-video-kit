#!/bin/bash
# psheet.sh A B : 2 pictures a second of pieces A..B-1 in one sheet
cd /home/user/surnames/full; for i in $(seq $1 $(($2-1))); do n=$(printf %04d $i); ffmpeg -v error -y -i pic/$n.mp4 -vf "fps=2,scale=232:-1,tile=10x2" -frames:v 1 st/p$n.png; L="$L st/p$n.png"; done; montage $L -tile 1x -geometry +0+4 st/ps_$1.jpg
