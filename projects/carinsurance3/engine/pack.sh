#!/bin/bash
# everything for YouTube in one folder
cd /home/user/ins3; F=full/final; N=car_insurance_2027_every_part_of_the_uk_ranked_map_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/ins3/';m=open('/home/user/alfie-video-kit/projects/carinsurance3/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Car Insurance 2027: Every Part of the UK Ranked, From £517 to £1,079" --pack-md $F/youtube.md --thumbs $(ls thumbs/[AB]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt; cp $K/projects/carinsurance3/START_HERE.md pack/00_START_HERE.md; ls -la pack
