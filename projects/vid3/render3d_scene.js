// node render3d_scene.js <scene_dir> [fps] [W H]: frame-by-frame capture of one 3D scene page (SNAPS=t1,t2 -> stills only), writes silent.mp4 then out.mp4 with the scene's audio
const http = require('http'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process'), pw = require('playwright');
const D = path.resolve(process.argv[2]), FPS = +(process.argv[3] || 24), types = { '.html': 'text/html', '.js': 'text/javascript', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(D, decodeURIComponent(q.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
srv.listen(0, async () => {
  const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.READY===true', null, { timeout: 120000 });
  const dur = await p.evaluate('DUR'), N = Math.ceil(dur * FPS), snaps = (process.env.SNAPS || '').split(',').filter(Boolean).map(Number);
  if (snaps.length) { for (const t of snaps) { await p.evaluate(`window.renderAt(${t})`); await p.screenshot({ path: path.join(D, `snap_${t}.jpg`), type: 'jpeg', quality: 90 }); } await b.close(); srv.close(); return; }
  const CH = 240, parts = []; fs.mkdirSync(path.join(D, 'parts'), { recursive: true }); const t0 = Date.now();
  for (let c0 = 0; c0 < N; c0 += CH) { const pf = path.join(D, 'parts', `p${String(c0).padStart(6, '0')}.mp4`); parts.push(pf); if (fs.existsSync(pf)) continue;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '20', pf + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = c0; i < Math.min(N, c0 + CH); i++) { await p.evaluate(`window.renderAt(${i / FPS})`); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 120 === 0) console.log('frame', i, '/', N, Math.round((Date.now() - t0) / 1000) + 's'); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.renameSync(pf + '.tmp.mp4', pf); }
  await b.close(); srv.close(); fs.writeFileSync(path.join(D, 'parts.txt'), parts.map((x) => `file '${x}'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(D, 'parts.txt'), '-c', 'copy', path.join(D, 'silent.mp4')]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(D, 'silent.mp4'), '-i', path.join(D, 'assets/vo.wav'), '-i', path.join(D, 'assets/music.wav'), '-filter_complex', '[1:a]volume=1[v];[2:a]volume=0.5[m];[v][m]amix=inputs=2:normalize=0[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(D, 'out.mp4')]);
  console.log('frame', N, '/', N); console.log('done', D);
});
