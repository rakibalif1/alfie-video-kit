# projects/ww/ww1_script.md -> /home/user/ww1video/episode.json (strips [SOURCE]/[CHECK] tags and (F../S../real ...) notes; say text via tools/pron_map.json)
import re, json, sys, os
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
os.environ.setdefault("TTS_ENGINE", os.environ.get("WW_ENGINE", "chatterbox"))  # pron.py picks plain spellings for chatterbox
from pron import say_text
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/ww1video"
MONTH = "November 2026"
NAMES = ["hook", "empires", "spark", "stuck", "india", "khudadad", "letters", "world", "boats", "carriers", "turning", "eleven", "kept", "taranto", "cost", "payoff"]
t = open(HERE + "/ww1_script.md").read(); scene = None; lines = []
for ln in t.splitlines():
    m = re.match(r"^## SCENE (\d+) \[", ln)
    if m: scene = NAMES[int(m.group(1)) - 1]; continue
    m2 = re.match(r"^CUT TO: (\w+)", ln)
    if m2 and scene: scene = m2.group(1); continue
    if ln.startswith("BACKGROUND DETAILS") or ln.startswith("## SELF-REVIEW"): scene = None; continue
    m = re.match(r"^([NKBJMS]) \((\w+)\):\s*(.+)$", ln)
    if m and scene:
        who, emo, txt = m.groups()
        txt = re.sub(r"\s*\[[^\]]*\]", "", txt)
        txt = re.sub(r"\s*\((?:F\d|S\d|real |date:)[^)]*\)", "", txt).strip()
        lines.append({"who": who, "emotion": emo, "text": txt, "scene": scene})
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety"}
def two(n): return ONES[n] if n < 20 else TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
def years(t): return re.sub(r"\b(1[89])(\d\d)\b", lambda m: two(int(m.group(1))) + " " + (two(int(m.group(2))) if int(m.group(2)) >= 10 else "oh " + ONES[int(m.group(2))]), t)
# fixes found by tools/asr_check.py (Nov 29): years read as "nineteen hundred and ...", patrol heard as petrol, name run-together, garbled laugh
FIX_CB = [("at Taranto in Italy", "at Taranto, in Italy"), ("called askari.", "called askaree."), ("\"We were there.\"", "")]
FIX = [("A patrol", "A puh trole"), ("Machine-gunner Khoo dah dad Khan,", "Machine gunner, Khoo dah dad Khan,"), ("Ha! He won!", "Hah! He won!")]
for d in lines:
    s = years(say_text(d["text"]))
    if os.environ.get("WW_ENGINE", "chatterbox") != "kokoro":
        for a, b in FIX_CB: s = s.replace(a, b) if b else s
    if os.environ.get("WW_ENGINE", "chatterbox") == "kokoro":
        for a, b in FIX: s = s.replace(a, b)
    if d["who"] == "J" and d["text"] == "We were there.": s = "Yes. We were there."
    d["say"] = s
voices = {"N": ["bf_isabella", 1.0, "en-gb", -0.4], "K": ["bm_lewis", 1.05, "en-gb"], "B": ["am_puck", 1.08, "en-us"],
          "J": ["hm_psi", 0.95, "en-gb"], "M": ["bm_fable", 0.95, "en-gb"], "S": ["am_adam", 0.98, "en-us"]}
# gentle emotions: pitch shifts within about +-0.4 semitones (owner rule); (speed, semitones, volume, pause after)
emo = {"calm": [1.0, 0, 1, 0.35], "story": [0.96, -0.2, 1, 0.5], "hush": [0.9, -0.4, 0.92, 0.7], "sad": [0.88, -0.4, 0.95, 0.75],
       "cheer": [1.05, 0.3, 1, 0.3], "excited": [1.08, 0.4, 1.03, 0.25], "surprised": [1.04, 0.4, 1, 0.35], "worried": [1.0, 0.2, 1, 0.35],
       "sly": [0.96, -0.2, 1, 0.3], "panic": [1.08, 0.4, 1.05, 0.25], "angry": [1.03, -0.3, 1.05, 0.35]}
P = json.load(open("/home/user/alfie-video-kit/projects/pyramids/episode.json"))
CHECKS = {"hook": "SOURCE: Africa Research Institute (E. Paice) · Univ. of London SAS", "empires": "SOURCE: Hansard, 26 Aug 1914 · National Army Museum",
  "spark": "SOURCE: National Army Museum · UK National Archives", "stuck": "SOURCE: National Army Museum", "india": "SOURCE: Western Front Association · National Army Museum",
  "khudadad": "SOURCE: GOV.UK (FCDO) · VC citation", "letters": "SOURCE: Brighton & Hove Museums · Omissi, Indian Voices of the Great War", "world": "SOURCE: NAM · Gurkha Museum · Banglapedia",
  "boats": "SOURCE: Naval Historical Society of Australia", "carriers": "SOURCE: Hodges, J. African History (1978) · NAM", "turning": "SOURCE: US National Archives · NAM",
  "eleven": "SOURCE: NAM · US National Archives", "kept": "SOURCE: Western Front Association · NAM · CWGC", "taranto": "SOURCE: NAM · West India Committee",
  "cost": "SOURCE: USHMM · NAM · UK National Archives", "payoff": "Witnesses are fictional composites; all facts are sourced in the description"}
CBEMO = {"surprised": [0.6, 0.4, 1.0, 0.4], "cheer": [0.6, 0.35, 1.0, 0.5], "excited": [0.65, 0.35, 1.03, 0.45], "sad": [0.35, 0.4, 0.9, 0.85], "angry": [0.65, 0.35, 1.05, 0.5], "panic": [0.7, 0.35, 1.05, 0.45]}  # gentler than the tool defaults
ep = {"title": "World War 1, Simplified: The First Shots Weren't Fired in Europe", "series": "SIMPLIFIED HISTORY", "format": "landscape", "badge": False,
      "voices": voices, "emo": emo, "pace": P["pace"], "chain": P["chain"], "month": MONTH, "checks": CHECKS,
      "next": "Next: World War 2, the war that refused to end",
      "cbemo": CBEMO, "lnames": {"B": "BEN", "J": "JASWANT", "M": "KAMAU", "S": "SAMUEL", "K": "KIRAN"}, "lcols": {"B": "#ff7b00", "J": "#b5651d", "M": "#2d6a4f", "S": "#1b4965", "K": "#2a9d8f"}, "keymap": {"K": "kiran", "B": "chidi", "J": "jaswant", "M": "kamau", "S": "samuel"}, "names": {"chidi": "BEN"}, "lines": lines}
os.makedirs(OUT, exist_ok=True); json.dump(ep, open(OUT + "/episode.json", "w"), indent=1, ensure_ascii=False)
from collections import Counter
print(len(lines), "lines;", dict(Counter(l["scene"] for l in lines)), Counter(l["who"] for l in lines))
