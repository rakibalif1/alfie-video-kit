# 10_photo_beat (coder)
Add a "photo" overlay beat to the line-art engine (E=/home/user/alfie-video-kit/projects/lineart_engine; overlays in engine/src/overlays.ts; rebuild: bash $E/engine/build_engine.sh).
Spec: {"type":"photo","src":"<shortname>","credit":"Author, LICENCE","x":760,"y":150,"w":300,"rot":-3,"until":...}
Look: real photo (keep colour) with a thick white sticker border and a thin ink outline, small paper drop shadow, two bits of tape at the top
(matches our ink look), slight rotation rot (deg). Enter: pops/slides in with a small bounce (0.35 s); exit: fade/slide out. Credit: tiny text (12-14 px) under
the photo inside the white border: "Photo: <credit>". Height from image aspect.
Image source: /home/user/<video>/inserts/src/<shortname>.(jpg|png|webp). Make build_lineart.py copy (or reference) the used images into segs_la/<scene>/ so the
Playwright render can load them (file:// or embedded data URI; whatever already works for other assets). Keep it resolution-safe (render at 1920x1080 and snapshots at 2560x1440).
Also teach check_specs.py and qa_lint.py the new type (src must exist in inserts/src; error if missing; warn if it overlaps an actor's face area).
Test: make a tiny test spec in a COPY of one Video D scene (do not edit /home/user/videoD/specs/*), or in a scratch video dir; snapshot with
SNAPS=2 SIZE=960x540 node $E/render_lineart_scene.js <segs_scene_dir>; Read the png and confirm it looks right. Document the beat in $E/README.md.
Do not break other beats: rebuild and snapshot one Video C scene (/home/user/videoC/segs_la/hook, SNAPS=10) and compare it looks the same.
Report: /home/user/videoD/reports/10_photo_beat.md (what changed, files, test snapshot paths).
