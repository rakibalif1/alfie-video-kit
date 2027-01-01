import sys,numpy as np,soundfile as sf,subprocess
sys.path.insert(0,'../../../tools')
from laugh_track import make_laugh
SR=24000
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32)
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>1e-3]**2))
D=52.0;N=int(D*SR)
v=load('audio/vo115.wav');m=load('audio/music.wav')
mix=np.zeros(N);mix[:len(v)]+=v[:N]
vr=rms(v)
m=m[:N] if len(m)>=N else np.pad(m,(0,N-len(m)))
mix+=m*(vr/rms(m))*10**(-27/20)
lg=make_laugh(1.6,seed=5)
LAUGH_AT=50.2
lg=lg*(vr/rms(lg))*10**(-13/20)
i=int(LAUGH_AT*SR);mix[i:i+len(lg)]+=lg[:N-i]
pk=np.abs(mix).max();mix*=0.89/pk if pk>0.89 else 1
sf.write('audio/mix_pre.wav',mix,SR)
