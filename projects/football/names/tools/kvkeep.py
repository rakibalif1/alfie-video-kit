import json,subprocess,io,sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as TP
def one(a):
    s,n=a.split('=');k,i=s.split('#');r=json.load(open(f'kv/{k}.json'))[int(i)];b=subprocess.run(['curl','-s','-L','-m','50',r['url']],capture_output=True).stdout;I=Image.open(io.BytesIO(b)).convert('RGB');z=I.size;I.thumbnail((2400,2400),Image.LANCZOS);I.save(f'raw/{n}.jpg',quality=93)
    return z,f"{n} | Street photo {k} {str(r['date'])[:10]} | CC BY-SA 4.0 | {r.get('by')} (Panoramax) | | https://api.panoramax.xyz/#focus=pic&pic={r['id']}"
with TP(5) as p:
    for z,o in p.map(one,sys.argv[1:]): open('nacredits.txt','a').write(o+'\n');print(z,o)
