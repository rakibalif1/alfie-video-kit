#!/bin/bash
# Media skills/tools added Dec 13 2026 (skill hunt; all vetted, free, commercial-OK). Safe to re-run.
K="${KIT_DIR:-/home/user/alfie-video-kit}"; S="$HOME/.claude/skills"; mkdir -p "$S" "$HOME/.alfie/bin"
L(){ [ -d "$1" ] && ln -sfn "$1" "$S/$2"; }
L "$K/vendor/claude-video-kit/.claude/skills/video-qa" video-qa
L "$K/vendor/claude-video-kit/.claude/skills/footage-sourcing" footage-sourcing
L "$K/vendor/skills-extra/image-well" image-well
L "$K/vendor/earshot-skill/earshot" earshot
L "$K/vendor/earshot-skill/real-sound" real-sound
L "$K/vendor/kinetic-typography-skills/skills/kinetic-typography" kinetic-typography
L "$K/vendor/cpp-3d-styles/code-to-video-cpp" code-to-video-cpp
for k in chart-animation animated-infographic lower-thirds; do L "$K/vendor/motion-skills/skills/$k" "$k"; done
# Python tools: rembg (cut-outs; use -m isnet-general-use or u2net, NEVER bria-rmbg = non-commercial), earshot (SFX), depth-parallax deps
V="$HOME/.alfie/mediavenv"
[ -x "$V/bin/python" ] || python3 -m venv "$V"
"$V/bin/pip" install -q "rembg[cpu,cli]" earshot onnxruntime numpy pillow || echo "mediavenv install failed"
# DeepFilterNet voice cleanup (MIT/Apache-2.0), static binary
[ -x "$HOME/.alfie/bin/deep-filter" ] || { curl -fsSL -o "$HOME/.alfie/bin/deep-filter" \
  https://github.com/Rikorose/DeepFilterNet/releases/download/v0.5.6/deep-filter-0.5.6-x86_64-unknown-linux-musl \
  && chmod +x "$HOME/.alfie/bin/deep-filter"; } || echo "deep-filter download failed"
exit 0
