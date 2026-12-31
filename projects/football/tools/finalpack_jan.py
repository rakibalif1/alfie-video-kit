import json,re,os,shutil,glob
H='/home/user/';R=H+'alfie-video-kit/projects/football/';N=json.load(open('/tmp/t/newcred.json'))
J={'ars':('arsenal','4_ARSENAL/ARSENAL','ARSENAL','4 January 2027, 12:00',H+'new/4_ARSENAL/ARSENAL_3_THUMBNAIL.jpg','Which Premier League Club Is Closest to Going Broke?'),
'city':('city','5_CITY/CITY','MAN_CITY','3 January 2027, 10:00',H+'thumbs31/city_v2.jpg','Which Premier League Club Is Closest to Going Broke?'),
'champ':('champ','pack_champ/07_CHAMPIONSHIP_AGE','CHAMPIONSHIP_AGE','5 January 2027, 12:00',H+'champ/thumbs/best.jpg','Every Premier League Club Ranked by Age')}
import sys
for w in sys.argv[1:]:
    p,old,n,when,th,nx=J[w];o=H+'final/'+n;os.makedirs(o,exist_ok=True);t=open(H+'new/'+old+'_4_TEXT.md').read();y=open(R+p+'/youtube.md').read()
    if w=='city':t=y.split('CHAPTERS')[0]+'CHAPTERS'+t.split('CHAPTERS',1)[1]
    ch=open(H+w+'/recut/chapters.txt').read().strip();t=re.sub(r'(CHAPTERS\n)(?:\d+:\d\d .*\n?)+',lambda m:m[1]+ch+'\n',t)
    L={}
    for k,v in N[p].items():
        if v[1].startswith('CC BY'):L.setdefault(v[1],[]);v[2] in L[v[1]] or L[v[1]].append(v[2].replace(' at English Wikipedia','').split(' from ')[0])
    t=re.sub(r'(PICTURES\n)(.*?)(\n\n#)',lambda m:m[1]+m[2].rstrip()+' Last pictures: '+'; '.join(f"{l}: {', '.join(dict.fromkeys(b))}" for l,b in L.items())+'.'+m[3],t,count=1,flags=re.S)
    d=t.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();print(n,'description',len(d));assert ch in d and len(d)<5000 and '<' not in d,len(d)
    title=t.split('\n')[1];es=open(H+w+'/recut/endstart.txt').read()
    os.path.exists(f'{o}/{n}_1_VIDEO.mp4') and os.remove(f'{o}/{n}_1_VIDEO.mp4');os.link(H+w+'/recut/film.mp4',f'{o}/{n}_1_VIDEO.mp4');shutil.copy(H+w+'/recut/film.srt',f'{o}/{n}_2_SUBTITLES.srt');shutil.copy(th,f'{o}/{n}_3_THUMBNAIL.jpg');open(f'{o}/{n}_4_TEXT.md','w').write(t)
    open(f'{o}/{n}_0_GUIDE.md','w').write(f'''# {title}
Schedule for: **{when}**

1. studio.youtube.com, top right must say **Clubopedia**. Create > Upload videos > {n}_1_VIDEO.mp4.
2. Copy title and description from {n}_4_TEXT.md.
3. Thumbnail: {n}_3_THUMBNAIL.jpg. Not made for kids.
4. Show more: paste the tags. Language English, category Sports, AI question: No.
5. Subtitles: Upload file > With timing > {n}_2_SUBTITLES.srt.
6. End screen, from {es} to the end: Video "{nx}" on the left, Subscribe on the right. No box in the film any more, any place is fine.
7. Schedule: {when}. When it is public: post and pin the comment from the end of the text file.
''')
