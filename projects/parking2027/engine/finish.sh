#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/parking/full; mkdir -p final; N=uk_parking_rules_2027_every_ticket_ranked_fast_photo_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'Pavement parking in 2027'),(s[3],'16 to 14: tickets you should not pay in full'),(s[14],'13: Engine on while parked'),(s[17],'12: Council ticket'),(s[21],'11: Private car park'),(s[25],'10: Pavement parking and the £130 question'),(s[30],'9: London (and the embassies)'),(s[33],'8: The private ticket in the bin'),(s[37],'7: The expensive drawer'),(s[41],'6: Towed'),(s[44],'5 to 3: police fines up to £1,000'),(s[51],'2: £1,906 in Derby'),(s[55],'1: £24,500 in Dundee'),(s[61],'What to do with your ticket')]
o=';FFMETADATA1\ntitle=UK Parking Rules 2027: Every Ticket Ranked, From £0 to £24,500\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
