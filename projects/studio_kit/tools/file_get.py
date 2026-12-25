"""file_get.py LIST OUTDIR : LIST has lines "name = Commons file title".  Fetches the 960 px copy and the licence + author from the file's own page (no API), one file at a time with pauses.
Use it when wiki_get.py says 'too many requests'.  Writes OUTDIR/d/name.jpg and OUTDIR/meta.json (same shape as wiki_get.py)."""
import sys,os,re,json,time,subprocess,urllib.parse,html
UA='explainer-video-photo-fetch/1.0 (curl)';O=sys.argv[2];W=os.environ.get('WIDTH','960');os.makedirs(O+'/d',exist_ok=True);F=O+'/meta.json';J=json.load(open(F)) if os.path.exists(F) else {}
def g(u):
    for k in range(6):
        r=subprocess.run(['curl','-s','-L','-m','60','-A',UA,'-D',O+'/hf.txt',u],capture_output=True).stdout;h=open(O+'/hf.txt').read();c=re.findall(r'HTTP/\S+ (\d+)',h)[-1:]
        if c==['200']: return r
        if c==['404']: return b''
        ra=re.findall(r'(?i)retry-after: (\d+)',h);print('  wait',c,ra,flush=True);time.sleep(max(20*(k+1),int(ra[-1])+5 if ra else 0))
    return b''
tx=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',s))).strip()
for l in open(sys.argv[1]):
    if ' = ' not in l: continue
    n,t=l.strip().split(' = ',1);q=urllib.parse.quote(t.replace(' ','_'))
    if n not in J:
        p=g('https://commons.wikimedia.org/wiki/File:'+q).decode('utf8','ignore')
        if not p: print(n,'NOT FOUND',t,flush=True);continue
        i=p.find('id="mw-imagepage-content"');b=p[i:i+60000];T=tx(re.sub(r'(?s)<style.*?</style>|<script.*?</script>',' ',b).replace('<',' <'))
        f1=lambda a,z:(re.search(a+r' (.*?) (?:'+z+')',T) or [0,''])[1]
        au=f1('Author','Permission|Other versions|Licensing|Attribution|Camera location|InfoField|Object location');de=f1('Description','Date |Source ');da=f1('Date','Source ')
        cc=re.findall(r'creativecommons\.org/(licenses|publicdomain)/([a-z-]+)/([\d.]+)',b);lic=''
        if cc: k,x,v=cc[0];lic=('CC0' if x=='zero' else 'Public domain' if k=='publicdomain' else 'CC '+x.upper()+' '+v)
        elif re.search('public domain',T,re.I): lic='Public domain'
        J[n]=dict(t=t,lic=lic or '?',by=au[:90] or '?',date=da[:40],desc=de[:200],w=0,h=0);json.dump(J,open(F,'w'),ensure_ascii=False);time.sleep(5)
    f=f'{O}/d/{n}.jpg'
    if not os.path.exists(f):
        r=g(f'https://commons.wikimedia.org/wiki/Special:FilePath/{q}?width={W}')
        if len(r)<5000: print(n,'no picture',len(r),flush=True);continue
        open(f+'.tmp','wb').write(r);os.rename(f+'.tmp',f);time.sleep(6)
    print(n,os.path.getsize(f)//1000,'kB',J[n]['lic'],'|',J[n]['by'][:40],'|',J[n]['desc'][:90],flush=True)
print('GET_DONE',flush=True)
