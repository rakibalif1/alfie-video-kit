#!/bin/bash
# qa.sh OUT P0 P1 : a sheet with one frame each 0.8 s of rendered pieces
cd /home/user/jobs/full; Q=q$2; rm -rf st/$Q; mkdir -p st/$Q; for i in $(seq $2 $3); do p=$(printf %04d $i); ffmpeg -v error -i pic/$p.mp4 -vf "fps=1.25,scale=384:-1" st/$Q/${p}_%02d.jpg; done; montage st/$Q/*.jpg -tile 9x -geometry +2+2 $1
