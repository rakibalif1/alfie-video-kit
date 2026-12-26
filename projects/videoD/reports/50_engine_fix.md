# 50_engine_fix
Engine (projects/lineart_engine/engine/src; rebuilt dist/engine.js; Video D pages rebuilt with build_lineart.py).

## Changes
- main.ts: camera targets use the actor's CURRENT x (moves, not spec.x); follow-cam = critically damped spring (omega 14, ~0.14 s lag), replayed on a fixed 1/120 s grid from each cut so renderAt stays pure. Single/ots/close/medium follow; medium-on-actor and ots clamp so the target actor stays in frame. The walk-in (`enter`) is still ignored by the camera (old behaviour). Face rects: head+hair x1.2 margin, current x, follow camera (split + freeze aware); exposed as window.__faces. Walking arm pose uses the drop-aware held prop.
- acting.ts: act `held` auto-drops 0.3 s after the end of the line being spoken (the next line if <0.8 s of it remain) unless `keep:true` (explicit `none` still wins); cast-level `held` drops at the start of line 2 unless cast `keep:true` (a held from the character look stays).
- overlays.ts: dynamic face avoidance for every type except arrow/throw/sfx (arrow points at people by design): 24 Hz timeline per item (sticky nearest free offset, return home when clear), pin keeps y band and shifts x first, then 0.8 scale, then 2D move, else the item is hidden for those frames; re-checked at the exact render time. Box padded for tape/shadow/tilt. Number overlay rect fixed (baseline offset, comma width). Photo exit no longer slides into the scene. Throw object fades 0.3 s after landing.

## Verification (headless probe at 24 fps, all 9 Video D scenes, ~6900 frames)
- overlay box vs every face rect: 0 hits (before the fix the card/number/photo cases hit); overlay hidden-because-no-room: ~11 frames total.
- tight-shot actor out of frame: 0, except actors walking IN (decision 1.1-1.4 s, timing 4.1 s; unchanged design).
- Video C hook SNAPS=10 (rebuilt in a scratch copy): only difference is Sam's scene-start phone is gone (cast held drop). Files: scratchpad c_before_hook_10.png / c_after_hook_10.png.

## Stills (/home/user/videoD/reports/50_engine_fix/)
before_/after_ pairs: hook_13.6 (Sam walking, close), hook_6.7 (pinned card vs faces), hook_4.1, hook_28.2, decision_7.4, apply_4.1 (photo), long_wait_9.8 (doc), the_wait_11.8 (photo), prepare_20.4 (photo). after_hook_21.4 / 23.5: thrown letter gone after landing, catcher's letter drops at 26.5.

## Open
- Card may sit over a body (not a face) when no gap between faces exists.
- Meme arrows intentionally still point at actors.
