# Task 6: indian_village, harbour, field_hospital
File: /home/user/vid3/src/ww/env_india_harbour_hospital.js. Sets: indian_village, harbour (window.SPVAR='atlantic' variant: grey sky/sea, pennant string, dog in sailor hat), field_hospital (indoor, registered in ENVX_IN).
Gags: buffalo_garland, child_sweet_quay, cook_vs_gull, nurse_tea_trolley, turban_lesson, gulls_pier (gulls_pier targets field_hospital windows at x=+-8.5).
Tests: review/h_<set>/snap_4.jpg (medium shots only, auto camera). All three load, READY true, no console errors. Gags were NOT rendered or inspected.
Weaknesses: wide shots of all three sets not inspected (harbour ship, crane, deck soldiers, chandelier, dome, beds with patients unseen); arm-raise direction for waving/writing poses (ihhWave, scribe) guessed from walkPose axes, unverified; patients lying in beds use a rotated folk, may look wrong; sitting scribe pose guessed; atlantic variant never rendered; mud houses are house3 with flat roofs; mustard field is texture + sprites; no gore, no flags (plain pennants only).
Task 2 note: mapdata_ww.js no longer throws 'MD.c undefined' (MAPDATA read lazily inside buildMap; verified page loads, READY true).
