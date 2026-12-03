#!/usr/bin/env python3
"""split_parts.py <final.mp4> <outdir>  -- cut Video A into Part 1 / Part 2 at a scene boundary, add title cards,
write per-part SRT and chapter lists. Free: ffmpeg only. Part 1 has NO start card (hook first); Part 2 has a 2.5 s opener."""
import json, subprocess, sys, os
F, OUT = sys.argv[1], sys.argv[2]; V = os.path.dirname(os.path.dirname(os.path.abspath(F)))
FONT = '/home/user/alfie-video-kit/projects/lineart_engine/engine/assets/Kalam-Bold.ttf'
m = json.load(open(V + '/segs_la/manifest.json')); L = json.load(open(V + '/audio/lines.json'))
CUT = next(s['t0'] for s in m if s['scene'] == 'debt_steps_4_6'); END = m[-1]['t1']
os.makedirs(OUT, exist_ok=True)
def run(*a): subprocess.run(list(a), check=True)
def card(path, dur, l1, l2):
    run('ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'color=c=0xf6f3ea:s=1920x1080:r=24:d={dur}', '-f', 'lavfi', '-i', f'anullsrc=r=48000:cl=stereo',
        '-vf', f"drawtext=fontfile={FONT}:text='{l1}':fontcolor=0x14101c:fontsize=96:x=(w-text_w)/2:y=400,drawtext=fontfile={FONT}:text='{l2}':fontcolor=0xe6853a:fontsize=54:x=(w-text_w)/2:y=560",
        '-t', str(dur), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', path)
def cut(path, a, b):
    run('ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', F, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p',
        '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', path)
def concat(parts, out):
    lst = out + '.txt'; open(lst, 'w').write('\n'.join(f"file '{os.path.abspath(p)}'" for p in parts))
    run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out); os.remove(lst)
ts = lambda t: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round((t%1)*1000))%1000:03d}"
def srt(path, lo, hi, shift):
    rows, n = [], 1
    for l in L:
        if not (lo <= l['start'] < hi): continue
        w = l['text'].split(); k = max(1, round(len(w)/9)); sz = -(-len(w)//k); ch = [' '.join(w[i:i+sz]) for i in range(0, len(w), sz)]; tot = sum(len(c) for c in ch); t = l['start']
        for c in ch:
            d = l['dur']*len(c)/tot; rows.append(f"{n}\n{ts(t-lo+shift)} --> {ts(t-lo+shift+d-0.02)}\n{c}\n"); n += 1; t += d
    open(path, 'w').write('\n'.join(rows)); return n-1
tmp = OUT + '/_tmp'; os.makedirs(tmp, exist_ok=True)
cut(tmp + '/p1.mp4', 0, CUT); cut(tmp + '/p2.mp4', CUT, END)
card(tmp + '/end1.mp4', 4, 'Part 2 is next', 'Steps 4 to 8, court letters, the benefits scam, the survival kit')
card(tmp + '/open2.mp4', 2.5, 'Part 2 of 2', 'Debt collectors: what to do next')
concat([tmp + '/p1.mp4', tmp + '/end1.mp4'], OUT + '/part1_of_2.mp4'); concat([tmp + '/open2.mp4', tmp + '/p2.mp4'], OUT + '/part2_of_2.mp4')
print('part1 cues', srt(OUT + '/part1_of_2.srt', 0, CUT, 0), ' part2 cues', srt(OUT + '/part2_of_2.srt', CUT, END + 1, 2.5))
def chap(scenes, shift, lo):
    return [f"{int((s['t0']-lo+shift)//60):02d}:{int((s['t0']-lo+shift)%60):02d} {s['scene']}" for s in scenes]
json.dump({'cut': CUT, 'part1': chap([s for s in m if s['t0'] < CUT], 0, 0), 'part2': chap([s for s in m if s['t0'] >= CUT], 2.5, CUT)}, open(OUT + '/chapters_raw.json', 'w'), indent=1)
print('cut at', round(CUT, 2), 's; part1 =', round(CUT + 4, 1), 's; part2 =', round(END - CUT + 2.5, 1), 's')
