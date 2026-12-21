import fs from 'node:fs'; import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { fig, FIGCSS } from '/home/user/alfie-video-kit/projects/insurance/full/thumbs/../../puppets/figf.mjs';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0}body{width:600px;height:620px;background:transparent;position:relative;overflow:hidden}${FIGCSS}.fig{opacity:1}.nameT{display:none}.fN{opacity:0!important}.fS{opacity:1!important}</style></head><body>${fig('sam','samf',-20,-20,1.55)}</body></html>`;
fs.writeFileSync('sam.html', html);
const b = await chromium.launch({ executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox','--allow-file-access-from-files']});
const p = await b.newPage({ viewport:{width:600,height:620}});
await p.goto('file://'+process.cwd()+'/sam.html'); await p.waitForTimeout(600);
await p.screenshot({path:'sam_surprised.png',omitBackground:true}); await b.close();
