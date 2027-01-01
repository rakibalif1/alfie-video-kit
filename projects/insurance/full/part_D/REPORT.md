# part_D (scenes 5+6+7) - NOT RENDERED, waiting for audio/words.json + sections.json
Built: build.py (74 shots provisional; sections THREE TRAPS/AISHA + 12-MONTH/RECAP + END), joke gag shots (Titanic text 1 then 2) start at end of word "fraud"+0.15 and fill post_voice's 3.2 s silence; build_info.json lists laugh time. Disclaimer card white on navy, subscribe card, no next-video text. Lint 0 errors; snapshots checked (cert, dialogue puppets, subscribe).
To finish: python3 build.py (fix any MISSING anchor/ORDER), then CHROME=/opt/pw-browsers/chromium setsid nohup npx hyperframes render --workers 1 -o part_D.mp4 &
Weak: provisional timing only, voice/laugh unheard, puppet mouth animation unchecked, some layouts cycle when real shots are long.
