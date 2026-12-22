#!/usr/bin/env python3
"""Synthesised sitcom-style audience laugh (free, no samples). Usage:
  python3 tools/laugh_track.py out.wav [seconds=1.8] [seed=1]
  or import make_laugh(dur, seed) -> float32 mono array at 24000 Hz.
Mixer: place at punchline end, gain ~ -12..-15 dB under the voice."""
import sys, numpy as np
from scipy.signal import butter, lfilter
SR=24000
def _formant(x,f,bw):
    b,a=butter(2,[max(50,f-bw)/(SR/2),min(SR/2-100,f+bw)/(SR/2)],btype='band'); return lfilter(b,a,x)
def one_laugher(dur,rng):
    n=int(dur*SR); t=np.arange(n)/SR; out=np.zeros(n)
    f0=rng.uniform(110,260); rate=rng.uniform(4.5,6.5); start=rng.uniform(0,0.25)
    for k in range(int(dur*rate)):
        t0=start+k/rate+rng.normal(0,0.012)
        if t0<0: t0=0
        if t0>=dur-0.1: break
        L=int(rng.uniform(.07,.12)*SR); i=int(t0*SR)
        if i+L>=n: break
        env=np.hanning(L)*(0.9**k)*(1.2 if k==0 else 1)
        f=f0*(1.15-0.02*k)
        ph=2*np.pi*np.cumsum(np.full(L,f)/SR)
        src=sum(np.sin(h*ph)/h for h in range(1,12))+0.4*rng.standard_normal(L)
        v=_formant(src,rng.uniform(700,950),250)+0.6*_formant(src,rng.uniform(1700,2400),400)
        out[i:i+L]+=v*env
    return out
def make_laugh(dur=1.8,seed=1,people=22):
    rng=np.random.default_rng(seed); n=int(dur*SR); mix=np.zeros(n)
    for _ in range(people):
        l=one_laugher(dur*rng.uniform(.6,1),rng); mix[:len(l)]+=l*rng.uniform(.3,1)
    rise=np.minimum(1,np.arange(n)/(0.08*SR)); fall=np.minimum(1,(n-np.arange(n))/(0.6*SR))
    mix*=rise*fall; mix/=np.max(np.abs(mix))+1e-9
    return (mix*0.8).astype(np.float32)
if __name__=="__main__":
    import soundfile as sf
    sf.write(sys.argv[1],make_laugh(float(sys.argv[2]) if len(sys.argv)>2 else 1.8,int(sys.argv[3]) if len(sys.argv)>3 else 1),SR)
