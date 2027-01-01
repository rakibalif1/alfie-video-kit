# CLUBOPEDIA: channel style rules (Dec 25 2026)
**Rules that fit both channels live in projects/shared/RULES.md. A new general rule goes THERE, only football rules go here.**
Football clubs, explained. English football first, then Europe. Viewers: fans everywhere who read simple English. Faceless.
Not connected with the first channel: no Sam, Alfie, Max, Pay League, GOV.UK badge, saffron/navy/cream palette.

## Brand
- Logo: **the Little Devil** (owner's choice, Dec 25 2026, number 2 of 5): a football with small horns whose tail makes the C, on black. Source: `kit/mark.mjs`. All channel art: `node kit/art.mjs` (run in kit/), then `shot.cjs`. Other choices: `kit/logos.mjs`.
- Brand idea: an encyclopedia of clubs. Every club is a VOLUME with plain colours and a year on the spine. Never a badge.
- Colours: Red #D3122A, Black #121113, White #FFFFFF. Nothing else in the branding.
- Fonts (OFL, in kit/fonts): Alfa Slab One for names and years, Barlow for text, Barlow Condensed for labels.
- The logo and red, black and white appear in every video for a moment. The rest of each show has its own look.

- The logo is a little cheeky, but the channel supports no club: treat every club the same.

## Shows (each has its own look, voices and music)
| Show | Look | Use for |
|---|---|---|
| The Pop-up Book | A giant paper pop-up encyclopedia: pages turn, stadiums, pubs and churches stand up from the paper, real old photos glued in | How clubs began, clubs by age, names |
| (free) Tactics board | Moving magnets and chalk | Tactics, later |
| (free) Sticker album | Packs opened, stickers with drawn people | Rankings of fans, rises and falls |
| (free) Hand-drawn map of England | A walk across the map | Rivalries, travel, lost grounds |

## Tone
- Warm, curious, a little cheeky. Short sentences. Explain every hard word. Say "football", explain "relegated" once per video.
- Hook first: a true surprise in the first seconds. End on a satisfying number 1. Never announce the next video.
- Respect every club. No jokes about disasters, deaths, crime or fans' home towns. No joke that needs British knowledge.

- LAST WORDS OF EVERY FILM (owner, Dec 25 2026): ask viewers to subscribe, share the film with a friend, and write in the comments what they want to see next. Logo card on screen. Never announce a next video ourselves.

## Facts
- Two good sources for each date and number (club history, league, national records, museum, serious newspaper). Write them in the video's facts.md.
- If a date is disputed, say it in the video. Say how the ranking is made in the first minute.

## Rights
- **NAMES AND FACES (owner rule, Dec 27 2026, wins over older rules): ALWAYS say the names of players and managers, new and old, and show their real photo**, in their shirt if the photo has it. Only photos with a free licence (Wikimedia Commons CC BY / CC BY-SA / CC0, national archives) with the photographer credited. Small badges or sponsors inside a free photo may stay; never use a badge as our own graphic.
- Still never: match clips, TV pictures, commentary, agency or press photos, photos from Google or club websites, league logos, anything that looks official or as if a player supports us.
- Name people only with facts two good sources agree on. No insults, no private life, no injuries as a joke.
- Thumbnails: 2 to 4 big words, real photo background, a player's free photo is fine, never as if he supports us.
- Description always says: independent, not connected to any club, league or association.

## HOW WE REPLY TO COMMENTS (owner rule, Dec 27 2026)
- Claude writes the reply, the owner copies and pastes it. Humble, careful, never arguing. Order: thank them (say what was good about their comment) > our point in one calm line, or say plainly that we missed it > welcome them, make them feel part of the channel > one easy question (which club or story next?) or a kind ask to share.
- Three to six short sentences, easy English. Never say we checked something we did not check. Never announce the next film. Not the same words twice.
- Every channel check: `python3 projects/football/tools/comments.py` lists the comments we have not answered. Write each reply and REMIND the owner, in every chat message until it is on YouTube, whatever we are talking about.
- When comments correct a fact, look if the next film says the same thing and fix it before upload.
- Waiting since Dec 28: @PaulBrennan-b6m, @Tris2000, @AlanBurrows-w6w, @SteveVaughanUK, @Billycann5, @erniebarker-t3w, @onthekippaxsince75 (age film), @BuriedBadges (lost stadiums).

## OWNER RULES (Dec 28 2026): WHAT WORKED AND WHAT DID NOT
- LIKED: "All 22 Original Premier League Clubs" (school register): the lady teacher (bf_alice, 1.15x), one character who talks to the viewer, short jokes about everyday life that end on the funny word.
- NOT LIKED: the first court film (14 minutes, old man's voice bm_lewis at 1.08x, every club told in the same five steps, grey pictures). Rule: ten minutes or less for a list of twenty, no fixed template per club, never bm_lewis again.
- NO GUESSING GAMES in list films: no silent countdowns, no "count your points". Viewers come to be entertained. A question is fine only if the answer comes at once.
- Posting: one film a day until about 30 December, then every second day, then three a week (from about 6 January 2027).

## OWNER RULES (Dec 29 2026)
- Faster films: voice tempo about 1.2; something new on screen about every second (new photo every 1.5 to 2 s plus zooms, stamps, cut-ins); more fun pictures.
- Put January transfer rumours in films, each with the outlet's name and date on screen, labelled RUMOUR (BBC gossip column is a good list).
- Thumbnails: several real faces, a stadium or other photo behind (never a plain colour), club badge allowed, 1 to 3 huge words.
- THUMBNAIL RULES (owner APPROVED this style on Dec 29 2026: "Yes, good pick". They win over every older thumbnail rule for Clubopedia)
  0. EVERY FILM LOOKS DIFFERENT (owner, Dec 29 2026 evening: "never post same kind of thumbnails back to back"; wins over the rest of this list). BEFORE designing: (a) run `tools/channel_thumbs.sh OUT.jpg` and look at the whole channel; (b) add the scheduled ones, YouTube does not show those: `kit/thumbs_dark/FACES_USED.md`, table SCHEDULED, corrected with the owner's screenshots; (c) against the last two and the next two films, change ALL of these: main colour, font, layout, main object; (d) no face that is on any of the last five or next five thumbnails. NO exceptions, also not Bruno Fernandes in a Manchester United film (owner, Dec 29 2026): if he was on one of those, take another United player. Then add the new one to the table.
  1. Maker: kit/thumbs_dark. g.py gets 1280 px photos, cut.py makes clean cut-outs, w.mjs and m2.mjs hold the layouts. Copy a layout, change names and words.
  2. Background: always a real photo, coloured for this film. Dark stadium with a red glow is USED UP (four in a row on the channel in December 2026).
  3. Words: 5 OR 6 WORDS ARE WELCOME (owner, Dec 29: one word is not enough). Two huge lines ("TOP OF ITALY / BUT NO FANS?"), or: One huge white line of 1 to 3 short words at the top, behind the heads, as wide as the picture. If it needs more, one red tag with 2 to 4 words ("NEVER WENT DOWN", "1ST IN ITALY"). Never more than two text blocks. It must be readable at phone size.
  4. Faces (owner, Dec 29): SEVERAL people, normally three. The captain or biggest star of the club, unless rule 0(d) blocks him; then the next most relevant player. A DIFFERENT PHOTO every time: read kit/thumbs_dark/FACES_USED.md first and add the new photo.
     Always in the CLUB'S OWN shirt, never the national team shirt and never another club's. Sharp, whole head visible, recent look: no photo from a player's old days for a man who is a coach today (Gattuso 2013 was rejected).
     Sources that worked: Wikimedia albums "NAME in 2026 / 2025 / 2022", match albums "Manchester United v ...", Timmy96 (CC0), Chensiyuan (Arsenal). If no club shirt photo exists: suit or plain clothes, or crop at the neck, plus the club badge.
  3b. THE BITTER TRUTH (owner, Dec 29): words and title say the true thing fans do not want to hear ("TRIED 10 TIMES / FAILED 10 TIMES", "£233 MILLION / GONE. FOREVER.", "YOUR CLUB'S / NAME IS A LIE"). About the club or the money, never about a person, and the film must prove it.
  4b. WHO (owner, Dec 29): the captain and the biggest star, PLUS the player who matters most RIGHT NOW: scorer of the last match, the January rumour, the news of this week. Check the last match and the rumours before choosing. The same goes for the photos inside a film.
  4c. SHARP WHEN ZOOMED (owner, Dec 29: "if I zoom it is very bad quality"): the face in the SOURCE photo must be at least 500 pixels wide, taken from close up. Never cut a face out of a wide match photo. Get 3840 px files (gb.py), make the thumbnail 2560 x 1440 (m3.mjs) and look at every face at full size before sending. If no sharp photo in the club shirt exists: a sharp one cropped at the neck, shirt faded into black, plus the badge.
  4d. LOOK IN MANY PLACES, take the time. Best so far: Bryan Berlin's World Cup 2026 and spring 2026 close-ups ("NAME England v Ghana 23 June 2026-054"), Chensiyuan (Arsenal, 8,000 px), MichaelEmilio (Italy players arriving in suits, June 2025). Getty, club sites and Google pictures stay forbidden.
- 4e. BIG BADGE, NEVER TWO ALIKE (owner, Dec 29 2026; wins over the "dark stadium + three heads" look): the club badge is a main object (at least half the picture height with one club, a third with three clubs). Films that go up in the same week must differ in colour, layout and main object. What stays: sharp real faces, true words, readable letters (the font changes too, see 0). One idea per picture, readable at phone size. Never cover eyes or chin with a label. Examples: kit/thumbs_dark/m5.mjs (broken badge on red, price crossed out on yellow, giant badge on blue). Evidence: the twenty most watched films of the last month on these searches all look different, and about half use big badges.
  5. Club badges are allowed on thumbnails (owner accepts the risk) and BIG, see 4e.
  6. The words must be true and answered in the film. Text is about the club or the money, never a stamp on a person.
  7. Nothing important in the bottom right corner (YouTube shows the length there).
  8. Forbidden: plain backgrounds without a photo, old photos for a film about today, chopped heads.
  9. Check at full size and at 320 px, next to the current winners, before sending. Give the owner the photo credits for the description.

- 10. WHAT WINS (research Dec 31 2026: about 70 films over 50,000 views on champions and fallen clubs, 27 over 300,000 on Messi v Ronaldo; owner called our faded one-head pictures "shit"):
  - STRONG CLEAN COLOUR, no pale photo soup: one or two flat bright colours over a blurred real photo. Letters stay on their own block of colour.
  - ONE IDEA you get in a second: a score or number that cannot be true ("4x CHAMPIONS / 0 PTS"), THEN > NOW with a big red arrow, a row of badges with trophies and one hidden "?", two faces cut in half.
  - The picture must tell the story without the title (Messi with his team, Ronaldo sitting alone). Look in the film's own photos for such pairs first.
  - Always make 4 or 5 really different ones, look at them side by side at 640, 320 and 168 px, best three go into YouTube's test. Makers: kit/thumbs_dark/m10_champions.mjs, m11_messi_ronaldo.mjs.

## OWNER RULES (Dec 29 2026, late): END SCREEN IN EVERY FILM, NO SMALL COPY (REPLACED Dec 30 2026: no boxes in the film at all, see projects/shared/RULES.md section 6)
- The small copy of the video is not needed any more. Send the full video only.
- END SCREEN: only YouTube Studio can make the clickable boxes, a video file cannot. So the work is split:
  - The film (from the next one on): the last 15 to 20 seconds are built for it. Calm picture, an empty place for one video box on the left and one round subscribe place on the right, no sign, face or caption under them, voice says "this one is about ..." and points to an EXISTING public film (never a promise of a future film).
  - The upload guide names the exact film for the box (public, closest topic; the biggest film when in doubt) and says: last 15 seconds, video box + subscribe.
- Also in every upload guide: playlist, chapters, subtitles, pinned comment with a question AND a link to one other film.
- Cards (small i in the corner) are for phone and computer; most of our viewers watch on TV, so the voice must do that work.

## WHO WATCHES (Studio, 1 to 28 December 2026; nearly all of it is one film, "Ranked by Age", so check again in January)
- Age: 65+ 47.6%, 55-64 30.8%, 45-54 12.3%, 35-44 5.9%, 25-34 2.3%, 13-17 1.1%. Men 94.3%. UK 75.5%, Australia 4.4%, USA 3.2%.
- Watch time: TV 62.3%, mobile 14.7%, tablet 13.2%, computer 9.6%. English subtitles on in 28.1% of views.
- Found through: home page (browse) 93.6%, suggested 4.8%, search 0.7%, end screens 19 views. New viewers 99.8%. 7.5k viewers, +21 subscribers.
- Searches that led here: aston villa, leeds united, safc, arsenal, chelsea, everton, sunderland: old clubs, not only the big six.
- Suggested beside: predictions, "Which Premier League Club Has Been Relegated...", "Every Championship Club Ranked by Debt", "Top 10 EFL Championship Stadiums RANKED".
- Impressions / views of new viewers (rough, not YouTube's click rate): age 131.8k / 20.9k; lowest 6.8k / 461; stadiums 6.5k / 318; Man United 1.7k / 255; Christmas 1.6k / 204.
- MEANING: write for a man of 60 on his sofa. Letters big enough for a TV across the room, names of old players and grounds he remembers, clear voice, real old photos are welcome next to today's faces. Test calmer cuts (2 to 3 seconds) in history films.

## AUTOMATE (owner rule, Dec 29 2026: "automate as many things as you can for me, always put that as a rule")
- Do everything that can be done without the owner's YouTube login, without asking: topic, research, script, film, checks, thumbnail (after looking at the whole channel), title, texts, subtitles, chapters, credits, comment replies, watching the schedule, correcting facts before a film goes public.
- Three times a day the scheduled task "Clubopedia channel check" does the round (views, comments, schedule, facts, next film).
- What only the owner can do, because it needs their login: upload, set thumbnail, end screen, schedule, post replies, pin, send Studio screenshots. Give it as short steps with files whose names say the order. NEVER ask for a password or code, never offer to log in.
- One-time settings that save the owner work every time: Studio > Settings > Upload defaults (category Sports, language English, not made for kids), and "Import from video" for the end screen.
- Whenever the owner has to do the same thing twice, ask: can a tool or a setting do it?

## WHERE VIEWERS LEAVE (retention of "Ranked by Age", Studio, Dec 29 2026: average 4:45 = 42.6% of 11:11; 71% still there at 0:30, YouTube says above typical)
What the curve does, matched to the film (times read from the graph, about 5 seconds exact):
- 0:00 to 1:10: from 100% to about 55%. The biggest loss. That is the opening, the rules ("we use the date generally accepted") and the first club (Leeds, 1919).
- 2:30 to 8:20: almost flat, about 40%. Who stays, stays. Clubs in the middle do not lose people.
- Small jumps up at 5:05 (Coventry, number 10) and 5:58 (Man City, number 8): the starts of new clubs, probably people jumping to their club by chapter.
- 8:30 to 9:15: UP to about 48%, highest at "Number 1, the oldest club". They skip forward to the winner.
- After 9:45 it slides, from 10:26 (extra facts) faster, at 10:59 ("So, referee...", the goodbye) it falls to 14%.
RULES from this, for every ranking film:
1. First club on screen by 0:20 to 0:25. No rules at the start: rules go into the description or one short line later.
2. Tease number one in the first 15 seconds, and again half-way, without naming it.
3. Every club starts with a big number and its name, and has its own chapter.
4. After number one is told: at most 25 seconds. No bonus facts there; put the best extra fact in the middle.
5. Never sound like a goodbye before the end screen. End screen = the full 20 seconds YouTube allows. The question, "share" and "subscribe" are said over the end screen; one subscribe line stays in the middle.

## RE-CUT A FINISHED FILM (Dec 29 2026)
- `~/.alfie/cbvenv/bin/python tools/recut.py PLAN.json` (plans: FILM/recut.json) changes the order of the lines of a finished film in minutes: rules after the first club, winner teased early, no long goodbye, a real end screen with a frame for the next film. Then `tools/repack.py` makes the five upload files and a guide with the exact end-screen time.
- Record the end sentence ("You can watch that film now. It is right here, on your screen.") with the film's own voice.
- Never name a league position that can change before the upload day: say "end the year second".

## OWNER RULE (Dec 30 2026): THE THUMBNAIL FACE IS SOMEBODY HYPED RIGHT NOW
- The face on every thumbnail is a player or manager who is in the news NOW: controversial, on everybody's lips, still active. Never a retired player, also not for a history film. Check the news of the same week before choosing, and check that the person still plays and for which club.
- The face must belong to a club that is in the film, so the promise stays true. All other face rules stay (not in the last five or next five thumbnails, free photo, sharp).
- When a photo of an old hero is "not free" on Wikipedia, do not stop there: search cigarette cards, Dutch, Swedish, Argentine, Australian and New Zealand archives, Internet Archive, Europeana and Flickr Commons before giving up.


## ROOM BETWEEN FILMS (owner, Dec 31 2026)
1. One film every two to three days, never two on one day. Pattern (owner, 31 Dec): ONE CLUB, then ONE PLAYER, then ALL CLUBS, and again.
2. New idea = one line in NEXT.md. It gets a date only when the last three films have their 48-hour numbers. News is the only exception.
3. After 48 hours write down: impressions, click rate, average view time, new subscribers. Decide from these, not from taste. A title or thumbnail is changed after 48 hours at the earliest, one thing at a time.
Evidence, 31 Dec: Field of Football made "Every Premier League Club Ranked By..." 15 times in 12 days: median 975 views, best 5,600 (one older hit 33,000). OffsideBlueprint mixes subjects, 15 films in 31 days: median 42,000. YouTube itself does not say that a channel's own films fight each other; it says early click rate comes from loyal viewers and impressions may stop when the film is shown wider (support.google.com/youtube/answer/16767369).
Going broke film: 1,056 after 7 hours, 1,379 after 19 hours, still 1,379 after 21 hours, 2 likes. Same subject by Rebod had 274,000 this month.

## SUBSCRIBERS (Dec 31 2026)
42 subscribers from about 36,000 views = about 1.2 per 1,000 views: normal (a blog guide says 0.5 to 2). The hit film asked only in its last lines.
1. Ask once, right after the first big surprise (about one third in), with a reason: "your club is coming, subscribe so you do not miss it". Never announce a certain film.
2. First line of every description and pinned comment: https://www.youtube.com/@Clubopedia?sub_confirmation=1
3. Every film belongs to a playlist: "Every Club, Ranked" or "One Club, One Story".
4. Target: 2 per 1,000 views. Compare films in Studio > Analytics > Audience.

## GOING BROKE FILM, STUDIO NUMBERS (31 Dec 2026, 09:17, after 21 hours)
14,200 impressions, click rate 2.7% (about 10% at first), 1,385 views, 646 engaged views, 2:37 watched on average of 8:13 (32%), 89% from the home page. Ranked by age at 28 Dec: 4.2%, 5:43 (51%).
Shape: about 7,000 impressions in the first 8 hours, then YouTube doubled them to 14,000 within two hours in the evening; views hardly moved in that burst (rough: 1 to 2%), and the impressions stopped at once. So: it WAS shown widely, and the wide audience neither clicked nor stayed.
Opening: the uploaded cut (recut.json) already puts the first club before the rules, so the rules are NOT the proven reason why people left. Wait for the retention graph (about 1 January). Thumbnail: a question without a fact, small badges, a Forest player most people do not know.
Next: new thumbnail (kit/thumbs_dark/m12_broke.mjs: Chelsea badge, -262M, in one year). Compare impressions and click rate 48 hours after the swap.
TARGET for every film: click rate 4% or more, 45% or more watched.

## SHORTS (owner, 1 Jan 2027): allowed again on Clubopedia
- Claude cuts them from the film masters, with title, description and three hashtags. First set: age ranking (United dog, Chelsea dog, oldest club). The master already has captions burned in: never add a second set. Keep the full width (the score box sits at the edge).
