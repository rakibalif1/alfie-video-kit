#!/bin/bash
# everything for YouTube in one folder (no small copy, no Shorts: owner rule)
cd /home/user/parking; F=full/final; N=uk_parking_rules_2027_every_ticket_ranked_fast_photo_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/parking/';m=open('/home/user/alfie-video-kit/projects/parking2027/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "UK Parking Rules 2027: Every Ticket Ranked, From £0 to £24,500" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt; cp credits_all.txt $K/projects/parking2027/CREDITS.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: UK Parking Rules 2027
This film replaces "Parking Ticket UK 2026", planned for 31 December, 12:00 UK.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`. Schedule: 31 December, 12:00.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, the description (chapters are inside) and, under "Show more", the tags. "No, it's not made for kids". Language: English. Category: Education.
3. Thumbnail: upload `03_THUMBNAIL_A`. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
4. End screen (Studio, step "Video elements"): add your video card and the subscribe card yourself, anywhere, in the last 12 seconds. The film has no boxes of its own.
5. When the new film is scheduled, open the old parking film and remove its schedule (set it to Private).

## After it is public
Paste the pinned comment and pin it. If "A/B testing" is offered on the computer, add thumbnail B.
Facts were checked on 24 and 30 December 2026. All picture credits: `CREDITS_all.txt`.
G
ls -la pack
