# 3_env_city_maproom REPORT
File: /home/user/vid3/src/ww/env_city_maproom.js (one IIFE, no global names added except ENVX.*, GAG3.*, window.WW_CITY / WW_MAP / WW_CAT).
## Sets
- `city1914` with window.SPVAR '1914' (default, sunny, bunting, flags, tram, motor car, horse cart, cafe tables with seated patrons, newspaper kiosk + ad column, gas lamps, trees, pigeons, 1910s clothes with hats/parasols), '1919' (overcast, autumn leaves, no tram/car, stone memorial with poppy wreath + candles, mourners, benches), 'bells' (11 Nov: cheering crowd arms up and hopping, flag carriers, hats thrown, paper confetti, swinging bell on far church).
- `map_room` (registered indoor): table z=2.0 with painted parchment world map (WW_MAP = {x,z,y,w,d}), pins + little flags, brass lamps, window x3 with telegraph boy outside, bookcases, clock (moving hands), globe, sleeping cat with Zzz, dust motes, light shafts. Heroes at z 0..0.45 stand behind the table.
## Gags (names)
map_pin_falls, cat_on_map (cat is also built by map_room itself; gag is a no-op if present), telegraph_boy (map_room windows), pigeon_cap, waiter_glass, kids_sticks_called_in (city 1914), child_flower_memorial, posters_peel, sweeper_cap (city 1919; memorial position = WW_CITY.mem).
## Snaps
/home/user/ww1-build/review/t3_*/ (medium), t3w_*/ (wide, lines emptied). No console errors.
## Weaknesses (honest)
- Checked only 6 frames: 1914 medium+wide, 1919 wide, bells wide, map_room medium. map_room wide, all gag animations and the 1919 gags (child, sweeper, posters) not inspected in motion; timing and poses may need tweaks.
- Cast Kiran/Ben keep their white lapel look; mine have no lapel. Tram/car/cart seen only partly.
- In map_room medium shots the table hides the bottom, so the cat (right end of map) is mostly visible only in wide/top-down shots.
- Faces are static (no lip-sync) on background people; pigeons slightly large.
