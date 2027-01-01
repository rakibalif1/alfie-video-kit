"""photo_add.py OUTDIR name=File_title.jpg ...  downloads known Wikimedia Commons files one by one (honours the site's rate limit, so run it in the background) with licence + author
into OUTDIR. Then: photo_add.py OUTDIR keep name ...  copies the good ones into photos/ with a credit line. Find titles with web search or Category: pages."""
import sys,os,re,io,html,json,time,subprocess,urllib.parse
from PIL import Image,ImageDraw,ImageOps
K=os.path.dirname(os.path.abspath(__file__))+'/photos';d=sys.argv[1];os.makedirs(d,exist_ok=True);jf=d+'/add.json';J=json.load(open(jf)) if os.path.exists(jf) else {}
UA='collage-skill/1.0 (photo research for a personal video)'
def g(u):  # honours 429 + Retry-After
    for k in range(6):
        r=subprocess.run(['curl','-s','-L','-m','60','-D',d+'/h.txt','-A',UA,u],capture_output=True).stdout;h=open(d+'/h.txt').read();c=re.findall(r'HTTP/\S+ (\d+)',h)[-1:]
        if c==['200']: return r
        w=re.findall(r'(?i)retry-after: (\d+)',h);time.sleep(max(20,int(w[-1]) if w else 0))
    return b''
if sys.argv[2]=='keep':
    for n in sys.argv[3:]:
        x=J[n];Image.open(f'{d}/{n}.jpg').save(f'{K}/{n}.jpg',quality=84);open(K+'/CREDITS.txt','a').write(f"{n} | File:{x['title']} | {x['lic']} | {x['by']} | commons.wikimedia.org\n")
    sys.exit()
ok=[]
for a in sys.argv[2:]:
    n,t=a.split('=',1);t=urllib.parse.unquote(t).replace('_',' ');q=urllib.parse.quote(t.replace(' ','_'));p=g('https://commons.wikimedia.org/wiki/File:'+q).decode('utf8','ignore').replace('&#95;','_')
    lic=re.search(r'licensetpl_short"[^>]*>([^<]+)',p);by=re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>',p,re.S);im0=re.search(r'property="og:image" content="([^"]+)"',p);time.sleep(4)
    lic=lic[1].strip() if lic else '?';by=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',by[1]))).strip()[:80] if by else '?'
    try: im=Image.open(io.BytesIO(g(html.unescape(im0[1])))).convert('RGB')
    except Exception as e: print(n,'FAILED',t);continue
    im.thumbnail((1500,1500));im.save(f'{d}/{n}.jpg',quality=88);J[n]=dict(title=t,lic=lic,by=by);json.dump(J,open(jf,'w'));print(n,im.size,lic,'|',by,flush=True);ok.append(n);time.sleep(6)
S=Image.new('RGB',(1600,(len(ok)+4)//5*200));D=ImageDraw.Draw(S)
for i,n in enumerate(ok): S.paste(ImageOps.contain(Image.open(f'{d}/{n}.jpg'),(320,180)),(i%5*320,i//5*200));D.text((i%5*320+4,i//5*200+184),n,fill='yellow')
S.save(d+'/sheet.jpg',quality=85)
