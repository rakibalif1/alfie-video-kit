import json,subprocess,sys,concurrent.futures as cf
def f(u):
    r=subprocess.run(['yt-dlp','--flat-playlist','-j','--playlist-end','45',u+'/videos'],capture_output=True,text=True,timeout=50).stdout
    return u,[json.loads(l) for l in r.splitlines()]
with cf.ThreadPoolExecutor(4) as ex:
    for u,v in ex.map(f,sys.argv[1:]):
        print('==',(v[0].get('playlist_channel') or v[0].get('playlist') if v else u),len(v),'videos, newest first')
        for a in v:print(f"  {a.get('view_count') or 0:>8,} {int((a.get('duration') or 0)//60):>3}m {a['title'][:90]}")
