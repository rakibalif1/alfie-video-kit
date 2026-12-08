#!/usr/bin/env python3
"""STEP 4 (audio). usage: python3 audio_lineart.py <video_dir>
Reads V/segs_la/audio_plan.json (scenes + ambience tags + sfx cues) and V/audio/vo.wav.
Synthesises (no samples, no keys): soft ambience per location, a gentle music bed that is DUCKED under the voice, and sfx
(paper, stamp, pop, tick, swish, whoosh, chime, thud). Mixes and loudness-normalises to about -14 LUFS -> V/audio/mix.wav.
Music ideas reused from tools/popmusic.py (marimba arpeggio over a 4-chord loop), but slower, softer and sparser."""
import json, os, subprocess, sys, wave
import numpy as np

V = os.path.abspath(sys.argv[1]); SR = 44100
plan = json.load(open(f'{V}/segs_la/audio_plan.json')); DUR = plan['dur']; N = int(DUR * SR)
rng = np.random.default_rng(14)


def read_wav(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels()
    a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    if ch > 1: a = a.reshape(-1, ch).mean(1)
    if sr != SR: a = np.interp(np.arange(int(len(a) * SR / sr)) / SR * sr, np.arange(len(a)), a).astype(np.float32)
    return a


def write_wav(p, a):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()


def lp(x, k):
    k = max(1, int(k)); c = np.cumsum(np.insert(x, 0, 0)); return np.pad((c[k:] - c[:-k]) / k, (0, k - 1)) if len(x) > k else x


def fit(x, n): return x[:n] if len(x) >= n else np.pad(x, (0, n - len(x)))


def band(n, lo, hi):
    x = rng.standard_normal(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); X *= ((f > lo) & (f < hi)) / np.maximum(f, 40) ** 0.5; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)


def env(L, a=0.004, d=0.2): t = np.arange(L) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def tone(f, L, harm=(1, .5, .25), d=0.25, a=0.004): t = np.arange(int(L * SR)) / SR; return sum(h * np.sin(2 * np.pi * f * (k + 1) * t) for k, h in enumerate(harm)) * env(len(t), a, d)
def noise(L, d=0.1): x = rng.standard_normal(int(L * SR)); return x * env(len(x), 0.002, d)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)

# ------------------------------------------------------------------ sfx
def scratch():                                                    # soft record scratch: a falling tone smeared with filtered noise
    n = int(.34 * SR); t = np.arange(n) / SR; f = 760 * np.exp(-t * 6.5) + 70; ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) + 0.4 * np.sin(2 * ph)) * env(n, .01, .22) * 0.6 + fit(lp(noise(.34, .2), 6), n) * 1.2
    return np.concatenate([y, np.zeros(int(.04 * SR))])
SFX = {
    'paper': lambda: fit(lp(noise(.28, .09), 3), int(.3 * SR)) * 2.4 + fit(np.pad(lp(noise(.12, .05), 2), (int(.1 * SR), 0)), int(.3 * SR)) * 1.2,
    'stamp': lambda: tone(95, .2, (1, .3), .06, .006) * 0.8 + fit(lp(noise(.1, .03), 10), int(.2 * SR)) * 0.5,
    'pop': lambda: np.sin(2 * np.pi * (420 + 1600 * np.arange(int(.14 * SR)) / SR) * np.arange(int(.14 * SR)) / SR) * env(int(.14 * SR), .002, .05) * .8,
    'tick': lambda: fit(lp(noise(.04, .012), 12), int(.04 * SR)) * 1.6,
    'swish': lambda: lp(noise(.3, .12), 3) * 2,
    'whoosh': lambda: lp(noise(.45, .22), 6) * 3,
    'chime': lambda: np.concatenate([tone(NOTE(72), .18, (1, .3), .15), tone(NOTE(76), .18, (1, .3), .15), tone(NOTE(79), .7, (1, .3), .35)]) * .6,
    'thud': lambda: tone(55, .4, (1, .5), .15) * 1.2,
    'scratch': lambda: scratch(),
    'ding': lambda: tone(1318, .9, (1, .35, .12), .35) * .7,
}

# ------------------------------------------------------------------ ambience per location tag
def amb(tag, dur):
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    if tag in ('campus_quad', 'high_street', 'bus_stop', 'doorstep', 'job_fair', 'student_house_street'):
        out = tag in ('campus_quad', 'student_house_street', 'doorstep')
        y += band(n, 250, 1400) * (0.55 + 0.25 * np.sin(2 * np.pi * 0.17 * t + 1)) * (0.5 if out else 0.8)          # crowd murmur
        if tag in ('high_street', 'bus_stop'): y += lp(rng.standard_normal(n), 140) * 5 * (0.6 + 0.4 * np.sin(2 * np.pi * t / rng.uniform(6, 11))) * 0.5     # traffic
        for c in rng.uniform(0.5, max(1, dur - 0.5), int(dur / 2.2)):                                               # birds
            f0 = rng.uniform(2800, 4200)
            for k in range(int(rng.integers(3, 6))):
                i0 = int((c + k * 0.12) * SR); b = tone(f0 * (1 + .06 * k), .08, (1, .3), .05, .003) * .12
                if i0 + len(b) < n: y[i0:i0 + len(b)] += b * (1 if out else 0.3)
    elif tag == 'hall':
        y += band(n, 120, 700) * 0.35 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.11 * t))
        for c in rng.uniform(1, max(2, dur - 1), int(dur / 6)): i0 = int(c * SR); b = lp(noise(.25, .1), 5) * 0.4; y[i0:i0 + len(b)] += b[:max(0, min(len(b), n - i0))] if i0 < n else 0
    elif tag in ('kitchen', 'cafe'):
        y += tone(50, dur, (1, .4), 1e9) * 0.12 if False else np.sin(2 * np.pi * 50 * t) * 0.07 + np.sin(2 * np.pi * 100 * t) * 0.03
        y += band(n, 300, 1800) * (0.28 if tag == 'cafe' else 0.1)
        for c in rng.uniform(1, max(2, dur - 1), int(dur / 3.5)): i0 = int(c * SR); b = tone(rng.uniform(2200, 3400), .15, (1, .3), .06) * 0.1; y[i0:i0 + len(b)] += b[:max(0, min(len(b), n - i0))] if i0 < n else 0
    elif tag in ('office', 'library'):
        y += np.sin(2 * np.pi * 120 * t) * 0.025 + band(n, 100, 500) * 0.12
        for c in rng.uniform(1, max(2, dur - 1), int(dur / 2.5)): i0 = int(c * SR); b = noise(.02, .008) * 0.5; y[i0:i0 + len(b)] += b[:max(0, min(len(b), n - i0))] if i0 < n else 0
    elif tag == 'night_room':
        y += np.sin(2 * np.pi * 60 * t) * 0.05 + band(n, 80, 300) * 0.1
        for c in np.arange(0.5, dur, 1.0): i0 = int(c * SR); b = noise(.015, .006) * 0.35; y[i0:i0 + len(b)] += b[:max(0, min(len(b), n - i0))] if i0 < n else 0
    else:
        y += band(n, 100, 900) * 0.2
    return (y / (np.abs(y).max() + 1e-9) * 0.5).astype(np.float32)


ambience = np.zeros(N, dtype=np.float32)
for sc in plan['scenes']:
    a = amb(sc['amb'], sc['t1'] - sc['t0'] + 0.8)
    if sc.get('weather') == 'rain': a = a + band(len(a), 2000, 9000).astype(np.float32) * 0.35
    fade = int(0.4 * SR); a[:fade] *= np.linspace(0, 1, fade); a[-fade:] *= np.linspace(1, 0, fade)
    i0 = int(sc['t0'] * SR); a = a[:max(0, N - i0)]; ambience[i0:i0 + len(a)] += a

# ------------------------------------------------------------------ music bed: slow, soft, sparse; mood per scene (default 'major')
B = 60 / 84
PROG = {'major': [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [53, 57, 60]), (43, [55, 59, 62])], 'hope': [(48, [60, 64, 67]), (43, [55, 59, 62]), (45, [57, 60, 64]), (41, [53, 57, 60])], 'minor': [(45, [57, 60, 64]), (41, [53, 57, 60]), (38, [50, 53, 57]), (40, [52, 56, 59])]}
music = np.zeros(N, dtype=np.float32)


def add(buf, t, vol=1.0):
    i = int(t * SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(buf)); music[i:j] += (buf[:j - i] * vol).astype(np.float32)


for sc in plan['scenes']:
    mood = sc.get('mood') or ('minor' if sc.get('tod') == 'night' else 'major'); prog = PROG[mood]; vol = 0.6 if mood == 'minor' else 0.8
    t = sc['t0']; bar = 0
    while t < sc['t1'] - 0.2:
        root, chord = prog[bar % 4]
        add(tone(NOTE(root - 12), B * 3.6, (1, .3), 1.2, .02), t, .35 * vol)                        # soft bass pad
        for k in range(4):
            nt = chord[[0, 2, 1, 2][k] % 3] + (12 if k == 3 else 0)
            add(tone(NOTE(nt), B * 1.2, (1, .4, .15), .5), t + k * B, .3 * vol)                      # one note per beat
        t += 4 * B; bar += 1
music = fit(lp(music, 3), N)

# ------------------------------------------------------------------ voice + ducking
voice = fit(read_wav(plan['voice']), N)
e = np.sqrt(np.convolve(voice ** 2, np.ones(int(0.12 * SR)) / int(0.12 * SR), 'same'))
act = (e > 0.02 * (e.max() + 1e-9) * 5).astype(np.float32)
act = np.convolve(act, np.ones(int(0.5 * SR)) / int(0.5 * SR), 'same')               # hold the duck across short gaps, release over ~0.5 s
act = fit(act, N)
MUSCFG = json.load(open(f'{V}/episode.json')).get('music', {}) if os.path.exists(f'{V}/episode.json') else {}   # optional: {"bed_db": -26, "duck_db": 4}
_dk = 1 - 10 ** (-MUSCFG.get('duck_db', 16) / 20)
duck = 1.0 - _dk * np.clip(act * 1.6, 0, 1)                     # default -16 dB under speech; a quiet always-there bed uses a light duck
sfxbus = np.zeros(N, dtype=np.float32)
AMB_G, MUS_G, SFX_G = 0.08, 0.085, 0.14                           # ambience -6 dB, music -6 dB, sfx -8 dB vs the first version
def soften(b):                                                    # gentle low-pass + 8 ms attack: no hard clicks
    b = fit(lp(b, 5), len(b)); a = int(0.008 * SR); b[:a] *= np.linspace(0, 1, a); return b
for name, tt, v in plan['sfx']:
    f = SFX.get(name)
    if not f: continue
    b = soften(f().astype(np.float32)); i = int(tt * SR)
    if 0 <= i < N: j = min(N, i + len(b)); sfxbus[i:j] += b[:j - i] * v * SFX_G
vrms = float(np.sqrt(np.mean(voice[act > 0.5] ** 2))) if (act > 0.5).any() else float(np.sqrt(np.mean(voice ** 2)))
db = lambda x: 20 * np.log10(max(float(x), 1e-9))
def tone_levels():
    m = np.abs(MUS_G * music * duck).max(); sx = np.abs(sfxbus).max(); a = np.abs(AMB_G * ambience).max()
    return db(m) - db(vrms), db(sx) - db(vrms), db(a) - db(vrms), db(m), db(sx)
mus_rel, sfx_rel, amb_rel, mus_dbfs, sfx_dbfs = tone_levels()
# enforce: music peak >= 18 dB under the voice RMS, sfx peak >= 12 dB under it
if 'bed_db' in MUSCFG:                                             # bed level = music RMS (while speaking) this many dB vs the voice RMS
    _m = MUS_G * music * duck; _sp = act > 0.5; _mr = float(np.sqrt(np.mean(_m[_sp] ** 2))) if _sp.any() else float(np.sqrt(np.mean(_m ** 2)))
    MUS_G *= 10 ** ((MUSCFG['bed_db'] - (db(_mr) - db(vrms))) / 20); mus_rel, sfx_rel, amb_rel, mus_dbfs, sfx_dbfs = tone_levels()
if mus_rel > -18: MUS_G *= 10 ** ((-18 - mus_rel) / 20)
if sfx_rel > -12: sfxbus *= 10 ** ((-12 - sfx_rel) / 20)
mus_rel2, sfx_rel2, amb_rel2, mus_dbfs, sfx_dbfs = tone_levels()
chk = {'voice_rms_dbfs': round(float(db(vrms)), 1), 'music_peak_dbfs': round(float(mus_dbfs), 1), 'music_vs_voice_rms_db': round(float(mus_rel2), 1), 'music_raw_before_cap_db': round(float(mus_rel), 1),
       'sfx_peak_dbfs': round(float(sfx_dbfs), 1), 'sfx_vs_voice_rms_db': round(float(sfx_rel2), 1), 'sfx_raw_before_cap_db': round(float(sfx_rel), 1), 'ambience_vs_voice_rms_db': round(float(amb_rel2), 1),
       'ok': bool(mus_rel2 <= -17.9 and sfx_rel2 <= -11.9)}
json.dump(chk, open(f'{V}/audio/tone_check.json', 'w'), indent=1)
print('TONE CHECK', chk)
mix = voice * 1.0 + AMB_G * ambience + MUS_G * music * duck + sfxbus
pk = np.abs(mix).max()
write_wav(f'{V}/audio/_premix.wav', mix / max(1.0, pk))
# loudness: two-pass loudnorm to -14 LUFS, true peak -1.5
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'{V}/audio/_premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True)
j = json.loads(r.stderr[r.stderr.rindex('{'):])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{V}/audio/_premix.wav', '-af', af, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', f'{V}/audio/mix.wav'], check=True)
os.remove(f'{V}/audio/_premix.wav')
def measure(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rindex('I:'):].split()[1])
for _ in range(2):                                            # short clips: loudnorm can undershoot, so trim to -14 +-0.3
    cur = measure(f'{V}/audio/mix.wav')
    if abs(cur + 14) < 0.3: break
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{V}/audio/mix.wav', '-af', f'volume={-14 - cur:.2f}dB,alimiter=limit=0.89:level=false', '-c:a', 'pcm_s16le', f'{V}/audio/_t.wav'], check=True); os.replace(f'{V}/audio/_t.wav', f'{V}/audio/mix.wav')
print('final loudness', round(measure(f'{V}/audio/mix.wav'), 1), 'LUFS')
print('audio mix', round(DUR, 1), 's, input', j['input_i'], 'LUFS -> -14 LUFS target, sfx', len(plan['sfx']), '->', f'{V}/audio/mix.wav')
