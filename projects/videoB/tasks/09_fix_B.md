# 09 Fix B (scene-builder): text cut off at frame edges
Contact sheet: /home/user/videoB/qa/sheet1.jpg..sheet3.jpg (3 stills per scene at 12/50/88%). Cards/strips whose text runs off the frame or past the card edge:
1. holidays_and_bans: last card "TERM: 20 OR FEWER / ...tion: full-time may be..." - the sub line is wider than the card and cut at right edge. Widen card (w) and/or shorten sub text, keep fully on screen.
2. internships_placements: "Volunteering: unpaid / check your limits" card cut at left. Also make sure cards don't cover the face in the close shot of Sam.
3. graduate_window: the timeline strip "by 31 Dec 2026: 2 years -> From 1 Jan 2027: 18 months -> PhD: 3 years" is cut at both left and right frame edges. Fit it inside the 1920 px frame with margins (narrower boxes or smaller font) - check how the strip beat sizes itself in /home/user/alfie-video-kit/projects/lineart_engine/engine/src.
4. recap: first card "...hours a week in term time" looks cut/overflowing; fix width.
Rule: every card/strip fully inside the frame with >= 40 px margin, text inside its box, never over a face.
Verify: cd /home/user/alfie-video-kit/projects/lineart_engine && python3 qa_lint.py /home/user/videoB && python3 check_specs.py /home/user/videoB, then python3 build_lineart.py /home/user/videoB (if pgrep -f build_lineart shows one running, wait 20 s and retry), then SNAPS=<times of those cards> SIZE=1280x720 node render_lineart_scene.js /home/user/videoB/segs_la/<scene> and LOOK at the PNGs. Do not touch first_payslip, uk_cv, job_scams (other worker). Do not edit engine source unless the strip cannot fit otherwise (then keep change minimal and note it).
Output: reports/09_fix_B.md with snap paths. Reply in 3 lines.
