import json,subprocess,numpy as np
from faster_whisper import WhisperModel
L=json.load(open('audio/lines.json'));m=WhisperModel('small.en',device='cpu',compute_type='int8')
for i in (14,26,38,57):
    l=L[i-1] if False else [x for x in L if x['i']==i][0]
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(l['start']-0.2),'-t',str(l['dur']+0.8),'-i','audio/vo.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,dtype=np.float32)
    s,_=m.transcribe(a,language='en',word_timestamps=True)
    print(i,[(w.word.strip(),round(w.start,1)) for x in s for w in x.words][:45])
