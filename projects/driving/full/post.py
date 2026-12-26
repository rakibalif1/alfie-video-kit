import json,numpy as np,subprocess
from faster_whisper import WhisperModel
subprocess.run(['ffmpeg','-y','-v','error','-i','audio/vo.wav','-af','atempo=1.15','-ar','44100','-ac','1','audio/vo_full.wav'],check=True)
raw=subprocess.run(['ffmpeg','-v','error','-i','audio/vo_full.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32)
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
segs,_=m.transcribe(a,language='en',word_timestamps=True,beam_size=3)
W=[{'w':w.word.strip(),'s':round(w.start,2),'e':round(w.end,2)} for s in segs for w in s.words]
json.dump(W,open('audio/words.json','w'))
# sections: per-line timing from lines.json (scaled by 1/1.15)
ep=json.load(open('episode.json'))['lines'];ln=json.load(open('audio/lines.json'))
names=["HOOK","WHICH GROUP ARE YOU","THE 12-MONTH CLOCK","THE SURPRISE LIST","IF YOU MUST RETEST","MISTAKES THAT COST YOU","TODAY AND RECAP"]
S={};dur=len(a)/16000
for sc in range(1,8):
    idx=[l for l in ln if ep[l['i']]['scene']==sc]
    st=max(0,idx[0]['start']/1.15-0.3 if sc>1 else 0)
    S[names[sc-1]]=[round(st,2),None]
ks=list(S)
for i,k in enumerate(ks): S[k][1]=S[ks[i+1]][0] if i+1<len(ks) else round(dur,2)
# refine start using first whisper word at/after estimate
json.dump(S,open('audio/sections.json','w'),indent=1);print(S,dur)
