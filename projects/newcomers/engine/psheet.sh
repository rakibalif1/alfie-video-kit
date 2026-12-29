#!/bin/bash
# psheet.sh FROM TO OUT : four frames of every finished piece on one sheet
cd /home/user/newcomers/full; rm -rf pq_$3; mkdir pq_$3
for n in $(seq -w $1 $2); do n=$(printf %04d $((10#$n))); [ -f pic/$n.mp4 ] && for k in 1.0 3.6 6.2 8.8; do echo "$n $k"; done; done | xargs -P3 -L1 bash -c 'ffmpeg -v error -y -ss $1 -i pic/$0.mp4 -frames:v 1 -vf scale=480:-1 '"pq_$3"'/$0_$1.jpg'
python3 sheet.py pq_$3 $3.jpg 0 80
