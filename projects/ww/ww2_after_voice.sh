#!/bin/bash
# WW2 after-voice pipeline (ww1_after_voice.sh generalised). Usage: ww2_after_voice.sh /home/user/ww2p1video   (or ww2p2video)
# Needs audio/vo.wav + audio/lines.json from chatterbox_voice.py. Safe to re-run. DRY=1 = only write/validate the audio plan files from an existing scenes_i.json (no ASR/prep/build/mix).
set -eo pipefail
V=${1:?usage: ww2_after_voice.sh <video dir>}; V=$(readlink -f "$V"); K=/home/user/alfie-video-kit; PYK=/tmp/alfie-test/venv/bin/python; J=/home/user/ww2-job
export WWV=$V MUS=${MUS:-0.2}; mkdir -p $V/assets; cd $V
case "$V" in *p1video*) PART=1;; *p2video*) PART=2;; *) PART=;; esac
if [ -z "$DRY" ]; then
  [ -n "$PART" ] && [ -f $J/gen_specs_part$PART.py ] && { python3 $J/gen_specs_part$PART.py | tail -1; python3 $J/check_specs_part$PART.py | tail -3; }   # specs + validation (real timings once audio/lines.json exists)
  ~/.alfie/asrvenv/bin/python $K/tools/asr_check.py $V > asr.log 2>&1 || true            # -> asr_diff.json (list real mispronunciations)
  python3 /home/user/vid3/prep.py $V > prep3.log 2>&1                                     # timing, Rhubarb lip-sync, scenes_i.json, assets/vo.wav
fi
[ -n "$PART" ] && python3 $K/projects/ww/mk_ww2_audio_plans.py $PART $V                   # moods_ww.json, amb_cues.json, sfx_scenes.json, burst_ww.json (edit the tables there, not the JSON)
$PYK $K/tools/ambience.py scenes_i.json assets/amb_nature.wav amb_cues.json | tail -1     # per-scene nature bed (jungle birds/insects, wind, rain, drone)
$PYK $K/tools/ww_bgm.py cues                                                              # moods_bgm.json + sfx_ww.json (waves/gulls/bells/typewriter/map whoosh) from the real scene times
if [ -n "$DRY" ]; then python3 $K/tools/ww_burst.py $V; echo DRY_PLAN_OK; exit 0; fi
$PYK $K/tools/ww_mix.py --regen | tail -4                                                 # bgm + sfx + burst plan + sidechain mix -> assets/music_full.wav
python3 /home/user/vid3/build_3d.py $V | tail -1                                          # segs3d/<scene>/index.html
python3 - <<PY
import json, subprocess                                                                   # re-slice music_full.wav into every scene (build_3d copies music without ambience)
V = '$V'
for m in json.load(open(V + '/segs3d/manifest.json')):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m['t0']), '-t', str(m['dur']), '-i', V + '/assets/music_full.wav', '-c:a', 'pcm_s16le', f"{V}/segs3d/{m['scene']}/assets/music.wav"], check=True)
print('remixed')
PY
python3 $K/tools/ww_burst.py $V
echo AFTER_VOICE_DONE
