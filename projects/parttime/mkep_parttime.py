#!/usr/bin/env python3
"""script_v5.md -> /home/user/parttime/video/episode.json (same voices/chain/cbemo as graduate18)."""
import json,re,os,shutil
SRC='/home/user/alfie-video-kit/projects/parttime/script_v5.md'
G='/home/user/graduate18/video'; V='/home/user/parttime/video'
os.makedirs(V+'/audio/refs',exist_ok=True)
for f in os.listdir(G+'/audio/refs'): shutil.copy(G+'/audio/refs/'+f,V+'/audio/refs/'+f)
e=json.load(open(G+'/episode.json')); e['title']='Highest-Paying Student Jobs UK: Real Pay 2026'; e['lines']=[]
for k,v in {'story':'calm','excited':'surprised','sceptical':'thinking','worried':'careful'}.items(): e['cbemo'][k]=e['cbemo'][v]
sc=None; who={'SAM':'A','ALFIE':'S'}
def say(t):
    t=t.replace('U K','you-kay').replace('£','').replace('gov dot you-kay','gov dot you-kay')
    return t
for ln in open(SRC):
    m=re.match(r'## (\d+)\.',ln)
    if m: sc='s'+m.group(1); continue
    m=re.match(r'(SAM|ALFIE): \[([\w-]+)\] (.+)',ln.strip())
    if m and sc:
        e['lines'].append({'who':who[m.group(1)],'emotion':m.group(2),'text':m.group(3),'say':say(m.group(3)),'scene':sc})
JK=['Even he needs sleep','bat-coins','Christopher Nolan level','Not even the moonwalk']
for l in e['lines']: l['joke']=any(x in l['text'] for x in JK)
json.dump(e,open(V+'/episode.json','w'),indent=1)
JK=['Even he needs sleep','bat-coins','Christopher Nolan level','Not even the moonwalk']
for l in e['lines']: l['joke']=any(k in l['text'] for k in JK)
print(len(e['lines']),'lines',sum(len(l['text'].split()) for l in e['lines']),'words')
