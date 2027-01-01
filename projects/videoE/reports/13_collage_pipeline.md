# 13 Collage pipeline inventory + voice pace test (Dec 13 2026)

## 0. Honest finding first
- The "WW2 documentary-collage test the owner loved" is NOT in this container. No build files, no mp4, no spec. Only `/home/user/alfie-video-kit/projects/ww/review/ww2_watch_review.md` exists, and it describes the OLD 3D WW2 and the v2 direction (real PD photos, Ken Burns + parallax cutouts, paper texture, kinetic type, ransom words, a new picture every 3-5 s). Treat the test as unrecoverable. Ask the owner or the previous chat if its files exist.
- What does exist and is usable: `vendor/collage-skill` (MIT, prakhar2603) + HyperFrames, and the Video D line-art engine's "collage cutaway" beat (commit d2d828c, `/home/user/alfie-video-kit/projects/lineart_engine/build_lineart.py`).
- The `style-sampling` "Collage Explainer" template needs HyperFrames Pro sign-in (`templates pull`). Not free, so not usable under the brief's free-only rule.
- The `gbro-collage-broll` skill needs a paid GEMINI key. Excluded.

## 1. How to build a 5-6 min collage video with what we have
Pipeline (collage-skill "Engraving reel", already voice-synced; the only mode that fits a voiced video):
1. Script -> Chatterbox voice (`~/.alfie/cbvenv/bin/python tools/chatterbox_voice.py`, run in a folder with episode.json; gives audio/vo.wav + lines.json). Not Kokoro.
2. Word times: `npx -y hyperframes@0.8.33 transcribe voice.wav` -> transcript.json `[{text,start,end}]`. Fix misspellings or `T("word",n)` lookups throw.
3. Photos: `node vendor/collage-skill/tools/photos.mjs search "<words>" --limit 15`, then `get "File:..." <short>`. Writes src/<short>.jpg + CREDITS.txt. Make contact sheet with `tools/sheet.sh`.
4. Cutouts: `tools/lift` is macOS only (not on this Linux box). Use `npx hyperframes remove-background` (good on people, weak on objects) or `tools/cutout.mjs --tol 30` (prints on white paper). Check on a red sheet.
5. Build: copy `examples/sunset/build.mjs` + `kit/collage-kit.mjs` + `kit/ransom-kit.mjs`; run `sh tools/sfx.sh assets/sfx`. build.mjs is one JS file that writes index.html + sfx.json. Scene format: one `<div class="sheet">` per sentence or two, with `ground()` crumpled paper, a flat colour shape, `sticker()` cutout, `news()`/`grid()`/`doodle()`/`strip()` props, `ransom()` word cut-out, entrances timed by `T("word")`; sheets slide over each other (`sheetUp`/`sheetX`). One paused GSAP timeline `window.__timelines["main"]`, no Math.random/Date.
6. Lint/check: `node build.mjs && npx -y hyperframes@0.8.33 lint .`, `snapshot --at ...`.
7. Render: `npx -y hyperframes@0.8.33 render . --fps 30 --quality high --crf 14 -o renders/video.mp4`, then `node tools/mix.mjs renders/video.mp4 out.mp4 <dur> --voice voice.wav [music.mp3]` (sfx.json cues + voice, loudnorm -14 LUFS). Needs `tools/npm install` once for map.mjs (maps, borderless on purpose).
8. Landscape 16:9 (1920x1080): the "Vox-style" template (`examples/dabbawalas/build.mjs`) is the 16:9 look, but it is built for a silent 12-20 s film, no voice sync. For our 16:9 5-6 min video, adapt the sunset voice-sync approach to 1920x1080 (change data-resolution/size, rework layout).
Reuse list: kit/collage-kit.mjs (enter, pop, slam, drawRoute, count, sheetIn, boil, torn paper), kit/ransom-kit.mjs, tools/photos.mjs, sfx.sh, mix.mjs, map.mjs, chatterbox_voice.py + tools/pron_map_cb.json, tools/asr_check.py, projects/lineart_engine timing.py/qa_lint.py ideas (word-timing, lint for "next video" endings), the `watch` skill for review.
Scripts: `/home/user/videoE/script_v1.md` exists; Video D's mkep script in projects/videoD is line-art specific, do not reuse its visuals.

### Render speed (measured)
- Test: example `sunset` (1080x1920, 30 fps, 19.0 s, 570 frames), `hyperframes@0.8.33 render --quality high --crf 14`, `workerCount 1`, screenshot capture mode, with other workers also running (load avg 3-4 on 4 cores).
- Result: 6m55s for 19 s of video = about 22 s of render per 1 s of video = about 22 minutes per minute of video. Capture was 407 s of the 415 s.
- Projection: 5.5 min video at this size = about 2 h of render if run in one go; 16:9 1080p (2.07 M px vs 2.07 M px for 1080x1920) is the same cost. 720p 30 fps (0.92 M px) would be roughly 2x faster, about 10 min per min (estimate, not measured). Quiet machine may be faster (user CPU time was 11 min, so it is partly parallel inside Chrome).
- Consequences: render per scene/chunk (split the film into 20-30 s compositions, as the old engines did with 10 s chunks), run one render at a time, start early, run in background. Do not plan on more than 1-2 full renders in the time left. Heavy filters (the `#cut` sticker filter, paper-grain SVG filter on every scene) are probably the cost; the `ground` crumple filter is "drawn by a filter". Not profiled.
- Whether `--workers` > 1 helps was not tested (CPU shared).

## 2. Weak spots for a 5-6 min video
1. Scale: the skill's examples are 15-19 s. Nothing proves it holds 330 s; build.mjs per scene is hand-written (~13 KB for 19 s), so a 5.5 min film is about 4-5 KLOC of hand-written markup, with no scene-template layer. Needs a generator: spec JSON -> scene builder.
2. Photo relevance: photos.mjs searches Wikimedia titles only, no relevance check; the old video showed a postbox for "long wait". Visa topics are modern and brand/people heavy: Wikimedia has few free photos of the Home Office portal, BRP cards, visa vignettes, biometric appointments, Skilled Worker certificates. Expect many abstract "stand-in" photos (passports, airports, Heathrow, queues). Needs a per-beat keyword to photo map with a human/frame check. Task 14 (photo bank) covers sourcing.
3. Cutouts: `lift` is macOS-only. On Linux, remove-background is weak on objects; a lot of the photos will have to be framed (taped, stamped, halftone) rather than cut out, which reduces the "cut-out" look and variety.
4. Variety: the example reuses the same scene grammar (paper ground + circle + hero + ransom word). Over 100+ beats it will feel repetitive unless we define 6-8 templates (hero cutout, split two photos, map, big number, list tag, quote card, timeline, before/after) and rotate them. Eye-dive is a one-off.
5. Motion: GSAP entrances only (slide, pop, slam). No continuous camera motion, no Ken Burns/parallax in the kit (a depth parallax tool exists in `/home/user/videoE/tools_try/depth-parallax`, unproven in this pipeline). Photos that sit for 3 s without drift look static; the skill's own rule is "nothing still more than 0.6 s". Add slow scale/pan on every photo and paper-grain movement.
6. Pacing target (change every 2-4 s) means about 90-150 photo beats for 5.5 min; photos need a size >= 1500 px and credits for each. CREDITS.txt must be pruned.
7. Sound: only paper sfx included, no music. mix.mjs loops one music file at 0.3 volume with no ducking. Voice is mixed in `apad`ed full level.
8. Text: kinetic type is ransom-letter words only. Subtitles/captions not part of the kit (use claude-video-caption skill or SRT burn-in).
9. Fonts and GSAP load from the internet at render (owner OK'd). If network drops mid-render, a 2 h render fails; consider caching them locally.
10. Chatterbox word errors (UKVI, GOV.UK, Imphal-type) need pron_map_cb.json entries and an ASR check before building (word lookups depend on transcript accuracy).
11. Data limits: the render is not resumable per chunk by itself. Build segment compositions.
12. Facts and legal items are outside this pipeline (verify on GOV.UK by hand).

## 3. Voice pace test
Files in `/home/user/videoE/reports/13_collage_pipeline/`:
- `vo_normal.wav` (14.25 s), `vo_x1.1.wav` (12.93 s), `vo_x1.15.wav` (12.37 s). Two sentences + a one-line third (two Chatterbox lines, emotion "calm", default voice), through the tool's mastering chain.
- The Chatterbox tool has NO speed/pace option (only per-emotion exaggeration/cfg_weight, `pace` gaps and GAPSCALE for pauses). So speed-up = ffmpeg `atempo` after synthesis. Text used: "Once you apply for a UK visa, most people wait about three weeks for a decision. Your passport stays with you if you applied online." / "Check your application on the GOV.UK page, and keep the confirmation email safe until the decision arrives." (sentence content was invented for the test, not a fact claim.)
- Synthesis speed: about 3.9x real time on CPU (line 2: 23.7 s for 6.0 s audio); the first line was a similar ratio.
- Accuracy check: faster-whisper `base.en` (int8), loaded with the audio as a numpy array because the venv's `av` package breaks on a file path, compared with the script (word-level SequenceMatcher):
  - normal: match 0.988, only "a" missing before UK (that is the "you-kay" spoken form, so not a real error)
  - x1.1: 0.953, "applied" heard as "apply it" (likely an ASR slip at higher rate, or a slight slur on "applied online")
  - x1.15: 0.988, only the same "a"
  - ASR is not a perfect judge. I cannot listen. atempo is pitch-preserving but can add a slight "phasey" tone on s/sh sounds at 1.15; the check cannot detect that. Whole files, pauses also shrink by the same factor (the 0.5-1 s gaps become 0.43-0.9 s).
- Recommendation: atempo 1.1 is safe for speech, 1.15 passed the word check; a human should listen to 1.15 for artefacts before the full voice. Better alternative that keeps natural prosody: shorten the pauses with `GAPSCALE=0.8` and keep 1.0-1.1 speech. Applying atempo to the full vo.wav shifts all word times, so run transcribe AFTER the speed-up.
