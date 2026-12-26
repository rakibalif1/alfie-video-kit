# make_srt.py <video_dir> <out.srt>: English captions from episode.json + tl.json (+0.5 s offset used by the 3D pages)
import json, sys
V, out = sys.argv[1], sys.argv[2]; ep = json.load(open(V + '/episode.json'))['lines']; tl = json.load(open(V + '/tl.json'))['lines']
ts = lambda t: f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round((t % 1) * 1000)) % 1000:03d}"
rows, n = [], 1
for l, q in zip(ep, tl):
    w = l['text'].split(); k = max(1, round(len(w) / 9)); sz = -(-len(w) // k); ch = [' '.join(w[i:i + sz]) for i in range(0, len(w), sz)]
    tot = sum(len(c) for c in ch); t = q['start'] + 0.5
    for c in ch: d = q['dur'] * len(c) / tot; rows.append(f"{n}\n{ts(t)} --> {ts(t + d - 0.02)}\n{c}\n"); n += 1; t += d
open(out, 'w').write('\n'.join(rows)); print(out, n - 1, 'cues')
