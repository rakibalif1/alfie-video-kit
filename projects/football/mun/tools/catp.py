# catp.py [-s] "Category" ... : files (and with -s only sub-categories) of Commons category pages; works while the search is busy
import subprocess,re,html,sys,urllib.parse as U,time
A=sys.argv[1:];s='-s' in A;A=[a for a in A if a!='-s']
for c in A:
    p=subprocess.run(['curl','-s','-L','-m','20','-A','explainer-video-photo-fetch/1.0 (curl)','https://commons.wikimedia.org/wiki/Category:'+U.quote(c.replace(' ','_'))],capture_output=True,text=True).stdout
    F=[f for f in dict.fromkeys(html.unescape(x) for x in re.findall(r'title="File:([^"]+)"',p)) if f.lower().endswith(('jpg','jpeg','png'))];a=p.split('id="catlinks"')[0];S=list(dict.fromkeys(html.unescape(x) for x in re.findall(r'title="Category:([^"]+)"',a)))
    print('==',c,'|',len(F),'files');F and not s and print('  F:',' ; '.join(f[:110] for f in F[:200]));S and print('  S:',' ; '.join(S[-60:]));time.sleep(.8)
