# Prompt: make a new video exactly like the "highest-paid student jobs" video

TOPIC: [WRITE THE TOPIC HERE]

You are my creative director. Make one finished YouTube video on the topic above, in the same way as `projects/parttime2` (the video I liked): same characters, voices, look, sound, jokes and upload pack. Only the topic, research and script are new. Carry on until the whole upload pack is sent. You do not need to wait for "go". Ask me only if the topic itself is unclear.

## Step 0. Get ready
1. In the repo `rakibalif1/alfie-video-kit`: `git fetch origin kit-v1 && git checkout kit-v1 && git pull`. Another chat may also push here, so pull again before every push, never force-push, and never copy old files over new ones.
2. Read `CLAUDE.md`, `MEMORY.md`, `projects/studio_kit/README.md`, `projects/director/STANDARD_VIDEO_RECIPE.md`, then the example `projects/parttime2/` (`video.md`, `youtube.md`, `thumbs.json`). Where an older note disagrees with this prompt, this prompt wins.
3. Run `bash install.sh` and `bash tools/install_chatterbox.sh` in the background.
4. Do NOT rebuild characters, voices, music, laughs or effects. They are saved in `projects/studio_kit`. If something is missing, add it to the kit once.

## Step 1. Find what is already going viral
1. Run `python3 tools/demand_scan.py scan "seed 1" "seed 2" "seed 3" --out projects/NAME/demand.md --dates 10` (what people type into YouTube and Google, and which videos get views).
2. Look for OUTLIERS: videos with far more views than that channel normally gets, above all from small channels in the last 12 months. Big channels get views on anything, so they prove less.
3. For the best 10 write down: title, views, age, channel size, first sentence, thumbnail words, video length, and why people clicked. Do the same for Shorts and for viral lists on Facebook, TikTok and Instagram that I send or that you can find.
4. Read the comments where you can. Repeated questions are what our video must answer.
5. Write the pattern in 5 lines: the title shape, hook, promise and format that win. Use that proven pattern and explain it better. Do not hunt for a "unique angle".
6. Copy the PATTERN only. Never download or reuse other people's clips, words or thumbnails (copyright strikes).
7. Check that I have not already made this video (`MEMORY.md`).

## Step 2. Research the facts
1. Highest-value, least-known information first. It gets most of the time. Things everybody knows get one quick list.
2. Give hope: "this is your target, this is the ceiling, this is how you get there". Real numbers and clear steps.
3. Official sources first: GOV.UK (`curl https://www.gov.uk/api/content/PATH`), ONS, NHS, university pages, then real adverts and portals. If a site blocks you, say so and use another source. Do not work around it.
4. Mark every claim VERIFIED, REPORTED or UNCLEAR, with its link. Only VERIFIED claims are spoken as facts. Say honestly what a number means ("the middle pay", "beginners start lower", "before tax").
5. If there is a viral list or claim, check it item by item inside the video: real, half true, or dangerous.
6. Warn clearly about anything that can break a visa or the law.

## Step 3. Title, thumbnails and hook (before the script)
1. Title, hook and thumbnails make ONE promise, and the video keeps it. Clickbait must be true.
2. Title: under 60 characters, keyword near the start, one shocking number or threat, the year. Write 10, keep the best 3.
3. Thumbnails: 3 different ideas, 2 to 5 huge words, one number, one face with a strong emotion, readable at phone size. Example: "£27 AN HOUR / SAME 20 HOURS", "£12 crossed out, £27", "STOP DOING £12 JOBS".
4. Hook: the first 2 seconds are a shock, threat or number. By 15 seconds the viewer knows what they will get and why to stay. Never start with "today we will learn".

## Step 4. Write the script (`projects/NAME/video.md`)
1. 5 to 6 minutes, about 45 to 50 lines, 7 scenes: s1 hook, s2 the key rule, s3 and s4 countdown, s5 the biggest reveal, s6 viral claims and traps, s7 what it means for you + a 3-step plan + subscribe + disclaimer. Change the shape if the topic needs it.
2. A re-hook at the start of every scene, and the best item saved for late.
3. SAM is the female host who explains. ALFIE is the curious student who asks, guesses wrong and reacts. They use each other's names. Mix story and conversation.
4. Fast, plain, feel-good English for international viewers. Short sentences. Never "explain it like I am five", no childish comparisons.
5. Line format: `SAM: [excited] text`. Emotions: excited, calm, clear, firm, kind, warm, honest, curious, surprised, thinking, worried.
6. Jokes: 4 to 6, at most one per scene, short and dry, marked `[JOKE]` at the end of the punchline. They must be NEW: read `python3 tools/jokes.py all` first and follow projects/director/THUMBNAIL_RULES.md (retired heroes, jokes from the topic and from Alfie, one running joke). `python3 tools/jokes.py VIDEO.md` must say OK.
7. End: recap, "Subscribe for more ... guides", "general information, not legal advice, check GOV.UK". NEVER announce the next video.

## Step 5. Pictures (the `>` notes under each line)
The full syntax is at the top of `projects/studio_kit/engine/scene.mjs`; copy the way `projects/parttime2/video.md` does it.
1. `> bg photo1 photo2`: a different real photo every 1.5 to 4 seconds that LITERALLY matches the words. Run `photos.py list` first, then `photos.py find` / `keep` (Wikimedia, credits are saved). A photo behind a named place must be that place. No foreign-looking photos for UK topics.
2. See-through glass cards, big price counters (`job`), cut-out letters (`word`), lists, steps, bars, falling money, tape, stamps and stickers (`gag`). Something new every 1.5 to 2 seconds.
3. Sam (blonde, blue eyes, teal top, TV-presenter look, not sexualised) and Alfie (orange top) talk with moving mouths and use `act`: walk, run, jump, wave, spin, moonwalk. Alfie's face changes: curious, shocked, happy, proud.
4. No card ever covers a face. Clear old cards when the subject changes, so a label never sits above the wrong number.
5. Every joke gets its own visual gag.

## Step 6. Build (V = /home/user/NAME, run from projects/studio_kit)
1. `python3 mkep.py ../NAME/video.md V`
2. Voice, in V, in the background with a watcher: `setsid nohup ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py &` (about 1 minute a line; it resumes if it stops). Chatterbox only. Never ElevenLabs or anything paid.
3. `~/.alfie/asrvenv/bin/python timeline.py ../NAME/video.md V` sets 1.15x speed, caption timing and a gap for laughs, and checks the speech. READ every CHECK line, above all the numbers. Reword and re-record any line it misheard.
4. `node engine/scene.mjs V`, fix everything it lists, then `python3 look.py page V s1` (to s7), open the sheets and fix them BEFORE rendering.
5. `./render.sh V` in the background, with a watcher that restarts it.
6. `~/.alfie/cbvenv/bin/python mix.py V FILENAME` adds voice, laugh after each joke (well under the voice), effects and a quiet music bed (24 dB under the voice; `mood=tense|calm|steady|suspense|warm` per scene), at -14 LUFS, with chapters and subtitles.
7. FILENAME names the tools, for example `topic_2026_studiokit_chatterbox`.

## Step 7. Check it yourself, then fix it yourself
1. `look.py video FILE PREFIX`: look at the whole film. Cut-off text, covered faces, wrong or repeated photos, empty pages, a label over the wrong number.
2. `python3 vendor/ffmpeg-skill/scripts/check.py FILE --platform youtube` must pass 12 of 12.
3. Fix every weakness and render again. I get ONE finished MASTER, never a draft with a list of problems.
4. Be honest: you cannot hear audio or judge motion. Ask me to listen once.

## Step 8. Shorts and upload pack
1. Three vertical Shorts, 25 to 57 seconds, each with its own title and a strong first second: `./shorts.sh V '1_name:29-33:Title' '2_name:22-26:Title' '3_name:34-41:Title'` (numbers are script lines, from 0).
2. `node thumb.mjs ../NAME/thumbs.json V/thumbs`. Look at all 3.
3. Write `projects/NAME/youtube.md`: title + 2 spare titles, a description whose first 2 lines sell the click, `{{CHAPTERS}}`, sources, `{{CREDITS}}`, tags, and a pinned comment that asks a question.
4. `python3 pack.py ../NAME V FILENAME`, then send EVERY file with SendUserFile, full video first: start guide, video, .srt, 3 thumbnails, title/description/tags/pinned comment, 3 Shorts, small copy.
5. Commit and push to `kit-v1`, and add a short note of decisions and lessons to `MEMORY.md`. No passwords, emails or personal details in the repo. I upload to YouTube myself.

## How to talk to me
Short and simple. Next action first, numbered steps, at most 5 items, a progress bar in every update. Say plainly what is not checked.
