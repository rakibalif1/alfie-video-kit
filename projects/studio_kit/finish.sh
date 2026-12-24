#!/bin/bash
# finish.sh NAME OUTNAME : render every scene (re-starts itself after a stop), mix, make the film sheets and run all checks
N=$1; V=/home/user/$N; O=$2; K=/home/user/alfie-video-kit; cd $K/projects/studio_kit
todo(){ for s in $V/scenes/s*; do [ $s/out.mp4 -nt $s/index.html ] || echo $s; done; }
for k in $(seq 1 20); do [ -z "$(todo)" ] && break; ./render.sh $V; done
[ -n "$(todo)" ] && { echo "STILL MISSING: $(todo)"; exit 1; }
echo "$(date +%T) rendered"; ~/.alfie/cbvenv/bin/python mix.py $V $O | tail -5
F=$(ls -t $V/final/*_MASTER.mp4 | head -1); echo "$(date +%T) mixed $F"
python3 look.py video $F $V/film 2.5
python3 $K/vendor/ffmpeg-skill/scripts/check.py $F --platform youtube | tail -22
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 $F
ffmpeg -hide_banner -nostats -i $F -vf "freezedetect=n=0.001:d=2,blackdetect=d=0.15" -an -f null - 2>&1 | grep -E "freeze_start|freeze_duration|black_start" | head
echo "$(date +%T) FINISH_END"
