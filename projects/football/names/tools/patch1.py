# patch1.py : after new lines are voiced: vo.wav, words.json (old word times moved, speech check only for the new lines), timing
import json,subprocess,os,numpy as np
os.chdir('/home/user/names/full');K=1/1.08
subprocess.run('ffmpeg -v error -y -i audio/vo.wav -af atempo=1.08 vo.wav && ffmpeg -v error -y -i vo.wav -ac 1 -ar 16000 -f f32le v16.raw',shell=True,check=True)
O=json.load(open('audio/lines_old.json'));N=json.load(open('audio/lines.json'));m={int(a):b for a,b in json.load(open('map.json')).items()};W=json.load(open('words_old.json'));out=[]
x=np.fromfile('v16.raw','float32')
for i,l in enumerate(O):
    if i not in m: continue
    a,b=l['start']*K,(l['start']+l['dur'])*K;n=N[m[i]];assert abs(n['dur']-l['dur'])<.002 and n['text']==l['text'];d=n['start']*K-a
    out+=[(w[0]+d,w[1]+d,w[2]) for w in W if a-.15<=(w[0]+w[1])/2<b+.2]
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
for i in sorted(set(range(len(N)))-set(m.values())):
    a=N[i]['start']*K-.1;b=a+N[i]['dur']*K+.3;s,_=M.transcribe(x[int(a*16000):int(b*16000)],word_timestamps=True,beam_size=4);r=[(round(w.start+a,2),round(w.end+a,2),w.word.strip()) for g in s for w in g.words];print(i,N[i]['text'],'\n  =>',' '.join(w[2] for w in r));out+=r
json.dump(sorted(out),open('words.json','w'))
