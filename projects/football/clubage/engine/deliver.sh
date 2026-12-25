#!/bin/bash
# deliver.sh PROJECT : after finish.sh. Makes the MASTER light enough to send (limit 400 MB) and the small copy, in ONE background job (about 9 minutes for 11 minutes of film). Writes full/deliver.done.  Run: setsid nohup bash deliver.sh NAME &
M=/home/user/alfie-video-kit/projects/football/$1/meta.json; V=$(python3 -c "import json;print(json.load(open('$M'))['dir'])"); N=$(python3 -c "import json;print(json.load(open('$M'))['name'])"); cd $V; mkdir -p big; rm -f full/deliver.done; [ -f big/${N}_MASTER.mp4 ] || mv full/final/${N}_MASTER.mp4 big/; B=big/${N}_MASTER.mp4
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
ffmpeg -v error -y -progress full/deliver.prog -i $B -map 0:v -map 0:a -map 0:s -map_metadata 0 -map_chapters 0 -vf hqdn3d=1.5:1.2:4:4 -c:v libx264 -crf 21 -maxrate ${MAXR:-9M} -bufsize 14M -preset faster -g 48 -pix_fmt yuv420p $C -c:a copy -c:s copy -movflags +faststart full/final/${N}_MASTER.mp4 \
&& ffmpeg -v error -y -i full/final/${N}_MASTER.mp4 -map 0:v -map 0:a -vf scale=1280:-2 -c:v libx264 -crf 30 -preset veryfast -c:a aac -b:a 96k -movflags +faststart small.mp4; echo DELIVER_END $? > full/deliver.done
