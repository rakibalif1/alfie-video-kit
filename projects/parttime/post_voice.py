#!/usr/bin/env python3
"""After chatterbox_voice.py: atempo 1.15 -> vo115.wav, lines115.json (+scene,emotion), windows.json, then ASR words.json. Run in the video dir."""
import json,subprocess,os
e=json.load(open('episode.json')); L=json.load(open('audio/lines.json'))
subprocess.run(['ffmpeg','-y','-v','error','-i','audio/vo.wav','-filter:a','atempo=1.15','audio/vo115.wav'],check=True)
out=[]
for l in L:
    d=dict(l); d['start']=l['start']/1.15; d['dur']=l['dur']/1.15; d['scene']=e['lines'][l['i']]['scene']; d['emotion']=e['lines'][l['i']]['emotion']; out.append(d)
json.dump(out,open('audio/lines115.json','w'))
sc=[];first={}
for d in out: first.setdefault(d['scene'],d['start'])
ks=list(first); tot=out[-1]['start']+out[-1]['dur']
win={}
for i,k in enumerate(ks): win[k]=[round(first[k] if i else 0.0,2),round(first[ks[i+1]] if i+1<len(ks) else tot+1.5,2)]
json.dump(win,open('audio/windows.json','w')); print(win)
