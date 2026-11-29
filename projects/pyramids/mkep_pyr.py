# /home/user/pyramids/script.md -> /home/user/pyramidsvideo/episode.json. Strips [SOURCE: ...] and [CHECK] tags.
import re, json, sys
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
from pron import say_text
MONTH = "November 2026"
NAMES = ["hook", "basics", "quarry", "sledges", "boats", "papyri", "lifting", "town", "tombs", "finds_in", "finds_out", "scoreboard"]
t = open('/home/user/pyramids/script.md').read()
cap = [("U.K.", "UK")]
say = [("Akhet-Khufu", "Ah khet Koo foo"), ("Khnum-Khufu", "Kuh noom Koo foo"), ("Khufu", "Koo foo"), ("Giza", "Gee zuh"), ("Tura", "Toor uh"),
       ("Aswan", "As wahn"), ("Merer", "Meh rer"), ("Wadi al-Jarf", "Wah dee al Jarf"), ("Djoser", "Joe ser"), ("Hatnub", "Hat noob"),
       ("Sphinx", "Sfinks"), ("Kiran", "Kih rahn"), ("Chidi", "Chee dee"), ("Tallet", "Tah lay"), ("Pierre", "Pee air"), ("Ankhhaf", "Ankh haff"),
       ("Hawass", "Hah wass"), ("Herodotus", "Heh rod uh tus"), ("Menkaure", "Men kow ray"), ("Khnum", "Kuh noom"), ("muons", "mew onz"),
       ("dolerite", "doll uh rite"), ("BCE", "B C E"), ("Nile", "Nile"), ("pharaoh", "fair oh"), ("Pharaoh", "Fair oh"), ("papyri", "pa pie rye"),
       ("papyrus", "pa pie russ"), ("equinox", "ee kwih nocks"), ("sarcophagus", "sar koff uh gus"), ("alabaster", "al uh bas ter"),
       ("Tum", "Tum")]
scene = None; lines = []
for ln in t.splitlines():
    m = re.match(r'^## SCENE (\d+) \[[^\]]*\]', ln)
    if m: scene = NAMES[int(m.group(1)) - 1]; continue
    if scene and ln.startswith('BACKGROUND GAGS'): scene = None; continue
    m = re.match(r'^([NKCMB]) \((\w+)\):\s*(.+)$', ln)
    if m and scene:
        who, emo, txt = m.groups()
        txt = re.sub(r'\s*\[SOURCE:[^\]]*\]', '', txt); txt = re.sub(r'\s*\[CHECK\]', '', txt).strip().replace('{{MONTH_YEAR}}', MONTH)
        lines.append({"who": who, "emotion": emo, "text": txt, "scene": scene})
for d in lines:
    c = d["text"]; s = say_text(c)
    for a, b in cap: c = c.replace(a, b)
    for a, b in say: s = s.replace(a, b)
    d["text"] = c; d["say"] = s
J = json.load(open('/home/user/part3video/episode.json'))
voices = {k: J["voices"][k] for k in "NKC"}
voices["M"] = ["am_adam", 0.97, "en-us"]
voices["B"] = ["af_nicole", 1.05, "en-us"]
CHECKS = {"hook": "TIP: four myths, four quick checks", "basics": "SOURCE: Great Pyramid of Giza (survey data)", "quarry": "SOURCE: Bristol Museums (dolerite pounders)",
  "sledges": "SOURCE: Physical Review Letters (wet sand, 2014)", "boats": "SOURCE: Wadi al-Jarf papyri (Tallet)", "papyri": "SOURCE: Diary of Merer (Wadi al-Jarf, 2013)",
  "lifting": "SOURCE: Great Pyramid of Giza (casing and graffiti)", "town": "SOURCE: AERA Giza workers' town", "tombs": "SOURCE: workers' cemeteries at Giza",
  "finds_in": "SOURCE: ScanPyramids (muon scans, 2017-2025)", "finds_out": "SOURCE: Nile branch study (2024) · Hatnub ramp", "scoreboard": "SCORE: humans 5, aliens 0"}
ep = {"title": "How Were the Pyramids Actually Built? Myths vs Facts", "series": "MYTHS VS FACTS", "format": "landscape",
 "voices": voices, "emo": J["emo"], "pace": J["pace"], "chain": J["chain"], "month": MONTH, "checks": CHECKS,
 "next": "Next: The Great Sphinx. What do we really know?", "lines": lines}
json.dump(ep, open('/home/user/pyramidsvideo/episode.json', 'w'), indent=1, ensure_ascii=False)
from collections import OrderedDict
sc = OrderedDict(); [sc.__setitem__(l['scene'], sc.get(l['scene'], 0) + 1) for l in lines]
print(len(lines), 'lines;', dict(sc))
