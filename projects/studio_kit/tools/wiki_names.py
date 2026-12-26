"""wiki_names.py "Article one" "Article two" ... : reads the picture file names of English Wikipedia articles -> names.json in the current folder.
Then write lines "name = File title.jpg" in a file and run: wiki_get.py get FILE (about 5 seconds a photo, licence + author go to meta.json).
WHY IT WORKS: article pages + one titles= question for 25 files + the 1920 px size. Commons SEARCH and odd sizes are what get refused (429)."""
import subprocess,re,json,urllib.parse,time,sys,os
A=sys.argv[1:]
F='names.json';J=json.load(open(F)) if os.path.exists(F) else {}
for a in dict.fromkeys(A):
    if a in J: continue
    for _ in range(5):
      r=subprocess.run(['curl','-s','-L','-m','40','-w','\n%{http_code}','-A','explainer-video-photo-fetch/1.0','https://en.wikipedia.org/wiki/'+urllib.parse.quote(a.replace(' ','_'))],capture_output=True).stdout.decode('utf8','ignore');c=r[-3:]
      if c!='429': break
      time.sleep(15)
    # keep caption near each file
    o=[]
    for m in re.finditer(r'href="[^"]*?/wiki/File:([^"#]+)"',r):
        n=urllib.parse.unquote(m[1]).replace('_',' ')
        if re.search(r'\.svg$|\.ogg|\.webm|icon|logo|flag|Symbol|Edit-|OOjs|Commons-|\.oga|\.pdf',n,re.I): continue
        cap=re.search(r'<figcaption>(.*?)</figcaption>',r[m.end():m.end()+2500],re.S);cap=re.sub('<[^>]+>','',cap[1])[:120] if cap else ''
        if n not in [x[0] for x in o]: o.append((n,cap))
    J[a]=o;json.dump(J,open(F,'w'));print(c,len(o),a,flush=True);time.sleep(2)
print('NAMES_DONE',flush=True)
