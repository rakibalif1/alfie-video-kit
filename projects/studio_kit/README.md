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

## 3D photo camera (Dec 23 2026)
- Every photo with a depth map (`photos/depth/NAME.jpg`) moves in real 3D, and every third cut opens from near to far. Nothing to write in video.md.
- After adding a photo: `~/.alfie/mediavenv/bin/python depth.py` (makes only the missing maps; the free model, Depth Anything V2 Small, Apache-2.0, downloads itself). scene.mjs warns when a map is missing. `scr_*` screens stay flat so text stays sharp.
- Rendering is about 3 frames a second: allow about 45 minutes for a 5 minute video.
- `photo_add.py OUTDIR name=File_name.jpg ...` downloads known Wikimedia Commons files with licence and author; look at them, then `photo_add.py OUTDIR keep name ...`. It waits when the site asks it to.
- Finance screens: scr_letter, scr_letter2, scr_cal36, scr_total, scr_apr, scr_score, scr_card, scr_half (made by tools/draw_screens_finance.cjs).
- In speech, avoid close decimals (12.9% then "£9,500"): the voice said 9,800. Say round amounts, show the exact figure on screen.
- `@w five CASH=+£11,000@word | LOAN=£554 | LEASE=-£1,980` = five small Alfies in different shirts with a value over each head (+ green and jumping, * the same without a plus sign for a winning cost, - red and shocked). Made for "same thing, five ways" comparisons (projects/carloan). `gag pumpkin` added. Thumbnails: a 7th value on a figure, `["#shirt","#shade"]`, changes the shirt colour.

## Added with the housing video (Dec 23 2026)
- More photos: `cc0.py` finds and saves CC0 pictures from StockSnap, ISO Republic and Negative Space (`find OUTDIR "key=words"`, then `keep OUTDIR key#n:newname`, then `depth.py newname`). Use it when Wikimedia is rate limited.
- Drawings: `screens_housing.js` draws 24 rental pictures (deposit, rent advert, chats, day 30, hole in wall, mattress). Mix them with photos.
- `list TEXT@word | TEXT@word`: each row appears on its spoken word. New gags: `fist`, `hat`.
- Over a `scr_*` drawing use only a `top` card; `mid`, `low` and `word` cover its text.
- Vertical Shorts now show drawn screens readable above the characters (`engine/vert_screen.py`).
