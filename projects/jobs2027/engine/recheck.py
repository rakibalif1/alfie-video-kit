import numpy as np,json,glob,sys,os
from faster_whisper import WhisperModel
ids=[int(x) for x in sys.argv[1].split(',')]
for M in ('small.en','base.en'):
    m=WhisperModel(M,device='cpu',compute_type='int8',cpu_threads=2)
    for i in ids:
        for f in sorted(glob.glob(f'audio/cache/cb_{i}_*.npy'),key=os.path.getmtime)[-1:]:
            x=np.load(f).astype('float32').squeeze();n=int(len(x)*16000/24000);x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x).astype('float32')
            for a in (0,.5):
                y=x[int(a*n):];s,_=m.transcribe(y,beam_size=5,condition_on_previous_text=False);print(M[:5],i,a,' '.join(q.text.strip() for q in s),flush=True)
