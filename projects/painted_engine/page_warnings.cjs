// node page_warnings.cjs <abs path to segs_la/<scene>/index.html> ...  prints layout warnings (overlay has no free spot / overlaps) of built scene pages
const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); 
  for (const f of process.argv.slice(2)) { await p.goto('file://' + f); await p.waitForFunction('window.READY===true'); console.log(f.split('/').slice(-2)[0], JSON.stringify(await p.evaluate('window.__WARN'))); } await b.close(); })();
