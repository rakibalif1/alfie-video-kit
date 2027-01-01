import json,subprocess,numpy as np
from faster_whisper import WhisperModel
L=json.load(open('audio/lines115.json'));SP=1.0
raw=subprocess.run(['ffmpeg','-v','error','-i','audio/vo115.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32);m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2)
out=[]
for l in L:
    s=a[int(l['start']*16000):int((l['start']+l['dur']+.15)*16000)]
    segs,_=m.transcribe(s,language='en',beam_size=3,word_timestamps=True)
    ws=[(w.word.strip(),w.start,w.end) for sg in segs for w in sg.words]
    out.append({'i':l['i'],'words':ws});print(l['i'],ws)
json.dump(out,open('audio/words.json','w'))
