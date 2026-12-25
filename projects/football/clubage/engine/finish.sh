#!/bin/bash
# finish.sh PROJECT : pic.mp4 + mix.wav -> MASTER (-14 LUFS, chapters, subtitles).  run after render.sh and sound.py.  PROJECT = folder in projects/football with meta.json
M=/home/user/alfie-video-kit/projects/football/${1:-clubage}/meta.json; V=$(python3 -c "import json;print(json.load(open('$M'))['dir'])"); N=$(python3 -c "import json;print(json.load(open('$M'))['name'])"); cd $V/full; mkdir -p final
python3 - $M <<'P'
import json,sys
T=json.load(open('tl.json'));Z=json.load(open(sys.argv[1]));s={}
for l in T['lines']: s.setdefault(l['scene'],l['start'])
C=[(0 if k=='0' else s['s'+k]-Z['lead'],v) for k,v in Z['chapters'].items()]
o=';FFMETADATA1\ntitle=%s\n'%Z['title']
for (a,n),b in zip(C,[c[0] for c in C[1:]]+[T['dur']]): o+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={n}\n'
open('chapters.txt','w').write(o);open('chapters_yt.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in C))
P
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | python3 -c "import sys,json;j=json.loads('{'+sys.stdin.read().rsplit('{',1)[1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:$J,aresample=192000,alimiter=limit=0.80:attack=2:release=40:level=0,aresample=48000 loud.wav
ffmpeg -v error -y -i pic.mp4 -i loud.wav -i full.srt -i chapters.txt -map 0:v -map 1:a -map 2:s -map_metadata 3 -map_chapters 3 -c:v copy -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng -metadata:s:a:0 language=eng -movflags +faststart final/${N}_MASTER.mp4
cp full.srt final/$N.srt; for x in v a; do ffprobe -v error -select_streams $x -show_entries stream=duration,nb_frames -of csv=p=0 final/${N}_MASTER.mp4; done; ls -la final
