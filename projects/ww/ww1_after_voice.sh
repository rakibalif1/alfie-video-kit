#!/bin/bash
# After the Chatterbox voice-over exists (audio/vo.wav + audio/lines.json): speech check, timing, lip-sync, music/ambience/sfx bed, 3D pages. Safe to re-run.
set -e
V=/home/user/ww1video; K=/home/user/alfie-video-kit; PYK=/tmp/alfie-test/venv/bin/python
cd $V
~/.alfie/asrvenv/bin/python $K/tools/asr_check.py $V > asr.log 2>&1 || true             # -> asr_diff.json (list real mispronunciations)
python3 /home/user/vid3/prep.py $V > prep3.log 2>&1                                       # timing, Rhubarb lip-sync, scenes_i.json, assets/vo.wav
$PYK $K/tools/ambience.py scenes_i.json assets/amb_nature.wav amb_cues.json > /dev/null   # per-location nature bed
$PYK $K/tools/ww_bgm.py cues > /dev/null                                                  # moods_bgm.json + sfx_ww.json from the new scene times
$PYK $K/tools/ww_mix.py --regen | tail -4                                                 # bgm + sfx + burst plan + sidechain mix -> assets/music_full.wav
python3 /home/user/vid3/build_3d.py $V | tail -1                                          # segs3d/<scene>/index.html (FX engine)
bash $V/remix.sh                                                                          # slice music_full.wav into every scene
python3 $K/tools/ww_burst.py $V
echo AFTER_VOICE_DONE
