#!/usr/bin/env bash
# One-time, safe to re-run: JS libraries, a Python voice environment, the free Kokoro voice model, and the /alfie-video skill.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; HOME_DIR="${ALFIE_HOME:-$HOME/.alfie}"; mkdir -p "$HOME_DIR/models"
cd "$ROOT" && [ -d node_modules/three ] || npm install --silent --no-audit --no-fund
[ -x "$HOME_DIR/venv/bin/python" ] || python3 -m venv "$HOME_DIR/venv"
"$HOME_DIR/venv/bin/python" -c "import kokoro_onnx, soundfile, numpy" 2>/dev/null || "$HOME_DIR/venv/bin/python" -m pip install -q numpy soundfile kokoro-onnx
R=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$HOME_DIR/models/$f" ] || curl -fsSL -o "$HOME_DIR/models/$f" "$R/$f"; done
SK="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"; mkdir -p "$SK"; for n in alfie-video team cinematic; do [ -L "$SK/$n" ] || rm -rf "$SK/$n"; ln -sfn "$ROOT/skills/$n" "$SK/$n"; done
for d in "$ROOT"/skills-mattpocock/*/; do n=$(basename "$d"); [ -e "$SK/$n" ] || ln -sfn "${d%/}" "$SK/$n"; done
mkdir -p "$HOME/.claude/agents"; for f in "$ROOT"/agents-extra/*.md; do ln -sfn "$f" "$HOME/.claude/agents/$(basename "$f")"; done
ln -sfn "$ROOT/vendor/line-art-animation" "$SK/line-art-animation"
ln -sfn "$ROOT/vendor/claude-animated-shorts" "$SK/cartoon-3d-short"
ln -sfn "$ROOT/vendor/ffmpeg-skill" "$SK/ffmpeg-skill"
for d in "$ROOT"/vendor/gsap-skills/skills/*/; do ln -sfn "${d%/}" "$SK/$(basename "$d")"; done
for d in "$ROOT"/vendor/skills-extra/*/; do [ -f "$d/SKILL.md" ] && ln -sfn "${d%/}" "$SK/$(basename "$d")"; done
(cd "$ROOT/projects/vid3/libs" && [ -d node_modules/d3-geo ] || npm install --silent --no-audit --no-fund) 2>/dev/null || echo "vid3 libs install failed; continuing"
bash "$ROOT/projects/vid3/bootstrap.sh" || echo "vid3 bootstrap failed; continuing"
echo "alfie-video-kit ready (use: $ROOT/make.sh <episode-folder>)"
