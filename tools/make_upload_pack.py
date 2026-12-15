#!/usr/bin/env python3
"""Build a complete YouTube upload pack folder (numbered, with SRT + step guide).
usage: make_upload_pack.py --out DIR --video FILE --title "T" --pack-md FILE --thumbs F1 [F2..] [--shorts DIR]
       [--parts DIR1 DIR2 ..]  (each part dir has caps.json [[text,start,end],..] and <name>.mp4; joined in order)
       [--srt FILE] (use a ready SRT instead of --parts)
"""
import argparse, json, os, shutil, subprocess, glob

def dur(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]).decode())

def ts(t):
    h=int(t//3600); m=int(t%3600//60); s=t%60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}"

ap=argparse.ArgumentParser()
ap.add_argument("--out",required=True); ap.add_argument("--video",required=True)
ap.add_argument("--title",required=True); ap.add_argument("--pack-md",required=True)
ap.add_argument("--thumbs",nargs="+",required=True); ap.add_argument("--shorts")
ap.add_argument("--parts",nargs="*"); ap.add_argument("--srt")
a=ap.parse_args()
o=a.out; shutil.rmtree(o,ignore_errors=True); os.makedirs(o)
vname=os.path.basename(a.video)
shutil.copy(a.video,f"{o}/01_VIDEO_{vname}")
# 02 subtitles
if a.srt: shutil.copy(a.srt,f"{o}/02_SUBTITLES_english.srt")
else:
    off=0; n=1; out=[]
    for d in a.parts:
        caps=json.load(open(f"{d}/caps.json"))
        for t,s,e in caps:
            out.append(f"{n}\n{ts(off+s)} --> {ts(off+e)}\n{t}\n"); n+=1
        mp=[p for p in glob.glob(f"{d}/part*.mp4")]
        off+=dur(mp[0])
    open(f"{o}/02_SUBTITLES_english.srt","w").write("\n".join(out))
for i,t in enumerate(a.thumbs,1):
    shutil.copy(t,f"{o}/03_THUMBNAIL_{chr(64+i)}_{os.path.basename(t)}")
shutil.copy(a.pack_md,f"{o}/04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md")
if a.shorts:
    os.makedirs(f"{o}/05_SHORTS")
    for i,s in enumerate(sorted(glob.glob(f"{a.shorts}/*.mp4")),1):
        shutil.copy(s,f"{o}/05_SHORTS/{i}_{os.path.basename(s)}")
open(f"{o}/00_START_HERE.md","w").write(f"""# Upload guide: {a.title}
Do these in order (about 10 minutes):
1. YouTube Studio > Create > Upload video: choose `01_VIDEO_{vname}`.
2. Title, description, tags: copy from `04_TITLE_DESCRIPTION_TAGS_PINNED_COMMENT.md` (use the recommended title).
3. Thumbnail: Upload `03_THUMBNAIL_A_*` (first one = recommended; B and C are alternates for a later A/B swap).
4. Subtitles: Details > Show more > or the Subtitles tab > Add language English > Upload file > With timing > `02_SUBTITLES_english.srt`.
5. Settings: Audience = not made for kids. Altered content = No. Paid promotion = No. Add chapters (they are in the description).
6. Publish. Then post the pinned comment from file 04 and pin it.
7. Shorts: post one from `05_SHORTS` every 3-4 days, each linking to the main video in its description.
Always re-check GOV.UK facts within 24 h of upload (Info as of month on screen).
""")
print(sorted(os.listdir(o)))
