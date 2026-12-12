// node render_lineart_scene.js <scene_dir> [fps] [W H]
// Frame-by-frame deterministic capture of one scene page (window.renderAt(t)), 10-second chunks (240 frames @24) that are
// resumable: a finished chunk parts/pNNNNNN.mp4 is never redone. Writes silent.mp4 (the audio is mixed once, at the end).
//   SNAPS=1.5,4,9  -> stills snap_<t>.png only          SIZE=1280x720 (or args)      JPEGQ=92
//   BENCH=N        -> times N frames and prints seconds/frame
const http = require('http'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const pw = require(process.env.PW_MODULE || '/opt/node-tools/node_modules/playwright');
const D = path.resolve(process.argv[2]), FPS = +(process.argv[3] || process.env.FPS || 24);
const [W, H] = (process.argv[4] && process.argv[5]) ? [+process.argv[4], +process.argv[5]] : (process.env.SIZE || '1920x1080').split('x').map(Number);
const CHROME = process.env.CHROME || '/opt/pw-browsers/chromium';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/favicon.ico') { r.writeHead(204); return r.end(); } const f = path.join(D, u === '/' ? 'index.html' : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
srv.listen(0, async () => {
  const b = await pw.chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('PAGE', m.text()); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/`);
  await p.waitForFunction('window.READY===true', null, { timeout: 120000 });
  await p.evaluate('document.fonts.ready.then(()=>1)');
  const dur = await p.evaluate('DUR'), N = Math.round(dur * FPS);
  const snaps = (process.env.SNAPS || '').split(',').filter(Boolean).map(Number);
  if (snaps.length) { for (const t of snaps) { await p.evaluate(`window.renderAt(${t})`); await p.screenshot({ path: path.join(D, `snap_${t}.png`) }); } await b.close(); srv.close(); return; }
  if (process.env.BENCH) { const n = +process.env.BENCH, t0 = Date.now(); for (let i = 0; i < n; i++) { await p.evaluate(`window.renderAt(${(i * 7 % N) / FPS})`); await p.screenshot({ type: 'jpeg', quality: 90 }); } console.log(`${W}x${H} ${((Date.now() - t0) / n / 1000).toFixed(3)} s/frame`); await b.close(); srv.close(); return; }
  const CH = FPS * 10, parts = []; fs.mkdirSync(path.join(D, 'parts'), { recursive: true }); const t0 = Date.now(); const Q = +(process.env.JPEGQ || 92);
  for (let c0 = 0; c0 < N; c0 += CH) {
    const pf = path.join(D, 'parts', `p${String(c0).padStart(6, '0')}.mp4`); parts.push(pf); if (fs.existsSync(pf)) continue;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '18', '-r', String(FPS), pf + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = c0; i < Math.min(N, c0 + CH); i++) {
      await p.evaluate(`window.renderAt(${i / FPS})`); const buf = await p.screenshot({ type: 'jpeg', quality: Q });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % 120 === 0) console.log('frame', i, '/', N, Math.round((Date.now() - t0) / 1000) + 's');
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.renameSync(pf + '.tmp.mp4', pf);
  }
  await b.close(); srv.close(); fs.writeFileSync(path.join(D, 'parts.txt'), parts.map((x) => `file '${x}'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(D, 'parts.txt'), '-c', 'copy', path.join(D, 'silent.mp4')]);
  console.log('frame', N, '/', N); console.log('done', D);
});
