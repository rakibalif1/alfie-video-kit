"""wiki.py ask FILE   : FILE has lines "topic = search words"; one Commons API request per topic -> cand.json (title,licence,author,thumb url,size)
wiki.py get FILE   : FILE has lines "name = File title"; downloads the 1920 px copy -> d/name.jpg, meta.json. Honours 429/Retry-After, resumable."""
import sys,os,re,json,time,subprocess,urllib.parse,html
UA='explainer-video-photo-fetch/1.0 (curl)';H=os.environ.get('PH',os.getcwd());os.makedirs(H+'/d',exist_ok=True)
def g(u,tries=400):
    w=15
    for k in range(tries):
        r=subprocess.run(['curl','-s','-L','-m','60','-D',H+'/h_%s.txt'%os.getpid(),'-A',UA,u],capture_output=True).stdout
        try: h=open(H+'/h_%s.txt'%os.getpid()).read()
        except Exception: h=''
        c=re.findall(r'HTTP/\S+ (\d+)',h)[-1:]
        if c==['200'] and not (b'"error"' in r[:300] and '/w/api' in u): return r
        if c==['200']: print('api says',r[:160],flush=True)
        if c==['404']: return b''
        ra=re.findall(r'(?i)retry-after: (\d+)',h);time.sleep(max(w,int(ra[-1]) if ra else 0));w=min(60,w+5)
    return b''
def rows(j):
    o=[]
    for p in (j.get('query',{}).get('pages',{}) or {}).values():
        ii=(p.get('imageinfo') or [None])[0]
        if not ii: continue
        m=ii.get('extmetadata',{});f=lambda k:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m.get(k,{}).get('value','')))).strip()
        o.append(dict(t=p['title'][5:],i=p.get('index',0),lic=f('LicenseShortName'),by=f('Artist')[:90],date=f('DateTimeOriginal')[:30],desc=f('ImageDescription')[:140],w=ii.get('width'),h=ii.get('height'),url=ii.get('thumburl') or ii['url'],mime=ii.get('mime')))
    return sorted(o,key=lambda x:x['i'])
P='https://commons.wikimedia.org/w/api.php?action=query&format=json&maxlag=5&prop=imageinfo&iiprop=url%7Csize%7Cmime%7Cextmetadata&iiurlwidth=1920&'
if os.environ.get('WIKI')=='en': P=P.replace('commons.wikimedia','en.wikipedia') # WIKI=en : files that live on English Wikipedia only (check the licence: many are non-free)
if os.environ.get('WIDTH'): P=P.replace('iiurlwidth=1920','iiurlwidth='+os.environ['WIDTH']) # WIDTH=500 : small ready-made copies come fast when the original (just a little larger) would take ten minutes each
rows0=rows
L=[l.strip().split(' = ',1) for l in open(sys.argv[2]) if ' = ' in l]
if sys.argv[1]=='ask':
    F=H+'/cand.json';J=json.load(open(F)) if os.path.exists(F) else {}
    for n,q in L:
        if n in J: continue
        ts=urllib.parse.quote(q.split(':',1)[1])
        if q.startswith('en:'): u=P.replace('commons.wikimedia','en.wikipedia')+'generator=images&gimlimit=50&titles='+ts
        else: u=P+'generator=categorymembers&gcmtype=file&gcmlimit=50&gcmtitle=Category:'+ts
        r=g(u)
        try: J[n]=rows(json.loads(r))
        except Exception as e: print(n,'BAD',r[:80],flush=True);continue
        json.dump(J,open(F,'w'));print(n,len(J[n]),time.strftime('%H:%M:%S'),flush=True);time.sleep(6)
    print('ASK_DONE',flush=True)
else:
    F=H+'/meta.json';J=json.load(open(F)) if os.path.exists(F) else {}
    todo=[(n,t) for n,t in L if not os.path.exists(f'{H}/d/{n}.jpg')]
    LATE=[]
    for LAST in (False,True):
     if LAST: todo=LATE;print('ready-made sizes done, originals left:',len(LATE),flush=True)
     for k in range(0,len(todo),25):
        b=todo[k:k+25];need=[t for n,t in b if n not in J]
        if need:
            R={x['t']:x for x in rows(json.loads(g(P+'titles='+urllib.parse.quote('|'.join('File:'+t for t in need)) )))}
            for W,lo,hi in(() if os.environ.get('WIDTH') else ((1280,1290,1921),(960,965,1290))): # smaller than 1920: ask for a ready-made size, originals are refused much sooner
                small=[x['t'] for x in R.values() if '/thumb/' not in x['url'] and lo<=(x['w'] or 0)<hi]
                if small:
                    time.sleep(3)
                    for x in rows(json.loads(g(P.replace('iiurlwidth=1920',f'iiurlwidth={W}')+'titles='+urllib.parse.quote('|'.join('File:'+t for t in small))))):
                        if '/thumb/' in x['url']: R[x['t']]['url']=x['url']
            for n,t in b:
                if t.replace('_',' ') in R: J[n]=R[t.replace('_',' ')]
                elif n not in J: print(n,'NOT FOUND',t,flush=True)
            json.dump(J,open(F,'w'))
        for n,t in b:
            if n not in J: continue
            u=J[n]['url']
            if '/thumb/' not in u:  # small file = the original: that server refuses much sooner, so leave them to the end
                if not LAST: LATE.append((n,t));continue
            r=g(u)
            if len(r)>5000: open(f'{H}/d/{n}.jpg','wb').write(r);print(n,len(r)//1000,'kB',J[n]['lic'],time.strftime('%H:%M:%S'),flush=True)
            time.sleep(int(os.environ.get("GAP","12")))
    print('GET_DONE',flush=True)
