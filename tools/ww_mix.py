#!/usr/bin/env python3
"""Mix WW1 bed: music (ducked under narration) + nature ambience + sfx -> assets/music_full.wav (24 kHz mono).
Run: /tmp/alfie-test/venv/bin/python tools/ww_mix.py [--regen]   (--regen re-renders bgm.wav and sfx_bed.wav first)
Render pages mix  vo*1.0 + music*0.5  (render3d_scene.js), so the bed is built 2x hotter than wanted; final loudnorm -16 follows.
Tune with env: MUS (music gain, default 0.5 = -6 dB vs the Dec 1 mix) AMB (0.5) SFX (1.0) THR (sidechain threshold 0.02) RATIO (9)."""
import os, subprocess, sys, json
import numpy as np, soundfile as sf
V = os.environ.get('WWV', '/home/user/ww1video'); A = V + '/assets'; HERE = os.path.dirname(os.path.abspath(__file__))
PY = sys.executable
if '--regen' in sys.argv or not os.path.exists(A + '/bgm.wav'):
    subprocess.run([PY, HERE + '/ww_bgm.py', 'cues'], check=True); subprocess.run([PY, HERE + '/ww_bgm.py', 'music'], check=True); subprocess.run([PY, HERE + '/ww_bgm.py', 'sfx'], check=True)
g = lambda k, d: os.environ.get(k, d)
if g('BURST', '1') == '1':   # music in bursts: shape bgm.wav with the plan from ww_burst.py (silence between bursts, ambience + sfx stay)
    subprocess.run([PY, HERE + '/ww_burst.py', V], check=True)
    bg0, sr0 = sf.read(A + '/bgm.wav'); env = np.zeros(len(bg0), np.float32); tt = np.arange(len(bg0)) / sr0
    for a, b, gn, fi, fo, _ in json.load(open(V + '/music_plan.json')):
        e = np.clip(np.minimum((tt - a) / fi, (b - tt) / fo), 0, 1); env = np.maximum(env, gn * (e * e * (3 - 2 * e)))   # smoothstep fades
    sf.write(A + '/bgm_burst.wav', (bg0 * env).astype(np.float32), sr0); MUSIC = '/bgm_burst.wav'
else: MUSIC = '/bgm.wav'
MUS, AMB, SFXG, THR, RATIO = g('MUS', '0.5'), g('AMB', '0.5'), g('SFX', '1.0'), g('THR', '0.015'), g('RATIO', '7')
HOT = 2.0  # compensates render volume 0.5
fc = (f"[0:a]volume={MUS}[m];"
      f"[m][2:a]sidechaincompress=threshold={THR}:ratio={RATIO}:attack=20:release=400:makeup=1:knee=2[md];"
      f"[1:a]volume={AMB}[am];[3:a]volume={SFXG}[sx];"
      f"[md][am][sx]amix=inputs=3:normalize=0:duration=first,volume={HOT},alimiter=limit=0.95:level=disabled[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A + MUSIC, '-i', A + '/amb_nature.wav', '-i', A + '/vo.wav', '-i', A + '/sfx_bed.wav', '-filter_complex', fc, '-map', '[o]', '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', A + '/music_full.wav'], check=True)
# measure: music-only vs voice level while speaking / in gaps
vo, sr = sf.read(A + '/vo.wav'); mf, _ = sf.read(A + '/music_full.wav'); bg, _ = sf.read(A + '/bgm.wav'); n = min(len(vo), len(mf), len(bg))
w = sr // 20; k = n // w; ve = np.sqrt((vo[:k * w].reshape(k, w) ** 2).mean(1)); me = np.sqrt(((mf[:k * w] * 0.5).reshape(k, w) ** 2).mean(1))
sp = ve > 0.02; gp = ve < 0.003; db = lambda x: 20 * np.log10(np.mean(x ** 2) ** 0.5 + 1e-9)
print(f'speech frames {sp.mean():.0%}; voice RMS while speaking {db(ve[sp]):.1f} dBFS; bed(x0.5) while speaking {db(me[sp]):.1f} -> {db(me[sp]) - db(ve[sp]):+.1f} dB vs voice; bed(x0.5) in gaps {db(me[gp]) if gp.any() else float("nan"):.1f} dBFS')
mix = vo[:n] + 0.5 * mf[:n]; sf.write('/tmp/ww_mixcheck.wav', mix, sr)
r = subprocess.run(['ffmpeg', '-i', '/tmp/ww_mixcheck.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(('I:', 'Peak:'))][-2:])
r = subprocess.run(['ffmpeg', '-i', A + '/music_full.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('bed alone', [l.strip() for l in r.splitlines() if l.strip().startswith('I:')][-1:])
