**First read projects/shared/RULES.md, part 2 (it wins).**

# NEWEST RULES (Dec 29 2026, owner rejected the stock-face thumbnails). They win over everything below
1. Show THE THING the film is about, huge: the real face, object, house, map, food. NEVER a stranger cut out of a stock photo (no white outline round a model). A face is right only when that person or statue is IN the story (Cheddar Man, a Roman emperor, Sutton Hoo helmet).
2. One question or claim in 2 to 4 words ("WAS HE FIRST?", "WHO IS BRITISH?"). A number only if it means something alone.
3. White + yellow letters on dark, at most one red label. Everything readable at 168 x 94 pixels: make that small sheet every time.
4. Three really different ideas per film (one big face, a row to choose from, a map or before/after), not three colours of one idea.
5. CC BY / CC BY-SA pictures are allowed when the photographer is named in the description ("Thumbnail: adapted from ...").
6. BEST RECIPE (Dec 29 evening, owner wants punchy clickbait): ONE huge extreme face from a famous old painting (public domain) on the right, 2 to 4 giant words left that talk to YOU or shock ("YOUR NAME MEANS WHAT?!"). Look first at the 20 most viewed videos of the topic. A different painting per film. The film must answer it. Example: projects/surnames/thumbs.mjs, evidence thumbs_research.md there.
Evidence: projects/topics/channel_study_2026-12-29.md. Example code: projects/newcomers/thumbs_v2.mjs.

# Titles, thumbnails and jokes (owner, Dec 24 2026)

## Thumbnail (thumb.mjs)
1. ONE real human face, big, strong feeling (`cut`). No cartoon Sam or Alfie on thumbnails.
2. 2 to 4 huge words or ONE number. One small label at most (`pill`). Readable at phone size.
3. Background = a real photo that shows the topic (visa office, bank, building site), slightly blurred (`photo`, `blur` 1 to 2), with one strong colour fading from the text side (`bgc`). NEVER a plain colour (owner, Dec 24 2026). At most one object (letter, payslip). Text never covers the face.
4. Thumbnail words must not repeat the title. Together they ask one question the video answers.
5. A DIFFERENT person for each video. Look at the last 12 thumbnails first (projects/thumbs_v2, NAME/thumbs.json).
6. CC0 faces only (never CC BY-SA). Never hint that the person did or said something. Check rings, hats, logos and text in the photo.
7. The claim must be true and be answered in the video.

New face: `cc0.py find/keep`, then `~/.alfie/mediavenv/bin/python cutout.py NAME` (one photo at a time while a voice is recording: memory).

## Title
1. The words people type come first ("HMRC Tax Refund 2026"), then the surprise. Under 65 letters.
2. Hashtags and tags about the topic only. Never #sims4, #pokemon or similar: they send the video to the wrong people.

## Jokes: NEVER REPEAT (owner complaint, Dec 24 2026)
1. Before writing: `python3 tools/jokes.py all` (every joke ever used). After writing: `python3 tools/jokes.py ../NAME/video.md` must say OK.
2. RETIRED for good: Michael Jackson, moonwalk, Batman, Superman, Spider-Man, King Charles, Titanic, Iron Man, Nolan, Hulk, James Bond, Harry Potter.
3. A celebrity joke is no longer needed. At most ONE famous name in a video, never one used before.
4. Jokes come from the TOPIC and from ALFIE (his fridge, trousers, bus, mum, empty bank account). One running joke through a video that pays off at the end is best (tax refund: the pizza).
5. Change the shape. The worn-out shape is "Alfie names a hero, Sam says: ..., Alfie." Use: Alfie takes something literally, Sam loses patience, a sign or object answers, Sam is wrong for once, a callback.
