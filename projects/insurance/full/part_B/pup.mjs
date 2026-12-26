import fs from 'node:fs';
import { fig, FIGCSS } from '../../puppets/figf.mjs';
const out = { css: FIGCSS, sam: fig('sam','samf',0,0,1), alf: fig('alf','alif',0,0,1,true) };
fs.writeFileSync(new URL('./pup.json', import.meta.url), JSON.stringify(out));
