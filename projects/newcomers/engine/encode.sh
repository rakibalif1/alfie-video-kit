#!/bin/bash
# encode.sh : pic.mp4 (very large) -> picf.mp4 (upload size) + picsmall.mp4, in one pass over the film; writes ENCODE_DONE to encode.log
cd /home/user/newcomers/full; rm -f encode.log
ffmpeg -v error -stats_period 30 -y -i pic.mp4 -filter_complex "[0:v]split[a][b];[b]scale=1280:720[c]" -map "[a]" -c:v libx264 -preset medium -crf 23.6 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 48 picf.tmp.mp4 -map "[c]" -c:v libx264 -preset veryfast -crf 31 -pix_fmt yuv420p picsmall.tmp.mp4 && mv picf.tmp.mp4 picf.mp4 && mv picsmall.tmp.mp4 picsmall.mp4 && echo ENCODE_DONE >> encode.log || echo ENCODE_FAILED >> encode.log
