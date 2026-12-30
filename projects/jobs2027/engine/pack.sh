#!/bin/bash
# everything for YouTube in one folder
cd /home/user/jobs; F=full/final; N=highest_paying_uk_jobs_no_degree_2027_fast_photo_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 $K/projects/jobs2027/engine/credits.py
python3 - <<'P'
H='/home/user/jobs/';m=open('/home/user/alfie-video-kit/projects/jobs2027/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "40 Most Common Surnames in Britain, Ranked (One Is Disgusting)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: 40 Most Common Surnames in Britain
Best time to publish: 12:00 UK.

1. Open YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters are inside).
3. Thumbnail: upload `03_THUMBNAIL_A`. If YouTube offers "Test & compare", add B and C too.
4. Press "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Education.
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`. Then publish, paste the pinned comment and pin it.

## One day later
Studio > Analytics > Reach. If the click rate is under 4%, change to thumbnail B.
Facts were checked in December 2026. All picture credits: `CREDITS_all.txt`.
G
ls -la pack
