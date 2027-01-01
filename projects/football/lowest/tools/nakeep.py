# nakeep.py key#n=NAME ... : original file from the Dutch National Archive, only if its page says CC0 / public domain
import sys,json,subprocess,re,io
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image
g=lambda u,t=50:subprocess.run(['curl','-s','-L','-m',str(t),'-A','explainer-video-photo-fetch/1.0',u],capture_output=True).stdout
def one(a):
    s,n=a.split('=');k,i=s.split('#');r=json.load(open(f'na/{k}.json'))[int(i)];h=g(r['at']).decode('utf8','ignore').replace('\\\\u0022','"').replace('\\u0022','"')
    m=re.search(r'Auteursrechthebbende","text":\["([^"]*)"',h);own=m[1] if m else '?';u=re.search(r'([0-9a-f-]{36})\.jp2',r['th']);d=re.search(r'"(?:dc_date|Datum)[^\]]*?"text":\["([^"]*)"',h);dt=re.search(r'Datum","text":\["([^"]*)"',h)
    if 'CC0' not in own and 'rechtenvrij' not in own.lower() and 'publiek domein' not in own.lower() and 'public domain' not in own.lower(): return n,'NOT FREE',own
    import urllib.parse as U;p=U.unquote(re.search(r'uri=([^&]*)',r['th'])[1]);b=b''
    for w in ('1920,','1400,','max'):
        b=g(p.replace('/full/max/',f'/full/{w}/'),25)
        if b[:3]==b'\xff\xd8\xff': break
    if b[:3]!=b'\xff\xd8\xff': return n,'no file',len(b)
    I=Image.open(io.BytesIO(b)).convert('RGB');s=I.size;I.thumbnail((2200,2200));I.save(f'raw/{n}.jpg',quality=93)
    return n,f"{r['t']} | CC0 | {r['by'].split(' / ')[0]}, Nationaal Archief / Anefo | {(dt or d or ['',''])[1]} | {r['at']}",s
with TP(6) as p:
    for x in p.map(one,sys.argv[1:]):
        print(*x)
        if '|' in x[1]: open('nacredits.txt','a').write(f"{x[0]} | {x[1]}\n")
