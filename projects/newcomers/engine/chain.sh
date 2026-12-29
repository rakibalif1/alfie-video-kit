#!/bin/bash
# chain.sh : wait for the film pieces, then encode and finish; can be started again at any time
cd /home/user/newcomers/full; D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])")
until grep -q RENDER_DONE pic/log 2>/dev/null; do pgrep -f "render.sh pic" >/dev/null || (setsid nohup bash render.sh pic 0 $D >/dev/null 2>&1 &); sleep 10; done
bash encode.sh; grep -q ENCODE_DONE encode.log || { echo CHAIN_FAILED encode; exit 1; }
bash finish.sh; echo CHAIN_DONE
