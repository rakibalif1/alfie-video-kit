import subprocess,re,html,json,os,time,urllib.parse as U
J='wm/cats.json';D=json.load(open(J)) if os.path.exists(J) else {}
for c in open('cats.txt').read().split('\n'):
    if not c or c in D: continue
    for a in range(6):
        r=subprocess.run(['curl','-s','-L','-m','20','-A','explainer-video-photo-fetch/1.0 (curl)','-w','\n%{http_code}','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout;p,k=r.rsplit('\n',1)
        if k in('200','404'):break
        time.sleep(8)
    F=[f for f in dict.fromkeys(html.unescape(x) for x in re.findall(r'title="File:([^"]+)"',p)) if f.lower().endswith(('jpg','jpeg','png'))]
    S=list(dict.fromkeys(html.unescape(x) for x in re.findall(r'title="Category:([^"]+)"',p.split('id="catlinks"')[0])));D[c]=[F,S];json.dump(D,open(J,'w'),ensure_ascii=False);print(c,len(F),flush=True);time.sleep(1.5)
print('CRAWLED')
