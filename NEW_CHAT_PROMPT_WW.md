# Prompt for a new chat: World War 1 and World War 2 videos

Copy everything below the line into a new Claude Code chat (cloud session with the alfie-video-kit repo, branch kit-v1).

---

You are continuing my faceless YouTube channel project. Everything we have built is in the repo **rakibalif1/alfie-video-kit, branch `kit-v1`** (checked out at /home/user/alfie-video-kit).

**Before doing anything else:**
1. Read `MEMORY.md`, starting with the section **"CURRENT STATE (Nov 29 2026)"**. It holds my rules, decisions and lessons. Follow it.
2. Read `projects/vid3/README.md` (the 3D video pipeline) and run `bash projects/vid3/bootstrap.sh` if `/home/user/vid3` does not exist yet.
3. Read the war research: `projects/ww/brief.md`, `projects/ww/research/WW1.md`, `projects/ww/research/WW2.md`.
4. Look at a finished example of the whole pipeline: `projects/pyramids/` (script.md, research.md, episode.json, mkep_pyr.py, specs/, outro.json) and `projects/part3/`.

**What we are making now:** two videos, **"World War 1, simplified"** and **"World War 2, simplified"**, each about 10 minutes. Each needs a UNIQUE hook and rare but well-documented facts that are hard to find on YouTube, not a copy of what OverSimplified, Kings and Generals and others already cover. The research suggests these hooks:
- WW1: "The war that did not end at 11:00" (the final morning, and the war ending at different times around the world).
- WW2: "The war that started twice" (China 1937, Poland 1939, then the US and USSR in 1941).
Show me 2 to 3 hook options per video with one line each, and let me choose before writing any script.

**How we work (my rules, also in MEMORY.md):**
- Ask me questions whenever in doubt; never guess. Show the premise and full script for my approval before any expensive production (voice, render).
- Facts: verify every fact on full primary or museum pages (IWM, National Archives, the National WWII Museum, academic historians). The research files rest on search summaries, so re-check them. Mark anything unverified and never invent numbers. Fetch pages with `curl` in the shell when the web tool is blocked, and give agents local copies.
- Include the contributions of soldiers and workers from India, Pakistan, Bangladesh, Nepal, Sri Lanka, Nigeria, Ghana and the Caribbean, neutrally and factually. My audience comes from these countries.
- Ad-safety: stylised and non-graphic. No gore, no hateful symbols shown large, and a gentle tone about deaths and atrocities.
- Visual style: the **3D hand-painted Ghibli look** from our engine (`projects/vid3/src/world3d.js`): toon shading, painted textures, ink outlines, cards, lists and stamps from pop.js, captions, a new location every 1 to 2 minutes, and funny but respectful background gags (never mocking victims). Stamps must never cover text. Background people must have faces and natural walks. Characters have knees and elbows.
- New 3D environments will be needed (trenches seen from a safe distance, a map room, a 1914 city street, a dock, a 1940s radio room, a factory, a museum). Build them as new `sp.set` values in world3d.js, the same way the Egypt environments were added. Use original characters only; real historical figures may appear only as simple, respectful stylised figures with name cards (check with me first).
- Voices: Chatterbox (owner-approved, free, MIT): run `cd <video> && setsid nohup ~/.alfie/cbvenv/bin/python /home/user/alfie-video-kit/tools/chatterbox_voice.py > vo.log 2>&1 &` (install first with `bash tools/install_chatterbox.sh`). Narrator N = default Chatterbox voice; other speakers get a reference clip made from their Kokoro voice in episode.json. Expect about 50 minutes for a 10-minute video (5x real time, about 7 GB RAM); the per-line cache is resumable, so just re-run if it stops. Outputs are the same as drama_voice.py (audio/vo.wav, audio/lines.json). Kokoro (tools/drama_voice.py) is only the fallback. Use tools/pron_map.json for pronunciation. After voicing, run `tools/asr_check.py` to catch wrongly spoken words.
- Use the /team playbook (4 workers on a shared queue) for research, script, environments and specs. Workers get self-contained briefs, write to files and reply in 3 lines.
- Renders: one video at a time on this machine. Put each video in `/home/user/vid3/queue.txt` and keep `projects/vid3/queue_watch.sh` running inside a Monitor, so renders auto-restart after the container pauses. Renders save 10-second chunks.
- Every status update includes a text progress bar. Be honest: you cannot watch or listen to video, only check frames and files (contact sheets, ffprobe, volume, speech-to-text check).
- Name delivered files after the tools used (for example `ww1_simplified_3D_ghibli_threejs_kokoro-isabella.mp4`). Send the FULL-quality file (and a small copy only as an extra) plus a YouTube pack (titles, description with sources, chapters, tags, pinned comment) and an English SRT.
- Keep replies short. Save every new decision, file and lesson to the repo (MEMORY.md and projects/ww/) and push to `kit-v1` as you go.
- Stop at about 90% of my usage limit and leave a 10% buffer. If I install something, also add it to the cloud environment setup script.

Start by confirming you have read the files, then give me the hook options for both videos.
