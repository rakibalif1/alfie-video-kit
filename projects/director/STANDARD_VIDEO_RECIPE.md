# STANDARD VIDEO RECIPE (owner-approved Dec 22 2026)
The owner liked the part-time jobs video ("Highest-Paying Student Jobs UK"). From now on EVERY video is made this way. Reference build: projects/parttime (script_v5.md, mkep_parttime.py, stitch.py, scenes_code/, thumbs). The owner will keep improving it; change this file when they do, never drift silently.

## 1. Topic and script
- Proven formula first: copy what already wins in search (numbered top-N, real numbers, "no experience", the key rule), then explain it better. No "unique angle" hunt (unique does not go viral). Research with tools/demand_scan.py + a genre scan; save projects/<video>/demand.md and GENRE_RESEARCH.md.
- Title under 60 characters, one number or threat, keyword in the first 3 words. Hook, title and 3 thumbnails share ONE promise.
- Facts only from GOV.UK/ONS/official pages (curl www.gov.uk/api/content/<path>). Tag every claim VERIFIED / REPORTED / UNCLEAR; speak only VERIFIED. Show "Info as of <Month Year>, check GOV.UK". Own sums are labelled "my rounded sums, check your payslip". No "next video" ending.
- Plain easy English, fast, feel-good. Never say "explain it like I am five" and no childish metaphors (tokens, jars). Numbers spoken the way people say them.
- Format: Sam (female host, speaker A) explains, Alfie (young male student, speaker S) asks, guesses wrong, reacts. They use each other's names. 5-6 minutes. Script file format: `SAM: [emotion] text` / `ALFIE: [emotion] text`, scenes s1..s7 (hook, rule, countdown, money/tax, traps, how to find, checklist+disclaimer+subscribe).
- JOKES ARE MANDATORY (about 4 per 5 minutes, one per scene at most): only super-famous names (Batman, Superman, Spider-Man, Christopher Nolan, Michael Jackson, Titanic, Mandela, King Charles), international, deadpan-safe for TTS, never on a legal/money fact. Mark them in mkep (JK list -> `joke:true`). Every joke gets a visual gag (cape pose, bat-signal sticker, spiral top, moonwalk) and a sitcom laugh after the punchline.

## 2. Characters
- Sam = FEMALE (blonde, blue eyes, teal off-shoulder top, presenter look, NOT sexualised): projects/insurance/puppets/figf.mjs key 'samf'. Voice: Chatterbox clone of a calm British female. Alfie = young male student (orange hoodie), key 'alif' (shown as ALFIE). Never use the old male Sam.
- They move: walk/run/jump/bounce/wave/point/shrug/nod/spin/lean/moonwalk helpers (scenes_code/common/pt2.mjs). Alfie shows varied reactions; no card or photo may ever cover a face.

## 3. Look (the "A2 collage" look in HyperFrames)
- EVERY scene gets its own real-photo backdrop that literally matches the words on screen, changing every 1.5-4 s, darkened ~15%, see-through glass cards (70-80% opacity), kinetic ransom-letter numbers, ticker, floating £ and coins, counters, drawn £10/£20 notes (no photo hunt), stickers, zoom punches. Something new every 1.5-2 s. Never static for more than 2 s.
- No backdrop photo twice in a scene; the coins photo at most once in the whole video; no US/foreign-looking photos for UK topics where avoidable. Photos from Wikimedia via vendor/collage-skill/tools/photos.mjs (SHORT 1-3 word queries work: pub, shop, cafe, warehouse, high street); keep CREDITS and paste them into the description.
- Brand palette projects/director/BRAND.md. Caption pill with real word timings from ASR (words.json). Badge "Info as of <Month Year> - check GOV.UK".

## 4. Voice, music, sound
- Chatterbox (tools/chatterbox_voice.py, run with ~/.alfie/cbvenv/bin/python) at atempo 1.15; ASR-check every line (acronyms "UK" -> "you-kay", "GOV.UK" -> "gov dot you-kay", avoid colons and odd words; re-word, do not fight the TTS).
- Quiet synthesised music bed (tools/music_bed.py, moods.json per scene), -24 dB under the voice, fade in/out; SFX from cues.json; laugh track (tools/laugh_track.py, volume 0.22, 0.12 s after the punchline). Loudness -14 LUFS, peak <= -1.1 dBTP.

## 5. Pipeline (one video = one folder /home/user/<video>/video, code copied to projects/<video>)
1. script_vN.md -> mkep_<video>.py -> episode.json (lines, emotions, `joke`).
2. Chatterbox voice (resumable cache; only changed lines re-record) -> post_voice.py (vo115.wav, lines115.json, windows.json) -> asr115.py (words.json).
3. /team: 4 workers on a shared queue (job folder shared/brief.md + protocol + tasks/ + claims/), one scene each (scene-builder), each renders alone with `flock /tmp/hf_render.lock npx hyperframes@0.9.102 render`, checks its dense sheet. Each scene length = its window in windows.json (parametric).
4. stitch.py (run with cbvenv python): conforms every scene to its window, fixdark, voice + sfx + laugh + music, loudnorm -14.
5. Director QA (see 6), then chapters + SRT embedded, small crf31 copy, 3 vertical Shorts (blur-pad), 3 thumbnails (Sam + Alfie, hook-matching), title/description/tags/pinned comment with chapters, sources and photo credits, then tools/make_upload_pack.py. Send every file with SendUserFile.
- One persistent watcher (Monitor) on voice/renders. Workers hit the 5-hour limit: resume with SendMessage after the reset.

## 6. Director QA (before sending; fix yourself, deliver ONE MASTER)
Dense sheet every 4 s of the whole video; text cut off; covered faces; repeated backdrops; wrong-country photos; empty pages; dark first frames; music present; laugh present; caption timing; check.py youtube 12/12. Be honest about what is unheard (voice, laugh, motion).

## 7. Open improvements the owner wants to keep working on
More photo variety and tighter matches (a bigger photo pool beforehand), puppets moving more, louder visual gags, hearing-check of voice and laugh by the owner.


## Update Dec 22 2026: built with the studio kit
The whole recipe is now automatic in `projects/studio_kit` (README.md there). Write one `video.md` with picture notes; the kit does voice, scenes, sound, thumbnails, Shorts and the pack. Example: `projects/parttime2/video.md`. No scene workers needed.
