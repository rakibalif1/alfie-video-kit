# cck.py key#n:name ... : CC0 modern photo -> raw/name.jpg + credit line
import sys,json,subprocess,os
from concurrent.futures import ThreadPoolExecutor as T
J=json.load(open('cc/cc0.json'))
def go(a):
    s,n=a.split(':');k,i=s.split('#');t,f,w=J[k][int(i)]
    for u in(f,t):
        subprocess.run(['curl','-s','-L','-m','40','-A','explainer-video-photo-fetch/1.0','-o',f'raw/{n}.jpg',u])
        if open(f'raw/{n}.jpg','rb').read(2)==b'\xff\xd8':return n,f,w
    return n,'FAIL',w
with T(6) as p:
    for n,f,w in p.map(go,sys.argv[1:]):print(n,f[-60:]);open('cccredits.txt','a').write(f'{n}|{os.path.basename(f)}|{w}\n')
