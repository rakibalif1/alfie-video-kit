#!/bin/bash
# 4 phone-shaped Shorts from the same 3D page
cd /home/user/cities/full; mkdir -p final/shorts
python3 - > shorts.txt <<'P'
import json
L=json.load(open('tl.json'))['lines']
for n,a,b in [('1_london_vs_derby',0,8),('2_oxford_vs_cambridge',26,29),('3_minimum_wage_6_pounds_left',52,56),('4_same_visa_same_salary',57,59)]: print(n,round(max(0,L[a]['start']-.1),3),round(min(L[b]['end']+.45,L[b+1]['start']-.12),3))
P
while read n a b; do [ -f sh_$n.mp4 ] || bash render.sh sh_$n $a $b v
d=$(python3 -c "print(round($b-$a,3))"); ffmpeg -v error -y -i sh_$n.mp4 -ss $a -t $d -i loud.wav -map 0:v -map 1:a -c:v copy -af "afade=t=in:d=0.04,afade=t=out:st=$(python3 -c "print($d-.3)"):d=0.3" -c:a aac -b:a 192k -movflags +faststart -shortest final/shorts/short_${n}_living_map_threejs_chatterbox.mp4; done < shorts.txt; echo SHORTS_DONE; ls -la final/shorts
