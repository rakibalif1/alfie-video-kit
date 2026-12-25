#!/bin/bash
# everything for YouTube in one folder (after finish.sh and the small copy).  pack.sh [text]
cd /home/user/lostclubs; F=full/final; N=football_clubs_that_no_longer_exist_clay_stopmotion_threejs_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/lostclubs
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/lostclubs/';D='/home/user/lostclubs/';M=json.load(open(D+'pics/meta.json'));M.update(json.load(open(D+'pics/big/meta.json')));U=sorted(set(re.findall(r"'p','(\w+)'",open(R+'engine/spec.js').read()))|{'renton','fcainter','cathkin'})
cc=[];pd=[];full=[]
for n in U:
    m=M[n];by=re.sub(r'\s*\(.*','',(m['by'] or '')).replace('Unknown authorUnknown author','unknown').strip(' "');t=re.sub(r', Bestanddeelnr.*|\.\w+$','',m['t'])
    full.append(f"{n} | {m['t']} | {m['lic']} | {by}\n");(cc if m['lic'].startswith('CC') else pd).append(f"{t}, {by}, {m['lic']}" if m['lic'].startswith('CC') else t)
cr='Free licence photos, cropped (Wikimedia Commons; the Dutch photos are from Nationaal Archief / Anefo): '+'; '.join(cc)+'.\nPublic domain (Wikimedia Commons): '+'; '.join(pd)+'.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(D+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(D+'full/final/youtube.md','w').write(m);open(D+'credits_all.txt','w').writelines(full);print(cr)
P
[ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "10 Football Clubs That No Longer Exist (And What They Left Behind)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: 10 Football Clubs That No Longer Exist
About 10 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (the young player). If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (our own clay world, old photos and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Schedule for Monday 28 December, 17:00 UK. That gives the first two films time to be found.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
