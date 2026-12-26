#!/bin/bash
# films every 10 s piece whose pictures are all there; waits for the rest
cd /home/user/low; mkdir -p lk
while [ ! -f AUTOSTOP ]; do python3 prep.py >> prep.log 2>&1
 M=" $(T0=0 python3 miss.py) "; n=0
 for i in $(seq 0 62); do f=full/pic/$(printf %04d $i).mp4; s=$(stat -c%s $f 2>/dev/null || echo 0)
  if [[ "$M" == *" $i "* ]]; then [ $s -lt 9000 ] && echo x > $f; else [ $s -lt 9000 ] && { rm -f $f; n=$((n+1)); }; fi; done
 if [ $n -gt 0 ]; then echo "$(date +%T) film $n pieces" >> auto.log; bash r.sh >> r.log 2>&1; echo "$(date +%T) done" >> auto.log; fi
 if [ "$M" = "  " ] && [ $n -eq 0 ]; then echo ALL_FILMED >> auto.log; break; fi; sleep 45; done
