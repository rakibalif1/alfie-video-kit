#!/bin/bash
# Re-creates the STUDY-ONLY clones (NOT committed, never copy code from them into the repo or videos).
mkdir -p /home/user/restricted_study && cd /home/user/restricted_study || exit 0
for r in Vincentwei1021/anything2explainer Vincentwei1021/video-talkcraft remotion-dev/skills; do
  n=$(basename $r); [ -d $n ] || git clone -q --depth 1 https://github.com/$r.git $n || true
done
