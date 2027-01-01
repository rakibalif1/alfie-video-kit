// SAM (female host, 'samf') + ALFIE (male student, 'alif' reused from old kit). Same hooks: .arL/.arR .hd .face fN fS fC fH fT .lids(lidL lidR lidLn lidRn) .mth .bd .lg .sw
import { fig as oldFig, FIGCSS } from '../../settlement/clips10_A2/figs2.mjs';
export { FIGCSS };
const INK = "#1B1613", SK = ["#F0C4A0", "#D9A67F"], HAIR = "#E8C46A", HAIRD = "#C79A3E", BLAZ = "#2A9D8F", BLAZD = "#1F7A6F", NAVY = "#14213D", BLOUSE = "#F4EDE1";
const st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="${y + 1}" r="7.5" fill="#3E8FD8"/><circle cx="${x}" cy="${y + 1}" r="3.6" fill="${INK}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="#fff"/><path d="M${x - 11} ${y - 8} Q${x} ${y - 16} ${x + 11} ${y - 8}" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const brow = (x, y, r = 0) => `<path d="M${x - 14} ${y} Q${x} ${y - 5} ${x + 14} ${y}" stroke="#A87F2E" stroke-width="4.5" fill="none" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"/>`;
const faces = `
 <g class="face fN">${eye(124, 120)}${eye(176, 120)}${brow(124, 99)}${brow(176, 99)}<path d="M136 153 Q150 164 164 153" stroke="#B5453F" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
 <g class="face fS" style="opacity:0">${eye(124, 118)}${eye(176, 118)}${brow(124, 92)}${brow(176, 92)}<ellipse cx="150" cy="158" rx="8" ry="10" fill="#7A1F1B" stroke="${INK}" stroke-width="3"/></g>
 <g class="face fC" style="opacity:0">${eye(124, 120)}${eye(176, 120)}${brow(124, 101)}${brow(176, 92, -12)}<path d="M138 155 Q152 160 166 151" stroke="#B5453F" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
 <g class="face fH" style="opacity:0"><path d="M110 124 Q124 104 138 124" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M162 124 Q176 104 190 124" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M128 146 Q150 176 172 146 Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>
 <g class="face fT" style="opacity:0">${eye(126, 120)}${eye(180, 120)}${brow(126, 101, 4)}${brow(180, 95, -6)}<path d="M140 155 Q150 151 162 156" stroke="#B5453F" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
 <g class="cheeks" opacity=".4"><ellipse cx="108" cy="142" rx="11" ry="6" fill="#F08A7A"/><ellipse cx="192" cy="142" rx="11" ry="6" fill="#F08A7A"/></g>`;
export const figSam = (id, x, y, s = 1, flip = false) => {
  const arm = (side) => { const L = side === 'L'; const a = L ? "M96 220 Q58 268 66 336" : "M204 220 Q242 268 234 336"; const hx = L ? 66 : 234;
    return `<g class="ar${side}"><g class="arm${side}"><path d="${a}" stroke="${INK}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="${a}" stroke="${SK[0]}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${a}" pathLength="100" stroke="${BLAZ}" stroke-width="32" fill="none" stroke-dasharray="58 100" stroke-dashoffset="-14"/><path d="${a}" pathLength="100" stroke="${BLAZD}" stroke-width="33" fill="none" stroke-dasharray="3 100" stroke-dashoffset="-69"/><circle cx="${hx}" cy="344" r="17" fill="${SK[0]}" ${st}/></g></g>`; };
  const svg = `<svg viewBox="0 0 300 560" width="${300 * s}" height="${560 * s}" style="overflow:visible;transform:scaleX(${flip ? -1 : 1})">
 <g class="lg"><rect x="112" y="330" width="36" height="190" rx="12" fill="${NAVY}" ${st}/><rect x="152" y="330" width="36" height="190" rx="12" fill="${NAVY}" ${st}/>
  <path d="M104 520 h50 v22 h-62 q0 -16 12 -22z" fill="#8A5A44" ${st}/><path d="M146 520 h50 q12 6 12 22 h-62z" fill="#8A5A44" ${st}/></g>
 <g class="bd"><path d="M94 222 Q150 196 206 222 L204 250 L96 250 Z" fill="${SK[0]}" ${st}/><path d="M92 240 Q150 262 208 240 L214 352 L86 352 Z" fill="${BLAZ}" ${st}/><path d="M94 242 Q150 264 206 242" stroke="${BLAZD}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M180 270 L186 340" stroke="${BLAZD}" stroke-width="5" opacity=".6"/></g>
 ${arm('L')}${arm('R')}
 <g class="hd"><path d="M104 100 Q96 190 120 206 Q150 190 146 120Z M196 100 Q204 190 180 206 Q150 190 154 120Z" fill="${HAIRD}" ${st}/><rect x="136" y="176" width="28" height="36" fill="${SK[1]}" ${st}/><ellipse cx="150" cy="122" rx="48" ry="56" fill="${SK[0]}" ${st}/>
  <path d="M100 112 Q96 44 150 42 Q206 44 202 112 Q196 76 160 64 Q128 84 112 104 Q104 112 100 112Z" fill="${HAIR}" ${st}/><path d="M126 54 Q146 46 168 54" stroke="#FFF1B8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
  ${faces}<g class="lids"><ellipse class="lidL" cx="124" cy="119" rx="14" ry="15" fill="${SK[0]}" style="opacity:0"/><ellipse class="lidR" cx="176" cy="119" rx="14" ry="15" fill="${SK[0]}" style="opacity:0"/><path class="lidLn" d="M110 122 Q124 128 138 122" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" style="opacity:0"/><path class="lidRn" d="M162 122 Q176 128 190 122" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" style="opacity:0"/></g>
  <ellipse class="mth" cx="150" cy="156" rx="11" ry="0" fill="#7A1F1B" stroke="${INK}" stroke-width="3" style="opacity:0"/></g>
</svg>`;
  return `<div class="fig" id="${id}" style="left:${x}px;top:${y}px"><div class="sw" style="transform-origin:50% 96%">${svg}</div><div class="nameT s">SAM</div></div>`;
};
// who: 'samf' = Sam (female host); 'alif' = Alfie (male student)
export const fig = (id, who, x, y, s = 1, flip = false) => who === 'samf' ? figSam(id, x, y, s, flip) : oldFig(id, 'alif', x, y, s, flip);
