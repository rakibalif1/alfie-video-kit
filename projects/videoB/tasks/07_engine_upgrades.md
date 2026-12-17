# 07 Engine upgrades (coder) - owner-approved fixes from Video A feedback
Engine: /home/user/alfie-video-kit/projects/lineart_engine (engine/*.ts, cast.ts, main.ts, locations). Read README.md first.
Fix, in this order, each as a small safe change:
1. Scale: bus and lamp posts look tiny next to people. Make lamp posts ~2.2x person height and the bus ~1.6x person height (taller than people, door fits a person).
2. Birds: outdoor locations (bus_stop, campus_quad, high_street, park, student_house_street) get 2-4 small line-art birds flying slowly across the sky (simple "v" wing flaps), default ON outdoors, off with spec "birds": false.
3. Seats: any actor with pose "sit" must get a drawn chair/bench under them (simple line-art chair matching the ink style) unless the location already draws a seat at that x. No more sitting on air.
4. Wind: if spec has "wind": true, make trees/grass/hair sway subtly (if already supported, just confirm it works).
Verify with snapshots only (no full render): SNAPS=2,6 SIZE=1280x720 node render_lineart_scene.js <scene_dir> on a test copy, e.g. build Video B first: python3 build_lineart.py /home/user/videoB is NOT allowed yet (voice still running) - instead use /home/user/studentA scene dirs under segs_la/ (e.g. hook_door, certificate_house, trap4_benefits) as test pages, writing snaps to your scratch dir. Do NOT delete or overwrite anything in /home/user/studentA/out or parts.
Keep the same line-art ink style. Don't break existing scenes: snapshot 3 old scenes before/after.
Output: reports/07_engine_upgrades.md (what changed, files, before/after snap paths). Reply in 3 lines.
