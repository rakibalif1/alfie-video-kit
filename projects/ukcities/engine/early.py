import numpy as np,json,glob,re,sys,time
from faster_whisper import WhisperModel
A,B=int(sys.argv[1]),int(sys.argv[2]);E=json.load(open('episode.json'));L=E.get('lines') or E['script'];m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2)
import os
for i in range(A,B):
    f=sorted(glob.glob(f'audio/cache/cb_{i:02d}_*.npy'),key=os.path.getmtime)
    if not f: print(i,'-');continue
    x=np.load(f[-1]).astype('float32').squeeze();n=int(len(x)*16000/24000);x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x).astype('float32')
    s,_=m.transcribe(x,beam_size=3);print(i,round(n/16000,1),'|',(L[i].get('say') or L[i].get('text')),'|',' '.join(q.text.strip() for q in s),flush=True)
