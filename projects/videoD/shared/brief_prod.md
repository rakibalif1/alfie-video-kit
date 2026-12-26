# Video D PRODUCTION brief (line-art engine: "Applied for a UK Visa? Here's What Happens Next")
Video dir V=/home/user/videoD. Engine E=/home/user/alfie-video-kit/projects/lineart_engine (read $E/README.md: specs/<scene>.json, beat types, Locations).
Script: $V/script.md (ON-SCREEN notes per scene; follow them). Line index table: $V/shared/lines.txt (index, scene, speaker, emotion, text).
CAST (owner brand rule, MEMORY.md): speaker A = SAM, the calm host who explains (cast key `alif`, glasses, dark coat, shown with name SAM). Speaker S = ALIF, the curious student who is applying for a visa (cast key `sam`, beige coat, shown with name ALIF). Keep the cast keys exactly as is. Only two people on screen plus background extras.
Templates: Video B specs in /home/user/videoB/specs/*.json (same engine, same two actors, same density, ALREADY has varied reactions and busy backgrounds). Copy their structure.

## HARD QA RULES (owner rejected these before; lint enforces them)
1. camera "on" = an actor key (sam, alif). NEVER raw {x,y,z} on people. Raw coords allowed ONLY to punch in on a card at y<=200.
2. First scene opening shot = wide. No close/single shot before everyone is in view.
3. NO "pose":"sit" unless the location has a seat (campus_quad and lecture_hall do; others stand).
4. At most half the shots close/single; mix wide/medium so the location reads. Hosts at x 300-700.
5. REACTIONS: the student (key `sam`, ALIF) must show VARIED reactions via "acts" (expr: thinking, happy, relieved, sly, excited, sad, surprised, calm; gestures like wave, nod, shrug if available - see README). At most ONE worried/shocked/panic act per scene. React while the host talks too. The story is calm and hopeful: relieved/happy/thinking should dominate.
6. BUSY BACKGROUNDS: crowd "normal", 3-6 extras (walkers both directions, different lanes, different times across the whole scene), cyclists outdoors, 2-3 gags that fit the location (check_specs.py prints valid gags). Background people must walk forward with faces. Keep extras out of the faces of actors.
7. Outdoor scenes: add life (pigeons, squirrel, frisbee, birds are automatic). Do NOT add the "bus" gag in dialogue scenes.
8. Cards/stamps: short (<= 6 words title, <= 8 words sub), fully inside the frame (the engine sizes cards to their text; keep w modest), never over faces, no "[CHECK]"/"[SOURCE]" text on screen. Use beat types from check_specs.py (card, calendar, strip for a calendar of months, list for checklists, tick, letter/doc, chat for forum bubbles, number, stamp, banner, search, clapper, house, etc.).
9. Facts on screen must match the script lines exactly. Names on screen: the student is ALIF, host is SAM. No real employer names, dates or reference numbers.
10. NOTHING that announces a next video (no "Next:", "Next time", "Coming up" cards or banners). The last scene ends on the lessons icons + sunrise, then the card "General information, not legal advice".
11. The script is calm and hopeful; no panic visuals. Email icon: use "letter" or a card styled as an email ("exceptionally complex" shown in quotes, scene 1 and 4).

## Validate before you report (must pass)
- json.load each spec; `python3 $E/check_specs.py $V` (no errors for your scenes); `python3 $E/qa_lint.py $V` -> zero E lines for your scenes.
Output: $V/specs/<scene>.json (scene names exactly as in lines.txt). Report: $V/reports/<task>.md (3-10 lines). Reply to the manager in 3 lines.
Do NOT render, do NOT run voice/timing/build. Do not edit script.md, episode.json or engine code.

## VIDEO D EXTRAS (owner wants FAST, funny, emotional; 4-5 min)
12. PACE: change shot every 3-6 s (cut between wide/medium/single/ots; push/pull moves). Something new on screen at least every 3 s (act, card, extra entering, gag).
13. STAGE TAG: every scene after the hook shows a small corner "tag" or card "Stage N of 7" (see ON-SCREEN in script.md), x ~ 860, y ~ 40, small.
14. REFRESH COUNTER gag (scenes hook, prepare, the_wait, decision, recap): a "number" beat counting to the value in ON-SCREEN (41, 212, 2,380, 9,999; recap: 14,000). Small, top-left/right, never over faces.
15. PHOTO INSERTS (real photos, credited): use beat type "photo" exactly like
    {"at": {"line": N, "text": "word"}, "type": "photo", "src": "<shortname>", "credit": "<Author>, <licence>", "x": 760, "y": 150, "w": 300, "rot": -3, "until": {"line": N2}}
    src = a shortname from /home/user/videoD/inserts/CREDITS.txt (credit = column 4 + ", " + column 3). Show 2-5 s, never over faces, one per scene max (scenes with INSERT notes in script.md).
    A coder is adding this beat to the engine now; if check_specs/qa_lint does not know "photo" yet, keep it in your spec anyway and say so in your report.
16. Alif reactions per line emotion in lines.txt (panicked, confused, sly, proud, sad, relieved, happy, surprised, worried, thinking) -> "acts" expr/gesture; Sam calm/kind/dry. ONE panic beat per scene max.
17. Scene 6 (long_wait) card text "Long wait. Not a no." ; scene 7 big red cross over a suitcase (cross beat) ; scene 8 no "approved" stamp (outcome not shown), email/letter + "Check your eVisa" card.
