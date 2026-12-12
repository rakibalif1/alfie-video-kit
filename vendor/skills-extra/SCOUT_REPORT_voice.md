# Scout report: VOICE AND AUDIO (2026-12-01)

Weights licences read from the Hugging Face API (`license:` tag) on 2026-12-01. Code dates from `git log -1`. Nothing was pip-installed or run; no weights downloaded. "Tested" below means licence/README/size check only.

## Top 8 by usefulness

| # | Name | URL | What it does for us | Licence code / weights | Size | Last commit | Passes? | Pipeline use (2 lines) | Install |
|---|------|-----|--------------------|-----|------|-----|---------|------|------|
| 1 | Demucs v4.1 | github.com/adefossez/demucs | Stem separation (vocals/music/drums); strip vocals from found music, make instrumental beds | MIT / weights MIT per repo (HF tag empty; not independently verified) | ~80 MB htdemucs weights, 4 MB code | 2026-10-26 | YES | `demucs --two-stems=vocals in.mp3` to get no_vocals bed for under-voice music. CPU works (slow, ~1-2x realtime on 4 cores); M3 faster. | `pip install demucs` (pulls torch; not installed) |
| 2 | DeepFilterNet3 | github.com/Rikorose/DeepFilterNet | Denoise/enhance voice-over (esp. Chatterbox artefacts, laptop-mic recordings); real-time on CPU | MIT or Apache-2.0 (dual) / weights bundled in repo, same licence; ONNX 7.6 MB | 7.6 MB model | 2026-11-06 | YES | `deep-filter in.wav -o out/` on narration before mixing; fast Rust binary, no torch. | prebuilt `deep-filter` binary from GitHub releases, or `pip install deepfilternet` |
| 3 | ACE-Step 1.5 | github.com/ace-step/ACE-Step-1.5 ; HF ACE-Music/Ace-Step1.5 | Text-to-full-song music generation, instrumentals, with LoRA; makes original bed music | MIT / MIT (HF tag license:mit; 2B turbo DiT + 1.7B LM, ~10 GB total) | ~10 GB weights, 31 MB code | 2026-08-29 | YES for licence; NOT for this container (weights >2 GB, GPU) | Run on the M3 Pro (README lists MPS and a macOS portable package; DiT-only mode works in <=6 GB). Generate 60-90 s instrumental loops offline, keep in repo. CPU on cloud box: impractical. | `git clone ... && uv sync`; weights auto-download (10 GB, ask first) |
| 4 | Indic Parler-TTS | HF ai4bharat/indic-parler-tts ; github.com/huggingface/parler-tts | Hindi, Bengali, Urdu (plus Tamil, Telugu, Marathi, Nepali etc.), 69 named speakers, style prompts | Apache-2.0 / Apache-2.0 | 3.75 GB weights (2 GB+; list only) | code 2024-12 (HF model updated 2026-10) | YES licence; weights not fetched | Needed for Hindi/Urdu/Bangla channel spin-offs; Kokoro has Hindi only. Run on M3 (MPS) or cloud CPU slowly (~0.5x realtime guess, unmeasured). | `pip install git+https://github.com/huggingface/parler-tts.git` |
| 5 | Pocket TTS (Kyutai) | HF kyutai/pocket-tts | Small CPU-first English TTS with voice cloning, built for realtime on CPU | CC-BY-4.0 weights (attribution required, commercial OK); code MIT-style, not read | small (~100M params; repo storage figure is multi-file) | weights 2026-10-21 | PARTIAL: HF page is gated (login needed) so could not verify files/README; attribution must go in video description | Candidate third English voice; try on box once gated access exists. Unverified. | `pip install pocket-tts` (unverified name) |
| 6 | KittenTTS 2 | github.com/KittenML/KittenTTS | Tiny (4-25 MB) ONNX TTS, 8 languages for Pico variant, CPU-fast | Apache-2.0 / Apache-2.0 (kitten-tts-nano-0.2 tag apache-2.0; v2 repos not individually checked) | 4-80 MB | 2026-12-01 | YES (check each v2 model page before use) | Quick scratch voices and sfx-like "robot" characters; lower quality than Kokoro so only for characters. | `pip install kittentts` per README (not run) |
| 7 | espeak-ng + phonemizer + misaki | github.com/espeak-ng/espeak-ng ; hexgrad/misaki ; bootphon/phonemizer | Fix wrongly spoken names/places (see section below); Hindi/Urdu/Bangla G2P through espeak-ng | espeak-ng GPL-3.0 (run as tool only); phonemizer GPL-3.0 (tool only); misaki Apache-2.0 | 95 MB / 2 MB / 19 MB | 2026-11-19 / 2026-11-03 / 2025-08-10 (misaki is >12 months old by 2026-12-01 minus: borderline, 16 months) | YES as tools; misaki borderline on maintenance | Add a names lexicon (see below). Already pulled in by kokoro-onnx. | `apt install espeak-ng` |
| 8 | Free CC0 SFX (OpenGameArt) | opengameart.org | Ready CC0 UI clicks and fantasy/RPG effects | CC0 | 18 MB, vendored | n/a | YES | Drop-in pops, clicks, magic, doors under scenes. | vendored at `/home/user/alfie-video-kit/vendor/sfx_cc0_oga/` |

## Other candidates checked

| Name | URL | Verdict |
|---|---|---|
| Orpheus TTS 3B | canopylabs/orpheus-3b-0.1-ft (HF) / github canopyai/Orpheus-TTS | Weights Apache-2.0, code Apache-2.0 (commit 2025-12-05). 3B params, ~6.5 GB; emotional tags (laugh, sigh). GPU needed for sensible speed; llama.cpp GGUF quantised builds exist (not verified) and could run on M3. PASS licence, defer to M3. Hindi: canopylabs/3b-hi-ft-research_release is Apache tagged but named "research release" so treat as unclear. |
| Dia 1.6B / Dia2-2B | nari-labs/Dia-1.6B-0626, nari-labs/Dia2-2B | Apache-2.0 weights and code. Multi-speaker dialogue with nonverbals, English only. ~7.7 GB for Dia2. GPU/MPS; too heavy for CPU. PASS licence, M3 only. Useful for two-character dialogue episodes. |
| Piper | rhasspy/piper archived (last 2025-08); active fork OHF-Voice/piper1-gpl (2026-11-30) | Fork is GPL-3.0 (OK as standalone tool). rhasspy/piper-voices tag says MIT but each voice has its own MODEL_CARD/dataset licence (some CC-BY-NC or unclear). Must check per voice before use. Fast CPU; has hi_IN, bn? and ur? voices to verify. PASS with per-voice check. |
| StyleTTS2 | yl4579/StyleTTS2 | Code MIT, last commit 2024-03: fails maintenance rule. Pretrained LibriTTS weights MIT but reference-audio/phonemizer licence caveats. NO. |
| IndicF5 | HF ai4bharat/IndicF5 | MIT weights, 11 Indian languages including Hindi and Bengali, no Urdu. Gated on HF (login). 1.4 GB. Weights derive from F5-TTS whose base weights are CC-BY-NC; MIT tag may not be safe. NO until clarified. |
| F5-TTS | SWivid/F5-TTS | Weights CC-BY-NC-4.0. NO. |
| Kokoro v1.1-zh | hexgrad/Kokoro-82M-v1.1-zh | Apache-2.0, adds Chinese only. Not needed. Note: Kokoro v1.0 already has Hindi (hf_alpha, hf_beta, hm_omega, hm_psi) via espeak-ng; no Urdu/Bangla. |
| CosyVoice 2/3 | FunAudioLLM/CosyVoice, Fun-CosyVoice3-0.5B-2512 | Apache-2.0 code and weights, multilingual voice cloning incl. Chinese/EN/JP/KR. 0.5B, 11.7 GB repo (several variants). Heavy for CPU. Possible M3 use; no Hindi. |
| VibeVoice-1.5B | microsoft/VibeVoice | MIT code and weights. Long-form multi-speaker podcasts, English/Chinese. GPU. Microsoft had pulled and later restored it; repo carries a disclaimer. Defer. |
| Kyutai TTS 1.6B / 0.75B | kyutai/tts-1.6b-en_fr | CC-BY-4.0 weights (commercial OK with attribution), EN/FR, Apache/MIT code. GPU-oriented. Defer; Pocket TTS is the CPU option. |
| NeuTTS Air/Nano | neuphonic/neutts | NeuTTS Open License: free research, limited commercial, paid above a revenue threshold. Custom restrictive per brief. NO. |
| Supertonic | Supertone/supertonic | OpenRAIL licence (use restrictions); CPU ONNX, fast. Custom/restrictive: NO under brief. |
| Parler-TTS mini v1 | parler-tts/parler-tts-mini-v1 | Apache-2.0 but English, code last 2024-12; superseded by Kokoro/Chatterbox. NO. |
| Bark | suno/bark | MIT weights, 2023, slow, stale. NO. |
| MusicGen | facebook/musicgen-small | CC-BY-NC-4.0 weights. NO. |
| Stable Audio Open Small | stabilityai/stable-audio-open-small | Licence "other" (Stability Community licence; free under USD 1M revenue, registration, attribution). Custom restriction and gated: NO for now. |
| resemble-enhance | resemble-ai/resemble-enhance | MIT code and weights, but last commit 2024-12-03 (just over 12 months) and heavy torch/deepspeed install on CPU. Quality good for restoring poor audio. Borderline NO on maintenance; DeepFilterNet preferred. |
| SpeechBrain SepFormer WHAM16k enhancement | speechbrain/sepformer-wham16k-enhancement | Apache-2.0, 113 MB. Alternative denoiser; trained on WHAM noise, slower than DeepFilterNet. Backup. |
| Seed-VC (voice conversion) | Plachtaa/seed-vc | Zero-shot voice conversion, code GPL-3.0 (OK as standalone tool), last commit 2025-04-20 (too old). Weights licence could not be verified (HF API gave nothing). NO. |
| RVC alternatives | not found | RVC itself: MIT code, but voice models come with unclear dataset licences, and a clean "safe" pretrained set was not verified. Honest finding: no maintained, commercial-safe voice-conversion option confirmed. Practical alternative: use Chatterbox/Kokoro voices for characters and pitch/formant shift with FFmpeg (`rubberband`, `asetrate`) or `sox` for monster/robot variants. |
| Music-Source-Separation-Training | ZFTurbo/Music-Source-Separation-Training | MIT code, 2026-12-01 active, many separation models; each community checkpoint has its own licence. Advanced alternative to Demucs. Per-model check needed. |
| UVR (ultimatevocalremovergui) | Anjok07/ultimatevocalremovergui | MIT code but GUI, model licences mixed (many community). NO for headless pipeline. |
| sherpa-onnx | csukuangfj/sherpa-onnx | Apache-2.0, commit 2026-12-01. ONNX runtime for many TTS (Piper/VITS, Kokoro, Matcha), ASR, VAD, speaker diarisation, enhancement (GTCRN), with Python/C++ bindings, no torch. Good single runtime for CPU. Models have own licences. PASS as runtime. |

## Loudness and mastering (from knowledge, not tested)

- FFmpeg `loudnorm` two-pass (already in ffmpeg-skill): target -14 LUFS, TP -1.5 for YouTube. Keep using.
- `pyloudnorm` (MIT) for measuring BS.1770 loudness in Python; `ffmpeg-normalize` (MIT) wraps two-pass loudnorm for batches. Both small pip installs; not tested here.
- Voice chain (FFmpeg only): `highpass=f=80, afftdn or DeepFilterNet, acompressor, equalizer, loudnorm`. Music ducking: `sidechaincompress`.
- Matchering (GPL-3.0, standalone tool) can match music EQ to a reference; not verified.

## Sound and music libraries

| Source | Licence | Notes |
|---|---|---|
| OpenGameArt packs (downloaded) | CC0 per page | RPG Sound Pack 12 MB + UI SFX Set 1.4 MB, vendored with SOURCES.md. Check each OGA item's own licence before using more; some are CC-BY or GPL. |
| Kenney.nl audio packs | CC0 | Site returned 403 from this container, so nothing downloaded. Download on a normal machine. |
| Freesound | Per-file: CC0 / CC-BY / CC-BY-NC | Filter CC0 only; needs account for download (API key), so skipped. |
| Sonniss GDC game audio bundles | Royalty-free custom licence, commercial OK | Multi-GB per year. Not downloaded; ask first. |
| Pixabay audio | Pixabay Content licence (not CC0, some Content ID registration risk) | 403 here; not verified. |
| Incompetech (Kevin MacLeod) | CC-BY 4.0 | Attribution required; unreachable from here. |
| GitHub "CC0 SFX" repos (soundza/soundkit, ignition-bench/sound-library, Reodelbasalan/adbertiser-sfx, lotsofsounds) | Claim CC0/MIT | NOT vendored: provenance unverified (repackagers; mixed licences possible). Do not use without checking original source. |

## Fixing wrongly spoken names (G2P)

1. Kokoro (kokoro-onnx / misaki): inline phoneme override in text, `[Dhruv](/dɹˈuv/)`, using misaki IPA symbols. Zero new tools.
2. misaki: pass a custom lexicon (`G2P` gold/silver dict entries) for repeat names (Aberdeen, Leicester, Worcester, Gloucester, Reading, Edinburgh, Thames). Build `names.json` once and reuse.
3. Chatterbox: spell phonetically in the text ("Wuster" for Worcester); it has no phoneme input.
4. espeak-ng (GPL-3.0, tool only): add entries to a custom `en_list` or use `espeak-ng -x --ipa "Gloucester"` to check/produce IPA, then feed to Kokoro override. Hindi/Urdu/Bengali dictionaries (`hi_`, `ur_`, `bn_`) exist in dictsource.
5. phonemizer (GPL-3.0, tool only): Python wrapper around espeak-ng, useful to batch-generate IPA for a names list.
Suggestion: keep a `pronunciations.json` mapping name to IPA, applied by a pre-processing step in the TTS script.

## Not verified / caveats

- No installs or inference run; speed and quality statements on CPU are from READMEs or estimates.
- Pocket TTS and IndicF5 HF pages are gated; code licences for Pocket TTS and Demucs weights not independently confirmed.
- Piper per-voice licences not checked; "hi/bn/ur" voice existence unverified.
- misaki last commit 2025-08-10 (about 16 months): fails the 12-month rule strictly, but it is a dependency already in use.
- ACE-Step 1.5 training-data provenance not examined beyond the MIT tag; check their README disclaimer before monetising.

## Vendored

- `/home/user/alfie-video-kit/vendor/sfx_cc0_oga/` (18 MB, CC0 SFX, SOURCES.md included). No code folders were vendored (all code candidates need pip/weights).
