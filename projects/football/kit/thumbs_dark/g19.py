import subprocess,hashlib,time,re,urllib.parse as U,os
T=[l.split('|',1) for l in open('want3.txt') if '|' in l];t0=time.time();q=[(a.strip(),b.strip().replace(' ','_')) for a,b in T]
while q and time.time()-t0<105:
    k,n=q.pop(0)
    if os.path.exists(f'k/photos/{k}.jpg'):continue
    if '.' not in n[-5:]:n+='.jpg'
    h=hashlib.md5(n.encode()).hexdigest();e=U.quote(n)
    r=subprocess.run(['curl','-s','-L','-m','40','-A','explainer-video-photo-fetch/1.0 (curl)','-o','t','-w','%{http_code}',f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{e}/1920px-{e}'],capture_output=True,text=True).stdout
    if r=='200' and open('t','rb').read(2)==b'\xff\xd8':os.rename('t',f'k/photos/{k}.jpg');time.sleep(2.5)
    elif r=='429':q.append((k,n));time.sleep(6)
    else:print(k,r,n);time.sleep(2)
print('left',[a for a,b in q])
