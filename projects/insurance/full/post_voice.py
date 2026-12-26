import json,subprocess,numpy as np,soundfile as sf,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR=44100;SP=1.15;GAP=3.2
ep=json.load(open('episode.json'));L=json.load(open('audio/lines.json'))
subprocess.run(f'ffmpeg -v error -y -i audio/vo.wav -af atempo={SP} -ar {SR} -ac 1 audio/vo_sped.wav',shell=True,check=True)
v,_=sf.read('audio/vo_sped.wav');v=v.astype(np.float32)
# insert silence after joke line; shift later times
ins=None
for l,e in zip(L,ep['lines']):
    if e.get('joke'): ins=(l['start']+l['dur'])/SP+0.15
if ins:
    i=int(ins*SR);v=np.concatenate([v[:i],np.zeros(int(GAP*SR),np.float32),v[i:]])
sf.write('audio/vo_full.wav',v,SR)
sh=lambda t:(t+(GAP if ins and t>ins else 0))
secs={};names=["HOOK","AISHA STORY","WHY HIGH","FIVE FIXES","THREE TRAPS","AISHA + 12-MONTH","RECAP + END"]
for k,n in enumerate(names,1):
    ls=[l for l,e in zip(L,ep['lines']) if e['scene']==k]
    s=max(0,sh(ls[0]['start']/SP)-0.3) if k>1 else 0
    nxt=[l for l,e in zip(L,ep['lines']) if e['scene']==k+1]
    en=sh(nxt[0]['start']/SP)-0.3 if nxt else len(v)/SR
    secs[n]=[round(s,2),round(en,2)]
json.dump(secs,open('audio/sections.json','w'),indent=1)
if ins: json.dump({"laughs":[round(ins+1.9,2)],"silence":[round(ins,2),round(ins+GAP,2)]},open('audio/laughs.json','w'))
# words
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=3)
raw=subprocess.run(['ffmpeg','-v','error','-i','audio/vo_full.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
segs,_=m.transcribe(np.frombuffer(raw,np.float32),language='en',word_timestamps=True,beam_size=3)
W=[{'w':w.word.strip(),'s':round(w.start,2),'e':round(w.end,2)} for s in segs for w in s.words]
json.dump(W,open('audio/words.json','w'))
# ASR diff
import re
norm=lambda t:re.sub(r'[^a-z0-9 ]','',t.lower())
print(secs,len(W),'words; ASR text:\n',' '.join(w['w'] for w in W))
