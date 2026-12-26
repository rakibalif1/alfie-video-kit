# 10_photo_beat
Added beat "photo" (sticker look, tape, credit line, bounce-in/slide-out, tall photos shrink via maxH). Files in /home/user/alfie-video-kit/projects/lineart_engine: engine/src/overlays.ts, build_lineart.py (copies inserts/src/<src>.* to segs_la/<scene>/img/, adds aspect), render_lineart_scene.js (serves jpg/png/webp), check_specs.py (src must exist), qa_lint.py (E5 missing src, E6 no credit, W6 face area), README.md; engine rebuilt (engine/dist/engine.js).
Test (scratch copy of Video C hook + photo beat): /tmp/claude-0/-home-user-alfie-video-kit/4782078a-fbc2-5ecb-b167-86cbbc386b2a/scratchpad/T/segs_la/hook/snap_14.png (good), snap_9/5.7 (earlier tall passport, before maxH).
Video C regression: hook snap_10 at 2560x1440 compared pixel-wise with old C snap : identical, zero pixel difference.
Not checked: full video render, 1920x1080 video-length render, motion of pop-in beyond stills.
