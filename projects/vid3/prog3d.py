import json,os,glob
tot=done=0
for v in ('ukguide','jobguide'):
    for m in json.load(open(f'/home/user/{v}/segs3d/manifest.json')):
        N=round(m['dur']*24); tot+=N; d=f'/home/user/{v}/segs3d/{m["scene"]}'
        if os.path.exists(d+'/out.mp4'): done+=N
        else: done+=240*len(glob.glob(d+'/parts/p*.mp4'))
p=done/tot; print(f"[{'#'*int(p*30)}{'-'*(30-int(p*30))}] {p*100:.0f}%  {done}/{tot} frames")
