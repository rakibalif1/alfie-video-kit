#!/usr/bin/env python3
"""WW1/WW2 background music + SFX, all synthesised (numpy + soundfile, no samples, deterministic).
Usage (python: /tmp/alfie-test/venv/bin/python):
  ww_bgm.py music [out.wav]     # whole-video music from scenes_i.json + moods_bgm.json -> assets/bgm.wav
  ww_bgm.py sfx   [out.wav]     # sfx bed from sfx_ww.json [[type, sec, vol(, dur)]] -> assets/sfx_bed.wav
  ww_bgm.py preview [out.mp3]   # 60 s, 10 s of each mood -> assets/bgm_preview.mp3
  ww_bgm.py cues                # (re)write moods_bgm.json and sfx_ww.json from the scene list
Per-video plan files in $WWV (all optional; WW1 values are the built-in fallback):
  moods_ww.json   {scene: mood}   mood = march tension sad hope bright anthem none (none = no music in that scene); keys starting with _ are comments
  sfx_scenes.json [{"type":..,"scene":..,"at":sec | "end-N","vol":..,"dur":sec | "scene" | "scene-N" | "scene+N","round":true}]  scene-anchored sfx
  sfx_extra.json  [[type, t, vol(, dur)], ...]  absolute-time effect cues (entrances etc.)
Moods: march tension sad hope bright anthem. Each is a 4/8-bar loop at a fixed tempo; loops continue across scenes of the same mood,
2 s crossfade between different moods."""
import json, os, subprocess, sys, re
import numpy as np, soundfile as sf

SR = 24000
V = os.environ.get('WWV', '/home/user/ww1video')
_rng = [0]


def noise(n):
    _rng[0] += 1
    return np.random.default_rng(1000 + _rng[0]).uniform(-1, 1, n)


def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(n): return np.arange(n) / SR


def adsr(n, a, r, hold=None):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] *= np.linspace(0, 1, min(na, n)) if na <= n else 1
    if nr < n: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def harm(f, n, amps, vib=0.0, vf=5.5):
    t = tt(n); ph = 2 * np.pi * f * t + (vib * np.sin(2 * np.pi * vf * t) if vib else 0)
    return sum(a * np.sin((k + 1) * ph) for k, a in enumerate(amps) if a)


# ---- instruments: each returns an array
def piano(f, dur):
    n = int((dur + 0.9) * SR); t = tt(n); y = np.zeros(n)
    for k, a in enumerate([1, .5, .3, .16, .08]):
        y += a * np.sin(2 * np.pi * f * (k + 1) * t) * np.exp(-t * (1.6 + k * 1.8))
    return y * np.minimum(1, t / 0.004) * 0.7


def pluck(f, dur, dec=7.0):
    n = int(max(dur, 0.25) * SR + 0.2 * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 18)) * np.exp(-t * dec) * np.minimum(1, t / 0.002)


def harp(f, dur):
    n = int((dur + 1.2) * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t * 3) + 0.15 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 2.6) * np.minimum(1, t / 0.003)


def brass(f, dur, a=0.04):
    n = int((dur + 0.08) * SR); y = harm(f, n, [1, .8, .6, .5, .38, .28, .2, .14], vib=0.0)
    return y * adsr(n, a, 0.08) * 0.35


def horn(f, dur):
    n = int((dur + 0.15) * SR); y = harm(f, n, [1, .75, .4, .22, .1], vib=0.35, vf=5)
    return y * adsr(n, 0.14, 0.2) * 0.5


def fife(f, dur):
    n = int((dur + 0.04) * SR); y = harm(f, n, [1, .22, .08], vib=0.5, vf=5.8) + 0.04 * noise(n)
    return y * adsr(n, 0.02, 0.05) * 0.55


def strings(f, dur, trem=0.0, a=0.05, r=0.08):
    n = int((dur + r) * SR); t = tt(n); y = 0
    for d in (-0.004, 0.004):
        y = y + harm(f * (1 + d), n, [1, .5, .33, .25, .16, .1])
    if trem: y = y * (1 - trem + trem * np.sin(2 * np.pi * 6.5 * t) ** 2)
    return y * adsr(n, a, r) * 0.2


def pad(fs, dur, a=0.7, r=0.9):
    n = int((dur + r) * SR); y = 0
    for f in fs:
        for d in (-0.003, 0.0, 0.003):
            y = y + harm(f * (1 + d), n, [1, .35, .15])
    return y * adsr(n, a, r) * 0.07


def bass(f, dur):
    n = int((dur + 0.1) * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t)) * adsr(n, 0.01, 0.1) * np.exp(-t * 1.5) * 0.7


def pizz_bass(f):
    n = int(0.45 * SR); t = tt(n); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * 0.9


def kick(vol=1.0):
    n = int(0.3 * SR); t = tt(n); ph = 2 * np.pi * (45 * t + 75 * (1 - np.exp(-t * 28)) / 28)
    return np.sin(ph) * np.exp(-t * 11) * vol


def snare(vol=1.0):
    n = int(0.22 * SR); t = tt(n); return (noise(n) * np.exp(-t * 20) * 0.8 + 0.35 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28)) * vol


def timp(vol=1.0, f0=98):
    n = int(2.0 * SR); t = tt(n); ph = 2 * np.pi * (f0 * 0.7 * t + f0 * 0.3 * (1 - np.exp(-t * 20)) / 20)
    return (np.sin(ph) + 0.4 * np.sin(2 * ph * 1.5)) * np.exp(-t * 2.2) * vol + 0.3 * noise(n) * np.exp(-t * 40) * vol


def tick(vol=1.0):
    n = int(0.03 * SR); t = tt(n); return noise(n) * np.exp(-t * 180) * vol


def chord(root, q):
    return [root + i for i in {'M': (0, 4, 7), 'm': (0, 3, 7), '5': (0, 7, 12)}[q]]


def new_loop(bars, bpm): return np.zeros(int(round(bars * 4 * 60 / bpm * SR)))


def put(buf, t, snd, vol=1.0):
    n = len(buf); i = int(round(t * SR)); L = len(snd)
    idx = (np.arange(L) + i) % n  # wrap so loops are seamless
    np.add.at(buf, idx, snd * vol)


# ---- mood loops: each returns (loop array, bpm)
def loop_march():
    bpm = 104; b = 60 / bpm; L = new_loop(8, bpm)
    motif = [(0, 74, .5), (.5, 74, .5), (1, 77, 1), (2, 74, .5), (2.5, 76, .5), (3, 77, 1), (4, 81, .75), (4.75, 79, .25), (5, 77, .5), (5.5, 76, .5), (6, 74, 1.5)]
    end2 = [(0, 74, .5), (.5, 74, .5), (1, 77, 1), (2, 79, .5), (2.5, 81, .5), (3, 82, 1), (4, 81, .75), (4.75, 79, .25), (5, 77, 1), (6, 74, 1), (7, 69, 1)]
    roots = [38, 38, 34, 34, 36, 36, 33, 33]; ch = [(50, 57), (50, 57), (46, 53), (46, 53), (48, 55), (48, 55), (45, 52), (45, 52)]
    for blk in range(4):
        for (p, m, d) in (motif if blk < 3 else end2):
            put(L, (blk * 8 + p) * b, fife(hz(m), d * b), 1.0)
    for bar in range(8):
        t0 = bar * 4 * b
        for beat in (0, 2): put(L, t0 + beat * b, kick(0.95)); put(L, t0 + beat * b, bass(hz(roots[bar] + (7 if beat else 0)), 0.9 * b), 0.9)
        for beat in (1, 3):
            for m in ch[bar]: put(L, t0 + beat * b, brass(hz(m), 0.3 * b), 0.8)
            put(L, t0 + beat * b, snare(0.55))
        for k in range(4): put(L, t0 + (3 + k * .25) * b, snare(0.35 + k * 0.15))  # roll into next bar
        for k in (0.5, 1.5, 2.5): put(L, t0 + k * b, snare(0.22))
    return L, bpm


def loop_tension():
    bpm = 76; b = 60 / bpm; L = new_loop(4, bpm); roots = [45, 45, 41, 40]; thirds = [3, 3, 4, 4]
    for bar in range(4):
        t0 = bar * 4 * b; r = roots[bar]
        for k, off in enumerate([0, 0, thirds[bar], 0, 0, 7, 0, thirds[bar]]):
            put(L, t0 + k * .5 * b, strings(hz(r + 12 + off), 0.4 * b, trem=0.0, a=0.01, r=0.08), 1.0 if k % 2 == 0 else 0.7)
        put(L, t0, pad([hz(r), hz(r + 7)], 4 * b), 1.0)
    put(L, 0, timp(1.0, 98)); put(L, 8 * b, timp(0.55, 87)); put(L, 14.5 * b, timp(0.4, 98)); put(L, 15 * b, timp(0.5, 110)); put(L, 15.5 * b, timp(0.6, 110))
    for k, m in enumerate([69, 72, 76]): put(L, (8 + k * 1.2) * b, pad([hz(m)], 1.1 * b, a=0.25, r=0.4), 1.6)
    return L, bpm


def arp_pat(ch, pat, t0, b, L, inst, step=.5, vol=1.0):
    for k, i in enumerate(pat): put(L, t0 + k * step * b, inst(hz(ch[i % len(ch)] + (12 if i >= len(ch) else 0)), step * b), vol)


def loop_sad():
    bpm = 66; b = 60 / bpm; L = new_loop(4, bpm)
    chs = [[57, 60, 64, 69], [53, 57, 60, 65], [55, 60, 64, 67], [55, 59, 62, 67]]; roots = [45, 41, 36, 43]
    mel = [[(0, 76, 3), (3, 74, 1)], [(0, 72, 2), (2, 74, 1), (3, 72, 1)], [(0, 76, 2), (2, 79, 1.5), (3.5, 76, .5)], [(0, 74, 3), (3, 71, 1)]]
    for bar in range(4):
        t0 = bar * 4 * b
        arp_pat(chs[bar], [0, 1, 2, 3, 2, 1, 2, 1], t0, b, L, piano, .5, 0.8)
        put(L, t0, bass(hz(roots[bar]), 3.5 * b), 1.0)
        put(L, t0, pad([hz(m - 12) for m in chs[bar][:3]], 4 * b, a=1.0, r=1.0), 1.0)
        for (p, m, d) in mel[bar]: put(L, t0 + p * b, piano(hz(m), d * b), 1.15)
    return L, bpm


def loop_hope():
    bpm = 84; b = 60 / bpm; L = new_loop(4, bpm)
    chs = [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]]; roots = [36, 43, 45, 41]
    mel = [[(0, 76, 1), (1, 79, 1), (2, 84, 2)], [(0, 83, 1), (1, 79, 1), (2, 74, 2)], [(0, 81, 1), (1, 76, 1), (2, 72, 2)], [(0, 77, 1), (1, 74, 1), (2, 72, 1), (3, 67, 1)]]
    for bar in range(4):
        t0 = bar * 4 * b
        arp_pat(chs[bar], [0, 1, 2, 3, 2, 1, 2, 3], t0, b, L, harp, .5, 0.8)
        put(L, t0, bass(hz(roots[bar]), 3.5 * b), 0.9)
        put(L, t0, pad([hz(m) for m in chs[bar][:3]], 4 * b, a=0.8, r=0.9), 1.1)
        for beat in (0, 2): put(L, t0 + beat * b, kick(0.4))
        for (p, m, d) in mel[bar]: put(L, t0 + p * b, harp(hz(m), d * b), 1.0); put(L, t0 + p * b, pluck(hz(m + 12), d * b, 4), 0.3)
    return L, bpm


def loop_bright():
    bpm = 112; b = 60 / bpm; L = new_loop(4, bpm)
    chs = [[72, 76, 79, 84], [65, 69, 72, 77], [67, 71, 74, 79], [72, 76, 79, 84]]; roots = [36, 41, 43, 36]
    pats = [[0, 1, 2, 1, 0, 1, 2, 3], [0, 1, 2, 1, 0, 2, 1, 0], [0, 1, 2, 3, 2, 1, 0, 1], [0, 2, 1, 2, 3, 2, 1, 3]]
    for bar in range(4):
        t0 = bar * 4 * b; ch = chs[bar]
        for k, i in enumerate(pats[bar]):
            if bar == 3 and k >= 6: continue
            put(L, t0 + k * .5 * b, pluck(hz(ch[i]), .5 * b, 9), 1.0)
        if bar == 3: put(L, t0 + 3 * b, pluck(hz(84), b, 6), 1.1); put(L, t0 + 3 * b, pluck(hz(79), b, 6), 0.8)
        for k, o in enumerate([0, 7, 0, 7]): put(L, t0 + k * b, pizz_bass(hz(roots[bar] + o)), 1.0)
        for k in (0.5, 1.5, 2.5, 3.5): put(L, t0 + k * b, tick(0.6))
        put(L, t0 + 1 * b, snare(0.25)); put(L, t0 + 3 * b, snare(0.25))
    return L, bpm


def loop_anthem():
    bpm = 72; b = 60 / bpm; L = new_loop(8, bpm)
    roots = [38, 33, 35, 31, 38, 33, 31, 38]; qs = ['M', 'M', 'm', 'M', 'M', 'M', 'M', 'M']
    mel = [[(0, 74, 2), (2, 69, 1), (3, 71, 1)], [(0, 73, 2), (2, 76, 1), (3, 73, 1)], [(0, 74, 2), (2, 78, 1), (3, 74, 1)], [(0, 71, 2), (2, 74, 2)],
           [(0, 74, 2), (2, 69, 1), (3, 71, 1)], [(0, 73, 2), (2, 76, 1), (3, 73, 1)], [(0, 71, 1), (1, 74, 1), (2, 79, 2)], [(0, 78, 3), (3, 74, 1)]]
    for bar in range(8):
        t0 = bar * 4 * b; ch = chord(roots[bar] + 24, qs[bar])
        put(L, t0, pad([hz(m) for m in ch], 4 * b, a=0.9, r=1.0), 1.4)
        put(L, t0, bass(hz(roots[bar]), 3.8 * b), 1.0)
        for k, m in enumerate(chord(roots[bar] + 24, qs[bar])): put(L, t0 + k * b, harp(hz(m), b), 0.5)
        for (p, m, d) in mel[bar]:
            put(L, t0 + p * b, horn(hz(m), d * b - 0.05), 1.0); put(L, t0 + p * b, horn(hz(m - 12), d * b - 0.05), 0.5)
        if bar in (0, 4): put(L, t0, timp(0.9, 73))
        if bar == 7: put(L, t0 + 3 * b, timp(0.6, 73))
    return L, bpm


LOOPS = {'march': loop_march, 'tension': loop_tension, 'sad': loop_sad, 'hope': loop_hope, 'bright': loop_bright, 'anthem': loop_anthem}
_cache = {}
LEVEL = {'march': 0.17, 'tension': 0.17, 'sad': 0.17, 'hope': 0.17, 'bright': 0.17, 'anthem': 0.17}  # loop RMS target (before mixing)


def get_loop(mood):
    if mood not in _cache:
        L, bpm = LOOPS[mood]()
        L = L * (LEVEL[mood] / (np.sqrt(np.mean(L ** 2)) + 1e-9))
        _cache[mood] = np.tanh(L * 1.1) / 1.1 * 1.0  # gentle saturation = loud and present, no clipping
    return _cache[mood]


def tile(mood, n):
    L = get_loop(mood); return np.tile(L, n // len(L) + 1)[:n]


def render_music(scenes, moods, dur, xf=2.0):
    """scenes: {name:(t0,t1)} in order; moods: {name:mood}. Runs of equal moods share one continuing loop."""
    names = list(scenes); runs = []
    for nme in names:
        m = moods.get(nme, 'tension'); t0, t1 = scenes[nme]
        if runs and runs[-1][0] == m: runs[-1][2] = t1
        else: runs.append([m, t0, t1])
    out = np.zeros(int(dur * SR) + 1)
    for k, (m, t0, t1) in enumerate(runs):
        if m == 'none': continue   # silent scene (e.g. the Holocaust scene): ambience only
        a = max(0, t0 - (xf / 2 if k else 0)); z = min(dur, t1 + (xf / 2 if k < len(runs) - 1 else 0)); n = int((z - a) * SR)
        y = tile(m, n); g = np.ones(n); nx = int(xf * SR)
        if k: g[:nx] *= np.sin(np.linspace(0, np.pi / 2, nx)) ** 1
        if k < len(runs) - 1: g[-nx:] *= np.cos(np.linspace(0, np.pi / 2, nx))
        out[int(a * SR):int(a * SR) + n] += (y * g)[:len(out) - int(a * SR)]
    return out[:int(dur * SR)]


# ---- SFX
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))


def s_telegraph(dur):
    n = int(dur * SR); y = np.zeros(n); r = np.random.default_rng(7); t = 0.0
    while t < dur - 0.3:
        for _ in range(r.integers(2, 6)):
            d = 0.07 if r.random() < 0.55 else 0.2; i = int(t * SR); m = int(d * SR)
            if i + m >= n: break
            e = np.minimum(1, np.arange(m) / (0.004 * SR)) * np.minimum(1, (m - np.arange(m)) / (0.004 * SR))
            y[i:i + m] += np.sin(2 * np.pi * 640 * np.arange(m) / SR) * e * 0.5; t += d + 0.07
        t += 0.35
    return y


def s_typewriter(dur):
    n = int(dur * SR); y = np.zeros(n); t = 0.0; r = np.random.default_rng(3)
    while t < dur - 0.05:
        i = int(t * SR); k = tick(1.0) * 1.5 + 0.4 * np.sin(2 * np.pi * 1800 * tt(len(tick())) ) * np.exp(-tt(len(tick())) * 150)
        y[i:i + len(k)] += k[:n - i]; t += 0.07 + r.random() * 0.06
    y[int((dur - 0.2) * SR):int((dur - 0.2) * SR) + int(.12 * SR)] += np.sin(2 * np.pi * 2600 * tt(int(.12 * SR))) * np.exp(-tt(int(.12 * SR)) * 25) * 0.3  # bell
    return y


def s_waves(dur):
    n = int(dur * SR); x = band(noise(n), 80, 1400); t = tt(n)
    sw = 0.55 + 0.45 * np.sin(2 * np.pi * t / 7.0 - 1) * np.sin(2 * np.pi * t / 11.0 + 2)
    return x * sw * 0.9


def s_gulls(dur=3.0):
    n = int(dur * SR); y = np.zeros(n); r = np.random.default_rng(11); t = 0.2
    while t < dur - .6:
        m = int(r.uniform(.25, .5) * SR); tr = tt(m); f = r.uniform(1500, 2100) * (1 + 0.35 * np.sin(np.pi * tr / (m / SR)) ** 1)
        ph = 2 * np.pi * np.cumsum(f) / SR; i = int(t * SR); y[i:i + m] += (np.sin(ph) + .4 * np.sin(2 * ph)) * np.sin(np.pi * np.arange(m) / m) ** 1.5 * 0.35 * (1 + .3 * np.sin(2 * np.pi * 30 * tr))
        t += r.uniform(.5, 1.0)
    return y


def s_horn(dur=3.0):
    n = int(dur * SR); t = tt(n); y = harm(98, n, [1, .6, .5, .3], 0) + 0.8 * harm(147, n, [1, .4, .2], 0)
    return y * np.minimum(1, t / 0.15) * np.minimum(1, (dur - t) / 0.9) * 0.35


def s_bells(dur=7.0):
    n = int(dur * SR); y = np.zeros(n)
    for k in range(10):
        t0 = k * 0.62; f0 = [392, 330, 262][k % 3]; i = int(t0 * SR)
        m = n - i; t = tt(m); b = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 1.0), (2.0, .5, 1.6), (2.76, .35, 2.4), (5.4, .2, 3.5), (.5, .6, .7)])
        y[i:] += b * 0.35
    return y * np.minimum(1, (dur - tt(n)) / 1.0)


def s_clock(dur):
    n = int(dur * SR); y = np.zeros(n); k = 0
    t = 0.0
    while t < dur - .1:
        m = int(.06 * SR); tr = tt(m); c = (np.sin(2 * np.pi * (1500 if k % 2 == 0 else 1250) * tr) * np.exp(-tr * 70) + 0.3 * noise(m) * np.exp(-tr * 110)) * 0.9
        i = int(t * SR); y[i:i + m] += c[:n - i]; t += 1.0; k += 1
    return y


def s_rain(dur):
    n = int(dur * SR); x = band(noise(n), 2500, 9000) * 0.35 + band(noise(n), 300, 1200) * 0.12; y = x.copy(); r = np.random.default_rng(5)
    for _ in range(int(dur * 3)):
        m = int(.05 * SR); i = int(r.uniform(0, dur - .1) * SR); y[i:i + m] += np.sin(2 * np.pi * r.uniform(900, 1600) * tt(m)) * np.exp(-tt(m) * 70) * 0.25
    return y


def s_whoosh(dur=1.2):
    n = int(dur * SR); x = noise(n); t = tt(n); c = 400 + 3000 * np.sin(np.pi * t / dur)
    out = np.zeros(n); seg = 2400
    for i in range(0, n - seg, seg): out[i:i + seg] = band(x[i:i + seg], max(150, c[i] - 300), c[i] + 800)
    return out * np.sin(np.pi * t / dur) ** 1.4 * 1.2


def s_cheer(dur=6.0):
    n = int(dur * SR); t = tt(n); x = band(noise(n), 300, 3200); x2 = band(noise(n), 500, 1800) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t))
    return (x * .6 + x2 * .5) * np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 2.0) * 0.8


def s_poof(dur=0.7):
    n = int(dur * SR); t = tt(n); x = band(noise(n), 200, 2500) * np.exp(-t * 7) * 1.0 + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18) * 0.8
    return x * np.minimum(1, t / 0.01)


def s_dig(dur=1.2):
    n = int(dur * SR); y = np.zeros(n); r = np.random.default_rng(21); t = 0.05
    while t < dur - 0.2:
        m = int(r.uniform(.12, .22) * SR); tr = tt(m); i = int(t * SR)
        y[i:i + m] += (band(noise(m), 600, 4500) * np.sin(np.pi * np.arange(m) / m) ** 2)[:n - i] * 0.8 + np.sin(2 * np.pi * 110 * tr)[:n - i] * np.exp(-tr * 30) * 0.3 * (np.arange(m)[:n - i] < 800)
        t += r.uniform(.28, .42)
    return y


def s_thud(dur=0.5):
    n = int(dur * SR); t = tt(n); f = 55 + 60 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) + band(noise(n), 100, 900) * np.exp(-t * 40) * 0.4


def s_boing(dur=0.7):
    n = int(dur * SR); t = tt(n); f = 300 + 260 * np.sin(2 * np.pi * 6 * t) * np.exp(-t * 4) + 120 * np.exp(-t * 3)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5) * np.minimum(1, t / 0.005)


SFX = {'telegraph_morse': (s_telegraph, 6.0), 'typewriter': (s_typewriter, 2.5), 'waves_harbour': (s_waves, 30.0), 'gulls': (s_gulls, 3.0), 'ship_horn': (s_horn, 3.0),
       'church_bells': (s_bells, 7.0), 'clock_tick': (s_clock, 20.0), 'rain_tent': (s_rain, 40.0), 'map_whoosh': (s_whoosh, 1.2), 'crowd_cheer': (s_cheer, 6.0),
       'poof': (s_poof, 0.7), 'dig': (s_dig, 1.2), 'thud': (s_thud, 0.5), 'whoosh': (s_whoosh, 1.0), 'boing': (s_boing, 0.7)}


def render_sfx(cues, dur):
    out = np.zeros(int(dur * SR) + 1)
    for c in cues:
        typ, t0, vol = c[0], c[1], c[2]; fn, d0 = SFX[typ]; d = c[3] if len(c) > 3 else d0
        y = fn(d) if typ in ('telegraph_morse', 'typewriter', 'waves_harbour', 'clock_tick', 'rain_tent', 'map_whoosh', 'crowd_cheer', 'gulls', 'ship_horn', 'church_bells') else fn()
        if typ in ('waves_harbour', 'rain_tent', 'clock_tick', 'telegraph_morse'):
            f = np.minimum(1, tt(len(y)) / 1.0) * np.minimum(1, (len(y) / SR - tt(len(y))) / 1.5); y = y * f
        y = y / (np.max(np.abs(y)) + 1e-9) * 0.5 * vol; i = int(t0 * SR)
        if i < len(out): out[i:i + len(y)] += y[:len(out) - i]
    return out[:int(dur * SR)]


# ---- cue files
MOODS = {'hook': 'tension', 'empires': 'march', 'spark': 'march', 'stuck': 'tension', 'india': 'hope', 'india_quay': 'hope', 'khudadad': 'tension', 'letters': 'sad', 'world': 'march',
         'boats': 'bright', 'carriers': 'sad', 'turning': 'tension', 'turning_quay': 'march', 'eleven': 'sad', 'eleven_bells': 'hope', 'kept': 'sad', 'taranto': 'sad', 'cost': 'sad', 'payoff': 'anthem', 'outro': 'anthem'}


WW1_SFX_SCENES = [   # the WW1 harbour/telegraph/clock/bells/rain cues, scene-anchored (reproduces the pre-generalisation output exactly)
    {'type': 'waves_harbour', 'scene': 'india_quay', 'at': 0, 'vol': 0.55, 'dur': 'scene', 'round': True}, {'type': 'gulls', 'scene': 'india_quay', 'at': 2.0, 'vol': 0.5}, {'type': 'gulls', 'scene': 'india_quay', 'at': 14.0, 'vol': 0.4},
    {'type': 'waves_harbour', 'scene': 'turning_quay', 'at': 0, 'vol': 0.55, 'dur': 'scene', 'round': True}, {'type': 'gulls', 'scene': 'turning_quay', 'at': 2.0, 'vol': 0.5}, {'type': 'gulls', 'scene': 'turning_quay', 'at': 14.0, 'vol': 0.4},
    {'type': 'ship_horn', 'scene': 'india_quay', 'at': 5.0, 'vol': 0.5}, {'type': 'ship_horn', 'scene': 'boats', 'at': 1.0, 'vol': 0.45},
    {'type': 'telegraph_morse', 'scene': 'turning', 'at': 1.0, 'vol': 0.5, 'dur': 'scene-2', 'round': True},
    {'type': 'clock_tick', 'scene': 'eleven', 'at': 1.0, 'vol': 0.6, 'dur': 'scene-1', 'round': True},
    {'type': 'church_bells', 'scene': 'eleven_bells', 'at': -1.6, 'vol': 0.7, 'dur': 'scene+2.1', 'round': True},   # bells start 1.6 s BEFORE the cut to the city (J-cut)
    {'type': 'crowd_cheer', 'scene': 'eleven_bells', 'at': 1.5, 'vol': 0.35, 'dur': 6.0},
    {'type': 'rain_tent', 'scene': 'taranto', 'at': 0, 'vol': 0.5, 'dur': 'scene', 'round': True}]
WW1_EXTRA = '/home/user/ww1-fix/review/2_entrances_sfx.json'


def _num(x, a, z):
    """'end-3' -> z-3 ; number -> a+number"""
    if isinstance(x, str):
        m = re.match(r'end([+-][\d.]+)?$', x); return z + (float(m.group(1)) if m and m.group(1) else 0)
    return a + x


def _dur(d, a, z):
    if d is None: return None
    if isinstance(d, str):
        m = re.match(r'scene([+-][\d.]+)?$', d); return (z - a) + (float(m.group(1)) if m and m.group(1) else 0)
    return d


def scene_sfx(T):
    f = f'{V}/sfx_scenes.json'
    if os.path.exists(f): tpl = json.load(open(f)); tpl = tpl.get('cues', tpl) if isinstance(tpl, dict) else tpl
    elif os.path.basename(V.rstrip('/')) == 'ww1video': tpl = WW1_SFX_SCENES
    else: tpl = []; print('WARN no sfx_scenes.json in', V)
    cues = []
    for c in tpl:
        if not isinstance(c, dict): continue
        if c['scene'] not in T: print('WARN sfx scene not found:', c['scene']); continue
        if c['type'] not in SFX: print('WARN unknown sfx type:', c['type']); continue
        a, z = T[c['scene']]; t = _num(c.get('at', 0), a, z); d = _dur(c.get('dur'), a, z)
        if c.get('round'): t = round(t, 2); d = None if d is None else round(d, 2)
        cues.append([c['type'], t, c.get('vol', 0.5)] + ([d] if d is not None else []))
    return cues


def load_moods():
    f = f'{V}/moods_ww.json'
    if os.path.exists(f): m = {k: v for k, v in json.load(open(f)).items() if not k.startswith('_')}
    else: m = dict(MOODS)
    bad = [k for k, v in m.items() if v not in LOOPS and v != 'none']
    if bad: sys.exit(f'unknown mood in {f}: {bad}')
    return m


MONTH = r'(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Apr|Aug|Sept|Sep|Oct|Nov|Dec)\b'
YEAR = r'\b1[89]\d\d\b'


def spec_beats(T):
    """Real on-screen beats from specs/*.js: absolute start (line start + 0.5 offset + dt), same maths as scene3d.js buildSceneI. Returns [(scene, beat, start, end)]."""
    tl = json.load(open(f'{V}/tl.json'))['lines']; out = []
    for sc, (t0, t1) in T.items():
        f = f'{V}/specs/{sc}.js'
        if not os.path.exists(f): continue
        L = [l for l in tl if t0 - 0.01 <= l['start'] + 0.5 < t1]
        for m in re.finditer(r'buildSceneI\("[^"]+", (\{.*\})\);', open(f).read()):
            for b in json.loads(m.group(1)).get('beats', []):
                try:
                    t = (t0 if b.get('l') is None else L[b['l']]['start'] + 0.5) + b.get('dt', 0); u = b.get('until')
                    e = None if u is None else (t1 - 0.4 if u == 'end' else L[u]['start'] + 0.5 + L[u]['dur'] + 0.4)
                except IndexError: continue
                out.append((sc, b, t, e))
    return out


def date_cues(T):
    """typewriter + bell only where a date card/headline/stamp/list title is really on screen (same start time as the card pop, which lands ~0.1 s after beat start)."""
    cues = []
    for sc, b, t, e in spec_beats(T):
        if b.get('t') == 'card' or b.get('t') == 'head' or b.get('t') == 'stamp': txt = b.get('html') or b.get('text') or ''
        elif b.get('t') == 'list': txt = b.get('title') or ''
        elif b.get('t') == 'map': txt = b.get('title') or ''
        else: continue
        txt = re.sub(r'<[^>]+>', ' ', txt)
        if not (re.search(YEAR, txt) or re.search(MONTH, txt)): continue
        if b.get('t') == 'map' and not (re.search(YEAR, txt) and re.search(MONTH, txt)): continue   # maps: only full dates in the title plate
        if e is not None and e - t < 3.0: print('WARN date card shorter than 3 s', sc, txt, round(e - t, 2))
        cues.append(['typewriter', round(t + 0.1, 2), 0.5, 2.0])
    cues.sort(key=lambda c: c[1]); keep = []
    for c in cues:
        if not keep or c[1] - keep[-1][1] >= 3.0: keep.append(c)     # no overlapping typewriters
    return keep


def map_cues(T):
    """one soft whoosh at the start of every map beat (map root fades in at beat start)."""
    seen = set(); cues = []
    for sc, b, t, e in spec_beats(T):
        if b.get('t') == 'map' and sc not in seen: seen.add(sc); cues.append(['map_whoosh', round(t, 2), 0.4])
    return cues


def write_cues():
    sc = json.load(open(f'{V}/scenes_i.json'))['SC']; T = {k: (v['t0'], v['t1']) for k, v in sc.items()}
    mo = load_moods(); json.dump(mo, open(f'{V}/moods_bgm.json', 'w'), indent=1)
    miss = [k for k in T if k not in mo]
    if miss: print('WARN scenes without a mood (default tension):', miss)
    cues = date_cues(T) + map_cues(T) + scene_sfx(T)
    cands = [f'{V}/sfx_extra.json'] + ([WW1_EXTRA] if os.path.basename(V.rstrip('/')) == 'ww1video' else [])
    for ef in cands:   # entrance effects written by the entrances task: [[type, t, vol(, dur)], ...]
        if os.path.exists(ef):
            ex = json.load(open(ef)); ex = ex.get('cues', ex) if isinstance(ex, dict) else ex
            cues += [c for c in ex if c[0] in SFX]; print('extra cues from', ef, len(ex)); break
    cues.sort(key=lambda c: c[1]); json.dump(cues, open(f'{V}/sfx_ww.json', 'w'))
    return cues


def load_scenes():
    d = json.load(open(f'{V}/scenes_i.json')); return {k: (v['t0'], v['t1']) for k, v in d['SC'].items()}, d['DUR']


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'music'; out = sys.argv[2] if len(sys.argv) > 2 else None
    if cmd == 'cues': c = write_cues(); print(len(c), 'sfx cues; moods written')
    elif cmd == 'music':
        sc, dur = load_scenes(); mo = json.load(open(f'{V}/moods_bgm.json')); y = render_music(sc, mo, dur)
        sf.write(out or f'{V}/assets/bgm.wav', y.astype(np.float32), SR, subtype='PCM_16'); print('music', len(y) / SR, 's rms', round(float(np.sqrt(np.mean(y ** 2))), 3), 'peak', round(float(np.abs(y).max()), 3))
    elif cmd == 'sfx':
        sc, dur = load_scenes(); cues = json.load(open(f'{V}/sfx_ww.json')); y = render_sfx(cues, dur)
        sf.write(out or f'{V}/assets/sfx_bed.wav', y.astype(np.float32), SR, subtype='PCM_16'); print('sfx', len(cues), 'cues')
    elif cmd == 'preview':
        seq = ['march', 'tension', 'sad', 'hope', 'bright', 'anthem']; sc = {m: (i * 10.0, i * 10.0 + 10.0) for i, m in enumerate(seq)}
        y = render_music(sc, {m: m for m in seq}, 60.0, xf=0.6); wav = '/tmp/bgm_preview.wav'
        sf.write(wav, (y * 0.9).astype(np.float32), SR, subtype='PCM_16'); o = out or f'{V}/assets/bgm_preview.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '128k', o], check=True); print('preview', o)
