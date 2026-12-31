import sys,json,numpy as np
from faster_whisper import WhisperModel
SP=1.22;L=json.load(open('audio/lines.json'));W=json.load(open('words.json'));x=np.fromfile('v16.raw','float32')
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
for i in map(int,sys.argv[1:]):
    a=L[i]['start']/SP;b=(L[i]['start']+L[i]['dur'])/SP;s,_=M.transcribe(x[int(max(0,a-.1)*16000):int((b+.2)*16000)],word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    n=[(round(w.start+a-.1,2),round(w.end+a-.1,2),w.word.strip()) for q in s for w in q.words];W=[w for w in W if not a-.1<=(w[0]+w[1])/2<b+.2]+n;print(i,' '.join(w[2] for w in n))
json.dump(sorted(W),open('words.json','w'))
