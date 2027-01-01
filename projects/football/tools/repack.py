"""New upload files for a film made with recut.py.  repack.py NAME PROJECT DIR THUMB OUTDIR "WHEN" "END FILM" ["thumbnail credit"]"""
import sys,re,os,glob,shutil
N,P,D,TH,O,WHEN,NEXT=sys.argv[1:8];cr=sys.argv[8] if len(sys.argv)>8 else None;F=f'/home/user/alfie-video-kit/projects/football/{P}/youtube.md';R=f'/home/user/{D}/recut/';os.makedirs(O,exist_ok=True)
old=open(glob.glob(f'/home/user/{D}/pack/04*')[0]).read();new=open(F).read();ch=open(R+'chapters.txt').read().strip()
if cr: new=re.sub(r'^Thumbnail photos:.*$','Thumbnail photos: '+cr,new,flags=re.M);open(F,'w').write(new)
pics=re.search(r'^PICTURES\n(.*?)\n\n#',old,re.S|re.M)[1]
t=re.sub(r'\{\{CHAPTERS\}\}',lambda m:ch,new);t=re.sub(r'\{\{CREDITS\}\}',lambda m:pics,t);t=re.sub(r'(CHAPTERS\n)(?:\d+:\d\d .*\n?)+',lambda m:m[1]+ch+'\n',t)
d=t.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();tg=t.split('# TAGS')[1].split('# PINNED')[0].strip();assert '{{' not in t and ch in d and len(d)<5000 and len(tg)<=500 and '<' not in d,(len(d),len(tg))
title=t.split('\n')[1];os.path.exists(f'{O}/{N}_1_VIDEO.mp4') and os.remove(f'{O}/{N}_1_VIDEO.mp4');os.link(R+'film.mp4',f'{O}/{N}_1_VIDEO.mp4');shutil.copy(R+'film.srt',f'{O}/{N}_2_SUBTITLES.srt');shutil.copy(TH,f'{O}/{N}_3_THUMBNAIL.jpg');open(f'{O}/{N}_4_TEXT.md','w').write(t)
open(f'{O}/{N}_0_GUIDE.md','w').write(f"""# {title}
Schedule for: **{WHEN}**. End screen starts at **{open(R+'endstart.txt').read()}**.

1. studio.youtube.com, top right must say **Clubopedia**. Create > Upload videos > `{N}_1_VIDEO.mp4`.
2. `{N}_4_TEXT.md`: copy the title (first line) and the description.
3. Thumbnail: `{N}_3_THUMBNAIL.jpg`. Audience: not made for kids.
4. Show more: paste the tags. Language English, category Sports, AI question: No.
5. Subtitles: Add > Upload file > With timing > `{N}_2_SUBTITLES.srt`.
6. End screen: add **Video** > choose "{NEXT}", put it exactly on the white frame on the left. Add **Subscribe**, put it on the round logo on the right. Let both start at {open(R+'endstart.txt').read()} and run to the end.
7. Schedule: {WHEN}.
8. If an OLD version of this film is already scheduled: first schedule the new one, then delete the old one (Content > three dots > Delete forever).
9. When it is public: paste the pinned comment (end of the text file) and pin it.
""");print(N,title,'| description',len(d),'tags',len(tg))
