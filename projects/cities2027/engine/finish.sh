#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/cit/full; mkdir -p final; N=best_uk_cities_2027_money_after_rent_fast_photo_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'Half of your pay'),(s[4],'51 to 45: Bath, Brighton, Bristol'),(s[11],'Where the numbers come from'),(s[12],'44 and 43: London and Oxford'),(s[16],'42 to 36: Nottingham to Newcastle'),(s[22],'35 to 31: Gloucester to Swansea'),(s[24],'30 to 23: Manchester to Lincoln'),(s[31],'22 and 21: Leeds against Bradford'),(s[33],'20 to 11: Wolverhampton to Doncaster'),(s[38],'The top ten: Glasgow to Coventry'),(s[46],'The small change: London jumps to 4'),(s[51],'3 and 2: Dundee and Derby'),(s[54],'1: closer to Norway than to London'),(s[58],'On the minimum wage'),(s[61],'Three checks before you move')]
o=';FFMETADATA1\ntitle=Best UK Cities 2027: All 51 Ranked by Money Left After Rent\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
