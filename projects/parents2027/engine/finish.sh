#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/par/full; mkdir -p final; N=which_countries_does_britain_refuse_most_2027_departures_board_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'One whole country gets a no'),(s[4],'83 to 72: the easiest passports'),(s[8],'How this list is counted'),(s[10],'71 to 61: and India'),(s[14],'Mistake 1: money from nowhere'),(s[18],'59 to 43, and mistake 2'),(s[22],'38 to 29: the strangest one'),(s[26],'Mistake 3, and three myths'),(s[32],'28 to 20: Nigeria and Ghana'),(s[35],'What a no costs'),(s[40],'Mistake 4: two stories'),(s[42],'17 to 7: a coin in the air'),(s[47],'Mistake 5: 10 years'),(s[50],'Numbers 6, 5 and 4'),(s[53],'The top 3'),(s[57],'The closed door'),(s[61],'Refused? Do this')]
o=';FFMETADATA1\ntitle=Which Countries Does Britain Refuse Most? 83 Passports Ranked (2027)\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -af "aresample=192000,alimiter=limit=0.78:level=false:attack=3:release=60,aresample=48000" -c:a aac -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
