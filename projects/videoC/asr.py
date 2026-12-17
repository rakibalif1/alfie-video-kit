import json,subprocess,numpy as np,re
from faster_whisper import WhisperModel
L=json.load(open('audio/lines.json'))
m=WhisperModel('small.en',device='cpu',compute_type='int8')
sel=[l for l in L if re.search(r'UK|GOV|IAA|UKVI|eVisa|Authority|CTA',l['text'])]
for l in sel:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,l['start']-0.1)),'-t',str(l['dur']+0.3),'-i','audio/vo.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,dtype=np.float32)
    t=' '.join(s.text.strip() for s in m.transcribe(a,language='en')[0])
    print(l['i'],'|',l['text'][:90],'\n   ->',t[:110])
