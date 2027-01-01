# na.py KEY=words ... : Dutch National Archive pictures through Europeana -> na/KEY.jpg + na/KEY.json
import sys,json,subprocess,os,io,urllib.parse as U
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image,ImageDraw
os.makedirs('na',exist_ok=True)
def g(u,t=25): return subprocess.run(['curl','-s','-L','-m',str(t),'-A','explainer-video-photo-fetch/1.0',u],capture_output=True).stdout
def one(a):
    k,w=a.split('=',1)
    try: d=json.loads(g('https://api.europeana.eu/record/v2/search.json?wskey=api2demo&reusability=open&media=true&qf=TYPE:IMAGE&rows=100&profile=rich&query='+U.quote(w)))
    except Exception as e: return k,str(e)[:50]
    R=[dict(t=i['title'][0],by=(i.get('dcCreator') or [''])[0],who=(i.get('dataProvider') or [''])[0],y=(i.get('year') or [''])[0],lic=i['rights'][0],th=(i.get('edmPreview') or [''])[0],url=(i.get('edmIsShownBy') or [''])[0],page=i['guid'].split('?')[0],at=(i.get('edmIsShownAt') or [''])[0]) for i in d.get('items',[])]
    json.dump(R,open(f'na/{k}.json','w'),indent=0,ensure_ascii=False)
    def th(r):
        try: I=Image.open(io.BytesIO(g(r['th'],20))).convert('RGB');I.thumbnail((234,190));return I
        except Exception: return None
    with TP(8) as p: T=list(p.map(th,R))
    A=Image.new('RGB',(1920,max(1,-(-len(R)//8))*216));D=ImageDraw.Draw(A)
    for i,(r,I) in enumerate(zip(R,T)):
        if I: A.paste(I,(i%8*240,i//8*216))
        D.text((i%8*240+2,i//8*216+194),f"{i} {r['y']} {r['t'][:34]}".encode('latin1','ignore').decode('latin1'),fill='yellow')
    A.save(f'na/{k}.jpg',quality=80);return k,d.get('totalResults'),len([1 for r in R if r['url']])
with TP(4) as p:
    for x in p.map(one,sys.argv[1:]): print(*x)
