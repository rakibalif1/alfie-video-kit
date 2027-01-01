# prep.py <video_dir>: timing -> lip-sync cues -> scene pages -> sfx probe -> music -> audio slices
import json, os, subprocess, sys
V = os.path.abspath(sys.argv[1]); PY = '/tmp/alfie-test/venv/bin/python'; K = '/home/user/alfie-video-kit/tools'
def run(*a, **k): subprocess.run(a, check=True, **k)
run(PY, K + '/timing.py', V)
ep = json.load(open(V + '/episode.json'))['lines']; tl = json.load(open(V + '/tl.json'))['lines']
idx = [i for i, l in enumerate(ep) if l['who'] != 'N']
json.dump({'lines': [{'who': ep[i]['who'], 'text': ep[i].get('say', ep[i]['text']), 'start': tl[i]['start'], 'dur': tl[i]['dur']} for i in idx]}, open(V + '/lip_in.json', 'w'))
run(PY, '/home/user/alfie-video-kit/tools/lipsync.py', V + '/audio/vo.wav', V + '/lip_in.json', V + '/lip_out.json', '--threads', '2')
out = json.load(open(V + '/lip_out.json'))['lines']; json.dump({str(i): o['cues'] for i, o in zip(idx, out)}, open(V + '/lip.json', 'w'))
run(PY, '/home/user/vid3/build_illus.py', V)
man = json.load(open(V + '/segs/manifest.json')); sc = json.load(open(V + '/scenes_i.json')); DUR = sc['DUR']
open('/tmp/probe_many.js', 'w').write("""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const out=[];for(const m of JSON.parse(process.argv[2])){const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+m.dir+'/index.html');await p.waitForFunction('!!(window.__timelines&&window.__timelines.main)',null,{timeout:90000}).catch(e=>errs.push('timeout'));const s=await p.evaluate(()=>JSON.stringify(window.SFX||[]));for(const x of JSON.parse(s))out.push([x[0],x[1]+m.t0,x[2]]);if(errs.length)console.log(m.scene,'ERR',errs.slice(0,2));await p.close();}require('fs').writeFileSync(process.argv[3],JSON.stringify(out));console.log('sfx',out.length);await b.close()})();""")
run('node', '/tmp/probe_many.js', json.dumps([{'dir': f"{V}/segs/{m['scene']}", 't0': m['t0'], 'scene': m['scene']} for m in man]), V + '/sfx.json')
if not os.path.exists(V + '/moods.json'): json.dump({'scams': 'minor', 'finish': 'hope', 'safety': 'major', 'outro': 'hope'}, open(V + '/moods.json', 'w'))  # keep a per-video moods.json
os.makedirs(V + '/assets', exist_ok=True)
run(PY, '/home/user/alfie-video-kit/tools/popmusic.py', V + '/scenes_i.json', V + '/sfx.json', V + '/assets/music.wav', V + '/moods.json')
run('ffmpeg', '-v', 'error', '-y', '-i', V + '/audio/vo.wav', '-af', f'adelay=500:all=1,apad=whole_dur={DUR}', '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', V + '/assets/vo.wav')
for m in man:
    d = f"{V}/segs/{m['scene']}/assets"
    for f in ['vo', 'music']: run('ffmpeg', '-v', 'error', '-y', '-ss', str(m['t0']), '-t', str(m['dur']), '-i', f'{V}/assets/{f}.wav', '-c:a', 'pcm_s16le', f'{d}/{f}.wav')
print('prep done', V, DUR)
