# flick.py : for wanted Commons files that came from Flickr: Commons page -> Flickr link -> oembed (public service) -> raw/KEY.jpg, licence must still be free
import os,re,json,subprocess,urllib.parse as U,time,html
g=lambda u,t=30:subprocess.run(['curl','-s','-L','-m',str(t),'-A','explainer-video-photo-fetch/1.0 (curl)',u],capture_output=True).stdout
for l in open('want.txt'):
    if '|' not in l:continue
    k,n=[x.strip() for x in l.split('|')[:2]]
    if os.path.exists(f'raw/{k}.jpg') or os.path.exists(f'fl/{k}.txt'):continue
    os.makedirs('fl',exist_ok=True);p=g('https://commons.wikimedia.org/wiki/File:'+U.quote(n.replace(' ','_'))).decode('utf8','ignore')
    m=re.search(r'https?://(?:www\.)?flickr\.com/photos/([^/"\s]+)/(\d+)',p)
    if len(p)<8000:print(k,'page refused');time.sleep(3);continue
    if not m:open(f'fl/{k}.txt','w').write('not flickr');print(k,'not flickr');continue
    F=f'https://www.flickr.com/photos/{m[1]}/{m[2]}/'
    try:j=json.loads(g('https://www.flickr.com/services/oembed/?format=json&maxwidth=2048&maxheight=2048&url='+U.quote(F,safe='')))
    except Exception:open(f'fl/{k}.txt','w').write('gone '+F);print(k,'gone',F);continue
    L=j.get('license','');u=j.get('url') or j.get('thumbnail_url');print(k,L,j.get('width'),j.get('height'),u);open(f'fl/{k}.txt','w').write(json.dumps(j))
    b=g(u,60) if u else b''
    if b[:3]==b'\xff\xd8\xff':open(f'raw/{k}.jpg','wb').write(b)
    time.sleep(1)
