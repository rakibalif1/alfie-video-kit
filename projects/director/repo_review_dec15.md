# Repo review, 15 Dec 2026 (nothing installed)

Method: GitHub README pages via WebFetch plus web search. api.github.com returned 403, so LAST COMMIT DATES AND REPO SIZES ARE UNVERIFIED unless stated. No code was read, only READMEs and listings. Licences are as the README states them. Check each LICENSE file before vendoring.

## Per repo

1. petergpt/cpp-3d-styles (already vendored in vendor/cpp-3d-styles)
   - Verdict: USE NOW (already in the pipeline). Upstream: 630 styles + 15 films, 12 commits, skill 33 MB, library 1.1 GB. Our vendored copy has recipe JSONs up to at least id 240 and index.sqlite. I could not tell if it is the full 630, so check the count and whether we have the full library or only the 33 MB skill.
   - Licence: MIT. Excludes third-party material (Apple footage/audio).
   - Take: style recipes and C++ source as a look reference. Port the idea to three.js/HyperFrames. We cannot render C++ films inside HyperFrames directly.
   - Risks: large download (1.1 GB). No keys or GPU mentioned. Style count differs from our copy.

2. doorlessai/explainer-video
   - Verdict: MAYBE-YES (best fit for a style library). 132 deterministic Three.js/WebGL/Canvas templates, 100+ in the style of Vox, Kurzgesagt and 3Blue1Brown; 16:9 and 9:16 reframing; "$0 API bills".
   - Licence: MIT. 1.4k stars, 38 commits.
   - Take: templates for maps, data cards, investigations. These suit visa timelines, fee charts and process maps. Take the code, not the channel branding.
   - Risks: "inspired by" named channels, so keep our own branding. Voice step unclear (README did not say). Not read: last 12k chars of the page. Size and date unknown.

3. Vincentwei1021/video-shotcraft
   - Verdict: MAYBE (read for method only). Remotion product-promo skill: 124 shot recipe cards, QA criteria, beat-sync sound guide.
   - Licence: Apache-2.0 code. Freesound audio files carry per-file licences, some CC BY. BGM has separate attribution files. Remotion needs a company licence in some cases.
   - Take: the shot-card and QA reference docs (text only). Skip the Remotion code and the 5 BGM tracks.
   - Risks: product-launch focus, not explainers. We use HyperFrames, not Remotion. Remotion licence terms.

4. Vincentwei1021/anything2explainer
   - Verdict: SKIP for use. Topic-to-narrated-explainer skill (Remotion, Kokoro voice, subtitles, chapter bar).
   - Licence: PolyForm Noncommercial 1.0.0. Our channel is monetised, so it is NOT allowed without the author's permission.
   - Take: ideas only (9-stage process, 4 checkpoints). Do not copy code or templates.
   - Risks: licence. Also 1-3 hours per video.

5. Vincentwei1021/video-talkcraft
   - Verdict: SKIP for use. Voiceover-driven motion design: word-level alignment, 108 motion cards, camera system, face-safe-area detection.
   - Licence: PolyForm Noncommercial 1.0.0, so commercial use needs written permission.
   - Take: ideas only, e.g. the card index and anti-slideshow camera rules. We already have faster-whisper for alignment.
   - Risks: licence. Optional Fish Audio needs a key (we use Chatterbox anyway).

6. nateherkai/herk-edit-kit
   - Verdict: MAYBE (check licence first). Built on HyperFrames + GSAP: 15 skills, 406 draft motion cards in 2 styles, caption timing and beat-sync validators, silence/mistake cutters.
   - Licence: NOT STATED on the page (a LICENSE file is linked, type unconfirmed). Do not vendor until read.
   - Take: motion cards and caption-timing/beat-sync tools. These match our stack. The cutting tools are for live footage, which we do not have.
   - Risks: author's flow uses ElevenLabs Scribe and Kie.ai (paid, skip). Node 22+ needed. Only 14 commits.

7. bangtutorial/bang-motion
   - Verdict: MAYBE. Agent skill that makes a single index.html "video": openers, kinetic typography, explainer starter files, snap.mjs frame check, export-frames.mjs MP4 export, vo-pauses.html voice-over pause finder.
   - Licence: MIT. 3 commits, so young.
   - Take: explainer starter HTML and kinetic type references. The vo-pauses tool is interesting for Chatterbox pacing.
   - Risks: overlaps with HyperFrames. Optional AE/Higgsfield and image MCPs may be paid, so skip those.

8. remotion-dev/skills
   - Verdict: SKIP. Remotion best-practice skills (captions, maps, etc.). Licence not stated on the page. We use HyperFrames, and Remotion can need a paid licence for companies. We already have remotion-best-practices.
   - Take: maybe remotion-maps and remotion-captions ideas as text only.

9. mromidev/claude-animated-shorts (already vendored as vendor/claude-animated-shorts)
   - Verdict: USE NOW (already linked as cartoon-3d-short). MIT per memory. Not re-checked upstream, since the API was blocked.

## Repos found by name

10. "Vox explainer" = heygen-com/hyperframes-community-skills, skill vox-explainer
    - Verdict: USE NOW (best match). 60-90 s collage-style HyperFrames explainers. This is our channel's collage look, built for our renderer.
    - Licence: Apache-2.0. The README warns community skills can run commands, call networks and spend money, so read SKILL.md first. 11 commits, date unknown.
    - Also in the repo: camera-3d-captions (3D captions, maybe), p5-paint-animation (p5.js is LGPL, which we rejected earlier, so skip). A second copy exists at subclip-app/community-video-editing-skills (not opened).
    - Take: its design vocabulary and templates, adapted for 5-6 minute videos (it targets 60-90 s). Do not use Vox logos or imply Vox made it.

11. "Claude drawing skill"
    - Ambiguous. Search found cloveric/claude-drawing-skill (MIT, via the Subclip copy), alexgreensh/anidoodle, cth9191/animate and iart-ai/javascript-animation. I did NOT open any repo.
    - Verdict: MAYBE for draw-on reveals (maps, signatures, underlines). Ask the owner which one they meant. Our line-art kit already covers most of this, and the owner dropped cartoon line art.

12. "Huashu art motion"
    - No repo by that name found. Closest: alchaincyf/huashu-design. Licence MIT since 2026-05-14 (older articles say non-commercial), so read the current LICENSE. HTML timeline (Stage/Sprite) with render-video.js to MP4 and 6 BGM tracks. 145 commits.
    - Verdict: MAYBE/SKIP. It does the same job as HyperFrames. No 3D or particles. Doubao TTS and AI review are optional cloud features, so skip those. Ask the owner if they meant another repo.

## Sound sources (commercial YouTube)

- Openverse (openverse.org): a search index, not a host. Audio comes from Freesound, Jamendo and Wikimedia Commons. Use the CC0 and CC BY filter only (commercial OK; BY needs a credit line in the description). Never use NC or ND. The uploader sets each item's licence, so log it per file. The anonymous API works but is rate-limited (exact numbers not confirmed). Verdict: USE (search tool for sfx, CC0 first).
- Earshot SFX (youvilleatzebugs.itch.io/earshot-sfx): 498 MB rar, free, "royalty-free", no generative AI. The itch page said it has a License.txt, but I could NOT read the terms. It is unverified whether YouTube monetisation and redistribution are allowed. Manual download only, so ask the owner. Verdict: MAYBE after reading License.txt.
- "Real SFX": no source found by that name. Unverified. Ask the owner for the link. Do not use until the licence is read.
- Already vendored: vendor/sfx_cc0_oga (CC0). Keep it as the default.

## Ranked top 5 for the next UK-guide video

1. heygen-com/hyperframes-community-skills, vox-explainer (Apache-2.0). Read SKILL.md, then run a 15 s test with our collage-skill photos and Chatterbox voice. It is the closest to the collage look the owner likes, on our renderer. Stretch the structure to 5-6 min with re-hooks every 20-30 s.
2. doorlessai/explainer-video (MIT). Pick 3-4 templates (timeline, map, counter/fee chart, checklist) for the "data" shots between photos. Port them into HyperFrames pages and check the licence on the files we copy.
3. herk-edit-kit (only if its LICENSE is permissive). Take its caption-timing and beat-sync validators and a few GSAP cards. Add them as a QA step next to ffmpeg-skill check.py.
4. Openverse CC0/CC BY filter for UI/whoosh/paper sfx, on top of vendor/sfx_cc0_oga. Log credits next to CREDITS.txt. Low effort, immediate gain in sound.
5. bang-motion vo-pauses.html and kinetic-type references, plus cpp-3d-styles recipes for ONE opening title style. Use these only as ideas. Keep the existing pipeline.

Do NOT use: anything2explainer and video-talkcraft (noncommercial licences); remotion-dev/skills (not needed).

## Open questions for the owner
- Which "Claude drawing skill", "Huashu art motion" and "Real SFX" did they mean? Please send links.
- Upstream last-commit dates and sizes were not obtainable (API 403). Re-check with `gh api` when run in a shell.
- Is our vendored cpp-3d-styles the full library or only the skill part?
