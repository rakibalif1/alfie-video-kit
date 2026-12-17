#!/usr/bin/env python3
"""Synth music bed (numpy only). usage: music_bed.py DURATION_S [MOODMAP.json] OUT.wav
moodmap: [{"t":0,"mood":"tense"},...] moods: tense calm suspense steady warm (default calm).
Output 48k stereo 16-bit, scaled to ~-23 LUFS (ffmpeg loudnorm if present), peak-safe."""
import sys, json, wave, subprocess, os, shutil
import numpy as np
SR = 48000
MOODS = {  # root midi, scale steps, bpm, pad gain, pluck gain, pulse gain
 "tense":  dict(root=50, sc=[0,3,7,10], bpm=96, pad=.5, pl=.5, pu=.5),
 "calm":   dict(root=57, sc=[0,2,4,7,9], bpm=72, pad=.8, pl=.5, pu=.15),
 "suspense":dict(root=52, sc=[0,1,3,7,8], bpm=84, pad=.8, pl=.35, pu=.4),
 "steady": dict(root=55, sc=[0,2,4,7,9], bpm=88, pad=.7, pl=.5, pu=.35),
 "warm":   dict(root=60, sc=[0,2,4,7,9], bpm=72, pad=.9, pl=.6, pu=.1)}
f = lambda m: 440*2**((m-69)/12)
def tone(fr, n, dec):
    t = np.arange(n)/SR
    return (np.sin(2*np.pi*fr*t)+.3*np.sin(4*np.pi*fr*t)*np.exp(-t*3))*np.exp(-t*dec)
def build(dur, mm):
    N = int(dur*SR); L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(7)
    mm = sorted(mm, key=lambda x: x["t"])
    for i, seg in enumerate(mm):
        a = seg["t"]; b = mm[i+1]["t"] if i+1 < len(mm) else dur
        M = MOODS.get(seg["mood"], MOODS["calm"]); beat = 60/M["bpm"]
        s0, s1 = int(a*SR), min(N, int(b*SR)); n = s1-s0
        if n <= 0: continue
        t = np.arange(n)/SR; chords = [0, 5, 3, 7]; bar = beat*4
        pad = np.zeros(n)
        for k in range(int(np.ceil((b-a)/bar))):
            ch = chords[k % 4]; i0 = int(k*bar*SR); i1 = min(n, int((k+1)*bar*SR+bar*.5*SR)); m = i1-i0
            if m <= 0: continue
            tt = np.arange(m)/SR; env = np.minimum(1, tt/(bar*.4))*np.minimum(1, (m/SR-tt)/(bar*.5))
            for iv in (0, 7, 12, 16):
                fr = f(M["root"]-12+ch+iv); pad[i0:i1] += env*(np.sin(2*np.pi*fr*tt)+np.sin(2*np.pi*fr*1.004*tt))*.05
        ev = np.zeros(n); pl = np.zeros(n); pu = np.zeros(n)
        for j in range(int((b-a)/(beat/2))):
            i0 = int(j*beat/2*SR)
            if j % 2 == 0 and i0+int(SR) < n or rng.random() < .35:
                deg = M["sc"][rng.integers(len(M["sc"]))]+12*int(rng.integers(0, 2))
                nn = min(int(1.6*SR), n-i0); pl[i0:i0+nn] += tone(f(M["root"]+12+chords[(j//8) % 4]*0+deg), nn, 3.2)*.07
            if j % 2 == 0:
                nn = min(int(.25*SR), n-i0); pu[i0:i0+nn] += tone(f(M["root"]-12), nn, 14)*.09
        x = pad*M["pad"]+pl*M["pl"]+pu*M["pu"]
        fade = np.minimum(1, np.minimum(t, (n/SR)-t)/1.5)  # crossfade
        x *= fade; s = np.sin(t*0.3)*.2
        L[s0:s1] += x*(1-s); R[s0:s1] += x*(1+s)
    d = int(.28*SR); R[d:] = R[d:]*.7+R[:-d]*.3; L[d*2:] += L[:-d*2]*.25  # light echo/width
    st = np.stack([L, R], 1); st /= max(1e-9, np.abs(st).max())*1.0
    return st*.5
def save(p, st):
    with wave.open(p, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(st, -1, 1)*32767).astype("<i2").tobytes())
if __name__ == "__main__":
    dur = float(sys.argv[1]); mm = json.load(open(sys.argv[2])) if len(sys.argv) > 3 else [{"t": 0, "mood": "calm"}]
    out = sys.argv[-1]; tmp = out+".raw.wav"; save(tmp, build(dur, mm))
    if shutil.which("ffmpeg"):
        subprocess.run(["ffmpeg","-y","-loglevel","error","-i",tmp,"-af","loudnorm=I=-23:TP=-3:LRA=7","-ar","48000","-ac","2",out],check=True); os.remove(tmp)
    else: os.rename(tmp, out)
