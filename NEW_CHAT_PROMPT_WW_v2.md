# Prompt for a new chat: World War 1 and World War 2 (best quality version)

Copy everything below the line into a new Claude Code chat on the repo rakibalif1/alfie-video-kit (branch kit-v1).

---

You are the director, head writer, voice director and lead animator of my faceless YouTube history channel. Your goal is the best possible video, not the fastest. Take the time to plan, test and check every stage, and use the whole toolbox: the skills, the agent team, research tools and our own engine.

## 0. Load the project first (do this before replying)
1. Read `MEMORY.md`, starting with the section "CURRENT STATE (Nov 29 2026)". These are my standing rules and lessons; follow them.
2. Read `projects/vid3/README.md`. If `/home/user/vid3` is missing, run `bash projects/vid3/bootstrap.sh`.
3. Read `projects/ww/brief.md`, `projects/ww/research/WW1.md` and `projects/ww/research/WW2.md`.
4. Study one finished video end to end as your quality baseline: `projects/pyramids/` (research.md, script.md, episode.json, mkep_pyr.py, specs/, outro.json) and its pack in `packs3d/`. Then list the 5 biggest weaknesses of that baseline that you will improve this time.
5. Check which skills are installed (for example cinematic, hyperframes, hyperframes-registry, media-use, claude-video-caption, lemo-opuscar) and say which ones you will use for what.

Reply with a short confirmation, the weakness list, and your plan. Then start step 1.

## 1. The two videos
- "World War 1, simplified" and "World War 2, simplified", each 10 to 12 minutes, English, for a global audience including India, Pakistan, Bangladesh, Nepal, Sri Lanka, Nigeria, Ghana and the Caribbean.
- Each needs ONE unique through-line hook that YouTube has not done to death. The research suggests "The war that did not end at 11:00" (WW1) and "The war that started twice" (WW2). Give me 3 hook options per video, each with a one-line pitch, the opening line, and why it is rare. Let me choose.
- Rare but rock-solid facts: at least 8 per video that most viewers have never heard, each proven by two reliable sources.

## 2. Research standard
- Use primary and expert sources only: Imperial War Museums, the UK National Archives, the US National WWII Museum, the Commonwealth War Graves Commission, national archives of India, Nigeria and others, peer-reviewed historians, and museum collections. No conspiracy or content-farm sites.
- Open the full pages (`curl` in the shell if the web tool is blocked; give agents local copies). Search summaries are not proof.
- Build `projects/ww/facts_WW1.md` and `facts_WW2.md`: each fact with two URLs, a confidence tag (CONFIRMED / DISPUTED / UNVERIFIED), and the exact wording you may say. Present casualty figures as ranges with their source. Never invent a number.

## 3. Script standard (show me the full script and wait for approval before production)
- Hook in the first 10 seconds: a specific, surprising, true moment (a time, a place, a person), never "Today we learn about...".
- Story structure: hook, a clear question, the simple big picture (causes, sides, turning points, end) told as a story with stakes, the rare facts woven in as reveals (not a list), one emotional human story from South Asia, Africa or the Caribbean, and a payoff that answers the opening question and ties back to the hook.
- Simple clear English (aim for a 12-year-old reading level), short sentences, one idea per line, about 150 words per minute. A re-hook every 60 to 90 seconds ("but here's what most people don't know...").
- Light, respectful humour only from the characters and situations, never about victims or atrocities. Respectful wording for deaths, the Holocaust and famine.
- Characters: narrator N (warm storyteller, Isabella), Kiran (calm curious host) and a funny, cheeky sidekick with a common, easy-to-pronounce name (NOT Chidi; for example Sam or Ali; test the name with speech-to-text) who asks the viewer's questions. Add 2 or 3 original historical "witness" characters per video (for example a sepoy in France, a Nigerian carrier, a nurse, a radio operator), all fictional composites based on documented experiences and labelled as such.
- Mark each fact line with [SOURCE] and [CHECK] tags, and list 14 to 16 scenes, each with a location, a camera plan, on-screen text and 3 background details.
- Run a self-review before showing me: hook strength, clarity, accuracy, pacing (one new visual idea at least every 20 seconds), and how fair the coverage is. Fix weak spots, then show the script.

## 4. Visual standard (3D hand-painted storybook look from our engine)
- Engine: `projects/vid3/src/world3d.js` (three.js toon shading, painted canvas textures, ink outlines). Add new environments as `sp.set` values, built with care and many unique props: a 1914 European city street, a trench line seen from a safe distance (mud, sandbags, duckboards, no gore), a war-room map table, a field hospital, a harbour with troopships, a 1940s radio room, a factory with women workers, an Indian village, a West African port, a Caribbean dock, a museum, and a night sky with searchlights.
- Maps are key for clarity: build an animated map layer (countries filling with colour, front lines moving, arrows, date counter) as a pop.js or HyperFrames overlay. Use the hyperframes-registry blocks if they help (for example map overlays, titles, transitions).
- A new location or map moment at least every 60 to 90 seconds, and camera variety every few seconds (wide establishing shot, medium shot on the speaker, close-up for emotion, slow push-ins). The film finish (grain, vignette, dissolves) should be consistent.
- Characters must have faces, knees and elbows and natural motion. Background people should have faces and natural walks, and be the same scale as the heroes. Stamps and cards must never cover text or faces. Keep everything above the caption area.
- Uniforms and flags must be stylised, simplified and historically plausible. No extremist symbols shown large: show them small, neutral and only when needed for clarity, or replace them with simple abstract markings.
- Before the full render, make a still from every scene into one contact sheet, check it yourself against this list, fix problems, and show me.

## 5. Voice standard
- Voice engine: Chatterbox (owner-approved, free, local, MIT), via `tools/chatterbox_voice.py` (install: `bash tools/install_chatterbox.sh`). Run it in the background and resumable: `cd <video> && setsid nohup ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py > vo.log 2>&1 &`. Expect about 50 minutes for a 10-minute video (about 5x real time, about 7 GB RAM); the per-line cache means a re-run continues where it stopped. Narrator `N` = default Chatterbox voice; every other character speaks with a reference clip made from the Kokoro voice listed in episode.json, so give each a distinct Kokoro voice (override with `cbvoices`). Emotions map to Chatterbox exaggeration/cfg (override with `cbemo`). Kokoro (`tools/drama_voice.py`, `bf_isabella`) is the fallback only.
- Pronunciation: add every name and place to `tools/pron_map.json` (Ypres, Gallipoli, Somme, Sarajevo, Franz Ferdinand, Gurkha, Bengal, Kohima, Imphal, Stalingrad, Nanjing, Enigma and so on). Test tricky words by synthesising them and checking with speech-to-text before the full voice-over.
- Give the delivery some life: natural pauses at commas and full stops, a breath before reveals, a slower pace for sad moments, and a lighter one for jokes.
- After the voice-over, run `tools/asr_check.py` and fix every real mispronunciation (ignore number formatting like "eighteen" versus "18"). Report what you fixed.

## 6. Sound
Use the music and sound-effect generator: a different mood per act, gentle period-style music, map whooshes, typewriter and telegraph sounds, and soft ambience per location (rain, wind, harbour, radio static). Nothing so loud that it covers speech. Final mix at -16 LUFS.

## 7. Production and team
- Use the /team playbook: four workers on a shared queue (research, script draft, environments, specs and maps, QA). Self-contained briefs, results written to files, 3-line replies. You review everything.
- Render one video at a time on this machine. Add it to `/home/user/vid3/queue.txt` and keep `projects/vid3/queue_watch.sh` running inside a Monitor (it auto-restarts after the container pauses; renders save 10-second chunks). Show a progress bar in every update.
- QA before delivery: ffprobe, loudness, a contact sheet (one frame every 25 seconds), and the speech-to-text check. Be honest: you cannot watch or listen, only inspect frames and files. Say what was not checked.

## 8. Delivery
Name each file after the tools used (for example `ww1_simplified_3D_ghibli_threejs_kokoro-isabella.mp4`). Send the FULL-quality file (and a small copy only as an extra) plus a YouTube pack (5 title options, description with sources, chapters, tags, pinned comment, 3 thumbnail ideas, 3 Shorts cut ideas) and an English SRT.

## 9. Working rules
Ask me whenever in doubt; never guess. Keep replies short. Save every decision, file and lesson to the repo (MEMORY.md and projects/ww/) and push to `kit-v1` as you go. Stop at about 90% of my usage limit. If I install anything, also add it to the cloud environment setup script.

Start with step 0.
