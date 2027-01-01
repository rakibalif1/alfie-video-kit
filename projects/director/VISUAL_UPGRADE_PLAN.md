# Visual upgrade plan: "anime-explainer" look (Dec 15 2026, director)
Sources: study_vendored_dec15.md, study_restricted_and_benchmark_dec15.md. Benchmark = quality bar only (Crunchyroll/Netflix anime); never copy shows, characters or frames.
Honest target: 14-17/24 on the 12-point checklist (benchmark file). Studio hand-drawn animation is NOT reachable.

## Look = documentary collage + anime finishing
1. ONE shared finishing layer on the whole film (tools/ module `anime_finish`): grade, vignette 25-35%, seeded grain 4-8%, haze gradient, subtle halation. Build once, reuse in every video.
2. Slow camera on EVERY shot (scale 1.00 to 1.05, rate-based) + 2-3 plane parallax (foreground cut-out, photo plane, blurred background plane).
3. Multi-radius glow on highlights only (3 blur layers, screen blend).
4. Stepped timing (on twos/threes, ~12 fps feel) for photo/character motion; backgrounds drift smoothly; deliberate holds.
5. Photo-to-painting treatment: posterise 3-5 tone steps, soft background plane, limited palette per scene (colour script: act 1 cool navy, act 2 saffron warm, trap beats red accent, tips teal).
6. Ink outlines (SVG strokes with seeded wobble animated on twos) on cut-outs and on Sam/Alfie.
7. Impact kit on 3 earned beats only (28 DAYS, ONE CHANCE, shortage-list reveal): zoom punch + speed lines + 1-2 frame flash + small shake.
8. Depth of field: blur/desaturate the plane not in focus; focus pull on reveals.
9. Backgrounds: painted-style stills via claude-drawing-skill (8/10) for Sam/Alfie scenes (office, bus stop, desk) rendered once as stills; real PD photos for facts.
10. Camera/type: camera-3d-captions + kinetic type (herk-edit-kit hyperframes-video-beats rules: one hero per shot, spotlight rule, hold budget).

## Process rules borrowed (own words)
- One hero element per shot; every number on screen must exist in the fact table; hold/dead-time budget per shot; shot cards with 3 planes; independent reviewer writes findings to a file.
- Score 3 stills per scene against the 12 points BEFORE the owner sees a test (min 14/24; full build needs 16+). Say honestly I cannot judge motion from stills.

## Audio (voice stays Chatterbox, owner likes it)
- Music: very quiet bed (26-30 dB under voice), swell only at reveals; short whoosh/hit SFX locked to cuts and impact frames (CC0 sfx in vendor/sfx_cc0_oga); room tone; no loud music; silence for the 'one chance' beat.

## Test plan (director)
A. 10 s proof of upgrades 1-4 (+8) on ONE shot, check render time/frame on 4 cores and score vs benchmark.
B. If pass: 50 s test clip (sections 1-2) with all upgrades. Contact sheet 2 s apart, score, honest weak spots, owner decides GO.
C. Full build with /team: 1 worker finishing layer + camera lib, 1 backgrounds, 1 scenes 1-4, 1 scenes 5-9; Opus reviews sheets.
