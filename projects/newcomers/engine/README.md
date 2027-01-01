# "Living paintings" look (UK history film, Dec 25 2026)
Real photos and paintings move like a slow camera with depth (WebGL2), burn into each other, and a relief globe draws the journeys. One storyteller voice.
1. `script.md` -> `episode.json` -> `voice.sh` (Chatterbox) -> `atempo` copy `vo.wav` + `v16.raw` -> `asr.py` (word times) -> `timing.py SP=1.05`.
2. Pictures: list `key = Commons file name`, `studio_kit/tools/wiki_get.py`; then `prep.py` (crop), `depth2.py` (depth), `meta.py` (credits), `hold.py` (what is still missing: must be 0 before a render).
3. `page/shots.js` = shot list: `[line, word, {i:picture, c:[x,y,zoom -> x,y,zoom]}]`. Word matching ignores capitals: "The" finds the first "the", so write `The/3` or a rarer word. `cues.cjs` lists too short and too long shots, `lab.cjs` lists label times, `still.cjs OUT 0:90 shots` makes stills.
4. `sound.py` (own music), `render.sh pic 0 LENGTH`, `finish.sh`, `pack.sh`.
Not in the repo: `page/earth.jpg` = Natural Earth NE1_50M_SR_W (public domain), cut to longitude -130..130, latitude 90..-60.
