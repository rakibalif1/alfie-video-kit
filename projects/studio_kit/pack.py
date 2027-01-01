#!/usr/bin/env python3
"""pack.py PROJECT_DIR VIDEO_DIR NAME -> VIDEO_DIR/pack with everything for YouTube. PROJECT_DIR has video.md + youtube.md ({{CHAPTERS}} and {{CREDITS}} are filled in).
Needs final/NAME_MASTER.mp4 + .srt, thumbs/*.jpg"""
import sys,json,re,glob,os,shutil,subprocess
K=os.path.dirname(os.path.abspath(__file__));P,V,N=sys.argv[1:4];T=json.load(open(V+'/timeline.json'));F=V+'/final'
ch=[c.strip() for c in T['meta']['chapters'].split('|')];mm=lambda t:'%d:%02d'%(t//60,t%60)
used=set(re.findall(r'\S+',' '.join(re.findall(r'^\s*> (?:@\S+ )?bg (.*)$',open(P+'/video.md').read(),re.M))))
vid=bool(used)  # drawn videos have no photos; the thumbnails still do
for f in ('thumbs.json','thumbs_v2.json'):
    if os.path.exists(P+'/'+f):
        for x in json.load(open(P+'/'+f)): used|={x['photo']} if x.get('photo') else set(); used|={c[0] for c in x.get('cut',[])}
C={};full=[]
for l in open(K+'/photos/CREDITS.txt'):
    p=[x.strip() for x in l.split('|')]
    if p[0] not in used: continue
    full.append(l);lic=next((x for x in p[2:] if re.search(r'CC|GFDL|public|no restr',x,re.I)),None)
    if lic: C.setdefault('Public domain' if re.search('public|CC0|no restr',lic,re.I) else lic,set()).add(re.sub(r'\s*\(talk\).*|\s*[\[(].*| from .*|https?\S+','',p[p.index(lic)+1] if len(p)>p.index(lic)+1 else '?').strip()[:40])
cred='Wikimedia Commons and CC0 photo sites, cropped and tinted. '+' | '.join(f"{k}: {', '.join(sorted(v))}" for k,v in sorted(C.items()) if k!='Public domain')+' | The rest: public domain. Changes made: cropped, darkened.'
if not vid: cred='All pictures in the video are our own drawings. Thumbnail photos: '+cred
md=open(P+'/youtube.md').read().replace('{{CHAPTERS}}','\n'.join(f"{mm(s['t0'])} {c}" for s,c in zip(T['scenes'],ch))).replace('{{CREDITS}}',cred)
d=md.split('# DESCRIPTION')[1].split('# TAGS')[0].strip();t=md.split('# TAGS')[1].split('# PINNED')[0].strip();assert len(d)<=5000 and len(t)<=500,(len(d),len(t))
open(F+'/youtube.md','w').write(md)
subprocess.run([sys.executable,K+'/../../tools/make_upload_pack.py','--out',V+'/pack','--video',f'{F}/{N}_MASTER.mp4','--title',T['meta']['title'],'--pack-md',F+'/youtube.md','--thumbs',*sorted(glob.glob(V+'/thumbs/*.jpg')),'--srt',f'{F}/{N}.srt'],check=True)
open(V+'/pack/CREDITS_all.txt','w').writelines(full)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{F}/{N}_MASTER.mp4','-map','0:v','-map','0:a','-c:v','libx264','-crf','31','-preset','medium','-c:a','aac','-b:a','96k','-movflags','+faststart',f'{V}/pack/05_SMALL_COPY_{N}.mp4'],check=True)
print('description',len(d),'tags',len(t));[print(f'{os.path.getsize(x)/1e6:7.1f} MB',x) for x in sorted(glob.glob(V+'/pack/**/*.*',recursive=True))]
