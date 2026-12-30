import json,subprocess,io,sys
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor as TP
D=json.load(open(__import__('os').environ.get('J','px2.json')));out=sys.argv[1];n=int(sys.argv[2]);L=[]
for k in sys.argv[3:]:
    F=[(k,i,x) for i,x in enumerate(D[k]) if x['fov']!=360 and x['th']];st=max(1,len(F)/n);L+=[F[int(j*st)] for j in range(min(n,len(F)))]
def g(a):
    try:I=Image.open(io.BytesIO(subprocess.run(['curl','-sL','-m','15',a[2]['th']],capture_output=True).stdout)).convert('RGB');I.thumbnail((236,177));return I
    except Exception:return None
with TP(8) as e:T=list(e.map(g,L))
A=Image.new('RGB',(1920,-(-len(L)//8)*192));d=ImageDraw.Draw(A)
for m,(a,I) in enumerate(zip(L,T)):
    if I:A.paste(I,(m%8*240,m//8*192))
    d.text((m%8*240+2,m//8*192+179),f'{a[0]}#{a[1]} {a[2]["date"]}',fill='yellow')
A.save(out,quality=80);print(A.size)
