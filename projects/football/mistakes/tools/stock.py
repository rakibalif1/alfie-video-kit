"""stock.py KEY=sheet:name#n ... : CC0 stock pictures picked from cc0.py sheets -> raw/sh_KEY.jpg + stock_credits.json"""
import sys,json,io,os,urllib.request as Q
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image
H='/home/user/mistakes/';C=json.load(open(H+'stock_credits.json')) if os.path.exists(H+'stock_credits.json') else {}
def one(a):
    k,r=a.split('=');d,r=r.split(':');n,i=r.split('#');t,f,s=json.load(open(f'{H}{d}/cc0.json'))[n][int(i)]
    for u in (f,t):
        try: b=Q.urlopen(Q.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read();break
        except Exception as e: b=None
    if not b: return k,'FAILED'
    im=Image.open(io.BytesIO(b)).convert('RGB');im.thumbnail((1920,1920));im.save(f'{H}raw/sh_{k}.jpg',quality=88);C['sh_'+k]=[os.path.basename(f),'CC0',s,'https://'+s];return k,im.size
with TP(6) as p:
    for r in p.map(one,sys.argv[1:]): print(*r)
json.dump(C,open(H+'stock_credits.json','w'),indent=0)
