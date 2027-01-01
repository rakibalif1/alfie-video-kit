# real CC0 crowd laughter (SSE Library CROWDS, USC/Sunset Editorial, archive.org) -> 8 theatre laughs, 48 kHz mono, rms -20 dB
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;a=sf.read('a.wav')[0];b=sf.read('b.wav')[0];hp=butter(2,[140,7500],'band',fs=SR,output='sos');r=np.random.default_rng(5)
ir=r.normal(size=int(.5*SR))*np.exp(-np.arange(int(.5*SR))/SR*11);ir/=np.sqrt((ir**2).sum())
nm=lambda y:y/np.sqrt((y**2).mean())
P=[(7.85,1.0,2.0),(.15,17.2,1.9),(9.85,1.6,2.3),(3.6,17.1,2.0),(1.95,1.0,2.2),(19.35,17.0,1.9),(5.35,1.3,2.0),(22.1,17.6,2.2)]
for i,(tb,ta,d) in enumerate(P):
    n=int((d+.1)*SR);y=nm(b[int(tb*SR):][:n])+.75*nm(a[int(ta*SR):][:n]);y2=np.interp(np.arange(n)*.94,np.arange(n),nm(b[int(((tb+11)%22)*SR):][:n]));y=y+.55*y2
    y=sosfilt(hp,y);y=nm(y)+.45*nm(fftconvolve(y,ir)[:n]);t=np.arange(n)/SR;y=np.tanh(nm(y)*.55)*np.minimum(1,t/.06)*np.clip((d+.1-t)/.8,0,1)**1.3
    y*=.1/np.sqrt((y[:int(1.2*SR)]**2).mean());print(i+1,d,round(np.abs(y).max(),2));sf.write(f'real_laugh_{i+1}.wav',y.astype('float32'),SR,subtype='PCM_16')
