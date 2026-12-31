#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/houses/full; mkdir -p final; N=uk_houses_2027_every_type_ranked_by_cold_fast_photo_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'Your house is losing heat'),(s[4],'9: Tower block'),(s[11],'8: Small block of flats'),(s[17],'7: Mid terrace and back-to-backs'),(s[26],'6: Semi-detached'),(s[35],'5: Detached'),(s[44],'4: End terrace'),(s[49],'3: Bungalow'),(s[56],'2: Converted flat'),(s[62],'1: Homes built before 1919'),(s[73],'Tudor to Edwardian, and Oxford'),(s[82],'What to do tonight')]
o=';FFMETADATA1\ntitle=UK Parking Rules 2027: Every Ticket Ranked, From £0 to £24,500\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
