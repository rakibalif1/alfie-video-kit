import json,re,html,subprocess,time,os,sys
H='/home/user/low/';J=H+'lic2.json';D=json.load(open(J)) if os.path.exists(J) else {}
T=[]
for f in ('top.txt','late.txt'):
    for l in open(H+f):
        q=[x.strip() for x in l.split('|')]
        if len(q)>1 and q[1] and q[1] not in D and q[1] not in T:T.append(q[1])
tx=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',s or ''))).strip()
for i in range(0,len(T),50):
    B=T[i:i+50]
    r=subprocess.run(['curl','-s','-m','40','-D',H+'lic.h','-A','explainer-video-photo-fetch/1.0 (curl)','--data-urlencode','titles='+'|'.join('File:'+b for b in B),'-d','action=query&format=json&formatversion=2&prop=imageinfo&iiprop=extmetadata|url|size&iiextmetadatafilter=LicenseShortName|Artist|DateTimeOriginal|ImageDescription|Credit&maxlag=5','https://commons.wikimedia.org/w/api.php'],capture_output=True,text=True).stdout
    try:d=json.loads(r)
    except Exception: print('refused',open(H+'lic.h').read()[:300],r[:200]);break
    if 'query' not in d: print(r[:300]);break
    back={n['to']:n['from'] for n in d['query'].get('normalized',[])}
    for p in d['query']['pages']:
        t=back.get(p['title'],p['title'])[5:]
        if 'imageinfo' not in p: print('NOT FOUND',t);continue
        I=p['imageinfo'][0];m=I.get('extmetadata',{});g=lambda k:tx(m.get(k,{}).get('value'))
        D[t]=dict(lic=g('LicenseShortName'),by=g('Artist')[:90],date=g('DateTimeOriginal')[:50],desc=g('ImageDescription')[:260],w=I['width'],h=I['height'],page=I['descriptionurl'])
    json.dump(D,open(J,'w'),indent=0,ensure_ascii=False);time.sleep(5)
print(len(D),'of',len(T))
