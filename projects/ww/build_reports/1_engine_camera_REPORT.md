# 1_engine_camera REPORT
Files: /home/user/vid3/src/ww/cam_ww.js (new; wraps init3d + camAt, no world3d.js edit), build_3d.py (+3 lines emitting window.KEYMAP/NAMES/COLS from episode.json keys "keymap","names","cols"), final3.js (caption name/colour lookup honours NAMES/COLS/KEYMAP).
## Spec API  (scene spec, scene-relative LINES index)
cam: [{l, dt, shot, key, from, x,y,z, tx,ty,tz, dur, len}] sorted by time; each holds until the next. l omitted = scene start. dur = blend seconds from previous pose (default 0.9, smoothstep). len = seconds a moving shot takes to finish (default 10).
Shots: wide (full set, slow drift), establish (high wide, push-in over len), medium (waist-up on key), close (head+shoulders), push (dolly 7.5m->3.4m on key), top (top-down; centred on key or tx/tz-less (0,0); y = height, default 8), pan (lateral drift x0-3.2..x0+3.2 over len; x = start centre), low (low angle on key), over (behind `from` looking at `key`; from defaults to nearest other cast), auto (back to speaker logic).
key omitted = current speaker, else cast centre. Explicit x,y,z (camera) and tx,ty,tz (look target) override any shot field.
Cast letters: episode.json "keymap": {"K":"kiran","B":"chidi","J":"jaswant","M":"kamau","S":"samuel"} merged into KEY3 (lip-sync + camera). Specs may also set window.KEYMAP / spec.keymap. Caption labels: episode.json "names": {"chidi":"BEN"} (or letter key), "cols": {"J":"#hex"}; unmapped letters fall back to uppercase cast key, grey.
NOTE keymap is opt-in (default null) so pyramids/old videos keep M=merer, B=baker. WW episode.json MUST set "keymap" and "names":{"chidi":"BEN"}.
## Test
review/t1_spec.js (establish, close, wide, push, over, top, auto), snaps review/t1/sheet.jpg. All shots work, BEN label shows, no console errors beyond pre-existing 404s (assets). Close/over were too tight in the first test; distances loosened after (close 2.6m, over 1.8m back) and NOT re-snapped.
## Weak
Top shot: pass x,z (table centre) and y (height) explicitly; else centres on key or (0,0).
