# Using your MacBook Pro M3 to make videos faster (step by step)

Why: the cloud computer pauses when the chat is idle, has no graphics chip and only 4 cores. Your M3 Pro has a graphics chip Chromium can use and more cores, and the finished video file would already be on your laptop (no 200 MB download). Rendering costs no tokens either way; the Mac saves WAITING time and restarts.
Honest limits: the scripts were built on Linux, so a few paths (for example /opt/pw-browsers/chromium and /tmp/alfie-test) need a small change on macOS. I have not tested it on a Mac yet. Expected speed-up (an estimate, not measured): about 3 to 5 times faster rendering and 2 to 4 times faster Chatterbox voice.

## Part 1: one-time setup on the MacBook (about 30 minutes, you click and paste)
1. Keep the Mac plugged in. System Settings > Battery > Options > turn ON 'Prevent automatic sleeping on power adapter when the display is off'.
2. Open the app Terminal (press Cmd+Space, type Terminal, Enter).
3. Install Apple's tools: paste `xcode-select --install` and press Enter; click Install; wait.
4. Install Homebrew: paste the one-line command from https://brew.sh and press Enter (it asks for your Mac password; typing is invisible, that is normal).
5. Install the programs: `brew install git node ffmpeg python@3.11`
6. Get the project: `git clone -b kit-v1 https://github.com/rakibalif1/alfie-video-kit.git ~/alfie-video-kit`
7. Install the video libraries: `cd ~/alfie-video-kit/projects/lineart_engine && npm install && npx playwright install chromium`
8. Install the voice tools: `python3.11 -m venv ~/.alfie/cbvenv && ~/.alfie/cbvenv/bin/pip install chatterbox-tts` (versions are listed in tools/chatterbox_versions.txt) and `python3.11 -m venv ~/.alfie/asrvenv && ~/.alfie/asrvenv/bin/pip install faster-whisper soundfile numpy`
9. Lip-sync tool: download Rhubarb for macOS from https://github.com/DanielSWolf/rhubarb-lip-sync/releases (the macOS zip) and unzip it into ~/.alfie/rhubarb/

## Part 2: let Claude do the work on your Mac (recommended)
1. Open the Claude desktop app > Settings > Claude Code > Remote Control.
2. Add the folder ~/alfie-video-kit to the list of shared folders and make sure the switch for this computer is ON.
3. Keep the app open and the Mac plugged in.
4. In a chat, tell me 'use my MacBook'. I ask the app to connect; a pop-up asks you to Allow. After that I run the commands on your Mac and fix the small macOS differences with you watching the results.
5. Renders then run on your Mac; the finished .mp4 is already on your laptop for uploading.

## Part 2 (alternative): run it yourself without me
After setup, for a video folder ~/myvideo that has episode.json and specs: `cd ~/alfie-video-kit/projects/lineart_engine && bash pipeline_watch_lineart.sh ~/myvideo final.mp4` and wait; the video appears in ~/myvideo/out/. (Expect to fix a few Linux paths first: ask me.)

## Tips
- Close other heavy apps while rendering. Keep the lid open or use `caffeinate -i` in Terminal to stop sleep.
- Never share your Mac password or any key in the chat.
