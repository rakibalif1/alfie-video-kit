#!/bin/bash
# everything for YouTube in one folder
cd /home/user/cities; F=full/final; N=uk_cities_ranked_living_map_threejs_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/ukcities
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/ukcities/';C=json.load(open('/home/user/cities/ph/full_credits.json'))
g={};full=[]
for n,(by,lic,t) in C.items():
    by=('Antony McCallum (WyrdLight.com)' if 'McCallum' in by else re.sub(r'\s*[:(].*$','',by).strip());full.append(f"{n} | {t} | {lic} | {by}\n");g.setdefault('CC0' if 'CC0' in lic else lic,[]).append(by)
cr='Photos from Wikimedia Commons and free CC0 sites, cropped and darkened: '+' | '.join(f"{k}: {', '.join(sorted(set(v)))}" for k,v in sorted(g.items()))+'. Map and figures: Office for National Statistics, Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2026.'
ch=open('/home/user/cities/full/chapters_yt.txt').read()
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',ch).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open('/home/user/cities/full/final/youtube.md','w').write(m);open('/home/user/cities/credits_all.txt','w').writelines(full)
P
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Best UK Cities 2026: 51 Ranked by Money Left After Rent" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Best UK Cities 2026: 51 Ranked by Money Left After Rent
About 10 minutes. Best time to publish: 12:00 UK.

## The video
1. Open YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the recommended title, then the description (the chapters are already inside).
3. Thumbnail: upload `03_THUMBNAIL_A` (London is 44th). If YouTube offers "Test & compare", add B and C too.
4. Press "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Education.
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Public, or Schedule for 12:00 UK. Press Publish.
7. Open the video, paste the pinned comment from file 04, then press the three dots > Pin.
8. When people write their city, answer with its number from `06_ALL_51_CITIES_for_comments.md`.

## Shorts
Make them in YouTube Studio: open the video > Edit > Clips / Create Short. Good moments: 0:00 London vs Derby, the minimum wage part (£6 left), Oxford vs Cambridge.

## One day later
Look at Studio > Analytics > Reach. If the click rate is under 4%, change to thumbnail B.
Facts are from December 2026. New pay figures come out in autumn 2027.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4
cp $R/full_ranking.md pack/06_ALL_51_CITIES_for_comments.md

