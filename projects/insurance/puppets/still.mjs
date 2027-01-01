import fs from 'node:fs'; import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { fig, FIGCSS } from './figf.mjs';
const html = `<!doctype html><html><head><meta charset="utf-8"><script src="gsap.min.js"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"><style>*{margin:0}body{width:1280px;height:720px;background:#F4EDE1;position:relative;overflow:hidden}${FIGCSS}.fig{opacity:1}</style></head><body>
${fig('sam','samf',300,40,.95)}${fig('alf','alif',700,40,.95,true)}</body></html>`;
fs.writeFileSync('still.html', html);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium' , args:['--no-sandbox','--allow-file-access-from-files']});
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto('file://' + process.cwd() + '/still.html'); await p.waitForTimeout(800);
await p.screenshot({ path: 'sam_f_still.png' }); await b.close();
