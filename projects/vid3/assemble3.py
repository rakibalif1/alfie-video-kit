import json, subprocess, sys
V, name = sys.argv[1], sys.argv[2]; d = 0.35
man = json.load(open(f'{V}/segs3/manifest.json')); files = [f"{V}/segs3/{m['scene']}/out.mp4" for m in man]
dur = [float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout) for f in files]
args = []; [args.extend(['-i', f]) for f in files]
vf, af, cum = [], [], 0.0
for i in range(1, len(files)):
    cum += dur[i - 1] - (d if i > 1 else 0); off = cum - d if i == 1 else cum - d
    vi = '[0:v]' if i == 1 else f'[v{i-1}]'; ai = '[0:a]' if i == 1 else f'[a{i-1}]'
    off = sum(dur[:i]) - i * d
    vf.append(f'{vi}[{i}:v]xfade=transition=fade:duration={d}:offset={off:.3f}[v{i}]'); af.append(f'{ai}[{i}:a]acrossfade=d={d}[a{i}]')
n = len(files) - 1
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + args + ['-filter_complex', ';'.join(vf + af), '-map', f'[v{n}]', '-map', f'[a{n}]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', f'{V}/out/{name}'], check=True)
print('assembled', name)
