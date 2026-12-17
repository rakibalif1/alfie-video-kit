import json,os,glob,sys
V=sys.argv[1]; tot=done=0
for m in json.load(open(f'{V}/segs3d/manifest.json')):
    N=round(m['dur']*24); tot+=N; d=f'{V}/segs3d/{m["scene"]}'
    done+= N if os.path.exists(d+'/out.mp4') else 240*len(glob.glob(d+'/parts/p*.mp4'))
p=done/tot; print(f"[{'█'*int(p*30)}{'░'*(30-int(p*30))}] {p*100:.0f}%  {done}/{tot} frames")
