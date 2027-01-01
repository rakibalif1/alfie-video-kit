"""pace.py : joke lines slower (tempo J instead of SP), the rest stays fast. audio/vo_raw.wav + lines_raw.json -> audio/vo.wav + lines.json (after_voice.sh then speeds everything up by SP)"""
import json,sys,subprocess,shutil,os,numpy as np,soundfile as sf
SP,J=float(sys.argv[1]),float(sys.argv[2]);E=[l for l in json.load(open('episode.json'))['lines']];L=json.load(open('audio/lines_raw.json'));x,sr=sf.read('audio/vo_raw.wav');assert len(E)==len(L),(len(E),len(L));out=[];t=0
def tempo(y,r):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'atempo={r:.4f}','-f','f32le','-'],input=y.astype('float32').tobytes(),capture_output=True,check=True);return np.frombuffer(p.stdout,'float32')
for i,(e,l) in enumerate(zip(E,L)):
    a=l['start'];b=L[i+1]['start'] if i+1<len(L) else len(x)/sr
    if i==0 and a>0: out.append(x[:int(a*sr)]);t=a
    sp=x[int(a*sr):int((a+l['dur'])*sr)];g=x[int((a+l['dur'])*sr):int(b*sr)]
    if e['joke']: sp=tempo(sp,J/SP)
    l['start']=t;l['dur']=len(sp)/sr;out+=[sp,g];t+=(len(sp)+len(g))/sr
sf.write('audio/vo.wav',np.concatenate(out).astype('float32'),sr);json.dump(L,open('audio/lines.json','w'));print('paced',round(t,1),'s before speed-up')
