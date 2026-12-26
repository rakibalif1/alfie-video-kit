const tl=gsap.timeline({paused:true}),D=X.D;
const W=X.lines.flatMap((l,li)=>l.w.map(([a,b],k)=>({who:l.who,li,k,a,b})));
AnimeFinish.mount({root:'#root',W:X.PW,H:X.PH,dur:D,tl,grade:'warm'});

const E='power3.out',H=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const pivot=(id,p,deg,at,dur,e)=>tl.to(id+' '+p,{rotation:deg,svgOrigin:p.indexOf('arR')>=0?'204 220':'96 220',duration:dur||.3,ease:e||E},at);
const face=(id,to,at)=>{tl.set(id+' .face',{opacity:0},at).set(id+' .f'+to,{opacity:1},at)};
const tiltH=(id,deg,at,dur)=>tl.to(id+' .hd',{rotation:deg,svgOrigin:'150 190',duration:dur||.35,ease:E},at);
const idle=(id,k,t0,t1)=>{for(let t=t0+.2,i=0;t<t1;t+=1.3,i++){tl.to(id+' .bd,'+id+' .hd',{y:'+=3',duration:.65,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(id+' .sw',{rotation:(i%2?1:-1)*(k?1:-1)*1.2,duration:1.3,ease:'sine.inOut'},t)}
  [1.1,2.9,5.2,7.0].forEach(b=>{const t=t0+b+k*.7;if(t<t1)tl.set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:1},t).set(id+' .lidL,'+id+' .lidR,'+id+' .lidLn,'+id+' .lidRn',{opacity:0},t+.1)})};
const flap=(id,who,e0,e1)=>W.filter(x=>x.who===who&&x.a>=e0&&x.a<e1).forEach((x,i)=>{const dur=x.b-x.a,o=Math.min(.09,dur/2),amp=5+H(i,x.li)*8;
 tl.set(id+' .mth',{opacity:1,attr:{ry:1}},x.a).to(id+' .mth',{attr:{ry:amp},duration:o,ease:'sine.out'},x.a).to(id+' .mth',{attr:{ry:2},duration:Math.max(.05,dur-o),ease:'sine.in'},x.a+o).set(id+' .mth',{opacity:0},x.b+.04)});

const LG={L:'128 330',R:'172 330'};
const legs=(id,deg,t,d)=>{tl.to(id+' .lgL',{rotation:deg,svgOrigin:LG.L,duration:d,ease:'sine.inOut'},t).to(id+' .lgR',{rotation:-deg,svgOrigin:LG.R,duration:d,ease:'sine.inOut'},t);tl.to(id+' .arL',{rotation:-deg*.9,svgOrigin:'96 220',duration:d,ease:'sine.inOut'},t).to(id+' .arR',{rotation:deg*.9,svgOrigin:'204 220',duration:d,ease:'sine.inOut'},t)};
const gait=(id,t0,t1,step,amp)=>{let k=0;for(let t=t0;t<t1;t+=step,k++){legs(id,(k%2?-1:1)*amp,t,step);tl.to(id+' .sw',{y:-9,duration:step/2,yoyo:true,repeat:1,ease:'sine.out'},t)}tl.to(id+' .lgL,'+id+' .lgR,'+id+' .arL,'+id+' .arR',{rotation:0,duration:.2},t1)};
const walkIn=(id,x0,x1,t0,t1,run)=>{tl.fromTo(id,{opacity:1,x:x0},{opacity:1,x:x1,duration:t1-t0,ease:'none',immediateRender:false},t0);gait(id,t0,t1,run?.18:.3,run?42:26);tl.to(id+' .sw',{rotation:run?(x1>x0?6:-6):0,duration:.2,ease:'none'},t0).to(id+' .sw',{rotation:0,duration:.25},t1)};
const jump=(id,t,h)=>{h=h||90;tl.to(id+' .sw',{scaleY:.9,scaleX:1.05,transformOrigin:'50% 100%',duration:.1},t).to(id,{y:-h,duration:.28,ease:'power2.out'},t+.1).to(id+' .sw',{scaleY:1.05,scaleX:.97,duration:.28},t+.1).to(id+' .arL',{rotation:150,svgOrigin:'96 220',duration:.25},t+.1).to(id+' .arR',{rotation:-150,svgOrigin:'204 220',duration:.25},t+.1).to(id,{y:0,duration:.26,ease:'power2.in'},t+.4).to(id+' .sw',{scaleY:1,scaleX:1,duration:.12},t+.66).to(id+' .arL,'+id+' .arR',{rotation:0,duration:.25},t+.66)};
const bounce=(id,t,n)=>{for(let i=0;i<(n||3);i++)tl.to(id,{y:-26,duration:.14,ease:'power2.out'},t+i*.3).to(id,{y:0,duration:.14,ease:'power2.in'},t+i*.3+.14)};
const wave=(id,t,arm)=>{const a=arm||'.arR',o=a==='.arR'?'204 220':'96 220',s=a==='.arR'?-1:1;tl.to(id+' '+a,{rotation:s*150,svgOrigin:o,duration:.2},t);for(let i=0;i<4;i++)tl.to(id+' '+a,{rotation:s*(i%2?150:115),svgOrigin:o,duration:.14},t+.2+i*.14);tl.to(id+' '+a,{rotation:0,svgOrigin:o,duration:.25},t+.9)};
const point=(id,t,arm,hold)=>{const a=arm||'.arL',o=a==='.arR'?'204 220':'96 220',s=a==='.arR'?-1:1;tl.to(id+' '+a,{rotation:s*105,svgOrigin:o,duration:.18,ease:'back.out(2)'},t).to(id+' '+a,{rotation:0,svgOrigin:o,duration:.25},t+(hold||.9))};
const shrug=(id,t)=>{tl.to(id+' .arL',{rotation:30,svgOrigin:'96 220',duration:.15},t).to(id+' .arR',{rotation:-30,svgOrigin:'204 220',duration:.15},t).to(id+' .hd',{y:6,rotation:5,svgOrigin:'150 190',duration:.15},t).to(id+' .arL,'+id+' .arR',{rotation:0,duration:.3},t+.7).to(id+' .hd',{y:0,rotation:0,duration:.3},t+.7)};
const spin=(id,t)=>{tl.to(id+' .sw',{scaleX:-1,duration:.18,ease:'none'},t).to(id+' .sw',{scaleX:1,duration:.18,ease:'none'},t+.18).to(id+' .sw',{scaleX:-1,duration:.18,ease:'none'},t+.36).to(id+' .sw',{scaleX:1,duration:.18,ease:'none'},t+.54)};
const lean=(id,deg,t,d)=>tl.to(id+' .sw',{rotation:deg,duration:d||.3,ease:'sine.inOut'},t);
const moonwalk=(id,x0,x1,t0,t1)=>{tl.fromTo(id,{opacity:1,x:x0},{opacity:1,x:x1,duration:t1-t0,ease:'none',immediateRender:false},t0);let k=0;for(let t=t0;t<t1;t+=.32,k++){tl.to(id+' .lgL',{x:(k%2?-14:14),duration:.16,ease:'sine.inOut'},t).to(id+' .lgR',{x:(k%2?14:-14),duration:.16,ease:'sine.inOut'},t)}lean(id,-7,t0,.2);lean(id,0,t1,.2)};
const nod=(id,t,n)=>{for(let i=0;i<(n||2);i++)tl.to(id+' .hd',{y:8,rotation:3,svgOrigin:'150 190',duration:.12},t+i*.25).to(id+' .hd',{y:0,rotation:0,duration:.12},t+i*.25+.12)};
const flyIn=(q,x0,y0,x1,y1,t,d)=>tl.fromTo(q,{opacity:0,x:x0,y:y0,rotation:-40},{opacity:1,x:x1,y:y1,rotation:0,duration:d||.5,ease:'back.out(1.5)',immediateRender:false},t);
const dropFall=(q,t,dist)=>tl.fromTo(q,{opacity:0,y:-300},{opacity:1,y:dist||0,duration:.5,ease:'bounce.out',immediateRender:false},t);

// ---- backdrop photos: hard cut + punch zoom + slow drift
const im=document.querySelectorAll('#bg img.ph'),dm=document.querySelectorAll('#bg img.dp');
X.bg.forEach((t,i)=>{if(!i)return;tl.set(im[i],{opacity:1},t).set(im[i-1],{opacity:0},t+.01);if(!X.rev[i])tl.fromTo('#bg',{scale:1.07},{scale:1,duration:.22,ease:'power3.out',immediateRender:false},t)});
// 3D photo camera: near things move more than far things (depth maps from depth.py). Every third cut opens from near to far.
(()=>{const cv=document.getElementById('cam'),gl=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});if(!gl){cv.remove();return}
const sh=(k,c)=>{const o=gl.createShader(k);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;out vec2 p;void main(){p=a*.5;gl_Position=vec4(a,0,1);}`));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 p;out vec4 c;uniform sampler2D I,Z;uniform vec2 cov,off;uniform float z,flat_,rev;
vec2 at(float l){return p/(1.09+z*l)-off*(l-.45);}
vec2 uv(vec2 q){return clamp(vec2(.5+q.x*cov.x,.5-q.y*cov.y),.002,.998);}
void main(){vec2 q=at(.45);float d=.5;if(flat_<.5){float l=1.,pl=1.,pd=0.;for(int i=0;i<24;i++){l=1.-float(i)/23.;d=textureLod(Z,uv(at(l)),0.).r;if(d>=l)break;pl=l;pd=l-d;}float k=pd/max(pd+d-l,1e-4);l=mix(pl,l,clamp(k,0.,1.));q=at(l);}
float A=1.;vec3 g=texture(I,uv(q)).rgb;if(rev<1.){float e=1.25-rev*1.5;A=smoothstep(e-.02,e+.05,d+.12*length(p));g+=vec3(.95,.65,.25)*(1.-smoothstep(0.,.13,abs(d+.12*length(p)-e)))*.55;}c=vec4(g*A,A);}`));
gl.linkProgram(P);gl.useProgram(P);const U=n=>gl.getUniformLocation(P,n),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
gl.uniform1i(U('I'),0);gl.uniform1i(U('Z'),1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const T={},tex=(e,k)=>{if(T[k])return T[k];if(!e.complete||!e.naturalWidth)return null;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e);}catch(x){return null}gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return T[k]=t};
const MV=[[.026,0,.02,.12],[-.026,.004,.1,.03],[0,.018,.02,.17],[.024,-.01,.09,.09],[-.02,-.014,.03,.14]];
const one=(i,t,rev)=>{const a=tex(im[i],'p'+i),flat=X.flat[i],z=flat?a:tex(dm[i],'d'+i);if(!a||!z)return false;const t0=X.bg[i],t1=X.bg[i+1]||D,u=Math.min(1.1,(t-t0)/Math.max(1.6,t1-t0)),m=MV[(i*2+(X.seed||0))%5],w=im[i].naturalWidth/im[i].naturalHeight,v=X.PW/X.PH;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,z);
 if(flat&&v<1&&w>v)gl.uniform2f(U('cov'),.66,.66*w/v);else gl.uniform2f(U('cov'),w>v?v/w:1,w>v?1:w/v);gl.uniform2f(U('off'),flat?0:m[0]*(1-2*u),flat?0:m[1]*(1-2*u));gl.uniform1f(U('z'),flat?(v>1&&X.scr&&X.scr[i]?-.09+.03*u:-.06+.05*u):m[2]+(m[3]-m[2])*u);gl.uniform1f(U('flat_'),flat?1:0);gl.uniform1f(U('rev'),rev);gl.drawArrays(gl.TRIANGLES,0,3);return true};
const draw=()=>{const t=tl.time();let i=0;while(i+1<X.bg.length&&X.bg[i+1]<=t+1e-4)i++;const r=X.rev[i]?(t-X.bg[i])/.42:1;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(r<1)one(i-1,t,1);const ok=one(i,t,Math.min(1,r));cv.style.opacity=ok?1:0};
const v={x:0};tl.fromTo(v,{x:0},{x:1,duration:D,ease:'none',onUpdate:draw},0);[...im,...dm].forEach(e=>e.complete||e.addEventListener('load',draw));addEventListener('load',draw);draw()})();
document.querySelectorAll('.fl').forEach((e,i)=>{for(let t=H(i,1)*1.5;t<D;t+=2.6+H(i,3)){if(X.scr&&X.bg.some((b,j)=>X.scr[j]&&b<t+2&&(X.bg[j+1]||D)>t))continue;/* no floating signs over drawn screens */tl.fromTo(e,{opacity:0,y:30,rotation:-12},{opacity:.85,y:-80,rotation:12,duration:.9,ease:'sine.out',immediateRender:false},t).to(e,{opacity:0,y:-150,duration:1.1,ease:'sine.in'},t+.9)}});
tl.fromTo('.tick div',{x:0},{x:-55*D,duration:D,ease:'none'},0);
// ---- cards
X.ev.forEach(o=>{if(o.k==='card'){const {q,t,e,r}=o;
  if(o.ran){tl.set(q,{opacity:1},t);document.querySelectorAll(q+' i').forEach((x,i)=>tl.fromTo(x,{opacity:0,scale:1.8,y:-30},{opacity:1,scale:1,y:0,duration:.18,ease:'back.out(2)',immediateRender:true},t+i*.05))}
  else if(o.list){tl.set(q,{opacity:1},t);document.querySelectorAll(q+' .lst>div').forEach((x,i)=>tl.fromTo(x,{opacity:0,x:i%2?160:-160},{opacity:1,x:0,duration:.24,ease:'back.out(1.6)',immediateRender:true},o.list[i]))}
  else if(o.five){tl.set(q,{opacity:1},t);document.querySelectorAll(q+' .five>div').forEach((x,i)=>{const v=x.querySelector('b'),g=x.querySelector('svg'),f=x.querySelector('i').textContent,has=v.textContent.trim();
    const z0=t<.03;/* first frame of the film is never empty */tl.fromTo(g,{opacity:z0?1:0,y:z0?0:120},{opacity:1,y:0,duration:.3,ease:'back.out(1.6)',immediateRender:true},t+i*.09).fromTo(x.querySelector('em'),{opacity:z0?1:0},{opacity:1,duration:.12,immediateRender:true},t+i*.09+.1);
    tl.fromTo(v,{opacity:0,scale:1.8},{opacity:has?1:0,scale:1,duration:.2,ease:'back.out(2)',immediateRender:true},o.five[i]);
    if(f!=='fN'&&has)tl.set(x.querySelectorAll('.face'),{opacity:0},o.five[i]).set(x.querySelector('.'+f),{opacity:1},o.five[i]);
    if(f==='fH')for(let k=0;k<3;k++)tl.to(g,{y:-22,duration:.15,ease:'power2.out'},o.five[i]+.05+k*.3).to(g,{y:0,duration:.15,ease:'power2.in'},o.five[i]+.2+k*.3);
    if(f==='fS')tl.to(g,{x:6,duration:.05,yoyo:true,repeat:9},o.five[i]+.05).to(g,{y:14,rotation:i%2?-7:7,transformOrigin:'50% 100%',duration:.3},o.five[i]+.6)})}
  else if(o.bars){tl.set(q,{opacity:1},t);document.querySelectorAll(q+' .bars>div').forEach((x,i)=>{tl.fromTo(x.querySelector('u'),{scaleY:0},{scaleY:1,duration:.5,ease:'back.out(1.4)',immediateRender:true},o.bars[i]);tl.fromTo(x.querySelector('b'),{opacity:0,y:20},{opacity:1,y:0,duration:.25,immediateRender:true},o.bars[i]+.3)})}
  else{const z=t<.03;tl.fromTo(q,{opacity:z?1:0,scale:z?1:1.6,rotation:z?r:r-8},{opacity:1,scale:1,rotation:r,duration:.2,ease:'back.out(2)',immediateRender:z},t);if(o.gag||o.img)tl.to(q,{y:-12,duration:.45,yoyo:true,repeat:Math.max(1,Math.floor((e-t-.3)/.45)-1),ease:'sine.inOut'},t+.25)}
  if(o.cnt&&o.t>.3){const el=document.querySelector(q+' .cnt'),v={x:o.cnt*.7};tl.fromTo(v,{x:o.cnt*.7},{x:o.cnt,duration:.4,ease:'power2.out',immediateRender:false,onUpdate:()=>{el.textContent=o.cnt%1?v.x.toFixed(2):Math.round(v.x).toLocaleString('en-GB')}},t)}
  if(e<D-.05)tl.set(q,{opacity:0},e)}
 if(o.k==='money')document.querySelectorAll(o.q).forEach((x,i)=>{tl.fromTo(x,{opacity:0,y:-330,rotation:-40+i*11},{opacity:1,y:0,rotation:i*13-50,duration:.6,ease:'bounce.out',immediateRender:false},o.t+i*.06).to(x,{opacity:0,y:260,duration:.35,ease:'power2.in'},o.e-.35)})});
// ---- puppets: talk, faces, automatic gestures around the scripted ones
const F={excited:'H',warm:'H',kind:'H',proud:'H',surprised:'S',alarmed:'S',worried:'S',curious:'C',thinking:'T',sceptical:'C',firm:'C',honest:'N',clear:'N',calm:'N'};
// wide video: both characters step aside while a drawn screen is up, so nobody stands on the text
if(X.PW>X.PH&&X.scr&&!X.look){const R=[];X.bg.forEach((t,i)=>{if(!X.scr[i])return;const e=X.bg[i+1]||D,l=R[R.length-1];l&&t-l[1]<1.5?l[1]=e:R.push([t,e])});R.forEach(([t,e])=>{const d=t<.03?0:.3;[['#pS',-80],['#pA',90]].forEach(([p,m])=>{d?tl.to(p,{marginLeft:m,duration:d,ease:'power2.out'},t-.1):tl.set(p,{marginLeft:m},0);if(e<D-.4)tl.to(p,{marginLeft:0,duration:.3,ease:'power2.inOut'},e)})})}
const PP=X.people||['A','S'];PP.forEach((c,i)=>{idle('#p'+c,c==='A'?1:c==='S'?0:.3+i*.23,0,D);flap('#p'+c,c,0,D)});
const busy=Object.fromEntries(PP.map(c=>['#p'+c,[]])),LEN={walk:1.2,run:1,moonwalk:2,wave:1.2,point:1.2,jump:1,bounce:1,nod:.6,shrug:1.1,spin:.8};
const ACT={wave:(p,t)=>wave(p,t),point:(p,t)=>point(p,t,p==='#pA'?'.arR':'.arR',.9),jump:(p,t)=>jump(p,t,80),bounce:(p,t)=>bounce(p,t,3),nod:(p,t)=>nod(p,t,2),shrug,spin,run:(p,t)=>walkIn(p,p==='#pA'?360:-360,0,t,t+.9,1),walk:(p,t)=>walkIn(p,p==='#pA'?360:-360,0,t,t+1.2,0),moonwalk:(p,t)=>{moonwalk(p,0,X.PW>800?250:120,t,t+1.6);tl.to(p,{x:0,duration:.3},t+1.7)}};
X.ev.filter(o=>o.k==='act').forEach(o=>{busy[o.p].push([o.t,o.t+(LEN[o.w]||1)]);ACT[o.w](o.p,o.t)});
const free=(p,t,d)=>!busy[p].some(([a,b])=>t<b+.1&&t+d>a-.1),go=(p,w,t)=>{if(t+LEN[w]<D&&free(p,t,LEN[w])){busy[p].push([t,t+LEN[w]]);ACT[w](p,t)}};
X.lines.forEach((l,i)=>{const s='#p'+l.who,o=s==='#pA'?'#pS':'#pA';face(s,F[l.em]||'N',Math.max(0,l.a-.05));face(o,l.em==='firm'?'S':i%3===1?'C':'N',Math.max(0,l.a));
  const g=['point','nod','wave','shrug','nod'];for(let t=l.a+.25,k=i;t<l.b-.8;t+=2.1,k++){go(s,s==='#pS'&&k%2===0?'bounce':g[k%5],t);if(k%2)go(o,'nod',t+.9)}
  if(l.b-l.a>4)face(o,l.em==='firm'?'T':/excited|warm|proud|relieved|hopeful/.test(l.em)?'H':'C',l.a+(l.b-l.a)*.6);if(l.joke){face(s,'H',l.b);face(o,'H',l.b-.1);go(o,'bounce',l.b);go(s,'nod',l.b+.15)}});
X.ev.filter(o=>o.k==='face').forEach(o=>face(o.p,o.f,o.t+.02));
// ---- captions
X.caps.forEach((c,i)=>{const n=X.caps[i+1],t0=Math.max(0,c[0][0]-.06),t1=Math.min(n?n[0][0]-.07:D,c[c.length-1][1]+.35);tl.set('#c'+i,{opacity:1},t0);if(t1<D-.05)tl.set('#c'+i,{opacity:0},t1);tl.fromTo('#c'+i+' .pill',{scale:.92,y:8},{scale:1,y:0,duration:.12,ease:'back.out(2)',immediateRender:false},t0);c.forEach(([a,b],j)=>{const e=c[j+1]?c[j+1][0]:b+.1;tl.set('#w'+i+'_'+j,{color:'#F2A541'},a).set('#w'+i+'_'+j,{color:'#F4EDE1'},e)})});
tl.to({},{duration:D},0);window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
