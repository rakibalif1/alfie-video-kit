#!/bin/bash
# encode.sh : pic.mp4 (very large) -> picf.mp4 (upload size); writes ENCODE_DONE to encode.log
cd /home/user/buycar/full; rm -f encode.log
ffmpeg -v error -stats_period 30 -y -i pic.mp4 -c:v libx264 -preset medium -crf 24 -maxrate 6200k -bufsize 12M -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 48 picf.tmp.mp4 && mv picf.tmp.mp4 picf.mp4 && echo ENCODE_DONE >> encode.log || echo ENCODE_FAILED >> encode.log
