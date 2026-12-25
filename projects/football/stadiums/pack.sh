#!/bin/bash
# everything for YouTube in one folder (after finish.sh and the small copy).  pack.sh [text]
cd /home/user/stadiums; F=full/final; N=10_lost_football_stadiums_printed_paper_threejs_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/stadiums
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/stadiums/';D='/home/user/stadiums/';M=json.load(open(D+'pics/meta_alias.json'));S=open(R+'engine/spec.js').read();U=sorted(set(re.findall(r"'p','(\w+)'",S))|{x for q in re.findall(r"'b','(\w+)','(\w+)'",S) for x in q})
g={};full=[]
for n in U:
    m=M[n];by=re.sub(r'\s*\(.*','',(m['by'] or '')).replace('Unknown authorUnknown author','unknown').strip(' "');t=re.sub(r', Bestanddeelnr.*|\.\w+$','',m['t'])
    by=re.sub(r'@\S+| ~ .*| at English Wikipedia| from .*|Flickr user: |No machine-readable author provided. |~commonswiki assumed|, Manchester, UK','',by).strip();t=re.sub(r' ?- geograph.*| \(\d{6,}\)','',t).strip()
    full.append(f"{n} | {m['t']} | {m['lic']} | {by}\n");g.setdefault((by,m['lic']) if m['lic'].startswith(('CC','No')) else ('public domain',''),[]).append(t)
cr='Photos from Wikimedia Commons, cropped. '+'; '.join(f"{by}, {lic}: {', '.join(t)}" if lic else f"Public domain: {', '.join(t)}" for (by,lic),t in sorted(g.items(),key=lambda x:x[0][1]=='' ))+'.'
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
About 9 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A` (then and now, with a real photo). If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (our own printed-paper world, real photos and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. Visibility: Schedule for Sunday 3 January, 17:00 UK, three days after the film about the 22 clubs.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
