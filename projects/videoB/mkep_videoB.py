# script.md -> episode.json for the line-art engine (student video B)
import re, json, sys
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
from pron import say_text
LET = {"N": "N", "A": "A", "S": "S", "SID": "X", "C": "C", "M": "M"}
SAY = [("Alif", "Aleef"), ("UKCISA", "U K C I S A"), ("FCA", "F C A"), ("CCJ", "C C J"), ("NHS", "N H S"), ("GOV.UK", "gov dot you-kay"), ("DWP", "D W P"), ("HMRC", "H M R C"),
       ("StepChange", "Step Change"), ("MoneyHelper", "Money Helper"), ("UNiDAYS", "Uni Days"), ("TOTUM", "Toe tum"), ("Railcard", "Rail card"), ("Sid", "Sid"), ("PCSO", "P C S O"),
       ("101", "one oh one"), ("999", "nine nine nine"), ("6am", "six a m"), ("9pm", "nine p m"), ("Gen Z", "Gen Zed"), ("P45", "P forty-five"), ("eVisa", "e-visa"), ("UKVI", "you-kay vee eye"), ("DBS", "D B S"), ("CV", "C V"), ("PhD", "P H D"), ("NI number", "N I number"), ("LinkedIn", "Linked In"), ("16-25", "sixteen to twenty-five"), ("2026", "twenty twenty-six"), ("Trap one", "Trap number one"), ("Trap two", "Trap number two"), ("Trap three", "Trap number three"), ("Trap four", "Trap number four"), ("Take two", "Take number two")]

def _n(n):
    o="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
    t="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
    if n<20: return o[n]
    if n<100: return t[n//10]+("-"+o[n%10] if n%10 else "")
    if n<1000: return o[n//100]+" hundred"+(" and "+_n(n%100) if n%100 else "")
    return _n(n//1000)+" thousand"+((" and "+_n(n%1000)) if n%1000 and n%1000<100 else (" "+_n(n%1000) if n%1000 else ""))
def money(s):
    def f(m):
        p=int(m.group(1).replace(",","")); out=_n(p)+(" pound" if p==1 else " pounds")
        if m.group(2): out+=" "+_n(int(m.group(2)))
        return out
    return re.sub(r"£([\d,]+)(?:\.(\d\d))?",f,s)
t = open("script.md").read(); scene = None; lines = []; locs = {}
for ln in t.splitlines():
    m = re.match(r"^## SCENE \d+ \[(\w+)\] — LOCATION: (\w+)", ln)
    if m: scene = m.group(1); locs[scene] = m.group(2); continue
    m = re.match(r"^([A-Z][A-Z ]*?) \((\w+)\): (.+)$", ln)
    if m and scene and m.group(1) in LET:
        who, emo, txt = m.groups(); txt = re.sub(r"\s*\[(SOURCE|CHECK)[^\]]*\]", "", txt).strip()
        lines.append({"who": LET[who], "emotion": emo, "text": txt, "scene": scene})
for d in lines:
    s = d["text"]
    s = money(s)
    for a, b in SAY: s = s.replace(a, b)
    s = re.sub(r"\bUK\b", "you-kay", s)
    d["say"] = say_text(s)
V = {"N": ["bf_isabella", 1.0, "en-gb", -1.0], "A": ["bm_lewis", 1.05, "en-gb"], "S": ["am_puck", 1.1, "en-us"], "X": ["am_michael", 1.0, "en-us", -1.0],
     "F": ["bm_george", 1.0, "en-gb"], "D": ["bm_daniel", 1.0, "en-gb"], "O": ["bf_emma", 1.0, "en-gb"], "U": ["af_sarah", 1.0, "en-us"], "C": ["bf_emma", 1.0, "en-gb"], "M": ["bm_george", 1.0, "en-gb"]}
base = json.load(open("/home/user/sample15/episode.json"))
ep = {"title": "Student Visa Work Hours and Part-Time Jobs in the UK", "narrator": "N", "voices": V, "emo": base["emo"], "pace": base["pace"], "chain": base["chain"], "month": "December 2026", "badge": True,
      "locations": locs, "checks": {}, "next": "Subscribe for the UK newcomer series", "music": {"bed_db": -27, "duck_db": 4}, "speakers": {"A": {"key": "alif", "name": "SAM"}, "S": {"key": "sam", "name": "ALIF"}, "C": {"key": "recruiter", "name": "CAREERS ADVISER"}, "M": {"key": "warehouse_supervisor", "name": "MANAGER"}}, "lines": lines}
json.dump(ep, open("episode.json", "w"), ensure_ascii=False, indent=1)
print(len(lines), "lines;", sum(len(l["text"].split()) for l in lines), "words; scenes:", len(locs), "; speakers:", sorted(set(l["who"] for l in lines)))
