#!/bin/sh
# Blender as a Python module (free, CPU): ~/.alfie/bpyvenv/bin/python scene.py
uv venv -q --python 3.13 "$HOME/.alfie/bpyvenv" && uv pip install -q --no-cache --python "$HOME/.alfie/bpyvenv/bin/python" bpy==5.3.1
