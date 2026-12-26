# New direction: different shows on one channel (Dec 25 2026)
STATUS: proposal, waiting for the owner's decision. Nothing is in production.

Owner's feedback: all videos look the same (same look, same two voices). Wants different kinds of videos.

## What YouTube says (official help pages, read Dec 25 2026)
- answer/1311392 (earning rules): channels that look "made with a template" or feel "interchangeable from video to video" cannot earn. A series with the same characters is allowed if each video has its own story, focus or concept. So the owner's worry is right.
- Same page: channels using AI-made personas that present as human experts on health, law, money or politics cannot earn. Examples: AI podcast hosts giving financial guidance, AI personas interpreting laws. RISK for our visa, tax and loan guides (Sam is a cartoon with an AI voice). Not certain it applies: Sam never claims to be an expert. Safer: Sam reports what GOV.UK says, never "advises"; more shows outside law and money; owner's own voice would be the strongest protection.
- answer/16559651: new formats "will not inherently confuse the algorithm", each video is judged alone, one weak video does not punish the channel. Also: viewers are drawn to channels with a clear niche.
- answer/141805: "always keep experimenting with new topics and formats".
- answer/6390658: hashtags not directly related to a video may lead to its removal. Public Shorts on the channel carry #pokemon #sims4 #automobile #gamedev.
- CORRECTION: "history confuses the algorithm" (Dec 12 rule) was too strict. The real test is whether the same viewers want the video.

## Our own channel (Dec 25, 13 subscribers, 16 long videos)
Views: First 30 Days 64, Part-time jobs 39, Pyramid 30, Graduate visa options 25, Get a job 17, Debt collector 16, WW1 13, others 1 to 11. Too few views to prove anything for or against history.

## Evidence (YouTube search sample; "small" = channels under 100k subscribers among the top 10 results with 15k+ views)
| Search | median views | small channels |
|---|---|---|
| UK cities ranked worst to best | 41,399 | 9 of 10 |
| best cities to live in UK | 14,500 | 5 of 10 |
| history of Britain animated | 322,870 | 4 of 11 |
| how the UK was formed | 748,354 | 1 of 11 |
| how hackers steal your bank account | 49,241 | 4 of 10 |
| why you need two bank accounts UK | 6,941 | 5 of 8 |
| which jobs will AI replace | 264,619 | 3 of 7 |
| AI existential risk explained | 773,006 | 2 of 7 |
| rent vs buy UK | 14,030 | 2 of 10 |
| first time buyer UK mistakes | 154 | 3 of 3 (one had 676,815 views from 11,300 subs) |
| renting a house in UK as immigrant | 180 | not checked |
| Shakespeare story animated | 30,121 | 12 of 14 |
| learn English through story animated | 879,126 | 0 of 11 |
| UK emergency kit what to prepare | 54,072 | 4 of 10 |
| why men cheat psychology | 56,859 | 3 of 10 |
| why hair turns grey | 503,658 | 1 of 9 |
| other human species before homo sapiens | 1,292,417 | 0 of 11 |
| hard water hair loss UK | 34,583 | 5 of 10 |
Rerun with `python3 tools/small_channel_scan.py "search" ...`. Top 10 can hold slightly more than 10 when views tie.

## Ranking (channel fit first, then demand, then chance for a small channel)
1. UK CITIES RANKED by pay left after rent. Fit 10/10. Look: living map, camera flies city to city, score race. One narrator. Data: ONS ASHE Table 8 (pay by local area), ONS PIPR (rent by local area, released 16 Dec 2026). Low places: say what the number says, never insult a town.
2. HISTORY OF THE UK as "Britain was built by newcomers": first people, Romans, Vikings, Normans, Empire, Windrush. Fit 9/10, also helps the Life in the UK Test. Look: real paintings, coins and maps brought to life with depth. One deep storyteller.
3. HACKERS AND YOUR BANK ACCOUNT. Fit 8/10. Look: dark crime documentary seen through a phone screen. Defence only, no how-to for attackers.
   Two bank accounts claim: news says AI minister Kanishka Narayan suggested it and Downing Street called it his personal view; the FCA chief made similar remarks. NOT an official instruction. The official Be Ready site says be ready for 3 days and keep some cash. Check first-hand sources before scripting.
4. AI AND YOUR JOB IN THE UK. Fit 7/10. Look: neon science fiction. "Will AI end humanity" alone does not fit; use it as one scene.
5. RENT, FIRST HOME, MORTGAGE. Fit 9/10 but weak search numbers and a money topic (see AI persona rule). Look: small 3D doll's house.
6. ENGLISH STORIES. Fit 6/10, better as "learn English with a British story". Look: watercolour storybook or shadow puppets. Out-of-copyright books only (projects/signalman and ghost-fifth-call are ready models).
7. THREE-DAY EMERGENCY KIT. Fit 6/10. Official advice only. Bioterrorism is one short calm part, never the title.
8. WHY MEN CHEAT, GREY HAIR, JAWLINE, EARLY HUMANS. Fit 2/10 here: second channel. Two parts fit here: "Is UK hard water making your hair fall?" and "Who were the first people in Britain?" (part of history).
   Never put a real stock person's face next to cheating or illness: drawn faces only.

## Rule for all shows
Each show keeps its own look, narrator, music and thumbnail style. Never two videos with the same look in a row. Sam and Alfie stay only in the visa and rules guides.

## Looks already used (one show = one look; add yours here before you start)
- The Pay Tower (student jobs, parttime2): fully drawn cut-open building, lift, one room per job. Sam + Alfie. `engine/tower.mjs`, `engine/rooms.mjs`
- The Pay League (universities, uniranked): night stadium broadcast, giant photo screens, live league table, male commentator (voice reference from Kokoro bm_george), Alfie as the fan. `engine/league.mjs`
- Road look and detective look: car videos, made in the "UK driving" chat.

## Looks in use on the football channel Clubopedia (do not reuse on @desithinkersuk)
- **Pop-up book** (projects/football/clubage/engine): paper sets that stand up from a real book, bookworm Keeper and a referee. Used for the twenty clubs and the Christmas film (Christmas mode).
- **Lost Property Office** (projects/football/lostclubs/engine): clay stop motion at twelve pictures a second, octopus clerk Olive and goalkeeper Leo, shelf of objects, cork board for real photos.
- Clubopedia, the 22 original clubs: sixteen-bit pixel video game on canvas, arcade machine + player, chip music (projects/football/original22).
- Clubopedia, lost stadiums: printed-paper (riso) world seen from above at an angle, halftone dots, white pitch lines painted over houses and shops, a line-marking machine + a pigeon (projects/football/stadiums).
