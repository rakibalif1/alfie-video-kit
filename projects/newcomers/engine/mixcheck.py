"""speech check of the finished sound, four parts at once; prints lines whose words differ"""
import json,sys,subprocess,numpy as np,re,difflib
from multiprocessing import Pool
F=sys.argv[1] if len(sys.argv)>1 else 'mix.wav';T=json.load(open('tl.json'))['lines'];n=len(T)
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',F,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);x=x/np.abs(x).max()*.9
nz=lambda s:[re.sub(r'[^a-z]','',w) for w in s.lower().split()]
def part(q):
    from faster_whisper import WhisperModel
    m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1);o=[]
    for i in range(q*n//4,(q+1)*n//4):
        a=max(0,T[i]['start']-.12);b=T[i]['end']+.15;s,_=m.transcribe(x[int(a*16000):int(b*16000)],beam_size=2,condition_on_previous_text=False);h=' '.join(y.text.strip() for y in s);t=' '.join(w for _,w in T[i]['words'])
        r=difflib.SequenceMatcher(None,''.join(nz(t)),''.join(nz(h))).ratio();o.append((i,round(r,2),t,h))
    return o
if __name__=='__main__':
    for i,r,t,h in sum(Pool(4).map(part,range(4)),[]):
        if r<.93: print(i,r,t,'|',h)
    print('checked',n)
