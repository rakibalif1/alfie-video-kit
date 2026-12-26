#!/usr/bin/env python3
"""After the voice: speed 1.15x, leave a laugh gap after [JOKE] lines, time every caption word. Run with cbvenv python.
usage: timeline.py video.md VIDEO_DIR [--noasr]  -> audio/vo115.wav, timeline.json (+ prints lines the speech check misheard)"""
import json,sys,os,re,subprocess,difflib,numpy as np
K=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,K)
from speech import parse,tok
p=parse(sys.argv[1]);V=sys.argv[2];SR=44100;SPEED=1.15;LAUGH=1.25
L=json.load(open(V+'/audio/lines.json'))
raw=subprocess.run(['ffmpeg','-v','error','-i',V+'/audio/vo.wav','-af',f'atempo={SPEED}','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
A=np.frombuffer(raw,np.float32);flat=[(s,l) for s in p['scenes'] for l in s['lines']]
assert len(flat)==len(L),(len(flat),len(L))
out=[];t=.12;pieces=[np.zeros(int(.12*SR),np.float32)];sc=[]
norm=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ')).split()
for i,((s,l),v) in enumerate(zip(flat,L)):
    a=v['start']/SPEED;d=v['dur']/SPEED;nx=L[i+1]['start']/SPEED if i+1<len(L) else a+d+2.2
    gap=min(.42,max(.12,nx-a-d))+(LAUGH if l['joke'] else 0)
    cd=[int(b.split()[1]) for b in l['beats'] if b.startswith('count ')]; gap+=cd[0]*.95+.25 if cd else 0  # quiz countdown
    if i+1==len(L): gap=3.2
    seg=A[int(a*SR):int((a+d)*SR)];pieces+=[seg,np.zeros(int(gap*SR),np.float32)]
    if not sc or sc[-1]['id']!=s['id']:
        if sc: sc[-1]['t1']=round(t-.08,3)
        sc.append({k:v for k,v in s.items() if k!='lines'}|dict(id=s['id'],mood=s.get('mood','calm'),t0=round(t-.08,3) if i else 0,lines=[]))
    sc[-1]['lines'].append(dict(i=i,who=l['who'],emotion=l['emotion'],joke=l['joke'],beats=l['beats'],toks=l['toks'],a=t,b=t+len(seg)/SR));t+=(len(seg)+int(gap*SR))/SR
sc[-1]['t1']=round(t,3);W=np.concatenate(pieces)
import soundfile as sf;sf.write(V+'/audio/vo115.wav',W,SR)
cache=V+'/audio/words.json';import hashlib
C=json.load(open(cache)) if os.path.exists(cache) else {}
M=None
for s in sc:
    for l in s['lines']:
        seg=W[int(l['a']*SR):int((l['b']+.1)*SR)];h=hashlib.md5(seg.tobytes()).hexdigest()
        if h not in C and '--noasr' not in sys.argv:
            if M is None:
                from faster_whisper import WhisperModel;M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=3)
            x=np.interp(np.arange(0,len(seg)/SR,1/16000),np.arange(len(seg))/SR,seg).astype(np.float32)
            C[h]=[(w.word.strip(),w.start,w.end) for g in M.transcribe(x,language='en',beam_size=3,word_timestamps=True)[0] for w in g.words]
        asr=C.get(h,[]);sp=[(w,k) for k,t_ in enumerate(l['toks']) for w in norm(tok(t_))];hw=[(w,j) for j,x in enumerate(asr) for w in norm(tok(x[0].replace('$','£')))]
        D=l['b']-l['a'];n=len(sp);cum=np.cumsum([0]+[len(w)+1.5 for w,_ in sp]);cum=cum/cum[-1]*D
        sm=difflib.SequenceMatcher(None,[w for w,_ in sp],[w for w,_ in hw],autojunk=False)
        kx=[0.0];ky=[0.0]
        for bl in sm.get_matching_blocks():
            for q in range(bl.size):
                w,j=hw[bl.b+q]
                if q and hw[bl.b+q-1][1]==j: continue
                y=asr[j][1]
                if cum[bl.a+q]>kx[-1] and y>ky[-1]: kx.append(cum[bl.a+q]);ky.append(y)
        kx.append(D+1e-6 if kx[-1]<D else kx[-1]+.01);ky.append(max(D,ky[-1]+.01))
        st=np.interp(cum,kx,ky);tk=[]
        for k,t_ in enumerate(l['toks']):
            ix=[q for q,(w,kk) in enumerate(sp) if kk==k]
            a_=float(st[ix[0]]) if ix else (tk[-1]['b']-l['a'] if tk else 0);b_=float(st[ix[-1]+1]) if ix else a_
            tk.append(dict(w=t_,a=round(l['a']+a_,3),b=round(l['a']+max(b_,a_+.08),3)))
        l['toks']=tk
        if asr and sm.ratio()<.86: print(f"CHECK line {l['i']} {sm.ratio():.2f}\n  said: {' '.join(w for w,_ in sp)}\n  heard: {' '.join(x[0] for x in asr)}")
json.dump(C,open(cache,'w'));json.dump(dict(meta=p['meta'],scenes=sc,total=round(t,3)),open(V+'/timeline.json','w'),indent=0,ensure_ascii=False)
print('total',round(t,2),{s['id']:[s['t0'],s['t1']] for s in sc})
