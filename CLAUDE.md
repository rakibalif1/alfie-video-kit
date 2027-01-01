# SHARED RULES FOR BOTH CHANNELS (owner, Dec 30 2026): loaded here, they win over older rules below
@projects/shared/RULES.md

# Read first — how this owner makes videos

Before asking the owner anything, read `MEMORY.md` (all standing rules) and `projects/director/DIRECTOR_PLAYBOOK.md`.
Finished example: `projects/videoE/` (script, brief, mix.py, YouTube pack).

Hard rules (do not ask about these):
- FREE only. No paid APIs. Never use ElevenLabs. Voice = Chatterbox (`tools/chatterbox_voice.py`), sped up `atempo=1.15`.
- Style = documentary collage in HyperFrames (photos matched literally to words, ransom-letter type, colour blocks). No flat jokes.
- Director mode: search demand (`search-demand` skill) → script for approval → test clip → wait for "go" → build with `/team` (4 workers).
- Also search `vendor/cpp-3d-styles` and vendored skills; run `tools/install_media.sh` if tools are missing.
- Deliver: FULL video first, then small crf-31 copy, SRT, YouTube pack with credits. Dense frame sheet check before sending.
- Owner uploads to YouTube themselves. Never ask for passwords or keys.
- ADHD mode always on: next action first, numbered steps, max 5 items, progress bar in updates.

Only ask when something is genuinely unclear about the *topic*.

## THE STANDARD RECIPE (owner, Dec 22 2026): every video is made like the part-time jobs video
Read `projects/director/STANDARD_VIDEO_RECIPE.md` before every video: proven-formula topic, Sam (female host) + Alfie (student), 5-6 min, a different matching real-photo backdrop every 1.5-4 s, glass cards, mandatory super-famous jokes with visual gag + laugh track, quiet music bed, Chatterbox 1.15x, /team scene workers, director QA, full upload pack. Reference build: `projects/parttime`. Improve it, never drift from it silently.

## "Upload pack" means the WHOLE pack (owner rule, Dec 15 2026)
When the owner asks for an upload pack, send EVERYTHING in one go, in this order, in one folder built with `python3 tools/make_upload_pack.py`:
00_START_HERE.md (step-by-step guide), 01 full video, 02 English .srt subtitles, 03 punchy thumbnails (3 options, best first), 04 title/description/tags/pinned comment (.md). NO Shorts (owner, Dec 25 2026: YouTube Studio makes them; make them only when asked). Send each file with SendUserFile. Never send only the .md.

## Director QA rule (owner, Dec 17 2026)
Deliver ONE final MASTER only. After the first render, review the whole video yourself, fix every weakness (music bed, empty pages, repeated stamps, weak photos, captions) and re-render BEFORE sending. Never send a draft with a "weak spots" list. Every video has a quiet music bed.

## NEVER REPEAT A JOKE, and thumbnails use real faces (owner, Dec 24 2026). This wins over the older joke rules below
Read `projects/director/THUMBNAIL_RULES.md` before every script, title and thumbnail. Michael Jackson, the moonwalk, Batman, Superman, Spider-Man, King Charles, Titanic, Iron Man and Nolan are RETIRED. Jokes come from the topic and from Alfie; `tools/jokes.py` in the studio kit must say OK.

## Jokes and references must be INTERNATIONAL (owner, Dec 21 2026)
Viewers are international English speakers, not only British. British banter does not land.
- Pop-culture references only from worldwide-famous things: movies like Titanic, Christopher Nolan films (Inception, Interstellar, The Dark Knight), Marvel (Avengers, Spider-Man, Iron Man); songs/artists like Michael Jackson, Shakira, Beyonce, Queen, ABBA.
- No UK-only references (UK TV, comedians, slang, football banter, local brands) unless the line explains itself.
- Test: would a viewer in Pakistan, Nigeria, India, Brazil or the Gulf who knows English get it with no explanation? If not, cut it or swap it.
- Keep jokes short, deadpan-safe for TTS, and never on a legal or money fact. Only one reference per scene, and no real song lyrics or film clips (title or name only).

## Only SUPER-famous names, and a laugh track on every joke (owner, Dec 21 2026)
- Names in jokes must be known by everyone on Earth: Batman, Superman, Spider-Man, Nelson Mandela, Michael Jackson, King Charles, Titanic, Christopher Nolan. If a viewer could say "who?", do not use it. No "a bit famous" people.
- EVERY joke gets a short sitcom-style laugh track (quiet audience laugh, 1-2 s) right after the punchline, so viewers know it is a joke and not a fact. On-screen [TEXT] gags get a laugh too.
- Never put a laugh on a legal, money or visa fact. Only on lines the script marks as jokes. Mark them `[JOKE]` in the script so the mixer can place the laugh.
- Laugh sound must be free: synthesise it (tools/laugh_track.py) or use a CC0 clip with the licence kept in vendor/. Mix about 12-15 dB under the voice, then the music bed stays 26-30 dB under.

## SAM IS A FEMALE HOST (owner, Dec 21 2026)
- Sam's voice is a calm, warm, appealing British female (receptionist / customer-care tone), so Sam's on-screen character must be FEMALE in every video: blonde hair, blue eyes, friendly, smart-casual or business-casual outfit, confident open pose. Alfie stays the young male student. Old male 'sam/alif' puppet models must not be used for Sam.
- Make her attractive in the way a TV presenter is (styled hair, clear face, nice outfit). Do NOT exaggerate or sexualise her body (no huge bust/hips, no suggestive poses) and no suggestive thumbnails: YouTube's policies limit sexually suggestive thumbnails and advertisers avoid them, and it would hurt a visa/finance guide's trust. Thumbnails get their click from the hook text, not the body.

## NEVER REPEAT A PICTURE (owner, Dec 25 2026)
Every background is a NEW picture: never the same photo twice in one video, and never a photo that earlier videos already used, unless the line names that exact place or thing. `python3 tools/photo_repeat.py ../NAME/video.md` (in the studio kit) must show 0 repeats and at most 15 photos reused from other videos. Get new ones with `cc0.py` and `photo_add.py`.

## USE THE STUDIO KIT, do not rebuild anything (owner, Dec 22 2026)
Characters, voices, music, laughs, effects, cards, captions, 110+ credited photos, thumbnails and the upload pack are saved in `projects/studio_kit` (read its README.md first). A new video = ONE new `video.md`. If something is missing, add it to the kit once, so the next video gets it free.

## Lead with what viewers do NOT know (owner, Dec 22 2026)
Every video must put the highest-value, least-known information first and give it most of the time (for example the highest-paid jobs, the real ceiling, a hopeful target). Things everyone already knows get one quick list. Do the research properly: official data, real adverts, job portals, and check any viral list the owner sends, item by item. Never remake a video that is already out there.

## OWNER RULE (Dec 23 2026): TOPICS COME FROM WHAT PEOPLE SEARCH
- Before every new topic: (1) read the channel's video list and the topic queue so nothing is repeated; (2) run `tools/demand_scan.py` on several searches; (3) pick topics people search for every day, or a rule change with a near deadline, where similar videos already get strong views; (4) write the evidence (views, questions) in the project's demand.md.
- The SCRIPT and the INFORMATION carry the video. It must be worth watching even with average pictures: a strong true hook, facts most people do not know, clear steps the viewer can use today, no filler. If the script would not hold someone as audio only, rewrite it before making pictures.
- Titles, tags and hashtags must match the topic. Never use unrelated trending hashtags.

## OWNER RULE (Dec 25 2026): REAL PICTURES ARE NEVER SKIPPED, EVEN IF THEY ARE SLOW
- Owner liked the UK cities video but said the missing real photos made it weaker: "visual is one of the most important things why people watch, we can't skip it and make our life easy". Wait for the photos, even for hours. A drawn or 3D stand-in is not an excuse.
- Before any render: write a picture list (one real picture for every place, person, object and event named) and get EVERY one. The render does not start until the list is complete. If one site is slow, use other open archives as well (museums, national libraries, Openverse, Europeana, CC0 sites) and ask for the most important first.
- Start collecting pictures at the same time as the research, so the slow sites work while the script is written.
