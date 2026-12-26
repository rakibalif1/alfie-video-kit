import json,subprocess,re,html,sys,time
tx=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',s or ''))).strip()
O={}
for a in sys.argv[1:]:
    k,q=a.split('=',1)
    P=['-d','action=query&format=json&formatversion=2&prop=imageinfo&iiprop=extmetadata|url|size&iiextmetadatafilter=LicenseShortName|Artist|DateTimeOriginal|ImageDescription&maxlag=5']
    P+=(['-d','generator=categorymembers&gcmtype=file&gcmlimit=200','--data-urlencode','gcmtitle='+q] if q.startswith('Category:') else ['-d','generator=search&gsrnamespace=6&gsrlimit=60','--data-urlencode','gsrsearch='+q])
    r=subprocess.run(['curl','-s','-m','40','-A','explainer-video-photo-fetch/1.0 (curl)',*P,'https://commons.wikimedia.org/w/api.php'],capture_output=True,text=True).stdout
    try:d=json.loads(r)
    except Exception: print(k,'refused',r[:120]);break
    R=[]
    for p in d.get('query',{}).get('pages',[]):
        I=(p.get('imageinfo') or [None])[0]
        if not I:continue
        m=I.get('extmetadata',{});g=lambda x:tx(m.get(x,{}).get('value'))
        if I['width']<1100 or not p['title'].lower().endswith(('.jpg','.jpeg')):continue
        R.append(dict(n=p['title'][5:],w=I['width'],h=I['height'],lic=g('LicenseShortName'),by=g('Artist')[:80],date=g('DateTimeOriginal')[:40],desc=g('ImageDescription')[:200],page=I['descriptionurl']))
    O[k]=R;print('##',k,len(d.get('query',{}).get('pages',[])),len(R))
    for x in sorted(R,key=lambda x:x['date'])[:45]:print('  ',x['w'],x['lic'],'|',x['n'][:80],'|',x['date'][:12])
    time.sleep(5)
json.dump(O,open('/home/user/low/cat_%d.json'%time.time(),'w'))
