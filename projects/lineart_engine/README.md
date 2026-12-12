# lineart_engine: reusable ink line-art explainer pipeline

Ink look of the owner-approved 15 s sample (thin pen, paper, tapered brows, restrained palette), rebuilt as an episode pipeline.
Hosts ALIF (calm, glasses, dark blazer; voice text "Aleef") and SAM (curly hair, light jumper with orange band) + an extras kit.

## Run a new video in 6 commands (V = video dir, e.g. /home/user/vidA)
```
E=/home/user/alfie-video-kit/projects/lineart_engine
mkdir -p $V/audio $V/specs && cp episode.json $V/ && cp scene_specs/*.json $V/specs/     # 0. inputs (see formats below)
cd $V && ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py       # 1. voice -> audio/vo.wav + audio/lines.json
/home/user/illus2-job/venv/bin/python $E/timing.py $V                                           # 2. whisper words.json + Rhubarb lip.json
$E/engine/build_engine.sh && python3 $E/build_lineart.py $V                                     # 3. segs_la/<scene>/index.html + manifest.json
python3 $E/audio_lineart.py $V                                                                  # 4. ambience + ducked music + sfx -> audio/mix.wav (-14 LUFS)
PAR=3 $E/render_lineart_one.sh $V my_video_lineart_ink_chatterbox.mp4                           # 5. chunked resumable render + mux -> $V/out/
```
Or run everything unattended with ONE Monitor: `$E/pipeline_watch_lineart.sh $V final.mp4` (voice -> timing -> build -> audio -> render;
restarts a stage that died or whose log has not moved for STALL=12 minutes; `PAR` = parallel scenes, default 3). Rendering a scene again is
skipped when its `silent.mp4` exists; an interrupted scene resumes from its last finished 10 s part (`parts/`).
Check a pose without rendering: `SNAPS=1.5,4 node $E/render_lineart_scene.js $V/segs_la/<scene> 24 1920 1080` -> `snap_<t>.png`.

## Render size decision: 1920x1080, 24 fps
Measured on this 4-core box: 0.120 s/frame at 1920x1080, 0.059 s/frame at 1280x720 (single Chromium, JPEG screenshots). The real 15 s sample
(368 frames, 1 process, encode included) took 41.7 s = 0.113 s/frame. An 8 min video = 11 520 frames = about 22 min on one process and
well under 1 h with 3 to 4 scenes in parallel, so 1080p fits the 2 h budget with a wide margin. SVG stays crisp in close-ups; use `SIZE=1280x720` to go faster.

## episode.json
```
{"title":"...", "narrator":"N", "month":"December 2026", "badge":true,            // badge:true draws "Info as of <month>"
 "voices":{"N":["bf_isabella",1.0,"en-gb"],"A":[...],"S":[...]},                  // as chatterbox_voice.py (refs: audio/refs/<letter>.wav)
 "speakers":{"A":{"key":"alif","name":"ALIF"},"S":{"key":"sam","name":"SAM"},"N":{"name":"NARRATOR"},
             "I":{"key":"slick_sid","name":"SLICK SID"}},                         // letter -> cast key + caption tag (defaults: A, S, N)
 "lines":[{"who":"S","emotion":"worried","text":"Alif! ...","say":"Aleef! ...","scene":"s1","pause":0.6}]}
```
Emotions: calm story hush cheer excited happy surprised worried panic sad angry sly relieved thinking (drive faces, gestures, camera).
`say` = spoken spelling (Aleef); captions show `text`. A speaker whose key is not in the scene cast is heard off-screen (e.g. Sid as a voice).

## specs/<scene>.json  (one per `scene` name in episode.json)
Time reference `at`: `{"line":N,"word":K}` or `{"line":N,"text":"nine hundred"}` (+ optional `"offset":0.3`; N = episode line index; `text` resolves to the
REAL aligned word time; omit `line` to search the scene) or a plain number (seconds from scene start). `until`: same, or seconds (`3`), `"end"`.
```
{"location":"campus_quad","tod":"day|golden|night","weather":"clear|rain","crowd":"none|light|normal","glow":[x,y],
 "cast":[{"key":"sam","x":330,"flip":false,"hide":false,"pose":"stand|sit","held":"letter","rest":"down|clasp|hold|hip|crossed",
          "enter":{"from":"left|right","at":{...}},"moves":[{"at":{...},"x":500}], "look":{"top":{"color":"#c4574f"}}},
         {"key":"alif","x":620}],
 "extras":[{"kind":"walker|cyclist|sitter|stander|chat","look":"slick_sid|<kit key>|<seed number>","lane":"far|mid","from":-60,"to":1000,"at":3,"x":700,"held":"phone"}],
 "gags":["pigeons","squirrel",{"name":"cat","x":800,"y":270}],
 "camera":[{"at":{...},"shot":"wide|medium|single|ots|close","on":"sam","move":"cut|push|pull|pan|crane"},
           {"at":{...},"shot":"close","on":{"x":400,"y":300,"z":3}}],                // raw insert: look at a point, zoom z
 "acts":[{"at":{...},"who":"sam","expr":"worried","dur":2.4},{"at":{...},"who":"alif","gesture":"shrug|point|explain|big|panic|headhold|fist|think|present|facepalm|wave"},
         {"at":{...},"who":"sam","held":"phone"}],
 "beats":[{"at":{...},"type":"card","x":700,"y":90,"text":"FULL-TIME STUDENT","sub":"= EXEMPT","until":"end"}, ...]}
```
No `camera` = the auto director: wide establishing, medium two-shot, single on a long speaker, close-up on strong emotions, reaction close-up on the listener, push-in on the final hold.
Beat types and fields: `card`{text,sub,subColor,w,shake} `letter`{head,lines[],sub,shake} `note`{text} `list`{items:[{text,mark:tick|cross|none,at}],style:"stack" for recap,title}
`stamp`{text,color,round,rot} `number`{prefix,from,to,suffix,label,dec,comma} `arrow`{x,y,x2,y2,label,bend} `map`{pins:[{city|lat,lon,label,q}]} (UK sketch)
`search`{text} (typing) `chat`{items:[{from:"sid|me",name,text,at}]} (word by word) `strip`{items,style:"week|timeline|flow",bw} `doc`{title,lines:[[l,r]],callouts:[{ax,ay,dx,dy,text}]}
(payslip / CV / certificate) `banner`{text,glow} `tag`{text} (e.g. "[CHECK]") `tick` `cross`. Layout: stamps and cards are auto-moved so they never cover another overlay's text or the caption band
(warnings land in `window.__WARN`). Caption: phrase chunks, real word highlight, speaker tag.

## Locations (ink, depth lanes far/mid behind the cast, default crowd, 3 life details each)
FULL: `campus_quad` (pigeons, squirrel with textbook, frisbee in tree, ticking clock, cyclist, bench reader), `lecture_hall` (board, projector + fly, "World's Okayest Lecturer" mug,
sleeper zzz, latecomer), `kitchen` (kettle + steam, toaster pops, cat on fridge, "NAMES ON MILK" notes, I heart DIRECT DEBIT), `high_street` (dog, sandwich board, red bus on the road lane, rain option, shop signs).
STUBS (shared room/street base + different props, only generic gags): `student_house`, `student_house_street`, `council_office`, `library`, `job_fair`, `cafe_workplace`, `bus_stop`, `bedroom_laptop`
(`post_box_doorstep` = `doorstep`), `bank`. Gags usable anywhere with x,y: cat cat_awake plant clock clock_tea kettle toaster notes sandwich_board dog pigeon pigeons sleeper_zzz bus steam squirrel frisbee banana_mark fishbowl party_hat.
Extras kit (one parametric body, `engine/src/cast.ts`): uni_admin landlord council_officer slick_sid warehouse_supervisor recruiter + student_a/b, shopper, `randomExtra(seed)`.
Add a person = one object literal; override per scene with `look`.

## Audio
`audio_lineart.py`: synthesised ambience per location tag (outdoor, street, hall, kitchen, office, library, cafe, night room, rain), soft marimba/pad bed ducked 72 % under the voice, sfx from the beats
(paper, stamp, pop, tick, swish, whoosh, chime, thud), two-pass loudnorm then a trim to -14 LUFS (sample measured -14.1).

## Acting (Japanese-director rules built in)
Figures animate on twos (12 fps poses) with fixed-step springs for follow-through; mouths on ones from Rhubarb A-F; gestures have an anticipation key before the stroke; brows lift and the head nods on stressed
words (Rhubarb stress cues), listeners react after about 0.6 s, glances away and held stillness in the pauses (`pause` = "ma"), blinks, breathing, weight shift, a cheeky shrug for `sly`.
Faces: neutral worried shocked relieved sly happy angry (+ sad, thinking), sweat drop / vein / puff / blush marks.

## Polish pass 2 (Dec 1): what changed
- Hosts are 2.55 units (about 45 % of frame height); the default shot is the medium two-shot (about 47 %); the wide (zoom 0.9, about 41 %) is only used to establish a new location (first ~2 s). Scene art extends past the frame so the zoomed-out wide shows no edges.
- Overlays avoid the speaking cast's FACES (screen rects follow the camera), other overlays' text and the caption band, and stay fully on screen (stamp slams from 1.4x, not 2.6x). Cards carry their own tick (`"mark":"tick","markAt":{...}`) on the paper; a stand-alone tick has a paper disc. Put cards in the sky band (screen y 20 to 150) or let the layout move them.
- Tight shots (single / ots / close, zoom >= 1.6) cull all background folk, so no huge half figure stands in front of a speaker; in wide/medium they keep their depth scale and still stop at the keep-out zone around the hosts.
- Every shot gets a slow push-in (set `"move":"static"` to stop it) plus tiny handheld drift; hosts breathe and bob their heads continuously.
- End-to-end proof: `pipeline_watch_lineart.sh /home/user/sample15_la2 sample15_lineart_engine_v3.mp4` ran from an empty dir (episode.json + specs + voice reference clips only): voice 5 min, timing 1 min, build 1 min, audio 1 min, render 1 min, DONE after about 9 min, output 15.3 s, -14.0 LUFS, no build warnings. No stage needed a restart (the stall/restart branch itself was not triggered, so it is untested).

## Polish pass 3 (Dec 2)
- Neck: every figure (hosts, extras, close-up rig) draws a short tapered paper column + collar line under the head; it hides behind the head and shoulders, so tilts, nods and breathing still work.
- Audio quieter: ambience gain 0.16 -> 0.08 (-6 dB), music 0.17 -> 0.085 (-6 dB) and ducked 16 dB under speech (was 11 dB), sfx 0.35 -> 0.14 (-8 dB) with an 8 ms attack, a low-pass, a shorter softer stamp and a low-passed tick. `audio_lineart.py` prints `TONE CHECK` (also `audio/tone_check.json`): music peak and sfx peak vs the voice RMS while speaking, and caps music at -18 dB and sfx at -12 dB if they are louder. On the sample the first levels were music -6.8 dB / sfx +8.2 dB vs voice, so the caps pulled them down further (final: music -18.0, sfx -12.0, ambience -8.4; voice RMS -19.5 dBFS, music peak -37.5 dBFS, sfx peak -31.5 dBFS). Mix stays at -14.0 LUFS. The music is now very quiet by design; raise `MUS_G` and the -18 dB cap if the owner wants it audible.

## Polish pass 4 (Dec 2): UK student look, hands, Gen Z edit moves, locations (Video A)
**Wardrobe** (`engine/src/cast.ts`, one parametric body): tops hoodie / zip-up / puffer / blazer / suit / cardigan / vest / polo / shirt / jumper / coat; beanie, cap, hard hat; backpack or tote; trainers; lanyard + badge; held cup, phone, folder, clipboard,
ID card, stamp, tablet, mug, keys, form, card machine, cardboard shield, trolley, basket. Hosts have two palettes: `{"key":"alif","variant":"b"}` (a = dark puffer, b = dark blazer), `{"key":"sam","variant":"b"}` (a = cream hoodie, b = sage hoodie; orange stripe and tote in both).
Extras kit keys: `slick_sid` (suit, shades, slick hair, clipboard) `fake_officer` (hi-vis vest, cap, clipboard) `council_officer` (council lanyard, ID card) `debt_collector` (polite smile, folder, lanyard) `uni_admin` (cardigan, stamp) `dan` `landlord`
`warehouse_supervisor` `recruiter` `student_a/b/c` `shopper`; `randomExtra(seed)` makes believable random students. Speaker letters X F D O U map to Sid / fake officer / collector / council officer / uni admin by default (episode `speakers` still overrides).
**Hands**: palm + 4 fingers + thumb; poses rest, open, palm (stop), point, fist, hold (grips a prop), shrug; the wrist trails the forearm (follow-through). New gestures: `stop` (flat palm to camera).
**Edit moves** (camera entries): `{"at":..,"punch":0.2}` zoom punch without a cut (`"punch":true` on a shot = punch on the cut); `{"shot":"close","on":"sam","whip":true}` whip pan into the cut (blur streak, `-1` = pan left);
`{"at":..,"freeze":0.7,"caption":"NINE HUNDRED?!","on":"sam","scratch":true}` freeze frame (picture holds, voice goes on, grey grade + flash, soft record scratch); `{"shot":"split","on":["fake_officer","council_officer"]}` split screen (two cameras on one world);
scene `"pace":"fast"` = auto director cuts every ~2 to 3.5 s on phrase starts with punches; `"tones":[{"at":..,"tod":"cold"}]` mid-scene light change (day golden night cold warm); `"badge":false` hides the "Info as of" badge for that scene.
Beats added: `meme` (bold ink caption + hand-drawn arrow that tracks a cast member via `"on":"fake_officer"`, arrow stops above the head), `price` (price tag, number pop, `strikeAt` red cross), `clapper` ("TAKE 1:" + clap), `house` (doll's-house cross-section, rooms light up, `NOT COUNTED` / `BILL` badges),
`videocall` (laptop frame with a talking face), `calendar` (page flips), `grin` (Sid's icon grows: `steps:[{at,s}]`), `throw` (clipboard / letter / crisp flies in an arc, thud on landing), `sfx` (`{"name":"scratch|thud|stamp|pop|paper|tick|swish|whoosh|chime"}`), and any text/tag/banner/meme can follow a person with `"follow":true,"on":"alif","oy":-40`.
**Locations, all fully drawn now** with 3 background details each: `post_box_doorstep` (terraced door, frosted glass, letterbox with a peeking pigeon, doormat "Welcome (probably)", cat in the window), `doorstep_inside` (door seen from inside: frosted glass with a moving shadow, chain, coats, lonely shoe, post pile),
`lecture_hall`, `council_office` (long counter, glass windows, ticking NOW SERVING display, wobbling forms stack, plant "Council property", clock stuck at TEA), `student_house` (sofa, CAN'T whiteboard with 5 icon slots, TV static, cat asleep in laundry basket, pizza-box tower), `kitchen`, `high_street`,
`bus_stop` (shelter, timetable with a doodled smiley, bus that arrives, leaves and arrives again, pigeon; `umbrella` gag: `{"name":"umbrella","x":330,"y":225,"w":170}`), `bedroom_laptop` (night, moon, glowing laptop, sock on the lamp, cat poster, laundry), `park` (pond + duck, squirrel, litter `crisp_packet`, kite in the tree, bin),
`supermarket` (aisle shelves, price tags, AISLE 7: BEANS & REGRET, lone onion in a trolley, pulsing reduced sticker, wet floor sign), `bank` (counter, pillars, vault door, ticket machine in a party hat, goldfish). Still generic stubs: `student_house_street`, `library`, `job_fair`, `cafe_workplace`.
`crisp_packet` falls in slow motion with `{"name":"crisp_packet","x":520,"y":330,"fall":true,"at":{...},"drop":170}`.
Tools: `python3 locsheet.py <dir>` (sheet of every location), `python3 check_specs.py <video_dir>` (lints specs against the vocabulary), `node page_warnings.cjs <index.html...>` (overlay layout warnings: a stamp/list that has no free spot is reported, a crowded moment is allowed to touch another overlay but never a face, the edge or the caption band).
Not built (from the specs' NEEDS.md): a doll's-house CUTAWAY version of the kitchen art itself (use the `house` overlay), per-person tags are positioned above the head only.

## Proof: sample15 rebuilt (examples/sample15, working copies /home/user/sample15_la and /home/user/sample15_la2)
Video: `/home/user/sample15_la2/out/sample15_lineart_engine_v6.mp4` (15.3 s, 1920x1080, 24 fps, -14.0 LUFS); sheet `examples/sample15/contact_sheet_v6.png` (shows whip, punch, freeze + meme caption, price tag); old: `/home/user/sample15_lineart/sample15_lineart_sheet.png`.
Improved: bigger hosts, close-up on Sam's panic, single on Alif; card/stamp/tick/caption times from whisper word times ("nine hundred"); 7-face expression set, tilts, brow pulses, sweat, hands-up panic, point; Rhubarb mouths;
background folk and the cyclist stop at a keep-out zone instead of crossing the hosts.
Remaining weaknesses (honest): faces are simple dots in 3/4 view (the close-up is the same face, bigger); hands are mittens (open/point only); whisper gives a few too-short word spans (highlight follows the last started word);
elbows use a simple rule and can look stiff; seated figure is a one-pose approximation; no lamp lighting beyond a tone wash; background figures vanish in tight shots (a pop at the cut, hidden by the cut itself, but a slow push past zoom 1.6 would pop);
stubs are generic; the `doc`/`strip`/`chat` overlays and several locations/gags named in /home/user/student/script_A.md and script_B.md (house cross-section, three students under one umbrella, Sid's growing icon, graduation gown,
banana bookmark etc.) are NOT built or only approximated; only frames and loudness numbers were checked, nothing was watched or listened to as video.

## Beat `photo` (real photo sticker, credited)
`{"at":{"line":N,"text":"word"},"type":"photo","src":"<shortname>","credit":"Author, LICENCE","x":760,"y":150,"w":300,"rot":-3,"until":{"line":N2}}` (x,y = centre; optional `maxH` default 210).
Image is read from `<V>/inserts/src/<src>.(jpg|jpeg|png|webp)`; `build_lineart.py` copies it to `segs_la/<scene>/img/` and adds its pixel size (aspect) to the beat; `render_lineart_scene.js` serves jpg/png/webp.
Look: white sticker border, thin ink outline, paper shadow, two tape bits, credit line "Photo: <credit>" (12 px) inside the border, colour kept. Pops in with a small bounce (0.35 s), slides/fades out. Tall photos shrink to maxH. The layout pass moves it off faces/overlays like a card.
check_specs.py errors if src is missing; qa_lint.py: E5 missing src, E6 no credit, W6 may overlap host faces (rect inside x 300-700, y 170-420).
