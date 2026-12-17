#!/usr/bin/env python3
"""STEP 2 (timing). usage: /home/user/illus2-job/venv/bin/python timing.py <video_dir>
Reads  V/episode.json, V/audio/vo.wav, V/audio/lines.json (from tools/chatterbox_voice.py)
Writes V/words.json  real word times per line, aligned to the episode TEXT (faster-whisper small.en, float32 16 kHz array)
       V/lip.json    Rhubarb mouth cues per line (tools/lipsync.py; falls back to amplitude cues if Rhubarb is missing)
Alignment: whisper words are normalised (digits -> words, pound sign -> 'pounds'), matched to the spoken `say` tokens with a
fuzzy Needleman-Wunsch, then mapped 1:1 (or fuzzily) onto the display tokens of `text`; unmatched tokens are interpolated."""
import json, os, re, subprocess, sys, difflib
import numpy as np

V = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
TOOLS = os.path.join(HERE, '..', '..', 'tools')
ep = json.load(open(f'{V}/episode.json')); lines = json.load(open(f'{V}/audio/lines.json'))
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()


def n2w(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (n2w(n % 100) if n % 100 else [])
    if n < 1000000: return n2w(n // 1000) + ['thousand'] + (n2w(n % 1000) if n % 1000 else [])
    return [str(n)]


def norm_tokens(w):
    """heard/spoken word -> list of normalised tokens"""
    w = w.lower().replace('’', "'")
    out = []
    m = re.match(r'^([£$€])?([0-9][0-9,]*)(\.[0-9]+)?(%|p|k|st|nd|rd|th)?$', w.strip('.,!?;:"()'))
    if m:
        n = int(m.group(2).replace(',', ''))
        out += n2w(n)
        if m.group(1) == '£': out.append('pounds')
        if m.group(4) == '%': out.append('percent')
        return out
    w = re.sub(r"[^a-z0-9' ]", '', w)
    return [w] if w else []


def sim(a, b):
    if a == b: return 1.0
    return difflib.SequenceMatcher(None, a, b).ratio()


def align(A, B, thr=0.6):
    """Needleman-Wunsch over token lists; returns list of (i, j) matches"""
    n, m = len(A), len(B); S = np.zeros((n + 1, m + 1)); P = np.zeros((n + 1, m + 1), dtype=int)
    for i in range(1, n + 1): S[i, 0] = -0.4 * i; P[i, 0] = 1
    for j in range(1, m + 1): S[0, j] = -0.4 * j; P[0, j] = 2
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            s = sim(A[i - 1], B[j - 1]); sc = (s * 2 - 0.8) if s >= thr else -1.0
            c = [S[i - 1, j - 1] + sc, S[i - 1, j] - 0.4, S[i, j - 1] - 0.4]; k = int(np.argmax(c)); S[i, j] = c[k]; P[i, j] = k
    out = []; i, j = n, m
    while i > 0 or j > 0:
        k = P[i, j] if i > 0 and j > 0 else (1 if i > 0 else 2)
        if k == 0:
            if sim(A[i - 1], B[j - 1]) >= thr: out.append((i - 1, j - 1))
            i -= 1; j -= 1
        elif k == 1: i -= 1
        else: j -= 1
    return out[::-1]


def interp(times, lo, hi):
    """times: list of (t0,t1) or None; fill gaps proportionally between known neighbours"""
    n = len(times); res = list(times)
    i = 0
    while i < n:
        if res[i] is not None: i += 1; continue
        j = i
        while j < n and res[j] is None: j += 1
        a = res[i - 1][1] if i > 0 else lo; b = res[j][0] if j < n else hi
        if b < a: b = a + 0.05 * (j - i)
        step = (b - a) / (j - i)
        for k in range(i, j): res[k] = (a + step * (k - i), a + step * (k - i + 1))
        i = j
    return res


def run_whisper():
    from faster_whisper import WhisperModel
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{V}/audio/vo.wav', '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32).copy()
    model = WhisperModel('small.en', device='cpu', compute_type='int8')
    heard = []
    for L in lines:
        s0 = max(0.0, L['start'] - 0.12); s1 = L['start'] + L['dur'] + 0.18
        seg = audio[int(s0 * 16000): int(s1 * 16000)]
        segs, _ = model.transcribe(seg, language='en', word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False)
        ws = []
        for sg in segs:
            for w in (sg.words or []): ws.append((w.word.strip(), s0 + w.start, s0 + w.end))
        heard.append(ws)
    return heard


def main():
    heard = run_whisper()
    out = []
    for L, ws in zip(lines, heard):
        e = ep['lines'][L['i']]; say = e.get('say') or e['text']
        text_tok = e['text'].split(); say_tok = say.split()
        lo, hi = L['start'], L['start'] + L['dur']
        # heard words -> normalised tokens with times (a heard '£900' gives 3 tokens sharing the span)
        H, Ht = [], []
        for w, a, b in ws:
            toks = norm_tokens(w)
            for k, tk in enumerate(toks):
                d = (b - a) / max(1, len(toks)); H.append(tk); Ht.append((a + d * k, a + d * (k + 1)))
        # spoken (say) tokens -> normalised tokens, remembering which say word each came from
        S, Sw = [], []
        for i, w in enumerate(say_tok):
            for tk in norm_tokens(w): S.append(tk); Sw.append(i)
        mt = {}
        for i, j in align(S, H): mt.setdefault(Sw[i], []).append(Ht[j])
        sayT = [(min(a for a, _ in mt[i]), max(b for _, b in mt[i])) if i in mt else None for i in range(len(say_tok))]
        matched = sum(1 for x in sayT if x is not None)
        sayT = interp(sayT, lo, hi)
        # say tokens -> display tokens
        if len(say_tok) == len(text_tok): disp = sayT
        else:
            A = [norm_tokens(w)[0] if norm_tokens(w) else '' for w in text_tok]; B = [norm_tokens(w)[0] if norm_tokens(w) else '' for w in say_tok]
            mm = dict(align(A, B)); disp = interp([sayT[mm[i]] if i in mm else None for i in range(len(text_tok))], lo, hi)
        words = [{'w': w, 't0': round(max(lo, a), 3), 't1': round(min(hi + 0.1, max(b, a + 0.04)), 3), 'ti': i} for i, (w, (a, b)) in enumerate(zip(text_tok, disp))]
        for i in range(len(words) - 1):                       # keep monotonic, no overlaps
            if words[i]['t1'] > words[i + 1]['t0']: words[i]['t1'] = words[i + 1]['t0']
        out.append({'i': L['i'], 'who': L['who'], 'start': L['start'], 'end': round(words[-1]['t1'] if words else hi, 3), 'dur': L['dur'], 'words': words, 'matched': f'{matched}/{len(say_tok)}', 'heard': ' '.join(w for w, _, _ in ws)})
        print(L['i'], f'matched {matched}/{len(say_tok)}', '|', ' '.join(w for w, _, _ in ws))
    json.dump({'tool': 'faster-whisper small.en', 'lines': out}, open(f'{V}/words.json', 'w'), indent=1)
    # Rhubarb mouth cues (needs `say` text in the lines file)
    merged = [{**L, 'say': ep['lines'][L['i']].get('say') or ep['lines'][L['i']]['text']} for L in lines]
    json.dump({'lines': merged}, open(f'{V}/audio/_lines_say.json', 'w'))
    subprocess.run([sys.executable, os.path.join(TOOLS, 'lipsync.py'), f'{V}/audio/vo.wav', f'{V}/audio/_lines_say.json', f'{V}/lip.json'], check=True)
    print('wrote words.json and lip.json')


main()
