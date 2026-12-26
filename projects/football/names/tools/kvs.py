import json,subprocess,io
from concurrent.futures import ThreadPoolExecutor as TP
from PIL import Image,ImageDraw
g=lambda u:subprocess.run(['curl','-s','-L','-m','20',u],capture_output=True).stdout
L=[(k,i,r) for k in __import__('sys').argv[2:] for i,r in enumerate(json.load(open(f'kv/{k}.json')))]
def th(x):
    try: I=Image.open(io.BytesIO(g(x[2]['th']))).convert('RGB');I.thumbnail((234,150));return I
    except Exception: return None
with TP(8) as p: T=list(p.map(th,L))
A=Image.new('RGB',(1920,-(-len(L)//8)*170));D=ImageDraw.Draw(A)
for n,((k,i,r),I) in enumerate(zip(L,T)):
    if I:A.paste(I,(n%8*240,n//8*170))
    D.text((n%8*240+2,n//8*170+152),f"{k}#{i} {r.get('lic')} {str(r.get('date'))[:10]}",fill='yellow')
A.save(__import__('sys').argv[1],quality=80);print(A.size)
