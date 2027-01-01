# Director notes — collage test v1 (71 s), reviewed frame by frame at 1 fps (Dec 13 2026)

## What works (keep)
- Ransom-letter words, yellow/black/red label strips, EXAMPLE stamps on coded documents.
- "NO CAS, NO VISA" red X over a real visa sticker. The REFUSED stamp. "Day 27 is not day 28."
- 28-day calendar + balance line dipping below the red "amount you need" line: clear and literal.

## Problems (from the frames)
1. DEAD SPACE: most frames use 1/4 of the screen; the right half is empty beige (0:15, 0:22-23, 0:36-47, 0:55). Feels like a slideshow, not a documentary.
2. TOO STILL: items pop in and then sit. No camera move, no parallax, no drift. The depth-parallax move is not visible anywhere.
3. HOLDS TOO LONG for reel pace: CAS building 0:26-0:30 (5 s), London skyline 0:44-0:47 (4 s), calendar 0:58-1:10 (12 s), 4-path grid 0:03-0:12 (9 s).
4. REPEATS: the same old pound coin 4 times (0:16, 0:37, 0:54); it is also pre-2017 money. Same visa sticker 3 times.
5. ONE BACKGROUND: the same plain beige paper for 71 s. No colour blocks, no texture change, no section look.
6. NO TRANSITIONS: things appear/disappear with a cut on the same board; no paper tear, wipe or camera travel.
7. Tracker in the corner is unreadable (tiny). Badge is tiny too.
8. Weak literal matches: Big Ben for "how long it takes" (fine), coin for "deposit" (weak), Oxford street for "outside London" (ok).

## Upgrades (tools we have)
1. ONE BIG COLLAGE BOARD + CAMERA (GSAP): build each section as a large desk/board (3x the screen) with everything pinned on it; the camera pushes, pans and whips between items on the words. Fixes dead space, stillness and transitions in one move. (hyperframes + gsap-timeline skills)
2. FULL-BLEED HERO PHOTOS with depth-parallax (vendor/depth-parallax) for each new path/section opener (campus, Heathrow, office, London) — photo fills the frame, 3D drift, ransom title on top.
3. EDITORIAL HALFTONE treatment on cut-outs (cpp-3d-styles #449 look, done in CSS/canvas): duotone red/blue halftone photos + colour-block backgrounds per path (path 1 blue, path 2 red, path 3 yellow, path 4 green).
4. PAPER TRANSITIONS between sections: torn-paper wipe / peel (cpp-3d-styles #152 "Breakaway paper", #453 "Peeling picture house") — render 2-3 short transition plates once, reuse.
5. KINETIC NUMBERS: £1,570 / £1,203 / £558 count up (chart-animation skill) with a receipt that grows line by line.
6. PACE RULE: max 3 s on any single picture; a long explanation = several pictures (calendar: zoom into day 15 dip, then whole month, then gag).
7. MONEY PICTURES: modern phone banking app mock (coded), current £20 / £50 polymer notes only if a CC photo exists, else coded illustration. Drop the old coin.
8. Tracker: bigger (220 px), with the path name in plain words; badge 2x size.
9. SFX (earshot): paper slide on every new item, soft stamp on REFUSED/EXAMPLE, camera whoosh (soft) on board moves; quiet music bed at -27 dB.
