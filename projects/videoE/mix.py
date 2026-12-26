import json,subprocess,numpy as np,os
SR=48000;F='/home/user/videoE/full'
def load(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(b,dtype=np.float32).reshape(-1,2)
vo=load(F+'/audio/vo_full.wav'); T=318.148+1.5; N=int(T*SR)
sfx=np.zeros((N,2),np.float32); cache={}
for p in 'ABCD':
    d=json.load(open(f'{F}/part_{p}/sfx.json')); d=d if isinstance(d,list) else d.get('cues',[])
    for c in d:
        f=c['file']
        if not os.path.exists(f): continue
        if f not in cache: cache[f]=load(f)
        a=cache[f]*10**(c.get('gain_db',-18)/20); i=int(c['t']*SR); j=min(N,i+len(a))
        if i<N: sfx[i:j]+=a[:j-i]
bed=load('/home/user/videoE/test40/w2/sfx/bed.wav')
reps=int(np.ceil(N/len(bed))); bed=np.tile(bed,(reps,1))[:N]
def rms(x): return np.sqrt(np.mean(x**2))+1e-9
v=np.zeros((N,2),np.float32); v[:min(N,len(vo))]=vo[:N]
bed*=rms(v)/rms(bed)*10**(-27/20+ (14-0)/20*0)  # bed ~27 dB under voice rms
env=np.ones(N,np.float32); fi=int(2*SR); env[:fi]=np.linspace(0,1,fi); env[-int(2.5*SR):]=np.linspace(1,0,int(2.5*SR))
mix=v+sfx*0.8+bed*env[:,None]
mix/=max(1.0,np.abs(mix).max()/0.95)
mix.astype(np.float32).tofile(F+'/mix/mix.f32')
print('cues files',len(cache),'dur',N/SR)
