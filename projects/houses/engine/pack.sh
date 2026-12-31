#!/bin/bash
# everything for YouTube in one folder (no small copy, no Shorts: owner rule)
cd /home/user/houses; F=full/final; N=uk_houses_2027_every_type_ranked_by_cold_fast_photo_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/houses/';m=open('/home/user/alfie-video-kit/projects/houses/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip()).replace('{{CREDITS}}',open(H+'credits_short.txt').read().strip())
d=m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip();t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Every Type of British House, Ranked by Cold (2027)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt; cp credits_all.txt $K/projects/houses/CREDITS.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Every Type of British House, Ranked by Cold (2027)
Upload on 1 January at 12:00 UK. The film mentions the cold health alert that ends on 4 January. Move the jobs film to 3 January, cars to 4, visa to 5, insurance to 6.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`. Schedule it for 1 January, 12:00 UK.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, the description and, under "Show more", the tags. "No, it's not made for kids". Language: English. Category: Education.
3. Thumbnail: upload `03_THUMBNAIL_A`. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
4. End screen (Studio, "Video elements"): add your video card and the subscribe card yourself, in the last 10 seconds.
5. After it is public: paste the pinned comment and pin it. If "A/B testing" is offered, add thumbnails B and C.

Facts were checked on 30 and 31 December 2026. All picture credits: `CREDITS_all.txt`.
G
ls -la pack
