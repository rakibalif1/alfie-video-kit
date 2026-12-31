# lic.py : licence + author + size for every file in want.txt (KEY | File name) through the Wikipedia API, 50 in one request -> lic.json
import json,re,html,subprocess,sys,os,time
J='lic.json';D=json.load(open(J)) if os.path.exists(J) else {}
T=[q[1].strip().replace('_',' ') for q in (l.split('|') for l in open('want.txt')) if len(q)>1];T=[t for t in dict.fromkeys(T) if t not in D]
tx=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',s or ''))).strip()
for i in range(0,len(T),50):
    for host in('en.wikipedia.org','commons.wikimedia.org','de.wikipedia.org'):
        r=subprocess.run(['curl','-s','-m','40','-A','explainer-video-photo-fetch/1.0 (curl)','--data-urlencode','titles='+'|'.join('File:'+b for b in T[i:i+50]),'-d','action=query&format=json&formatversion=2&prop=imageinfo&iiprop=extmetadata|url|size&iiextmetadatafilter=LicenseShortName|Artist|DateTimeOriginal|ImageDescription',f'https://{host}/w/api.php'],capture_output=True,text=True).stdout
        try:d=json.loads(r);break
        except Exception:print(host,'refused',re.sub(r'\s+',' ',tx(r))[:120]);d=None
    if not d:break
    for p in d['query']['pages']:
        t=p['title'].split(':',1)[1]
        if 'imageinfo' not in p:print('NOT FOUND',t);continue
        I=p['imageinfo'][0];m=I.get('extmetadata',{});g=lambda k:tx(m.get(k,{}).get('value'))
        D[t]=dict(lic=g('LicenseShortName'),by=g('Artist')[:90],date=g('DateTimeOriginal')[:40],desc=g('ImageDescription')[:260],w=I['width'],h=I['height'],page='https://commons.wikimedia.org/wiki/File:'+t.replace(' ','_'))
    json.dump(D,open(J,'w'),indent=0,ensure_ascii=False);time.sleep(3)
for t in T:
    if t in D:print(D[t]['w'],'x',D[t]['h'],D[t]['lic'],'|',t[:70],'|',D[t]['by'][:40],'|',D[t]['date'][:16])
