# 04_inserts (helper)
Find real pictures we may use as quick inserts, with reuse licences. Tool (free, Wikimedia Commons):
  cd /home/user/videoD/inserts && node /home/user/alfie-video-kit/vendor/collage-skill/tools/photos.mjs search "<words>" --limit 10
  node /home/user/alfie-video-kit/vendor/collage-skill/tools/photos.mjs get "File:<Title>.jpg" <shortname>   (saves src/<shortname>.jpg, appends CREDITS.txt)
Search at least: "UK passport", "biometric residence permit", "Heathrow arrivals hall", "UK Border Force passport control",
"Home Office 2 Marsham Street", "Lunar House Croydon", "Houses of Parliament", "London Underground sign", "university graduation UK",
"NHS nurse uniform UK" (no identifiable faces as main subject), "post box UK", "red telephone box".
Download the best 1-2 per subject (prefer public domain / CC0 / CC BY; >=1500 px; no close-up faces of real people).
Then make a contact sheet: sh /home/user/alfie-video-kit/vendor/collage-skill/tools/sheet.sh src sheet.jpg
Write /home/user/videoD/reports/04_inserts.md: table of shortname, file, licence, author, what it shows, good-for-scene idea.
Note: GOV.UK page text is under the Open Government Licence (the crown logo is excluded) - say if we could use plain screenshots of gov.uk pages without the logo.
