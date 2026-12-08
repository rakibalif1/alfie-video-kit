#!/usr/bin/env python3
"""Write the WW2 audio plan files into a video dir from its episode.json scene names (task 19).
Usage: python3 mk_ww2_audio_plans.py 1|2 [video_dir]     (default /home/user/ww2p<N>video)
Writes moods_ww.json, amb_cues.json, sfx_scenes.json, burst_ww.json. Rules are (regex on scene name) -> value, first match wins; edit the tables below and re-run.
Emotional plan: cold opens tension/mystery, Churchill heroic anthem, Burma/Kohima tension then sad, scene 8 (the Holocaust) NO music (soft drone only),
holdouts/garrisons mystery, Part 1 ends on an unresolved tension burst (cliffhanger), Part 2 ends in a hopeful closing anthem in the sunrise garden."""
import json, re, sys, collections
N = sys.argv[1]; V = sys.argv[2] if len(sys.argv) > 2 else f'/home/user/ww2p{N}video'
sc = list(collections.OrderedDict.fromkeys(l['scene'] for l in json.load(open(V + '/episode.json'))['lines']))
# (regex, mood, opening-music seconds)  none = silent scene
P1 = [(r'^s01_', 'tension', 14), (r'^s02_', 'march', 8), (r'^s03_.*_china$', 'tension', 6), (r'^s03_', 'march', 7),
      (r'^s04_.*_commons$', 'anthem', 0), (r'^s04_.*_harbour$', 'anthem', 0), (r'^s04_.*_map2$', 'march', 6), (r'^s04_.*_map$', 'tension', 0), (r'^s04_', 'tension', 7),
      (r'^s05_.*_dunkirk$', 'sad', 4), (r'^s05_.*_town2$', 'hope', 5), (r'^s05_.*_colombo$', 'tension', 5), (r'^s05_.*_bengal$', 'sad', 0), (r'^s05_', 'march', 7),
      (r'^s06_.*_kohima$', 'tension', 5), (r'^s06_.*_letter$', 'sad', 4), (r'^s06_', 'tension', 7),
      (r'^s07_.*_airfield$', 'hope', 6), (r'^s07_', 'march', 7), (r'^s08_', 'none', 0),
      (r'^s09_.*_reims$', 'tension', 4), (r'^s09_.*_berlin$', 'march', 5), (r'^s09_', 'tension', 8),
      (r'^s10_.*_alderney$', 'sad', 4), (r'^s10_.*_svalbard$', 'tension', 5), (r'^s10_.*_morotai$', 'tension', 0), (r'^s10_', 'sad', 5)]
P2 = [(r'^s01_', 'tension', 14), (r'^s02_.*_radio$', 'sad', 5), (r'^s02_', 'march', 8), (r'^s03_', 'sad', 0), (r'^s04_.*_singapore$', 'hope', 6), (r'^s04_', 'march', 8),
      (r'^s05_', 'bright', 6), (r'^s06_.*_lubang$', 'sad', 4), (r'^s06_', 'tension', 5), (r'^s07_', 'sad', 8), (r'^s08_.*_veranda$', 'sad', 0), (r'^s08_', 'tension', 6),
      (r'^s09_.*_map$', 'hope', 8), (r'^s09_', 'tension', 6), (r'^s10_.*_garden$', 'anthem', 0), (r'^s10_', 'hope', 6)]
# ambience layers (level 0..1; intro/outro 0 so nothing leaks outside the scenes): regex -> {layer: level}
A1 = [(r'^s01_', dict(birds=.5, crickets=.3, frogs=.15, wind=.1)), (r'^s03_.*_china$', dict(wind=.15)), (r'^s03_', dict(wind=.1)), (r'^s04_.*_(map|map2|commons)$', {}),
      (r'^s04_.*_harbour$', dict(wind=.2)), (r'^s04_', dict(drone=.25)), (r'^s05_.*_dunkirk$', dict(wind=.3)), (r'^s05_.*_bengal$', dict(crickets=.25, wind=.15, drone=.15)),
      (r'^s05_.*_colombo$', dict(birds=.3)), (r'^s05_', dict(birds=.25, crickets=.2)), (r'^s06_.*_kohima$', dict(wind=.2, drone=.2, rain=.25, crickets=.2)),
      (r'^s06_.*_letter$', dict(rain=.6, birds=.15, crickets=.3)), (r'^s06_', dict(rain=.4, birds=.4, crickets=.5, frogs=.3)),
      (r'^s07_.*_airfield$', dict(wind=.15, birds=.2)), (r'^s08_', dict(drone=.4, wind=.08)), (r'^s09_.*_(reims|berlin)$', dict(drone=.1, crickets=.12)),
      (r'^s09_', dict(wind=.25, drone=.2)), (r'^s10_.*_alderney$', dict(wind=.35)), (r'^s10_.*_svalbard$', dict(wind=.6, drone=.15)),
      (r'^s10_.*_morotai$', dict(birds=.4, crickets=.3, frogs=.2, drone=.1)), (r'^s10_', dict(wind=.15, birds=.1))]
A2 = [(r'^s01_', dict(wind=.5, drone=.2)), (r'^s02_.*_radio$', dict(drone=.15)), (r'^s03_.*_radio$', dict(drone=.1)), (r'^s03_', dict(wind=.1, birds=.1)),
      (r'^s04_.*_singapore$', dict(birds=.3, crickets=.1)), (r'^s04_', dict(wind=.25)), (r'^s05_', dict(drone=.1)),
      (r'^s06_', dict(birds=.5, crickets=.4, frogs=.2, wind=.1)), (r'^s07_', dict(birds=.45, crickets=.3, frogs=.15, drone=.1)),
      (r'^s08_.*_veranda$', dict(crickets=.2, drone=.1)), (r'^s08_', dict(birds=.15, crickets=.2, wind=.1)), (r'^s09_.*_map$', {}), (r'^s09_', dict(wind=.15)),
      (r'^s10_.*_garden$', dict(birds=.6, crickets=.1, wind=.1))]
# scene-anchored sfx: (regex, [(type, at, vol, dur)])
S1 = [(r'^s04_.*_harbour$', [('waves_harbour', 0, .4, 'scene'), ('gulls', 2.0, .4)]), (r'^s05_.*_dunkirk$', [('waves_harbour', 0, .5, 'scene'), ('gulls', 3.0, .3)]),
      (r'^s10_.*_alderney$', [('waves_harbour', 0, .5, 'scene'), ('gulls', 3.0, .35)]), (r'^s10_.*_svalbard$', [('waves_harbour', 0, .25, 'scene')]),
      (r'^s10_[a-z0-9_]*held_$', [('waves_harbour', 0, .4, 'scene'), ('gulls', 2.0, .45), ('church_bells', 1.0, .45, 7.0)])]
S2 = [(r'^s01_', [('waves_harbour', 0, .5, 'scene'), ('gulls', 4.0, .3)]), (r'^s04_.*_singapore$', [('crowd_cheer', 0, .3, 5.0)]),
      (r'^s04_[a-z0-9_]*surr$', [('waves_harbour', 0, .3, 'scene'), ('gulls', 3.0, .3), ('ship_horn', 1.0, .35)]),
      (r'^s09_[a-z0-9_]*empires$', [('waves_harbour', 0, .4, 'scene'), ('gulls', 2.0, .4), ('ship_horn', 4.0, .35)]), (r'^s10_[a-z0-9_]*end$', [('clock_tick', 1.0, .4, 'scene-1')])]
# extra bursts [scene regex, offset, length, gain, fade_in, fade_out, label]
B1 = [(r'^s04_.*_commons$', 0, 'to:HARBOUR', 1.1, 0.8, 3.0, 'Churchill anthem'), (r'^s10_.*_morotai$', 0, 'end', 1.0, 1.5, 4.0, 'cliffhanger: Part Two')]
B2 = [(r'^s10_.*_garden$', 0, 'end', 1.15, 1.5, 5.0, 'closing hopeful anthem')]
MOOD, AMB, SFXR, BUR = (P1, A1, S1, B1) if N == '1' else (P2, A2, S2, B2)
def first(tab, name):
    for r in tab:
        if re.search(r[0], name): return r[1:]
moods, intro, amb, sfx = {}, {}, collections.defaultdict(dict), []
for n in sc:
    m, d = first(MOOD, n); moods[n] = m; intro[n] = d
    for k, v in (first(AMB, n)[0] if first(AMB, n) else {}).items(): amb[k][n] = v
    for t in (first(SFXR, n)[0] if first(SFXR, n) else []):
        sfx.append(dict(type=t[0], scene=n, at=t[1], vol=t[2], **({'dur': t[3]} if len(t) > 3 else {})))
moods['outro'] = 'tension'; intro['outro'] = 0   # auto-added end-card scene (not in episode.json)
layers = ['drone', 'wind', 'rain', 'crickets', 'frogs', 'fire', 'heart', 'knock', 'birds']
cues = {k: dict(intro=0, outro=(0.3 if (N == '2' and k == 'birds') else 0), **amb.get(k, {})) for k in layers}
extra = []
for r, off, ln, gn, fi, fo, why in BUR:
    hit = [n for n in sc if re.search(r, n)]
    if not hit: print('WARN no scene for', r); continue
    if ln == 'to:HARBOUR': ln = 'to:' + [n for n in sc if re.search(r'^s04_.*_harbour$', n)][0]
    extra.append([hit[0], off, ln, gn, fi, fo, why])
json.dump(moods, open(V + '/moods_ww.json', 'w'), indent=1); json.dump(dict(cues=cues, events=[]), open(V + '/amb_cues.json', 'w'), indent=1)
json.dump(sfx, open(V + '/sfx_scenes.json', 'w'), indent=1); json.dump(dict(default=0, intro=intro, extra=extra), open(V + '/burst_ww.json', 'w'), indent=1)
print(f'Part {N}: {len(sc)} scenes, moods {dict(collections.Counter(moods.values()))}, {len(sfx)} scene sfx, {len(extra)} extra bursts -> {V}')
