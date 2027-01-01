#!/bin/bash
# trend.sh "parking" "pavement parking" : what Britain searches now (Google Trends feed) + what Google and YouTube suggest for each word
curl -s -m 20 "https://trends.google.com/trending/rss?geo=GB" | grep -oE '<title>[^<]*|<ht:approx_traffic>[^<]*' | sed 's/<[^>]*>//' | paste -sd' '
for q in "$@"; do for d in "" yt; do echo "[$q ${d:-google}]" $(curl -s -m 15 -G "https://suggestqueries.google.com/complete/search" --data-urlencode "q=$q" -d "client=firefox&ds=$d&gl=gb&hl=en" | python3 -c "import json,sys;print(' ; '.join(json.load(sys.stdin)[1]))"); done; done
