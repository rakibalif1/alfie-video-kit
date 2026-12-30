import json,subprocess,sys
from concurrent.futures import ThreadPoolExecutor as TP
D=json.load(open(__import__('os').environ.get('J','px2.json')))
def g(a):
    k,i=a.split('#');x=D[k][int(i)];f=f'hd_{k}{i}.jpg';subprocess.run(['curl','-sL','-m','45','-o',f,x['hd']]);return a,x['by'],x['lic'],x['id']
with TP(5) as e:
    for r in e.map(g,sys.argv[1:]):print(*r)
