import {mark,ball,COL as K} from './mark.mjs';import fs from 'fs';
const F=`<style>@font-face{font-family:Alfa;src:url(fonts/alfa.woff2)}${[500,600,700,800].map(w=>`@font-face{font-family:Barlow;font-weight:${w};src:url(fonts/barlow${w}.woff2)}@font-face{font-family:BC;font-weight:${w};src:url(fonts/bc${w}.woff2)}`).join('')}*{margin:0;box-sizing:border-box}body{overflow:hidden}</style>`;
const M={c:K.ink,pages:K.orange};
fs.writeFileSync('logo.html',`${F}<body style="background:${K.orange}"><svg viewBox="0 0 1000 1000" width="800" height="800">${mark(M)}</svg>`);
// watermark: transparent, own round plate so it reads on any film
fs.writeFileSync('water.html',`${F}<body style="background:transparent"><svg viewBox="40 40 920 920" width="300" height="300"><circle cx="500" cy="500" r="458" fill="${K.orange}"/>${mark(M)}</svg>`);
// banner: three shelves of volumes, one per club; colours and patterns are generic, no badges
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const pal=[['#C8202F','#FBF8F0'],['#1F4FA3','#FBF8F0'],['#6E1F3B','#8EC3E6'],['#111814','#FBF8F0'],['#FBF8F0','#1B2A52'],['#F2B632','#111814'],['#8EC3E6','#FBF8F0'],['#1E7A4C','#FBF8F0'],['#C8202F','#1F4FA3'],['#F07A1E','#111814'],['#5A2A7A','#FBF8F0'],['#0F2F63','#F2B632']];
const yrs=[1857,1862,1865,1874,1875,1878,1879,1880,1882,1883,1886,1889,1892,1895,1899,1901,1904,1905,1919];
function spine(x,y,w,h,i){const [a,b]=pal[i%pal.length],t=Math.floor(R()*6),id='s'+x+y;let p='';
 if(t==0)for(let k=0;k<3;k++)p+=`<rect x="${x+w*(.14+k*.29)}" y="${y}" width="${w*.145}" height="${h}" fill="${b}"/>`;
 if(t==1)p+=`<rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" fill="${b}"/>`;
 if(t==2)for(let k=0;k<3;k++)p+=`<rect x="${x}" y="${y+h*(.16+k*.055)}" width="${w}" height="${h*.026}" fill="${b}"/>`;
 if(t==3)p+=`<rect x="${x}" y="${y+h*.14}" width="${w}" height="${h*.2}" fill="${b}"/>`;
 if(t==4)p+=`<rect x="${x+w*.36}" y="${y}" width="${w*.28}" height="${h}" fill="${b}"/>`;
 if(t==5)p+=`<rect x="${x}" y="${y+h*.09}" width="${w}" height="8" fill="${b}"/><rect x="${x}" y="${y+h*.88}" width="${w}" height="8" fill="${b}"/>`;
 const ly=y+h*.56,lh=h*.3,yr=yrs[Math.floor(R()*yrs.length)];
 p+=`<rect x="${x+w*.13}" y="${ly}" width="${w*.74}" height="${lh}" fill="${K.ink}"/><text transform="translate(${x+w/2} ${ly+lh/2}) rotate(-90)" text-anchor="middle" dominant-baseline="central" font-family="BC" font-weight="700" font-size="${Math.min(w*.62,44)}" fill="${K.chalk}" letter-spacing="2">${yr}</text>`;
 return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${a}"/>${p}<rect x="${x}" y="${y}" width="${w*.1}" height="${h}" fill="#fff" opacity=".16"/><rect x="${x+w*.88}" y="${y}" width="${w*.12}" height="${h}" fill="#000" opacity=".22"/></g>`}
let s='',i=3;for(const [y0,H] of [[0,372],[388,376],[780,372]]){let x=-10;while(x<2060){const w=Math.round(46+R()*40),h=Math.round(H*(.80+R()*.16));s+=spine(x,y0+H-h,w,h,i++);x+=w+3;if(R()<.05)x+=16}
 s+=`<rect x="0" y="${y0+H}" width="2048" height="16" fill="#7A3A17"/><rect x="0" y="${y0+H}" width="2048" height="4" fill="#B8602C"/>`}
fs.writeFileSync('banner.html',`${F}<body style="background:#0C1712"><svg width="2048" height="1152">${s}</svg>
<div style="position:absolute;left:414px;top:426px;width:1220px;height:300px;background:${K.orange};display:flex;align-items:center;gap:34px;padding:0 44px 0 34px">
<svg viewBox="85 85 830 830" width="224" height="224" style="flex:none">${mark(M)}</svg>
<div><div style="font:400 150px/1 Alfa;color:${K.ink};letter-spacing:.5px">Clubopedia</div>
<div style="font:700 54px/1 Barlow;color:${K.ink};margin-top:14px">Football clubs, explained.</div></div></div>`);
