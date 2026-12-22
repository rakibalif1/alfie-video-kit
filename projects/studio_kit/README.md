# Studio kit: one text file in, one finished video out
Saved so nobody rebuilds the same things (owner rule, Dec 22 2026). Reuse everything here; write ONLY a new `video.md`. Example: `projects/parttime2/video.md`. Starting a new chat? Use `NEW_VIDEO_PROMPT.md`.

Already inside: Sam + Alfie (moving, talking, faces), both voices (`sound/voice_A.wav` Sam, `voice_S.wav` Alfie), 4 audience laughs, sound effects, music (`tools/music_bed.py`, chosen per scene by `mood=`), cards, price counters, bars, lists, ransom letters, falling money, joke pictures, ticker, captions, 110+ credited photos (`photos.py list`), thumbnails, vertical Shorts.

## Steps (V = working folder outside the repo, e.g. /home/user/name; PY = ~/.alfie/cbvenv/bin/python)
1. Write `projects/name/video.md`: script lines plus `>` picture notes (syntax at the top of `engine/scene.mjs`).
2. `python3 mkep.py projects/name/video.md V`, then in V: `setsid nohup PY tools/chatterbox_voice.py &` (about 1 min per line, resumes).
3. Meanwhile check photos: `photos.py list`; get missing ones with `photos.py find` / `keep`. Drawn screens: `scr_*`.
4. `~/.alfie/asrvenv/bin/python timeline.py video.md V` (read the CHECK lines), `node engine/scene.mjs V` (fix the FIX list), `look.py page V s1` and open the sheet.
5. `./render.sh V`, `PY mix.py V name` -> `V/final/name_MASTER.mp4` + `.srt`. `look.py video FILE PREFIX`.
6. `./shorts.sh V 'name:from-to:Title' ...` (line numbers from 0), `node thumb.mjs thumbs.json V/thumbs`, write `youtube.md`, then `python3 pack.py projects/name V name` (makes V/pack).

Notes: one HyperFrames render at a time (lock). Wikimedia allows few searches, so use the library first; do not scrape sites whose terms forbid it (Nappy, Flickr search). No `bg` note on a line = the last photo stays.
