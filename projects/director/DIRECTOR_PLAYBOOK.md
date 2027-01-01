# Director playbook (permanent, owner rule Dec 12 2026)

For EVERY video, when the owner gives an idea, Claude is the director and drives it.

1. Research what people search for now and why the topic is relevant today. Look for a never-heard-before angle; drop irrelevant or crowded angles.
2. Write a director's plan for the owner: hook (first 2 s), the angle and why it could spread, a beat outline, the look, and which skills or tools give the best result and why.
3. Make a short test (30-50 s) and review it frame by frame with the watch skill (`--no-whisper`): hook microscope, cuts per minute, words matching pictures, copy-paste errors.
4. Show the owner the plan, the test and an honest list of weak spots. Wait for "go".
5. Production: Opus directs and reviews; Sonnet workers build from a shared queue (/team). Run the watch-skill review again on the full cut before sending.

House style that worked (WW2 v2 test): documentary collage. Real public-domain photos and maps with credits, a picture change every 2-4 s cut on the words, kinetic type, no copy-paste outros.

## Trigger
Any new chat reads MEMORY.md, so this rule is always on. Owner can also start with: `Director mode: <one-line idea>`.

## Channel audit (Dec 12 2026, @desithinkersuk)
- 8 long videos, 3-56 views (best: First 30 Days in the UK, 56). ~15 Shorts, about 8 titled "Untitled video".
- Problems: topics jump (UK newcomer guides, student money, WW1, pyramids), so YouTube cannot find one audience; channel name "Desi Thinkers UK" fits newcomer/student guides, not world history; Shorts without titles; long 10-14 min videos for a brand-new channel.
- Plan: pick ONE lane per channel (UK newcomer/student life = matches name and best performer); history on a second channel or as a clearly separate series; title every Short and link it to a long video.

## Style library step (owner rule Dec 13 2026)
In step 2 (the plan), always search the C++ 3D Styles library (github.com/petergpt/cpp-3d-styles, MIT, 630 looks): skill `code-to-video-cpp`, vendored in vendor/cpp-3d-styles (recipes + index, no preview clips). Run `python3 scripts/styles.py find "<look>"` from the skill folder, `show <id>`, `sample <id> ./ref.mp4` for motion. Pick a style only if it fits the topic; say why in the plan. Also check the other installed skills (kinetic-typography, chart-animation, earshot, video-qa, depth-parallax, rembg). Ignore the repo's "GPT reviewer" step: our review = video-qa + watch + dense sheets.

## Thumbnails (owner ask Dec 15 2026)
After the full video, make 3 punchy click-bait thumbnails (true, question-style) with the recipe in projects/driving/thumbs/README.md (html + playwright, brand palette) and put them in the upload pack.
