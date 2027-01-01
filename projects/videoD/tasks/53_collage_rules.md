# Collage + photos pass (owner: "more collage style, more real pictures, more punchy").
Engine schema for the new beats: /home/user/videoD/reports/52_collage_beat.md (type "collage" full-frame cutaway; "photo" with "style":"collage"). Example still: /home/user/videoD/reports/52_collage/collage_13.5.png.
Photos: /home/user/videoD/inserts/src + CREDITS.txt (format: short | File | licence | author | site); scene ideas per photo in /home/user/videoD/reports/51_photos.md. DO NOT use: phone_* with a brand logo (Apple), any photo showing a brand logo as the main subject.
Script: /home/user/videoD/script.md (student renamed ALFIE). Anchors {line,text}: words must exist in the line (episode.json lines). CAST KEYS SWAPPED: SAM = key "alif", ALFIE = key "sam".
Per scene:
1. ONE collage cutaway (2-3.5 s) on the scene's punchiest moment (a joke or the key takeaway), with 2-3 real photos as stickers, a big paper shape, and a ransom word of max 3 words (e.g. hook "NOT A NO", apply "BY PIGEON?", long_wait "SLOW ≠ NO", dont_travel "DON'T LEAVE", decision "CHECK IT", recap "NOODLES."). Use the photo ideas from 51_photos.md. Credits field = authors + licences of the photos used.
2. Switch existing "photo" beats to "style":"collage"; add 1 more real photo beat per scene where a fact is mentioned (X-ray on TB test, fingerprint on "Fingers", departure board on timing, hourglass/snail on long wait, suitcase on don't travel, ramen at the end).
3. Keep the one-card-at-a-time rule: a photo counts as a card. Faces must stay free (the engine now shifts/hides overlays, but place them sensibly).
4. Do not change camera, moves or acts unless needed for a cutaway.
Build lock: `mkdir /home/user/videoD/claims/build_lock` before build_lineart.py (retry every 20 s), rmdir after.
Check: check_specs + qa_lint 0 errors (hook E2 is accepted). Build, then snapshot each cutaway (middle time) and one photo per scene at 960x540; Read them; fix clipping/odd placement. Report reports/<task>.md (per scene: cutaway word, photos used, still paths). Reply in 3 lines.
