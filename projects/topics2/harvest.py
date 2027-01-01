# harvest.py: what people actually type. Google + YouTube autocomplete for newcomer-to-UK seeds, expanded a-z, several country settings.
import json, urllib.parse, urllib.request, time, collections, sys
SEEDS = ["how to get ni number","uk sim card for","how to open bank account in uk","how to register with gp","how to find a job in uk","how to write uk cv","uk student visa work hours","graduate visa uk","skilled worker visa","how to rent a room in uk","uk council tax for students","tenancy deposit uk","how to send money to","uk driving licence from","how to get brp","evisa uk share code","right to work uk","how to find accommodation in uk","uk part time jobs for students","care worker visa uk","nhs jobs for international","uk visa sponsorship jobs","how to apply for universal credit","uk national insurance for","uk bank account without","how to get a credit score in uk","uk scams","how to get uk driving test","tv licence","uk public transport","how to pay rent uk","uk ilr","switch visa in uk","uk health surcharge","uk first month checklist","moving to uk from","life in uk for"]
COUNTRIES = ["gb","in","pk","bd","ng","gh"]
def sug(q, gl, yt=False):
    u = "https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=%s%s&q=%s" % (gl, "&ds=yt" if yt else "", urllib.parse.quote(q))
    for _ in range(2):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "ignore"))[1]
        except Exception: time.sleep(1)
    return []
hits = collections.defaultdict(lambda: {"google": 0, "youtube": 0, "countries": set(), "best_rank": 99, "seed": ""})
n = 0
for seed in SEEDS:
    for gl in COUNTRIES:
        for yt in (False, True):
            for suffix in [""] + ([" " + c for c in "abcdefghijklmnoprstuw"] if gl in ("gb", "in", "ng") else []):
                for rank, s in enumerate(sug(seed + suffix, gl, yt)):
                    h = hits[s.lower()]; h["youtube" if yt else "google"] += 1; h["countries"].add(gl); h["best_rank"] = min(h["best_rank"], rank); h["seed"] = h["seed"] or seed
                n += 1
print("queries", n, "unique phrases", len(hits), file=sys.stderr)
out = [{"phrase": k, "google": v["google"], "youtube": v["youtube"], "countries": sorted(v["countries"]), "best_rank": v["best_rank"], "seed": v["seed"]} for k, v in hits.items()]
json.dump(out, open("phrases.json", "w"), indent=0)
