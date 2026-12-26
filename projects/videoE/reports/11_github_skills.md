# Task 11: GitHub hunt for free code-driven collage video tools (as of 2026-12-13)

## Bottom line
We already own most of what the collage look needs. **Do not install more skill packs.**
The one real gap was **2.5D parallax from a still photo** (the "pattern interrupt" camera move). I found and smoke-tested a tool for it that runs on CPU in about 35 s per 5 s clip. A second tool, rembg, is a useful optional upgrade for cut-outs.

## Already have (so NOT recommended again)
- vendor/collage-skill: photos.mjs (Wikimedia search/get with credits), cutout.mjs (flat-background cut-out), map.mjs, mix.mjs, sfx.sh. `lift` is macOS-only.
- hyperframes-src registry (472 items). Relevant: components `parallax-zoom`, `parallax-unzoom`, `paper-collage-reveal`, `halftone-dissolve`, `ink-bleed-reveal`, `caption-kinetic-slam`, `caption-glitch-rgb`, `caption-texture`, `caption-editorial-emphasis`, `headline-slam`, `count-up`, `animated-bar-chart`, `before-after-wipe`, `match-cut`; blocks `glitch`, `world-map`, `data-chart`, `editorial-flash-overlay`, `beat-freeze-cut`, `transitions-*`, `whip-pan`, `bar-chart-race`.
- `npx hyperframes remove-background` already does background removal. Skills present: gsap-*, ffmpeg-skill, claude-video-caption, collage, remotion skills.
- OpenMontage has bg_remove.py, upscale, color_grade (needs its own setup; not tested by me).

## Shortlist (new)
| # | Repo | Stars | Licence | Last push | Adds | Install cost | Verdict |
|---|------|------:|---------|-----------|------|--------------|---------|
| 1 | https://github.com/ricardopaternina/depth-parallax | 0 (new, brand new repo) | MIT | 2026-12-08 | One photo to a 2.5D parallax video (Depth Anything V2 Small via ONNX Runtime). Controls: direction, dolly-in, focus point, overscan, composite photo onto a plate. | ~100 MB model + 3 pip libs (onnxruntime, numpy, pillow); CPU only, no torch | **USE.** Tested, works. |
| 2 | https://github.com/danielgatis/rembg | ~26k | MIT | 2026-12-11 | Local background removal, many ONNX models (isnet-general-use, u2net, birefnet...), alpha matting, batch | pip `rembg[cpu]`; model ~180 MB downloaded from GitHub releases (reachable here) | **OPTIONAL.** Tested, clean cut. Overlaps hyperframes remove-background; use for batch cut-outs or if that command fails. |
| 3 | https://github.com/scriptituk/xfade-easing | 128 | MIT | 2026-11-27 | Easing + ~100 GLSL-style transitions as ffmpeg xfade expressions (no custom build needed) | repo is ~1.4 GB on GitHub (assets); only the expression files are needed. NOT installed | **MAYBE.** Only if we assemble with raw ffmpeg; HyperFrames transitions cover this already. |
| 4 | https://github.com/BrokenSource/DepthFlow | ~1.6k | AGPL-3.0 | 2026-11-13 | Richer depth parallax (GLSL, many presets) | Needs OpenGL context (headless/CPU is slow or fragile), heavier deps, AGPL | **SKIP.** #1 does the job; not tried. |
| 5 | https://github.com/Vincentwei1021/anything2explainer | ~4k | PolyForm Noncommercial | 2026-12-09 | Remotion explainer pipeline, black canvas | 18 MB | **SKIP.** Wrong look (black motion graphics), noncommercial licence, channel may monetise. Not tried. |
| 6 | https://github.com/working-codes-demo/parallax-anything | 4 | Apache-2.0 | 2026-11-23 | Depth Anything V2 + layered inpainting, 7 camera moves | 46 MB repo, likely torch | **Backup** for #1 if a hidden-background reveal is needed. Not tried. |

Also seen, not worth it: claude-remotion-skill (1.8k stars, MIT; we already have remotion skills), awesome-lists of video skills (nothing collage specific), kinetic-type generators (tiny, abandoned; HyperFrames caption-* components are better).

## Smoke tests (CPU, run in /home/user/videoE/tools_try/)
Setup: `python3 -m venv --system-site-packages tools_try/venv`. System onnxruntime 1.29, numpy, pillow were enough.

**depth-parallax**
- Cloned to `tools_try/depth-parallax`. Its installer is Windows PowerShell only; I did the steps by hand. Model: `curl -L https://huggingface.co/onnx-community/depth-anything-v2-small/resolve/main/onnx/model.onnx -o models/depth-anything-v2-small.onnx` (94.5 MB, huggingface.co reachable).
- Test photo: Big Ben at sunset 1400 px (CC BY-SA, Wikimedia via photos.mjs), file `tools_try/smoke/src/bigben.jpg`.
- `venv/bin/python depth-parallax/depth.py in.jpg depth.png` took 6.5 s.
- `venv/bin/python depth-parallax/parallax_render.py in.jpg out.mkv` made 150 frames at 30 fps, 1920x1300, in 29 s wall (it uses all cores; I ran it with the others busy).
- I compared first and last frame (`smoke/frames.png`): the foreground bridge/light trails shift and the tower dollies in, so the parallax is real. Output is lossless (141 MB for 5 s), so re-encode: `ffmpeg -i out.mkv -c:v libx264 -crf 20 -pix_fmt yuv420p out.mp4` gave 2.6 MB (`smoke/out.mp4`).
- Limits: no inpainting, so keep `amp` small (0.015 to 0.04) and use `dolly` for drama; people and water stay frozen. Output size follows the photo, so crop or scale to 1280x720 or 720x1280 for use. Not checked: the `plate/rect` compositing mode, and a photo with a person's face.
- Cost warning: it spawns parallel workers and used ~80 s CPU for 5 s of video. Only render the 8 to 12 photos that need a move, one at a time, and render at 720p.

**rembg**
- `venv/bin/pip install "rembg[cpu]"` (pulls numba, scipy, scikit-image, pymatting) took about 40 s. First run downloaded isnet-general-use (179 MB).
- 1920x1300 photo cut-out in 1.1 s. I viewed it (`smoke/cut_check.jpg`, composited on red): the tower is cleanly separated; a tiny pedestrian at the base is left as a faint smudge. Not tested on people or messy backgrounds.
- Script: `smoke/rb.py <model>` (`from rembg import remove,new_session`).

## Suggested use in Video D
1. Hero stills (3 to 5): cut-out with rembg or hyperframes remove-background, paper-edge sticker border, drop on paper texture (vendor/textures_cc0).
2. Landscape or building photos where a flat still would feel dead (Home Office, London street, airport): run depth-parallax with a gentle dolly, 3 s each, composited as a clip in HyperFrames.
3. Everything else (kinetic captions, counters, bars, glitch, maps, transitions) stays on the HyperFrames components listed above.

## Not checked
- I could not call GitHub per-repo APIs (blocked in this session). Stars, licence and push dates come from the search API; READMEs come from raw.githubusercontent.com. Stars of the new repo (0) mean no community validation: I only verified that it runs.
- No video was watched; I only inspected frames.
- Nothing was committed. Installed: tools_try/venv, tools_try/depth-parallax (+ model), ~/.rembg/models (179 MB). Total well under 2 GB.
