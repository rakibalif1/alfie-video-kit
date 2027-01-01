# Studio kit: one text file in, one finished video out
Saved so nobody rebuilds the same things (owner rule, Dec 22 2026). Reuse everything here; write ONLY a new `video.md`. Example: `projects/parttime2/video.md`. Starting a new chat? Use `NEW_VIDEO_PROMPT.md`.

Already inside: Sam + Alfie (moving, talking, faces), both voices (`sound/voice_A.wav` Sam, `voice_S.wav` Alfie), 4 audience laughs, sound effects, music (`tools/music_bed.py`, chosen per scene by `mood=`), cards, price counters, bars, lists, ransom letters, falling money, joke pictures, ticker, captions, 110+ credited photos (`photos.py list`), thumbnails, vertical Shorts.

## Steps (V = working folder outside the repo, e.g. /home/user/name; PY = ~/.alfie/cbvenv/bin/python)
1. Write `projects/name/video.md`: script lines plus `>` picture notes (syntax at the top of `engine/scene.mjs`).
2. `python3 mkep.py projects/name/video.md V`, then in V: `setsid nohup PY tools/chatterbox_voice.py &` (about 1 min per line, resumes).
3. Meanwhile check photos: `photos.py list`; get missing ones with `photos.py find` / `keep`. Drawn screens: `scr_*`.
4. `~/.alfie/asrvenv/bin/python timeline.py video.md V` (read the CHECK lines), `node engine/scene.mjs V` (fix the FIX list), `look.py page V s1` and open the sheet.
5. `./render.sh V`, `PY mix.py V name` -> `V/final/name_MASTER.mp4` + `.srt`. `look.py video FILE PREFIX`.
6. `node thumb.mjs thumbs.json V/thumbs`, write `youtube.md`, then `python3 pack.py projects/name V name` (makes V/pack).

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
- **History, art, objects, named places (Dec 25 2026):** `tools/wiki_names.py "Article title" ...` lists every picture used on Wikipedia pages (names.json); write a list `key = File name.jpg` and run `PH=OUTDIR GAP=6 python3 tools/wiki_get.py get LIST.txt`. It asks for ready-made sizes first (1920, 1280 or 960 wide: fast) and originals last (Wikimedia allows only a few, then says wait 600 seconds; the tool waits). `tools/museums.py` searches open museum collections (Met, Cleveland, Chicago, Wellcome). Start the downloads together with the research, and read each picture's description before using it: one "synagogue" file was a different building.
- More photos: `cc0.py` finds and saves CC0 pictures from StockSnap, ISO Republic and Negative Space (`find OUTDIR "key=words"`, then `keep OUTDIR key#n:newname`, then `depth.py newname`). Use it when Wikimedia is rate limited.
- Drawings: `screens_housing.js` draws 24 rental pictures (deposit, rent advert, chats, day 30, hole in wall, mattress). Mix them with photos.
- `list TEXT@word | TEXT@word`: each row appears on its spoken word. New gags: `fist`, `hat`.
- Over a `scr_*` drawing use only a `top` card; `mid`, `low` and `word` cover its text.

## Added with the sponsorship, passport, credit and test videos (Dec 24 2026)
- One command after the pages are checked: `./finish.sh NAME OUTNAME` renders (re-starts itself), mixes, makes film sheets and runs every check. Log: V/finish.log.
- `./sheets.sh V [sN ...]` makes review sheets of all scenes, two at a time. `node engine/scene.mjs V | python3 tools/static.py V` shows which words are spoken while a picture stands still; add `@word bg PHOTO` there.
- Voice in the background: `tools/gate.sh NAME LINES` records the NEXT video's voice and pauses while a render, mix or sheet needs the CPU. Fix the script BEFORE voicing: the cache is numbered by line.
- `count 3` under a quiz question adds a silent 3-2-1 countdown on screen.
- Drawn screens: jobs (`screens_jobs.js`: scr_joblist, jobout, cos, register, jobcode, payrate, apply, jan1), passport (`screens_pass.js`: scr_bill0-4, 28days, exactday), credit (`screens_credit.js`: scr_app999, blankfile, scales, vote, note, ccfull, limit, plan1, plan2), quiz (`screens_quiz.js`: scr_q1-10, scr_a1-10, scr_flag). Keep the last row above y 580 (ticker).
- Speech: years 1100-1999 are read as years, Lough/Loch/Neagh, SIM, HSBC, UKVI, ID and eVisa are known. Write "five million pounds", never "£5 million". Write decimals in words ("six and a half percent").
- Look inside photos for foreign text: `forms` is a New York voter form and `payslip` is an American one from 1962. Do not use them for UK topics.
- Never use a photo that shows a real person's name, passport or card number (visa.jpg was cropped for this on Dec 24).

**Quiz videos:** `node screens_quiz.js QUIZ.json` draws `scr_qN_0/_1/_2/scr_qN` (options appear as they are read), the answer `scr_aN`, and phone-shaped copies, over a blurred photo. Header line `# floaters: none` removes the drifting £ signs (they cover answers); any other text replaces the £.

## Thumbnails with real faces, and the joke check (Dec 24 2026)
- `cutout.py NAME` (run with ~/.alfie/mediavenv/bin/python) cuts a person out of photos/NAME.jpg into photos/cut/NAME.png. thumb.mjs then takes `cut:[[name,x,y,height,flip]]`, `lift` (brightness), `bgc` (background), `html`, `arrow`. Example: projects/thumbs_v2/thumbs.json.
- `tools/jokes.py all | VIDEO.md`: every joke ever used, and a check that fails on repeats. Rules: projects/director/THUMBNAIL_RULES.md.
- `screens_tax.js`: pizza, payslip, checklist and calendar screens over blurred photos.

## Drawn screens: where text may go (Dec 24 2026)
- In wide videos Alfie and Sam step aside by themselves while a `scr_*` picture is up (engine/runtime.js). Keep all text and drawings between x 250 and 1030 and y 215 and 580.
- `tools/vert_fit.py scr_NAME ...` now also makes phone copies of screens drawn on a blurred photo (screens_lib.js, screens_tax.js).
- To remove a `word` or `tape` use `clear mid` (there is no `clear word`).

## Pictures and Shorts (Dec 25 2026)
- `python3 tools/photo_repeat.py ../NAME/video.md`: 0 repeats inside a video and at most 15 photos that other videos used. Find new ones with `cc0.py find`, look at the sheet, `cc0.py keep`, then `depth.py`.
- No Shorts are made now (owner uses YouTube Studio). If the owner asks again: `git checkout 21219f74 -- projects/studio_kit/shorts.sh projects/studio_kit/tools/shortswatch.sh`.

## LOOKS: every show gets its own world, characters, voices and music (Dec 25 2026)
Put two lines at the top of video.md. The whole kit (cards, photos, jokes, checks, pack) works the same.
- `# look: road` road trip: two people in a car, photos on the side of a lorry, UK road-sign cards. Scene header takes `world=city|suburb|motorway|country|village sky=dawn|day|sunset|dusk|night`; `@word world police|bus|tree|goose` sends something past. Example: projects/carinsurance2.
- `# look: case` detective evidence board: photos are exhibits on cork with red string, sticky notes, stamps. Drawn papers: `screens_case.js`. Gags `princess` (car with a crown), `blanket`. Example: projects/carfinance.
- `# look: show` TV game show: host, five players at podiums, photos on the studio wall. `five CASH=£0@word | LEASE=*£220` writes the podium screens (`*` or `+` = green and happy, `-` = red and shocked); scores stay from scene to scene; `stage=6` adds player six. Example: projects/carloan.
- `# cast: BEN=A bm_george | MAYA=S af_heart` names the speakers and picks a voice for each (A and S are the two main places; `show` also has C L H P Z). Use new names and voices for a new show.
- Music changes with the look by itself (MUSIC_STYLE in tools/music_bed.py).
- New look = one file `engine/looks/NAME.mjs` (exports files, word, page); build people with `person()` from people.mjs.
- Before the voice exists: `tools/fake_timeline.py VIDEO.md OUT`, then `node engine/scene.mjs OUT` and `./sheets.sh OUT` show every page with guessed timing. `tools/static_words.py OUT` lists the words where a new photo is needed.
- `tools/photo_repeat.py` also catches the same picture saved under two names.

## Two more looks (Dec 25 2026)
- `# look: tower` = Pay Tower, drawn building with a lift: `node engine/tower.mjs VIDEO_DIR`. Fits any ranking of jobs, prices or levels.
- `# look: league` = Pay League, night stadium broadcast: `node engine/league.mjs VIDEO_DIR`. Fits any top 10. Sounds `cheer` and `whistle` come from tools/crowd_sounds.py.
- Beats are listed at the top of each engine file. Each look belongs to one show: do not use it for every video.

## Pictures from many archives (Dec 25 2026)
`open_pics.py find DIR "key=words" ...` searches nine free archives at the same time and makes a numbered sheet; `open_pics.py keep DIR key#n=newname` downloads the big file with licence, author and page. `SRC=eu,ia,wel` uses only some. Look at every picture and open its page before using it.
