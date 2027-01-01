# MAP_CD: assets for SURPRISE LIST, IF YOU MUST RETEST, MISTAKES, TODAY AND RECAP
Files are in full/assets/. Credits are appended to full/CREDITS.txt (section "task 02"). All photos CC0 / CC BY / CC BY-SA / PD via photos.mjs (1800 px wide). GOV.UK shots are real Playwright screenshots (Dec 13 2026), cropped to content (x 120-1160, no footer), 1040 px wide. Credit line for them: "Contains public sector information licensed under the Open Government Licence v3.0".

## GOV.UK screenshots (real pages, never edited)
- gov_list.png (1040x1186): REAL designated-countries list ("Exchange a non-GB driving licence", question 3). Use for the SURPRISE LIST page shots and the "highlight bar" (highlight the text block at y 255-380, UAE is at the end of line 6). This is the page that holds the list; /driving-nongb-licence itself is only a start page.
- gov_nongb.png (1040x813): /driving-nongb-licence start page (title + "Start now"). Use as the first "GOV.UK page" shot only.
- gov_provisional.png (1040x2107): /apply-first-provisional-driving-licence. Scroll/pan for step 1 (fees, 185 days section lower down).
- gov_booktest.png (1040x2718): /book-driving-test. Pan for step 4.
VERIFIED on the live list (Dec 13): Andorra, Australia, Barbados, British Virgin Islands, Canada, Cayman Islands, Falkland Islands, Faroe Islands, Gibraltar, Hong Kong, Japan, Monaco, New Zealand, Republic of Korea, Republic of Moldova, Republic of North Macedonia, Singapore, South Africa, Switzerland, Taiwan, Ukraine, United Arab Emirates, Zimbabwe. Script's 13 + "a few more" + UAE is consistent. The card-flag country run should not claim these 13 are the whole list (script already says "a few more").
NOT yet checked: fees (£34/£43/£62/£75), 185 days, DVSA 2026 rules text; read them off gov_provisional.png / gov_booktest.png before voicing (task 00 may already have).

## THE SURPRISE LIST
| V line | File | Notes |
|---|---|---|
| GOV.UK "Driving in GB on non-GB licence" list highlighted | gov_list.png (also gov_nongb.png) | see above |
| Sydney Opera House | sky_au.jpg | night, CC BY-SA 3.0 |
| Toronto skyline | sky_ca.jpg | CC BY-SA 4.0 |
| Tokyo crossing | sky_jp.jpg | Shibuya, CC0 |
| Singapore skyline | sky_sg.jpg | CC BY-SA 3.0 |
| Table Mountain | sky_za.jpg | cloud "tablecloth", CC BY-SA 4.0 |
| Zurich | sky_ch.jpg | CC BY-SA 4.0 |
| Taipei 101 | sky_tw.jpg | CC BY-SA 3.0 |
| Kyiv | sky_ua.jpg | skyline, CC BY-SA 2.0 |
| Harare | sky_zw.jpg | skyline over dry grass; weak but real. Alt: sky_zw_c.jpg (Eastgate Centre, Harare) |
| Hong Kong harbour | sky_hk.jpg | night, CC0 |
| Andorra (list has it first) | sky_ad.jpg | Andorra la Vella, portrait-ish 4:3 |
| New Zealand | sky_nz.jpg | Auckland, CC0 |
| Barbados | sky_bb.jpg (aerial Bridgetown, portrait, CC0) / sky_bb2.jpg (beach, CC BY 2.0) | |
| Dubai skyline, Burj Khalifa | dubai_burj.jpg (clear, CC BY-SA 4.0) / dubai_sky.jpg (hazy, CC BY 2.0) | use dubai_burj first |
| South Asian workers in Dubai | dubai_workers.jpg (men in blue overalls walking by the Marina, CC BY 2.0) / dubai_workers2.jpg (workers resting on a tower platform, CC BY-SA 3.0) | the photos show South Asian-looking workers but captions do not name nationality: do not caption it as "Indian" |
| Dubai licence card | NONE (no CC/PD photo). Use the test's generic "SAMPLE LICENCE" card with "UAE" text | fix 5 |
| UAE licence -> British licence arrow "NO TEST" | generic card + lic_uk.jpg from test40/assets/img (UK full licence, DVLA) | |
| Document close-up, magnifier on "date of issue" | lic_uk.jpg (test40) or lic_prov_uk.jpg here | magnifier is a CSS overlay |
| Return to colour map, red flags with cross | test40 flag_in / flag_pk / flag_bd / flag_ng + map | already in test40 |

## IF YOU MUST RETEST
| V line | File | Notes |
|---|---|---|
| GB provisional licence application page (OGL crop) | gov_provisional.png | |
| paper D1 form with envelope | NONE (no CC/PD D1 photo exists). Use a drawn card "D1 FORM" + the gov_provisional.png, or lic_prov_uk.jpg | do not fake an official form |
| provisional licence | lic_prov_uk.jpg (DVLA sample, only 326x204: use at card size, max ~600 px wide) | |
| person at touchscreen theory-test computer | NONE found. Best literal: theory_bodmin.jpg (a "Driving Test Theory Centre" building, Bodmin, CC BY-SA 4.0), theory_oxford.jpg (Theory Test Centre, Oxford, CC BY-SA 2.0). Add the "THEORY" kinetic type. phone.jpg (hand on phone app) could be used for "practice on the app" only if the voice says so | weak spot: no one at a screen |
| driving-test car with L plates + examiner clipboard | lplate_car.jpg (VW Polo with two L plates, driving school, portrait, CC0) and lplate_car2.jpg (red smart car with L plate, portrait, CC0). No examiner/clipboard photo exists | weak spot: no clipboard |
| driving test centre | testcentre.jpg (Driving Test Centre building, CC BY-SA 2.0, only 1024 px) | |
| D V S A booking page on a laptop, "2026 CHANGES" stamp | gov_booktest.png (real page) + CSS stamp | better than a laptop photo |
| phone showing gov.uk address bar | phone.jpg is a phone with an app, not an address bar. Use gov_booktest.png inside a CSS phone frame instead | |
| calendar with test dates pencilled in | calendar2.jpg (Sept-Nov 2007 wall calendar, 24 Oct circled in red, CC "Public domain"). Old year 2007 visible: crop to the Oct row or cover the year with a CSS label | |

## MISTAKES
| V line | File | Notes |
|---|---|---|
| four warning triangles over a car dashboard | NONE usable (a vintage steering wheel was rejected as not literal). Use lplate_car2.jpg or test40 lookleft.jpg as backdrop with CSS triangles | |
| passport stamp, FIRST crossed out, LAST circled | stamp.jpg (task 01 / test40 img) | |
| calendar, final week circled, theory + practical icons | calendar2.jpg | |
| 5-year bar, licence fading | lic_uk.jpg (test40) or sky_jp.jpg + CSS bar | |
| phone with booking app, hand taking it, red cross | phone.jpg (hand holding phone with app, CC0): literal | |

## TODAY AND RECAP
| V line | File | Notes |
|---|---|---|
| checklist, three ticks, phone with calendar reminder | checklist.png (CC0 Pixabay questionnaire with ticks, 2078 KB, may look like a form: or use CSS ticks) + phone.jpg | |
| blue block + EU licence photo | test40 lic_de / lic_at / lic_no | |
| green block + Japan and UAE licence photos | no licence photos for either: use sky_jp.jpg + dubai_burj.jpg as photo, generic SAMPLE card for the licence | |
| red block + Indian, Pakistani, Nigerian licences | test40 flag photos + generic SAMPLE cards | |
| passport stamp -> insurance certificate | task 01 assets (stamp + insurance photo) | |
| disclaimer card | no photo, CSS white on navy | |

## Gaps for the director to decide
1. No CC/PD photo of a person taking the theory test, a driving examiner, a D1 paper form, or any UAE/Indian/Pakistani/Nigerian driving licence card: use generic cards and the real GOV.UK screenshots.
2. sky_zw.jpg and lic_prov_uk.jpg (326 px) are low quality.
3. All images were checked on one contact sheet at thumbnail size only, not frame by frame.
