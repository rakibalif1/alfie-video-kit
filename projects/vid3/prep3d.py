# prep3d.py <video_dir>: bundle script timing, lip-sync cues and scene specs into <video_dir>/data3d.json for the 3D engine
import json, os, subprocess, sys
V = os.path.abspath(sys.argv[1])
specs = subprocess.run(['node', '-e', """const fs=require('fs'),p=process.argv[1]+'/specs/',o={};global.buildSceneI=(n,s)=>{o[n]=s};
for(const f of fs.readdirSync(p))if(f.endsWith('.js'))eval(fs.readFileSync(p+f,'utf8'));console.log(JSON.stringify(o))""", V], capture_output=True, text=True, check=True).stdout
specs = json.loads(specs)
ep = json.load(open(V + '/episode.json'))['lines']; tl = json.load(open(V + '/tl.json'))['lines']; lip = json.load(open(V + '/lip.json'))
man = json.load(open(V + '/segs/manifest.json')); DUR = json.load(open(V + '/scenes_i.json'))['DUR']
lines = [{'i': i, 'who': l['who'], 'text': l['text'], 'scene': l['scene'], 'start': tl[i]['start'] + 0.5, 'dur': tl[i]['dur']} for i, l in enumerate(ep)]
scenes = []
for m in man:
    sp = specs.get(m['scene'], {}); ls = [l for l in lines if l['scene'] == m['scene']]
    scenes.append({'scene': m['scene'], 't0': m['t0'], 't1': m['t1'], 'cast': sp.get('cast', []), 'beats': sp.get('beats', []), 'lines': [l['i'] for l in ls]})
json.dump({'dur': DUR, 'lines': lines, 'lip': lip, 'scenes': scenes}, open(V + '/data3d.json', 'w'))
print(V, 'scenes', len(scenes), 'lines', len(lines), 'dur', round(DUR, 1), 'spec-missing', [m['scene'] for m in man if m['scene'] not in specs])
