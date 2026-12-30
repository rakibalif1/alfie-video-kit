#!/bin/bash
# Sheet of every public thumbnail of a channel, newest first. Look at it BEFORE designing a new one.
# usage: channel_thumbs.sh OUT.jpg [Clubopedia|desithinkersuk]
set -e
d=$(mktemp -d)
yt-dlp --flat-playlist --print "%(id)s | %(view_count)s | %(title)s" "https://www.youtube.com/@${2:-Clubopedia}/videos" 2>/dev/null | tee "$d/list"
i=0; while read -r id _; do printf -v n %02d $i; i=$((i+1)); curl -sf -m 15 -o "$d/$n.jpg" "https://i.ytimg.com/vi/$id/hqdefault.jpg" & done < "$d/list"; wait
ffmpeg -v error -y -framerate 1 -i "$d/%02d.jpg" -vf "crop=480:270,tile=4x$(((i+3)/4))" -frames:v 1 "$1"
