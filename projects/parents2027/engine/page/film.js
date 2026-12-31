// fast photo engine: one WebGL quad (picture A, picture B, a transition between them) + HTML layers. Everything is a pure function of t.
const $=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,p)=>a+(b-a)*p,out3=p=>1-Math.pow(1-cl(p),3),io=p=>{p=cl(p);return p*p*(3-2*p)},back=p=>{p=cl(p);const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
function W(l,w){const L=TL.lines[l];if(w==null)return L.start;if(typeof w=='number')return L.start+w;let[q,n]=w.split('/'),o=0;n=+(n||1);q=nz(q);if(q=='end')return L.end+(w.includes('+')?0:0);for(const[a,x]of L.words)if(nz(x)==q&&++o==n)return a;(window.MISS=window.MISS||[]).push(l+':'+w);return L.start}
let RG=[],SH=[],NM=[],KS=[],DM=[],SFX=[];
const TR=['whipL','zoom','flash','wipe','whipR','glitch','strips','whipU','circle','spin','flash','zoom'],TI={cut:0,whipL:1,whipR:2,whipU:3,zoom:4,flash:5,glitch:6,strips:7,wipe:8,spin:9,circle:10},TD={cut:0,whipL:.3,whipR:.3,whipU:.3,zoom:.34,flash:.26,glitch:.24,strips:.38,wipe:.36,spin:.34,circle:.36};
// S(line, word, picture, options)
function S(l,w,i,o={}){SH.push({t:W(l,w)+(o.d||0),i,o,l})}
// N(line, word, rank, name, kind, face, label, options): name badge + face
function N(l,w,rank,name,kind,face,who,o={}){const t=W(l,w)+(o.d||0);NM.push({t,rank,name,kind,o});if(face){SH.push({t,i:face,l,o:{x:.72,face:1,...o}});who&&KS.push({t:t+.18,who,l,end:'shot'})}}
// P(line, ['key','key@word','key@word/2', ...]) : pictures of a line; those without a word are spread evenly on the word starts
function P(l,L){const w=TL.lines[l].words.map(x=>x[0]),E=TL.lines[l+1]?TL.lines[l+1].start:TL.dur;const A=L.map((x,i)=>{const[k,q]=(typeof x=='string'?x:x[0]).split('@');return{k,o:typeof x=='string'?{}:x[1]||{},t:q?W(l,q):i?null:TL.lines[l].start,fix:!!q||!i}});
for(let i=0;i<A.length;i++)if(A[i].t==null){let j=i;while(j<A.length&&A[j].t==null)j++;const a=A[i-1].t,b=j<A.length?A[j].t:E,n=j-i+1;for(let m=i;m<j;m++){const g=a+(b-a)*(m-i+1)/n,c=w.filter(x=>x>A[m-1].t+.55&&x<b-.5);A[m].t=c.length?c.reduce((p,x)=>Math.abs(x-g)<Math.abs(p-g)?x:p):g}}
const q=A.filter((a,i)=>!i||(i+1<A.length?A[i+1].t:E)-a.t>=.5);for(const a of q)SH.push({t:a.t,i:a.k,o:a.o,l})}
let XS=[];function X(l,w){XS.push(W(l,w))}
function K(l,w,txt,c='y',o={}){KS.push({t:W(l,w)+(o.d||0),txt,c,o,l,dur:o.dur||1.3})}
function D(l,w,l2,w2,f,o={}){DM.push({a:W(l,w)+(o.d||0),b:W(l2,w2)+(o.e||0),f,full:o.full})}
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,B;uniform vec4 a0,a1,a2,b0,b1,b2;uniform float P,T,seed;uniform int ty;
const float R=16./9.;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
vec2 mir(vec2 u){return 1.-abs(1.-mod(u,2.));}
vec3 gr(vec3 c,float g){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.35);
 if(g>.5&&g<1.5)c=vec3(l)*1.05;else if(g>1.5&&g<2.5)c=mix(vec3(.05,.0,.01),vec3(1.,.13,.16),pow(l,.9))+pow(l,4.)*.55;else if(g>2.5&&g<3.5)c=mix(vec3(.03,.05,.12),vec3(1.,.86,.3),l);else if(g>3.5)c*=.5;return c;}
// s0=(ar,cx,cy,zoom) s1=(mode,cardx,cardh,tilt) s2=(lod,grade,roll,cardy)
vec3 pic(sampler2D t,vec2 u,vec4 s0,vec4 s1,vec4 s2){float ar=s0.x;u=mir(u);
 vec2 p=(u-.5);p.x*=R;float r=s2.z;p=mat2(cos(r),-sin(r),sin(r),cos(r))*p;
 if(s1.x<.5){p/=s0.w;float f=ar>R?1.:ar/R;p*=f;return gr(textureLod(t,clamp(vec2(s0.y+p.x/ar,s0.z+p.y),.001,.999),s2.x).rgb,s2.y);}
 vec2 b=p/1.35;float f=ar>R?1.:ar/R;b*=f;vec3 c=gr(textureLod(t,clamp(vec2(.5+b.x/ar,.45+b.y),0.,1.),5.2).rgb,s2.y)*.36;
 vec2 q=(u-.5);q.x*=R;q-=vec2((s1.y-.5)*R,s2.w);float g=s1.w;vec2 e=mat2(cos(g),sin(g),-sin(g),cos(g))*q;float H=s1.z*s0.w,Wd=H*ar;
 vec2 d=abs(e-vec2(.012,.02))-vec2(Wd,H)*.5;float sh=length(max(d,0.));c*=1.-.62*exp(-sh*sh*900.);
 vec2 k=abs(e)-vec2(Wd,H)*.5;float m=max(k.x,k.y);if(m<.0095)c=vec3(.985,.975,.94);if(m<0.)c=gr(textureLod(t,vec2(.5+e.x/Wd,.5+e.y/H),s2.x).rgb,s2.y);return c;}
vec3 PA(vec2 u){return pic(A,u,a0,a1,a2);}vec3 PB(vec2 u){return pic(B,u,b0,b1,b2);}
void main(){vec3 c=vec3(0);float p=P;float e=p<.5?4.*p*p*p:1.-pow(-2.*p+2.,3.)/2.;float sp=sin(p*3.14159);
 if(ty==0){c=PA(v);}
 else if(ty<=3){const int n=11;for(int i=0;i<n;i++){float k=(float(i)/float(n-1)-.5)*.34*sp;vec2 u=v;float s;if(ty==1){s=v.x+e+k;c+=s<1.?PA(vec2(s,v.y)):PB(vec2(s-1.,v.y));}else if(ty==2){s=v.x-e+k;c+=s>0.?PA(vec2(s,v.y)):PB(vec2(s+1.,v.y));}else{s=v.y+e+k;c+=s<1.?PA(vec2(v.x,s)):PB(vec2(v.x,s-1.));}}c/=11.;}
 else if(ty==4){const int n=11;float z=p<.5?1.+2.6*e:.45+.55*e;for(int i=0;i<n;i++){float k=1.+(float(i)/10.-.5)*.5*sp;vec2 u=(v-.5)/(z*k)+.5;c+=p<.5?PA(u):PB(u);}c/=11.;c+=sp*sp*.12;}
 else if(ty==5){c=mix(PA(v),PB(v),smoothstep(.35,.65,p));float l=exp(-pow((v.x+.35*(v.y-.5)-lerp_(p)),2.)*9.);c+=l*sp*vec3(1.35,.72,.28)+sp*sp*vec3(.75,.66,.5);}
 else if(ty==6){float row=floor(v.y*18.);float q=h(vec2(row,floor(p*7.)+seed));float s=(q-.5)*.34*sp*step(.35,q);bool bb=h(vec2(row,seed+3.))<p*1.25-.1;vec2 u=v+vec2(s,0);float d=.022*sp;
  c=bb?vec3(PB(u+vec2(d,0)).r,PB(u).g,PB(u-vec2(d,0)).b):vec3(PA(u+vec2(d,0)).r,PA(u).g,PA(u-vec2(d,0)).b);c+=step(.93,h(vec2(row,floor(p*9.))))*sp*.35;}
 else if(ty==7){float n=8.,i=floor(v.x*n),k=clamp(p*1.7-i/n*.7,0.,1.);k=k*k*(3.-2.*k);float s=mod(i,2.)<.5?1.:-1.;float y=v.y+s*k;bool bb=s>0.?y>1.:y<0.;c=bb?PB(vec2(v.x,y-s)):PA(vec2(v.x,y));c*=1.-.35*sp*smoothstep(.42,.5,abs(fract(v.x*n)-.5));}
 else if(ty==8){float x=v.x*1.+v.y*.28,q=e*1.6-.16;c=x<q?PB(v):PA(v);if(abs(x-q-.035)<.035)c=vec3(1.,.82,.12);if(abs(x-q-.085)<.016)c=vec3(.91,.067,.176);if(abs(x-q-.125)<.008)c=vec3(1);}
 else if(ty==9){const int n=11;for(int i=0;i<n;i++){float g=(e*1.6+(float(i)/10.-.5)*.45*sp)*1.;vec2 q=v-.5;q.x*=R;float g2=p<.5?g:g-1.6;float z=1.+.5*sp;q=mat2(cos(g2),-sin(g2),sin(g2),cos(g2))*q/z;q.x/=R;c+=p<.5?PA(q+.5):PB(q+.5);}c/=11.;}
 else {vec2 q=v-.5;q.x*=R;float d=length(q),r=e*1.12;c=d<r?PB((v-.5)/(1.25-.25*e)+.5):PA(v);if(d>r&&d<r+.03*sp)c=vec3(1.,.82,.12);if(d>r+.03*sp&&d<r+.055*sp)c=vec3(.91,.067,.176);}
 vec2 q=v-.5;c*=1.-.55*pow(dot(q,q)*1.55,1.4);o=vec4(c,1);}`.replace('void main(){vec3','float lerp_(float x){return -.25+1.5*x;}\nvoid main(){vec3');
let gl,U={},TX={},use=0;
function initGL(){gl=$('#gl').getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of['A','B','a0','a1','a2','b0','b1','b2','P','T','seed','ty'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1)}
// FILL(): long shots are cut at a word start and get an unused picture of the same region (POOL in spec.js); never while a label of that shot is up, never under a map or list
function FILL(){SH.sort((a,b)=>a.t-b.t);const used=new Set(SH.map(s=>s.i)),add=[],need=[];SH.forEach((s,i)=>{const e=i+1<SH.length?SH[i+1].t:TL.dur,mx=s.o.hold?9:1.6;let a=s.t,cur=s;if(e-a<=mx||s.l>=TL.lines.length-1)return;const w=TL.lines.flatMap(l=>l.words.map(x=>x[0])).filter(t=>t>a+.68&&t<e-.6),busy=t=>KS.some(k=>k.t<t&&t<k.t+Math.min(k.dur,1.3))||RG.some(k=>k.t-.05<t&&t<k.t+Math.min(k.dur,1.5))||DM.some(d=>d.full&&t>d.a-.1&&t<d.b-.05);
for(const pool of(POOL(s.l))){while(e-a>mx){const c=w.filter(t=>t>a+.68&&t<e-.6&&!busy(t));if(!c.length)break;const k=pool.find(k=>!used.has(k)&&PICS[k]);if(!k)break;const g=a+Math.min(1.35,(e-a)/2),t=c.reduce((p,x)=>Math.abs(x-g)<Math.abs(p-g)?x:p);used.add(k);if(cur&&[...KS,...RG].some(q=>q.t>=t-.02&&q.t<e)&&![...KS,...RG].some(q=>q.t<t-.02&&q.t>=a-.05)&&!DM.some(d=>d.full&&d.a<a+.5&&d.b>a+.5)){const o=cur.o;add.push({t,i:cur.i,o:{...o,tr:undefined},l:s.l});cur.i=k;cur.o={tr:o.tr};cur=add[add.length-1]}else{const n={t,i:k,o:{auto:1},l:s.l};add.push(n);cur=null}a=t}}if(e-a>mx&&!DM.some(d=>d.full&&d.a<a+1&&d.b>e-1))need.push(s.l+':'+(e-a).toFixed(1))});SH.push(...add);window.FILLED=[add.length,need.join(' ')]}
function init(){SPEC();FILL();initGL();SH.sort((a,b)=>a.t-b.t);SH=SH.filter((x,i)=>!i||i+1>=SH.length||SH[i+1].t-x.t>=.45);NM.sort((a,b)=>a.t-b.t);SH[0].t=0;
for(let i=1;i<SH.length-1;i++)if(SH[i].t-SH[i-1].t<.3&&!SH[i].o.burst)SH[i].t=SH[i-1].t+.3;
let q=0,pv='';SH.forEach((s,i)=>{s.k=i;s.b=i+1<SH.length?SH[i+1].t:TL.dur;const P=PICS[s.i];if(!P){(window.NOPIC=window.NOPIC||[]).push(s.i);s.i=Object.keys(PICS)[i%5]}s.ar=PICS[s.i][0]/PICS[s.i][1];s.h=PICS[s.i][1];s.card=s.o.m?s.o.m=='c':s.ar<1.12||PICS[s.i][0]<700||s.o.face;let n=s.o.tr;if(!n){n=s.o.burst?'cut':TR[q++%TR.length]}s.tr=n;s.td=Math.min(TD[n],(i?s.t-SH[i-1].t:1)*.75,(s.b-s.t)*.75);if(i)SFX.push([s.t-s.td/2,n=='cut'?'click':n])});
NM.forEach((n,i)=>{n.b=i+1<NM.length?NM[i+1].t:TL.dur;for(const x of XS)if(x>n.t+.3&&x<n.b)n.b=x;const s=SH.filter(s=>s.t>n.t+.35)[0];n.fly=n.o.hold?n.t+n.o.hold:Math.min(Math.max(s?s.t:n.t+1.6,n.t+.75),n.b-.35);SFX.push([n.t,'slap'])});
for(const k of KS){if(k.end){const s=SH.filter(s=>s.t<=k.t+.01).pop();k.dur=s.b-k.t;}else SFX.push([k.t,'pop'])}
for(const k of KS)if(!k.who&&k.c!='h'&&!k.o.keep){const s=SH.find(s=>s.t>k.t+.7);if(s&&s.t<k.t+k.dur)k.dur=s.t-k.t+.06}
for(const k of KS)if(k.o&&k.o.cap){const s=SH.filter(s=>s.t<=k.t+.05).pop();k.dur=Math.min(k.dur,s.b-k.t-.02)}
for(const k of KS)if(!k.who&&k.c!='h')for(const j of KS)if(!j.who&&j.c!='h'&&j.t>k.t+.05&&j.t<k.t+k.dur&&(j.o.x||.5)==(k.o.x||.5)&&Math.abs((j.o.y||.42)-(k.o.y||.42))<.2)k.dur=j.t-k.t;
const o=$('#ov');KS.forEach((k,i)=>{const e=document.createElement('div');e.className=k.who?'who':'k '+k.c;e.innerHTML=k.who||k.txt;if(k.o&&k.o.s)e.style.fontSize=k.o.s+'px';o.append(e);k.e=e});
NM.forEach(n=>{const e=document.createElement('div');e.className='bdg';e.innerHTML=plate(n.rank,n.name);o.append(e);n.e=e});

DM.forEach(d=>{d.e=document.createElement('div');d.e.style.cssText='position:absolute;inset:0';$('#dom').append(d.e);d.f.make&&d.f.make(d.e,d)});
$('#ticks').innerHTML='<i></i>'.repeat(17);let j=0;const all=TL.lines.flatMap(l=>l.words);TL.caps.forEach(c=>{const n=c[2].split(' ').length;c.w=all.slice(j,j+n);j+=n});SFX.sort((a,b)=>a[0]-b[0])}
function badge(n){return n}
function plate(r,n){const s=Math.min(190,1900/Math.max(n.length,6));return`<div class=pl><u><s>No</s>${r}</u><span style="font-size:${s}px">${n}</span></div>`}
function need(a,b){return[...new Set(SH.filter(s=>s.t<b+.5&&s.b>a-.5).map(s=>s.i))]}
async function load(n){for(const k of n){if(TX[k])continue;const im=new Image;im.src='pic/'+k+'.jpg';try{await im.decode()}catch(e){(window.BAD=window.BAD||[]).push(k);continue}const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);TX[k]=t}for(const k in TX)if(!n.includes(k)){gl.deleteTexture(TX[k]);delete TX[k]}const s=[];for(const d of DM)if(d.imgs)for(const u of d.imgs){const im=new Image;im.src=u;s.push(im.decode().catch(()=>{}))}await Promise.all(s)}
function cam(s,t){const o=s.o,dt=Math.max(-.2,t-s.t),L=Math.max(.6,s.b-s.t),dir=(o.z&&o.z[1]<o.z[0])||(!o.z&&s.k%2)?-1:1,z0=o.z?lp(o.z[0],o.z[1],cl(dt/L)):dir>0?1.04+.035*dt:1.04+.035*Math.max(0,L-dt),kick=.1*Math.exp(-7*Math.max(0,dt));let hit=0;for(const n of NM)if(t>=n.t&&t<n.t+.6)hit+=.035*Math.exp(-9*(t-n.t))*Math.cos((t-n.t)*26);
let z=(z0+kick+hit),fx=o.f?o.f[0]:.5,fy=o.f?o.f[1]:.42;if(o.f&&o.f.length>2){fx=lp(o.f[0],o.f[2],io(dt/L));fy=lp(o.f[1],o.f[3],io(dt/L))}else fx+=(rnd(s.k)-.5)*.03*dt;
const R=16/9,f=s.ar>R?1:s.ar/R,hw=.5*R*f/z/s.ar,hh=.5*f/z;fx=cl(fx,hw,1-hw);fy=cl(fy,hh,1-hh);
const m=s.card?1:0,H=Math.min(.84,(o.w||1.02)/s.ar)*(o.h||1),tilt=(o.tilt!=null?o.tilt:(rnd(s.k+9)-.5)*.09)+.012*dt,rise=.05*Math.exp(-6*Math.max(0,dt));
return[[s.ar,fx,fy,m?z*.96:z],[m,(o.x||(0?.61:.5)),H,tilt],[Math.max(0,Math.log2(m?s.h/(1080*H):s.h*f/(1080*z))),{bw:1,red:2,gold:3,dark:4}[o.g]||0,(rnd(s.k+4)-.5)*.012*dt*(m?0:1),(o.y||-.035)+rise]]}
function bind(u,s,t){gl.activeTexture(gl['TEXTURE'+u]);gl.bindTexture(gl.TEXTURE_2D,TX[s.i]||null);const c=cam(s,t),n=u?'b':'a';c.forEach((v,i)=>gl.uniform4f(U[n+i],...v))}
function seek(t){let i=SH.length-1;while(i>0&&SH[i].t-SH[i].td/2>t)i--;const s=SH[i],tr=i>0&&t<s.t+s.td/2;if(tr){bind(0,SH[i-1],t);bind(1,s,t);gl.uniform1i(U.ty,TI[s.tr]);gl.uniform1f(U.P,cl((t-s.t+s.td/2)/s.td))}else{bind(0,s,t);bind(1,s,t);gl.uniform1i(U.ty,0)}gl.uniform1f(U.seed,i);gl.uniform1f(U.T,t);gl.drawArrays(gl.TRIANGLES,0,3);
for(const k of KS){const on=t>=k.t&&t<k.t+k.dur;k.e.style.display=on?'':'none';if(!on)continue;const p=(t-k.t),q=k.t+k.dur-t;if(k.who){k.e.style.transform=`translateX(${(1-out3(p/.22))*600+(1-out3(q/.12))*600}px)`;continue}const o=k.o,x=(o.x==null?.5:o.x)*1920,y=(o.y==null?.42:o.y)*1080,a=o.in||'pop';let sc=1,dx=0,dy=0,ro=o.ro||0,op=1;if(a=='pop'){sc=lp(1.7,1,back(p/.2));op=cl(p/.08)}else if(a=='up'){dy=(1-back(p/.28))*260;op=cl(p/.1)}else if(a=='l'){dx=(1-out3(p/.24))*-900}else if(a=='slow'){sc=.9+.05*p;op=cl(p/.4)}sc*=1+.02*p;if(q<.13){op*=q/.13;sc*=1+.25*(1-q/.13)}sc*=o.sc||1;k.e.style.left=k.e.style.top='0';k.e.style.opacity=op;k.e.style.transform=`translate(${x+dx}px,${y+dy}px) translate(-50%,-50%) rotate(${ro}deg) scale(${sc})`}
let cur=null;NM.forEach(n=>{const on=t>=n.t&&t<n.b;n.e.style.display=on?'':'none';if(!on)return;cur=n;const p=t-n.t,f=io((t-n.fly)/.34),q=n.b-t,z=lp((n.o.z||.86)*lp(1.8,1,back(p/.22)),.4,f),x=lp((n.o.x||590)-590*z,40,f),y=lp((n.o.y||300)-135*z,36,f),r=lp(-3+(1-back(p/.26))*9,0,f)-(q<.14?0:0);const ox=q<.14?-(1-q/.14)*700:0;n.e.style.opacity=cl(p/.06);n.e.style.transform=`translate(${x+ox}px,${y}px) rotate(${r}deg) scale(${z})`});
let r=18;for(const n of NM)if(n.t<=t)r=n.rank;const live=!!cur;[...$('#ticks').children].forEach((e,i)=>{const n=17-i;e.className=n>r||(!live&&n==r)?'d':n==r?'c':''});
for(const d of DM){const on=t>=d.a&&t<d.b;d.e.style.display=on?'':'none';on&&d.f.draw&&d.f.draw(d.e,t-d.a,d.b-t,t)}
const c=TL.caps.find(c=>t>=c[0]-.02&&t<c[1]);$('#cap').innerHTML=c?c.w.map((w,i)=>{const e=i+1<c.w.length?c.w[i+1][0]:c[1];return`<b class=${t>=w[0]-.03&&t<e-.03?'on':'nx'}>${w[1].replace('&','&amp;')}</b>`}).join(' '):''}
