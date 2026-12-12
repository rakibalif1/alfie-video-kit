# 51_photos (find more REAL photos for a collage pass). Owner: "put more collage style and try to add more real pictures, make it more punchy".
Video: "Applied for a UK Visa? Here's What Happens Next" (9 scenes: hook, prepare, timing, apply, the_wait, long_wait, dont_travel, decision, recap). Script: /home/user/videoD/script.md.
Already have 16 images in /home/user/videoD/inserts/src with /home/user/videoD/inserts/CREDITS.txt (passport, BRP, Heathrow arrivals, Border Force passport control, ePassport gates, Home Office Marsham St, Lunar House, Parliament, Underground signs, graduation, NHS, nurse, post box, phone box).
Tool (run inside /home/user/videoD/inserts): `node /home/user/alfie-video-kit/vendor/collage-skill/tools/photos.mjs search "<query>" --limit 15` and `... get "File:<name>" <shortname>` (saves src/<shortname>.jpg and appends to CREDITS.txt; only reuse licences pass).
Find about 14 MORE, 1-3 per scene, that make the jokes and points punchy. Ideas (pick the best real ones):
- hook: a smartphone in a hand / an email inbox on a laptop (generic, no brand logos), a clock at night
- prepare: bank statement / paperwork pile / documents and stamp, a passport photo booth, a chest X-ray (TB test)
- timing: a calendar / university campus UK / a British Airways or departure board (no logos if possible; plain board fine)
- apply: a fingerprint scanner, a carrier pigeon (joke: "by pigeon?"), a keyboard
- the_wait: a kettle / tea mug (British waiting), a queue in the UK, a phone ringing
- long_wait: an hourglass, a snail (joke), a stack of files
- dont_travel: a suitcase, crisps on a supermarket shelf (joke "cheaper crisps"), the Channel / White Cliffs of Dover, Dublin or Isle of Man landmark
- decision: an envelope / letter, a laptop, celebration (confetti, party popper)
- recap: noodles (joke "Now, noodles"), a bowl of instant ramen
Rules: no people's faces as the main subject unless public figures are not involved (crowds fine); no brand logos as the main subject; prefer horizontal images >= 1200 px wide; public domain / CC0 / CC BY / CC BY-SA only (the tool enforces it). Objects on plain/white backgrounds are a bonus (they can be cut out as stickers).
Then make a contact sheet: `cd /home/user/videoD/inserts && python3 -c "from PIL import Image;import glob,os;fs=sorted(glob.glob('src/*'));W=300;H=200;c=6;s=Image.new('RGB',(W*c,H*((len(fs)+c-1)//c)),'white');[s.paste(Image.open(f).convert('RGB').resize((W,H)),((i%c)*W,(i//c)*H)) for i,f in enumerate(fs)];s.save('sheet2.jpg')"`; Read it and drop any bad ones (delete file + its CREDITS line).
Report: /home/user/videoD/reports/51_photos.md with a table: shortname | scene | spoken line/word it should land on | licence | author. Reply in 3 lines.
