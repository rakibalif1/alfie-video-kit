#!/bin/bash
# fw.sh NAME OUT : keep finish.sh alive until it ends
cd /home/user/alfie-video-kit/projects/studio_kit; L=/home/user/$1/finish.log
until grep -q "FINISH_END" $L 2>/dev/null; do ./finish.sh $1 $2 >> $L 2>&1; sleep 3; done
