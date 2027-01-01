"""Makes sound/cheer.wav (crowd swell) and sound/whistle.wav (referee whistle) from noise and sine waves. Free, our own. cbvenv python."""
import numpy as np,soundfile as sf,os
from scipy.signal import butter,sosfilt
SR=44100;r=np.random.default_rng(7);D=os.path.dirname(os.path.abspath(__file__))+'/../sound/'
def band(x,a,b): return sosfilt(butter(3,[a,b],'band',fs=SR,output='sos'),x)
n=int(2.6*SR);t=np.arange(n)/SR;env=np.minimum(t/.35,1)**1.5*np.exp(-np.maximum(t-.9,0)*1.6)
L=[]
for ch in range(2):
    x=band(r.normal(size=n),350,900)*1.2+band(r.normal(size=n),900,2600)*.6
    for k in range(26):   # many voices: short wobbling vowels
        f=r.uniform(230,620);ph=np.cumsum(f*(1+.03*np.sin(2*np.pi*r.uniform(4,7)*t+r.uniform(0,6))))/SR;v=np.sin(2*np.pi*ph)+.5*np.sin(4*np.pi*ph)+.3*np.sin(6*np.pi*ph);s=r.uniform(0,.7);x+=.05*v*np.clip((t-s)/.2,0,1)
    L.append(x*env)
y=np.stack(L,1);sf.write(D+'cheer.wav',y/abs(y).max()*.8,SR)
n=int(.75*SR);t=np.arange(n)/SR;tr=.65+.35*np.sign(np.sin(2*np.pi*28*t));e=np.where(t<.18,1,np.where(t<.26,0,1))*np.minimum(t/.01,1)*np.minimum((.75-t)/.05,1)
x=(np.sin(2*np.pi*2950*t)+.7*np.sin(2*np.pi*3120*t))*tr*e+.15*band(r.normal(size=n),2500,4500)*e;sf.write(D+'whistle.wav',np.stack([x,x],1)/abs(x).max()*.5,SR)
