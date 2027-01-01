# ul.py USER [regex] : lists every file of one Commons uploader (html page, 500 per page)
import subprocess,re,html,sys,time,urllib.parse
u,rx=sys.argv[1],sys.argv[2] if len(sys.argv)>2 else '.'
url=f'https://commons.wikimedia.org/w/index.php?title=Special:ListFiles&limit=500&user={urllib.parse.quote(u)}';S=[]
for n in range(int(sys.argv[3]) if len(sys.argv)>3 else 2):
    r=subprocess.run(['curl','-sL','-m','25','-A','explainer-video-photo-fetch/1.0 (curl)',url],capture_output=True,text=True).stdout
    S+=[html.unescape(x) for x in re.findall(r'href="/wiki/File:[^"]+"[^>]*title="File:([^"]+)"',r)]
    m=re.search(r'href="([^"]*offset=[^"]*)"[^>]*(?:rel="next"|class="[^"]*next)',r)
    if not m:break
    url='https://commons.wikimedia.org'+html.unescape(m[1]);time.sleep(1)
S=list(dict.fromkeys(S));print('##',u,len(S));[print(' ',s) for s in S if re.search(rx,s,re.I)]
