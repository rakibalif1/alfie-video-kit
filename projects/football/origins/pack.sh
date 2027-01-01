#!/bin/bash
# everything for YouTube in one folder (after finish.sh and deliver.sh).  pack.sh [text]
cd /home/user/ori; F=full/final; N=clubs_wrong_sport_ranked_scoreboard_canvas_chatterbox; K=/home/user/alfie-video-kit; R=$K/projects/football/origins
python3 - <<'P'
import json,re
R='/home/user/alfie-video-kit/projects/football/origins/';D='/home/user/ori/';C=json.load(open(R+'credits.json'));L={};full=[]
cut=lambda x,n=11:(lambda y:y if len(y)<=n else y[:n].rsplit(' ',1)[0].rstrip(' ,-('))(re.sub(r'\s*\(\d+\)|_',' ',x).strip())
for k,v in sorted(C.items()):
    T,lic,by,pg=(v+['','',''])[:4];lic=re.sub('Public domain mark','Public domain',lic);full.append(f"{k} | {T} | {lic} | {by} | {pg}\n")
    if not lic.startswith(('CC BY','GFDL')): continue
    t=re.sub(r'\.\w{3,4}$|File:| ?- geograph.*','',T);by=re.sub(r'https?://www.flickr.com/photos/([^/]+)/?',r'\1 on Flickr',by);by=re.sub(r'^\(:|:\)$','',by);by=re.sub(r'\s*[(/;:].*|\s+from .*|\s+[Dd]erivative work.*','',re.sub(r'^(Original(ly)?( uploader was)?:?|photo taken by flickr user|Alex_Ferguson_02.jpg : \* Alex_Ferguson.jpg :)\s*','',by)).strip(' "')
    if t.startswith('Street photo'): by+=' / Panoramax';t='street photos'
    L.setdefault(lic,{}).setdefault(by,[]);cut(t) in L[lic][by] or L[lic][by].append(cut(t))
cr='Real pictures, cropped and with text on them. '+'. '.join(f"{l}: "+', '.join((b if l.endswith('4.0') else f"{b} ({', '.join(t)})") for b,t in sorted(q.items())) for l,q in sorted(L.items()))+'. Public domain and CC0: Dutch National Archive (Anefo), museum and library collections, Timmy96 (Wikimedia Commons), Negative Space.'
m=open(R+'youtube.md').read().replace('{{CHAPTERS}}',open(D+'full/chapters_yt.txt').read()).replace('{{CREDITS}}',cr)
d=m.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=m.split('# TAGS')[1].split('# PINNED')[0].strip();print('description',len(d),'tags',len(t));assert len(d)<5000 and len(t)<=500 and '<' not in d and '{{' not in m
open(D+'full/final/youtube.md','w').write(m);open(D+'credits_all.txt','w').writelines(full);print(cr)
P
[ $? = 0 ] || exit 1; [ "$1" = text ] && exit
O=/home/user/final/WRONGSPORT; mkdir -p $O; P=4_FEB_WRONG_SPORT; es=$(python3 -c "import json;d=json.load(open('full/tl.json'));t=int([l for l in d['lines'] if l['scene']=='s17'][0]['start']+1);t=max(t,int(d['dur']-20)+1);print('%d:%02d'%divmod(t,60))")
V=$F/${N}_MASTER.mp4; ln -f $V $O/${P}_1_VIDEO.mp4 || cp $V $O/${P}_1_VIDEO.mp4; cp $F/$N.srt $O/${P}_2_SUBTITLES.srt; cp th/A.jpg $O/${P}_3A_THUMBNAIL.jpg; cp th/B.jpg $O/${P}_3B_THUMBNAIL.jpg; cp th/C.jpg $O/${P}_3C_THUMBNAIL.jpg; cp $F/youtube.md $O/${P}_4_TEXT.md
cat > $O/${P}_0_GUIDE.md <<G
# 24 Football Clubs That Started in the WRONG Sport, Ranked (2027)
Schedule for: **Thursday 4 February 2027, 12:00**

1. studio.youtube.com, top right must say **Clubopedia**. Create > Upload videos > ${P}_1_VIDEO.mp4
2. Open ${P}_4_TEXT.md: copy the title and the description.
3. Thumbnail: ${P}_3A_THUMBNAIL.jpg (3B and 3C are for the A/B test, one day later, on a computer). Playlist: **Every Club, Ranked**. Not made for kids.
4. Show more: paste the tags. Language English, category Sports, AI question: No.
5. Subtitles: Add > Upload file > With timing > ${P}_2_SUBTITLES.srt
6. End screen from **$es**: Video "best for viewer" on the left, Subscribe on the right.
7. Schedule: 4 February 2027, 12:00. When it is public, paste the pinned comment (end of the text file) and pin it.
G
ls -la $O
