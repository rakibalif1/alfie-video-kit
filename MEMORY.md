# Project memory (read this first in every new chat)

This repo is public. It holds decisions and preferences for the owner's video project. No personal details belong here.

## The project
- Series format: **MONEY STORIES** = 60 to 90 second animated retellings of real UK money events (Northern Rock bank run done as episode 1). Always: a busy colourful screen (live news screens, tickers, infographic cards, crowd that reacts), the same cast (Alfie the viewer's stand-in, the posh Narrator, supporting characters), a real fact behind every story, a motivating end and "This is not financial advice." Idea list: Black Wednesday 1992, South Sea Bubble 1720, Barings 1995, inflation, compound interest, Bank of England rates.
- Faceless YouTube / Shorts channel. Topics: money, banking and trading explained simply (UK context), plus short story-style videos.
- Everything is made with code and free tools: no paid APIs, no ElevenLabs, no credits.
- The owner is not a prompt expert: they give a one-line idea, Claude turns it into the script, plan and video. They do not want to repeat themselves.

## Owner's rules (follow always)
- **Use the whole arsenal, not one tool.** The owner liking one look (HyperFrames pop-art) does NOT mean we only use that. For every video pick the best tool or combine tools: Alfie 3D kit, HyperFrames, OpenMontage (ink, mocap walks), Lemo-Opuscar (painterly and broadcast styles), ClaudeAnimationBase, explainroo, our own code (ambient sound, fog, particles). Choose per video and say why.
- **Use as FEW TOKENS as possible without lowering quality (owner, Dec 2026):** reuse existing projects and kits, detailed briefs, few review images, short worker reports, no repeated reading of big files.
- **Length is flexible, story quality is everything (owner, Dec 2026).** Never cut a story to hit a time. A longer film is fine if the narrative earns it. Judge every story on: specific sensory detail, slow rising dread, a strong ending, original folklore texture, and read-aloud rhythm. Show the owner a premise and a beat outline before writing the full story.
- **Ghost-story direction (Dec 2026):** entertainment, not logic or science. The WORDS are the strong side: Bengali and Indian ghost-story style, rich atmosphere and surroundings, slow low calm narration, no loud jump-scare voice. Visuals support the mood, they do not try to scare. 5-minute videos. Original stories only (folklore motifs are fine, no copying of published stories).
- **Name every delivered file with the tool/skill that made it** (for example queue_hyperframes.mp4) and say in the caption which skill or tool was used. Never send several files all called out.mp4.
- **Always show a progress bar** in every status update (for example [██████████░░░░░░░░░░] 50%, with what is done, what is running and time left).
- **/team = 4 workers always busy**: shared work queue in a job folder (tasks/, claims/, shared/brief.md, shared/protocol.md); finished workers claim the next free task; free workers help (QA, logs, split renders); the manager is never idle either. See skills/team/SKILL.md.
- **Ask questions whenever in doubt.** Do not guess.
- **Be honest**: say plainly what is weak, untested or unproven. Never claim a video is good without having checked frames. Claude cannot watch or listen to video, only inspect frames and files.
- **Hook first**: the first 2 seconds must be a threat, a mystery or a shocking true fact. Never "Today we learn what X is". Avoid crowded, generic topics.
- **Scripts must not be rushed**: 60 to 90 seconds, clear for a beginner: hook, why it matters, one plain definition, one worked example with real numbers, twist, recap, motivating end.
- **Facts**: verify with real sources, UK context (pounds, Bank of England, FSCS). Never invent numbers. End money videos with "This is not financial advice." Never promise profits or get-rich-quick results.
- Original stories only. Take inspiration from themes, never copy someone's post or script.
- Quality bar: the owner rejected stiff animation. Characters must move their whole body naturally. Check frames before saying a video is good.
- Video size: 720x1280 (9:16) is fine. No 2K or 4K needed.
- Save tokens: write only `episode.json`, run `make.sh`, do not read the kit's source unless something breaks, one video per chat, show the script and wait for OK before the long render.
- Keep what is saved on the account: the setup script is on the Default cloud environment. It has a 100-line limit, so keep it small and test any change before saving.

## Characters and voices (all free)
- **Alfie**: young male, anime style (HairSample_Male, orange hoodie look), voice `am_michael` (young American, chosen by the owner, with emotion tags). Series hero.
- **The Narrator**: posh British (Sakurada_Fumiriya), voice `bm_lewis`.
- Supporting: Vivi (Vivi, voice af_bella), Ms Rubin the manager (Victoria_Rubin, voice bf_isabella). More CC0 characters are listed in `characters/LICENSES.md`; toy-style ones were only tested standing still.
- Voice codes in episode lines: N narrator, A Alfie, V Vivi, R Rubin, S, C extras. Override per episode with `"voices"` in episode.json.
- The old name "Pip" and the Hindi-based voice were dropped. Stickman style was replaced; it is still available as github.com/artemnovitckii/claude-animation-skills (tested commit 86f70106c9aeae1334184467da5776c533ada3bc) if the owner wants it back.

## How videos are made (the kit in this repo)
- `skills/alfie-video/SKILL.md` has the full instructions and the episode.json format. Examples: `examples/inflation`, `examples/bank-run` (a 4-character story with 3 sets, walking and camera moves).
- Pipeline: `make.sh <episode-folder>` makes voices (Kokoro), timing, renders with three.js + @pixiv/three-vrm in headless Chromium, mixes audio. Output `out.mp4`.
- Movement comes from real recorded clips (Quaternius Universal Animation Library, CC0) retargeted onto VRM characters by `web/retarget.js`.
- Rendering is CPU only: about 5 frames per second at 720x1280 (a 90 s video takes roughly 9 to 10 minutes). Run it in the background and wait.
- Use `CHROME=/opt/pw-browsers/chromium` (set in the environment). Run long jobs with `setsid nohup`, not in the foreground.

## Feedback history
- Round 1 (stickman/old kit): stiff animation rejected. Round 2: real recorded movement accepted as a big improvement.
- Round 3 ("The Queue" story): narrator and Ms Rubin voices were fine; Alfie's voice (am_echo) was flat with no emotion, so it was replaced (emotion tags added, new voice being chosen by the owner). Staging was "dull and gloomy": the owner wants an epic, busy, colourful, information-rich world with many people of different races, modern clothes, costume changes, lots of props. The kit now has crowds, costumes (colour tints), a lively city street and bank interior, moving traffic, live screens and animated infographic cards.
- The owner wants to be asked what makes the video unique and wants ideas offered.

- Round 4: the owner found the 1-2 minute topics (inflation, bank run) not interesting or successful. Wants 5-minute widescreen videos plus vertical Shorts cut from them, better scripts and descriptions, richer skies and floors, characters higher in frame, and a Bangla version.
- Bangla: Kokoro has no Bangla. Meta MMS-TTS Bengali works on CPU but is non-commercial (test only). Indic Parler-TTS (Apache-2.0, commercial OK) is gated on Hugging Face: needs the owner's free account, accepted terms and a token. A working venv recipe is torch==2.11.0 + torchaudio==2.11.0 (CPU) + transformers 4.46 + parler-tts from git. Bangla captions need a Bengali font in the container (none installed yet).

- Round 5 (direction change): the owner and their friends found the money/banking topics generic and boring, so those are dropped for now (Bangla also paused). New idea: gaming-related Shorts (GTA 6 funny TV shows, radio, NPC moments). Rule: do NOT download or re-upload other people's streams or videos, or Rockstar's audio and music, without permission. Legit routes to offer: own gameplay captures (check Rockstar's current fan-content policy), permission-based clipping with credit, platform clip/remix tools, or ORIGINAL animated parody of GTA-style radio, TV and NPC humour using our kit (no Rockstar names, logos, characters or music).

- Round 6: the owner chose the ORIGINAL PARODY route (own jokes, GTA-style radio / TV / NPC humour, no Rockstar or streamer content) and can also record their own GTA 6 gameplay (a clip-cutter for their own footage is a possible later tool). First episode: examples/sunny-bay-radio (DJ Rick Neon, Intern Alfie, Brenda), 57 s widescreen plus two auto-cut Shorts.

- Round 7: the owner watched Sunny Bay Radio and rejected it ("awful, drop it"). Dropped so far: money/banking explainers, Money Stories, the original GTA-style parody. LESSON: do not invent topics, jokes or formats blind and then render them. First get a concrete reference from the owner (channels or videos they want to resemble in FORMAT, not content), or the topic and key ideas from the owner, then show a short outline, then produce. Keep the production kit (characters, animation, sets, voices, Shorts) as a tool; the content direction is still undecided.

## Extra skills installed (owner's request, all reviewed before install)
- Installed every new session in the background by the setup script: explainroo, linkedin-marketing (contains 12 LinkedIn sub-skills), remotion-to-hyperframes, slideshow, gbro-collage-broll (needs a paid GEMINI_API_KEY, built for Codex), claude-video-caption (Whisper captions), lemo-opuscar (downloads its library from its own GitHub on first use), 12 Reactive Resume career skills (resume-builder, accomplishment-inventory, healthcare-resume, resume-bullet-writer, resume-tailor, resume-proofreader, resume-content-guide, cover-letter-writer, application-answers, interview-prep, mock-interview, job-application-manager). Also hyperframes core + remotion-best-practices.
- NOT in the automatic setup: directing-stickman-videos (kaomei/stickman-video-director, skill folder 555 MB). Install on demand: npx skills add kaomei/stickman-video-director --skill directing-stickman-videos -g -y -a claude-code
- Third-party skills run with full agent permissions; review new ones before adding.

## Ghost-story pipeline (first film: "The Fifth Call", 5:58, delivered Dec 2026)
- Saved at projects/ghost-fifth-call (story in episode.json, scene files src/s_*.js, atmosphere kit src/kit.js, build.py, snap.cjs, team-brief/). Voice: `N[story]/[hush]/[dread]`, `W[old]`, `G[ghostly]` (echo) with pauses `{1.3}` via tools/two_voice.py; sound bed from tools/ambience.py (rain, frogs, crickets, wind, drone, heartbeat, thunder, birds, all synthesised); pad voice with 3 s lead and 5 s tail; scenes timed from tl.json by build.py; render with `npx --yes hyperframes@0.9.102 render . -o out.mp4 --workers 3` (about 15 minutes for 6 min); normalise loudness with loudnorm I=-16.
- How it was made fast: 4 workers on the shared work queue built 7 scenes plus cards in about 10 minutes (each scene one file, own snapshots via snap.cjs). Lessons: snap tool must hide scenes outside their window; give every scene a storyboard with beats; leave the bottom 130 px free for captions.
- Known weaknesses: silhouettes are simple, characters tiny in wide shots, flat rooster and hands in dawn, telegram text, size jump between room and dark scenes, narration 5:50 is longer than the 5:00 asked. I cannot hear or watch video, so voice quality and pacing are unchecked: ask the owner.

## Film 2: "The Signal-Man" (Dickens retold, 12:02, delivered Dec 2026)
- Saved at projects/signalman (episode.json, cues.json, src/s_*.js, kit.js with railway helpers, team-brief, team-tasks, script in projects/signalman/script.md). Owner chose it from a list of famous British ghost stories and wants: British style = hook at the start, slow patient build, twist at the end. Public-domain classics are fair game (Dickens, M. R. James, W. W. Jacobs); retell in our own words.
- Token-saving method that worked: reuse the previous project and kit, one shared brief plus detailed per-scene storyboards, workers write one scene file in one go and review only 2 contact sheets, 4 workers built 8 scenes in about 6 minutes (about 90k tokens each), manager reviews with 3 contact sheets, render 4 workers about 27 minutes for 12 minutes of film. One narrator reads everything (classic BBC reading style); only the ghost cry (echo) and the driver get other voices.
- Other ideas on the list: The Monkey's Paw, Casting the Runes, Borley Rectory (real legend), Oh Whistle and I'll Come to You, The Turn of the Screw.

## DECISION (owner liked row 3): the HyperFrames pop-art look is the preferred visual style for now
- Saved as projects/hyperframes-queue (flat SVG figures from src/rig.js with arms, legs and flapping mouth; bright pop-art scenes with sunburst, halftone dots, wipes, news ticker, gauge, timeline, shield, rule cards, confetti). Build: `cd projects/hyperframes-queue && python3 build.py` (joins src/*.js into index.html), then `npx --yes hyperframes@0.9.102 render` (CHROME=/opt/pw-browsers/chromium). Skills used: hyperframes, hyperframes-cli, hyperframes-registry, media-use. It was made by a Sonnet worker in about 15 minutes plus a 2 minute render.
- Known weaknesses to fix next: caption timing is estimated by letter count (Whisper models would not download), figures move stiffly, ticker text is tiny, 42 overlap warnings from `check`, one big index.html, captions sit below the safe zone. The topic itself (bank run) is still not a proven winner: ask the owner for the next topic.
- The Alfie 3D kit remains available for acting 3D characters.

## Tool comparison on 'The Queue' (same script and voice; workers judged from stills only, owner has the files)
- Alfie kit (baseline): the only one with real acting 3D characters; best so far. Recommended main tool.
- hyperframes 6/10 (busy colourful flat SVG figures, ticker, wipes); openmontage 6/10 (ink stick figures with real mocap walks, busy 7); lemo-opuscar 6 looks / 2 funny (broadcast-news look, no people, landscape); claudeanimationbase 6 look / 4 fit (hand-painted mascot, very slow, 10 s excerpt only, 2.2 h for 80 s); explainroo 4/10 (slides); moneyprinterturbo 3/10 (only re-cut footage; needs Pexels and LLM keys).
- Ideas to borrow: lemo-opuscar news strap, stamps and breaking chart; openmontage mocap walk cycles; hyperframes wipes and ticker. Files were in /home/user/compare (gone when the container resets).

## Extra tools (installed on request; reinstall with tools/install_extra_tools.sh [cab|openmontage|mpt|all])
- **ClaudeAnimationBase** (JohnHeibel): p5.js hand-drawn style animation of a small character; node render.mjs; about 8 seconds per frame on CPU (very slow), use --soft-gl; read its ANIMATION_GUIDE.md.
- **OpenMontage** (calesthio): agent-driven video production framework with 141 skills, local to /home/user/OpenMontage (do not copy its skills to the global folder: they would bloat every chat). `make preflight` showed free tools for analysis, audio processing, character animation, subtitles and video post; text-to-speech, video generation, image generation and music need API keys or extra models (the free Piper voice is installed but reported unavailable until a voice model is added).
- **MoneyPrinterTurbo** (harry0703): script-to-stock-footage video app (Streamlit/FastAPI). Needs the owner's own LLM key and Pexels/other stock key in config.toml; default voice is a cloud service. Not run yet.

## Known weaknesses / to do
- No chair prop for sitting; eyes do not follow anything; lip-sync follows loudness only; some gestures are approximations (e.g. shrug).
- Background characters and crowds are not built yet.
- Voice cloning from the owner's own recording is a pending experiment (idea: Chatterbox, MIT licence; keep the reference clip in the owner's Google Drive; untested).
- The kit lives on branch `kit-v1` of this repo; the setup script clones that branch. Do not delete it.

## Keeping this memory current
- At the end of a chat, add new decisions and lessons here. If the repo is attached with push access, commit to branch `kit-v1` and push. If not, show the owner the exact lines to add.
- Never put secrets, emails or personal details in this file.


## Signal-Man v2 (Nov 28): owner said v1 "not good enough to upload" (video, animation, voice)
- Voice: tools/drama_voice.py (Kokoro, slower 0.76-0.90x, clause phrasing, pauses by punctuation/weight, scene-change breath, storyteller EQ chain). Env GAPSCALE tunes pauses without re-synthesis (line cache in audio/cache). 0.55 gave 15:05. Chatterbox works in /home/user/cb venv (py3.11, torch 2.6 cpu, needs setuptools<81 for perth; ~4-5x slower than real time; clone a British Kokoro clip as reference) but owner chose Kokoro; keep as an upgrade path.
- Look: projects/signalman/src/kit2.js = puppet() articulated figure (head, 2-seg arms/legs, rim light, breathe/head/arm/walk), breathFog, lightCone, motes. head.html adds grade (lifted blue shadows), letterbox bars 34px, caption scrim; captions bottom-anchored, max 9 words/chunk (fixes clipping). Scenes with absolute seconds must scale by D/OLD_D.
- Team v2 job: 4 Sonnet workers, shared queue, 7 scene tasks, ~10 min each, ~140k tokens each. Render: 913 s at ~8 fps with 3 workers (~50 min). No render range option: for a sample make a trimmed copy of the project.
- Owner cannot describe visual faults; show frames/clips and ask "what feels off", I can inspect frames but not hear or judge motion.

## New direction (Nov 28): "Your First 30 Days in the UK" newcomer guide
- Owner wants an immigrant-to-UK guide: SIM (no contract), no new phone/laptop, bank, NI number, GP, voting, Indeed/Maps/bus apps, other essentials. Script is the power: detailed on-screen directions, pronunciation, emotion tags (surprised, sad, angry). Draft v1 at projects/ukguide/script.md (13 scenes, ~1,960 words, fact-check table). Owner's message ended mid-sentence at "The man is ignored by ..." (ask).
- Facts the owner had slightly wrong: NI number can only be applied for after arriving, is free, and is not needed to start work; voting is not for all residents (depends on nationality, registering when ineligible is an offence); BRP is replaced by eVisa + share code.
- Style plan: bright pop-art HyperFrames explainer (the liked style), warm narrator, character voices for scam moments; voice tool needs presets surprised/cheer/sly added to tools/drama_voice.py EMO.
- OWNER RULE (UK guide videos): always state the publishing MONTH and YEAR only (variable {{MONTH_YEAR}}), never a date; show a corner badge "Info as of <month year> · Always check GOV.UK"; spoken safety note near the start and end; per-step CHECK tags with official links; description + pinned-comment disclaimer; re-check facts within 24 h of upload and every 3 months. Script v1.1 has all of this.
- UK guide decisions (Nov 28): narrator = Kokoro bf_isabella, warm/inviting but only slightly (EQ warm chain, -0.5 to -1 semitone, quicker pace than ghost film ~150-160 wpm). Owner approved script v1.2. Owner asked for Gojo/Goku characters: REFUSED (copyright, monetised channel) and offered ORIGINAL anime-style cast instead: Kiran (mentor/Fixer), Chidi, Rahim, Amina, Priya, Kofi (newcomers), Mr Deal, Slick Sid, Mr Rush, Officer Fake (scam villains). Kit: projects/ukguide/src/anime.js (animePuppet with blink/talk/emote on top of kit2 puppet). Never use third-party anime/cartoon characters.
- UK guide v1 DONE (Nov 28): out file your_first_30_days_in_the_uk_hyperframes_pop-art_anime-cast_kokoro-isabella.mp4, 14:15, -16 LUFS. Pipeline: script.md -> mkep.py -> episode.json -> tools/drama_voice.py (say/pace/pitch/chain) -> timing.py -> popmusic.py (music + sfx cues from window.SFX) -> HyperFrames render (workers 3, ~26 fps, ~15 min) -> loudnorm. 4 workers built 13 scenes from the shared queue; they hit the WEEKLY LIMIT (resets Dec 1 02:00 UTC) before finishing, I finished the QA myself.
- LESSONS: HyperFrames render stalls at 0 frames if lint has errors: no Math.random() in page code (use seeded rnd()), no fonts without @font-face (Impact). Run `npx hyperframes lint .` before rendering. Pop-art scenes render ~26 fps (ghost scenes ~8 fps). More agents do not speed up renders (CPU bound, 4 cores). Always keep a unique, tool-named output file.
- To change the month: edit MONTH in mkep.py, re-run drama_voice (cache keeps other lines), timing, build, music, render.
- Part 2 (jobs) DONE Nov 28: how_to_get_a_job_in_the_uk_part2_*.mp4 (11:58). Built with buildScene() description layer (pop.js) because agents were blocked by the weekly limit. Owner then asked for a richer ILLUSTRATED style: characters in real clothing matched to people (South Asian: salwar kameez+hijab/saree/kurta; West African: kaftan+kente/Ankara+gele; British: blazer/jumper), proper body motion + expressions (blink, smile, angry, laugh), and backgrounds where nothing is plain (sky with real-looking birds + planes, traffic keeping LEFT, pedestrians, bins, litter, shops with real UK names as plain text only, hidden gags). Kit: projects/illus/illus.js (illus(), ICAST). Team job folder /home/user/illus-job (sky, street, shops, gags, brands tasks). Brand rule: real names only as plain text in own lettering, never next to negatives, switch window.NO_BRANDS, description disclaimer.
- Nov 28 pm: owner said the illustrated test "has so many flaws": pedestrians vs heroes different sizes, unnatural body movement, "UK"/"SIM" sound weird, buildings should be only 2 floors. Fixes: shared ground-plane scale (projects/illus/perspective.js, scaleAt(y); pedestrians are real illus() characters), natural-motion layer in illus.js (anticipation, overshoot, overlap, weight shift/contrapposto, eyes->head->torso turns, slow blinks, cloth drag), Rhubarb lip-sync (illus api.lipsync, tool in /home/user/illus2-job/tools/rhubarb), two-floor UK buildings, camera cuts wide/medium with softened (35% desaturated, 1.3px blur) background. Research playbooks: projects/illus/research/*.md.
- PRONUNCIATION: tools/pron.py + tools/pron_map.json (use say_text(text) for TTS). Root cause: "U.K." with full stops is read "you, Kay" with a pause; "SIM" was spelled as letters. Use "U K" and "Sim". Check pronunciation with faster-whisper (venv /home/user/illus2-job/venv, feed a float32 16 kHz numpy array: av decode is broken there). Parts 1 and 2 were rendered BEFORE this fix; re-record their lines with say_text if owner wants.
- Agent limits: Sonnet agents hit a weekly limit once and a 5-hour limit once during long team runs; if workers fail with rate_limit, finish the work solo.
- OWNER RULES (Nov 28 pm): (1) every chat reply = ONE short sentence, no repeating; (2) stop working at ~90% of the usage limit to leave a 10% buffer, resume after reset (Claude cannot read the usage meter: work in small steps, pause on any limit warning, owner says when ~85%); renders cost no usage. (3) Owner liked the illustrated style (projects/illus). TODO when owner says go: rebuild Part 1 (UK arrival guide) and Part 2 (jobs) in the illustrated style with pron fixes (tools/pron.py), re-render both.
- OWNER RULE: whenever the owner asks to install something, ALSO add it to the cloud environment setup script (update_environment, keep within 100 lines / 200 bytes per line) and say so in one line. Installed so far this way: lavish (kunchenguid/lavish-axi, skill lavish). Not yet in the script (installed ad hoc by workers): Rhubarb Lip Sync 1.14.0 (GitHub release, Linux) and faster-whisper venv; add when needed.
- cinematic skill (Ghibli-style HTML+MP4 animation, from owner's zip) lives in skills/cinematic and is linked by install.sh, so the setup script already covers it.

## 2026-11-28 DECISION: remake Part 1 + Part 2 as 3D hand-painted Ghibli (owner approved)
- Same scripts, voices, pronunciation map, safety layers, brand rules, full length (P1 ~14 min, P2 ~11.8 min). Old 2D renders stopped (v2 illustrated abandoned; v1 pop-art files stay as fallback).
- Look = three.js MeshToonMaterial + painted canvas textures + ink outlines (vid3/3d test) + cinematic skill finish (paper grain, vignette, dissolves, wind/ambience, painterly sky, camera moves).
- Render plan: per-scene pages, Playwright frame capture, parallel scene processes (4 cores), ffmpeg concat. Expect hours; work in small steps; stop at ~90% usage.
- 3D pipeline (projects/vid3): prep.py (timing/lip) -> build_3d.py <dir> (pages segs3d/<scene>, 1280x720, 24fps) -> audio3d.py (music+AMB ambience) -> render3d_all.sh (4 parallel Playwright swiftshader captures, ~4 fps each, then concat+loudnorm). Needs src/three.iife.js (esbuild: `export * from 'three'` --format=iife --global-name=THREE) and gsap.min.js beside the pages. Reuses pop.js overlays/captions/badge/CHECK tags; world3d.js = env street/dark/room/park + 10-person 3D cast. Part 1 outro 'next' text added to episode.json.
- Installed mattpocock/skills (engineering, productivity, misc; not in-progress) into skills-mattpocock/, linked by install.sh.
- 3D versions of Part 1+2 finished and sent (SMALL copies). Known flaws owner accepted (no re-render): legs have no knees, arms no elbows, stamps cover words. Packs+SRT in packs3d/.
