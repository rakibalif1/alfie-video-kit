#!/bin/bash
# everything for YouTube in one folder; 4.0 licences need no picture title, so only the names of the photographers (after finish.sh and deliver.sh).  pack.sh [text]
cd /home/user/court; F=full/final; N=why_everyone_hates_your_club_lady_judge_canvas_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/court
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/court/';D='/home/user/court/';C=json.load(open(R+'credits.json'));L={};full=[]
cut=lambda x,n=26:(lambda y:y if len(y)<=n else y[:n].rsplit(' ',1)[0].rstrip(' ,-('))(re.sub(r'\s*\(\d+\)|_',' ',x).strip())
for k,v in sorted(C.items()):
    T,lic,by,pg=(v+['','',''])[:4];lic=re.sub('Public domain mark','Public domain',lic);full.append(f"{k} | {T} | {lic} | {by} | {pg}\n")
    if not lic.startswith(('CC BY','GFDL')): continue
    t=re.sub(r'\.\w{3,4}$|File:| ?- geograph.*','',T);by=re.sub(r'https?://www.flickr.com/photos/([^/]+)/?',r'\1 on Flickr',by);by=re.sub(r'^\(:|:\)$','',by);by=re.sub(r'\s*[(/;:].*|\s+from .*|\s+[Dd]erivative work.*','',re.sub(r'^(Original(ly)?( uploader was)?:?|photo taken by flickr user|Alex_Ferguson_02.jpg : \* Alex_Ferguson.jpg :)\s*','',by)).strip(' "')
    if t.startswith('Street photo'): by+=' / Panoramax';t='street photos'
    L.setdefault(lic,{}).setdefault(by,[]);cut(t) in L[lic][by] or L[lic][by].append(cut(t))
cr='Real pictures, cropped and with text on them. '+'. '.join(f"{l}: "+', '.join((b if l.endswith('4.0') else f"{b} ({', '.join(t)})") for b,t in sorted(q.items())) for l,q in sorted(L.items()))+'. Public domain and CC0: Wellcome Collection, Rijksmuseum, Nationaal Archief / Anefo, The British Library, The Metropolitan Museum of Art, Europeana, Wikimedia Commons, StockSnap, ISO Republic, Negative Space.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(D+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(D+'full/final/youtube.md','w').write(m);open(D+'credits_all.txt','w').writelines(full);print(cr)
P
[ $? = 0 ] || exit 1; [ "$1" = text ] && exit
python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Why Everyone Hates Your Club: All 20 Premier League Clubs on Trial" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
for t in pack/03_THUMBNAIL_?_?_*; do mv $t $(echo $t | sed "s/_\([ABC]\)_\1_/_\1_/"); done
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Why Everyone Hates Your Club: All 20 Premier League Clubs on Trial
Uploading takes about 10 minutes. First look at the top right: the channel must be **Clubopedia**.

1. YouTube Studio > Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
2. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters and credits are inside).
3. Thumbnail: `03_THUMBNAIL_A`. If YouTube offers "Test & compare", add B and C.
4. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Sports. AI question: No (real photos, our own drawings and a computer voice that is no real person).
5. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
6. End screen: add the film "Every Premier League Club Ranked by Age" and the subscribe button.
7. Open the video, paste the pinned comment from file 04, press the three dots > Pin.
G
[ -f small.mp4 ] && cp small.mp4 pack/05_SMALL_COPY_$N.mp4; ls -la pack
