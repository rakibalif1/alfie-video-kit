#!/bin/bash
# everything for YouTube in one folder
cd /home/user/par; F=full/final; N=which_countries_does_britain_refuse_most_2027_departures_board_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/par/';m=open('/home/user/alfie-video-kit/projects/parents2027/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Which Countries Does Britain Refuse Most? 83 Passports Ranked (2027)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[AB]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt; cp $K/projects/parents2027/START_HERE.md pack/00_START_HERE.md; ls -la pack
