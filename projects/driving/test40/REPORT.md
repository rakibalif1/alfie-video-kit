# test40 report (Dec 13 2026)
Files: test40.mp4 (1920x1080 30fps, 46.6 s, voice only, no music), sheet.jpg (1 fps timecoded, 6x8 = 48 tiles so it covers all 47 s), CREDITS.txt, build.py (generates index.html), words.json (whisper word times), asr_diff.json.
Voice: Chatterbox, Isabella ref, atempo 1.15. ASR diffs are only spelling (licence/license, twelve/12): no mis-hearings. Voice not listened to by me.
Checked on 1-fps sheet + exact snapshots: 26 shots, none over 3 s, cuts on word times, palette used, bottom 130 px empty, badge top-left, tracker top-right (340x58) from "three groups".

## Weak spots
1. Passport stamp is a THAI entry stamp (1988), not UK. No CC/PD UK stamp found. Labelled "ENTRY STAMP" only. Reused on "became a resident" (weak match).
2. India/Pakistan/Bangladesh/Nigeria licences: no CC/PD photo exists, so generic "SAMPLE LICENCE" cards sit on flag photos. Nigeria flag crop is odd (cloth close-up).
3. "Licence in your bag" shows the generic card, no bag.
4. Crash photo (Hull, fire engines + cars) shows a road incident scene, not visibly damaged cars; "insurance" has no document photo (none CC/PD found).
5. "A road with car on the left" = London taxi at a LOOK LEFT road marking; fine but not a wide road.
6. Entrance frames: ~0.15-0.3 s at each cut are sparse while ransom letters pop in (fewer if sampled mid-shot). Blocks appear at 40% opacity first.
7. "under 67 / became a resident" are type cards with a reused stamp, no literal picture.
8. UK licence photo is 326 px wide (CC BY-SA 3.0, DVLA): soft when large. EU/EEA licences (DE, NO, AT) are real PD specimens.
9. GB/NI map is built from Natural Earth (public domain) by mkmap.mjs, NI grey; Wales label drifts out of the zoom crop at the end of the 25-27 s shot.
10. Length 46.6 s (verbatim lines run longer than 40 s). No music bed, no sfx. Cutting 1.15x audio on whisper word times; whisper may be +-0.1 s.
11. GSAP loaded from CDN at render time (owner allowed). check lists many intended overlaps (text on photos).
