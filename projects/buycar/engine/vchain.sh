#!/bin/bash
# waits for the first voice pass, then records the three corrected lines
cd /home/user/buycar/full
until grep -aq VOICE_DONE voice.log; do sleep 5; done
python3 /home/user/alfie-video-kit/projects/surnames/mkep.py /home/user/buycar/full
sed -i 's/VOICE_DONE/FIRST_PASS/' voice.log; bash voice.sh; echo ALLVOICE >> voice.log
