#!/bin/bash
# bootstrap.sh: make a fresh cloud session ready for the 3D video pipeline (idempotent). Run: bash projects/vid3/bootstrap.sh
R="$(cd "$(dirname "$0")/../.." && pwd)"; A="$HOME/.alfie"
[ -e /home/user/vid3 ] || ln -s "$R/projects/vid3" /home/user/vid3          # scripts expect /home/user/vid3
[ -e /tmp/alfie-test ] || ln -s "$A" /tmp/alfie-test                         # scripts expect /tmp/alfie-test/{venv,models}
"$A/venv/bin/python" -c "import soundfile, numpy" 2>/dev/null || "$A/venv/bin/pip" install -q numpy soundfile
Z=https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip
if [ ! -x "$A/rhubarb/Rhubarb-Lip-Sync-1.14.0-Linux/rhubarb" ]; then
  mkdir -p "$A/rhubarb" && curl -fsSL -o /tmp/rhubarb.zip "$Z" && (cd "$A/rhubarb" && unzip -qo /tmp/rhubarb.zip) && rm -f /tmp/rhubarb.zip || echo "rhubarb download failed (lip-sync falls back to amplitude)"
fi
[ -x "$A/asrvenv/bin/python" ] || { python3 -m venv "$A/asrvenv" && "$A/asrvenv/bin/pip" install -q faster-whisper soundfile numpy; } || echo "faster-whisper install failed (voice check tool only)"
echo "vid3 pipeline ready: /home/user/vid3 -> $R/projects/vid3"
