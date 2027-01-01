# FULL BUILD — Video D remake (collage), owner said GO (Dec 13 2026)
Script: /home/user/videoE/script_v2.md (fact-checked; N: = voice, V: = visual, [TEXT] = on-screen-only gag). One narrator, Chatterbox, 1.15x.
Style = test v2 exactly: /home/user/videoE/test40/hf2 (built by test40/build2.py, style2.css, mix2.py, assets w2/make_assets.py, make_sheets.py, parallax w2/par). Read reports/31_test_v2.md first. Director notes: DIRECTOR_NOTES_test1.md.
## Fixes required vs test v2
1. Tracker: ONE small clean label top-right ("PATH 1 · STUDENT FROM ABROAD"), max 360x70 px, no photo grid inside it.
2. No literal mismatches (no 2007 calendar photo; build months/calendars in code).
3. No near-empty frames, no full-colour frames longer than 0.3 s during tears.
4. Path photos in the hook grid must be readable (lighter duotone or full colour).
5. Max 3 s on one picture, including heroes.
## Path colours: path 1 blue, path 2 red, path 3 yellow, path 4 green; hook/recap = mixed.
## Parts (one worker each), boundaries = script section headings:
- A: HOOK + PART 1 (reuse test v2 for the first 71 s, then rest of part 1)
- B: PART 2 + HALFWAY RE-HOOK
- C: PART 3 + PART 4
- D: AFTER YES (eVisa) + RECAP (disclaimer card) + end
Each part = its own HyperFrames project full/part_X/ using the shared voice: full/audio/vo_full.wav + full/audio/words.json (word timestamps, global time). Part X renders ONLY its time range [start,end] from full/audio/sections.json, silent video (no audio), 1920x1080 30fps → full/part_X/part_X.mp4. Assembly (manager) concatenates and lays the full mix.
SFX list per part → full/part_X/sfx.json [{t (global s), file, gain_db}] using earshot (~/.alfie/mediavenv/bin/earshot) or vendor/sfx_cc0_oga.
Photos: /home/user/videoE/photos/src + CREDITS.txt (avoid 1800s money/payslip, graduation_*, nurse_*, care_worker_1 unless the script literally needs a care worker -> care_worker_1 is the WRONG scene, build a coded "CARE WORKER VISA · CLOSED" card over the NHS/office photo instead). Need a photo not in the bank? fetch with vendor/collage-skill/tools/photos.mjs (CC/PD only), add to CREDITS.txt.
QA per part: 1-fps 6x6 timecoded sheets full/part_X/sheet_%d.jpg; check every frame yourself against the 5 fixes. Report full/part_X/REPORT.md. Reply 3 lines.
Disk: ~15 GB free; delete frame caches after render. Run renders with --workers 1 in background (4 parts share 4 cores).
