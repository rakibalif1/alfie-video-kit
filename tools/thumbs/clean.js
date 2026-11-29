// node clean.js <page_dir> <who letter> <line nth (0-based among that speaker's lines)> <offset s> <out.png>: clean 3D frame (no overlays/captions)
const http = require('http'), fs = require('fs'), path = require('path'), pw = require('playwright');
const [D, WHO, NTH, OFF, OUT] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const f = path.join(D, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200); r.end(b); }); });
srv.listen(0, async () => { const b = await pw.chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.READY===true');
  const t = await p.evaluate(([w, n, o]) => { const L = LINES.filter((l) => l.who === w); const l = L[Math.min(+n, L.length - 1)]; return l.start + +o; }, [WHO, NTH, OFF]);
  await p.evaluate((t) => { window.renderAt(t); for (const s of ['#caps', '#badge', '.scene', '.chk', '#fade']) document.querySelectorAll(s).forEach((e) => e.style.display = 'none'); }, t);
  await p.screenshot({ path: OUT }); console.log(OUT, t); await b.close(); srv.close(); });
