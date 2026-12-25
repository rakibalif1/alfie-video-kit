#!/bin/bash
# everything for YouTube in one folder (after finish.sh and the small copy).  pack.sh [text]
cd /home/user/xmas; F=full/final; N=why_football_stopped_on_christmas_day_popup_book_threejs_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/xmas
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/xmas/';M=json.load(open('/home/user/xmas-job/pics/meta.json'));U=sorted(set(re.findall(r"im:'(\w+)'",open(R+'spec.js').read())))
al={'crowd':'crowd1901','dinner':'dinner1958','steamsnow':'snowrail'};cc=[];pd=[];full=[]
for n in U:
    m=M[al.get(n,n)];by=re.sub(r'\s*\(.*','',(m['by'] or '')).replace('Unknown authorUnknown author','unknown').strip();t=re.sub(r'\s*\(\d{6,}\)|[ -]*geograph-\d+-by-[\w-]+|\.\w+$','',m['t'])
    full.append(f"{n} | {m['t']} | {m['lic']} | {by}\n");(cc if m['lic'].startswith('CC') else pd).append(f"{t}, {by}, {m['lic']}" if m['lic'].startswith('CC') else t)
cr='Free licence photos, cropped (Wikimedia Commons): '+'; '.join(cc)+'.\nPublic domain or no known restrictions (Wikimedia Commons): '+'; '.join(pd)+'.\nMusic: our own arrangements of "We Wish You a Merry Christmas" and "Silent Night" (old carols, free for everybody).'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open('/home/user/xmas/full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open('/home/user/xmas/full/final/youtube.md','w').write(m);open('/home/user/xmas/credits_all.txt','w').writelines(full);print(cr)
P
[ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Why Football Stopped on Christmas Day (Nobody Banned It)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Why Football Stopped on Christmas Day
Post this one TODAY (25 December). Tomorrow, Boxing Day, still works. About 10 minutes.
First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (the old team in Christmas hats). If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (drawings, old photos and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Public. Publish now, do not schedule.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
