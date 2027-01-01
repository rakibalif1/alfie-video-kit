# wpc.py "KEY=Wikipedia title" ... : biggest ready-made copy of the photo on a Wikipedia page (already in their cache) -> raw/KEY.jpg
import sys,re,subprocess,urllib.parse as U,time,json,html
g=lambda u,o=None:subprocess.run(['curl','-s','-L','-m','30','-A','explainer-video-photo-fetch/1.0 (curl)',u]+(['-o',o] if o else []),capture_output=True).stdout
LOG=json.load(open('wpc.json')) if __import__('os').path.exists('wpc.json') else {}
for a in sys.argv[1:]:
    k,t=a.split('=',1);p=g('https://en.wikipedia.org/wiki/'+U.quote(t.replace(' ','_'))).decode('utf8','ignore');p=html.unescape(p)
    R={}
    for m in re.finditer(r'//(?:upload|thumb)\.wikimedia\.org/wikipedia/commons/thumb/\w/\w\w/([^/"\s]+)/(\d+)px-[^"\s,]+?\.(?:jpg|jpeg|JPG|png)(?!\.)',p):R.setdefault(U.unquote(m[1]),set()).add((int(m[2]),'https:'+m[0]))
    L=[(n,max(s)) for n,s in R.items() if n.lower().endswith(('jpg','jpeg'))];print(k,len(p),[(n[:60],s[0]) for n,s in L][:7]);LOG[k]=[(n,s[0],s[1]) for n,s in L][:12];time.sleep(1.5)
json.dump(LOG,open('wpc.json','w'))
