#!/bin/bash
# render.sh OUT T0 T1 [v] : 4 workers, restarts by itself, joins the pieces -> OUT.mp4
export VD=${VD:-/home/user/clubage/full}; cd $VD; export NODE_PATH=$(npm root -g); O=$1;A=$2;B=$3;V=$4; W=${W:-4}
N=$(python3 -c "import math;a=round($A*24);b=math.floor($B*24);print(math.ceil((b-a)/240))"); mkdir -p $O
for k in 1 2 3 4 5 6; do rm -rf $O/*.lock $O/*.tmp; for q in $(seq $W); do node /home/user/alfie-video-kit/projects/football/clubage/engine/render.cjs $O $A $B $V >> $O/log 2>&1 & sleep .4; done; wait; [ $(ls $O/*.mp4 2>/dev/null | wc -l) -ge $N ] && break; echo RESTART $k >> $O/log; done
[ $(ls $O/*.mp4 | wc -l) -ge $N ] || { echo "RENDER_FAILED pieces missing, see ERR lines" >> $O/log; exit 1; }
ls $O/*.mp4 | sed "s|.*/|file '|;s|$|'|" > $O/list.txt; ffmpeg -v error -y -f concat -safe 0 -i $O/list.txt -c copy $O.mp4 && echo RENDER_DONE $(ls $O/*.mp4 | wc -l) $N >> $O/log
