#!/bin/bash
# everything for YouTube in one folder
cd /home/user/newcomers; F=full/final; N=where_british_people_come_from_living_paintings_webgl_chatterbox; K=/home/user/alfie-video-kit; export R=$K/projects/newcomers
python3 - <<'P'
import os,re
R=os.environ['R']+'/';H='/home/user/newcomers/'
cr=open(H+'credits_short.txt').read().strip()+' Globe: made with Natural Earth (public domain). Full list with titles: see the pinned credits file or ask in the comments.'
cr=cr.replace(' Full list with titles: see the pinned credits file or ask in the comments.','')
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Where Do British People Come From? 10,000 Years of Newcomers" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Where Do British People Come From?
About 8 and a half minutes. Best time to publish: 12:00 UK.

## The video
1. Open YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the recommended title, then the description (the chapters are already inside).
3. Thumbnail: upload `03_THUMBNAIL_A` (90% VANISHED). If YouTube offers "Test & compare", add B and C too.
4. Press "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Education.
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Public, or Schedule for 12:00 UK. Press Publish.
7. Open the video, paste the pinned comment from file 04, then press the three dots > Pin.
8. This topic can bring angry comments. Studio > Settings > Community > turn on "Hold potentially inappropriate comments for review".

## Shorts
Make them in YouTube Studio: open the video > Edit > Clips / Create Short. Good moments: the people who disappeared (start), the Roman soldier's socks, the husband joke, the church that became a synagogue and a mosque.

## One day later
Look at Studio > Analytics > Reach. If the click rate is under 4%, change to thumbnail B.
Facts were checked in December 2026. The list of all picture credits is in `CREDITS_all.txt`.
G
ffmpeg -v error -y -i full/picsmall.mp4 -i full/loud.wav -c:v copy -c:a aac -b:a 128k -movflags +faststart small.mp4; [ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4
ls -la pack
