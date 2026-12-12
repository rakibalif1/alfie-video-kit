#!/bin/bash
# WW2 final pass after render: ww2_finish.sh <1|2>. SRT + chapters -> loudness -14 -> re-encode (cfr, bt709, chapters, mov_text SRT) -> youtube check.
set -e
P=${1:?part 1|2}; V=/home/user/ww2p${P}video; K=/home/user/alfie-video-kit; R=$K/vendor/ffmpeg-skill/scripts; S=${SCR:-/tmp}
IN=$(ls $V/out/ww2_part${P}_simplified_3D_ghibli_threejs_chatterbox_full.mp4); FINAL=$V/out/ww2_part${P}_simplified_3D_ghibli_threejs_chatterbox_final.mp4
python3 $K/tools/make_srt.py $V $V/out/ww2_part${P}_english_captions_en.srt
python3 - $P <<'PY'
import json, sys
P = sys.argv[1]; V = f'/home/user/ww2p{P}video'; K = '/home/user/alfie-video-kit'
SC = json.load(open(V + '/scenes_i.json'))['SC']; T = json.load(open(f'{K}/projects/ww/ww2_p{P}_chapters.json'))
rows = []; seen = set()
for n, v in SC.items():
    k = n if n == 'outro' else n.split('_')[0]
    if k in T and k not in seen: seen.add(k); rows.append((v['t0'], k))
end = SC['outro']['t1']; meta = [';FFMETADATA1']; ch = []
for i, (t, k) in enumerate(rows):
    nx = rows[i + 1][0] if i + 1 < len(rows) else end
    meta += ['[CHAPTER]', 'TIMEBASE=1/1000', f'START={int(t*1000)}', f'END={int(nx*1000)-1}', f'title={T[k]}']; ch.append(f"{int(t//60):02d}:{int(t%60):02d} {T[k]}")
open(V + '/chapters.ffmeta', 'w').write('\n'.join(meta) + '\n'); open(f'{V}/out/ww2_part{P}_chapters.txt', 'w').write('\n'.join(ch) + '\n')
PY
python3 $R/loudness.py $IN -I -14 --tp -1.5 --sample-rate 48000 -o $S/ww2_p${P}_loud.mp4 --overwrite | tail -2
TITLE=$(python3 -c "import json;print(json.load(open('$K/projects/ww/ww2_p${P}_chapters.json')).get('_title','World War 2, Simplified: The War That Refused to End, Part $P'))")
ffmpeg -v error -y -i $S/ww2_p${P}_loud.mp4 -i $V/chapters.ffmeta -i $V/out/ww2_part${P}_english_captions_en.srt -map 0:v -map 0:a -map 2:0 -map_chapters 1 -vf "fps=24,scale=in_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 19 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -c:s mov_text -metadata:s:s:0 language=eng -metadata title="$TITLE" -movflags +faststart $FINAL
python3 $R/check.py $FINAL --platform youtube | tail -15
echo FINISH_DONE
