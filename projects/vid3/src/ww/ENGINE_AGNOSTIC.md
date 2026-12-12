# Mocap clip data (clips_data.js), engine-agnostic

Source: CC0 mesh2motion human clips (alfie-video-kit/vendor/mesh2motion_human_cc0/animations/*.glb, meshopt-compressed; decode with three's meshopt_decoder). Baker: ww2-job/work/bake.py (+dump.mjs, glb.py). Run `node dump.mjs <clips>` then `python3 bake.py`.

`window.MOCAP_CLIPS = { name: { n, loop, dur, spd?, cyc?, p0?, d } }`  (d = base64 of little-endian int16, value/10000)
- 24 fps, n frames (loop clips: n frames = exactly one cycle, wrap to frame 0; one-shots: n = frames+1).
- 67 floats per frame:
  - [0..63] 16 unit quaternions (x,y,z,w), each = WORLD-space rotation DELTA from the source REST pose: q_world_now = delta * q_world_rest. Order: pelvis, spine_03, neck_01, head; then right side: upperarm, lowerarm, hand, thigh, calf, foot; then left side, same six.
  - [64..66] pelvis offset from rest in metres (x right-to-left +X is character left, y = hips height solved for a rig with thigh 0.42, calf 0.41, ankle 0.035 so the lowest foot touches the ground, z forward).
- Quaternion signs are continuous in time (no flips). Hemisphere only matters when blending: use slerp with a sign chosen once per blend.
- Axes: Y up, +Z = character forward, +X = character's LEFT (right-handed). Rest pose = Mesh2Motion T-pose (arms out along +-X, legs straight down, feet pointing +Z, slightly pitched).
- `MOCAP_RESTDIR` = 12 world unit vectors, the bone direction at rest, order R(upperarm, lowerarm, hand, thigh, calf, foot) then L: arms (+-1,0,0), legs (0,-1,0), foot (0,-0.456,0.89).
- Walk clips: `spd` = stance-foot speed in m/s (the ground speed that keeps feet planted), `cyc` = stride length of one loop in metres (left+right), `p0` = time (s) of the double-support frame (start walk-ins here). Drive phase by DISTANCE: t_clip = distance / spd.

## Using it in another engine
- 3D skeleton: world rotation of each listed bone = delta * rest_world(bone). With a bone hanging along -Y at rest (our rig) rest_world = swing(-Y -> RESTDIR). Local = conj(parent_world) * world, parents: pelvis > spine > (neck > head, arms), pelvis > thigh > calf > foot.
- 2D (side view or front): world bone direction = rotate(RESTDIR, delta); drop the axis you do not draw (x for side view) and use the angle of the projected vector for each limb sprite (upper arm, forearm, hand, thigh, calf, foot); hips offset z,y gives the body travel/bob (side view) or x,y (front).
- Our runtime: vid3/src/ww/mocap_ww.js (blending, timelines, talk gestures, walk).
