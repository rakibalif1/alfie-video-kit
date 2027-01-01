# credits.py : every picture in the film -> ../credits.json {raw:[title,licence,author,page]}; prints what has no credit
import json,re,os
from collections import Counter
H='/home/user/houses/';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';M={}
def lines(f): return [l.rstrip('\n') for l in open(H+f)] if os.path.exists(H+f) else []
for f in ('pc/meta.tsv','pd/meta.tsv','pc/pics.tsv','pd/pics.tsv','pa/pics.tsv','pb/pics.tsv','pe/pics.tsv'): # KEY [what is seen] title licence author page
    for l in lines(f):
        q=l.split('\t') if '\t' in l else [x.strip() for x in l.split(' | ')]
        if len(q)>=5: M[('h_' if f[:2]=='pe' else '')+q[0]]=[q[-4],q[-3],q[-2].strip(' ,'),q[-1]]
for f in ('pa/want.txt','pb/want.txt','nacredits.txt'):
    for l in lines(f):
        q=[x.strip() for x in l.split(' | ')]
        if len(q)>=4: M.setdefault(q[0],[re.sub(r'\.(jpe?g|png)$','',q[1],flags=re.I),q[2],q[3],next((m[0] for x in q[4:] if (m:=re.search(r'https?://\S+',x))),'')])
for l in open('/home/user/alfie-video-kit/projects/studio_kit/photos/CREDITS.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)>=5: M.setdefault(q[0],[q[1],q[2],q[3],q[4]])
if os.path.exists(R+'credits_extra.json'): M.update(json.load(open(R+'credits_extra.json')))
M['s15f1b']=M.get('s15f1') # one emblem blurred
for v in M.values():
    if v and v[1] in ('CC BY','CC BY-SA'): v[1]+=' 4.0' # checked at Europeana
C={}
for l in open(R+'pics.txt'):
    q=[x.strip() for x in l.split('|')]
    if len(q)<2 or l.startswith('#'): continue
    if M.get(q[1]): C[q[1]]=M[q[1]]
    else: print('NO CREDIT',q[0],q[1])
json.dump(C,open(R+'credits.json','w'),indent=0,ensure_ascii=False);print(len(C),Counter(v[1] for v in C.values()))
