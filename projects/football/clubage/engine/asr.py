# speech check: every line as said by the voice, next to the script; also writes words.json (word times).  python3 asr.py  (4 parts at the same time)
import json,sys,subprocess,numpy as np
from faster_whisper import WhisperModel
L=json.load(open('audio/lines.json'));k=1/1.08;x=np.fromfile('v16.raw','float32');SR=16000
if len(sys.argv)>1:
    q=int(sys.argv[1]);n=len(L);a,b=n*q//4,n*(q+1)//4;t0=max(0,L[a]['start']*k-.1);t1=L[b]['start']*k-.05 if b<n else len(x)/SR
    m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1);s,_=m.transcribe(x[int(t0*SR):int(t1*SR)],word_timestamps=True,beam_size=4)
    json.dump([(round(w.start+t0,2),round(w.end+t0,2),w.word.strip()) for g in s for w in g.words],open(f'w{q}.json','w'))
else:
    P=[subprocess.Popen([sys.executable,__file__,str(q)]) for q in range(4)];assert not any(p.wait() for p in P)
    W=sum((json.load(open(f'w{q}.json')) for q in range(4)),[]);json.dump(W,open('words.json','w'))
    for i,l in enumerate(L):
        a,b=l['start']*k,(l['start']+l['dur'])*k;print(i,round(a,1),'|',l['text'],'|',' '.join(w[2] for w in W if a-.12<=(w[0]+w[1])/2<b+.15))
