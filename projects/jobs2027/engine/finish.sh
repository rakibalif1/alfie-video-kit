#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + short cuts' sound
cd /home/user/jobs/full; mkdir -p final; N=highest_paying_uk_jobs_no_degree_2027_fast_photo_webgl_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s=[l['start'] for l in T['lines']]
C=[(0,'The wig or the train?'),(s[5],'28 to 26: Electrician, websites, prison officer'),(s[10],'What these numbers mean'),(s[12],'25 to 21: Data analyst to civil service'),(s[18],'20 to 16: Sales, lorry driver, TV'),(s[25],'15 to 12: Air con to firefighter'),(s[31],'The job that is missing'),(s[36],'11 to 7: Technician to track worker'),(s[44],'6 and 5: Crane driver, train guard'),(s[49],'4 and 3: Underwriter, police officer'),(s[53],'2: The room you never noticed'),(s[56],'1: Train driver'),(s[62],'A degree that costs you nothing'),(s[65],'Which one surprised you?')]
o=';FFMETADATA1\ntitle=Highest Paying UK Jobs Without a Degree, Ranked (2027)\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000 loud.wav
ffmpeg -v error -y -i picf.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
