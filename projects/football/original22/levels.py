# league level of every 1992/93 Premier League club, season by season, from the Wikipedia season lists.  python3 levels.py FOLDER -> levels.json + table
import re,sys,json,glob,os,html
D=sys.argv[1];Y=list(range(1992,2027))
def lev(t,y):
    t=t.replace('\u00a0',' ')
    if re.search(r'Premier League|\bPL\b|Prem\b|Premiership',t): return 1
    if re.search(r'Championship|\bCh\b|Champ\b|EFL Ch|Football League Championship',t) : return 2
    if re.search(r'National League|Conference|\bNL\b|\bNat\b',t): return 5
    if re.search(r'League One|\bL1\b|Lge 1|League 1|\bFL1\b',t): return 3
    if re.search(r'League Two|\bL2\b|Lge 2|\bFL2\b',t): return 4
    m=re.search(r'(First|Second|Third|1st|2nd|3rd|Div(?:ision)? ?(\d))',t)
    if m:
        n={'First':1,'1st':1,'Second':2,'2nd':2,'Third':3,'3rd':3}.get(m.group(1)) or int(m.group(2))
        return n+1 if 1992<=y<2004 else n
out={}
for f in sorted(glob.glob(D+'/*.html')):
    n=os.path.basename(f)[:-5]
    if n.startswith('cur'): continue
    h=open(f).read();r={};span=None
    for tr in re.findall(r'<tr[^>]*>(.*?)</tr>',h,re.S):
        c=[(a,re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',re.sub(r'<sup.*?</sup>|<style.*?</style>','',b,flags=re.S)))).strip(),b) for a,b in re.findall(r'<t[hd]([^>]*)>(.*?)</t[hd]>',tr,re.S)]
        if not c: continue
        m=re.match(r'(\d{4})[–-](\d{2,4})',c[0][1])
        if not m or int(m.group(1)) not in Y: continue
        y=int(m.group(1));got=None
        for a,t,raw in c[1:4]:
            tt=t+' '+' '.join(re.findall(r'title="([^"]*)"',raw));l=lev(t,y) or lev(tt,y)
            if l:
                got=l;s=re.search(r'rowspan="?(\d+)',a);span=[l,y,int(s.group(1)) if s else 1];break
        if got is None and span and y<span[1]+span[2]: got=span[0]
        if got and y not in r: r[y]=got
    out[n]=r
json.dump(out,open(D+'/levels.json','w'))
for n,r in out.items():
    s=''.join(str(r.get(y,'.')) for y in Y);d=[y for y in Y if y-1 in r and y in r and r[y]>r[y-1]];u=[y for y in Y if y-1 in r and y in r and r[y]<r[y-1]]
    print(f"{n:20s} {s} down {len(d)} {[str(y)[2:] for y in d]} up {len(u)} lowest {max(r.values()) if r else '?'} PL seasons {sum(v==1 for v in r.values())}")
