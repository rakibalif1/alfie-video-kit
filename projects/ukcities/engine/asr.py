import json,re
from faster_whisper import WhisperModel
import glob
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4) if 1 else 0
L=json.load(open('audio/lines.json'));k=1/1.08
seg,_=m.transcribe(__import__('numpy').fromfile('v16.raw','float32'),word_timestamps=True,beam_size=5);W=[(round(w.start,2),round(w.end,2),w.word.strip()) for s in seg for w in s.words]
json.dump(W,open('words.json','w'))
for l in L:
    a,b=l['start']*k,(l['start']+l['dur'])*k;print(round(a,2),round(b,2),'|',l['text'],'|',' '.join(w[2] for w in W if a-.12<=(w[0]+w[1])/2<b+.15))
