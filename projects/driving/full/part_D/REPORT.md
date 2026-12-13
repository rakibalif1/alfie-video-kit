# Part D report (MISTAKES + TODAY AND RECAP), global 238.62-315.23 s, 76.61 s, silent 1920x1080 30fps -> part_D.mp4
Built by build.py (body.py = shots, anchored on audio/words.json). 44 shots, all <=3.0 s (checked by build), cuts on word times. Sheets: sheet_1..3.jpg (1 fps, 6x6, local s + global s). fix.jpg = re-check of fixes.
Checked on sheets vs fixes 1-6: picture on screen from frame 1 (yes); badge full text readable (yes); bottom 130 px free (yes); tracker labels MISTAKES THAT COST YOU -> TODAY AND RECAP, dots highlight blue/green/red during the recap (yes). Disclaimer = full navy cards, white text, split into 3 cards (CHECK GOV.UK / for your own case / General information, not legal advice). Subscribe button + CSS "DESI THINKERS UK" logo (not an official logo).
## Weak spots (honest)
1. FIXED (task 14): 2007 calendar photos replaced by calendars coded in PIL (part_D/make_assets.py, brand palette): assets/cal_dec2026.png (Dec 2026, last row 28-31 highlighted), cal_5years.png (2026-2030 bars), cal_12months.png (12 month tiles). 5-year/12-month images are symbolic, not real calendars.
2. FIXED: generic banknote drawing replaced by coded receipt assets/receipt.png (Theory test £23, Practical test £62 = GOV.UK weekday fees as I know them, plus "check current fees on GOV.UK"; fees NOT re-verified this session). No modern UK banknote photo exists as CC/PD.
3. FIXED: dashboard = PD photo File:Gfp-kia-optima-steering-wheel.jpg (Yinan Chen, Public Domain; credit in full/CREDITS.txt; a Kia steering wheel/cockpit, not UK-specific).
4. "Letting someone book" = phone-in-hand photo with red cross; "visitor" = Heathrow arrivals; theory/practical = test-centre BUILDINGS, no person at a screen.
5. Disclaimer cards are text only (no photo) by design; first one has a small GOV.UK screenshot (OGL credit shown).
6. Logo scale in subscribe card smaller than intended (cosmetic). Voice not listened to; ASR clean for D lines.
7. Audio: line 47 (disclaimer) was re-rolled (see audio/REPORT.md); words.json changed slightly vs v0.

Re-rendered after task 14: 76.63 s (same 44 shots, same timings), sheets sheet_1..3.jpg regenerated, fix.jpg = 7 changed shots. Checked on stills only.
