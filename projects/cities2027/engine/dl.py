# one polite photo queue: want.txt -> raw/KEY.jpg ; stops when all there or DLSTOP exists
import subprocess,time,hashlib,urllib.parse as U,os,re,json
UA='explainer-video-photo-fetch/1.0 (curl)';fail={};no={};log=open('dl.log','a',buffering=1);t0=time.time()
while not os.path.exists('DLSTOP') and time.time()-t0<7000:
    try:D=json.load(open('lic.json'))
    except Exception:time.sleep(1);continue
    T=[]
    for l in open('want.txt'):
        q=[x.strip() for x in l.split('|')]
        if len(q)>1 and not os.path.exists(f'raw/{q[0]}.jpg') and fail.get(q[0],0)<3 and D.get(q[1].replace('_',' '),{}).get('w',0)>=640:T.append((q[0],q[1].replace(' ','_')))
    if not T:time.sleep(5);continue
    US=set(open('usedkeys.txt').read().split());T.sort(key=lambda w:(w[0] not in US,w[0].startswith('tr'),D.get(w[1].replace('_',' '),{}).get('w',0)<960,-1 if no.get(w[0],0) in(1,2) else no.get(w[0],0)))
    k,n=T[0];h=hashlib.md5(n.encode()).hexdigest();w=D.get(n.replace('_',' '),{}).get('w',0);q=U.quote(n);b='https://thumb.wikimedia.org/wikipedia/commons';h0=D.get(n.replace('_',' '),{}).get('h',0);ws=[x for x in((1280,960,500,330) if w>h0 else (1280,960,500,330)) if w>x];ws=ws[min(no.get(k,0)//3+fail.get(k,0),len(ws)-1):][:1] if ws else ws
    orig=False
    u=f'{b}/thumb/{h[0]}/{h[:2]}/{q}/{ws[0]}px-{q}' if ws else 'https://thumb.wikimedia.org/none'
    r=subprocess.run(['curl','-s','-L','-m','90','-A',UA,'-D','dl.h','-o','dl.tmp','-w','%{http_code}',u],capture_output=True,text=True).stdout
    ra=re.findall(r'(?i)retry-after: *(\d+)',open('dl.h').read()) if os.path.exists('dl.h') else []
    print(time.strftime('%H:%M:%S'),k,r,ra,u[-70:],file=log)
    if r=='200' and open('dl.tmp','rb').read(3) in (b'\xff\xd8\xff',b'\x89PN'):os.replace('dl.tmp',f'raw/{k}.jpg');time.sleep(4)
    elif r=='429':no[k]=no.get(k,0)+1;time.sleep(min(620,max(6,int(ra[-1])+5) if ra else 45))
    else:fail[k]=fail.get(k,0)+1;time.sleep(4)
