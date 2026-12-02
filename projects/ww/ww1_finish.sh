#!/bin/bash
# WW1 final pass (after render): SRT + chapters from current timings -> loudness -14 (2-pass) -> re-encode (cfr, bt601->bt709, chapters, mov_text SRT) -> youtube check.
set -e
V=/home/user/ww1video; K=/home/user/alfie-video-kit; R=$K/vendor/ffmpeg-skill/scripts; S=${SCR:-/tmp}; IN=$V/out/ww1_v2_full_render.mp4; FINAL=$V/out/ww1_simplified_3D_ghibli_threejs_chatterbox_v2.mp4
python3 $K/tools/make_srt.py $V $V/out/ww1_v2_english_captions_en.srt
python3 - <<'PY'
import json
V='/home/user/ww1video'; SC=json.load(open(V+'/scenes_i.json'))['SC']
T={'hook':'A red road in West Africa, 1914','empires':'Why the whole world went to war','spark':'Sarajevo to Britain: five countries in a week','stuck':'The race that got stuck','india':"Jaswant's village in Punjab",'india_quay':'Indian soldiers land in Marseille','khudadad':'Khudadad Khan holds the gun','letters':'Letters from a palace in Brighton','world':'The war reaches Asia, Turkey and Iraq','boats':'Mimi and Toutou: two boats, one huge lake','carriers':'Kamau and the people who carried the war','turning':'Two things change the war in 1917','turning_quay':'America joins, Russia leaves','eleven':'The last morning, and the silence at 11','kept':'The army nobody told: Abercorn','taranto':'Samuel and the pay row at Taranto','cost':'What it cost and what it changed','payoff':'Back to the road: "We were there"'}
rows=[(SC[n]['t0'],n) for n in SC if n in T]; end=SC['outro']['t1']; meta=[';FFMETADATA1']; ch=[]
for i,(t,n) in enumerate(rows):
    nx=rows[i+1][0] if i+1<len(rows) else end
    meta+=['[CHAPTER]','TIMEBASE=1/1000',f'START={int(t*1000)}',f'END={int(nx*1000)-1}',f'title={T[n]}']; ch.append(f"{int(t//60):02d}:{int(t%60):02d} {T[n]}")
open(V+'/chapters.ffmeta','w').write('\n'.join(meta)+'\n'); open(V+'/out/ww1_v2_chapters.txt','w').write('\n'.join(ch)+'\n')
PY
python3 $R/loudness.py $IN -I -14 --tp -1.5 --sample-rate 48000 -o $S/ww1_v2_loud.mp4 --overwrite | tail -2
ffmpeg -v error -y -i $S/ww1_v2_loud.mp4 -i $V/chapters.ffmeta -i $V/out/ww1_v2_english_captions_en.srt -map 0:v -map 0:a -map 2:0 -map_chapters 1 -vf "fps=24,scale=in_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 19 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -c:s mov_text -metadata:s:s:0 language=eng -metadata title="World War 1, Simplified: The First Shots Weren't Fired in Europe" -movflags +faststart $FINAL
python3 $R/check.py $FINAL --platform youtube | tail -15
echo FINISH_DONE
