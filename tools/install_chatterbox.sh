#!/bin/bash
# Idempotent install of Chatterbox TTS (resemble-ai/chatterbox, MIT) into ~/.alfie/cbvenv, CPU torch only.
# Versions used and tested (2026-11-30): python 3.11, torch 2.6.0+cpu, torchaudio 2.6.0+cpu, chatterbox-tts 0.1.7,
# setuptools<81 (perth watermarker needs pkg_resources), numpy<2 as pulled by chatterbox, soundfile.
# Weights (~3 GB) download from Hugging Face on first run into ~/.cache/huggingface.
set -e
export HF_HUB_ENABLE_HF_TRANSFER=0
V="${ALFIE_HOME:-$HOME/.alfie}/cbvenv"
if [ -x "$V/bin/python" ] && "$V/bin/python" -c "import chatterbox, torch; assert torch.__version__.startswith('2.6.0')" 2>/dev/null; then
  echo "chatterbox already installed in $V"; exit 0
fi
mkdir -p "$(dirname "$V")"
PY=$(command -v python3.11 || true); [ -n "$PY" ] || { echo "python3.11 required"; exit 1; }
[ -x "$V/bin/python" ] || "$PY" -m venv "$V"
"$V/bin/pip" install -q --upgrade pip "setuptools<81" wheel
"$V/bin/pip" install -q torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cpu
"$V/bin/pip" install -q chatterbox-tts==0.1.7 "setuptools<81" soundfile
"$V/bin/python" -c "import torch, chatterbox; print('torch', torch.__version__, 'cuda', torch.cuda.is_available())"
"$V/bin/pip" freeze > "$V/versions.txt"; echo "frozen versions in $V/versions.txt"
