---
name: search-demand
description: Free search-demand research for video topics. Expands a seed via Google autocomplete into a ranked question bank, checks YouTube competition (views, age, titles) via yt-dlp, and lists gaps (questions no top video answers). Use before choosing a video topic or title.
---
# search-demand

Run: `python3 /home/user/alfie-video-kit/tools/demand_scan.py scan "seed one" "seed two" --out report.md [--n 30] [--dates 10]`
Parts: `... autocomplete SEED`, `... youtube QUERY --n 30`.

Output: question bank (ranked by how many of ~45 expansions returned it), YouTube table (views, duration, views/day, date, channel, title), common title words, % older than 1 year, and gaps.

Notes: results cached in ~/.cache/demand_scan (delete to refresh). Upload dates are OFF by default (--dates 0): YouTube blocks per-video lookups from this machine ("confirm you are not a bot"), so age and views/day show "-" and age stats are "unknown". Try --dates N only if cookies work.

Cannot do: Reddit (blocked, 403); real search volume (autocomplete rank is only a proxy); the gap check is word-overlap, so eyeball it.
