# part_A (scenes 1 HOOK + 2 AISHA STORY) - READY, NOT RENDERED (audio/words.json + sections.json missing)
Built build.py (anchors on words.json; sections "HOOK" + "AISHA STORY"), 12 anchored shots, auto-cuts <=2.9 s, Sam+Alfie puppets in last 2 dialogue shots. Lint 0 errors; provisional snapshots checked (hook text at t=1 s, badge ok).
To finish: python3 build.py (fix any "MISSING anchor"/"ORDER" by editing anchors), then CHROME=/opt/pw-browsers/chromium setsid nohup npx hyperframes render --workers 1 -o part_A.mp4 &
Weak: puppet mouth/arm animation and anchors unverified on real timing; no sound heard; hook has no laugh (no joke here).
