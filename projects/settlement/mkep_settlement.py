# script.md -> episode.json (settlement video). SAM = narrator/host (A, default Chatterbox voice), ALIF = student (S).
import re, json, sys
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
from pron import say_text
SAY = [("Alif", "Aleef"), ("gov dot you-kay", "gov dot you-kay"), ("U K", "you-kay"), ("I L R", "I L R")]
EMAP = {"calm":"calm","serious":"calm","gentle":"calm","warm":"calm","clear":"calm","careful":"calm","firm":"calm","honest":"calm","reading":"story","kind":"calm",
 "pleased":"cheer","upbeat":"cheer","light":"cheer","smile":"cheer","proud":"cheer","laughing":"excited","determined":"cheer","hopeful":"cheer","relieved":"cheer",
 "curious":"surprised","thinking":"calm","wide-eyed":"surprised","shocked":"surprised","quiet":"hush","deflated":"sad","shrugs":"calm"}
t = open("script.md").read(); scene = None; lines = []
for ln in t.splitlines():
    m = re.match(r"^## (\d+)\. (.+)", ln)
    if m: scene = "s%02d" % int(m.group(1)); continue
    m = re.match(r"^(SAM|ALIF): \[([^\],]+)[^\]]*\] (.+)$", ln)
    if m and scene:
        who, emo, txt = m.groups(); e = emo.split()[0].lower()
        lines.append({"who": "A" if who == "SAM" else "S", "emotion": EMAP.get(e, "calm"), "text": txt, "scene": scene})
for d in lines:
    s = d["text"]
    for a, b in SAY: s = s.replace(a, b)
    d["say"] = say_text(s)
base = json.load(open("/home/user/alfie-video-kit/projects/topics2/episode.json"))
ep = {"title": "Your Student Years Might Count as ZERO", "narrator": "A", "voices": {"A": ["bf_isabella", 1.0, "en-gb"], "S": ["am_puck", 1.1, "en-us"]},
      "emo": base["emo"], "pace": base["pace"], "chain": base["chain"], "month": "December 2026", "badge": True, "checks": {}, "lines": lines}
json.dump(ep, open("episode.json", "w"), ensure_ascii=False, indent=1)
print(len(lines), "lines;", sum(len(l["text"].split()) for l in lines), "words")
