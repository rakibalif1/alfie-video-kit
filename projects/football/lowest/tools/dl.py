# one polite download queue: reads p?/want.txt again and again. KEY | file | licence | author | ... -> raw/KEY.jpg
import glob,subprocess,time,hashlib,urllib.parse as U,os,re
import time as _t
_e=__import__('os').environ.get('START')
while _e and _t.time()<int(_e): _t.sleep(5)
H='/home/user/low/';UA='explainer-video-photo-fetch/1.0 (curl)';fail={};log=open(H+'dl.log','a',buffering=1)
def want():
    R=[]
    for f in (H+'top.txt',H+'pc/want.txt',H+'pb/want.txt',H+'pa/want.txt'):
        if os.path.exists(f):
            for l in open(f):
                q=[x.strip() for x in l.split('|')]
                if len(q)>1 and q[1] and not q[1].upper().startswith('NONE') and re.fullmatch(r'[a-z0-9]+',q[0]): R.append((q[0],q[1].replace('File:','').replace(' ','_'),q[-1]))
    return R
no={}
while not os.path.exists(H+'DLSTOP'):
    T=[w for w in want() if not os.path.exists(H+f'raw/{w[0]}.jpg') and fail.get(w[:2],0)<3]
    if not T: time.sleep(10);continue
    T.sort(key=lambda w:(bool(re.search(r'\b([1-9]\d{2}) ?x',w[2]) and int(re.search(r'\b(\d{3}) ?x',w[2])[1])<=960),no.get(w[0],0)));
    k,n,sz=T[0];n=n[0].upper()+n[1:];h=hashlib.md5(n.encode()).hexdigest();m=re.search(r'(\d{3,5}) ?x ?\d{3,5}',sz);ow=int(m[1]) if m else 0
    b=f'https://upload.wikimedia.org/wikipedia/commons';q=U.quote(n);ws=[w for w in((3840,) if k=='bou2' else (1920,1280,960)) if not ow or ow>w]
    u=f'{b}/thumb/{h[0]}/{h[:2]}/{q}/{ws[min(len(ws)-1,no.get(k,0)%3)]}px-{q}' if ws and fail.get((k,n),0)<2 else f'{b}/{h[0]}/{h[:2]}/{q}'
    r=subprocess.run(['curl','-s','-L','-m','60','-A',UA,'-D',H+'dl.h','-o',H+'dl.tmp','-w','%{http_code}',u],capture_output=True,text=True).stdout
    ra=re.findall(r'(?i)retry-after: *(\d+)',open(H+'dl.h').read()) if os.path.exists(H+'dl.h') else []
    print(time.strftime('%H:%M:%S'),k,r,ra,u[-90:],file=log)
    if r=='200' and open(H+'dl.tmp','rb').read(3)==b'\xff\xd8\xff': os.replace(H+'dl.tmp',H+f'raw/{k}.jpg');time.sleep(9)
    elif r=='429': no[k]=no.get(k,0)+1;time.sleep(min(620,int(ra[-1])+5 if ra else 60) if int((ra or [60])[-1])>30 else int((ra or [60])[-1])+2)
    else: fail[(k,n)]=fail.get((k,n),0)+1;time.sleep(9)
