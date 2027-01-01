# Transcribe each voice line (by lines.json timing) with faster-whisper and list words that differ from the script
import json, re, numpy as np, soundfile as sf, subprocess, difflib, sys
from faster_whisper import WhisperModel
V = sys.argv[1]; lines = json.load(open(V + '/audio/lines.json')); ep = json.load(open(V + '/episode.json'))['lines']
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V + '/audio/vo.wav', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.float32); m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
norm = lambda s: re.sub(r"[^a-z0-9£ ]", " ", s.lower().replace('-', ' ')).split()
out = []
for L in lines:
    s = a[int(L['start'] * 16000): int((L['start'] + L['dur'] + 0.15) * 16000)]
    segs, _ = m.transcribe(s, language='en', beam_size=3, vad_filter=False); heard = ' '.join(x.text for x in segs)
    want, got = norm(ep[L['i']]['text']), norm(heard); r = difflib.SequenceMatcher(None, want, got)
    bad = [(' '.join(want[i1:i2]), ' '.join(got[j1:j2])) for op, i1, i2, j1, j2 in r.get_opcodes() if op != 'equal']
    if bad: out.append({'i': L['i'], 'who': L['who'], 'text': ep[L['i']]['text'], 'heard': heard.strip(), 'diff': bad})
json.dump(out, open(V + '/asr_diff.json', 'w'), indent=1); print('lines with differences:', len(out), 'of', len(lines))
