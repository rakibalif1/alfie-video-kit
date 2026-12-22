#!/usr/bin/env python3
"""video.md -> $V/episode.json for tools/chatterbox_voice.py.  usage: mkep.py video.md VIDEO_DIR"""
import json,sys,os,shutil
K=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,K)
from speech import parse
p=parse(sys.argv[1]); V=sys.argv[2]; os.makedirs(V+'/audio/refs',exist_ok=True)
for f in ('A','S'): shutil.copy(f'{K}/sound/voice_{f}.wav',f'{V}/audio/refs/{f}.wav')
e=json.load(open(K+'/voice_preset.json')); e['title']=p['meta'].get('title',''); e['lines']=[]
for s in p['scenes']:
    for l in s['lines']:
        if l['emotion'] not in e['cbemo']: sys.exit('unknown emotion: '+l['emotion']+' (use one of '+', '.join(e['cbemo'])+')')
        e['lines'].append({k:l[k] for k in('who','emotion','text','say','joke')}|{'scene':s['id']})
json.dump(e,open(V+'/episode.json','w'),indent=1,ensure_ascii=False); print(len(e['lines']),'lines',sum(len(l['say'].split()) for l in e['lines']),'spoken words')
