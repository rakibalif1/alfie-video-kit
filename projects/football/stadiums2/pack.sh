#!/bin/bash
# everything for YouTube in one folder (after finish.sh and the small copy).  pack.sh [text]
cd /home/user/stadiums2; F=full/final; N=10_lost_football_stadiums_chalk_on_real_photos_canvas_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/stadiums2
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/stadiums2/';D='/home/user/stadiums2/';C=json.load(open(R+'credits.json'));S=''.join(open(R+f'engine/{x}.js').read() for x in 'abd');U=sorted(k for k in C if re.search(r"'%s'[,)\]]"%k,S) or re.search(r"\?'%s'"%k,S))
g={};full=[]
for n in U:
    T,lic,by=C[n];t=re.sub(r', Bestanddeelnr.*|\.\w+$','',T);by=re.sub(r'\s*\(.*','',by).replace('Unknown authorUnknown author','');by=re.sub(r' from .*| at English Wikipedia','',by).strip(' "');t=re.sub(r' ?- geograph.*| \(\d{6,}\)','',t).strip()
    full.append(f"{n} | {T} | {lic} | {by}\n");q=g.setdefault((by,lic) if lic.startswith('CC') else ('public domain',''),[]);t=t+(f' ({by})' if by and not lic.startswith('CC') else '');t in q or q.append(t)
K=[(k,t) for k,t in g.items() if k[1].startswith('CC BY')]
cr='Real photos, cropped and drawn on. '+'; '.join(f"{by}, {lic}: {', '.join(t)}" for (by,lic),t in sorted(K,key=lambda x:x[0][1]))+'. Public domain: Nationaal Archief / Anefo, J. van Eck, Library of Congress, Caras y Caretas (Biblioteca Nacional de España), Centro de Fotografía de Montevideo. CC0: Aphextm, StockSnap, ISO Republic.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(D+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(D+'full/final/youtube.md','w').write(m);open(D+'credits_all.txt','w').writelines(full);print(cr)
P
[ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "10 Lost Football Stadiums: What Stands There Now?" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: 10 Lost Football Stadiums
The film is 7 minutes 40 seconds long. Uploading takes about 10 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (the chalk goal on the street). If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (our own chalk drawings, real photos and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Schedule for Monday 28 December, 17:00 UK. One film every two or three days is enough.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
