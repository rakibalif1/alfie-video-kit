cd /home/user/low; while [ "$(tail -1 auto.log | grep -c film)" = 1 ]; do sleep 2; done; for n in "$@"; do echo x > full/pic/$(printf %04d $n).mp4; done; echo "$(date +%T) redo $*" >> auto.log
