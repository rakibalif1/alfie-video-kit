# 52_collage_beat
Beat type "collage": full-frame paper cutaway over the line-art shot (engine/src/collage.ts; hooked in overlays.ts createOverlays; own layer uiCollage above cards, below captions; "tag" beats moved to uiTags so the stage tag stays on top).
## Schema
{"at":{...}, "type":"collage", "until":{...} | "dur":2.5 (1.5-4), "paper":"#e9e4d8", "shape":"circle|half|none", "shapeColor":"#C8302B", "doodles":true (pencil grid + newspaper scrap + doodles), "news":"HEADLINE", "grid":true, "tone":"halftone|duotone" (all items), "out":"right|left",
 "items":[{"src":"<shortname in inserts/src>","x","y","w","rot","maxH":340,"tone":"halftone","tint":"#F3EEE4","at":{...}}],
 "word":"NOT A NO","wordAt":{...},"wordX":480,"wordY":372,"wordSize":74, "credit":"Author, licence; ...", "sfx":"thud"}
Slam-in scale 1.15->1 in 0.18 s, slides out sideways over the last 0.34 s. Items pop with a back-ease; ransom tiles land every 0.09 s. Sfx: thud (or "sfx") at start, paper at start and slide-out, tick per letter.
"photo" beat: "style":"collage" (torn edge, shadow, 1-2 tape bits, "tone":"halftone|duotone", "tape":n).
Build: build_lineart.py copies every collage item src to segs_la/<scene>/img/; "dur" now also works for any beat. check_specs: unknown/missing src, no credit, dur outside 1.5-4, bad shape. qa_lint: E5 missing src, E6 no credit, W7 dur.
## Stills (temporary beat in a scratch copy of videoD, scene apply, 12.14 s +3.2 s; real specs untouched)
- /home/user/videoD/reports/52_collage/collage_12.25.png (slam in)
- /home/user/videoD/reports/52_collage/collage_13.5.png (middle, word landed)
- /home/user/videoD/reports/52_collage/collage_15.15.png (sliding out)
- /home/user/videoD/reports/52_collage/photo_style_collage_3.5.png (photo style collage, halftone, tape)
No-regression: scene hook t=4 s, old page vs rebuilt page, pixel diff empty.
## Open
Halftone uses mix-blend-mode plus-lighter (Chromium only; fine for the renderer). Ransom fonts are system fonts (Liberation/DejaVu), so letters differ on a machine without them. Crumple filter makes frames slower to render in collage seconds only (not benchmarked). README not updated.
