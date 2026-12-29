"""words.json : word times of vo.wav in four parallel parts"""
import json,sys,numpy as np
from multiprocessing import Pool
x=np.fromfile('v16.raw','float32');L=json.load(open('audio/lines.json'));k=1/float(sys.argv[1] if len(sys.argv)>1 else 1.05);n=len(L)
def part(q):
    from faster_whisper import WhisperModel
    m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1);W=[]
    for i in range(q*n//4,(q+1)*n//4,6):
        g=L[i:min(i+6,(q+1)*n//4)];a=max(0,g[0]['start']*k-.1);b=(g[-1]['start']+g[-1]['dur'])*k+.25
        s,_=m.transcribe(x[int(a*16000):int(b*16000)],word_timestamps=True,beam_size=4)
        W+=[(round(w.start+a,2),round(w.end+a,2),w.word.strip()) for y in s for w in y.words]
    return W
if __name__=='__main__':
    W=sum(Pool(4).map(part,range(4)),[]);json.dump(W,open('words.json','w'));print(len(W))
