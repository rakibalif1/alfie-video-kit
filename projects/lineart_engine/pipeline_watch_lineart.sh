#!/bin/bash
# pipeline_watch_lineart.sh <video_dir> <final.mp4>
# ONE watcher for a whole video. Every 60 s it looks at which stage is next and (re)starts it if it is not running:
#   voice (Chatterbox, resumable) -> timing (whisper + Rhubarb) -> build (pages + audio plan) -> audio mix -> render (chunked, resumable) -> FINAL.
# A stage that is "running" but has not touched its log for STALL minutes is killed and restarted. Prints one event line per change.
V=$(cd "$1" && pwd); F=$2; E=$(cd "$(dirname "$0")" && pwd); K=$E/../..; STALL=${STALL:-12}; last=""
CB=${CBPY:-$HOME/.alfie/cbvenv/bin/python}; WH=${WHPY:-/home/user/illus2-job/venv/bin/python}
say(){ [ "$1" != "$last" ] && { echo "$1"; last="$1"; }; }
newer(){ [ ! -e "$2" ] || [ "$1" -nt "$2" ]; }                       # newer A B: A newer than B (or B missing)
stalled(){ [ -n "$(find "$1" -mmin +$STALL 2>/dev/null)" ]; }        # log untouched for STALL minutes
start(){ # name logfile pattern command...
  local n=$1 lg=$2 pat=$3; shift 3
  if pgrep -f "$pat" >/dev/null; then
    local sf=${STALLFILE:-$lg}; if [ -e "$sf" ] && stalled "$sf"; then pkill -f "$pat"; sleep 2; say "$n: STALLED, killed ($(date +%H:%M))"; else say "$n: running $(tail -n 1 "$lg" 2>/dev/null | cut -c1-50)"; return; fi
  fi
  (cd $V && setsid nohup bash -c "$*" > "$lg" 2>&1 < /dev/null &); say "$n: (re)started $(date +%H:%M)"; }
while true; do
  if grep -q "FINAL $F" $V/render_la_progress.txt 2>/dev/null && [ -s $V/out/$F ]; then say "DONE: $V/out/$F $(date +%H:%M)"; sleep 300; continue; fi
  if [ ! -s $V/audio/lines.json ] || newer $V/episode.json $V/audio/lines.json; then
    start voice $V/voice.log "chatterbox_voice.py" "$CB $K/tools/chatterbox_voice.py"
  elif [ ! -s $V/words.json ] || [ ! -s $V/lip.json ] || newer $V/audio/lines.json $V/words.json; then
    start timing $V/timing.log "lineart_engine/timing.py $V" "$WH $E/timing.py $V"
  elif [ ! -s $V/segs_la/manifest.json ] || newer $V/words.json $V/segs_la/manifest.json || newer $V/lip.json $V/segs_la/manifest.json || newer $V/episode.json $V/segs_la/manifest.json || [ -n "$(find $V/specs -newer $V/segs_la/manifest.json -name '*.json' 2>/dev/null)" ]; then
    start build $V/build.log "build_lineart.py $V" "$E/engine/build_engine.sh && python3 $E/build_lineart.py $V"
  elif [ ! -s $V/audio/mix.wav ] || newer $V/segs_la/audio_plan.json $V/audio/mix.wav; then
    start audio $V/audio.log "audio_lineart.py $V" "python3 $E/audio_lineart.py $V"
  else
    STALLFILE=$(ls -t $V/segs_la/*/render.log 2>/dev/null | head -1); STALLFILE=${STALLFILE:-$V/render_la.log}
    start render $V/render_la.log "render_lineart_one.sh $V" "PAR=${PAR:-3} $E/render_lineart_one.sh $V $F"
    prog=$(grep -c done $V/render_la_progress.txt 2>/dev/null); say "render: $(tail -n 1 $V/segs_la/*/render.log 2>/dev/null | grep frame | tail -n 1 | cut -c1-40) scenes done: ${prog:-0}"
  fi
  sleep 60
done
