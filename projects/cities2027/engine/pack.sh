#!/bin/bash
# everything for YouTube in one folder
cd /home/user/cit; F=full/final; N=best_uk_cities_2027_money_after_rent_fast_photo_webgl_chatterbox; K=/home/user/alfie-video-kit; python3 full/credits.py
python3 - <<'P'
H='/home/user/cit/';raw=open('/home/user/alfie-video-kit/projects/cities2027/youtube.md').read().replace('{{CHAPTERS}}',open(H+'full/chapters_yt.txt').read().strip())
c=open(H+'credits_short.txt').read().strip();head,rest=c.split(', by: ',1);names,tail=rest.split('. Cropped',1);names=names.split(', ')
def build(n):
    cr=head+', by: '+', '.join(names[:n])+(' and the photographers named in the pinned comment' if n<len(names) else '')+'. Cropped'+tail
    m=raw.replace('{{CREDITS}}',cr);return m,m.split('DESCRIPTION\n')[1].split('\nTAGS\n')[0].strip()
n=len(names)
while len(build(n)[1])>4990: n-=1
m,d=build(n)
if n<len(names): m=m.rstrip()+'\n\nMore photo credits: '+', '.join(names[n:])+'.\n'
t=m.split('\nTAGS\n')[1].split('\nPINNED')[0].strip();p=m.split('PINNED COMMENT\n')[1]
print('description',len(d),'tags',len(t),'pinned',len(p),'names in description',n,'of',len(names));assert len(d)<5000 and len(t)<=500 and len(p)<9900 and '<' not in d and '{{' not in m
open(H+'full/final/youtube.md','w').write(m)
P
rm -rf pack; python3 $K/tools/make_upload_pack.py --out pack --video $F/${N}_MASTER.mp4 --title "Best UK Cities 2027: All 51 Ranked by Money Left After Rent" --pack-md $F/youtube.md --thumbs $(ls thumbs/[ABC]_*.jpg) --srt $F/$N.srt
cp credits_all.txt pack/CREDITS_all.txt
cat > pack/00_START_HERE.md <<'G'
# Upload guide: Best UK Cities 2027
This film REPLACES the scheduled video "Best UK Cities 2026" (2 January, 12:00).

1. YouTube Studio > Content > the old scheduled cities video > three dots > Delete forever. (YouTube cannot swap the file of a video.)
2. Create > Upload videos > choose `01_VIDEO_..._MASTER.mp4`.
3. Open `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md`. Copy the title, then the description (chapters are inside).
4. Thumbnail: `03_THUMBNAIL_A`. (B is for the test after the film is public.)
5. "Show more": copy the tags. Audience: "No, it's not made for kids". Language: English. Category: Education.
6. Subtitles: Add > Upload file > With timing > `02_SUBTITLES_english.srt`.
7. End screen (last seconds, the film has plain pictures there): add one video and the Subscribe circle yourself.
8. Schedule: 2 January 2027, 12:00 UK. As soon as it is public: paste the pinned comment and pin it (it holds the rest of the photo credits, so do not skip it).

## After it is public
On a computer: Studio > Details > Thumbnail > "A/B test": add A and B. Do not change anything until YouTube shows the winner.
All picture credits: `CREDITS_all.txt`.
G
ls -la pack
