#!/usr/bin/env python3
"""demand_scan: free search-demand research (Google autocomplete + YouTube via yt-dlp).
Usage:
  demand_scan.py autocomplete SEED
  demand_scan.py youtube QUERY [--n 30] [--dates 0]
  demand_scan.py scan SEED... --out report.md [--n 30] [--dates 0]
"""
import argparse, hashlib, json, os, re, statistics, subprocess, sys, time, urllib.parse, urllib.request
from collections import Counter
from datetime import datetime, date

CACHE = os.path.expanduser("~/.cache/demand_scan")
YTDLP = "/root/.local/bin/yt-dlp"
QPFX = "how can what why when do is does which".split()
SUFX = "2026 2027 process refused time after".split()
STOP = set("a an the to of in for and or is are on with my your how what do i you uk it from at by be can this that".split())

def cached(key, fn):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, hashlib.md5(key.encode()).hexdigest() + ".json")
    if os.path.exists(p):
        return json.load(open(p))
    v = fn(); json.dump(v, open(p, "w")); return v

def suggest(q):
    def go():
        time.sleep(0.3)
        url = "https://suggestqueries.google.com/complete/search?client=firefox&q=" + urllib.parse.quote(q)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=15) as r:
                return json.loads(r.read().decode("utf-8", "replace"))[1]
        except Exception as e:
            print("autocomplete fail", q, e, file=sys.stderr); return []
    return cached("ac:" + q, go)

def autocomplete(seed):
    qs = [seed] + [f"{seed} {c}" for c in "abcdefghijklmnopqrstuvwxyz"]
    qs += [f"{p} {seed}" for p in QPFX] + [f"{seed} {s}" for s in SUFX]
    cnt = Counter()
    for q in qs:
        for s in set(x.strip().lower() for x in suggest(q)):
            cnt[s] += 1
    return cnt.most_common()

def is_question(s):
    return s.split()[0] in QPFX + ["who", "where", "are", "will", "should", "am"] or s.endswith("?")

def ytdlp(args):
    r = subprocess.run([YTDLP] + args, capture_output=True, text=True, timeout=300)
    return r.stdout

def youtube(query, n=30, dates=10):
    def go():
        out = ytdlp(["--flat-playlist", "-j", f"ytsearch{n}:{query}"])
        vids = []
        for l in out.splitlines():
            try: d = json.loads(l)
            except Exception: continue
            vids.append({k: d.get(k) for k in ("id", "title", "view_count", "duration", "channel", "upload_date")})
        for v in vids[:dates]:
            if not v["upload_date"]:
                o = ytdlp(["--skip-download", "--print", "upload_date", "https://www.youtube.com/watch?v=" + v["id"]]).strip()
                v["upload_date"] = o if re.fullmatch(r"\d{8}", o) else None
        return vids
    vids = cached(f"yt:{query}:{n}:{dates}", go)
    today = date.today()
    for v in vids:
        v["vpd"] = None
        if v.get("upload_date"):
            age = max((today - datetime.strptime(v["upload_date"], "%Y%m%d").date()).days, 1)
            v["age"] = age
            if v.get("view_count") is not None: v["vpd"] = v["view_count"] / age
    views = [v["view_count"] for v in vids if v.get("view_count") is not None]
    words = Counter(w for v in vids for w in set(re.findall(r"[a-z0-9]+", (v["title"] or "").lower())) if w not in STOP and len(w) > 2)
    dated = [v for v in vids if v.get("age")]
    old = (100 * sum(v["age"] > 365 for v in dated) / len(dated)) if dated else None
    return {"query": query, "videos": vids, "median_views": statistics.median(views) if views else None,
            "top5": [v["title"] for v in vids[:5]], "common_words": words.most_common(10),
            "pct_old": old, "n_dated": len(dated)}

def dur(s):
    return f"{int(s//60)}:{int(s%60):02d}" if s else "?"

def gaps(qs, vids):
    titles = [set(re.findall(r"[a-z0-9]+", (v["title"] or "").lower())) for v in vids]
    out = []
    for q, c in qs:
        if not is_question(q): continue
        kw = {w for w in re.findall(r"[a-z0-9]+", q) if w not in STOP}
        if kw and not any(len(kw & t) / len(kw) >= 0.6 for t in titles):
            out.append((q, c))
    return out

def scan(seeds, out, n, dates):
    md = [f"# Demand scan (generated {date.today()})", "",
          "Proxy only: autocomplete count = number of expansions returning the phrase, NOT search volume. No Reddit.", ""]
    for seed in seeds:
        print("scanning", seed, file=sys.stderr)
        ac = autocomplete(seed); yt = youtube(seed, n, dates)
        qs = [(q, c) for q, c in ac if is_question(q)]
        md += [f"## Seed: {seed}", "", f"### Question bank ({len(qs)} questions; {len(ac)} total suggestions)", "", "| rank | question | hits |", "|---|---|---|"]
        md += [f"| {i} | {q} | {c} |" for i, (q, c) in enumerate(qs[:40], 1)]
        md += ["", "### Other top suggestions", ""] + [f"- {q} ({c})" for q, c in [x for x in ac if not is_question(x[0])][:15]]
        md += ["", f"### YouTube competition (top {n})", "",
               f"Median views {yt['median_views']:,.0f}; " if yt['median_views'] is not None else "",
               ]
        md[-1] += (f"{yt['pct_old']:.0f}% older than 1 year (of {yt['n_dated']} dated)" if yt['pct_old'] is not None else "age unknown")
        md += ["", "Common title words: " + ", ".join(f"{w} ({c})" for w, c in yt["common_words"]), "",
               "| # | views | dur | views/day | date | channel | title |", "|---|---|---|---|---|---|---|"]
        for i, v in enumerate(yt["videos"], 1):
            vpd = f"{v['vpd']:.0f}" if v["vpd"] is not None else "-"
            md.append(f"| {i} | {v['view_count'] or 0:,} | {dur(v['duration'])} | {vpd} | {v['upload_date'] or '-'} | {(v['channel'] or '')[:25]} | {(v['title'] or '').replace('|','/')[:80]} |")
        g = gaps(ac, yt["videos"])
        md += ["", f"### Gaps: autocomplete questions with no matching top-{n} YouTube title ({len(g)})", ""]
        md += [f"- {q} ({c})" for q, c in g[:30]] + [""]
    open(out, "w").write("\n".join(md))
    print("wrote", out)

def main():
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("autocomplete"); a.add_argument("seed")
    y = sp.add_parser("youtube"); y.add_argument("query"); y.add_argument("--n", type=int, default=30); y.add_argument("--dates", type=int, default=0)
    s = sp.add_parser("scan"); s.add_argument("seeds", nargs="+"); s.add_argument("--out", required=True); s.add_argument("--n", type=int, default=30); s.add_argument("--dates", type=int, default=0)
    A = ap.parse_args()
    if A.cmd == "autocomplete":
        for q, c in autocomplete(A.seed): print(c, q)
    elif A.cmd == "youtube":
        r = youtube(A.query, A.n, A.dates)
        for v in r["videos"]: print(v["view_count"], dur(v["duration"]), v["upload_date"], v["channel"], "|", v["title"])
        print({k: r[k] for k in ("median_views", "pct_old", "common_words", "top5")})
    else:
        scan(A.seeds, A.out, A.n, A.dates)
main()
