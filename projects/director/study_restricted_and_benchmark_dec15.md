# Study of restricted repos (ideas only) + anime-explainer visual benchmark (15 Dec 2026)

Rules followed: the three restricted clones (anything2explainer = PolyForm Noncommercial; video-talkcraft = PolyForm Noncommercial; remotion-dev/skills = no licence) were read for IDEAS ONLY. Nothing below is copied code, prompt text or assets. Every technique is described in our own words and must be re-implemented from scratch in HyperFrames HTML/SVG/CSS/GSAP. Do not paste anything from /home/user/restricted_study into the repo.

---------------------------------------------------------------
## JOB 1. What is worth re-inventing

### 1A. anything2explainer (Remotion, dark motion-graphics explainer)
Method ideas worth re-inventing:
1. Human gates at the cheap points: ask length/language first, approve the narration BEFORE voicing (changing one word later shifts every hard-coded frame), then a 30 s sample before building all shots. We already do script approval + test clip; add "freeze words after voice" as an explicit rule.
2. Shots follow picture units, not sentences: short sentences (under ~3 s) merge into a neighbour as a beat; a shot is a paragraph of 2-4 sentences, with a minimum length. Pause only at paragraph ends, not after every sentence (they found per-sentence pauses felt draggy). Final video runs a few percent longer than raw speech on purpose, as "hold budget".
3. One hero per shot: a clear size tier system (hero / support / label), hero always bigger than a threshold and the only lit/glowing thing; support items never glow. Empty-screen rule: if the biggest object stays small for ~2 s, flag it.
4. "Settle time" rule: after the last element lands, hold ~1-1.5 s before leaving; no new element or camera move inside that hold; camera moves must finish before the hold. Opposite failure also named: elements arrive then sit dead for 3+ s. Fix is a verb-matched continuous action (data flowing, line drawing), never fake floating.
5. Flash/glitch budget: one emphasised keyword per shot, big "set piece" openings at most twice per video. Scarcity makes emphasis read.
6. Chapter boundaries need hand-off: last line of a chapter hints forward, first line of the next points back, first shot reuses the previous hero. No "now we will look at" announcements.
7. Navigation labels (chapter names, HUD) must be plain noun phrases a viewer can understand from the label alone, not metaphors.
8. Narration craft list: open on a situation, one through-line, cause before effect, translate numbers into felt scale, one carrying metaphor, the speaker has an opinion, vary rhythm, jargon after meaning, callback ending, do not describe what the picture already shows.
9. QA gates that are machine-checkable: static script that counts frame coverage holes, counts emphasis effects against a whitelist, and cross-checks every on-screen literal (numbers, names, years) against a fact list; frame-metrics script measuring hero size, glow area, stillness per shot; per-chapter QC reviewers each writing a severity table (high = unreadable/wrong fact/empty screen, mid = off-beat, low = polish). Count-up animations pass through intermediate numbers that look like facts: either blur them or skip counting. Worth re-inventing as our `qa_lint` additions.
10. Multi-agent lesson: one heavy job per worker, workers that already read many images die more often, write to disk as you go.
Visual quality techniques (ideas): consistent dark canvas with a dot/star field, thin white outlines + one accent colour, soft glow on the hero, hard offset shadow on big type, camera push/travel per chapter, tilted planes for layered/hierarchy topics, matrix of dots to show "many".
Caution for us: their look is generic neon-on-black; our brand is the documentary collage. Take the DISCIPLINE (budgets, hold times, QA numbers), not the look.

### 1B. video-talkcraft (talking-head and card-motion system, very large card library)
Method ideas worth re-inventing:
1. Anti-"slide-deck" diagnosis, four root causes: no camera layer, elements die after entrance, hard cuts between scenes, document layout with piled-up info. Their answer: every scene gets a very slow push-in or pull-out (about 4-6 percent over the shot), transitions carry MOTION across the cut (camera speeds up out, settles in), one hero per beat that steps aside when done.
2. Three-plane shot sheet (background / subject / text). Every shot must assign all three; background is never "none" (inherit a slow camera drift at minimum). Good template for our shot cards in JSON.
3. Seven shot types with default recipes (hook, argument, data, evidence, multi-asset, etc.) and a layout vocabulary for several images on screen: hero + two supports, triptych, slider compare, rack focus pair, photo wall dolly, timeline photo strip. Rule: relationship decides layout (main/support, parallel, before/after, sequence). Maps directly to our collage photos.
4. "Evidence" handling: never paste a static screenshot; move the page or camera (scroll tour, stage tour, magnifier, highlighter on a word). Do not combine scroll and zoom. Compute annotation positions from measured DOM boxes, include card padding.
5. Transition rule: every boundary has a named treatment; reuse one transition type consistently per film (5-7 boundaries per 100 s) and keep one "black slam" for the biggest reversal only.
6. Word-anchor system: every emphasis is tied to a word timestamp (beats.json style) and checked: when the word is spoken, is the picture responding within a frame or two? A table of anchor stills is given to reviewers.
7. Review protocol: independent reviewer with fresh context (never the maker, never a forked context), writes findings incrementally to a file with a closing line, 10 minutes without growth = kill and re-dispatch, shard by act when over ~8 shots, final reviewer only for cross-film consistency (layout rotation, repeated cards). Severity P0 (wrong text, unreadable, wrong target), P1 (rule break, layout monotony, same card used three shots running), P2 (taste). Reviewers get a contact sheet + original frames + word-anchor table + sound-audibility report (machine report stands in for ears).
8. Style by domain: derive a style profile from the script (domain, audience, tone), then every neutral component is "skinned" with the same tokens. One accent colour, one shadow type (only for evidence photos), two font weights, alternating light/dark acts as chapter feel.
9. Layout hygiene checklist: edge margins, spacing, alignment, bounding-box overlap, minimum type size, readable at narrow width.
10. Sound: reviewers cannot hear, so ship an audibility report of sfx vs voice.
Visual techniques (ideas): kinetic type with per-character rise, highlighter sweep on a word, hand-drawn circle/underline/scribble, magnifier and picture-in-picture, rack focus, whip-pan and push-through transitions with motion blur, light-streak/over-exposure flip, particle dissolve, count-up with sparkline, number slab, lower-third nameplate, corner-bracket frame, glass cards. For our collage: highlighter sweep, ink underline, magnifier on photo detail, photo wall dolly, timeline photo strip, whip-pan with blur, overexpose flip are the most transferable.
Caution: card library is huge; copying it is forbidden. Re-invent ONLY 6-8 small primitives ourselves (highlighter, underline, magnifier, wipe, whip, push-through, stagger text, counter).

### 1C. remotion-dev/skills (no licence file, so treat as reference-only)
Ideas, all generic and well known:
1. Sub-frame motion blur: render several samples around the current time and average them, with shutter angle control (180 deg default). We can do the same in HyperFrames by rendering N sub-time offsets of a moving layer into a canvas, or cheaply by directional CSS/SVG blur scaled to velocity on fast moves only.
2. Light-leak overlay on cut points, progress animated 0 to 1 and back, seeded so renders are deterministic. We can build leaks with 2-3 blurred radial gradients in screen blend mode.
3. Transition overlap model: scenes overlap on a timeline; transitions have their own duration and overlay layer.
4. Captions as word-level timing data with page grouping, highlight current word. We already have timing; word highlighting per caption page is a small win.
5. Silence detection to trim dead air, sound-effect placement as a dedicated step, colour-correction as a layer, video matting (subject cut-out) to put text behind a person, measuring text before layout (avoid overflow), seeded randomness and deterministic frame functions.
6. Maps and 3D techniques exist but need paid or heavy services: skip.
Value for us: low to moderate. Mostly confirms deterministic-render discipline we already follow.

### Cross-cutting methods to adopt (in our own words, for HyperFrames)
- "Settle/hold" budget per shot (min hold after final element lands) and "dead-time" limit (no element static more than ~3 s without a verb-matched motion or camera drift).
- Hero tiers and a measurable empty-screen rule.
- Slow camera on every shot + motion carried across cuts.
- Shot card = three planes (background, subject, text) + word anchors + named transition.
- Emphasis budgets (one accent/glitch word per shot, rare big openers).
- Static literal-vs-fact-list check in qa_lint, and "count-up shows non-fact numbers" check.
- Independent fresh-context reviewer writing to file incrementally; reviewers get contact sheet + anchor stills.
- Rotation check: no same layout three shots running; no same photo reused adjacent.

---------------------------------------------------------------
## JOB 2. Visual BENCHMARK: "anime-explainer" quality bar

Benchmark = quality bar only. No specific show, character, frame or style is copied.

### Sources and how far to trust them
- Ufotable-style "photography department" is effectively the compositing department; term comes from cel-era layering of plates under a camera. Digital effects, 3D camera, lighting, bloom and after-effects are heavily used in modern anime. [Gizmodo interview with Powerhouse](https://gizmodo.com/netflix-animation-anime-interview-power-house-sam-deats-adam-deats-david-how-2000517324) (secondary, interview, fetched and read; also mentions subtle backlight "light wrap" on characters and diffusion).
- Glow is not a flat blur: real light stays hot near the source, falls off sharply, colour shifts outward; stack several blur radii; halation = reddish halo from light scattering back; bloom = scatter with cyan haze; grain goes over everything last. [Animation Obsessive, "Dangerous Light"](https://animationobsessive.substack.com/p/dangerous-light) (credible hobbyist-expert newsletter, fetched and read; gives no pixel values, so numbers below are OUR starting guesses).
- Grain applied last to unify painted backgrounds, 3D and particles: [Creative Bloq on Danse Macabre](https://www.creativebloq.com/3d/vfx-cgi/how-fusion-studio-and-expert-compositing-skills-brought-the-striking-animation-danse-macabre-to-life) (seen in search snippet only, page not opened).
- Limited animation: ones/twos/threes timing (24, 12, 8 drawings per second), holds, cycles, partial motion (only mouth/eyes/arms move), smear frames for fast motion, cels over a still background. [Wikipedia: Limited animation](https://en.wikipedia.org/wiki/Limited_animation), [Anime News Network lexicon on shot on threes](https://AnimeNewsNetwork.com/encyclopedia/lexicon.php?id=61), [Wikipedia: Smear frame](https://Www.Wikipedia.org/wiki/Smear_frame) (the two non-Wikipedia pages seen via search snippets only).
- UNVERIFIED: "impact frames" (one or two high-contrast or inverted frames on a hit). I found no reliable primary definition and no evidence it measurably raises perceived force; treat as a stylistic option, not a rule. Speed lines, camera shake, parallax, depth of field, colour scripts, painted backgrounds are standard craft knowledge but I did not find a single credible page that confirms studio-specific numbers for them. Do not state numbers as industry facts.
- Honest gap: I did not find a source covering the whole studio process order end to end. The checklist below is built from the sources above plus general craft knowledge.

### (a) 12-POINT BENCHMARK CHECKLIST (score each 0-2, max 24)
Score a still or a 5-10 s clip. 0 = absent or bad, 1 = present but weak/inconsistent, 2 = clearly good.
1. Line and shape clarity: clean, consistent contour weight; silhouettes readable at thumbnail size; flat shapes, no muddy detail.
2. Shading logic: 2-3 hard-edged tone steps (base, shadow, highlight) from one consistent light direction; no soft airbrush gradients on characters/props.
3. Painted-depth backgrounds: backgrounds look like painted or richly graded images with real detail, not plain fills; background softer/less contrasty than the subject.
4. Colour script: palette is limited and chosen per scene mood (warm/cool, saturation shifts between beats); brand palette holds; accent colour only on the point of interest.
5. Atmospheric light: a visible light source logic (rim/backlight, light shafts, vignette, haze/depth fade) so the frame reads as lit, not flat.
6. Glow and bloom done properly: hot core with multi-radius falloff on bright elements only; subtle (never whole-frame fog); optional faint halation on the brightest edges.
7. Camera life: every shot has a slow push, pan or drift; parallax between at least 2-3 depth layers; a controlled shake or whip only on a hit.
8. Timing language: motion is deliberately stepped (on twos/threes feel for subject motion), holds are used on purpose, fast moves get a smear/blur or speed-lines, and big moments get anticipation, a hit and settle.
9. Emphasis moments: at most one "impact" beat per shot (zoom punch, flash/invert frame, shake, speed lines), earned by the narration, never decorative.
10. Depth of field and focus: foreground/background separation (blur or desaturation of the plane not in focus), focus pull where the story needs attention.
11. Unified finish: shared grade, subtle film grain, soft vignette and matching black level across all layers so photos, vector shapes and type look like one image.
12. Composition and readability: one clear focal point, rule-of-thirds or deliberate centring, safe margins, type and captions legible, nothing covers faces, shot rotation (no same layout three times running).

Scale guide: 20-24 = "reads like anime key art"; 14-19 = "anime-explainer target"; 8-13 = "motion-graphics deck"; below 8 = slideshow.

### (b) What is realistically achievable vs impossible (honest)
Impossible for us, free tools, 4 CPU cores, no animators:
- Studio hand-drawn character animation: key poses, in-betweens, cel-painted faces, acting with 100s of unique drawings per minute. Do not promise it.
- Fully hand-painted background art for every shot (we have no painter; generative image tools are paid or not allowed).
- Real photographic lens effects, 3D volumetric lighting at 4K in real time, large crowd animation.
- Anything that needs thousands of unique frames per scene at film resolution on CPU in reasonable time.
Realistic target: the "anime-explainer look" = documentary collage + anime finishing. Concretely:
- Real public-domain photos and engravings (our existing rule) treated like painted backgrounds: graded to a limited palette, softened/blurred background planes, posterised or cel-shaded subjects via CSS/SVG filters, ink outlines drawn with SVG strokes.
- Layered parallax with 3-5 planes, slow camera on every shot, motion on twos (24 fps render with held/stepped values) so movement feels hand-timed.
- Compositing pass on every shot: multi-radius glow on highlights, rim/backlight edge, light shafts, vignette, haze, grain, slight chromatic offset on impacts.
- Emphasis toolkit: speed-line overlays, zoom punch, 1-2 frame invert/flash, small shake, smear-style blur on fast type/photo moves, kinetic type.
- Where characters appear, use partial animation (blink, mouth, head tilt, hand on a held pose) and held poses, not full-body animation. Our faceless explainers mostly need no characters.
Expect roughly 14-17 out of 24 on the checklist, never 22+. Say so to the owner every time.

### (c) 10 TRICKS ranked by (visual gain / effort), with implementation hints
All free, code-only, HyperFrames-compatible, CPU-friendly. Numbers are starting values to tune, not facts.
1. Global finishing pass (grade + vignette + grain), one shared layer over the whole film. Gain very high, effort very low. CSS: overlay div with a seeded noise PNG at 4-8 percent opacity in overlay/soft-light blend, radial-gradient vignette 25-35 percent, `filter: contrast(1.05) saturate(.9)` on the stage; apply once at root so every scene matches. Grain should be last; re-seed per frame (use frame number, not Math.random).
2. Slow camera on every shot + parallax. Gain very high, effort low. GSAP scale 1.00 to 1.05 over the shot duration (rate-based, so it ends when the shot ends); split photo into 2-3 cut-out planes (or a duplicated blurred background plane) and move at different rates (e.g. background 0.6x, midground 1x, foreground 1.3x).
3. Multi-radius glow on highlights only. Gain high, effort low. Duplicate the bright element 3 times with blur 4 / 12 / 30 px, mix-blend-mode screen, opacity 0.5 / 0.3 / 0.2, hot colour at the core and warmer/cooler tint outward. Do not blur the whole frame. Optional faint warm halation: a red-orange blurred copy of only the brightest edges.
4. Stepped timing ("on twos/threes") for subject motion. Gain high, effort low. In GSAP use `steps()` easing or quantise time: `t = Math.floor(t*12)/12` for 12 fps motion on photos/characters while background drifts smoothly. Add holds (frozen frames 6-12 frames) before and after a hit.
5. Photo-to-painting treatment (limited palette, flat shading, soft background). Gain high, effort medium. SVG filter chain: `feColorMatrix` desaturate slightly, `feComponentTransfer` discrete table (3-5 levels) to posterise, a light blur on background plane, then a multiply colour block from brand palette. Test on CPU cost; pre-process stills with ffmpeg/Python once (offline) rather than per frame.
6. Ink outline and shape layer. Gain medium-high, effort medium. SVG strokes with `vector-effect: non-scaling-stroke`, 2-3 px, round caps; hand-drawn wobble via small seeded displacement (feTurbulence + feDisplacementMap at low scale, animated on twos so it boils). Use for highlights on photos (circles, underlines, arrows) and a contour around cut-out subjects.
7. Impact moment kit (zoom punch + speed lines + flash/invert + shake). Gain high on key moments, effort low-medium. Zoom punch: scale 1.0 to 1.15 in 4-6 frames with back-ease, hold, settle. Speed lines: radial repeating-conic-gradient or SVG lines from the centre, 3-6 frames. Flash: white or inverted frame for 1-2 frames (UNVERIFIED as a perceived-force booster, so use sparingly, max once per shot, a few per film). Shake: seeded sine offset 6-10 px decaying over 8-12 frames.
8. Depth of field / focus separation. Gain medium-high, effort low. Blur background plane 3-8 px and desaturate 10-20 percent; rack focus by animating blur between two planes. Avoid blur under 0.8 px (no visible effect in Chromium) and avoid expensive SVG convolution filters on CPU.
9. Light shafts and haze. Gain medium, effort low. A rotated linear-gradient or conic-gradient strip with `mix-blend-mode: screen`, opacity 0.08-0.2, slow drift; bottom-up fog gradient for depth fade. Seeded light-leak across cut points (2-3 blurred radial gradients, ramp up and down over 8-12 frames).
10. Smear and motion blur on fast moves. Gain medium, effort medium. For whip/push transitions apply directional blur proportional to velocity (CSS `filter: blur()` on an axis-stretched duplicate, or SVG `feGaussianBlur stdDeviation="x 0"`), only on the 2-4 frames of peak speed. For true sub-frame motion blur, render 4-8 sub-time samples of a layer to canvas and average; costs 4-8x render time on that layer, so use only for hero type slams.
Order to adopt: 1, 2, 3, 4 first (about one day total, huge gain), then 8, 9, 5, 7, 6, 10.

### How to use this benchmark in the director workflow
1. After the test clip, take 3 stills per scene (start, middle, end) and score them on the 12 points. Put the score in the test report, with the weakest 3 points and a fix per point.
2. Aim for at least 14/24 before the owner sees a test; 16+ before full build. Re-score the final film from a contact sheet.
3. Remember I cannot see motion: stepped timing, camera life and impact beats can only be judged from frame sequences or by the owner. Say this each time.
4. Add three qa_lint ideas from Job 1: hold/dead-time check per shot, hero-size check per shot, every on-screen number must exist in the fact list.

### Open issues and uncertainty
- Web sources are secondary (interview, newsletter, wiki); none give exact studio parameters. All numeric values in this file are starting values.
- Impact-frame effectiveness is unverified.
- Not tested: none of the tricks have been rendered yet; effort and CPU cost estimates are from experience, not measured on this machine. Test trick 5, 6 and 10 for render time before committing.
- Restricted repos: ideas only. The note about "re-invent 6-8 primitives" means writing our own code from our own design, never reading their source while writing it.
