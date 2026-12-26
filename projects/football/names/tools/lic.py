# licences of all Wikimedia pictures that arrived -> credits_extra.json
import json,re,html,subprocess
F={}
for l in open('wm.log'):
    q=l.split()
    if len(q)>5 and q[1]=='200': F[q[4]]=q[5].replace('_',' ')
P='/home/user/alfie-video-kit/projects/football/names/credits_extra.json'
try:C=json.load(open(P))
except Exception:C={}
T=[k for k in F if k not in C]
tx=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',s or ''))).strip()
if T:
    r=subprocess.run(['curl','-s','-m','40','-A','explainer-video-photo-fetch/1.0 (curl)','--data-urlencode','titles='+'|'.join('File:'+F[k] for k in T),'-d','action=query&format=json&formatversion=2&prop=imageinfo&iiprop=extmetadata|url|size&iiextmetadatafilter=LicenseShortName|Artist&maxlag=5','https://commons.wikimedia.org/w/api.php'],capture_output=True,text=True).stdout
    try:d=json.loads(r)['query']
    except Exception: print('refused',r[:200]);raise SystemExit(1)
    back={n['to']:n['from'] for n in d.get('normalized',[])}
    for p in d['pages']:
        t=back.get(p['title'],p['title'])[5:];I=p.get('imageinfo',[{}])[0];m=I.get('extmetadata',{})
        for k in T:
            if F[k]==t: C[k]=[t,tx(m.get('LicenseShortName',{}).get('value')),tx(m.get('Artist',{}).get('value'))[:90],I.get('descriptionurl','')]
if 'eve6' in C: C['eve6b']=C['eve6']
json.dump(C,open(P,'w'),indent=0,ensure_ascii=False);print({k:v[1:3] for k,v in C.items()})
