# Study: vendored repos vs. "Netflix/Crunchyroll manga-anime look" (Dec 15 2026)

Target video: "What You Would Face After Your Studies" (SAM + ALFIE, script projects/settlement/rules_video/script_v1.md).
Stack: HyperFrames, GSAP, collage photos, Chatterbox, 4 CPU cores, free only. Nothing was installed or run.

HOW THIS WAS READ (be honest): I read the SKILL.md files in full or in part (vox-explainer, camera-3d-captions, p5-paint-animation, duo, explainer-video, bang-motion, video-shotcraft, huashu-art-motion), the heading list of herk-edit-kit's 5 skills plus 2 sections of hyperframes-video-beats and motion-showreel, the claude-drawing-skill index and its animation chapter (lines 1-60 and 2868-3018), and the heading list of lemo-opuscar DIRECTOR.md and the cpp-3d-styles SKILL.md. I did NOT open the individual lib/*.py, styles/*/STYLE.md, recipes/*.json, reference .md files or any code. Everything marked "(unverified)" below is inferred from names/descriptions. I have not seen any output frame from these repos, so I cannot say how good the looks are.

BIG HONEST VERDICT: none of these repos gives a ready "Crunchyroll look" for two talking characters. Real anime quality = drawn characters with acting, and our line-art cartoon was already rejected (Dec 13). The realistic route to "much closer" is: (a) painted anime-style BACKGROUNDS and colour scripts, (b) anime GRAMMAR (camera, impact frames, speed lines, cuts, held poses, light), (c) characters kept SIMPLE (cut-out paper figures over collage, or hands/back views) so they do not look cheap. Full cel-shaded character acting is not reachable with these tools on 4 CPUs.

---------------------------------------------------------------------
## 1. Per repo

### hyperframes-community-skills (vendor/hyperframes-community-skills/skills/*)
Skills present: vox-explainer, camera-3d-captions, p5-paint-animation, duo, day-in-my-life, prod-by-claude, session-story, x-posting-license.
- vox-explainer/SKILL.md (+ references/vox-collage-layout.md, vox-collage-motion.md, motion-continuity.md, velocity-matched-transitions(-gsap).md, render-safe-seams.md, seam-gate.md, scripts/seam-gate.mjs). Reusable: named collage "recipes" (evidence stack, zoom-isolation, two-panel compare, specimen grid, circle reveal), yellow-circle recurring carrier, measured palette rules, a numeric "seam gate" that checks motion continuity at every cut, contact-sheet-before-build gate (960x540 tiles). This is our collage lane, already close to what we do. Anime relevance: the velocity-matched transitions (motion carried across a cut) are the closest thing here to anime match-cuts. Weight: light (HTML+GSAP, same as our current renders; seam gate starts a local preview server). Risk: Vox palette/Archivo Black is brand-specific (do not copy Vox branding; use BRAND.md). Rating 7/10.
- camera-3d-captions/SKILL.md (assets/kit/cam3d.js, tables.js, finish.js; scripts/prep-take.sh, font-metrics.py; references/worked-film.html, recipes.md). Reusable: deterministic per-frame painter with fake 3D camera, depth groups, hero words hidden behind the speaker via alpha matte, DOF blur, text stepped at 15 fps with ghost motion blur, grain/grade finish. Needs a talking-head plate; we have no live speaker. But the same trick works with our cut-out SAM/ALFIE as the "speaker" (matte is free: it is a PNG with alpha) and cam3d.js gives a parallax camera for any layered scene. Weight: heavy-ish (per-frame canvas painting, 7 ghost samples; the remove-background step downloads a ~170 MB model, not needed for PNG cut-outs). Pinned to hyperframes@0.8.62 while our notes use 0.9.102: version mismatch risk. Rating 7/10 (parallax + text-behind-character is the single most "premium" cheap trick here).
- p5-paint-animation/SKILL.md (scripts/render-anim.mjs, sketches/*.anim.js, p5.brush). Reusable: write-on handwriting, photo repainted as brush strokes, living-painting video. Cost: 5-20 s per frame, clips <= ~10 s only (stated in the skill). p5 is LGPL (we rejected p5.js before, MEMORY Dec 1), so check licence before use in anything redistributed; the skill output is a video, but it is the same concern. Use for 2-3 short hero shots only (e.g. the "28 days" calendar circled in brush). Rating 4/10.
- duo, day-in-my-life, prod-by-claude, session-story, x-posting-license: not relevant (phone-meme plate, social formats). Rating 1/10. Did not read day-in-my-life/session-story (unverified).
Repo overall: 6/10.

### explainer-video (vendor/explainer-video; skills/explainer-video/SKILL.md, styles/INDEX.md, core/*)
132 style templates (README says 100+ YouTube 3D/animation channel looks) in Three.js + canvas; core runtime named in SKILL.md: core/runtime/stage.js, motion.js, physical-world.js, cinema.js, cinema-fx.js, sketch-fx.js, shaders.js; core/audio/tts_align.py; core/render/readcheck.mjs (dual-aspect text-clip QA); core/build-film.mjs; core/cli.mjs. Only vendored: core/build-film.mjs, cli.mjs, repo-ingest.mjs and styles/INDEX.md showed up in my listing, so stage.js/runtime/*.js may be missing from this vendored copy (UNVERIFIED: I could not list core/runtime; SKILL.md says it bootstraps by git clone + npm install, which needs network/node_modules).
Anime relevance: INDEX.md has NO anime/manga/cel/toon style (I grepped; only science/data/maps/product looks). Concrete reusable ideas: (1) "Anti-slideshow camera" rule: wrap every beat in a breathing camera; (2) type budget: one monumental phrase per beat; (3) 14 procedural Foley events (whoosh, stamp, riser, impact...) as a small synthesised sfx set; (4) readcheck.mjs idea: automatically detect clipped/overlapping text at frame edges: we should copy the idea into our qa_lint; (5) real cast shadows + ACES tone mapping in Three.js (physical-world.js) for lit paper/gallery scenes.
Weight: Three.js render on CPU is slow (we already measured ~4 fps per swiftshader process). Risk: engine not self-contained (see above), styles are mostly science/dev looks. Rating 4/10.

### bang-motion (vendor/bang-motion; SKILL.md in Indonesian, references/*.md, assets/starter-*.html, scripts/export-frames.mjs, snap.mjs, kepala-ekspresi.py)
HTML+CSS+GSAP(+Three) motion; MIT. Most relevant parts:
- Mechanical "not-a-slideshow" tests (SKILL.md): grep counts of `class="scene"`/`<section>`; max 2 text levels per scene; Ken-Burns-alone = fail; one persistent visual world per film; transitions must be camera/world moves not fades. Cheap to adopt as a lint.
- assets/starter-explainer-kartun.html and starter-explainer-panggung.html (+ references/kartun-panggung.md): "stage cartoon" = one stage per scene with a jointed rig, camera only inside the stage, 10+ props acting per stage. This is the nearest thing to a cartoon-acting rig that is already HTML+GSAP. Quality UNVERIFIED (not opened).
- scripts/kepala-ekspresi.py: head/expression generator (UNVERIFIED what it outputs; name suggests head-expression sprites). Could give ALFIE/SAM expression swaps.
- references/techniques.md: directional motion blur via SVG feGaussianBlur (sec 2), push-through camera (3), shot sizes (3b), transition hierarchy + menu (4b/4c), light-leak transitions (5), glow (6), background motion-language menu (7c), grainy gradient surfaces (7d). These are the cheap anime-feel FX (blur-streak whips, light leaks, grain).
- scripts/export-frames.mjs: puppeteer frame export (we already have hyperframes render).
Weight: light (DOM/SVG). Risk: Indonesian text (I can read it, workers may need translation hints); `starter-*` files are demos, not libraries. Rating 6/10.

### video-shotcraft (vendor/video-shotcraft; SKILL.md in Chinese, references/pipeline.md, aesthetic-rules.md, sound-design.md, sfx-sourcing.md, music-beat-sync.md, final-review.md)
It is a Remotion product-promo kit: 124 "shot cards" (references/shots/, only partly vendored? my glob showed no references/shots/ listing: UNVERIFIED), an "Ink Press" template. Remotion has no licence for us to lean on (remotion-dev/skills was skipped), and our render is HyperFrames. Reusable as text reference only: shot-card vocabulary (what each motion does), sound-design.md (SFX placement on beats, BGM duck), music-beat-sync.md, aesthetic-rules.md. sfx-source.py uses Freesound (needs account/API: do not use). Weight: n/a (we would re-implement ideas in GSAP). Rating 3/10.

### huashu-art-motion (vendor/huashu-art-motion; SKILL.md Chinese, references/*.md, scripts/*.py)
The most useful repo for DIRECTING discipline, not for pixels:
- references/镜头表模板.md (shot-list template: time | object noun | verb | camera | on-screen text <=8 chars | method) and scripts/storyboard_lint.py: a lint that fails a storyboard with no concrete object per row, 3+ zoom-ins in a row, ending on a text card, too many "accent" moves. Copy this lint idea for our scene specs.
- references/镜头语言.md: camera rules. Key law: stills/slow push for transitions, fast push/slam only for reveals, reversals, key numbers; must go back out after pushing in; vary camera per emotion. This is exactly what anime direction does (hold, then impact). Its numbers were measured from user complaints (102 s film with ~48 zoom-ins = "not smooth").
- 6 failure modes (SKILL.md): PPT paging, copying demos, no concrete objects, dead background, real asset redrawn in code, "AI-smell" (blue-purple gradients, code-drawn cute mascots). Matches our own lessons.
- scripts/film_gate.py (empty-frame detector), qa.py, deliver.py (red/green gate), subzone_gate.py.
- 36 implemented styles + 16 research recipes under references/风格配方/ (INDEX.md; includes 37_rick_morty flat cartoon with semantic-SVG characters, 52_south_park paper-cut). Style cards are not manga/anime; but 37/52 prove "paper cut-out semantic SVG characters" can be acted via parameters. Their engine is scripts/engine (render.py, Playwright). Heavy: Python+Playwright, comparable to HyperFrames. Licence MIT per my notes; individual style cards mention real artists/brands (Rick and Morty, South Park): do NOT use those looks (copyright, monetised channel).
Rating 7/10 (for lint + camera law + deliver gate); 2/10 as an anime look source.

### claude-drawing-skill (vendor/claude-drawing-skill; SKILL.md Chinese 3000+ lines; lib/*.py core.py, anime.py, cartoon.py, flatvector.py, watercolor.py, editorial.py, morph.py, etc.; examples/*.py)
Pure Python numpy+Pillow, no image model. 83 painting styles, deterministic by seed. The anime-relevant ones, per the table in SKILL.md:
- lib/anime.py `Anime` (examples/anime_summer.py: cumulus clouds, country road, power poles, straw-hat girl from behind, ~30 s per frame): cel-flat sky/cloud painting = the exact "painted background with depth" benchmark.
- lib/cartoon.py `Cartoon` (examples/cartoon_toaster.py, ~4 s): blue-pencil underdraw, brush ink line, misregistered flat fills, cel shadows, jittered line per frame (only ink jitters = "boil").
- also relevant: lib/flatvector.py (layered flat colour + shadows), lib/watercolor.py (washes as background under cards), lib/newscollage.py (ransom/halftone collage), lib/popart.py, lib/comic.py (Golden-age comic: Ben-Day dots, onomatopoeia boxes, misregistration = manga-ish impact panels), lib/morph.py (shape morph with onion skin + squash/stretch), lib/storybook (squash-and-stretch small character animation, 151 frames 15 fps, ~0.56 MB gif).
- SKILL.md section 4 (line 2868+) "make animation": `stage()` snapshots + crossfade, and `move()` tweens for real motion; tiles-of-time rule: moving things are hard-cut frames, not dissolves.
Cost: each still 2-46 s on CPU, so a 5:30 film with ~25 painted backgrounds = ~15-30 min once, then it is just PNG layers in HyperFrames (cheap). Per-frame character animation is NOT practical. Risks: mostly Chinese text/comments; I have not run it, so "30 s" figures are the repo's own claims; some styles (Midjourney sref copies etc.) imitate living artists' looks: avoid those; anime look must stay original. Rating 8/10.

### herk-edit-kit (vendor/herk-edit-kit/.claude/skills/*; style-library/registry.json; MOTION_PHILOSOPHY.md; scripts/validate-beat-sync.mjs, preflight.mjs; style-templates/)
Built for talking-head edits (ElevenLabs Scribe is its default: we must not use that; use faster-whisper words instead).
- hyperframes-video-beats/SKILL.md: beat decision (full-screen paper takeover vs glass lower third), pacing: early video no more than 20-30 s without a beat, main 30-45 s, coverage-scan, "SHOW array is the authoritative visible range". Anchored `data-anchor` + validate-beat-sync.mjs enters each beat 0.2 s after / 1.8 s before the spoken word. This is directly what the owner asked for before ("real word timings, card must match words").
- motion-showreel/SKILL.md (11-point grammar): one motif transformed across cuts (maps to our yellow/saffron circle), chapters with HUD, cut on the beat, physical finish (squash, motion blur, bloom, grain, vignette), "accelerate then hold", scripts/beatgrid.mjs, music-grid.mjs, mix.mjs, sfx.mjs, splice-music.mjs (kie.mjs needs paid credits: skip). Good for a 15 s hook montage.
- video-storytelling/SKILL.md: 4 principles + gates + "persistent world" + visual callbacks; reference/patterns/wall-of-slots (geom.py, wall.py). Fits our recurring-object idea (calendar, 28 days).
- style-library/ (registry.json card library with DESIGN.md and tokens) and short-form-video (legacy; short-form-edit is the new one, vendored? only 5 are claimed): useful for vertical Shorts.
Weight: light (HTML/GSAP + node scripts). Risk: kit assumes talking-head footage and paid APIs in places (ElevenLabs, kie.ai): skip those. Rating 7/10.

### cpp-3d-styles (vendor/cpp-3d-styles/code-to-video-cpp; headings only)
SKILL.md: find a look (library/recipes/*.json, ~250 recipes; library/print_study.py), then make/revise a C++ film. A grep of "anime|ghibli|manga|cel|toon|speed line|impact" matched ~187 recipe files by plain substrings (cel matches "excellent", "cell"...), so that count means NOTHING; recipe 136 had 10 hits and is the one to open first (unverified what it is). C++ renderer must be built (compiler + deps) and rendered on CPU: heavy and a new toolchain. Use only as a look/recipe study, not as a pipeline. Rating 3/10 for this video.

### lemo-opuscar-guides/DIRECTOR.md (headings only, as asked)
1 Take the brief, 2 Find a benchmark first, 3 Shape the story, 4 Write the treatment, 5 Prove the look (+ storyboard), 6 Sound is half the film, 7 Rhythm: music grid first, 8 Camera: every shot needs a reason, 9 Performance, 10 The failures we saw most, 11 Before you deliver, 12 Copyright red lines, 13 Maps. Directly usable as the director checklist (already in our DIRECTOR_PLAYBOOK). Rating 6/10.

---------------------------------------------------------------------
## 2. Ranked: 8 best concrete upgrades (recipes)

Common rule for all: keep characters as cut-out PNG figures (alpha), not new cartoon rigs; spend render time on backgrounds, camera, light and FX that are cheap to composite.

### 1. Painted anime backgrounds as once-rendered stills (claude-drawing-skill) , rating 8/10
Why: closes the biggest gap to the benchmark (painted backgrounds with depth) without per-frame cost.
Recipe: (a) read vendor/claude-drawing-skill/lib/anime.py, flatvector.py, examples/anime_summer.py; (b) write 6-8 original scene paintings at 2560x1440 with SEPARATE depth layers saved as PNG (sky, far buildings, mid, near foreground frame) - the lib renders one canvas, so render each layer by calling it with only that group (needs a small wrapper; UNVERIFIED that the API allows layer export; fallback: render the full still plus a hand-cut depth mask); scenes for the script: campus gate, UK street at dusk, Home Office-style corridor, office tower skyline, kitchen table with laptop; (c) in HyperFrames put layers at different Z and move with the parallax camera (upgrade 2); (d) add Bayer-dither + grain from SKILL.md section 4 to avoid banding in dusk gradients. Cost: roughly 30 s per still on one core (repo claim), so under 10 min total; run 4 in parallel. Risk: house style must be ORIGINAL; do not use the "Midjourney sref" style cards. Check every still at full size before use.

### 2. Layered parallax camera with text-behind-character (camera-3d-captions cam3d.js) , 7/10
Recipe: copy assets/kit/cam3d.js, tables.js, finish.js; build each shot as layers (background plates from #1, SAM/ALFIE PNG cut-outs as middle layer, hero word BEHIND the figure, foreground blur layer). Use "whip-in punch-in" for the 28 DAYS hook and "parallax truck" for scene changes; keep captions step-posterised to 15 fps with ghost motion blur only on hero text. Matte is the figure PNG alpha (skip remove-background). Pin hyperframes@0.8.62 for this kit in its own folder if 0.9.x breaks it. Cost: moderate per-frame canvas work; test one 10 s clip and time it first. Risk: kit tuned for talking-head 1080p; our 1280x720 needs W scaling (documented in SKILL.md: lens F = 1326.1*H/1080).

### 3. Anime impact grammar: impact frames, speed lines, hold-then-snap (bang-motion + huashu camera law + herk motion-showreel) , 7/10
Recipe: build a tiny GSAP/SVG library `impact.js`: (a) impact frame = 2-3 frames of high-contrast ink/white inversion (CSS `filter: invert(1) contrast(2)` on the photo layer) with a radial speed-line SVG (generated from a seeded rnd(); no Math.random per our lint rule) used ONLY on reveals: "28 DAYS", "£50,271", "ONE CHANCE" (max 5 per film per huashu rule); (b) before each impact: 6-10 frames of near-stillness + a tiny push (anticipation); after: a pull-out; (c) directional whip blur between scenes using SVG feGaussianBlur from bang-motion references/techniques.md section 2; (d) light-leak transition from section 5 on emotional turns. Cost: light. Risk: overuse = comic look; cap the count in the lint (upgrade 7).

### 4. Colour script + lighting per act (lemo-opuscar DIRECTOR.md sec 8-9 idea + claude-drawing anime sky palettes + BRAND.md) , 6/10
Recipe: write a 6-row colour script table in the plan (act | time of day | palette from BRAND.md | key light direction | grade). e.g. hook = cold navy night + one saffron highlight on the date; honesty/angle = bright cream; "your sponsor can block you" = desaturated teal + red accent; 28-day window = warm dusk. Apply as one CSS grade layer per scene (`mix-blend-mode: multiply` colour wash + vignette + grain from explainer-video finishing ideas) and shift sky/background paintings (upgrade 1) to match. Cost: nearly free. Risk: palettes must still pass contrast checks for captions.

### 5. Shot-list lint + readcheck (huashu storyboard_lint idea + explainer-video readcheck.mjs idea + bang-motion anti-PPT greps) , 6/10
Recipe: extend projects/lineart_engine/qa_lint.py or write projects/director/shot_lint.py that fails when: a row has no concrete picture noun; 3 pushes in a row; the last shot is a text card; text nodes per scene > 2 levels; more than 5 impact moves; any card overlaps a face region (already owner rule); text bbox clipped near frame edges (copy readcheck logic by running Playwright, getBoundingClientRect on every `.txt` element at 3 timestamps). Cost: light, catches the owner's recurring complaints.

### 6. Word-anchored beats with validator (herk validate-beat-sync.mjs + hyperframes-video-beats) , 6/10
Recipe: output Chatterbox word times with faster-whisper (not ElevenLabs), put `data-anchor="exact phrase"` on each card/stamp, run node vendor/herk-edit-kit/scripts/validate-beat-sync.mjs <project> so each beat enters 0.2 s after and 1.8 s before its word. Add rule: no more than 20-30 s without a beat early, 30-45 s in main body (script's 5:30 length: roughly one beat every 2-4 s anyway). Cost: light. Risk: script may assume transcript JSON from Scribe; adapt format (UNVERIFIED).

### 7. Rhythm and sound pass (herk motion-showreel beatgrid/music-grid + video-shotcraft sound-design + explainer-video Foley list + DIRECTOR.md sec 6-7) , 5/10
Recipe: for the 15 s hook and any montage, run beatgrid.mjs on our (free, CC0/synth) music to snap hard cuts to the grid within 2 frames; use whoosh/stamp/riser/sub-drop from our existing sfx_cc0_oga set placed on impact frames; keep music 26-30 dB under voice (owner rule). Skip kie.mjs, sfx-source.py (Freesound key) and any paid service.

### 8. Hand-drawn write-on and paint accents for 2-3 hero shots only (p5-paint-animation or claude-drawing `stage()` snapshots) , 4/10
Recipe: for "circle the date on the calendar" and "HC 791 highlighter" use either p5 handwriting (<= 10 s clips, 5-20 s per frame, check p5 LGPL before shipping) or cheaper: SVG stroke-dashoffset draw-on in GSAP over a real calendar photo (free, zero render risk). Prefer the SVG version; only try p5 if a test frame looks clearly better.

---------------------------------------------------------------------
## 3. What is NOT worth doing (for this benchmark)
- explainer-video's 132 templates and cpp-3d-styles: no anime/manga look found (grep of INDEX.md); heavy renderers; low payoff.
- video-shotcraft: Remotion/Chinese product-promo; text-only value.
- Character animation by code (rigged cartoon people): our own history says it gets rejected; cheaper to keep cut-out figures with a few poses (idle, talk, react, point) + head tilt + eye blink swaps and dramatic lighting/camera.
- Copying named looks (Rick and Morty, South Park, Midjourney sref cards, Vox): copyright/brand risk.

## 4. Open issues / unverified
1. Could not list files inside explainer-video/core/runtime and video-shotcraft/references/shots (only part of the tree was shown); check before relying on them.
2. All "seconds per frame/still" numbers are the repos' own claims, not measured here.
3. The claude-drawing lib API for per-layer export is unverified.
4. camera-3d-captions pins hyperframes@0.8.62; our notes use 0.9.102.
5. No frame from any of these tools has been viewed; first step should be one 10 s test clip combining #1 + #2 + #3 + #4 and a frame sheet.
