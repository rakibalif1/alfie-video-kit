#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/ins3/full; mkdir -p final; N=car_insurance_2027_every_part_of_the_uk_ranked_map_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'Up 12% in 2027?'),(s[3],'17 and 16: Wales and the Borders'),(s[10],'15: The Magic Roundabout'),(s[14],'14: Cars with no MOT'),(s[18],'13 and 12: your street decides'),(s[24],'11: the 28 day trick'),(s[27],'10: The South East'),(s[30],'9: every four minutes'),(s[33],'8: £721 for a job title'),(s[38],'7 and 6: crash for cash'),(s[44],'5: The North West'),(s[48],'4: The West Midlands'),(s[51],'The top three'),(s[54],'2: The biggest shock'),(s[58],'Three things to do tonight'),(s[59],'1: The dearest'),(s[63],'All 17 in one picture')]
o=';FFMETADATA1\ntitle=Car Insurance 2027: Every Part of the UK Ranked\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -af "aresample=192000,alimiter=limit=0.70:level=false:attack=3:release=60,aresample=48000" -c:a aac -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
