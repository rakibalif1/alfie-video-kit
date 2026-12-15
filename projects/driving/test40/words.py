import json,numpy as np,subprocess
from faster_whisper import WhisperModel
raw=subprocess.run(['ffmpeg','-v','error','-i','audio/vo115.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32)
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=3)
segs,_=m.transcribe(a,language='en',word_timestamps=True,beam_size=3)
W=[]
for s in segs:
    for w in s.words: W.append({'w':w.word.strip(),'s':round(w.start,2),'e':round(w.end,2)})
json.dump(W,open('words.json','w'))
print(' '.join(f"{i}:{x['w']}@{x['s']}" for i,x in enumerate(W)))
