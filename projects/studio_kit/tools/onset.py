# onset.py V : machine-listens to the first 3 s of every voice line, to prove no first word is cut (run with ~/.alfie/asrvenv/bin/python)
import sys
import json,wave,numpy as np
from faster_whisper import WhisperModel
import glob,os
import sys
V=sys.argv[1]
d=json.load(open(V+'/audio/lines.json')); L=d if isinstance(d,list) else d.get('lines',d)
w=wave.open(V+'/audio/vo.wav');sr=w.getframerate();ch=w.getnchannels();a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
if ch>1:a=a.reshape(-1,ch).mean(1)
ep=json.load(open(V+'/episode.json'))['lines']
m=None
root=os.path.expanduser('~/.cache/huggingface/hub')
print([x for x in os.listdir(root) if 'whisper' in x])

name='small.en'
m=WhisperModel(name,device='cpu',compute_type='int8',local_files_only=True)
for i,x in enumerate(L):
    s=x.get('start',x.get('t0',x.get('a')));e=x['start']+x['dur']
    if s is None: print(x);break
    seg=a[int(max(0,s-.02)*sr):int(min(e,s+3)*sr)]
    n=int(len(seg)*16000/sr);y=np.interp(np.linspace(0,len(seg)-1,n),np.arange(len(seg)),seg).astype(np.float32)
    y=np.concatenate([np.zeros(12000,np.float32),y,np.zeros(4000,np.float32)])
    t=' '.join(z.text for z in m.transcribe(y,language='en',beam_size=5)[0])
    on=np.argmax(np.abs(seg)>.02)/sr
    print(i,round(on,3),'|',str(ep[i].get('text',ep[i]) if isinstance(ep[i],dict) else ep[i])[:35],'|',t.strip()[:45])
