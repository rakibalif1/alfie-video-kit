#!/bin/bash
# try.sh [REGEX] [FRACS] : pictures -> page, mock timing if there is no real one, one still per shot, contact sheets sh0.jpg ...
cd /home/user/mun; P=/home/user/alfie-video-kit/projects/football; export VD=$PWD/full NODE_PATH=$(npm root -g) SCRIPT=$P/mun/script.txt
python3 $P/mun/tools/prep.py; [ -f full/VOICE_REAL ] || (cd full; python3 $P/clubage/engine/timing.py mock | tail -1); rm -rf st sh*.jpg; node $P/school/tools/st.cjs st ${W:-2} "${2:-.85}" "$1" | sort -u | grep -v "NO PICTURE ht"; python3 $P/names/tools/sheet.py st
