import json,sys,numpy as np,soundfile as sf

from faster_whisper import WhisperModel
T=json.load(open('full/tl.json'));y,sr=sf.read('full/voice.wav');y=y if y.ndim==1 else y.mean(1)
M=WhisperModel(sys.argv[1],device='cpu',compute_type='int8',cpu_threads=4);O={}
for i,l in enumerate(T['lines']):
    if len(sys.argv)>2 and str(i) not in sys.argv[2].split(','): continue
    a=y[int((l['start']-.15)*sr):int((l['end']+.25)*sr)];a=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),np.convolve(a,np.ones(3)/3,"same")).astype("float32")
    s,_=M.transcribe(a,language='en',word_timestamps=True,condition_on_previous_text=False,beam_size=5,vad_filter=False);W=[(round(w.start+l['start']-.15,2),w.word.strip()) for q in s for w in q.words];O[i]=W
    print(i,l['scene'],' '.join(w[1] for w in W),flush=True)
json.dump(O,open('lineasr_%s.json'%('some' if len(sys.argv)>2 else 'all'),'w'))
