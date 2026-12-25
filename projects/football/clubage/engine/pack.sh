#!/bin/bash
# everything for YouTube in one folder (after finish.sh and the small copy)
cd /home/user/clubage; F=full/final; N=premier_league_clubs_by_age_popup_book_threejs_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/clubage
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/clubage/';M=json.load(open('/home/user/clubage/pics/meta.json'));U=sorted(set(re.findall(r"im:'(\w+)'",open(R+'engine/spec.js').read())))
BK={'bournemouth':'Ward Lock guide to Bournemouth (1920)','brighton':'Ward Lock guide to Brighton (1916)','rowing':'W. B. Woodgate, Boating (1888)','cricket':'Steel and Lyttelton, Cricket (1898), drawn by Lucien Davis','cycleclub':'Albemarle and Hillier, Cycling (1896)','corner':'Montague Shearman, Athletics and Football','rugbyscrum':'Montague Shearman, Athletics and Football','smoky':'W. A. Shaw, Manchester Old and New (1894)','stbernard':'Vero Shaw, The Illustrated Book of the Dog (1881)'}
cc=[];pd=[];full=[]
for n in U:
    if n in BK: full.append(f"{n} | {BK[n]} | public domain book, archive.org\n");continue
    m=M[n];by=re.sub(r'\s*\(.*','',(m['by'] or '')).strip(' "').replace('Unknown authorUnknown author','unknown');full.append(f"{n} | {m['t']} | {m['lic']} | {by}\n")
    (cc if m['lic'].startswith('CC') else pd).append((m,by))
short=lambda t:re.sub(r'\s*\(geograph.*|\.\w+$','',t)
cr='Free licence photos, cropped (Wikimedia Commons): '+'; '.join(f"{short(m['t'])}, {by}, {m['lic']}" for m,by in cc)+'.\nPublic domain photos and prints (Wikimedia Commons): club team photos from 1857 to 1920, '+', '.join(sorted({by for m,by in pd if by and by.lower()!='unknown' and len(by)<45}))+'.\nOld book pictures (archive.org): '+'; '.join(sorted(set(BK[n] for n in U if n in BK)))+'.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open('/home/user/clubage/full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open('/home/user/clubage/full/final/youtube.md','w').write(m);open('/home/user/clubage/credits_all.txt','w').writelines(full);print(cr)
P
[ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Every Premier League Club Ranked by Age (2026/27)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Every Premier League Club Ranked by Age (2026/27)
About 10 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (the dog). If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (drawings, old photos and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Schedule for Sunday 27 December, 17:00 UK (two days after the Christmas film, so they do not fight each other). Or publish now, your choice.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.

Best moments if you make Shorts in YouTube Studio: the dog that bit (Chelsea), the lost dog (Manchester United), the last-minute pub (Nottingham Forest).
The list of clubs is for the 2026/27 season.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
