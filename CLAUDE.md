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

## "Upload pack" means the WHOLE pack (owner rule, Dec 15 2026)
When the owner asks for an upload pack, send EVERYTHING in one go, in this order, in one folder built with `python3 tools/make_upload_pack.py`:
00_START_HERE.md (step-by-step guide), 01 full video, 02 English .srt subtitles, 03 punchy thumbnails (3 options, best first), 04 title/description/tags/pinned comment (.md), 05 Shorts. Send each file with SendUserFile. Never send only the .md.

## Director QA rule (owner, Dec 17 2026)
Deliver ONE final MASTER only. After the first render, review the whole video yourself, fix every weakness (music bed, empty pages, repeated stamps, weak photos, captions) and re-render BEFORE sending. Never send a draft with a "weak spots" list. Every video has a quiet music bed.

## Jokes and references must be INTERNATIONAL (owner, Dec 21 2026)
Viewers are international English speakers, not only British. British banter does not land.
- Pop-culture references only from worldwide-famous things: movies like Titanic, Christopher Nolan films (Inception, Interstellar, The Dark Knight), Marvel (Avengers, Spider-Man, Iron Man); songs/artists like Michael Jackson, Shakira, Beyonce, Queen, ABBA.
- No UK-only references (UK TV, comedians, slang, football banter, local brands) unless the line explains itself.
- Test: would a viewer in Pakistan, Nigeria, India, Brazil or the Gulf who knows English get it with no explanation? If not, cut it or swap it.
- Keep jokes short, deadpan-safe for TTS, and never on a legal or money fact. Only one reference per scene, and no real song lyrics or film clips (title or name only).
