# Still fixes (from contact sheets /home/user/videoD/stills_a.jpg and stills_b.jpg; 960x540 stills in segs_la/<scene>/snap_<t>.png)
Same rules as tasks/20_interaction_rules.md (cast keys swapped: on-screen SAM = key "alif", on-screen ALIF = key "sam").
Problems to fix:
A. Cards covering the characters' bodies (they land at screen y ~230-330, over torsos). Give them an explicit position in the sky band (y between 60 and 140) and a smaller width, or attach them to the side away from the speaker:
   - hook: card "Quiet is not lost / A long wait is not a refusal" (at t 6.2s)
   - apply: card "BIOMETRICS? / Is that a pop band?" (t 27.8)
   - the_wait: card "MUM CALLING / Third time this week" (t 21.2)
   - decision: card "\"Check your eVisa\" / in your UKVI account" (t 27.7)
B. Top-left clutter: the refresh counter number beat (41 in hook, 212 in prepare, 2,380 in the_wait), the search bar in apply (t 6.9) and the recap flow strip (t 7.5, its first box "Paperwork" is cut at the left edge) sit on top of the "Info as of" badge (x 0-180, y 10-40). Move them so they start at x >= 200 and y >= 55, fully on screen.
C. the_wait t 8.5: card "REFRESHING DOESN'T HELP" overlaps the CAN'T whiteboard and looks faded. Move it so it doesn't overlap the whiteboard (e.g. lower-left sky region or x 560+ y 140) or shorten its until.
D. apply t 17.4: the camera is a close shot that shows only half of ALIF at the left edge while SAM speaks "Stage four, prove it's you." Point that shot at SAM (key "alif") or use a medium shot.
E. decision t 6.9: the "Decision on your application" doc/letter is a big mostly-blank white card. Make it smaller (about w 240, h 150) or add 2-3 short lines (e.g. "Status: decided", "Next: read this email") so it is not blank.
Build lock: before build_lineart.py, mkdir /home/user/videoD/claims/build_lock (retry every 20 s if it exists), rmdir after.
After edits: check_specs and qa_lint must show 0 errors. Then re-snapshot only the changed scenes: `cd /home/user/videoD && python3 /home/user/alfie-video-kit/projects/lineart_engine/build_lineart.py . ` then `SNAPS=<times> SIZE=960x540 node /home/user/alfie-video-kit/projects/lineart_engine/render_lineart_scene.js segs_la/<scene>` with the times above, Read each png and confirm the fix. Report to reports/<task>.md, reply in 3 lines.
