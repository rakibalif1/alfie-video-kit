#!/usr/bin/env python3
"""Music-in-bursts plan for the WW videos (owner Nov 30: 'music in bursts', the loop was too long/annoying).
Reads <video>/episode.json, tl.json, scenes_i.json and writes <video>/music_plan.json [[start,end,gain,fade_in,fade_out,why]] (global seconds).
Rules (lemo-opuscar DIRECTOR.md section 6): music only at scene openings, map/reveal moments and the closing anthem; real silences (ambience only) for the
emotional scenes so the next sound lands; the scene start of 'eleven' is deliberately silent (clock tick only) and 'eleven_bells' gets its bells early (J-cut, in sfx_ww.json).
WW2 and others: optional <video>/burst_ww.json overrides the WW1 plan: {"default": sec, "intro": {scene: sec (0 = silent)}, "extra": [[scene, offset_s, length_s | "end" | "scene" | "to:<scene>", gain, fade_in, fade_out, label], ...]}
(no closing-anthem/payoff logic then: put the anthem in "extra", "end" = end of the last scene). Scenes whose mood is 'none' in moods_bgm.json never get a burst.
Usage: python3 tools/ww_burst.py [video_dir]   then   ww_mix.py applies it (BURST=1 default)."""
import json, sys, os
V = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else '/home/user/ww1video'; OFF = 0.5
ep = json.load(open(V + '/episode.json'))['lines']; tl = json.load(open(V + '/tl.json'))['lines']; SC = json.load(open(V + '/scenes_i.json'))['SC']
INTRO = {'hook': 15, 'empires': 9, 'spark': 9, 'stuck': 8, 'india': 7, 'india_quay': 8, 'khudadad': 6, 'letters': 4.5, 'world': 9, 'boats': 9, 'carriers': 4,
         'turning': 7, 'turning_quay': 8, 'eleven': 0, 'eleven_bells': 99, 'kept': 4, 'taranto': 3.5, 'cost': 5}   # seconds of music at each scene start (0 = silent)
BF = V + '/burst_ww.json'
if os.path.exists(BF):
    cfg = json.load(open(BF)); INTRO = cfg.get('intro', {}); DEF = cfg.get('default', 0)
    try: MO = json.load(open(V + '/moods_bgm.json'))
    except Exception: MO = {}
    plan = []; END = max(v['t1'] for v in SC.values())
    for sc, v in SC.items():
        d = INTRO.get(sc, DEF)
        if d > 0 and MO.get(sc) != 'none': plan.append([v['t0'], min(v['t1'], v['t0'] + d), 1.0, 0.5, 2.0, sc + ' opening'])
    for sc, off, ln, gn, fi, fo, why in cfg.get('extra', []):
        if sc not in SC: print('WARN extra burst scene not found', sc); continue
        a = SC[sc]['t0'] + off; z = END if ln == 'end' else SC[sc]['t1'] if ln == 'scene' else SC[ln[3:]]['t1'] if isinstance(ln, str) and ln.startswith('to:') else min(SC[sc]['t1'], a + ln)
        plan.append([a, z, gn, fi, fo, why])
    plan.sort(key=lambda p: p[0]); json.dump(plan, open(V + '/music_plan.json', 'w'), indent=0)
    tot = sum(p[1] - p[0] for p in plan); print(f'{len(plan)} bursts, {tot:.0f} s of music in {END:.0f} s ({tot / END:.0%}) [burst_ww.json]'); sys.exit(0)
plan = []
gl = lambda i: tl[i]['start'] + OFF
for sc, v in SC.items():
    if sc in ('payoff', 'outro'): continue
    d = INTRO.get(sc, 8)
    if d > 0: plan.append([v['t0'], min(v['t1'], v['t0'] + d), 1.0, 0.5, 2.0, sc + ' opening'])
# closing anthem: from the first witness 'We were there' line (J) to the end of the outro, long fade
pj = [i for i, l in enumerate(ep) if l['scene'] == 'payoff' and l['who'] == 'J']
t_anthem = gl(pj[0]) - 0.8 if pj else SC['payoff']['t0'] + 30
plan.append([t_anthem, SC['outro']['t1'], 1.15, 1.5, 4.0, 'closing anthem'])
# a short reveal sting at the start of the payoff scene (the same theme returning before the anthem)
plan.append([SC['payoff']['t0'], SC['payoff']['t0'] + 6, 1.0, 0.5, 2.0, 'payoff opening'])
plan.sort(key=lambda p: p[0])
json.dump(plan, open(V + '/music_plan.json', 'w'), indent=0)
tot = sum(p[1] - p[0] for p in plan); D = SC['outro']['t1']
print(f'{len(plan)} bursts, {tot:.0f} s of music in {D:.0f} s ({tot / D:.0%}); anthem from {t_anthem:.1f} s')
