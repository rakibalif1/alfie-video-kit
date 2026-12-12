# mkep_ww2.py <1|2>: projects/ww/ww2_part<N>_script.md -> /home/user/ww2p<N>video/episode.json (Chatterbox voice; tags stripped; plain spellings for Chatterbox)
import re, json, sys, os
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
os.environ.setdefault("TTS_ENGINE", "chatterbox")
from pron import say_text
PART = sys.argv[1] if len(sys.argv) > 1 else "1"
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = f"/home/user/ww2p{PART}video"
src = open(f"{HERE}/ww2_part{PART}_script.md").read()
# scene names from the heading titles: slug of the [..] text, made unique
lines, scene, names = [], None, []
def slug(t): return re.sub(r"[^a-z0-9]+", "_", t.lower()).strip("_")[:24]
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety"}
def two(n): return ONES[n] if n < 20 else TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
def years(t): return re.sub(r"\b(1[89]|20)(\d\d)\b", lambda m: (("two thousand " + (two(int(m.group(2))) if int(m.group(2)) else "")).strip() if m.group(1) == "20" and int(m.group(2)) < 10 else two(int(m.group(1))) + " " + (two(int(m.group(2))) if int(m.group(2)) >= 10 else "oh " + ONES[int(m.group(2))])), t)
for ln in src.splitlines():
    m = re.match(r"^## SCENE (\d+) \[([^\]]*)\]", ln)
    if m:
        n = f"s{int(m.group(1)):02d}_{slug(m.group(2))}"; names.append(n); scene = n; continue
    m2 = re.match(r"^CUT TO: (\w+)", ln)
    if m2 and scene: scene = f"{names[-1]}_{m2.group(1)}"[:40]; continue
    if ln.startswith("BACKGROUND DETAILS") or ln.startswith("## SELF-REVIEW") or ln.startswith("---"):
        if ln.startswith("## SELF") : scene = None
        continue
    mp = re.match(r"^\{(\d+(?:\.\d+)?)\}\s*$", ln.strip())
    if mp and lines: lines[-1]["pause"] = round(lines[-1].get("pause", 0) + float(mp.group(1)), 2); continue   # {1.2} = breath of silence after the previous line
    m = re.match(r"^([A-Z]) \((\w+)\):\s*(.+)$", ln)
    if m and scene:
        who, emo, txt = m.groups()
        txt = re.sub(r"\s*\[[^\]]*\]", "", txt); txt = re.sub(r"\s*\((?:[A-Z]{1,2} ?F?\d|S\d|E |G |real |date:|CONFIRMED|DISPUTED|one source)[^)]*\)", "", txt).strip()
        txt = re.sub(r"\s*\([^()]*\)\s*$", "", txt).strip()   # drop any trailing script note in (...) so it is never voiced
        if txt: lines.append({"who": who, "emotion": emo, "text": txt, "scene": scene})
for d in lines: d["say"] = years(say_text(d["text"]))
# voices: Chatterbox narrator = default; others clone a Kokoro reference (accents where Kokoro has one)
voices = {"N": ["bf_isabella", 1.0, "en-gb"], "K": ["bm_lewis", 1.05, "en-gb"], "B": ["am_puck", 1.08, "en-us"],
          "W": ["am_onyx", 0.95, "en-us"], "G": ["bf_emma", 0.97, "en-gb"],                 # Kwame (composite), Mrs Le Page (composite)
          "C": ["bm_george", 0.92, "en-gb"], "X": ["bm_daniel", 0.95, "en-gb"], "Z": ["am_eric", 0.92, "en-us"], "D": ["bm_fable", 0.95, "en-gb"],
          "T": ["zm_yunxi", 0.9, "en-us"], "Y": ["jm_kumo", 0.92, "en-us"], "O": ["jm_kumo", 0.88, "en-us"], "U": ["bm_daniel", 1.0, "en-gb"]}
CBEMO = {"surprised": [0.6, 0.4, 1.0, 0.4], "cheer": [0.6, 0.35, 1.0, 0.5], "excited": [0.65, 0.35, 1.03, 0.45], "sad": [0.42, 0.4, 0.9, 0.95],
         "hush": [0.38, 0.4, 0.88, 0.9], "worried": [0.55, 0.4, 1.0, 0.55], "story": [0.48, 0.45, 1.0, 0.65], "angry": [0.65, 0.35, 1.05, 0.5]}
P = json.load(open("/home/user/alfie-video-kit/projects/pyramids/episode.json"))
ep = {"title": f"World War 2, Simplified: The War That Refused to End (Part {PART})", "series": "SIMPLIFIED HISTORY", "format": "landscape", "badge": False,
      "voices": voices, "cbemo": CBEMO, "pace": P["pace"], "chain": P["chain"], "month": "December 2026", "checks": {},
      "next": "Next: Part 2, the war that refused to end" if PART == "1" else "Thanks for watching. Where does your family's story begin?",
      "lnames": {"B": "BEN", "K": "KIRAN", "W": "KWAME", "G": "MRS LE PAGE", "C": "CHURCHILL", "X": "HITLER", "Z": "STALIN", "D": "JODL", "T": "NAKAMURA", "Y": "YOKOI", "O": "ONODA", "U": "ULRIC CROSS"},
      "keymap": {"K": "kiran", "B": "ben", "W": "kwame", "G": "lepage", "C": "churchill", "X": "hitler", "Z": "stalin", "D": "jodl", "T": "nakamura", "Y": "yokoi", "O": "onoda", "U": "ulric_cross"},
      "scenes": names, "lines": lines}
os.makedirs(OUT, exist_ok=True); json.dump(ep, open(OUT + "/episode.json", "w"), indent=1, ensure_ascii=False)
from collections import Counter
print(len(lines), "lines;", Counter(l["who"] for l in lines)); print(dict(Counter(l["scene"] for l in lines)))
