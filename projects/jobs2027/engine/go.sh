#!/bin/bash
cd /home/user/jobs/full; ~/.alfie/cbvenv/bin/python sound.py -17 > sound.log 2>&1; D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])"); bash render.sh pic 0 $D
