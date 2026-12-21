#!/usr/bin/env python3
"""Mix voice (global time 0..END) + sfx.json + quiet bed (-27 dB vs voice RMS) -> mix.wav. usage: mix_G.py END"""
import json, subprocess, numpy as np, sys, os
SR = 48000; END = float(sys.argv[1]) if len(sys.argv) > 1 else 61.2
B = os.path.dirname(os.path.abspath(__file__))
def load(p, ss=None, t=None):
    c = ['ffmpeg', '-v', 'error'] + (['-ss', str(ss)] if ss is not None else []) + (['-t', str(t)] if t else []) + ['-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(c, capture_output=True).stdout, dtype=np.float32).reshape(-1, 2)
N = int(END * SR)
vo = load('/home/user/videoG/audio/vo_full.wav', 0, END)
v = np.zeros((N, 2), np.float32); v[:min(N, len(vo))] = vo[:N]
fo = int(0.25 * SR); v[-fo:] *= np.linspace(1, 0, fo)[:, None]
sfx = np.zeros((N, 2), np.float32); cache = {}
for c in json.load(open(B + '/sfx.json')):
    f = c['file']
    if not os.path.exists(f): continue
    cache.setdefault(f, load(f))
    a = cache[f] * 10 ** (c['gain_db'] / 20); i = int(c['t'] * SR); j = min(N, i + len(a))
    if i < N: sfx[i:j] += a[:j - i]
bed = load('/home/user/videoE/test40/w2/sfx/bed.wav'); bed = np.tile(bed, (int(np.ceil(N / len(bed))), 1))[:N]
rms = lambda x: np.sqrt(np.mean(x ** 2)) + 1e-9
bed = bed * rms(v) / rms(bed) * 10 ** (-27 / 20)
env = np.ones(N, np.float32); fi = int(2 * SR); env[:fi] = np.linspace(0, 1, fi); env[-int(1.5 * SR):] = np.linspace(1, 0, int(1.5 * SR))
mix = v + sfx * 0.8 + bed * env[:, None]
mix /= max(1.0, np.abs(mix).max() / 0.95)
import wave
w = wave.open(B + '/mix.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
print('sfx files', len(cache), 'voice rms', rms(v), 'sfx rms', rms(sfx * 0.8), 'bed rms', rms(bed))
