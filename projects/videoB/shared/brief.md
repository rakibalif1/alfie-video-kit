# Video B team brief (line-art engine, UK students: work hours + part-time jobs + career job)
Video dir V=/home/user/videoB. Engine E=/home/user/alfie-video-kit/projects/lineart_engine (read $E/README.md sections "specs/<scene>.json", beat types, Locations).
Script: $V/script.md (has DIRECTION + ON-SCREEN notes per scene; follow them, but LOCATIONS were swapped: scene 5 = supermarket (not cafe), scenes 7/10/12 = campus_quad, scene 8 = lecture_hall).
Line index table (episode line numbers used in `at`): $V/shared/lines.txt  (index, scene, speaker, emotion, text). Speakers: N narrator (off screen), A alif, S sam, C careers adviser (cast key `recruiter`), X = Slick Sid (cast key `slick_sid`).
Templates: Video A specs in /home/user/studentA/specs/*.json (same engine, same characters) - copy their structure and density (camera every 3-6 s, acts, 3-6 beats per scene, gags).

## HARD QA RULES (owner rejected these before; lint enforces them)
1. camera "on" = an actor key (sam, alif, recruiter, slick_sid). NEVER raw {x,y,z} on people. Raw coords allowed ONLY to punch in on a card at y<=200.
2. First scene (hook) opening shot = wide. Any scene where someone ENTERS: wide shots until they are fully in view; no close/single before that.
3. NO "pose":"sit" anywhere (the engine draws no seat). Everyone stands.
4. At most half the shots close/single; mix wide/medium so the location reads. Hosts at x 300-700.
5. Outdoor scenes (bus_stop, campus_quad, high_street): add life: "weather":"rain" where the script says, otherwise gags like "pigeons", "squirrel", "frisbee", "bus" + 1-2 extras walkers.
6. Cards/stamps short (<= 6 words title, <= 8 words sub). No "[CHECK]" or "[SOURCE]" text on screen ever.
7. Use beat "doc" for the payslip (scene first_payslip) and the CV (scene uk_cv); "strip" style week for Monday-Sunday; "list" style stack for recap; "chat" for Sid's scam message; "number" for money.
8. Facts on screen must match the script lines exactly (numbers, dates, prices).

## Validate before you report (must pass)
- `python3 -c "import json;json.load(open('<file>'))"` for each spec
- `python3 $E/check_specs.py $V` (no errors for your scenes; it prints valid beat types, locations, gags)
- `python3 $E/qa_lint.py $V`  -> zero E lines for your scenes (W lines: fix if reasonable)
Output: $V/specs/<scene>.json (scene names exactly as in lines.txt). Report: $V/reports/<task>.md (3-10 lines: files, lint result, doubts). Reply to the manager in 3 lines.
Do NOT render, do NOT run voice/timing/build (the manager does). Do not edit script.md, episode.json or engine code.
