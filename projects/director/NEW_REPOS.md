# New repos vendored, 15 Dec 2026
All cloned shallow, .git removed, LICENSE kept, files >20 MB, videos, node_modules and big demo/docs dirs dropped. Linked as skills in install.sh. None needs a paid key for the parts we use.

| Repo | Path | Licence | Skills linked |
|---|---|---|---|
| heygen-com/hyperframes-community-skills | vendor/hyperframes-community-skills | Apache-2.0 | vox-explainer, camera-3d-captions (others vendored, not linked) |
| doorlessai/explainer-video | vendor/explainer-video | MIT | explainer-video (132 Three.js/Canvas templates; styles/ kept, docs/ dropped) |
| bangtutorial/bang-motion | vendor/bang-motion | MIT | bang-motion |
| nateherkai/herk-edit-kit | vendor/herk-edit-kit | MIT (+ use-permission note, HyperFrames licence in licenses/) | hyperframes-video-beats, style-library, motion-showreel, video-storytelling, short-form-video |
| Vincentwei1021/video-shotcraft | vendor/video-shotcraft | Apache-2.0 | video-shotcraft (demos and audio assets dropped) |
| alchaincyf/huashu-art-motion | vendor/huashu-art-motion | MIT | huashu-art-motion (assets dropped) |
| cloveric/claude-drawing-skill | vendor/claude-drawing-skill | MIT | claude-drawing-skill (examples dropped) |

## Use in our pipeline
- vox-explainer: collage look on HyperFrames; read SKILL.md, adapt 60-90 s structure to 5-6 min with re-hooks. Photos from collage-skill, voice Chatterbox.
- explainer-video: port 3-4 templates (timeline, map, counter, checklist) into HyperFrames pages as data shots.
- herk-edit-kit: caption-timing and beat-sync validators and motion cards as a QA step beside ffmpeg-skill. Its duplicate hyperframes/gsap skills were NOT linked (we already have them); cut-silences/cut-mistakes not linked (live footage).
- bang-motion: kinetic type and vo-pauses.html for Chatterbox pacing.
- video-shotcraft: text reference only (shot cards, QA, sound guide); Remotion code unused.
- huashu-art-motion: HTML timeline to MP4 alternative; claude-drawing-skill: draw-on reveals (needs Python deps in requirements.txt, untested).

## Caveats
- Not run or tested, only vendored. Read each SKILL.md before use: third-party skills run with full agent permissions.
- Paid/optional: herk flow uses ElevenLabs/Kie.ai, huashu Doubao TTS: do not use. session-story in community repo mentions keys (not linked).
- p5-paint-animation (p5.js LGPL) vendored inside community repo but not linked, do not use.
- Freesound/BGM files in video-shotcraft were removed; do not reuse.
- Real names matter: owner said "Huashu art motion" -> alchaincyf/huashu-art-motion (exact match); "Claude drawing skill" -> cloveric/claude-drawing-skill (best match, owner to confirm).

## Skipped
- cpp-3d-styles update: vendored copy already has the same code-to-video-cpp skill; upstream adds films/docs (~35 MB) not needed. Not updated.
- anything2explainer, video-talkcraft: PolyForm Noncommercial, channel is monetised.
- remotion-dev/skills: licence unstated, Remotion not used.
- Other huashu-* and anidoodle/animate repos: not requested/unchecked.

## Study-only clones (Dec 15)
- anything2explainer, video-talkcraft (PolyForm Noncommercial) and remotion-dev/skills (no licence): study-only clones in /home/user/restricted_study, re-created by tools/study_clones.sh (run by install.sh). Never commit them or copy code/assets from them (owner said ignore their README).

## 3D photo camera (Dec 23)
- vendor/depth-parallax (MIT) + Depth Anything V2 Small weights (Apache-2.0, not in the repo, downloads itself). In use in projects/studio_kit: flat photos open with a real near-to-far camera move. See the kit README.
