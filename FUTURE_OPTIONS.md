# Future options (owner said: keep these; bring them up if the owner ever talks about Bangla, Hindi, Urdu or music generation)

## Bangla / Hindi / Urdu versions of videos (NOT needed now)
- Translate scripts: AI4Bharat IndicTrans2 (MIT, github.com/AI4Bharat/IndicTrans2). Model `ai4bharat/indictrans2-en-indic-dist-200M` is ~0.8 GB; last repo commit Oct 2025. Machine translation needs a native-speaker review before publishing.
- Voices: Indic Parler-TTS (Apache-2.0 claimed, model is gated on Hugging Face, ~3.75 GB, Hindi/Bengali/Urdu): verify the licence on the model card first. Alternative: Chatterbox multilingual (check supported languages). Kokoro has Hindi but no Bangla; Meta MMS-TTS Bengali works on CPU but is NON-commercial.
- Rejected for commercial use: NLLB translation weights (CC-BY-NC), F5-TTS weights (CC-BY-NC), MusicGen weights (CC-BY-NC).
- Needs owner approval before any download over 2 GB.

## Music generation (owner said NOT needed now)
- ACE-Step 1.5 (MIT weights, ~10 GB) is the safe option; run it on the owner's MacBook M3 Pro (Apple Silicon) via Remote Control, not on the cloud CPU box. Current music = our own synth (tools/popmusic.py).

## Other held-back items
- AutoClip (artbyjazi/autoclip, MIT): local Shorts finder (yt-dlp + faster-whisper + Ollama); needs Python 3.11/3.12.
- DeepFilterNet (speech denoise, 7.6 MB): only if a recording is noisy.
- Open Peeps / Humaaans / Quaternius / Kenney art: owner can download by hand on the MacBook.
