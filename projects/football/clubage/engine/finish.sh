#!/bin/bash
# finish.sh : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles) + small copy.  run after render.sh and sound.py
cd /home/user/clubage/full; mkdir -p final; N=premier_league_clubs_by_age_popup_book_threejs_chatterbox
python3 - <<'P'
import json
T=json.load(open('tl.json'));s={}
for l in T['lines']: s.setdefault(l['scene'],l['start'])
n={0:'Pubs against churches',1:'20 to 18: Leeds, Palace, Chelsea',4:'17 to 15: Hull, Brighton, Bournemouth',6:'14 and 13: Newcastle, Liverpool',8:'12 and 11: Brentford, Arsenal',10:'10 and 9: Coventry, Tottenham',12:'8 and 7: Man City, Sunderland',14:'6 and 5: Fulham, Ipswich',16:'4 and 3: Everton, Man United',18:'2: Aston Villa',19:'1: The oldest club',20:'The Crystal Palace question',21:'The secret winner'}
C=[(0 if k==0 else s[f's{k}']-.8,v) for k,v in n.items()]
o=';FFMETADATA1\ntitle=Every Premier League Club Ranked by Age\n'
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,aresample=48000 loud.wav
ffmpeg -v error -y -i pic.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
