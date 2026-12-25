# post.py LOOK FIRSTLINE : takes 4 finished voice lines from ../v, joins them, finds every word's time -> LOOK/page/time.js + LOOK/voice.wav   (asrvenv)
import sys,json,glob,re,subprocess,difflib,numpy as np
k,i0=sys.argv[1],int(sys.argv[2]);R='/home/user/looks/';E=json.load(open(R+'v/episode.json'));SR=24000;SP=float(sys.argv[3]) if len(sys.argv)>3 else 1.05
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2);G=[.5,.6,.6];t=.35;out=[np.zeros(int(t*SR),'float32')];L=[]
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
for j in range(4):
    f=sorted(glob.glob(R+f'v/audio/cache/cb_{i0+j}_*.npy'));assert len(f)==1,f
    x=np.load(f[0]).astype('float32');y=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',E['chain']+f',atempo={SP}','-f','f32le','-ar',str(SR),'-ac','1','-'],input=x.tobytes(),capture_output=True).stdout;y=np.frombuffer(y,'float32')
    z=np.interp(np.arange(0,len(y),SR/16000),np.arange(len(y)),y).astype('float32');s,_=M.transcribe(z,word_timestamps=True,beam_size=4);W=[(w.start,w.word) for g in s for w in g.words];print(k,j,''.join(w[1] for w in W))
    T=E['lines'][i0+j]['text'].split();d=len(y)/SR;an={}
    for p,q,n in difflib.SequenceMatcher(None,[nz(w) for w in T],[nz(w[1]) for w in W],autojunk=False).get_matching_blocks():
        for c in range(n): an[p+c]=W[q+c][0]
    # numbers: whisper writes 230, 2002, 9: use the number's own time for its first word
    NUM={'two':'2','ninety':'90','nine':'9','fourteen':'14','three':'3'}
    for a,w in enumerate(T):
        if a not in an and nz(w) in NUM:
            for q in W:
                if nz(q[1]).startswith(NUM[nz(w)]) and all(q[0]>an[b] for b in an if b<a) and all(q[0]<an[b] for b in an if b>a): an[a]=q[0];break
    an.setdefault(0,.03);ks=sorted(an);ln=[len(w)+1.5 for w in T];ws=[]
    for a in range(len(T)):
        lo=max(q for q in ks if q<=a);hi=[q for q in ks if q>a];h=hi[0] if hi else len(T);e=an[h] if hi else d-.1;ws.append([round(t+an[lo]+(e-an[lo])*sum(ln[lo:a])/sum(ln[lo:h]),3),T[a]])
    L.append(dict(start=round(t,3),end=round(t+d,3),words=ws));out.append(y);t+=d
    if j<3: out.append(np.zeros(int(G[j]*SR),'float32'));t+=G[j]
out.append(np.zeros(int(2.6*SR),'float32'));v=np.concatenate(out);D=len(v)/SR
import wave;w=wave.open(R+k+'/voice.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());w.close()
TL=dict(dur=round(D,3),lines=L);json.dump(TL,open(R+k+'/tl.json','w'));open(R+k+'/page/time.js','w').write('window.TL='+json.dumps(TL));print(k,'dur',round(D,1))
