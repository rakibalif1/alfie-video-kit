# /home/user/part3/script.md -> /home/user/part3video/episode.json (Part 3). Strips [SOURCE: ...] and [CHECK] tags.
import re, json, sys
sys.path.insert(0, "/home/user/alfie-video-kit/tools")
from pron import say_text
MONTH = "November 2026"
t = open('/home/user/part3/script.md').read()
# caption text (what is shown) - spoken numbers become figures
cap = [("forty-one thousand, seven hundred pounds", "£41,700"), ("thirty-three thousand, four hundred pounds", "£33,400"), ("twenty-five thousand pounds", "£25,000"),
       ("three hundred and twenty-four pounds", "£324"), ("forty-two thousand", "£42,000"), ("forty-five thousand", "£45,000"),
       ("Five hundred pounds", "£500"), ("seventy percent", "70%"), ("six-one-three-five", "6135"), ("six-one-three-six", "6136"),
       ("three hundred and twenty-four", "324"), ("U.K.", "UK")]
# spoken text (after pron.say_text) - tuned for Kokoro
say = [("gov dot you kay", "gov dot U K"), ("GOV.UK", "gov dot U K"), ("jobs.nhs.uk", "jobs dot N H S dot U K"), ("NMC", "N M C"), ("HCPC", "H C P C"), ("IRCC", "I R C C"), ("CQC", "C Q C"),
       ("PhD", "P H D"), ("GP", "G P"), ("6131", "six one three one"), ("485", "four eight five"), ("Rahim", "Rah heem"), ("Kiran", "Kih rahn"), ("Chidi", "Chee dee"),
       ("Dhaka", "Dah ka"), ("Lagos", "Lay goss"), ("Accra", "Uh krah"), ("Kathmandu", "Kat man doo"), ("Colombo", "Kuh lum bo"), ("Karachi", "Kuh rah chee"), ("Delhi", "Del ee"),
       ("Ontario", "On tair ee oh"), ("Germany", "Jer muh nee"), ("Indeed", "In deed"), ("Skilled Worker", "Skilled Worker"), ("going rate", "going rate"),
       ("Graduate visa", "Graduate visa"), ("eVisa", "ee Visa")]
scene = None; lines = []
for ln in t.splitlines():
    m = re.match(r'^## SCENE \d+ \[(\w+)\]', ln)
    if m: scene = m.group(1); continue
    if ln.startswith('---') and scene and 'FACT CHECK' in ln: break
    m = re.match(r'^([NSAPKC]) \((\w+)\):\s*(.+)$', ln)
    if m and scene:
        who, emo, txt = m.groups()
        txt = re.sub(r'\s*\[SOURCE:[^\]]*\]', '', txt); txt = re.sub(r'\s*\[CHECK\]', '', txt).strip().replace('{{MONTH_YEAR}}', MONTH)
        lines.append({"who": who, "emotion": emo, "text": txt, "scene": scene})
for d in lines:
    c = d["text"]; s = say_text(c)
    for a, b in cap: c = c.replace(a, b)
    for a, b in say: s = s.replace(a, b)
    d["text"] = c; d["say"] = s
J = json.load(open('/home/user/jobguide/episode.json'))
CHECKS = {"hook": "TIP: a job that costs money is a scam", "safety": "CHECK: GOV.UK before you act", "priority1": "CHECK: GOV.UK (Graduate visa dates and fees)",
  "salary": "CHECK: GOV.UK (Skilled Worker salary rules and going rates)", "problem": "TIP: ask early about sponsor licence, pay and first review", "priority2": "CHECK: GOV.UK (Health and Care Worker visa)",
  "window": "CHECK: GOV.UK (care worker switching rules and dates)", "howto": "TIP: apply on jobs.nhs.uk and employer sites", "register": "CHECK: Register of Licensed Sponsors (GOV.UK) · NMC or HCPC if regulated",
  "priority3": "CHECK: GOV.UK (study visas and dependants)", "priority4": "CHECK: official sites (IRCC, Make it in Germany, Home Affairs)", "plan": "CHECK: your visa dates in GOV.UK today",
  "scams": "REPORT: Report Fraud (police) · FREE HELP: Citizens Advice", "close": "CHECK: GOV.UK before every big move"}
ep = {"title": "Sponsored Jobs in the UK: Health and Care (NHS)", "series": "UK SURVIVAL GUIDE · PART 3", "format": "landscape",
 "voices": J["voices"], "emo": J["emo"], "pace": J["pace"], "chain": J["chain"], "month": MONTH, "checks": CHECKS, "next": "Next: Part 4", "lines": lines}
json.dump(ep, open('/home/user/part3video/episode.json', 'w'), indent=1, ensure_ascii=False)
from collections import OrderedDict
sc = OrderedDict(); [sc.__setitem__(l['scene'], sc.get(l['scene'], 0) + 1) for l in lines]
print(len(lines), 'lines;', dict(sc))
