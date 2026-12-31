#!/bin/bash
# everything for YouTube in one folder
cd /home/user/jobs; F=full/final; N=highest_paying_uk_jobs_no_degree_2027_fast_photo_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/jobs/';m=open('/home/user/alfie-video-kit/projects/jobs2027/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Highest Paying UK Jobs Without a Degree, Ranked (2027)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Highest Paying UK Jobs Without a Degree (2027)
This is the NEW version (louder music, real laughs, no boxes at the end). Upload THIS one, not the file sent on 30 December. It REPLACES the scheduled video "Highest Paying Part-Time Jobs for Students".

1. YouTube Studio > Content > the old scheduled video > three dots > Delete forever. (YouTube cannot swap the file of a video.)
2. Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
3. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters are inside).
4. Thumbnail: `03_THUMBNAIL_A`. (B is for the test after the film is public.)
5. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Education.
6. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
7. End screen (last seconds, the film has plain pictures there): add one video and the Subscribe circle yourself.
8. Schedule: 1 January 2027, 12:00 UK. After it is public: paste the pinned comment and pin it.

## After it is public
On a computer: Studio > Details > Thumbnail > "A/B test": add A and B. Do not change anything until YouTube shows the winner.
Pay figures: Office for National Statistics 2026, checked in December 2026. All picture credits: `CREDITS_all.txt`.
G
ls -la pack
