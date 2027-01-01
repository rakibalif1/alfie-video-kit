# Chatterbox (resemble-ai/chatterbox, MIT) voice tool. Same CLI and outputs as drama_voice.py:
# run in an episode folder holding episode.json; writes audio/vo.wav (44.1 kHz mono) and audio/lines.json [{i,who,text,start,dur}].
# Run with the Chatterbox venv:  ~/.alfie/cbvenv/bin/python /path/to/tools/chatterbox_voice.py   (install: tools/install_chatterbox.sh)
# CPU only, ~5x real time, ~7 GB RAM. Resumable: every line is cached in audio/cache, so a killed run just continues.
# Narrator (who == ep.get("narrator","N")) uses the default Chatterbox voice. Other speakers clone a ~9 s reference clip made once
# with that speaker's Kokoro voice (ep["voices"]) into audio/refs/<letter>.wav. ep["cbvoices"] = {letter: "path.wav" | "default"} overrides.
# ep["cbemo"] = {emotion: [exaggeration, cfg_weight, gain, gap_after]} overrides/adds emotion presets (ep["emo"] gain/gap also honoured).
import json, os, re, subprocess, sys, hashlib, time
os.environ.setdefault("HF_HUB_ENABLE_HF_TRANSFER", "0")
os.environ.setdefault("TTS_ENGINE", "chatterbox")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pron import say_text
import numpy as np, soundfile as sf
TOOL_V = "cb1"
ep = json.load(open("episode.json")); VOICES = ep.get("voices", {}); CBV = ep.get("cbvoices", {}); NARR = ep.get("narrator", "N")
# exaggeration, cfg_weight, gain, gap-after (seconds)
EMO = {"calm": (0.40, 0.5, 1.0, 0.55), "story": (0.40, 0.5, 1.0, 0.65), "hush": (0.35, 0.4, 0.88, 0.80), "dread": (0.35, 0.4, 0.9, 1.00),
       "ghostly": (0.35, 0.4, 0.9, 1.20), "sad": (0.35, 0.4, 0.9, 0.85), "old": (0.40, 0.45, 1.0, 0.65), "worried": (0.55, 0.4, 1.0, 0.55),
       "sly": (0.50, 0.4, 1.0, 0.55), "cheer": (0.70, 0.3, 1.0, 0.55), "excited": (0.80, 0.3, 1.05, 0.5), "angry": (0.80, 0.3, 1.1, 0.6),
       "panic": (0.90, 0.3, 1.1, 0.5)}
for k_, v_ in ep.get("emo", {}).items():
    b = EMO.get(k_, EMO["calm"]); EMO[k_] = (b[0], b[1], v_[2], v_[3])
EMO.update({k_: tuple(v_) for k_, v_ in ep.get("cbemo", {}).items()})
ECHO = {"ghostly"}
PACE = {"scene_lead": 1.1, "short_gap": 0.55, "short_lead": 0.35, "q_gap": 0.25, "ell_gap": 0.3}; PACE.update(ep.get("pace", {}))
PUNCT = {",": 0.30, ";": 0.50, ":": 0.50, "—": 0.50, "-": 0.40, "...": 0.80, "…": 0.80}
SR = 24000; MAXC = 200
KOKORO_PY = os.environ.get("KOKORO_PY", "/tmp/alfie-test/venv/bin/python")
MODELS = os.environ.get("KOKORO_MODELS", "/tmp/alfie-test/models")
REF_TEXT = ("The old house stood at the end of the lane, and nobody remembered who had built it. "
            "Every evening the light faded slowly, and the garden grew quiet. I walked up to the door and waited.")

def fx(s, echo):
    if echo:
        p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "aecho=0.8:0.6:90|180:0.35|0.2", "-f", "f32le", "-"], input=s.astype(np.float32).tobytes(), capture_output=True)
        if p.returncode == 0 and p.stdout: s = np.frombuffer(p.stdout, dtype=np.float32)
    return s

def trim(s):
    idx = np.where(np.abs(s) > 0.008)[0]
    return s[max(0, idx[0] - 300): idx[-1] + 900] if len(idx) else s

def split_long(ph):
    """Keep every synthesis input under MAXC characters: split at sentence ends, then commas, then spaces."""
    if len(ph) <= MAXC: return [ph]
    out, cur = [], ""
    for p in re.split(r"(?<=[.!?])\s+", ph):
        if cur and len(cur) + len(p) + 1 > MAXC: out.append(cur); cur = ""
        cur = (cur + " " + p).strip()
        while len(cur) > MAXC:
            cut = max(cur.rfind(",", 0, MAXC), cur.rfind(" ", 0, MAXC)); cut = cut if cut > 0 else MAXC
            out.append(cur[:cut + 1].strip()); cur = cur[cut + 1:].strip()
    if cur: out.append(cur)
    return out

def clauses(text):
    """Same phrase splitting as drama_voice.py. Returns [(phrase, pause_after)]."""
    parts = re.findall(r"[^,;:—…]+(?:\.\.\.|[,;:—…])?\s*", text) or [text]
    out, cur = [], ""
    for p in parts:
        cur += p
        end = next((m for m in ("...", "…", ";", ":", "—", ",") if cur.rstrip().endswith(m)), None)
        words = len(cur.split())
        if end in ("...", "…", ";", ":", "—") or (end == "," and words >= 6):
            out.append((cur.strip(), PUNCT[end])); cur = ""
    if cur.strip(): out.append((cur.strip(), 0.0))
    return out

def ref_for(who):
    """Reference wav path for a speaker, or None for the default Chatterbox voice."""
    o = CBV.get(who)
    if o == "default" or (o is None and who == NARR): return None
    if o: return o
    path = "audio/refs/%s.wav" % who
    if not os.path.exists(path):
        v = VOICES[who]; os.makedirs("audio/refs", exist_ok=True)
        code = ("import sys,os,tempfile,shutil,soundfile as sf,espeakng_loader\nfrom kokoro_onnx import Kokoro, EspeakConfig\n"
                "d=espeakng_loader.get_data_path()\n"
                "if len(d)>100:\n s=os.path.join(tempfile.gettempdir(),'kokoro-espeak-ng-data')\n"
                " if not os.path.exists(os.path.join(s,'phontab')): shutil.rmtree(s,ignore_errors=True); shutil.copytree(d,s)\n d=s\n"
                "k=Kokoro(sys.argv[1]+'/kokoro-v1.0.onnx',sys.argv[1]+'/voices-v1.0.bin',espeak_config=EspeakConfig(lib_path=espeakng_loader.get_library_path(),data_path=d))\n"
                "a,sr=k.create(sys.argv[2],voice=sys.argv[3],speed=float(sys.argv[4]),lang=sys.argv[5]); sf.write(sys.argv[6],a,sr)\n")
        subprocess.run([KOKORO_PY, "-c", code, MODELS, REF_TEXT, v[0], str(v[1]), v[2] if len(v) > 2 else "en-gb", path], check=True)
        print("made reference", path, flush=True)
    return path

M, CONDS = None, {}
def synth(ph, who, exag, cfg, seed):
    global M
    import torch
    if M is None:
        torch.set_num_threads(int(os.environ.get("TTS_THREADS", 0)) or os.cpu_count() or 4)
        from chatterbox.tts import ChatterboxTTS
        M = ChatterboxTTS.from_pretrained(device="cpu")
    if "" not in CONDS: CONDS[""] = M.conds           # built-in default voice
    if who not in CONDS:
        r = ref_for(who)
        if r: M.prepare_conditionals(r, exaggeration=exag); CONDS[who] = M.conds
        else: CONDS[who] = CONDS[""]
    M.conds = CONDS[who]
    torch.manual_seed(seed)
    w = M.generate(ph, exaggeration=exag, cfg_weight=cfg)
    return w.squeeze().cpu().numpy().astype(np.float32)

GS = float(os.environ.get("GAPSCALE", "1.0"))
os.makedirs("audio/cache", exist_ok=True)
lines = ep["lines"]; wav, meta, t, prev_scene = [], [], 0.0, None
for i, l in enumerate(lines):
    who, emo, text = l["who"], l.get("emotion") or "calm", l["text"]
    e = EMO.get(emo, EMO["calm"]); words = len(text.split()); speak = say_text(l.get("say", text))
    r = ref_for(who); rh = hashlib.md5(open(r, "rb").read()).hexdigest()[:8] if r else "default"
    h = hashlib.md5(repr((TOOL_V, speak, who, rh, emo, e[:3], emo in ECHO)).encode()).hexdigest()
    ck = "audio/cache/cb_%d_%s.npy" % (i, h[:8]); seed = int(h[8:16], 16) % (2 ** 31)
    if os.path.exists(ck): s = np.load(ck)
    else:
        segs = []; t0 = time.time()
        for ph, pause in clauses(speak):
            subs = split_long(ph)
            for j, sub in enumerate(subs):
                segs.append(trim(synth(sub, who, e[0], e[1], seed + len(segs))))
                segs.append(np.zeros(int((pause if j == len(subs) - 1 else 0.25) * GS * SR), dtype=np.float32))
        s = np.concatenate(segs[:-1]) if len(segs) > 1 else segs[0]
        s = np.clip(fx(s, emo in ECHO) * e[2], -1, 1); np.save(ck, s)
        print('line %d synth %.1fs audio %.1fs rtf %.1f' % (i, time.time() - t0, len(s) / SR, (time.time() - t0) / max(len(s) / SR, 0.1)), file=sys.stderr, flush=True)
    gap = e[3] + (PACE["q_gap"] if text.rstrip().endswith("?") else 0) + (PACE["short_gap"] if words <= 6 else 0) + (PACE["ell_gap"] if text.rstrip().endswith("...") else 0)
    gap = (gap + float(l.get("pause", 0))) * GS
    lead = 0.0
    if l["scene"] != prev_scene and i: lead += PACE["scene_lead"]
    if words <= 6 and i and lines[i - 1]["scene"] == l["scene"]: lead += PACE["short_lead"]
    lead *= GS
    if lead: wav.append(np.zeros(int(lead * SR), dtype=np.float32)); t += lead
    meta.append({"i": i, "who": who, "text": text, "start": round(t, 3), "dur": round(len(s) / SR, 3)})
    wav += [s, np.zeros(int(gap * SR), dtype=np.float32)]; t += len(s) / SR + gap; prev_scene = l["scene"]
    print(i, round(t, 1), flush=True)
raw = np.concatenate(wav); os.makedirs("audio", exist_ok=True)
sf.write("audio/_raw.wav", raw, SR)
CHAIN0 = "highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.2:g=1.8,deesser=i=0.35,acompressor=threshold=-22dB:ratio=3:attack=15:release=250:makeup=4,aecho=0.9:0.55:38|85:0.10|0.06,alimiter=limit=0.95"
CHAIN = ep.get("chain", CHAIN0)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "audio/_raw.wav", "-af", CHAIN, "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", "audio/vo.wav"], check=True)
os.remove("audio/_raw.wav")
json.dump(meta, open("audio/lines.json", "w"), indent=1)
print(len(meta), "lines", round(t, 1), "s")
