# FULL BUILD — "Can You Drive in the UK on Your Foreign Licence? The 12-Month Clock" (owner said GO, Dec 13 2026)
Root: /home/user/alfie-video-kit (read CLAUDE.md + MEMORY.md "OWNER DECISIONS (Dec 13" + projects/director/BRAND.md).
Script: projects/driving/script_v1.md (N: = voice verbatim, V: = visual, [TEXT] = on-screen only). Sections = its "## " headings.
STYLE = the approved test EXACTLY: projects/driving/test40 (build.py generates index.html; mkmap.mjs maps; words.py; REPORT.md lists weak spots). Reuse its CSS/JS/helpers and photos (test40/assets + CREDITS.txt).
## Fixes vs test (mandatory)
1. Hook: passport stamp photo + "12 MONTHS" ransom type ON SCREEN WITHIN THE FIRST 2 s.
2. Never a near-empty frame: a photo/card is on screen from frame 1 of every shot (no plain colour block while letters pop in).
3. Badge top-left must be fully readable ("Info as of December 2026 · check GOV.UK"), not clipped.
4. Max 3 s per picture. Pictures literally match the words. Keep bottom 130 px free (captions).
5. Real CC/PD photos only via vendor/collage-skill/tools/photos.mjs, credits appended to full/CREDITS.txt. No real foreign licence photo? Use the test's generic "SAMPLE LICENCE" card. Never fake an official document or GOV.UK page: show the real GOV.UK page as a screenshot (OGL, credit "Contains public sector information licensed under the Open Government Licence v3.0") captured with playwright from www.gov.uk.
6. Tracker top-right (blue/green/red dots) from "WHICH GROUP" onward, label changes per section.
## Shared audio (made by task 00)
full/audio/vo_full.wav (1.15x, 44.1k), full/audio/words.json (global word times), full/audio/sections.json {name:[start,end]}.
## Parts (each its own HyperFrames project full/part_X/, renders ONLY its global time range, silent, 1920x1080 30fps -> full/part_X/part_X.mp4)
A: HOOK + WHICH GROUP ARE YOU   B: THE 12-MONTH CLOCK   C: THE SURPRISE LIST + IF YOU MUST RETEST   D: MISTAKES + TODAY AND RECAP (disclaimer card white on navy, subscribe)
Render: CHROME=/opt/pw-browsers/chromium npx hyperframes render, --workers 1 (4 parts share 4 cores), in background, poll. Delete frame caches after.
QA per part: 1-fps timecoded sheets full/part_X/sheet_N.jpg (6x6), check every tile vs fixes 1-6. Write full/part_X/REPORT.md. Reply 3 lines.
Voice env: ~/.alfie/cbvenv/bin/python tools/chatterbox_voice.py (episode.json, narrator 'Z', voices N=['bf_isabella',1.0,'en-gb'], every line needs "scene" int; copy projects/driving/test40/audio/refs/N.wav to audio/refs/N.wav). Whisper venv ~/.alfie/asrvenv.
