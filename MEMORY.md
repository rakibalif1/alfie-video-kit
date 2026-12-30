# Project memory (read this first in every new chat)

**SHARED RULES (Dec 30 2026): projects/shared/RULES.md holds the newest rules for BOTH channels (research, thumbnails, script, voice, pictures, pack). It wins over older lines in this file. New general rules go there, not here.**

This repo is public. It holds decisions and preferences for the owner's video project. No personal details belong here.

## CURRENT STATE (Nov 29 2026) — read first
- Main style now: **3D hand-painted Ghibli look** (three.js toon + painted canvas textures + ink outlines), 1280x720, 24 fps, Kokoro voices, overlay cards/lists/stamps/captions from pop.js. Pipeline in projects/vid3 (see projects/vid3/README.md). New sessions: install.sh runs projects/vid3/bootstrap.sh (links /home/user/vid3 and /tmp/alfie-test, downloads Rhubarb, faster-whisper venv).
- Videos finished: Part 1 "Your First 30 Days in the UK" (3D, 14:11), Part 2 "How to Get a Job in the UK" (3D, 11:57), Part 3 "Sponsored jobs / health and care" (3D, 10:23). Packs + SRT in packs3d/. Owner accepted small flaws in Parts 1-2.
- Part 3 re-render requested (Nov 29): background people had no faces/weird walk (FIXED in world3d.js: folk()/walkPose()), giant window-wave person on the wall (FIXED), voice words/expressions (to fix: run tools/asr_check.py, add fixes to tools/pron_map.json or say text, soften emotion pitch shifts in episode emo, re-voice, re-prep, re-render). Video data lives in /home/user/part3video (not in repo; rebuild from projects/part3).
- Pyramids video ("How Were the Pyramids Actually Built? Myths vs Facts", ~10:22, 3D Egypt envs, cast Kiran, Chidi, Merer, Baker) rendering Nov 29; script/research/episode/specs/outro.json in projects/pyramids. No GOV.UK badge (episode "badge": false); per-video outro.json.
- WW DECISIONS (Nov 29 2026): owner chose hooks WW1 = "The first shots weren't fired in Europe" (war told from Africa/Asia/Middle East/Caribbean, Gold Coast shot Togoland Aug 1914 cold open), WW2 = "The war that refused to end" (two German surrenders, Soviet 9 May, Soviet-Japanese fighting after 15 Aug, Onoda + Teruo Nakamura 1974, no Japan-Russia peace treaty, end of empires). Onoda alone is well covered on YouTube: uniqueness = the full set of endings. Length 10-12 min each. Team research job /home/user/ww-job (tasks 1-7) writes projects/ww/facts/*.md; then merge into projects/ww/facts_WW1.md and facts_WW2.md. Owner's full production prompt saved at projects/ww/PRODUCTION_PROMPT.md.
- SOURCE ACCESS (Nov 29): curl gets 403 from iwm.org.uk, cwgc.org, nationalww2museum.org; web.archive.org unreachable. nationalarchives.gov.uk, nam.ac.uk, 1914-1918-online, wikipedia reachable. Try the web-fetch agent for the 403 sites.
- WW1 SCRIPT APPROVED (Nov 29): projects/ww/ww1_script.md v1.1, FULL LENGTH (~13 min, owner does not mind long). Owner: Chidi renamed to BEN (easy for TTS; reuse cast model 'chidi', speaker letter B) for WW videos and future scripts. Real people allowed as simple respectful stylised figures with name cards (Alhaji Grunshi, Khudadad Khan). Witnesses J Jaswant (Sikh, Brighton letters), M Kamau (East African carrier), S Samuel (Jamaica, BWIR) are labelled fictional composites.
- WW1 owner picks (Nov 29 late): witness voices = option C for all (Jaswant hm_psi, Kamau bm_fable, Samuel am_adam). Owner wants ALL weak points fixed and a short TEST clip before the full render. MUSIC: owner wants different BGM, clearly LOUD and REPETITIVE (catchy looping theme per act), still ducked under the voice.
- WW1 (Nov 30): owner LIKES the new bgm but it was too long: switched to MUSIC IN BURSTS (tools/ww_burst.py plan + ww_mix.py applies it, BURST=1 default; about 22% of the runtime, scene openings and reveals, silence/ambience for emotional scenes, closing anthem; church bells J-cut). Owner told me to USE the new repo skills/instructions now: Chatterbox voice (re-voice WW1), FX flags on in world3d.js (lens, grade, ink, paint, camera), ffmpeg-skill for check/report/chapters, gsap-skills for overlays, lemo-opuscar DIRECTOR.md sound rules, agents-extra (video-optimization-specialist, visual-storyteller) as reviewers, ONE queue_watch.sh Monitor on every render. Sidekick name in WW videos stays BEN (script approved; SAM would clash with witness Samuel): ask owner if they want Sam.
- MERGE WARNING (Nov 30, WW1 chat): commit 4d0777d (gait/springs) was made from a STALE copy of projects/vid3/src/world3d.js and silently reverted the WW1 chat's changes (ENVX env registry, wwProps hook, tapered limbs/mitten hands/afro, holdPose). Fixed by a 3-way merge that keeps BOTH: your gait + FX + spring code (foot pivot ft, wrist pivot wr, plait pivots) and the WW1 geometry. RULE for every chat: `git pull` (merge) BEFORE editing any shared file under projects/vid3/src/, never copy a whole file from an old container, commit small, and check `grep -c ENVX projects/vid3/src/world3d.js` is 2 after any engine edit. WW sets live in projects/vid3/src/ww/*.js (auto-included by build_3d.py and envtest.py); scene specs in projects/ww/ww1_specs/.
- WW1 VIDEO DONE (Dec 1 2026): ww1_simplified_3D_ghibli_threejs_chatterbox.mp4 (11:53, 305 MB, 1280x720 24fps, -14.4 LUFS, 18 embedded chapters, English subtitle track, check.py youtube 12/12 PASS) in /home/user/ww1video/out/ plus SMALL crf31 copy, SRT and pack in packs3d/world_war_1_simplified_3D_*. Pipeline recipe: projects/ww/mkep_ww1.py -> chatterbox_voice.py -> projects/ww/ww1_after_voice.sh -> queue.txt + queue_watch.sh (Monitor) -> loudness.py -I -14 -> ffmpeg re-encode (cfr, bt601->bt709, chapters ffmeta, mov_text SRT). Known weaknesses: black bars over eyes on some blue-lit harbour crowd faces, Kamau close-ups very dark, spark map starts near-blank, voice/music UNHEARD by me (owner judges). NEXT: WW2 'the war that refused to end' (facts in projects/ww/facts/ww2_*.md; script not written).
- WW1 v2 DONE (Dec 2 2026): ww1_simplified_3D_ghibli_threejs_chatterbox_v2.mp4 (11:55, 394 MB, -14.6 LUFS, 18 chapters, SRT track, check.py youtube 12/12) + SMALL copy + 3 vertical Shorts (/home/user/ww1video/out/shorts, ffmpeg-skill fit.py pad blur) + 3 thumbnails (packs3d/ww1_thumbnail_*) + pack + SRT. Fixes from owner Dec 1: Ben label/keymap via episode lnames/keymap (build_3d embeds window.KEYMAP/LNAMES), depth-tested curved face disc (no see-through eyes), walkers face travel direction, umbrellas above heads, entrances/exits (pop/dig/drop/walk/hop/rocket/balloon; real people walk only) in src/ww/entrance_ww.js, finish_ww.js (dip-to-paper, grain, kinetic headlines, typewriter dates), music -6 dB and typewriter cues from real card beats, staging/colour script (zz_fix5_stage.js), title/montage (montage_ww.js), softened weak facts (Abercorn counts, 1964 back pay one source). Recipes: projects/ww/ww1_after_voice.sh (post-voice) and ww1_finish.sh (post-render: SRT, chapters, loudness, re-encode, check). UNHEARD by me: voice, music, sfx. Owner should list words that still sound wrong; Chatterbox plain spellings are in tools/pron_map_cb.json (TTS_ENGINE=chatterbox). In the student videos Kiran becomes ALIF; WW1 keeps Kiran. NEXT: WW2.
- WW2 START (Dec 7 2026, owner): characters must look TRULY HAND-PAINTED and animate very well (animation + script matter most); WW2 needs a very strong hook. Host name: owner does not mind; WW series keeps Kiran + Ben. Team job /home/user/ww2-job (briefs copied to projects/ww/ww2_job/): 1 script (projects/ww/ww2_script.md with 3 cold-open options, recommended cold open Teruo Nakamura Morotai Dec 1974), 2 second-source fact check (facts/ww2_second_sources.md), 3 painted look (src/ww/paint_ww.js: painted materials + Kuwahara/watercolour post), 4 mocap animation (vendor/mesh2motion clips baked to src/ww/clips_data.js, retarget runtime src/ww/mocap_ww.js, test clip). Show owner the script + look/animation tests before WW2 production.
- WW2 OWNER PICKS (Dec 7): cold open A (Nakamura, Morotai, 18 Dec 1974); script length fine but SPLIT INTO 2 PARTS (Part 1 ends on a cliffhanger, Part 2 has its own cold open: Shumshu 18 Aug 1945, pays off the Nakamura garden at the end); REAL PEOPLE shown with names, stylised FIGURES and short VOICED lines with an accent (verbatim translated quotes from sources, card 'Words from the historical record, voiced by an actor'); Hitler/Stalin: owner then said 'give all voice', so they speak ONLY short verified quotes (Hitler's 1 Sept 1939 lie, Stalin 9 May 1945); Hitler framed as villain, 'a coward's end'. REMOVE the name 'Chidi' everywhere: 3D cast key is now 'ben' (alias in src/ww/zz_zz_ben_alias.js), never write Chidi in scripts. Fix weak sources. Accent voices: Kokoro jm_kumo (Japanese) cloned into Chatterbox for Japanese speakers; no German/Russian/Caribbean accent voice exists in Kokoro (be honest).
- WW2 APPROVALS (Dec 7): Part 1 + Part 2 scripts APPROVED (projects/ww/ww2_part1_script.md, ww2_part2_script.md); owner asks for MORE EMOTION in script and voice-over. LOOK DECISION: owner prefers the 3D engine with the NEW MOCAP animation (src/ww/mocap_ww.js + clips_data.js, 32 CC0 clips, emotion talk gestures, listeners nod): 'much better'. The subtle painted look (src/ww/zz_paint_ww.js, ~1.6x render) stays on; a 2D watercolour sample (projects/painted_engine copy) was also being made for comparison.
- WW2 PRODUCTION (Dec 8): Part 1 split into 27 one-set scenes (CUT TO markers; specs in /home/user/ww2p1video/specs), Part 1 Chatterbox voice running; Part 2 split in progress (task 17); env_ww2_west.js was truncated (task 7 fixing). Accent test sent (only Japanese voices have real accent).
- WW2 DONE (Dec 8): Part 1 (8:56) + Part 2 (7:41) rendered and sent, check.py 12/12: /home/user/ww2p1video/out and /home/user/ww2p2video/out (ww2_part{1,2}_simplified_3D_ghibli_threejs_chatterbox_final.mp4). Recipes: projects/ww/mkep_ww2.py <N> -> chatterbox_voice.py -> ww2_after_voice.sh <dir> -> queue.txt + queue_watch.sh -> ww2_finish.sh <N> (chapters json ww2_pN_chapters.json). Music MUS=0.2 after owner said BGM too loud. Known: Part 1 closing garden shot had a big purple object over half the frame (owner not yet told fixed), Berlin ruins shot empty, 'Imphal' heard as 'infall'. TODO: Shorts, thumbnails, YouTube pack, owner feedback.
- install.sh is NOT run automatically in a fresh container: run `bash install.sh` first (links alfie-video/team/cinematic skills, Kokoro venv, then vid3 bootstrap).
- NEXT: World War 1 and World War 2 "simplified" videos with unique hooks and rare verified facts (owner request). Research done in projects/ww/research (WW1 strongest hook: "The war that did not end at 11:00"; WW2: "The war that started twice"). Owner has NOT yet chosen hooks; scripts NOT written. Steps: confirm hooks -> verify facts on full pages -> script (show for approval) -> episode/specs/envs -> voice -> prep -> render.
- Topic research (Nov 29): pyramids/mysteries 7/10 best; wars, countries, South Asia, famous people 6/10 each (projects/topics/research).
- Render reliability: the cloud container pauses when the chat is idle and kills renders. render3d_scene.js saves 10-second chunks (resumable); projects/vid3/queue_watch.sh (run inside a Monitor) renders queue.txt one video at a time and auto-restarts. Two chats = two separate machines = two renders in parallel (shared usage limit).
- gov.uk pages: fetch with curl (www.gov.uk/api/content/<path>); subagent WebFetch is often blocked, so fetch in the shell and give agents local files.
- Reply style: owner asked for ONE short sentence per reply earlier; long answers only when asked for detail (e.g. prompts, comparisons).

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
- Part 3 (sponsored jobs / NHS, 3D, ~12 min): owner approved 3D fixed look, 12 min, research-then-script. Engine fixes: knees+elbows, stamps auto-avoid cards (scene3d.js RECTS). gov.uk reachable via curl (api/content/<path>), NOT via subagent WebFetch; fetch pages in shell then give agents local files (/home/user/part3/src). Facts confirmed: £41,700; new entrant 70% / £33,400; Graduate visa 18 months from 1 Jan 2027; care worker in-country switch until 22 Jul 2028 (3 months with sponsor).
- OWNER RULES (Nov 29): (1) always send the FULL-quality video file (never only the small crf 31 copy; small copy only as an extra); (2) for future videos do NOT use the name "Chidi": use common, well-known names that TTS says easily (e.g. Sam, Ravi, Ali, Maya, Sara, Tom, Ben, Zara); test new names with speech-to-text before voicing.
- Installed from msitarzewski/agency-agents (MIT): video-optimization-specialist and visual-storyteller agents (agents-extra/, linked by install.sh). Use as /team reviewers for titles, thumbnails, retention, scene storytelling.
- Reviewed and SKIPPED (Nov 30): Anil-matcha/Open-Generative-AI (front-end for paid MuAPI credits; free local mode needs a GPU; inconsistent AI clips). agency-agents: only 2 agents taken.
- Installed JDhruv14/line-art-animation (MIT) at vendor/line-art-animation, linked as skill by install.sh: ink line-art SVG scenes, gait.ts walk solver, motion.ts springs/wind, daynight.ts, deterministic capture.
- Installed mromidev/claude-animated-shorts (MIT) at vendor/claude-animated-shorts, linked as skill cartoon-3d-short (lens blur, grade, ink, paint textures, camera, audio duck, reference reports). Reference frames = style study only.
- Voice test (Nov 30): Kokoro, Chatterbox (MIT), VoxCPM2 (Apache) and KittenTTS all commercial-OK; CPU speed: Kokoro 0.3x real time, KittenTTS 0.2x, VoxCPM2 3.7x, Chatterbox 5x (VoxCPM2 needs ~12 GB RAM, Chatterbox ~7 GB). Owner to listen and choose; see projects/voicetest/REPORT.md.
- Installed kajisho5/ffmpeg-skill (MIT) at vendor/ffmpeg-skill (scripts, references, SKILL.md only), linked as skill ffmpeg-skill by install.sh. OWNER PLAN (Nov 30): do NOT apply it to existing videos now. From the NEXT video onward use it for: (1) final check + HTML delivery report (check.py, loudness.py, look.py, report.py), (2) vertical 9:16 Shorts with animated captions (fit.py, caption.py, export.py shorts preset), (3) chapter markers in the file (metadata.py). Owner will FIRST finish installing all skills, THEN re-render the pyramids video with everything new (gait/spring motion, FX flags lens/grade/ink/paint/camera, Chatterbox voice, face-fixed walkers, line-art ideas), then continue with the war videos.
- Reviewed and SKIPPED (Nov 30): vercel-labs/agent-browser (browser automation; we already use Playwright; do not automate YouTube upload). Owner LOVES the line-art 1914 street test (elegant); style choice for war videos pending.
- **Voice engine (Nov 30, owner-approved): Chatterbox** (MIT) replaces Kokoro for all new videos. Install once: `bash tools/install_chatterbox.sh` (venv ~/.alfie/cbvenv, CPU torch 2.6.0, chatterbox-tts 0.1.7, versions in tools/chatterbox_versions.txt, HF_HUB_ENABLE_HF_TRANSFER=0). Run in the episode folder: `~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py` (same episode.json and outputs as drama_voice.py; narrator N = default voice, other speakers clone a Kokoro-made ref in audio/refs/<letter>.wav, override via ep['cbvoices'] / ep['cbemo']). Speed about 5x real time on 4 CPU cores (about 50 min for 10 min of video), peak RAM about 7 GB, per-line cache is resumable and seeded (identical re-runs); run with `setsid nohup`. Fallback: Kokoro via tools/drama_voice.py (fast, 0.3x, flatter). Kokoro still needed only for the reference clips (KOKORO_PY, default /tmp/alfie-test/venv).
- OWNER (Nov 30): LOVES the Chatterbox sample: use tools/chatterbox_voice.py as the voice for ALL videos from now on (Kokoro only as fallback/reference clips).
- lemo-opuscar refreshed (Nov 30, latest repo 26 Nov, 99 film styles): vendor/lemo-opuscar-guides holds DIRECTOR.md (directing method: sound, rhythm, camera, directing; pick a benchmark first), TECHNIQUE.md, AGENTS.md and every styles/<name>/STYLE.md (no demo films). The skill itself is still installed by the setup script. For history/war videos consider map-explainer, newsreel, archive-lighttable, ink-wash, woodcut, engraving, comic-history, dark-documentary, silent-film, scratch-film, telestrator, transit-map as base looks; combine with the line-art kit (owner loves the elegant line-art 1914 test) and Chatterbox voice. Styles are made for 30-60 s: borrow style + method, not the whole workflow. Test looks in 15 s samples only when owner agrees (token saving).
- Installed greensock/gsap-skills (MIT, official) at vendor/gsap-skills (8 skills: gsap-core, timeline, plugins incl. free SplitText/MorphSVG/MotionPath, scrolltrigger, utils, performance, react, frameworks), linked by install.sh. Use for overlay layer (kinetic text, animated map arrows along paths, counters, morphs); our pages load gsap 3.15 from src/gsap.min.js.
- OWNER STANDING PROMPT (Nov 30): (1) re-use everything from the last render (episode.json, specs, pages, assets, cache) to spend fewer tokens; (2) ALWAYS keep ONE watcher on every render (projects/vid3/queue_watch.sh inside a persistent Monitor, re-armed when it expires) so a stopped/idle render resumes by itself; (3) characters keep their looks across videos but videos may use DIFFERENT styles from the library (vendor/lemo-opuscar-guides, line-art kit, 3D FX); (4) easy, popular, TTS-friendly names only (sidekick is now SAM, replaces Chidi; host stays Kiran); (5) background people must have faces and natural walks (done); (6) voice = Chatterbox; (7) use the new skills (gsap, ffmpeg-skill checks/report/chapters, FX flags) on every new or re-rendered video; (8) update the plan/script when needed and show changes.
- Pyramids v2 DONE (Nov 30): 3D Ghibli + FX flags + Chatterbox voice + Sam + faces/gait; FINAL via ffmpeg-skill: loudness -14 LUFS, 12 embedded chapters, check.py youtube passes. Files in /home/user/send (full 198 MB). Watch out: mkep regenerates episode.json (keep 'badge': False for non-UK videos); build_3d overwrites music.wav so run audio3d.py after it.
- Reviewed and SKIPPED (Dec 1): voyager-so/vork (GPU ray-tracing 3D engine, needs NVIDIA/AMD/Apple GPU, source-available preview licence, not for explainers). Possible future: photoreal intro clip if owner gets a GPU.
- Scout round 1 (Dec 1): vendored 8 vetted skills in vendor/skills-extra (youtube-growth router, youtube-script-writer, video-hook-writer, thumbnail-concept, fact-check-workflow, source-verification, ai-writing-detox, canvas-design) and linked by install.sh. Not used: youtube-growth DataForSEO/API-key scripts. Pending approval: IndicTrans2 (en->Hindi/Urdu/Bangla, 0.8 GB model), AutoClip (local Shorts finder). Owner has a MacBook M3 Pro (Apple Silicon) usable via Remote Control for heavy jobs (music generation, bigger TTS).
- Scout round 1 visuals (Dec 1), vendored (all CC0/OFL/MIT/ISC, licence files kept): vendor/mesh2motion_human_cc0 (rigged human + 250 animation clips; free Mixamo substitute, retarget onto our rig untested), vendor/textures_cc0 (ambientCG/Poly Haven PBR sets), vendor/fonts_ofl (Caveat, Kalam, Patrick Hand, Gochi Hand, Architects Daughter, Bangers, Fredoka, Baloo 2, Comic Neue, Inter, Lora), vendor/icons (Lucide, Tabler, Phosphor SVG), vendor/js_libs (world-atlas Natural Earth data, topojson-client, roughjs, three.meshline), vendor/sfx_cc0_oga (CC0 sfx). npm-installable when needed: d3-geo, postprocessing (bloom/outline/DOF), troika-three-text, manim-web, @lottiefiles/dotlottie-web. For war maps: world-atlas + d3-geo; historical borders: aourednik/historical-basemaps (GPL repo, data licence unconfirmed: credit it, verify borders). REJECTED: p5.js (LGPL), OpenMoji (CC BY-SA), unDraw (forbids AI use), three-ik (stale), F5-TTS and MusicGen weights (non-commercial). NOT verified: Open Peeps, Humaaans, Quaternius, Kenney (owner may download by hand).
- Dec 1 owner decisions: INSTALLED the optional libs (projects/vid3/libs: three 0.171, d3-geo, postprocessing, troika-three-text, manim-web, dotlottie-web; install.sh runs npm there; our current iife is three 0.160 so postprocessing needs a rebuilt iife + retest). ACE-Step music: NOT needed. Hindi/Urdu/Bangla dubbing: NOT now, kept in FUTURE_OPTIONS.md; bring up if the owner mentions Bangla/Hindi/Urdu or music. NEXT VIDEOS (owner approved topics): (A) Universal Credit + council tax for students; (B) student work hours + part-time jobs + finding a career-related job while studying. Look: ONE OF EACH style (3D storybook+FX for one, line-art ink for the other); FIRST make a 15 s sample of each for comparison, then full videos. Sidekick = Sam, voice = Chatterbox, use youtube skills, fact-check every script, no GOV.UK badge unless UK guide (these ARE UK guides: keep the Info-as-of badge).
- DECISION (Dec 1, owner): both student videos (A: Universal Credit + council tax for students; B: student work hours + part-time jobs + finding a career-related job) are made in the LINE-ART INK look (owner: "came up much better"). Work on its weaknesses (characters too small, cyclist/people overlapping, card timing estimated: use real word timings, more close-ups, better acting). SCRIPT FIRST with a very strong hook and first 30 seconds (use skills youtube-script-writer, video-hook-writer, fact-check-workflow), show for approval. Narrator/host NAME CHANGE: Kiran -> ALIF (pronounced "Aleef"; in voice text spell "Aleef"; test with speech-to-text). Cast: Alif (host), Sam (sidekick). Direct visuals like an experienced Japanese anime director (clear silhouettes, strong key poses, acting through small gestures, timing/ma, camera variety, emotional beats).
- Dec 1 night: line-art ENGINE worker (agent a59391ebd3a398a9c) stopped at the 5-hour usage limit (resets 11:20pm UTC); partial work saved in projects/lineart_engine. Scripts A and B drafted in projects/topics2/script_A.md and script_B.md, awaiting owner hook choice + approval. Continue the engine with SendMessage to that agent after the reset, or re-brief a new scene-builder with the same brief (see this conversation's engine brief in MEMORY Dec 1 decision).
- Dec 2 owner picks for VIDEO A (3 money traps): HOOK 1 'The Door'; Alif voice = recording #2, spelled 'Aleef' in the voice text (Chatterbox, plain 'Alif' reads as 'Aleph'); debt-collector section must be thorough (step-by-step how to deal with debt collectors) and every trap ends with a clear 'your move' checklist; Gen Z fast-paced style with dark jokes; realistic UK student clothes, better hands, neck added; music/sfx quieter (music -18 dB, sfx -12 dB vs voice RMS). Video B comes after A.
- Dec 2 (Video A in production): script_A_v3 APPROVED. /home/user/studentA has script.md, mkep_studentA.py, episode.json (106 lines, speakers N A S X F D O U), Chatterbox voice running (resumable cache), specs being written by agent ad089def2e44193a9 and engine upgrade (UK clothes, hands, extras, locations, Gen Z pace) by agent a59391ebd3a398a9c; BOTH hit the 5-hour usage limit (resets 4:20am UTC); continue them with SendMessage after the reset. Then: build_lineart.py, check a frame of every scene, render with pipeline_watch_lineart.sh (auto-restart), QA with ffmpeg-skill, thumbnails + pack.


## QA RULES (Dec 3 2026, owner kept finding these by eye; run `python3 projects/lineart_engine/qa_lint.py <video_dir>` before every build)
- Opening/hook shots and any scene where people ARRIVE: WIDE until everyone is in view. Never close-up the entrances.
- Aim camera at an actor key, never raw x/y/z (chest-height coordinates crop heads). Raw coords only for a card (y<=200).
- Seated people need a visible seat (bench/chair/sofa). Check on a still. Standing is safer than a missing seat.
- Check a WIDE still of every scene: bus, lamp posts and props must not be tiny; outdoor scenes need sky life (birds), wind sway and weather where the script says.
- Look for walking backwards in motion: ask the owner for the timestamp if unsure; the engine turns figures toward their move, so check background walkers and flip.
- One still per scene is NOT enough: take 3 stills per scene (start, middle, end) and a contact sheet before the full render.
- Do not send a video before the lint and 3-still sheet pass. Owner pays tokens for every re-do, so catch it once.
- Open engine upgrades (do with Video B): seats under sitting people, bigger bus/lamp posts, birds/wind/rain, walking-backwards cause.

## OWNER BRAND RULE: ALFIE AND SAM (renamed Dec 12 2026, was "Alif"), applies to EVERY video from now on
- RENAME (Dec 12, owner): the student character is now ALFIE, never "Alif" (TTS said "Alif" differently each time). Use Alfie in every new video, script, caption and file. Older finished videos keep their old name.
- ALFIE IS ALWAYS THE CURIOUS STUDENT on screen: the one who asks, guesses wrong, reacts.
- SAM is the narrator AND the host/explainer (calm, kind, knows the rules). No separate faceless narrator: narration lines are Sam's (speaker A).
- They call each other by name in the dialogue ("Sam, how do I...?" / "Good question, Alfie."), several times per video, so the names feel natural.
- Spoken spelling: "Alfie" as written (no respelling).
- Line-art engine mapping (lineart_engine): speaker A = cast key 'alif' (glasses, dark coat) shown as name "SAM"; speaker S = cast key 'sam' (beige coat, the student) shown as name "ALFIE". Set in episode.json "speakers". (Cast keys are only drawing models; the displayed names are what count.)
- Alfie must show VARIED reactions (curious, thinking, happy, relieved, proud, laughing, confused), not only worried or shocked: at most one worried/shocked beat per scene.
- Pronunciation: "UK" -> "you-kay", "UKVI" -> "you-kay vee eye", "GOV.UK" -> "gov dot you-kay" in voice text (Chatterbox misread "U K"). Always ASR-check lines with acronyms.
- Background music: VERY quiet bed, never loud (owner complaint before). Target music about 26-30 dB under the voice, light duck only.
- Backgrounds should be busy: more walkers, sitters, cyclists, small gags in every scene.

## OWNER VISUAL RULES (Dec 12 2026, from Video D review), applies to EVERY line-art video
- No card, photo, list or letter may ever cover a character's face.
- Held props (letter/envelope, tablet, form) must not stay stuck on a character: they drop after use.
- In zoomed shots the camera follows the character; nobody walks out of a close-up.
- Real photos may show brand names and logos (owner, Dec 12). Keep the jokes; Chatterbox stays the voice (macOS `say` was tested and was worse).
- Jokes must land in the voice. If the TTS can't deliver the emotion, cut the joke rather than keep a weird-sounding one.

## OWNER RULE: NO "NEXT VIDEO" AT THE END (Dec 8 2026), applies to EVERY video
- NEVER end a video (voice, on-screen card, banner or description) by announcing what the next video will be. The owner drops ideas often, so a promise would be wrong.
- Allowed at the end: a recap, a general "subscribe for more guides" line, the disclaimer. NOT allowed: "Next time: ...", "Next: ...", "Coming up...", "In the next video...".
- In mkep_*.py leave the "next" field empty/absent and do not write a closing N/A line that names a topic. Add a check: grep the script and specs for "next time|next video|coming up|next:" before voicing (qa_lint W-rule to add).
- Video B (UK student work hours) still contains the old ending "Next time: do students really not pay council tax?" and a "Next: students and council tax" banner; remove if re-rendered (owner has not asked yet).

## OWNER RULE: REAL PICTURES FOR HISTORY AND CULTURE (Dec 12 2026)
- When a video shows history or culture, show real things (public-domain/CC photos, engravings, objects, maps), not drawn guesses.
- Internet fonts and GSAP at render time are fine.
- Tools live in vendor/collage-skill (MIT, from github.com/prakhar2603/collage-skill): photos.mjs search/get writes CREDITS.txt; paste credits into the description.
- Voice stays Chatterbox. Free tools only.

## INSTALLED FROM THE OWNER'S SCREENSHOT POSTS (Dec 12 2026)
- Installed (and in the cloud setup script): i-have-adhd (ayghri/i-have-adhd, on-demand output style, /i-have-adhd, stops at "stop adhd mode"; its always-on hook does nothing unless ~/.claude/.i-have-adhd-always exists), watch (taoufik123-collab/claude-watch, /watch <url-or-file>: scene-change frames, pacing, hook microscope; use --no-whisper, NEVER set Groq/OpenAI keys; needs yt-dlp for URLs) and the collage map tool (vendor/collage-skill/tools npm install).
- NOT installed: brag (latent-spaces/brag: 15-25 s launch videos for software projects, not our explainers; owner may ask later) and grokbot-webhook (could not identify the repo; needs a Grok bot webhook URL and key, so likely paid or keyed). Ask owner for the link if still wanted.
- The "claude-watch" in the owner's screenshot was matched to taoufik123-collab/claude-watch by name and eye icon; other projects share the name (phone alerts, dashboards). Confirm if the owner meant another.

## OWNER RULE: ADHD MODE ALWAYS ON (Dec 12 2026)
- Owner ran /i-have-adhd "always have this on". Follow skills i-have-adhd rules in every reply: next action first, numbered steps, restate state, specific times, max 5 items per list, no preamble/closers.
- Flag file ~/.claude/.i-have-adhd-always makes its SessionStart hook inject the rules; the cloud setup script creates it.

## OWNER RULE: CLAUDE IS THE DIRECTOR (Dec 12 2026), every video
- Follow projects/director/DIRECTOR_PLAYBOOK.md: research what people search now, then a plan (angle, hook, beats, look, best skills and why), a short test reviewed with the watch skill, honest weak spots, wait for go, then Opus directs + Sonnet workers build.
- Owner loved the WW2 documentary-collage test (real PD photos, fast cuts): remake WW2 Parts 1+2 in that style. Channel has ~0 views: audit it when the owner sends the link.

## CHANNEL LANE (Dec 12 2026, owner)
- Channel @desithinkersuk = ONLY UK newcomers + student life. No history (WW1/WW2/pyramids) on this channel now; WW2 remake dropped.
- Topic shortlist Dec 12: (1) 10-year earned settlement: does student/Graduate time still count? (2) Graduate visa cut to 18 months from 1 Jan 2027: apply before? (3) Your uni loses its sponsor licence (BNU Dec 2026): what happens to you. Verify on GOV.UK before scripting.
- Owner (Dec 12): channel gets a 2-week trial from now (until ~Dec 26 2026); if no growth at all, stop. Look for the channel now = collage-skill led.
- SETTLEMENT VIDEO DONE (Dec 12): /home/user/settlement/full/student_years_count_zero_collage_hyperframes_chatterbox.mp4 (5:31, -14.2 LUFS, 6 chapters, check.py 12/12 pass, median shot 2.7 s). Built by 3 Sonnet workers in parts (full/BRIEF.md) from test template; credits in projects/settlement/CREDITS_all.txt. ASR flags to listen: plant/plan, "or a solicitor", "Royall", end of line 63 "gov dot you-kay" may be cut.

## OWNER RULE: VIDEO D REMAKE IN COLLAGE STYLE (Dec 13 2026)
- Owner rejected Video D v4 (line art + collage mix). Line-art cartoon style is not working; remake Video D fully in documentary COLLAGE style. Job folder /home/user/videoE.
- Jokes: keep only deadpan jokes that still work said completely flat by TTS (or pure on-screen visual gags). If none work, no jokes.
- Every photo must literally match the words (bad example: red postbox shown for "long wait").
- New script from search research: informative guide for newcomers / student visa / work visa applicants, 5-6 min, fast pace (speed up rather than drag), reel-style attention (picture change every 2-4 s, re-hooks).
- Claude has full creative control as director; may find and install new free code-based video skills from GitHub.
- (Dec 13) Director mode always searches the C++ 3D Styles library (skill code-to-video-cpp, vendor/cpp-3d-styles) and the Dec 13 skill-hunt tools; see DIRECTOR_PLAYBOOK "Style library step". Voice speed for Video D remake: Chatterbox at 1.15x (owner OK).
- Settlement video (Dec 13): owner chose thumbnail B (5 -> 10, packs3d/settlement/thumbB_5_to_10_pillow.jpg); keeps name Alif and current voice lines for THIS video only. Fixed 10->10 counter bug + COUNT? caption clash: FINAL = /home/user/settlement/full/student_years_count_zero_collage_hyperframes_chatterbox_v2.mp4 (check.py pass). Upload pack in packs3d/settlement.

## OWNER DECISIONS (Dec 13 2026, driving-licence video)
- Brand palette created (owner had no hex codes): projects/director/BRAND.md (navy #14213D, cream #F4EDE1, saffron #F2A541, blue #3A6EA5, teal #2A9D8F, red #D1495B). Use on every video.
- Voice for this video: calm, appealing FEMALE BRITISH voice = Chatterbox cloned from Kokoro bf_isabella reference (owner picked B, Dec 13), still 1.15x.
- No affiliate links.
- Driving video: projects/driving (demand.md, plan.md, script_v1.md). Angle = 12-month clock + UAE licence swaps with no test.

## Driving series follow-up (Dec 15 2026)
- Owner's full 3-part series prompt saved in projects/driving/SERIES_PROMPT.md (standing rules win over it). Part 1 done; Part 2 insurance + Part 3 car finance still to make, each a stand-alone ~6 min collage video.
- Thumbnails: 3 punchy true click-bait variants per video, recipe projects/driving/thumbs/README.md (t.html + shot.js). Licence video thumbs A/B/C made.

## Repos installed Dec 15 2026
- Vendored and linked in install.sh (details projects/director/NEW_REPOS.md): vox-explainer + camera-3d-captions (hyperframes-community-skills, Apache), explainer-video (MIT, 132 templates), bang-motion (MIT), herk-edit-kit (MIT; 5 unique skills linked), video-shotcraft (Apache, text reference), huashu-art-motion (MIT), claude-drawing-skill (MIT).
- Large demo/docs/media dropped; not tested yet. Read each SKILL.md first (third-party skills have full agent permissions).
- SKIPPED: anything2explainer and video-talkcraft (PolyForm Noncommercial), remotion-dev/skills (no licence), cpp-3d-styles update (same skill already vendored).
- Owner to confirm the guessed repos for "Claude drawing skill" and "Huashu art motion".

## OWNER RULE (Dec 15 2026): UPLOAD PACK = everything at once
- Upload pack = 00_START_HERE step guide, full video, .srt, 3 punchy thumbnails, title/description/tags/pinned comment .md, numbered in sequence (tools/make_upload_pack.py). Never just the .md. Owner chose rules video angle: "what you would face after your studies" (HC 791).

## OWNER RULE (Dec 15 2026): STORY + DIALOGUE MIX, MIX-AND-MATCH VISUALS
- Every video = storytelling (narration over imagery, a mini story/scenario) mixed with occasional Sam/Alfie conversations. Never only dialogue.
- Visual quality benchmark = Crunchyroll/Netflix manga anime (bar only, no copying); score every test with the 12-point checklist (projects/director/study_restricted_and_benchmark_dec15.md); realistic target 14-17/24.
- Director mode: take only the best bits from ALL vendored skills; show the owner several 10 s clips (settlement/clips10: recipes A painted-collage, B ink-storybook, C 3D-world, D collage+finish) and let the owner pick.

## RULES VIDEO DONE (Dec 16 2026)
- "What You Would Face After Your Studies" (4:54, A2 look: painted collage + ink puppets + anime_finish, Chatterbox, check.py youtube 12/12, -14.4 LUFS) + 83-cue SRT + 3 Shorts + 3 thumbs + pack sent. Files /home/user/settlement/rules_full/UPLOAD_PACK; code projects/settlement/rules_full_code; stitch: rules_full/stitch.py. Weak: no music bed, bare 0.3 s pages between some cards, non-UK stock photos, GONE used twice, voice/motion unheard. Thumbnail A pill says AFTER YEAR 5 (fixed: not "visa ends").

## VIDEO D COLLAGE REMAKE UPLOADED (Dec 17 2026)
- Owner uploaded "UK Student & Work Visa Explained Simply (4 Paths, 2026)" (5:18, v2 with camera re-framed so text is not cropped; tools projects/videoE/qa/clip_audit.js + solve.js). Thumbnails: 3 pack options + 4 clickbait (projects/videoE/thumbs). Known leftovers: WITHDRAWN stamp wider than screen (3:28), "YES" touches right edge (3:52), no Shorts made.

## OWNER RULE (Dec 17 2026): DIRECTOR FIXES ITS OWN WEAKNESSES, DELIVERS ONE FINAL MASTER
- The owner uploaded the rules video BEFORE I fixed the weak spots I had listed (no music bed, bare 0.3 s pages, non-UK photos, GONE twice). Never again: after the first full render, do a director QA pass on the whole video (dense sheets, audio, ASR), list every weakness, FIX THEM YOURSELF, re-render, re-check, and only then deliver ONE final MASTER copy (name it ..._MASTER.mp4) plus the pack. Do not send a draft and a list of excuses; do not ask permission to fix.
- Always include a quiet background music bed (26-30 dB under the voice, light duck; free/CC0 or synthesised) in every video's master.
- Pre-send checklist: music present, no bare/empty pages (>0.15 s), no repeated impact stamp, photos literal and (for UK topics) UK-looking where possible, captions readable, loudness -14, SRT, thumbs, pack. Fix, then deliver.

## GRADUATE VISA VIDEO DONE (Dec 17 2026), first video under the "one MASTER" rule
- "Graduate Visa: You Could Lose 6 Months on 1 January (Apply by 31 Dec 2026)": 3:55, same A2 look, Chatterbox 1.15x, music bed (tools/music_bed.py, -24 dB under voice), check.py youtube 12/12, -14.4 LUFS. Files /home/user/graduate18/video/UPLOAD_PACK, code projects/graduate18 (script_v1.md, packaging.md, stitch.py, scenes_code). Hook, title and 3 thumbnails share ONE promise (packaging.md): owner rule, they must match.
- Facts: GOV.UK 2y if apply on/before 31 Dec 2026, 18m on/after 1 Jan 2027, PhD 3y; date = online submission date; fee 937, IHS 2070 vs 1552.50. Budget 28 Oct 2026 'high-compliance universities keep 2 years' is press-reported only (The PIE), shown as REPORTED/NOT YET IN THE RULES; re-check GOV.UK before relying on it.
- Director QA fixes done before sending: dark first frames per scene (stitch.py fixdark), certificate/name-tag/Treasury shots, tag covering Sam's face. Watcher: Monitor on voice progress with auto-restart.

## OWNER RULE (Dec 21 2026): INTERNATIONAL JOKES ONLY
- Audience = international English speakers; British banter does not land. Pop references only from global hits (Titanic, Christopher Nolan, Marvel; Michael Jackson, Shakira). See CLAUDE.md section "Jokes and references must be INTERNATIONAL". Check every joke in a script against it.

## OWNER RULE (Dec 21 2026): SUPER-FAMOUS NAMES + LAUGH TRACK
- Only globally famous names in jokes (Batman, Superman, Spider-Man, Mandela, Michael Jackson, King Charles). Every joke gets a sitcom laugh track after the punchline; mark jokes [JOKE] in scripts; mixer places laugh (tools/laugh_track.py). See CLAUDE.md.
- Insurance video (Part 2) APPROVED Dec 21: script projects/insurance/script_v1.md with the 2 international jokes; now building the 40 s test clip.

## OWNER RULE (Dec 21 2026): SAM = FEMALE HOST CHARACTER
- Owner: Sam's voice is female, so her body must be female (blonde, blue eyes, friendly presenter look). I agreed to the female host but declined the exaggerated/sexualised body and suggestive thumbnails (policy + trust reasons); owner not yet told whether they accept. See CLAUDE.md. Insurance full build = first video with the female Sam; puppet 'sam' female variant to build in the ink-puppet kit.

## PART-TIME JOBS VIDEO DONE (Dec 22 2026): "Highest-Paying Student Jobs UK (Real Pay 2026)"
- 5:35, A2 collage look, female Sam + Alfie, Chatterbox 1.15x, music bed -24 dB, laugh track after 4 [JOKE] lines (Superman, Batman, Christopher Nolan, Michael Jackson), check.py youtube 12/12, -14.4 LUFS, chapters + SRT embedded. Code projects/parttime (script_v5.md, mkep_parttime.py, stitch.py: run with ~/.alfie/cbvenv/bin/python; conforms every scene to its voice window; adds laugh from tools/laugh_track.py). Pack /home/user/parttime/video/UPLOAD_PACK.
- OWNER RULES from this chat: proven-formula first (numbered top-N, real pay, 20-hour rule), NOT a unique angle; never say "explain like I am five" or "tokens/jars"; every scene a different see-through real-photo backdrop (never repeat the coins/campus photos; short Wikimedia queries work best: pub, shop, cafe, warehouse); draw £ notes instead of hunting photos; puppets walk/run/gesture; jokes are mandatory (international, super-famous), not omitted; fast, plain English.
- Facts used (GOV.UK/ONS, Dec 2026): Appendix Student ST 26 (20 h degree level term time, 10 h below; no self-employment/sport/entertainer/permanent full-time); NMW £12.71; ONS ASHE 2026 part-time medians (TA 15.23, call centre 14.73, care 14.16, warehouse 13.68, cleaner 13.37, retail 13.28, bar 12.75).
- Weak: some backdrops loosely match words, US/non-UK photos here and there, voice/laugh/motion unheard by me. Workers hit the 5-hour limit twice: resume them with SendMessage after the reset.

## VIDEO G eVisa DONE (Dec 21 2026)
- 4:01 master + pack sent: uk_evisa_setup_5_steps_collage_hyperframes_chatterbox.mp4, 3 clickbait thumbs, 3 Shorts. Built as 4 parts (parts/P1..P4) joined with tpad gap fill, then mix_G.py + loudness. No jokes (legal facts), so no laugh track. Owner uploads.

## INSURANCE VIDEO (Part 2) MASTER DONE (Dec 21 2026)
- "Car Insurance Hacks for Newcomers: 5 Legal Ones (and 3 That Void Your Cover)": 5:11, same collage look, female Sam puppet (projects/insurance/puppets/figf.mjs, off-shoulder top, owner approved; owner asked for big bust/hips + seductive look, I declined that part), Alfie am_adam clone, laugh track at 2:43 after Titanic joke, music bed, 7 chapters, SRT, check.py youtube 12/12 (-15.3 LUFS). Pack: projects/insurance/full/UPLOAD_PACK (gitignored; video 185 MB), thumbs A/B/C, 3 Shorts, YOUTUBE_PACK.md. Code: projects/insurance/full (assemble.py, shorts.py, part_A..D/build.py).
- Lessons: voice line with a colon ('Check:') came out garbled, ASR-check every line; anchors must be unique (one bad anchor shifted the rest); stock photos can be foreign (NY voter form) - look at every photo; HyperFrames renders one at a time (lock). Unheard by me: voice, laugh, music. Dialogue shots are static puppets. Next: Part 3 car finance (FCA redress scheme paused to Feb-Mar 2027 hearing, no named lenders).
- Video G eVisa: NOT uploaded yet (owner corrected this Dec 23; plans to upload that night). ERROR FOUND Dec 23: the video shows gov.uk/e-visa on screen, which is a 404. Correct address: gov.uk/evisa. Description, pinned comment and SRT fixed in projects/videoG/pack; the picture still needs a patch. The master is only in the chat (container was replaced; parts P1-P4 were never pushed). LESSON: open every web address shown in a video with curl before rendering, and push part builders.
- Video F (immigration changes) DROPPED by owner Dec 23 2026: too late for the deadline.

## OWNER RULE (Dec 22 2026): THE PART-TIME JOBS VIDEO IS THE STANDARD RECIPE
- Owner liked it and ordered it saved as the way ALL videos are made from now on (Sam female + Alfie, matching real-photo backdrops, jokes + laugh, music bed, etc). Full recipe: projects/director/STANDARD_VIDEO_RECIPE.md (also linked from CLAUDE.md). Reference code projects/parttime. Owner will keep improving it; update that file with each change.

## OWNER RULES (Dec 22 2026, evening): STUDIO KIT + HIGHEST-VALUE FIRST
- Owner asked to save the reusable parts (music, laughter, characters, voices) so tokens are not spent again: projects/studio_kit (README.md). New video = one video.md.
- Owner: people already know common jobs; lead with the highest-paid ones and give hope (target, ceiling); common ones in one quick list. Applies to every topic: highest-value, least-known first.
- Jobs video v2 (projects/parttime2): 10 highest-paid student jobs, ONS ASHE 2026 part-time medians, NHS bank pay, university demonstrator pay, viral list checked (freelance and self-employed work is not allowed on a Student visa).
- Photo sources: Wikimedia searches are often refused from the cloud (shared address); Special:FilePath with a known file name works. Nappy.co and Flickr search forbid automated use. Do not put a laugh over pictures of real victims (Titanic sinking engraving).
- JOBS VIDEO v2 DONE (Dec 22 2026): "£27 an Hour? Highest-Paying Student Jobs UK (2026)", 5:54, check.py youtube 12/12, -14.0 LUFS, 6 jokes with laughs, 3 vertical Shorts, 3 thumbnails, full pack sent. First video made entirely with projects/studio_kit. Lessons: always read the speech-check text for numbers (one take said 2,083 instead of 2,393; round to "nearly £2,400"); check that a photo behind a named place is that place.

## FOREIGN LICENCE CAR INSURANCE VIDEO DONE (Dec 22 2026), remake of the insurance topic with the studio kit
- "£1,234 or £595? Car Insurance UK, Foreign Licence (2026)", 5:27, check.py youtube 12/12, -14.0 LUFS, 5 jokes, 3 Shorts, 3 thumbnails, full pack sent. Code, research and facts in projects/carinsurance2.
- Kit additions: `@word bg PHOTO` (photo cuts exactly on a spoken word), `rank N | NAME`, `price £N | SUB | COLOUR`, gag car, drawn insurance screens (scr_quotes, scr_form, scr_cal, scr_chat, scr_policy, scr_check), 44 UK driving photos with credits. Alfie no longer smiles at firm warnings. pack.py credits word-timed photos too.
- Lessons: Sam swallows "hundred" in numbers like 638 and 282 (say "more than £600", show the exact figure); use `@word bg` for lists of countries; look at page sheets before rendering (saved a re-render). YouTube blocks upload dates, channel sizes and comments from the cloud.

## TOPIC QUEUE (owner approved Dec 23 2026, make in this order)
1. Scams that target international students in the UK (DONE Dec 23, projects/scams).
2. Finding student housing without losing your deposit. (DONE Dec 23, projects/housing)
3. UK universities ranked for international students (official data only, no insults to named universities). (DONE Dec 23, projects/uniranked)

## SCAMS VIDEO DONE (Dec 23 2026)
- Full pack sent; owner uploads. Voice, laughs and motion not heard or watched by Claude. Text pack saved in projects/scams/pack.
- "£72,000 Gone! 7 UK Student Scams (2026)", 5:25, studio kit with the 3D photo camera, 5 jokes. Code, facts and research in projects/scams; 19 drawn phone/bank/chat screens added to the kit (projects/studio_kit/screens_scams.js draws them).
- LESSON: check.py passed 12/12 on a film whose picture froze 42 s before the end (a killed mix left a half-written clip that was reused). mix.py now writes clips safely and stops if picture and sound lengths differ. ALWAYS look at the film sheet up to the last second.
- LESSON: read every card on its own. "ASK FOR MONEY" next to the Home Office line said the opposite of the voice; write "NEVER ASKS FOR MONEY".
- Drawn screens must keep their text between y 215 and 600 (cards sit above). In vertical Shorts the kit blurs wide scr_* screens.

## CAR FINANCE VIDEO DONE (Dec 23 2026), Part 3 of the driving series
- "Car Finance UK on a Visa: The £3,000 Trap (2026)", 5:09, studio kit + 3D photo camera, 5 jokes, 3 Shorts, 3 thumbnails. Code, facts and demand in projects/carfinance. The payout position (FCA dropped the big plan 15 Dec 2026) changes fast: re-check before reusing.
- Lessons: Sam misreads some exact amounts, so say round ones and show the exact figure on a card; in a scene with `act S moonwalk` Alfie moves toward the middle, so use a `low` card, never `word`; a `gag` covers a `low` card, use one or the other; look for adverts (alcohol) inside street photos; look at the first frame full size.

## FIVE WAYS TO PAY FOR A CAR DONE (Dec 23 2026)
- "PCP vs HP vs Lease vs Cash: 2 Trap You (UK 2026)", 5:31, studio kit, 5 jokes, 3 Shorts, 3 thumbnails. Format: five coloured Alfies pay for the same £20,000 car in five ways, then all leave the UK in month 18; a sixth Alfie (used car, no loan) wins. Code, facts and demand in projects/carloan. New kit card `five` (README) fits any "same thing, five ways" topic.
- Photos: cc0.py (StockSnap, ISO Republic, Negative Space) works when Wikimedia is busy; check for foreign plates, dollars and US taxis.
- Lessons: a price is a cost, so never show it with a plus sign (use `*£220` for a winning cost); in Shorts keep the title under 28 letters or it covers the cards; never use the scr_check screen for car checks (it says "allowed to sell insurance").
## HOUSING DEPOSIT VIDEO DONE (Dec 23 2026)
- "£1,000 Deposit Gone? UK Landlord May Owe You £4,000 (2026)", 5:14, studio kit, 6 jokes, 3 Shorts, 3 thumbnails. Code, facts and demand in projects/housing. England only; rules from the 1 May 2026 rental law, re-check GOV.UK before reusing.
- OWNER RULE: use MORE pictures and mix real photos with our own drawings in every video. If Wikimedia refuses, use other free sites (projects/studio_kit/cc0.py) or download slowly.
- Lessons: check each voice line for a repeated sentence (one line was said twice and had to be trimmed); cards must not cover drawn screens; read any text inside a photo (an immigration stamp was behind a council fine). Voice, laughs and motion not heard or watched by Claude.

## UNIVERSITIES RANKED VIDEO DONE (Dec 23 2026)
- "Top 10 UK Universities by REAL Pay (Oxford Is Not #1)", 6:07, studio kit + 3D photo camera, 5 jokes, 3 Shorts, 3 thumbnails, full pack sent. Facts and rerunnable ranking in projects/uniranked (DfE LEO data, tax year 2023-24, next release June 2027). Low-ranked universities are never named.
- Kit additions: 25 real campus photos + 7 CC0 photos with depth maps, drawn screens scr_course / scr_sponsor / scr_feepay (screens_uni.js), `gag coin`. pack.py now also credits GFDL photos (it skipped them before).
- PHOTO METHOD THAT WORKS when Commons search is busy: take file names from the place's Wikipedia page, then photo_add.py (slow, honours the site's waiting time). cc0.py for general subjects.
- Lessons: deleting a script line renumbers the voice cache, so every later line is re-recorded (cut lines BEFORE voicing); time photos with `@word bg` when a place or a low number is named, so no real place sits behind someone else's bad number; use `list X=£n@word` so figures never appear before they are spoken; look for names, dates and foreign text inside photos (one payslip was Elvis Presley's).
## OWNER RULE (Dec 23 2026): TOPICS COME FROM WHAT PEOPLE SEARCH
- Before every new topic: (1) read the channel's video list and the topic queue so nothing is repeated; (2) run `tools/demand_scan.py` on several searches; (3) pick topics people search for every day, or a rule change with a near deadline, where similar videos already get strong views; (4) write the evidence (views, questions) in the project's demand.md.
- The SCRIPT and the INFORMATION carry the video. It must be worth watching even with average pictures: a strong true hook, facts most people do not know, clear steps the viewer can use today, no filler. If the script would not hold someone as audio only, rewrite it before making pictures.
- Titles, tags and hashtags must match the topic. Never use unrelated trending hashtags.

## CHANNEL STATUS + NEW TOPIC IDEAS (Dec 23 2026)
- Owner uploaded the eVisa and scams videos on Dec 23. The eVisa video went up with the wrong on-screen address (gov.uk/e-visa; correct is gov.uk/evisa): fix by pinned comment or a blur in YouTube Studio.
- Posting plan offered: one long video a day at 12:00 UK, one Short a day at 17:00 UK, not two long videos a day.
- APPROVED QUEUE (owner, Dec 23 night), full creative control, no waiting for "go", one after another in chat "UK driving and car finance / housing": (a) jobs that still get visa sponsorship in 2027 (projects/sponsorjobs, IN PROGRESS), (b) real cost of a British passport (projects/passportcost), (c) credit score from zero for newcomers (projects/creditscore), (d) Life in the UK Test (projects/uktest). Settlement 5 or 10 years was offered and NOT picked. Evidence: projects/topics/research_2026-12-23.md

## OWNER RULE (Dec 24 2026): DEEP RESEARCH, LONGER VIDEOS ALLOWED
- Owner: use as many tokens as needed, do extensive research, make informative videos, and let them run longer than 5 to 6 minutes when the information earns it. No filler.
- Scripts, facts and packs for passportcost and creditscore are written (Dec 24); voice and render still to do, in queue order.

## OWNER RULE (Dec 24 2026): ONE VIDEO AT A TIME
- Never work on several videos side by side: same CPU, so it slows everything. Heavy jobs (voice, render, mix) run one after another, never two at once, and the CPU is never idle: the current video goes first, and the NEXT video's voice fills the gaps (studio_kit/tools/gate.sh NAME LINES pauses it whenever a render, mix or sheet runs). Research, facts, scripts and packs for the next videos may be done alongside, they use almost no CPU. Finish and send the current video before rendering the next.
- Queue state Dec 24: (1) sponsorjobs in production. Waiting, script and screens ready, no voice yet: (2) passportcost, (3) creditscore, (4) uktest (photos still missing: isleman, caernarfon, canterbury, lochness, belfast, abbey, pankhurst, neagh, douglasharbour, mahomed, suffrage).

## SPONSORED JOBS 2027 VIDEO DONE (Dec 24 2026), queue 1 of 4
- "UK Visa Sponsorship 2027: 32 Jobs Cut, These Still Work", 7:36, studio kit, 4 jokes, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/sponsorjobs/facts.md (HC 791, short list of 28 jobs from 1 Jan 2027 to 31 Jul 2028; going rates planned to change in spring 2027, so re-check before reusing).
- PRIVACY LESSON: the kit photo `visa` showed a real traveller's name and passport number; now cropped to the stamps only. It was visible for a few seconds in earlier videos (scams, carfinance, carloan, carinsurance2, parttime2, uniranked); owner told, can blur in YouTube Studio. Run `tools/photo_sheet.py VIDEO.md OUT` before rendering and look for names, numbers, foreign text and wrong years.
- For a spoken date use a drawn calendar page (screens_jobs.js `cal`), never a photo of an old calendar.

## BRITISH PASSPORT COST VIDEO DONE (Dec 24 2026), queue 2 of 4
- "The REAL Cost of a British Passport: £23,508 (2026)", 7:21, studio kit, 5 jokes, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/passportcost/facts.md (fees of December 2026, HC 791 rules from 27 January 2027; re-check before reusing).
- Before voicing, run `tools/anchor_miss.py VIDEO.md` (words or photos that do not exist) and `tools/anchors.py VIDEO.md` (word said twice: write `@word/2`). Before trusting the voice watcher, check that `episode.json` exists: a wrong emotion tag in the script means nothing gets recorded.
- Aim for a new picture every 2 to 4 seconds (tools/static.py lists the still parts). For Shorts, tall drawn screens need a phone-shaped version in photos/vert (screens_pass_vert.js): the characters' heads cover anything low.
- Tools: tools/shortswatch.sh NAME renders the Shorts and restarts if it stops.

## CREDIT SCORE VIDEO DONE (Dec 24 2026), queue 3 of 4
- "UK Credit Score From ZERO: Your Bank Never Sees This Number (2026)", 6:42, studio kit, 3 jokes, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/creditscore/facts.md (HSBC country list and score scales change: re-check before reusing).
- Kit: `tools/vert_fit.py NAME` makes a phone-shaped copy of any drawn screen for Shorts. `price` always adds a pound sign, so write percentages as `mid r 35% ...`; in a `list` the figure goes after `=` (`AT 6.5%=£1,687@£1,700`); a list of 5 covers the top card, so add `clear top`.
- Do not use the photos `payslip` (Elvis Presley's name) or `keyhand` (car keys) for a normal salary or rent.

## LIFE IN THE UK TEST VIDEO DONE (Dec 24 2026), queue 4 of 4: THE APPROVED QUEUE IS EMPTY
- "Failed 105,707 Times in a Year. Can You Pass? Life in the UK Test 2026", 7:33, a 10-question quiz, studio kit, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/uktest/facts.md (the Home Office is reviewing the test: re-check before reusing).
- Kit: `node screens_quiz.js QUIZ.json` draws quiz cards over a blurred photo, options appear as they are read; `# floaters: none` in video.md removes the drifting pound signs; the bottom ticker no longer runs out in scenes over 70 s.
- LESSON: read the ORIGINAL FILE NAME in photos/CREDITS.txt before using a photo. The kit photos `testcentre` and `testcentre2` are DRIVING test centres (small sign on the wall): only for driving videos. It is visible for a few seconds in the passport cost video.
- The figure 105,707 counts failed TESTS, not people: never write "105,707 people failed".
- Next: ask the owner for the next topics, after a fresh demand scan.

## OWNER RULES (Dec 24 2026): NEVER REPEAT JOKES, REAL FACES ON THUMBNAILS
- Owner is annoyed that Michael Jackson and the moonwalk were in 6 videos (Batman in 9, King Charles in 8, Spider-Man in 8). RETIRED for good: Michael Jackson, moonwalk, Batman, Superman, Spider-Man, King Charles, Titanic, Iron Man, Nolan, Hulk, James Bond, Harry Potter. Jokes now come from the topic and from Alfie, with one running joke. Run `tools/jokes.py all` before writing and `tools/jokes.py VIDEO.md` after. This wins over every older joke rule in this file.
- Owner is not satisfied with titles and thumbnails (good videos, few views). New rules in projects/director/THUMBNAIL_RULES.md: one big real CC0 face, 2 to 4 words, one bold colour, a different person each time, title starts with the words people search. 11 new thumbnails and titles for older videos: projects/thumbs_v2 (sent Dec 24). 14 public videos have 6 to 64 views, so YouTube has hardly shown them: ask the owner for the Studio Reach screenshot (impressions and click rate) before blaming thumbnails.
- Topics: HMRC tax refund (projects/taxrefund, pizza picture) then IHS refund (projects/ihsrefund, theme park ticket picture). Next ideas with evidence: projects/topics/research_2026-12-24.md (TV licence letter, bring parents, bank statement mistakes, switch to Skilled Worker, parking tickets).

## HMRC TAX REFUND VIDEO DONE (Dec 24 2026)
- "HMRC Tax Refund 2026: 730,000 Went Unclaimed. Is One Yours?", 7:28, studio kit, tax explained as one pizza with 12 slices, 5 new jokes, 4 Shorts, 3 thumbnails with real photo backgrounds, full pack sent. Facts in projects/taxrefund/facts.md (re-check codes and the 5 April 2027 closing date before reusing).
- Kit: Sam and Alfie step aside when a drawn screen is up; floating pound signs no longer appear over drawn screens; `photos/vert/NAME.jpg` + `d_NAME.jpg` = own crop of a photo for Shorts.
- LESSONS: look at the full film sheet before making Shorts (a card covered the pizza, an immigration stamp and a South African bank card sat behind tax lines). Over a drawn screen use only `top` cards, never `low`, `mid` or `tape`. Look at props in stock faces: one woman was holding a Bitcoin. The pack sheet copies thumbs/sheet.jpg, so rebuild it after changing thumbnails. A watcher loop lasts 2 hours: start it again if the job is longer.
- OWNER RULE: thumbnails always have a real, relevant photo background, never a plain colour.

## IHS (HEALTH SURCHARGE) REFUND VIDEO DONE (Dec 24 2026)
- "IHS Refund 2026: Work in Care or the NHS? Claim Every 6 Months", 8:10, studio kit, the surcharge explained as a theme park ticket torn into 6-month pieces, 6 new jokes, 4 Shorts, 3 thumbnails with real photo backgrounds, full pack sent. Facts in projects/ihsrefund/facts.md (16 hours a week on average, 28 unpaid days, back to 31 March 2020: re-check before reusing).
- Kit: `tools/vert_fit.py` phone copies fill the whole frame (no band behind the card). Own phone crops made for `mumchild` and `oldyellow`: in Shorts the middle of a wide photo is used, so a person at the side is cut off unless `photos/vert/NAME.jpg` exists. `oldyellow` shows a number plate in Shorts without that crop.
- Do not use the photo `passports` (foreign passports) or `visa` (US stamps) for UK visas: use `stamp` or a drawn screen.

## NEW THUMBNAILS + TITLES FOR UNIVERSITIES AND STUDENT JOBS (Dec 24 2026)
- 3 real-face thumbnails each (projects/uniranked/thumbs_v2.json, projects/parttime2/thumbs_v2.json; these replace the single ones in projects/thumbs_v2) and new search-first titles (their youtube.md). Faces now used up: face_glasses, face_curly, face_wow, face_redman, face_bigsmile, face_headphones.
- Both videos showed the photo of a real person's visa page (name, number) for 3 seconds. Fixed by putting `stamp` into the scene's own assets folder and re-rendering that one scene. Upload only the files whose pack was rebuilt on Dec 24.
- How to see what is on the channel: youtube.com/@desithinkersuk/videos with a consent cookie, or feeds/videos.xml?channel_id=... (last 15). On Dec 24 evening 16 long videos were up. NOT up: uniranked, parttime2, carinsurance2, carfinance, carloan, sponsorjobs, passportcost, creditscore, uktest, taxrefund, ihsrefund.

## TOPIC QUEUE (owner approved Dec 24 2026 evening, make in this order, full creative control, no "go" needed)
1. TV licence letter (projects/tvlicence, DONE Dec 24).
2. Parking ticket: council or private, pay or appeal (projects/parkingticket, DONE Dec 24).
3. Bringing your parents to the UK: visitor visa and why it is refused (projects/bringparents, DONE Dec 25). THE QUEUE IS EMPTY: ask the owner for the next topics after a fresh demand scan.
- Refusal rates come from the Home Office table Vis_D02 (own sums, never from blogs). Before cutting out a new face, check it is not an old kit face under another name (compare with photos/face_*.jpg). In thumbs.json the 4th `cut` number is the HEIGHT: use 740 or more so nobody floats.

## CAR VIDEOS: NEW THUMBNAILS + TITLES (Dec 24 2026)
- carinsurance2, carfinance and carloan are not on the public channel yet. Each now has 3 real-face thumbnails (thumbs.json) and a new search-first title (youtube.md); these replace the car rows made earlier in thumbs_v2.
- Faces now used too: face_side, face_look, face_meeting_c, puzzled, face_boss, face_laugh, face_laptophead_c. Pick new people next time.

## TV LICENCE VIDEO DONE (Dec 24 2026), queue 1 of 3
- "TV Licence Letter 2026: "We Only Watch Netflix" and Still Convicted", 7:51, studio kit, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/tvlicence/facts.md (the £150 plan for every household from January 2028 is not law yet: re-check before reusing).
- LESSONS: read the END of every line in the speech check (one line lost its last words, "do not sign"). No stock faces under "convicted" or "guilty". Do not use the photo `face_gasp` (Christmas hat with mirrored writing). When stopping gate.sh also stop voicewatch.sh, or the voice runs beside the render. Watcher loops last 2 hours: start them again when they end.

## PARKING TICKET VIDEO DONE (Dec 24 2026), queue 2 of 3
- "Parking Ticket UK 2026: Don't Pay Yet! New Rules Cut £100 to £20", 6:47, studio kit, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/parkingticket/facts.md (new private parking rules only for parking from 21 December 2026: re-check before reusing).
- LESSONS: never show the punchline picture before the punchline is spoken (the cows). `tools/onset.py V` proves that no first word is cut when the normal speech check misses one. A photo credit must never be "?": open the photo page and read the author.

## PARENTS VISITOR VISA VIDEO DONE (Dec 25 2026), queue 3 of 3
- "UK Visitor Visa for Parents 2026: 5 Mistakes That Get It Refused", 6:29, studio kit, 4 Shorts, 3 thumbnails, full pack sent. Facts in projects/bringparents/facts.md (Home Office figures to September 2026, fee £135: re-check before reusing).
- LESSONS: the `# chapters:` line needs exactly ONE name per scene (12 names for 11 scenes gave the last chapter a wrong title). Do not use the photo `face_coin` for normal money (it is a Bitcoin). A `low` card covers a drawn letter: use `top`.

## NEW DIRECTION, WAITING FOR THE OWNER'S DECISION (Dec 25 2026)
- Owner uploaded all finished videos, one a day. Feedback: they all look the same (same look, same two voices). Wants different kinds of videos, each with its own look and voice.
- Research, ranking and looks: projects/topics/new_direction_2026-12-25.md. Order proposed: UK cities ranked, UK history (built by newcomers), hackers and bank accounts, AI and UK jobs, first home, English stories, 3-day emergency kit. Cheating, jawline and hair go to a second channel.
- YouTube's earning rules: channels that look made from a template, or use AI personas as experts on law or money, cannot earn. In guides Sam reports what GOV.UK says and never gives advice as an expert.
- The Dec 12 rule "history confuses the algorithm" was too strict: UK history for newcomers fits.
- Shorts must not carry unrelated hashtags (#pokemon, #sims4): YouTube may remove them.
- `tools/small_channel_scan.py "search"` shows if small channels win on a topic.

## OWNER RULES (Dec 25 2026): NO SHORTS, NEW PICTURES EVERY TIME, PACK IN ONE GO
- NO Shorts any more: the owner makes them in YouTube Studio. This wins over every older line here that mentions Shorts. Make them only if the owner asks again (the tools are in git history, see studio_kit/README.md).
- NEVER repeat a picture: not inside a video, and not from earlier videos unless the line names that exact place. A count showed some photos in 14 videos. `tools/photo_repeat.py` in the studio kit checks it.
- At the end send EVERYTHING together (guide, video, subtitles, thumbnails, description), also after a re-render: the owner does not want to scroll back for old files.

## OWNER RULE (Dec 25 2026): EVERY SHOW HAS ITS OWN LOOK, CHARACTERS, VOICES AND MUSIC
- Owner: the videos all look similar. From now on give each new series its own world and presenters. How: `# look:` and `# cast:` in video.md (projects/studio_kit/README.md, section LOOKS). Ready looks: road (road trip), case (detective board), show (TV game show). Do not put Sam and Alfie in everything.
- The three car videos were remade with these looks on Dec 25 (new scripts, voices, music, all photos new inside each video). They replace the versions of Dec 22-23: carinsurance2 = road trip with Ben and Maya, carfinance = detective Nora and Omar, carloan = game show with Rex and five players.
- All three were sent as full packs on Dec 25: insurance 5:39, car finance 5:15, five ways to pay 6:03. No Shorts. Voice, laughs, music and motion not heard or watched by Claude.
- LESSONS: before a render, print each photo's ORIGINAL FILE NAME and look at every photo with money, cards or papers: one "coin" was a Bitcoin, one was euro notes, one showed a real bank card. `tools/rebeat.py VIDEO.md V` puts changed photos or cards into the timing without a new speech check; `tools/finishwatch.sh NAME OUT` renders, mixes and checks, and restarts itself.

## UK CITIES RANKED VIDEO DONE (Dec 25 2026): first video of the new direction, new look and new narrator
- "Best UK Cities 2026: 51 Ranked by Money Left After Rent", 7:09, 1080p, "living map" look: a 3D map of the UK in code (three.js), coins fly from the pay tower to the tax office and the flats. One new narrator (Chatterbox, 1.08x), no Sam and Alfie. Owner said do not wait for "go". Pack: master, small copy, srt, 3 thumbnails, text, NO Shorts. Facts in projects/ukcities/facts.md (ONS pay 2026 first estimates, new figures autumn 2027). Engine, timing, sound, render and pack scripts: projects/ukcities/engine.
- This look fits any topic with places and numbers (rents, visas by city, wages). Do not use it for every video: each show keeps its own look and voice.
- LESSONS: make sheets of the finished 10-second pieces while the render is still running, delete the bad pieces and the last round films only those again. Bars in a chart must be true to scale. A long city name (Milton Keynes) must stay on one line or it pushes a line under the caption. Every city in the top ten must show its money figure. If a photo does not arrive, the title sits over the city's own 3D town.
- CREDITS: check where every map shape came from before writing the credit (ONS boundaries need "Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2026").
- PHOTOS: Geograph forbids automatic collecting (not used); Wikimedia now lets through about one photo in ten minutes, so ask for the most important place first; a drawn street replaces a generic house photo. Real Aberdeen harbour: studio_kit/photos/aberdeen_harbour.jpg.
- Next on the list (projects/topics/new_direction_2026-12-25.md): 2 UK history built by newcomers, 3 hackers and bank accounts, 4 AI and your UK job. Open questions to the owner: record their own voice for one show? A second channel for the cheating, jawline and hair ideas?

## OWNER RULE (Dec 25 2026): REAL PICTURES ARE NEVER SKIPPED, EVEN IF THEY ARE SLOW
- Owner liked the UK cities video but said the missing real photos made it weaker: "visual is one of the most important things why people watch, we can't skip it and make our life easy". Wait for the photos, even for hours. A drawn or 3D stand-in is not an excuse.
- Before any render: write a picture list (one real picture for every place, person, object and event named) and get EVERY one. The render does not start until the list is complete. If one site is slow, use other open archives as well (museums, national libraries, Openverse, Europeana, CC0 sites) and ask for the most important first.
- Start collecting pictures at the same time as the research, so the slow sites work while the script is written.
- Chat messages: the owner uses "speak" (read aloud) in the app and it read numbers in Thai. Write numbers as English words in chat replies ("seven minutes", "fifty-one cities"), short plain sentences, few symbols, tables only when needed.

## STUDENT JOBS + UNIVERSITIES REMADE (Dec 25 2026): two new looks
- Student jobs = "Pay Tower" (fully drawn building, a lift goes up one floor per job, no photos), 5:59. Universities = "The Pay League" (night stadium, giant screen, commentator Max, Alfie on the fan cam with cardboard signs, league table that fills up), 6:15. New jokes, no Shorts, whole packs sent. They replace the older versions of both videos.
- Engines: projects/studio_kit/engine/tower.mjs and league.mjs (beats listed at the top of each file). Build the look on a draft timeline while the voice records, then swap in the real timeline.json.
- LESSONS: text that changes with a number must use a setter (`live()` in league_run.js), not onUpdate, or it can be wrong when the renderer jumps. Never rebuild pages while the same scene is rendering. Run photo_repeat.py again just before the final render: the other chat may have used the same stock photos meanwhile.
- Football rankings go on a SECOND channel (see FOOTBALL CHANNEL below). Research: projects/topics/football_and_platforms_2026-12-25.md (tiny channels get 87,000 to 600,000 views; no match clips or badges). Facebook and Instagram: not worth it for money yet.

## FOOTBALL CHANNEL (owner decision, Dec 25 2026): a second channel, made in its own chat
- English football history and rankings, under the same Google account, same repo, same quality rules. Start prompt: projects/football/NEW_CHAT_PROMPT.md. All football work lives in projects/football/. That chat may commit and push to kit-v1.
- The rules "only UK newcomers + student life", "Sam + Alfie" and the GOV.UK badge are for the first channel (@desithinkersuk) only. Football shows get their own looks, narrators and music.
- No match clips, TV footage, commentary audio, club badges, league logos or press photos of players. No jokes about football disasters.
- NAME: **Clubopedia** (owner, Dec 25 2026). LOGO: the Little Devil (football with horns, its tail makes the C). Colours red, black, white only. Rules: projects/football/CHANNEL.md, art: projects/football/kit, upload files: projects/football/setup/pack.
- The channel is created (owner, Dec 25 2026). Every film ends with: subscribe, share with a friend, comment what you want to see next. Also make films for special days (Christmas film Dec 25 2026: projects/football/xmas). Owner wants /team helpers used to go faster.
- Logos and names: show the owner 3 to 5 choices on one sheet (big, round, tiny) with a recommendation BEFORE building the whole pack.

## OWNER RULE (Dec 25 2026): NEVER DEPEND ON WIKIMEDIA ALONE FOR PICTURES
- Use many archives. `python3 projects/studio_kit/open_pics.py find DIR "key=words"` asks nine at once (Europeana, Internet Archive, Wellcome, DigitalNZ, Library of Congress, Openverse, The Met, Cleveland, Chicago) and keeps only free licences; `keep` downloads with credits. `cc0.py` for general stock photos, the image-well skill as another way.
- Tested Dec 25: Europeana is the best one for old European football (Italy in the 1930s, Sweden, Scotland's library); DigitalNZ, Internet Archive and Wellcome answer fast; Library of Congress and Openverse are often busy; Europeana needs local words too (calcio, voetbal, fotboll). For old English clubs Wikimedia and scanned books (Internet Archive) are still the richest. Small ready-made copies (WIDTH=500) from Wikimedia take 12 seconds, not ten minutes.

## CLUBOPEDIA CHRISTMAS FILM DONE (Dec 25 2026)
- "Why Football Stopped on Christmas Day (Nobody Banned It)", 3:41, pop-up book look with Keeper and Referee in Christmas hats, 12 real photos, 7 jokes, carols in our own arrangement, YouTube check 12/12, full pack sent. Code, facts and script in projects/football/xmas; engine shared with clubage (VD=folder, SCRIPT=file, meta.json per film, after_voice.sh -> sound.py -> render.sh -> finish.sh -> pack.sh).
- LESSONS: one short film (35 lines) = about 25 min voice, 25 min render. Put the first page's things at time -2 so frame one is full. Look at sheets of finished pieces while the render runs, then re-film only the weak pieces. A photo needs at least 1.2 seconds. Cards must not sit on faces in photos. The speech check can skip words at a joint: check that line alone before re-recording it.

## CLUBOPEDIA: TWENTY CLUBS BY AGE DONE (Dec 25 2026)
- "Every Premier League Club Ranked by Age (2026/27)", 11:11, pop-up book look (Keeper the bookworm, a referee), 43 real old photos, 10 jokes, running score pubs against churches. Full pack sent. Code, facts and script in projects/football/clubage. The list of twenty clubs is for season 2026/27 only.
- The map film ("most popular English club in every country") was DROPPED: no honest data that may be reused (projects/football/research/video2_map_data.md).
- Shared tools in projects/football/clubage/engine: shots.cjs (short shots), allshots.cjs (one still per camera shot), look.sh (stills at chosen times), render.sh (4 workers, restarts itself), finish.sh, sound.py. Voices for a new cast: `VOICES='{"C":["bf_emma",0.98,"en-gb"]}' SCRIPT=... python3 clubage/mkep.py OUT`.
- PHOTOS: `WIDTH=500 python3 projects/studio_kit/tools/wiki_get.py get LIST` brings a Wikimedia photo every 12 seconds. When Wikimedia search is busy, take the file names from Wikipedia pages (player pages hold the best ones, for example the F.C. Amsterdam striker after beating Inter Milan). WIDTH=960 also works for many.
- LESSON: the app sends files up to 400 MB only. `clubage/engine/deliver.sh NAME` (background) makes a light master and the small copy after finish.sh. Do not take test pictures or encode while a film renders or a voice records: everything becomes many times slower.
- Uploaded by the owner on Dec 25 together with the Christmas film (youtube.com/@Clubopedia).

## CLUBOPEDIA: TEN LOST CLUBS DONE (Dec 25 2026)
- "10 Football Clubs That No Longer Exist (And What They Left Behind)", 9:31, clay stop-motion Lost Property Office, Olive the octopus (bf_emma) and Leo the goalkeeper (am_puck), 29 real photos, 13 jokes, own music. Full pack sent. Code and facts in projects/football/lostclubs. Owner should not get two films a day: suggested Monday 28 December.
- Engine: spec.js describes each table (st), camera (cam) and cards; `check.cjs` finds wrong words, missing pictures and short shots without a browser; `stills.cjs` gives one picture per camera shot in 40 seconds (W=4). Camera `i` zoom: smaller number = wider. It films 12 pictures a second and reuses equal pictures, so ten minutes of film render in 27 minutes.
- Order at the end: finish.sh, then deliver.sh (light master and small copy, background, about 6 minutes), then check.py, then pack.sh.
- NEXT IDEAS with demand: how far the original 22 Premier League clubs fell, lost stadiums, why clubs have their names. Ask or decide after a fresh demand scan and the first view numbers.

## CLUBOPEDIA: THE 22 ORIGINAL PREMIER LEAGUE CLUBS DONE (Dec 25 2026)
- "The 22 Original Premier League Clubs: Where Are They Now?", 7:48, sixteen-bit pixel video game (every relegation costs one life, levels = divisions), Arky the arcade machine (bm_fable) and Zara the player (af_heart), 35 photos, 14 jokes, own chip music. Code, facts and script in projects/football/original22. The counts (60 down, 47 up, 13 of 22 in the top division) are for December 2026 only.
- Pixel engine: pix.js (figures, level worlds), run.js (kinds of shots), spec.js (what happens when), check.cjs, stills.cjs, sound.py. Good for any "who went up, who went down" topic. Small text must be VT323, the other pixel fonts are hard to read.
- LESSONS: the cloud machine sleeps when the chat is quiet, even with a watcher that says nothing: let the watcher report every few minutes. chatterbox_voice.py does not write VOICE_DONE by itself: it ends with "NN lines". A time like 's3.4:two' means the FIRST time the word is said: "Two years later" caught a card meant for "two goals". Wikimedia: use WIDTH=960 or WIDTH=500 with wiki_get.py; asking page after page gives "too many requests".

## CLUBOPEDIA: NEW DIRECTION (Dec 25 2026, evening), wins over the older Clubopedia looks
- Owner watched films 2 (clay octopus) and 3 (pixel game): does not feel right, too complicated, jokes flat, wants REAL PICTURES. The age ranking (simple promise, 43 real photos) does best.
- New rules: one storyteller, one simple promise, real photo full screen most of the time, one picture = one idea, talk to the viewer, humour only from true facts, NO laugh track, NO sidekick, a different material per film. Evidence and rules: projects/football/research/what_works_dec25.md
- Owner LIKED the chalk sample (chalk drawings on real photos, projects/football/newlook): the lost stadiums film is being remade that way (projects/football/stadiums2).
- Dec 25 night: four more 30-second samples of one true story sent for the owner to pick from (projects/football/looks): newspaper, slide projector, sticker album, bold poster. WAITING for the pick before remaking the other films.
- Photo sources that work: Europeana (Dutch Anefo match photos, full size at service.archief.nl), Internet Archive scans of Caras y Caretas (Argentina and the 1930 World Cup), KartaView and Panoramax (free street photos of today, CC BY-SA 4.0). Wikimedia may answer 'wait ten minutes': obey it.
- Voice and render take turns (looks/auto2.sh idea): running both together makes the voice four times slower.
- Film 4 (lost stadiums): the paper version stays unsent. The CHALK version is the real one (below).

## CLUBOPEDIA: TEN LOST STADIUMS (Dec 25 2026), PAPER VERSION HELD BACK
- "10 Lost Football Stadiums: What Stands There Now?", 8:45, printed-paper world in three.js, Chalky the line-marking machine (bm_lewis) and Molly the pigeon (bf_alice), 23 real photos, 13 jokes, own string music. Code, facts and script in projects/football/stadiums. San Lorenzo's return to the Gasometro is a running story: re-check before reusing.
- The engine paints white pitch lines over anything that stands on the old ground (riso.js). Good for any "what was here before" topic.
- LESSONS: write foreign names in their normal spelling first (Buenos Aires, Montevideo); spellings with hyphens sound chopped. After the real timing is known, look at one still per shot and compare the PICTURE with the words: a word like "And" said twice can pull a picture in too early (write `word/2`). A light master is only needed when the finished file is over 400 MB.

## CLUBOPEDIA: TEN LOST STADIUMS IN CHALK DONE (Dec 26 2026)
- "10 Lost Football Stadiums: What Stands There Now?", 7:40, chalk drawings on real photos, one storyteller (bm_daniel), about 45 real photos, no laugh track, no sidekick, own guitar music. Code, script, credits in projects/football/stadiums2. Full pack sent. San Lorenzo's return to its old ground is a running story: re-check before reusing.
- Engine: `engine/core.js` (pic, text, man, who, sign, house rows, print = a framed photo), scenes in a.js, b.js, d.js, each scene starts at a spoken word (`s8.1:Italy-.2`, second time the word is said = `word/2`). Good for any "then and now" film. MAXR=6200k for clubage/engine/deliver.sh keeps grainy films under 400 MB.
- LESSONS: look at the FULL photo before saying what it shows (the column in Montevideo marks the centre spot, not the goal; the words "cero a cero" are written on the ground). "Nineteen minutes" sounded like "ninety minutes": say "in the nineteenth minute". While the render runs, look at sheets of the finished pieces, fix, delete the weak pieces: render.sh films them again at the end. Nobody may stand still for more than three seconds: let them walk in.
- WIKIMEDIA: after a "wait 600" it opened again and gave nine photos in 1920 px within four minutes. Try again once after the wait, big photos first.

## CLUBOPEDIA: WHAT WORKS NOW (Dec 26 2026)
- First numbers: "Every Premier League Club Ranked by Age" 4,066 views in 14 hours, the Christmas film 62. So: rank ALL twenty clubs of this season, every fan looks for their own club.
- Owner chose the NEWSPAPER look (sample 1) and wants it easy to understand, with a new hook every 15 to 30 seconds. Film in this look: projects/football/lowest ("Every Premier League Club at Its Lowest Point").
- BEST PICTURE SOURCE for football faces: the Dutch National Archive (Anefo) through Europeana, CC0, 1920 px, fast. `lowest/tools/na.py KEY="voetbal AND keeper"` makes a sheet to look at, `nakeep.py KEY#3=NAME` downloads with credit. Search in Dutch (supporters, keeper, doelpunt, afgelast, regen).
- WIKIMEDIA: one queue only (`lowest/tools/dl.py`). About one try in five works, so 40 photos an hour. Files narrower than 960 px cause ten-minute waits: choose bigger ones. `cat.py "x=Category:Boothferry Park"` lists every big free photo of a place in one request, `lic2.py` gets all licences and authors in one request.
- `lowest/tools/auto.sh` films each 10-second part as soon as its pictures are there, so the processor never waits for the whole list.
- LESSON: look at the full photo before using it: seats can form a club badge, and the same man was used twice under two names.

## CLUBOPEDIA: EVERY CLUB AT ITS LOWEST POINT DONE (Dec 26 2026), newspaper look
- "Every Premier League Club at Its Lowest Point, Ranked (2026/27)", 10:29, one storyteller (bm_george), about 110 real photos (half of them Dutch National Archive, CC0), one front page per club, own quiet ragtime piano, 3 thumbnails, full pack sent. Code, script, facts and credits in projects/football/lowest. The list of twenty clubs and the results of spring 2026 are for season 2026/27 only: re-check before reusing.
- Engine: `lowest/engine/news.js` (front page, print on the desk, strips, handwriting, floors of the building, table, goal animation), `film.js` (what happens when). Good for any "ranked" film with old photos.
- Small photos (under 960 px) look sharp as a print lying on the desk (`PR` in film.js). Search the Dutch archive for the English club name first: it has real matches of Leeds, Sunderland, Chelsea, Fulham, Newcastle, Liverpool, Tottenham and Manchester United.
- LESSONS: check doubles by archive number, not by file name. Blur or replace club badges on buildings and tournament logos on screens. Film everything once more in one clean pass at the end (15 minutes for ten minutes of film). For a film over ten minutes use MAXR=4700k in deliver.sh. The credits in the description are grouped by licence, otherwise it is longer than 5,000 characters.

## OWNER RULES FOR CLUBOPEDIA (Dec 26 2026, afternoon), win over the older Clubopedia rules
- LAUGHS ARE BACK: every joke gets a short audience laugh right after it, so viewers know what is a joke and what is a fact. Never a laugh on a plain fact. (This replaces the "no laugh track" rule of Dec 25; still no sidekick.) How: list `J` of joke lines in `names/engine/sound.py`.
- Look at the channel every 4 to 6 hours (scheduled task "Clubopedia channel check", 07:23, 13:23, 19:23 UK time): what grows, what does not, choose the next film from that.
- Topics from what people search, first for the clubs with the biggest fan bases: Arsenal, Liverpool, Tottenham, Manchester United. Queue: projects/football/NEXT.md.
- Always full creative control. Replies very short (ponytail skill is on). Ask only when something is truly unclear.
- First numbers, Dec 26: "ranked by age" 6,900 views in two days, Christmas film 99, lost stadiums 20: all twenty clubs of this season in one ranking wins.
- MUSIC LEVEL LESSON: measure the music over the whole film (plain average); a measure that skips quiet parts said 25 dB when the music was nearly silent.

## CLUBOPEDIA: EVERY CLUB NAME EXPLAINED DONE (Dec 26 2026), station board look
- "Every Premier League Club Name Explained, Ranked by How Strange It Is", 11:40, split-flap station board with a guessing game (three seconds per club), one storyteller (bm_daniel), 147 real pictures, laughs after ten jokes, full pack sent. Code, facts and credits in projects/football/names. For season 2026/27 only.
- NEW PICTURE SOURCES: Wellcome Collection in full size (tools/wel.py), Panoramax 360-degree street photos (pano.py: choose any direction and zoom), KartaView (kvs.py), Rijksmuseum. Straighten leaning street photos before use.
- LESSONS: put a second picture into the first ten seconds; show the full ranking again under the last question; to change a finished film delete only the 10-second pieces that changed.
- YOUGOV has a "disliked by" and "liked by" figure for every club (yougov.com/en-gb/topics/sports_team/NAME): honest base for rankings; no date or sample size on the page.

## CLUBOPEDIA: ALL 20 CLUBS ON TRIAL DONE (Dec 26 2026), football court look
- "Why Everyone Hates Your Club: All 20 Premier League Clubs on Trial", 14:12, ranked by the YouGov "disliked by" figure, every club gets a charge, exhibits and a defence, viewers are the jury. One storyteller, 216 real pictures (old court prints by Daumier and Rowlandson, Dutch National Archive football), laughs after jokes, full pack sent. Code, facts and credits in projects/football/trial. For season 2026/27 only.
- LESSONS: `tools/st.cjs` needs the number of browsers as second argument, four at most. Pause the next film's voice (kill -STOP) while a film renders, resume it afterwards. Compare every SIGN with the picture under it, second by second (noodles stood on a tractor). A bird called an eagle must be an eagle. Blur club crests with houses/tools/blur.py.

## CLUBOPEDIA: EVERY STADIUM HAS A SECRET DONE (Dec 26 2026), estate agent look
- "Every Premier League Stadium Has a Secret, Ranked (2026/27)", 9:27, twenty stadiums sold like houses (red doors, FOR SALE boards, a golden key for the secret, yellow notes for jokes), 144 real pictures, laughs after jokes, full pack sent. Code, facts and credits in projects/football/houses. For season 2026/27 only.
- LESSONS: in film.js a word like 'The' also matches "the", "they" and "there" (it means: the first word that BEGINS like this, big or small letters), so write 'The/2' and check the "short:" list of cues.cjs after the voice is done. Sticky notes and signs must never sit on a face: look at one still per shot with the real timing. Stadium photos often show the club crest: blur them with tools/blur.py.
- Channel, Dec 26 evening: ranked by age 7,586 views and still growing, Christmas 126, lost stadiums 98, lowest point just uploaded.

## CLUBOPEDIA: HOW BIG IS YOUR CLUB DONE (Dec 26 2026), museum scale look
- "How Big Is Your Club REALLY? All 20 Premier League Clubs Ranked by Size (2026/27)", 11:56, every club is weighed on five scales (trophies, top seasons, crowd, income, followers) and gets an animal from mouse to blue whale; twist: without followers Liverpool is number one. 178 real pictures (Archibald Thorburn's animals from the Internet Archive, Dutch National Archive), laughs after 21 jokes, full pack sent. Code, facts and credits in projects/football/size. Numbers are for season 2026/27: re-check before reusing.
- LESSONS: the long speech check can squeeze or skip words, then pictures and captions come at the wrong time: check single lines (`lineasr.py`) and put the better word times into words.json before timing.py. Never use an old photo of a real worker or an old colonial picture for a joke. In a tall animal picture show the head first. Numbers on a dial must stop before the picture changes. Search every stadium photo for badges (tools/blur.py) BEFORE rendering. For the Dutch archive use nakeep.py, not keepurl.py.

## CLUBOPEDIA: THE 22 ORIGINAL CLUBS, SCHOOL REGISTER LOOK DONE (Dec 27 2026)
- "All 22 Original Premier League Clubs, Ranked: Who Never Left? (1992 to Now)", 12:29, an old teacher reads the school register: 35 boxes per club (tick = in the Premier League), ranked by seasons, then by points; riddle at the start (last after week one = number one). 250 real pictures (180 of them CC0 from the Dutch National Archive), laughs after jokes, full pack sent. It replaces the pixel film (original22), which stays unsent. Code, facts and credits in projects/football/school. Counts are for season 2026/27 only.
- LESSONS: check the voice line by line (`school/tools/lineasr.py`) and move the word times to the real sound (`onsetfix.py`): then pictures and labels land on the word. `shotwords.cjs` lists every shot with too few pictures. Old scanned photos have film edges and white teeth at the sides: crop them (box in mkpics.py) BEFORE rendering. If Wikimedia says "wait 600" twice for one photo, take another photo of the same place.

## CLUBOPEDIA: EVERY CLUB'S BIGGEST RIVALRY (Dec 27 2026), old postman look
- DONE, full pack sent Dec 27. "Every Premier League Club's Biggest Rivalry, Ranked (2026/27)", 11:24, an old postman delivers angry letters: one match = one letter, 15 rivalries cover all 20 clubs, ranked by number of matches. 278 real pictures, half of them old colour postcards. Code, facts and credits in projects/football/post. Match counts are for December 2026 only: re-check before reusing.
- BEST NEW PICTURE SOURCES for English towns and funny animals: (1) Newberry Library postcards by Raphael Tuck on the Internet Archive (search `identifier:nby_LL*`, page picture `https://archive.org/download/nby_LL####/page/n0_w1900.jpg`): nearly every English town, comic dogs, frogs and ducks, big and fast; (2) Library of Congress (`https://www.loc.gov/photos/?fo=json&q=...`): colour views of England from the 1890s, 3 seconds each. Tools: post/tools/addpics.py.
- LABEL RULE (film_head.js, function T): a label belongs to ONE picture: it starts early enough to be read there and disappears with it. Before, "CHAMPIONS" stayed two seconds on the wrong town.
- LESSONS: a cue word now matches the exact word first ("No" no longer matches "November"); `word/2` still counts beginnings of words. Check with the FINAL timing that no label sits on a mouth or on the last row of a table. Search a photo's own page for the place: a "stadium" picture was the rival's ground.
- Count the finished pieces before joining (render.sh now stops when one is missing): one crashed piece almost made the film ten seconds too short. Archive photos can have a museum stamp stuck on them; round-camera street photos (Panoramax) must go through post/tools/pano_view.py first.
- Finished and waiting for upload on Dec 27 (one a day): trial, school, size, houses, names, rivalries. Next film idea with evidence: NEXT.md number 6 (curses).

## OWNER RULE (Dec 27 2026): COMMENTS ON CLUBOPEDIA
- At every channel check read the comments too (projects/football/tools/comments.py). For each one not answered: write a humble, welcoming reply to copy and paste, and remind the owner in every message until it is on YouTube. Full rule: projects/football/CHANNEL.md, "HOW WE REPLY TO COMMENTS".
- Before an upload, look if viewers' corrections are handled in that film. The names film got three new lines this way (names/tools/patch1.py + splice.py: change a finished film in 15 minutes instead of an hour).

## OWNER RULE (Dec 27 2026): ALWAYS NAMES AND REAL FACES (Clubopedia)
- Always say player and manager names, always show their photo, only photos that are free to use (licence checked, photographer credited). This wins over the older lines "no modern photos of players" and "blur badges": badges inside a free photo may stay. Agency photos and TV pictures stay forbidden.
- TIMELY FILMS: when big news breaks for a big club (Manchester United bottom at Christmas 2026), make a short film the same day; the comments show many Manchester fans. Check the table and the result on two sources just before the voice is recorded.

## PHOTO BREAKTHROUGH (Dec 27 2026): how to get Wikimedia photos fast
- Ask `https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/FILE/1280px-FILE` (sizes 330, 500, 960, 1280 only), NOT upload.wikimedia.org: forty photos came in ten minutes instead of four hours. Never ask for the original file: that causes the ten-minute wait. Tool: projects/football/mun/tools/dl.py (KEY | file name in want.txt, run lic.py first), one photo every four seconds.
- Category pages (`commons.wikimedia.org/wiki/Category:NAME`) list the file names when the search is busy. Sets of real matches with today's players: "Manchester United v Arsenal, 2 December 2021", "Manchester United v Brentford, 2 May 2022", "Brentford vs Sunderland, 5 September 2026", World Cup 2026 player photos by Bryan Berlin.
- Modern colour stock (CC0): `cc0.py find` with soccer, stadium, gym, running, lemons, newspaper, phone. Bernabeu and the Bayern stadium are in there.
- OWNER RULE: films about today's clubs use TODAY'S players and modern colour photos; old black-and-white photos only for a real old story or one joke.

## CLUBOPEDIA: WHY MANCHESTER UNITED WILL BOUNCE BACK DONE (Dec 27 2026), same-day news film
- 11:17, newspaper look, one storyteller at 1.15x speed, a new picture every 4 seconds, about 160 real pictures, mostly today's players in colour. Whole pack sent at 20:15 on the owner's word, before Crystal Palace v Arsenal had ended (the film says United are 17th after beating Forest 2-0). Code, facts and credits in projects/football/mun. League numbers are for 27 December 2026 only.
- LESSONS: fast voice = `TEMPO=1.15` for after_voice.sh AND timing.py (they must match, otherwise lines are cut in the wrong places). Check the voice line by line (school/tools/lineasr.py): it found one phrase said twice. In film.js a cue word also matches the BEGINNING of an earlier word ("no" matches "Now"): write `no/2`, or compare both ways with a small script before rendering. A number card must not stay empty while the voice leads up to it: show a photo first. Never run two voice jobs at once (`pgrep -af chatterbox`).

## CLUBOPEDIA: TODAY'S PLAYERS IN COLOUR, FREE (Dec 27 2026, best photo source so far)
- Wikimedia user Timmy96 photographs Fulham and Brentford home matches, about 150 to 200 photos each, CC0, the newest from November 2026. Fulham play everybody, so nearly every club is there with its players and manager. Category names: "Fulham v Newcastle United, 7 November 2026", "Fulham v Hull City, 17 October 2026", "Brentford vs Sunderland, 5 September 2026", "Fulham v Liverpool, 4 January 2026", "Brentford v AFC Bournemouth, 27 December 2025", "Fulham v Nottingham Forest, 22 December 2025". Lists of all matches: "FA Premier League matches in 2026" (and 2025, 2024), "Matches of Fulham FC in 2026". Also "Leeds v Sunderland, 30 July 2026", "Crystal Palace v Arsenal, 24 May 2026" (champions with the trophy), "FA Cup Final 2025", "2025 Football League Cup Final".
- Tool: projects/football/mun/tools/catp.py lists a category even when the search is busy (wait 1 to 5 seconds between pages, an empty answer means: ask again later).
- STRATEGY for the channel (evidence and order): end of projects/football/NEXT.md. Short: all 20 clubs in one ranking about money, danger or shame, today's faces, one film a day.

## CLUBOPEDIA: COURT FILM UPDATED WITH TODAY'S PLAYERS (Dec 27 2026, late)
- "Why Everyone Hates Your Club" now opens with Gyökeres, Haaland, Williams-Barnett and Gabriel, about 50 modern photos swapped in, new thumbnails with today's stars ("MOST HATED CLUB?"). For upload on 28 December. Text says GUILTY only about the club, never on a person.
- Plan of one film a day (evidence in projects/football/NEXT.md): 28 Dec court, 29 Dec original 22 (school, updated), 30/31 Dec new film "Every Premier League Club's Most Expensive Mistake" (projects/football/mistakes, returns-desk look: receipt on the right, price labels, "now serving" number), then names, size, stadiums, rivalries, each with modern photos first. Do not send the old versions.
- `trial/tools/modern.py` and `school/tools/modern.py` show how to swap old photos for modern ones in an hour: list KEY=photo box|view, then prep.py, then film only the changed 10-second pieces again (`redo.sh`).

## CLUBOPEDIA: ALL OLD FILMS UPDATED WITH TODAY'S PLAYERS (Dec 27 2026, night)
- Upload order: 28 Dec court film, 29 Dec original 22 (school), 30/31 Dec most expensive mistake, then names, size, stadiums, rivalries. Every film now shows a named player of today for every club (names: station board, size: behind the five numbers, stadiums: "PLAYS HERE", rivalries: name strip over the letter), and has thumbnails with cut-out faces: projects/football/kit/thumbs_faces.mjs.
- FACE ABOVE A CARD: when a card covers the lower half of the picture, cut the photo so that the whole face stands in the upper half: `face()` in projects/football/post/tools/faces.py (give the centre and height of the face; missing edges are filled softly).
- A name strip may only stand over a photo of that person. Check first with the squad list of this month who plays where.
- projects/football/mun/tools/refcheck.py DIR/full FILM.js lists cue words that catch the beginning of another word: run it after every new voice (the engine of the rivalry film already takes the exact word first).
- The disk of the cloud machine is small: delete `full/pic` and `full/pic.mp4` of films that are sent. The app takes files up to 400 MiB: MAXR=4300k in last.sh.

## CLUBOPEDIA: OWNER FEEDBACK AND FILMS OF DEC 28 2026
- Owner LOVES the school register film (22 original clubs): lady teacher voice bf_alice, sweet persona, jokes land. He rejected the first court film: old man's voice, 14 minutes, slow, the same five steps for every club. Rules since then: projects/football/CHANNEL.md "OWNER RULES (Dec 28 2026)": lists of twenty at most about 10 minutes, no fixed template per club, never bm_lewis, no guessing games and no silent countdowns.
- DONE and sent: "Every Premier League Club's Most Expensive Mistake" (11:07, returns desk, projects/football/mistakes, scheduled for 29 Dec) and the names film version 2 without the pauses (11:01, for 30 Dec).
- MONEY: see the end of projects/football/NEXT.md. Ads need 1,000 subscribers and, for new channels from 1 Feb 2027, 8,000 watch hours. Subscribers are the slow part, so every film asks for the subscription once in the MIDDLE too, as part of the story.
- LESSON: a YouTube description over 5,000 characters stops the pack: for "4.0" licences list only the photographers' names (pack.sh of mistakes).
- HATE FILM VERSION 2 DONE and sent (Dec 28): "Why Everyone Hates Your Club", 10:27, strict lady judge, one crime and one punchline per club, for 31 Dec. LESSON: compare the YEAR of every story with the coach in the picture (a coach of today stood under "relegated 2016"). A small speech check hears "lasagne" and names wrongly: write "lasagna" and "Kai-saydo" for the voice.
- MAN CITY FILM in production (projects/football/city): "Man City Are Second. By February They Could Be Last", the 958-page judgment told with a lemonade stand, look = book page + yellow highlighter. Always "the judges say", City deny and appeal. After Everton v City (29 Dec) check points, position and Haaland's goals in the script.
- cc0.py: one folder per process, otherwise the credits file is overwritten.
- STADIUM SECRETS (new cut, 9:14) sent Dec 28; replaces the Dec 26 file, which had nonsense words after "on the same street" and faces under the signs. RULE: run school/tools/lineasr.py on EVERY film before filming (one line at a time): only this finds words that the voice invents at the end of a line. school/tools/relines.py repairs squeezed word times (set TEMPO and SCRIPT, then timing.py again).
- RIVALRY FILM (new cut, 10:45) sent Dec 28 for 3 January; replaces the Dec 27 file. Harry Kane and Carlos Tevez now have name and face. LESSON: a stamp or label near the edge can lose its last sign ("WRONG PLACE ?" lost the question mark): look at one full-size still of every stamp that stands at x above 1400. When a script line goes, search sound.py for the old cue word too.
- SIZE FILM (new cut, 10:35, voice bf_isabella at TEMPO 1.24) sent Dec 28 for 5 January; replaces the Dec 26 file. No guessing, seven new pictures. LESSONS: when a sentence makes a photo stay over 5 seconds, add a second picture at a word in the middle; the run.js of the post film lets short pictures borrow time from a long neighbour (now in size too). A pale old drawing needs more contrast before filming.
- UPLOAD PLAN: 31 Dec hate film, 1 Jan Man City (after Everton v City, 29 Dec), 2 Jan stadium secrets, 3 Jan rivalries, 5 Jan size, then Arsenal ("not done since 1935", idea in projects/football/NEXT.md). January plans of the big six: projects/football/research/jan2027_plans.md.

## CLUBOPEDIA: ARSENAL FILM DONE (Dec 28 2026), crown repair shop look
- "Arsenal Won the League. Now the Part They Haven't Done Since 1935", 7:58, one storyteller (bm_george), every failed try since 1935 is a broken crown with a repair ticket, then this season is tested four times, January rumour at the end. 162 real pictures, whole pack sent. Code, facts and credits in projects/football/arsenal. For about 7 January: check again after Fulham (30 Dec), Ipswich (2 Jan) and Brentford (5 Jan) if "top of the league again" (line 2) and the January rumours are still true.
- LESSONS: a label beside the middle of the picture must be written in two lines, otherwise the last letter falls off the edge ("THE FRONT PAGE"). The sheet of the FINISHED film found it, the single stills did not. finish.sh and deliver.sh want the project folder name (arsenal), not the short work folder name. Do not cut out faces with rembg while the voice records (memory): use studio_kit/cutout.py afterwards.

## CLUBOPEDIA: LIVERPOOL FILM DONE (Dec 28 2026), kitchen look
- "Liverpool's £331 Million Attack Scores Like Hull City. Here's Why", 6:49, one storyteller (bf_alice), a kitchen with teal tiles, chef's tape with marker pen, recipe cards; one ingredient is missing (a midfielder, not a striker). 140 real pictures, whole pack sent. Code, facts and credits in projects/football/liverpool. For about 9 January: check again after Villa (30 Dec), Coventry (2 Jan) and Sunderland (5 Jan) if Isak's goals, Gravenberch's injury, the Camara rumour and "Two more goals = level with City" still make sense, then give the owner the OK.
- LESSONS: the picture list first (`want.txt`), then lic.py and dl.py: 90 Wikimedia photos came in ten minutes. In film.js a cue like 'The' or 'Buy' takes the FIRST "the" of the line, big or small letters: write `The/5`, and look at the "short:" list of cues.cjs with the REAL timing. A drawn scene must show something from its first second (no empty wall or empty card). A new picture in the middle needs `{side:0}`, otherwise all later portraits change sides.

## CLUBOPEDIA: LAZIO FILM DONE (Dec 28 2026), empty theatre look
- "The Best Team in Italy Plays in Front of Empty Seats. Here's Why", 6:52, one storyteller (bf_emma), a club as a theatre: red curtain, gold frames, ticket labels, a seat map that fills up, own Italian waltz. 120 real pictures, whole pack sent. Code, facts and credits in projects/football/lazio. For about 11 January: check again after Fiorentina (2 Jan), Inter (6 Jan) and Como (10 Jan): first place, empty seats on 6 January, the transfer block; then give the owner the OK.
- LESSONS: look at every FACE under a name in the finished film: "Davide Frattesi" stood on Tonali, because two players were in the photo and the camera went to the wrong one. When two players are in a photo, check the shirt number and zoom in on the right one. The same photo may not come twice, also not with another crop.
- Chelsea film in production (projects/football/chelsea): money board game look, voice bm_daniel, own swing music. Season numbers must be checked after Ipswich (30 Dec) before the final render.
- CHELSEA STATE (Dec 28, 23:00): voice checked, all 37 pieces filmed and looked at in /home/user/che. After Ipswich (30 Dec) check s7.4 to s7.7 (17 matches, 33-30, eighth, four points), change the text or voice if needed, film only those pieces again, then `bash last.sh` and send the pack (about 14 January).
- TOTTENHAM next (projects/football/tottenham/script.txt, research/tottenham_facts.md, photos in /home/user/tot): satnav look, "the car that has the ball most and never arrives". Numbers must be checked after Brighton (29 Dec), City (3 Jan), Fulham (6 Jan) before the voice of those lines. Free photos of this season: Wikimedia user Ecco4k, "31.10.26" (Tottenham v Crystal Palace).
## CLUBOPEDIA: SCHEDULE AND BIG SIX THUMBNAIL (Dec 29 2026)
- Owner's schedule: 29 Lazio (but Liverpool was public early on 29: asked), 30 names, 31 most expensive mistake, 1 Jan size ("How Big Is Your Club"), 2 Jan 10:00 Arsenal (re-check after Arsenal v Fulham on 30 Dec). Suggested: 3 Jan Man City, 4 Jan stadium secrets, 5 Jan rivalries.
- Big Six thumbnail for the size film: size/thumb_bigsix.mjs (one real player per club in the club shirt, so badges come from the photo, never drawn logos). Sent to the owner Dec 29.


## OWNER RULE (from Dec 28 2026, holds for EVERY channel): NEVER THE VOICE bm_lewis
- The owner rejected the old man's voice bm_lewis (and its Chatterbox copy). Storytellers are ladies the owner likes: bf_alice first, also bf_emma and bf_isabella. The UK history film was recorded again for this reason (Dec 29).
## CLUBOPEDIA: WHY SOME FILMS DO NOT GET VIEWS (research Dec 29 2026)
- Winners from small channels in the last month: all twenty clubs ranked by a sharp money or shame metric (going bust 267k, most overpaid player 209k, how far the 22 originals fell 302k); Man United doom ("Can Man United Survive?" 748k). Short loaded thumbnail words, big club badges.
- Our weak ones: long hopeful titles about one club. Age ranking (simple, all fans, argument in comments) 21k. Next new film to make: which Premier League club is closest to going broke, all twenty.
- Owner wants clickbait. Allowed: true, sharp, question hooks. Never call a person a liar or accuse anyone (a question mark is no legal shield). Owner to decide on club badges in thumbnails.


## UK HISTORY FILM, "LIVING PAINTINGS" LOOK (Dec 29 2026), idea 2 of the new direction
- "Where Do British People Come From? 10,000 Years of Newcomers", 8:21, 158 real pictures (museums, Wikimedia, CC0 stock), one lady storyteller (bf_alice through Chatterbox, 1.12x), a relief globe, one sentence with seven missing words. DONE and whole pack sent Dec 29. Code, facts, credits: projects/newcomers (engine/README.md explains the steps). This look fits any history or culture topic.
- Thumbnail faces now used: face_oldwild, face_bluesky, face_orangehair.
- LESSONS: (1) read the newest owner rules in this file again before the voice is recorded: the first voice was one the owner had rejected on the football channel. (2) `labaudit.cjs` prints every name label beside the title of the picture under it: it found a print from the wrong year. (3) Word cards must end 0.6 s before the next line starts. (4) Voice lines can hold nonsense in the MIDDLE too: check each line alone (early.py), record two or three spellings of a hard name and keep the best. (5) Rijksmuseum pictures are free and large: iiif.micr.io link inside the object page. (6) "vanished" sounds like "banished": say "disappeared".
- Next ideas of the new direction, in order: hackers and bank accounts, AI and your UK job, first home, English stories, 3-day emergency kit (projects/topics/new_direction_2026-12-25.md).
- SENDING LIMIT: one file may be at most 400 MB in the chat. Encode the master to about 320 MB (crf 23.6 for this look) BEFORE sending, otherwise the main video does not arrive.

## CHANNEL STUDY AND NEW DIRECTION (Dec 29 2026), owner's idea, waiting for the final yes
- Owner: @desithinkersuk gets no views, Clubopedia does. Wants broader subjects that British people also watch: UK life, home cooking against fast food, money, gym, motivation. Study with all numbers: projects/topics/channel_study_2026-12-29.md.
- Reasons: narrow subject (visa, tax), no "find yourself" in the film, thumbnails with cartoons or stock strangers, the name "Desi Thinkers UK", films too short.
- Proposed order: 1 the 40 most common surnames ranked (ONS newborn data 1996 to 2025), 2 every British house ranked by cold, 3 supermarkets and ready meal against home cooked, 4 where your salary puts you, 5 body films with NHS facts. Length 10 to 15 minutes when the facts fill it. Gym and motivation speeches: not now.
- OWNER RULE: the stock-face thumbnails are NOT nice. New rules at the top of projects/director/THUMBNAIL_RULES.md: show the thing itself, never a stock stranger.
- UK history film got three new thumbnails (Cheddar Man "WAS HE FIRST?", four faces "WHO IS BRITISH?", map "WHO CAME FIRST?").
- Tool: tools/topic_ratio.py NAME year "search" ... shows how often tiny channels win on a subject.

## 40 SURNAMES FILM DONE (Dec 29 2026), first film in the FAST PHOTO look (channel idea 1)
- "40 Most Common Surnames in Britain, Ranked: What Yours Really Means", 6:54, one lady storyteller (bf_emma, sped up 1.2x), 294 different real pictures (a new one every 1.4 seconds), ten kinds of transitions, HELLO-my-name-is badges, a famous face per name, own quiet upbeat music. Whole pack sent. Code, facts, script, thumbnails: projects/surnames (engine/page = the look, spec.js = what happens at which word).
- OWNER RULES (Dec 29): films must be QUICKER: faster voice, a new picture every 1 to 2 seconds, many kinds of transitions, a hook every few seconds, modern look. NOT interactive (no guessing games).
- STUDY of big faceless channels: Johnny Harris = bursts of pictures of 0.3 to 1 second, then one calm shot; MagnatesMedia = few hard cuts, but something new on the screen every 1 to 1.5 seconds (giant words, counters, blurred dark copy behind portraits, whip and zoom blur).
- LESSONS: (1) line-by-line speech check (mixcheck.py voice.wav) found a line whose last words were missing: always run it on the FINISHED voice track. (2) A label must leave with its own picture (film.js does it now). (3) A wall of names or a table must move: camera jumps and lit-up names. (4) Never put animals under a line about a people or a title. (5) Wikimedia: files smaller than 500 pixels cause a ten-minute wait: take the uncropped original and crop it yourself. (6) Compare the picture file names with the CREDITS files of earlier films before rendering: seven stock photos were repeats.
- Numbers come from ONS births 1996 to 2025; John's four names together = 307,198: re-check when ONS publishes 2026 (autumn 2027).

## CLUBOPEDIA: CLOSEST TO GOING BROKE DONE (Dec 29 2026), alarm bell look, twice as fast
- "Which Premier League Club Is Closest to Going Broke? All 20 Ranked", 8:15, one lady storyteller (bf_alice, TEMPO 1.2), 315 pictures (a new one every 1.6 seconds, ten kinds of transitions), five alarm bells per club, January rumours with the outlet's name on screen. Code, facts, credits: projects/football/broke. Numbers = accounts 2024/25, rumours = 29 December 2026: re-check before reusing.
- OWNER RULES (Dec 29): pictures must change about every second; rumours are welcome if the source is shown; hooks may be cheeky and loud but every fact must be true; club badges are allowed on THUMBNAILS (owner accepts the risk).
- THUMBNAILS: the owner APPROVED the new dark style (Dec 29): dark real stadium, huge white words behind one to three big faces from 2026, one glow colour, small badge. MORE THAN ONE WORD is allowed: 1 to 3 huge words plus at most one red tag. Full rules: projects/football/CHANNEL.md "THUMBNAIL RULES", maker: projects/football/kit/thumbs_dark. White outlines and old photos were rejected. OWNER RULE (Dec 29): faces must be SHARP when zoomed (source face 500 px or wider, 3840 px files, 2560 x 1440 output) and show the captain, the biggest star AND the player who matters right now (last match, rumours). Search many sources and take the time.
- ENGINE: broke/engine/alarm.js fills every line with new photos of that club by itself (POOL), film.js only names the pictures that must sit on a word. Big faces in tall photos go through tools/pads.txt (whole head on a soft wide background), heads cut off are put right in tools/views.txt.
- LESSONS: g.py (1280 px, one photo every 2.5 seconds) brought sixteen photos in under two minutes; files smaller than 500 px cause the ten-minute wait: ask for the 330 px copy or skip them. A cue 'A' also catches "are" and "also": write 'A/3'. Speech check with TWO models finds small nonsense sounds inside a line: change the words a little and record only that line. YouTube chapters must last at least 10 seconds: join short clubs. Check with Wikipedia "Current team" who still plays for the club before a photo goes in.
- NEW THUMBNAILS (Dec 29 evening, owner asked for punchy clickbait): huge shocked faces from famous old paintings + 2 to 4 giant words. Rule 6 in projects/director/THUMBNAIL_RULES.md. Paintings used: Courbet Desperate Man, Brouwer Bitter Potion, Ducreux Le Discret: pick others next time.

## CLUBOPEDIA: ALL SCHEDULED FILMS RE-CUT AFTER THE STUDIO NUMBERS (Dec 29 2026, night)
- Six new versions sent (first club at about 0:21 to 0:27 in the ranking films, rules after the first club, no long goodbye, a real end screen): 30 Dec money, 31 Dec mistakes, 1 Jan size, 2 Jan 10:00 Arsenal, 3 Jan Man City (new, after Everton 0-0 City), 4 Jan club names. They replace every earlier file. Files: /home/user/new, tools: projects/football/tools/recut.py and repack.py.
- STILL TO DO: check the Arsenal film after Arsenal v Fulham (30 Dec); check the City rumours and appeal news before 3 January; Chelsea film after Ipswich v Chelsea (30 Dec).
- LESSONS: live results: site.api.espn.com scoreboard answers at once when the web search is behind. A thumbnail's stadium photo needs its credit too. Never cut out faces while a film renders AND a voice records (memory runs out).

## CLUBOPEDIA: CHAMPIONSHIP BY AGE (Dec 30 2026), birthday party look
- "Every Championship Club Ranked by Age (2026/27)", 9:02, one lady storyteller (bf_emma), bunting, cream club cards with an age badge, about 470 free photos, own birthday waltzes. For 5 January 12:00. Code, facts, credits: projects/football/champ. Clubs are for season 2026/27 only.
- LESSONS: about 30 "today's players" had already left: check every name against the squad list before the photo goes in. A club card covers half the picture: show a stadium behind it, never a face. Count how long every label is on screen before filming (champ/tools/labels.cjs): several stood for less than half a second; party.js now keeps every label at least 1.6 seconds. The last line needs 11 seconds of air for a 20-second end screen (AIRX in chain.sh).

## UK CHANNEL: RESEARCH OF DEC 30 2026
- Order of the next films: houses by cold, place names, towns, neighbours' pay, vanished sweets (projects/topics/research_2026-12-30.md). Thumbnail study: projects/shared/UK_THUMBNAIL_STUDY.md. Houses film (projects/houses): title, opening and two thumbnails made. APPROVED by the owner on Dec 30, but FIRST fix the finished films that wait for upload (surnames, UK history, UK cities) under the shared rules; they go up one by one, then the houses film is made.
- Owner wants all houses explained with pictures: terraced, semi, detached, Tudor, Georgian, Victorian, Edwardian, house words. These go inside the cold ranking.
- PICTURES OF STREETS: Panoramax search by map box (projects/houses/px2.py makes the list, sh.py a sheet, get.py full size). The label stands UNDER its picture. Paint over real door numbers.

## UK CHANNEL: WAYS TO BUY A CAR DONE (Dec 30 2026)
- "Every Way to Buy a Car in Britain, Ranked by What It Really Costs", 7:35, fast photo look, bf_alice, 244 pictures, full pack sent. Replaces carfinance and carloan. Code: projects/buycar. The FCA payout line changes fast: re-check before reusing.
- NEXT in this chat: projects/carinsurance3 (17 regions, road signs + map), then uniranked, newcomers, surnames under the shared rules.
- LESSONS: before filming, compare every picture with the CREDITS of all older films (25 were repeats). Look for phone numbers of real firms next to words like "crime", and bank cards with digits. Wikimedia categories can be read as normal web pages when the search is busy (crawl.py). The sound limiter must run at 192 kHz, otherwise the AAC file peaks too high.
## OWNER RULES (Dec 30 2026, evening): in projects/shared/RULES.md, section 0 (checklist for every video)
- Trend first (what people search right now), no introduction (straight into the hook), the coming year in the title, everything we decide in a chat goes into the rules at once.
- Order: parking 2027, parents visa 2027, cities 2027 (shared between three chats, see projects/shared/WHO_DOES_WHAT.md), then the houses film.
- Pictures: Wikimedia category pages + one photo every 5 seconds worked on Dec 30; Panoramax thumbnails did not answer.

## HIGHEST PAYING UK JOBS WITHOUT A DEGREE DONE (Dec 30 2026), wage slip look
- "Highest Paying UK Jobs Without a Degree, Ranked (2027)", 7:25, one storyteller (bf_isabella, tempo 1.2), 254 different real photos, a paper wage slip per job, pay bars true to scale, 9 jokes. For 3 January 12:00, replaces the old part-time jobs film. Code, facts, credits: projects/jobs2027. Pay = ONS 2026: new figures autumn 2027.
- PICTURES BY CATEGORY: read the Wikimedia category pages (engine/crawl2.py), choose by name (pick.txt + pick.py), check licences (lic.py), download with dl.py: 270 photos in two hours without the busy search. British driver's cabs: category "Driving cabs of rail vehicles of the United Kingdom".
- LESSONS: Chatterbox invents words at the end of a line after a lonely number ("seven hundred."): write "and seven hundred pounds". Say "A-levels", not "A levels". Check that XA in timing.py (pauses per line) is written new for each film. A label on the last word of a line jumps to the next picture: hang it on an earlier word. When copying an engine, the caption text and the spoken text must say the same thing.

## PARKING 2027 VIDEO DONE (Dec 30 2026)
- "UK Parking Rules 2027: Every Ticket Ranked, From £0 to £24,500", 6:33, fast photo engine, own look (yellow parking tickets, windscreen-wiper, barrier and torn-paper transitions), bf_alice at 1.2x, 325 different pictures (a new one every 1.2 seconds), full pack sent for 31 December 12:00. Code, facts, credits: projects/parking2027. Pavement price and first day were not announced on 30 December: re-check before reusing.
- KIT: `P(first line, last line, 'pic pic ...')` in page/spec.js fills long shots with new pictures of the same subject by itself (film.js FILL). `engine/plates.py` finds number plates (free detector, runs here) and prep.py hides them.
- LESSONS: nothing else may use the processor while the voice records (the plate finder made it twenty times slower). Look at the "false hits" of the plate finder one by one before removing them. Wikimedia photos that are only 640 pixels wide come as 500-pixel copies: ask for bigger originals first; the engine shows small ones as framed cards. A file name ending in .png caused a ten-minute wait.

## UK CHANNEL: WHICH COUNTRIES DOES BRITAIN REFUSE MOST DONE (Dec 30 2026), departures board look
- "Which Countries Does Britain Refuse Most? 83 Passports Ranked (2027)", 6:45, bf_isabella 1.22x, 334 pictures, split-flap board + passport stamps. For 1 January 12:00; replaces the parents visitor visa film. Code, facts, texts: projects/parents2027. Numbers = Home Office, year to September 2026: re-check before reusing.
- LESSONS: a country's passport or a smiling stranger must never stand under a bad general line ("the hardest passport", "some agents"). Credits must also cover pictures that are ONLY in the thumbnails. A name label ends with that person's photo. New sheet = new file name, otherwise an old sheet is checked by mistake.
