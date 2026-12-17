# Recipe A2 = A (painted collage) + B (ink storybook) + anime_finish (13.6 s, 1280x720, 24 fps, HyperFrames, 1 worker)
File: recipeA2_painted_ink_13s.mp4; stills recipeA2_still_{1.6,5.6,9.0,12.4}s.png; dense sheet A2/dense/sheet.png (every 0.5 s); code A2/ (build2.mjs, figs2.mjs, paint2.py, cut.py, asr.py, mix2.py).
Voice: reused A's Chatterbox take (vo.wav, atempo 1.15), NOT re-voiced. Render ~2.5 min, no music, short SFX on beats.

## Taken from where, and why
- Review fix 1 captions: dark pill, cream border, 1 line, max 6 words, centred; word highlight from REAL timings (faster-whisper small.en word_timestamps on the voice file, mapped by index onto the script words; counts match 21/3/12).
- Fix 2 opener: ONE graduate (Library of Congress, Viola Robinson portrait, no restrictions; CREDITS in A2/CREDITS.txt). OpenCV GrabCut cut-out, gradient-mapped to brand palette in 6 tone steps, cream sticker rim + ink contour (B ink idea), big, slow push-in. Edinburgh crowd photo dropped.
- Fix 3 layout: one hero per beat. JUNE big then shrinks to tag; graduate left; DEGREE/JOB OFFER tags beside; ONE calendar right; 5 YEARS under it (no overlap). Scene 2 laid out on a grid (28 DAYS top, RULES tag, one calendar, tag below).
- Fix 4 backdrop (own code): cel-shaded sky bands, 3-tone clouds, 3 parallax layers (sky/far roofs/near roofs), 2-3 tone steps, haze gradient, windows that twinkle, clean bokeh discs, lamp posts.
- Fix 5 puppets (from B): consistent ink contour, cel-shade step, big eyes with highlights, blink (eyelids), head tilt, hand gestures (point, hand to chin), weight shift sway + breathing, mouth flaps on the ASR word windows, one shock reaction (Alfie at 28 DAYS), then thinking, then resigned. A's colours kept.
- Fix 6 from B: calendar pages falling (opener), red crosses stamping in on twos (pairs) over the 28 days, GONE impact (flash, 2-frame shake), paper texture overlay (B paper.jpg, multiply 14%), kinetic mask-rise on 5 YEARS.
- Kept from A: sunburst + zoom punch on 28 DAYS, tags IN THE RULES / ONE ROUTE GONE FOR GOOD, SFX hits on cuts, bokeh, parallax.
- Fix 8: only one calendar per scene, never two overlapping; Alfie no longer fades at the end. Fix 9: tools/anime_finish.js mount() WORKS (grade warm, haze, halation, vignette, grain on twos) and twos() boil on tags/pages. Fix 10: ~0.7 s calm hold after 28 DAYS, 1.25 s tail.
- Skills/tools: hyperframes, collage-skill photos.mjs, gsap, anime_finish.js (own), OpenCV, faster-whisper. Not used: cutout.mjs (film border broke it), depth-parallax, camera-3d-captions.

## Benchmark 12-point (from stills + dense sheet, my reading): ~16/24
1 line 2, 2 shading 1, 3 painted depth 1, 4 colour script 2, 5 light 1, 6 glow 1, 7 camera 2, 8 timing 1, 9 impact 2, 10 DOF 1, 11 finish 2, 12 composition 1.
Weakest 3: (a) glow + DOF (6, 10): no hero glow on 28 DAYS / graduate, no focus pull; fix: AnimeFinish.glow + pull. (b) character shading/motion (2, 8): one shade step, no rim light, tweens are smooth not on twos; fix: stepped ease + rim shape. (c) composition (12): falling pages read as pale grey strips (scaleX flutter + blur), caption repeats the tag text ("one route gone for good" twice); fix: fewer, brighter, square pages; drop the tag or the caption chunk.
## Honest / not judged
Cannot judge motion feel, voice emotion, SFX balance, lip flap sync by eye. Alfie's mortarboard does not show (hair only). Graduate cut-out is posterised B&W 1940s portrait (LOC), face slightly soft. Total 13.6 s. Sun/moon disc is large behind Sam. Characters still paper puppets (no leg motion). Flash frame at GONE is 2 frames full white (intentional).
