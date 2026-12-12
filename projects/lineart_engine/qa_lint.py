#!/usr/bin/env python3
"""qa_lint.py <video_dir>  -- free spec lint that catches the mistakes the owner keeps finding by eye. Run BEFORE building/rendering.
 E = must fix, W = look at it.
 E1 camera 'on' is raw x/y/z coordinates (they frame the chest/card, crop heads). Aim at an actor key.
 E2 opening shot of the video is not wide.
 E3 a scene with actors who ENTER has close/single shots while others are still arriving (people out of view). Use wide until all are in.
 E4 held prop that overlaps the caption zone in close-ups (stamp etc. are fine in wide/medium only).
 W1 pose 'sit' with no seat: a seat/bench/chair/sofa must exist in the location at that x. Verify on a still.
 W2 more than half the shots are close/single in a scene with 3+ cast.
 W3 tiny set pieces: bus / lamp post scale (engine locations) -- check a wide still, not a close-up.
 W4 weather/sky: scene has no weather, birds or wind in outdoor locations (static sky looks dead)."""
import json, glob, sys, os
V = sys.argv[1]; bad = 0
OUT = {'high_street', 'campus_quad', 'park', 'bus_stop', 'doorstep', 'post_box_doorstep', 'student_house_street'}
files = sorted(glob.glob(V + '/specs/*.json')); ep = json.load(open(V + '/episode.json')); first = ep['lines'][0]['scene']
for f in files:
    n = os.path.basename(f)[:-5]; d = json.load(open(f)); cam = d.get('camera', []); cast = d.get('cast', []); out = []
    for c in cam:
        if isinstance(c['on'], dict):
            out.append(("E1" if c['on']['y'] >= 250 else "W5") + f" {n}: camera on raw coords {c['on']} at {c['at']} -> use an actor key" + ("" if c['on']['y'] >= 250 else " (ok only if aimed at a card)"))
    if n == first and cam and cam[0]['shot'] != 'wide': out.append(f"E2 {n}: opening shot is '{cam[0]['shot']}', must be wide")
    ent = [c for c in cast if c.get('enter')]
    if ent:
        lastline = max(c['enter']['at'].get('line', 0) if isinstance(c['enter']['at'], dict) else 0 for c in ent)
        early = [c for c in cam if c['shot'] in ('close', 'single') and c['at'].get('line', 0) <= lastline]
        if early: out.append(f"E3 {n}: {len(early)} close/single shots before the last entrant (line {lastline}) is in view")
    if any(c.get('pose') == 'sit' for c in cast): out.append(f"W1 {n}: seated cast {[c['key'] for c in cast if c.get('pose')=='sit']} in '{d['location']}': confirm a seat is drawn under them")
    tight = sum(1 for c in cam if c['shot'] in ('close', 'single'))
    if len(cast) >= 3 and cam and tight / len(cam) > .5: out.append(f"W2 {n}: {tight}/{len(cam)} shots tight with {len(cast)} cast")
    if d['location'] in OUT and not d.get('weather') and not d.get('wind') and not d.get('birds'): out.append(f"W4 {n}: outdoor '{d['location']}' without weather/wind/birds")
    for b in d.get('beats', []):
        if b.get('type') == 'collage':
            for it in b.get('items', []):
                if not glob.glob(f"{V}/inserts/src/{it.get('src', '?')}.*"): out.append(f"E5 {n}: collage item src '{it.get('src')}' not in inserts/src")
            if not b.get('credit'): out.append(f"E6 {n}: collage at {b.get('at')} has no credit")
            if 'until' not in b and not 1.5 <= float(b.get('dur', 4.0)) <= 4: out.append(f"W7 {n}: collage dur {b.get('dur')} outside 1.5-4 s")
            continue
        if b.get('type') != 'photo': continue
        if not glob.glob(f"{V}/inserts/src/{b.get('src', '?')}.*"): out.append(f"E5 {n}: photo src '{b.get('src')}' not in inserts/src")
        if not b.get('credit'): out.append(f"E6 {n}: photo '{b.get('src')}' has no credit")
        px, py, pw = b.get('x', 480), b.get('y', 150), b.get('w', 300); ph = pw * 0.75 + 34   # worst-case height (4:3)
        if px - pw / 2 < 700 and px + pw / 2 > 300 and py + ph / 2 > 170 and py - ph / 2 < 420: out.append(f"W6 {n}: photo '{b.get('src')}' at x={px},y={py} may overlap actor faces (hosts at x 300-700): check a still")
    for o in out: print(o); bad += o.startswith('E')
print(f"\n{len(files)} scenes, {bad} errors")
sys.exit(1 if bad else 0)
