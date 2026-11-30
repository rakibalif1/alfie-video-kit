# TTS A/B test, CPU only (4 cores, no GPU)

Text: narrator (British, ~25 s script) and excited line. All clips are 44.1 kHz mono wav, loudnormed to -16 LUFS (measured -16.0 to -16.2 afterwards). Files are in /home/user/voicetest/out/.
I cannot judge how natural these sound. These are only numbers. Listen to `out/ALL_compare.wav` (list in `out/ALL_compare_list.txt`) to judge.

| # | Engine | Weights licence (source) | Install OK | Narrator: synth s / audio s / RTF | Excited: synth s / audio s / RTF | ASR word errors (narr / excited) | Files |
|---|---|---|---|---|---|---|---|
| 1 | Kokoro v1.0 ONNX (baseline), bf_isabella / am_puck | Apache-2.0 (https://huggingface.co/api/models/hexgrad/Kokoro-82M) | existing install | 5.34 / 17.7 / 0.30 | 0.94 / 3.6 / 0.26 | 0 of 56 / 0 of 12 | kokoro_narrator.wav, kokoro_excited.wav |
| 2 | Chatterbox (Resemble AI), default voice, exaggeration 0.5 narr / 0.9 excited | MIT (https://huggingface.co/ResembleAI/chatterbox) | yes (needed `setuptools<81` for the perth watermarker) | 75.8 / 15.3 / 4.96 | 16.2 / 3.2 / 5.05 | 0 / 0 | chatterbox_narrator.wav, chatterbox_excited.wav |
| 3 | VoxCPM2 (OpenBMB), voice design prompts, cfg 2.0, 10 timesteps | Apache-2.0 (https://huggingface.co/openbmb/VoxCPM2) | yes | 66.4 / 18.1 / 3.67 | 20.0 / 5.4 / 3.67 | 0 / 0 | voxcpm2_narrator.wav, voxcpm2_excited.wav |
| 4 | KittenTTS mini 0.8, voices Luna / Leo | Apache-2.0 (https://huggingface.co/KittenML/kitten-tts-mini-0.8) | yes (needs Python 3.12, not 3.13) | 4.23 / 19.8 / 0.21 | 1.03 / 5.8 / 0.18 | 2 / 2 | kitten_narrator.wav, kitten_excited.wav |
| 5 | CosyVoice 3 (Fun-CosyVoice3-0.5B-2512, Apache-2.0 per card) | Apache-2.0 (https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512) | NOT TRIED | - | - | - | - |

Nothing was skipped for a non-commercial licence. CosyVoice 3 was not tried because it has no built-in voice (it needs a reference clip, so cloning from a Kokoro clip would not be a fair test) and a heavy dependency stack. dots.tts was not tried either.

## Notes
- ASR: faster-whisper small.en, float32 16 kHz array, word-level edit distance after lowercasing and stripping punctuation. "2,000", "£2,000", "2000" and "30 days" are counted as correct. The remaining Kitten errors are "let us" for "let's" in the narrator and a dropped or garbled "Not me?" plus "that s" in the excited clip. ASR is only an intelligibility check, not a naturalness score.
- Chatterbox: default voice, optional voice cloning from a reference clip, emotion via a single `exaggeration` knob (and `cfg_weight`). It is 4.96x slower than real time on CPU. Peak RAM was about 7.2 GB. About 6.0 GB venv plus about 3 GB of weights (the venv pulls CUDA torch). Narrator audio is 15.3 s (faster pace than the others). Output carries a Perth implicit watermark by default.
- VoxCPM2: voice design from a text description, written as `(description)text`. It also does cloning. Emotion and style come from the description (there is no numeric knob). RTF is 3.7 on CPU. Peak RAM was about 12.1 GB (RSS after the first clip), so it is tight on a 15 GB box. It took 45 s to load. About 6.6 GB venv plus 4.7 GB of weights. I used one description per clip, so the narrator voice and the young man's voice are different voices by design.
- KittenTTS mini 0.8: preset voices only (Bella, Jasper, Luna, Bruno, Rosie, Hugo, Kiki, Leo), no emotion control and no cloning. Fastest of the new engines (RTF about 0.2). Peak RAM about 1.2 GB. Model about 78 MB, but the venv was 5.7 GB (pulled torch). I chose Luna and Leo from the voice names alone, not by listening, and did not check whether either has a British accent.
- Kokoro: preset voices, no emotion control (the drama_voice.py pipeline fakes it with speed and pitch). Model files are 338 MB in /tmp/alfie-test/models. RAM not measured.
- Settings were not tuned (single run per clip, no seeds fixed for the sampled models), so repeat runs will differ, especially for Chatterbox and VoxCPM2.
- Disk: the venvs and model caches for Chatterbox, VoxCPM2 and Kitten were deleted after use to stay within budget. Re-running needs reinstall (scripts: cb_run.py, vox_run.py, kit_run.py, kokoro_run.py in this folder; post.py, asr.py, cmp_run.py for processing). Raw outputs are in work/.
