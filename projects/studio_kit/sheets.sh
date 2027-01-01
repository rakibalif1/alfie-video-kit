cd /home/user/alfie-video-kit/projects/studio_kit; V=$1; shift
printf '%s\n' ${@:-$(ls $V/scenes)} | xargs -P 2 -I{} python3 look.py page $V {}
