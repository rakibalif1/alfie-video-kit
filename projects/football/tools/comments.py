"""comments.py [clubopedia|desithinkersuk] : every comment on the channel that the channel itself has not answered yet (newest word in a thread is not ours). Prints video, link, author, text."""
import subprocess,json,time,sys
from concurrent.futures import ThreadPoolExecutor as TP
Y='/root/.local/bin/yt-dlp';H={'clubopedia':'Clubopedia','desithinkersuk':'desithinkersuk'}[sys.argv[1] if len(sys.argv)>1 else 'clubopedia'];ME='@'+H;C=f'https://www.youtube.com/@{H}/videos'
def waiting(cs):
    t={}
    for c in cs: t.setdefault(c['id'].split('.')[0],[]).append(c)
    return [x for x in t.values() if x[-1]['author'].lower()!=ME.lower()]
def one(e):
    for _ in range(3):
        p=subprocess.run([Y,'--skip-download','--write-comments','--extractor-args','youtube:max_comments=200,all,all,all','-J','https://www.youtube.com/watch?v='+e['id']],capture_output=True,text=True)
        try:d=json.loads(p.stdout);return e,d,waiting(d.get('comments') or [])
        except Exception:time.sleep(4)
    return e,None,[]
if __name__=='__main__':
    c=lambda a,i:{'author':a,'id':i};assert len(waiting([c('a','1'),c(ME,'1.x'),c('b','2'),c('c','3'),c(ME,'3.x'),c('c','3.y')]))==2
    E=json.loads(subprocess.run([Y,'--flat-playlist','-J',C],capture_output=True,text=True).stdout)['entries']
    with TP(1) as q:
        for e,d,w in q.map(one,E):
            print('##',e['title'],'|','COMMENTS COULD NOT BE READ' if d is None else f"{d.get('view_count')} views, {d.get('like_count')} likes, {len(w)} waiting")
            for t in w:
                print(f"  https://www.youtube.com/watch?v={e['id']}&lc={t[0]['id']}")
                for c in t: print('   ',c['author'],'('+str(c.get('_time_text'))+'):',c['text'])
