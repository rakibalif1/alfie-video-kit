# catsheet.py KEY "Category" [REGEX] : numbered preview sheet of a Commons category -> cs/KEY.jpg + cs/KEY.json (number -> file name).  picks: python3 catsheet.py -p KEY NUM=name NUM=name  -> lines on top of want.txt
import subprocess,re,html,sys,urllib.parse as U,json,os,glob
from PIL import Image,ImageDraw
os.makedirs('cs',exist_ok=True)
if sys.argv[1]=='-p':
    J=json.load(open(f'cs/{sys.argv[2]}.json'));L=[f'{a.split("=")[1]}|{J[int(a.split("=")[0])]}\n' for a in sys.argv[3:]];o=open('want.txt').read();open('want.txt','w').write(''.join(L)+o);print(''.join(L));sys.exit()
k,c=sys.argv[1:3];rx=re.compile(sys.argv[3] if len(sys.argv)>3 else '.');UA='explainer-video-photo-fetch/1.0 (curl)'
p=subprocess.run(['curl','-s','-L','-m','20','-A',UA,'https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout
R={}
for m in re.finditer(r'https?://(?:upload|thumb)\.wikimedia\.org/wikipedia/commons/thumb/\w/\w\w/([^/"\s]+)/(\d+)px-[^"\s?]+',p):
    n=U.unquote(html.unescape(m[1])).replace('_',' ')
    if rx.search(n) and '(cropped' not in n:R.setdefault(n,m[0])
T=list(R.items())[:84];d=f'cs/{k}';os.makedirs(d,exist_ok=True)
open(d+'/c.txt','w').write(''.join(f'url = "{u}"\noutput = "{d}/{i:03d}.jpg"\n' for i,(n,u) in enumerate(T)))
subprocess.run(['curl','-s','-m','45','-A',UA,'--parallel','--parallel-max','3','-K',d+'/c.txt'])
A=Image.new('RGB',(12*160,((len(T)+11)//12)*150));D=ImageDraw.Draw(A);ok=0
for i,(n,u) in enumerate(T):
    try:im=Image.open(f'{d}/{i:03d}.jpg').convert('RGB');im.thumbnail((158,134));A.paste(im,(i%12*160,i//12*150));ok+=1
    except Exception:pass
    D.text((i%12*160+2,i//12*150+136),f'{i} {n[:22]}',fill='yellow')
A.save(f'cs/{k}.jpg',quality=82);json.dump([n for n,u in T],open(f'cs/{k}.json','w'));print(k,len(R),'files, shown',len(T),'got',ok)
