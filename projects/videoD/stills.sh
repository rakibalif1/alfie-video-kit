cd /home/user/videoD
cat stills_plan.txt | xargs -P 3 -L 1 sh -c 'SNAPS=$1 SIZE=960x540 node /home/user/alfie-video-kit/projects/lineart_engine/render_lineart_scene.js segs_la/$0 > segs_la/$0/snaps.log 2>&1; echo "stills $0 done"'
echo ALL STILLS DONE
