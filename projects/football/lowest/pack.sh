#!/bin/bash
# everything for YouTube in one folder (after finish.sh and deliver.sh).  pack.sh [text]
cd /home/user/low; F=full/final; N=every_premier_league_club_at_its_lowest_point_newspaper_canvas_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/lowest
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/lowest/';D='/home/user/low/';C=json.load(open(R+'credits.json'));S=open(R+'engine/film.js').read()
U=sorted(k for k in C if re.search(r"'%s'"%k,S));g={};full=[]
for n in U:
    T,lic,by=C[n][:3];t=re.sub(r', Bestanddeelnr.*|\.\w+$|File:','',T);by=re.sub(r'\s*\(.*','',by).replace('Unknown authorUnknown author','').strip(' "');t=re.sub(r' ?- geograph.*| \(geograph.*| \(\d{6,}\)','',t).strip()
    full.append(f"{n} | {T} | {lic} | {by} | {C[n][3] if len(C[n])>3 else ''}\n");q=g.setdefault((by,lic) if lic.startswith(('CC BY','GFDL')) else ('public domain',''),[]);t in q or q.append(t)
K=[(k,t) for k,t in g.items() if k[1]]
cr='Real photos, cropped and with text on them. '+'; '.join(f"{by}, {lic}: {', '.join(x[:48] for x in t)}" for (by,lic),t in sorted(K,key=lambda x:x[0][1]))+'. Public domain and CC0: Nationaal Archief / Anefo, Rijksmuseum, Wikimedia Commons, StockSnap.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(D+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(D+'full/final/youtube.md','w').write(m);open(D+'credits_all.txt','w').writelines(full);print(cr)
P
[ $? = 0 ] || exit 1; [ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Every Premier League Club at Its Lowest Point, Ranked (2026/27)" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Every Premier League Club at Its Lowest Point
Uploading takes about 10 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (the old team, "WHO FELL LOWEST?"). It has the same look as your film with four thousand views. If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (real photos, our own drawings and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. End screen: add the film "Every Premier League Club Ranked by Age" and the subscribe button.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
