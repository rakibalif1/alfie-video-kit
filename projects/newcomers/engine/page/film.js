// "paintings that wake up": seek(t) draws one frame. Data: TL (time.js), META (meta.js), S,Y,O,WD,TH,SV (shots.js)
const $=q=>document.querySelector(q),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,u)=>a+(b-a)*u,eo=x=>1-Math.pow(1-cl(x),3),nz=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const L=TL.lines;function at(l,w){if(l>=L.length)return TL.dur;if(w==null)return L[l].start;if(typeof w=='number')return L[l].start+w;if(w=='end')return L[l].end;let [q,n]=w.split('/'),k=0;for(const [a,x] of L[l].words)if(nz(x)==nz(q)&&++k==(+n||1))return a;const m='NOWORD '+l+' '+w;(window.BAD=window.BAD||[]).push(m);return L[l].start}
S.forEach(s=>{s.a=at(s[0],s[1])-(s[2].e??.22)});S.sort((x,y)=>x.a-y.a);S[0].a=0;S.forEach((s,i)=>{s.b=i+1<S.length?S[i+1].a:TL.dur+1;s.o=s[2]});
// short pictures borrow a little time from a long neighbour; pictures with a name label need more
S.forEach(s=>{s.a0=s.a;s.b0=s.b});O.forEach(o=>{if(o.k=='lab'){const t=at(...o.t)+.24,q=S.find(x=>x.a0<=t&&x.b0>t);if(q){q.lab=1;o.q=q}}});
for(let r=0;r<3;r++)S.forEach((s,i)=>{const len=x=>x.b-x.a,want=s.lab?2.5:1.5,keep=x=>x.lab?2.6:2,n=S[i+1],p=S[i-1];if(s.o.quick)return;let m=want-len(s);if(m>.05&&n&&!n.o.quick){const g=Math.max(0,Math.min(m,(n[1]==null?.15:.5)-(s.b-s.b0),len(n)-keep(n)));s.b+=g;n.a+=g;m-=g}if(m>.05&&p&&!p.o.quick&&i>1){const g=Math.max(0,Math.min(m,(WD.some(w=>w.l==p[0])&&s[0]!=p[0]?0:.8)-(s.a0-s.a),len(p)-keep(p)));s.a-=g;p.b-=g}});
// ---------- WebGL painting camera
const gl=$('#gl').getContext('webgl2',{preserveDrawingBuffer:true,antialias:false}),VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`,FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,Ad,B,Bd,N;uniform vec4 cA,cB,gA,gB,xA,xB;uniform vec3 tA,tB;uniform float m,t,edge;
vec3 pic(sampler2D T,sampler2D D,vec4 c,vec4 x,vec4 g,vec3 tint){ // c: cx,cy,zoom,aspect  x: parx,pary,fit,mist  g: exposure,saturation,contrast,lantern
 vec3 k;float S=16./9.;vec2 pp=v;
 if(x.z>.5){vec2 h=vec2(c.z*c.w/S,c.z);vec2 u=(v-c.xy)/h+.5;vec3 bg=textureLod(T,(v-.5)*vec2(min(1.,S/c.w),min(1.,c.w/S))*.8+.5,6.5).rgb*.30;vec2 q=abs(u-.5)-.5;float d=max(q.x*h.x*S,q.y*h.y);bg*=1.-.65*smoothstep(.07,0.,d-.0);k=d<0.?texture(T,u).rgb:bg;float br=smoothstep(.0035,.0015,abs(d+.001));k=mix(k,vec3(.86,.69,.36),br*.8);}
 else{vec2 s=c.w>S?vec2(S/c.w,1.):vec2(1.,c.w/S);s/=c.z;vec2 b=c.xy+(v-.5)*s,u=b;for(int i=0;i<5;i++){float d=texture(D,u).r-.45;u=b-x.xy*d;}k=texture(T,clamp(u,.001,.999)).rgb;}
 float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,g.y);k=(k-.5)*g.z+.5;k*=g.x*tint;
 vec2 q=(v-vec2(.5,.46))*vec2(1.5,1.);float r=length(q);k*=mix(1.,1.14*smoothstep(.98,.12,r)+.20,g.w);
 if(x.w>0.){float f=texture(N,v*vec2(.9,.5)+vec2(t*.012,t*.004)).r*.6+texture(N,v*vec2(1.7,1.1)-vec2(t*.021,0.)).g*.4;k=mix(k,vec3(.66,.72,.76)*(.55+.45*g.x),x.w*smoothstep(.34,.72,f)*(.35+.65*v.y));}
 return k;}
void main(){vec3 a=pic(A,Ad,cA,xA,gA,tA);if(m>0.){vec3 b=pic(B,Bd,cB,xB,gB,tB);float n=texture(N,v*vec2(1.6,.9)).b*.62+texture(N,v*vec2(5.,2.8)).r*.13+length((v-.5)*vec2(1.3,1.))*.34;float k=m*1.25-.08;float w=smoothstep(k-.05,k+.02,n);a=mix(b,a,w);float e=smoothstep(.055,0.,abs(n-k+.015));a+=vec3(1.,.62,.2)*e*edge;}
 o=vec4(clamp(a,0.,1.),1.);}`;
const sh=(y,s)=>{const x=gl.createShader(y);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
const U={};['A','Ad','B','Bd','N','cA','cB','gA','gB','xA','xB','tA','tB','m','t','edge'].forEach(n=>U[n]=gl.getUniformLocation(P,n));['A','Ad','B','Bd','N'].forEach((n,i)=>gl.uniform1i(U[n],i));
function tex(src,mip,rep){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);if(src instanceof Uint8Array)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,Math.sqrt(src.length/4),Math.sqrt(src.length/4),0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);return x}
// smooth tiling noise
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;(()=>{const n=256,a=new Uint8Array(n*n*4);for(let ch=0;ch<3;ch++){const F=new Float32Array(n*n);[4,8,16,32,64].forEach((g,k)=>{const G=[];for(let i=0;i<g*g;i++)G.push(rnd());for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n*g,Y=y/n*g,i=X|0,j=Y|0,f=X-i,h=Y-j,u=f*f*(3-2*f),w=h*h*(3-2*h),q=(p,r)=>G[((r%g)*g)+(p%g)];F[y*n+x]+=lp(lp(q(i,j),q(i+1,j),u),lp(q(i,j+1),q(i+1,j+1),u),w)/2**(k+.6)}});let lo=9,hi=-9;for(const f of F){lo=Math.min(lo,f);hi=Math.max(hi,f)}for(let i=0;i<n*n;i++)a[i*4+ch]=(F[i]-lo)/(hi-lo)*255}for(let i=0;i<n*n;i++)a[i*4+3]=255;window.NT=tex(a,1,1)})();
const FLAT=tex(new Uint8Array([115,115,115,255]));const IM={},TX={};
window.load=async names=>{for(const n of names){if(IM[n])continue;const g=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});const [i,d]=await Promise.all([g('ph/'+n+'.jpg'),g('ph/d_'+n+'.jpg')]);if(!i){(window.BAD=window.BAD||[]).push('NOPHOTO '+n);continue}IM[n]=[i,d]}};
function T(n){if(!IM[n])return null;if(!TX[n]){const k=Object.keys(TX);if(k.length>8){const z=k[0];gl.deleteTexture(TX[z].t);if(TX[z].d!==FLAT)gl.deleteTexture(TX[z].d);delete TX[z]}const [i,d]=IM[n];TX[n]={t:tex(i,1),d:d?tex(d):FLAT,ar:i.naturalWidth/i.naturalHeight,flat:!d}}else{const x=TX[n];delete TX[n];TX[n]=x}return TX[n]}
const GR={n:[1,1,1.04,[1,1,1],.72],warm:[.96,.92,1.02,[1.06,1,.9],.8],cold:[.92,.8,1.08,[.86,.97,1.12],.8],sepia:[.9,.35,1.04,[1.1,1,.82],.8],dark:[.72,.8,1.1,[.95,.98,1.06],.95],fire:[.92,.98,1.08,[1.18,.92,.72],.95],flat:[1,1,1,[1,1,1],.35],bw:[1.02,.1,1.08,[1.06,1,.9],.75]};
function cam(s,t){const o=s.o,u=cl((t-s.a)/(s.b-s.a+.6)),c=o.c||[.5,.5,1.06,.5,.5,1.2],x=T(o.i),punch=.03*Math.exp(-Math.max(0,t-s.a)*3),e=u*.7+.3*u*u*(3-2*u);let z=lp(c[2],c[5],e)*(1+punch),cx=lp(c[0],c[3],e),cy=lp(c[1],c[4],e);
 if(!o.fit){const S=16/9,wx=(x.ar>S?S/x.ar:1)/z/2,wy=(x.ar>S?1:x.ar/S)/z/2;cx=cl(cx,wx+.004,1-wx-.004);cy=cl(cy,wy+.004,1-wy-.004)}
 const p=(o.p??1)*.030/z,g=GR[o.g||'n'];return{c:[cx,cy,z,x.ar],x:[p*lp(-1,1,u),p*.35*lp(.6,-.6,u),o.fit?1:0,o.mist||0],g:[g[0]*(o.x||1),g[1],g[2],o.l??g[4]],t:g[3],T:x}}
function bind(u,x){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x)}
function glDraw(A,B,m,t,edge){const a=cam(A,t),b=B?cam(B,t):a;bind(0,a.T.t);bind(1,a.T.d);bind(2,b.T.t);bind(3,b.T.d);bind(4,NT);gl.uniform4fv(U.cA,a.c);gl.uniform4fv(U.cB,b.c);gl.uniform4fv(U.xA,a.x);gl.uniform4fv(U.xB,b.x);gl.uniform4fv(U.gA,a.g);gl.uniform4fv(U.gB,b.g);gl.uniform3fv(U.tA,a.t);gl.uniform3fv(U.tB,b.t);gl.uniform1f(U.m,B?m:0);gl.uniform1f(U.t,t);gl.uniform1f(U.edge,edge);gl.drawArrays(gl.TRIANGLES,0,3)}
// ---------- real relief globe (Natural Earth raster, public domain) in its own WebGL canvas
const EC=document.createElement('canvas');EC.width=1920;EC.height=1080;const eg=EC.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});const EU={};
(()=>{const sh=(y,s)=>{const x=eg.createShader(y);eg.shaderSource(x,s);eg.compileShader(x);if(!eg.getShaderParameter(x,eg.COMPILE_STATUS))throw Error(eg.getShaderInfoLog(x));return x},P=eg.createProgram();
eg.attachShader(P,sh(eg.VERTEX_SHADER,`#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5)*vec2(1920.,1080.);gl_Position=vec4(p,0.,1.);}`));
eg.attachShader(P,sh(eg.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D E;uniform float R,lo,la,dog,t;const float PI=3.14159265;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*9.1)*.08;}
vec3 T(vec2 d,float l){return textureLod(E,vec2((d.x+130.)/260.,(90.-d.y)/150.),l).rgb;}
float isl(vec3 c){return smoothstep(-.24,-.12,c.r-c.b);}
vec3 lnd(vec3 c){float l=dot(c,vec3(.3,.59,.11));vec3 k=mix(vec3(l),c,.62);k=(k-.76)*1.8+.56;return clamp(k*vec3(1.05,.97,.80),0.,1.);}
void main(){vec2 q=(v-vec2(960.,520.))/R;float r2=dot(q,q);if(r2>1.){o=vec4(0.);return;}float z=sqrt(1.-r2),y=-q.y;float la1=asin(clamp(z*sin(la)+y*cos(la),-1.,1.)),lo1=lo+atan(q.x,z*cos(la)-y*sin(la));vec2 d=vec2(lo1,la1)*180./PI;d.x=mod(d.x+180.,360.)-180.;
 float px=57.29578/R/max(z,.25)*30.,lv=max(0.,log2(px));vec3 c=T(d,lv);float L=isl(c);
 float l=dot(c,vec3(.3,.59,.11));vec3 sea=vec3(.055,.20,.245)*(.55+1.6*(l-.42)*1.6)+vec3(.0,.02,.03);
 float glow=isl(T(d,lv+4.5));sea+=vec3(.10,.22,.22)*glow;sea*=.9+.2*fb(d*3.+t*.05);
 if(dog>0.){vec2 k=d*vec2(.6,1.);float f=0.;vec3 b[8];b[0]=vec3(2.4,51.6,.75);b[1]=vec3(2.6,52.9,1.25);b[2]=vec3(1.2,54.2,1.15);b[3]=vec3(3.4,54.4,1.6);b[4]=vec3(5.6,54.6,1.5);b[5]=vec3(6.8,55.3,1.2);b[6]=vec3(4.6,53.4,1.2);b[7]=vec3(3.6,55.6,1.1);for(int i=0;i<8;i++){vec2 e=k-b[i].xy*vec2(.6,1.);f+=b[i].z*b[i].z*.55/(dot(e,e)+.12);}f+=(fb(d*2.3)-.5)*1.7;float th=mix(3.4,1.15,dog),w=smoothstep(th-.05,th+.05,f);
  vec3 g=T(d+vec2(9.5,-3.),lv);vec3 dl=lnd(g)*vec3(.93,.95,.86);dl*=1.-.45*smoothstep(th+.35,th,f);sea=mix(sea,dl,w);sea+=vec3(.10,.22,.22)*smoothstep(th-.5,th,f)*(1.-w);}
 vec3 k=mix(sea,lnd(c),L);k*=1.-.45*L*(1.-L)*4.*.6;
 float sh=mix(.42,1.08,smoothstep(1.,.35,length(q-vec2(-.18,-.22))));k*=mix(1.,sh,smoothstep(1500.,700.,R)*.9+.1);
 float a=smoothstep(1.,1.-3./R,sqrt(r2));o=vec4(k*a,a);}`));
eg.linkProgram(P);if(!eg.getProgramParameter(P,eg.LINK_STATUS))throw Error(eg.getProgramInfoLog(P));eg.useProgram(P);eg.bindBuffer(eg.ARRAY_BUFFER,eg.createBuffer());eg.bufferData(eg.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),eg.STATIC_DRAW);const l=eg.getAttribLocation(P,'p');eg.enableVertexAttribArray(l);eg.vertexAttribPointer(l,2,eg.FLOAT,false,0,0);for(const n of ['R','lo','la','dog','t'])EU[n]=eg.getUniformLocation(P,n)})();
let EOK=0;async function loadEarth(){if(EOK)return;const i=new Image;await new Promise((r,j)=>{i.onload=r;i.onerror=()=>j(Error('no earth.jpg'));i.src='earth.jpg'});eg.bindTexture(eg.TEXTURE_2D,eg.createTexture());eg.texImage2D(eg.TEXTURE_2D,0,eg.RGB,eg.RGB,eg.UNSIGNED_BYTE,i);eg.generateMipmap(eg.TEXTURE_2D);eg.texParameteri(eg.TEXTURE_2D,eg.TEXTURE_MIN_FILTER,eg.LINEAR_MIPMAP_LINEAR);eg.texParameteri(eg.TEXTURE_2D,eg.TEXTURE_WRAP_S,eg.CLAMP_TO_EDGE);eg.texParameteri(eg.TEXTURE_2D,eg.TEXTURE_WRAP_T,eg.CLAMP_TO_EDGE);EOK=1}
{const l0=window.load;window.load=async n=>{await loadEarth();return l0(n)}}
// ---------- threads on the globe
const c2=$('#c2').getContext('2d'),land=topojson.feature(LAND,LAND.objects.land),PR=d3.geoOrthographic().translate([960,520]).clipAngle(90).precision(.4),grat=d3.geoGraticule().step([10,10])();
const DOG={type:'Polygon',coordinates:[[[1.2,51],[2.6,51.2],[4.2,52.2],[5.2,53.6],[7.8,54.2],[8.2,56.4],[5.5,57.2],[2.5,56.6],[0.5,55.8],[-1.2,55],[0,53.6],[.6,52.6],[1.2,51]].reverse()]};
TH.forEach(h=>{h.a=h.t?at(...h.t):0;h.len=0;for(let i=1;i<h.p.length;i++)h.len+=d3.geoDistance(h.p[i-1],h.p[i]);h.f=u=>{let q=h.p;while(q.length>1)q=q.slice(1).map((b,i)=>d3.geoInterpolate(q[i],b)(u));return q[0]}});
function globe(s,t,al){const g=s.o.globe,u=cl((t-s.a)/(s.b-s.a)),e=u*u*(3-2*u),z=Math.exp(lp(Math.log(g[2]),Math.log(g[5]),e)),lo=lp(g[0],g[3],e),la=lp(g[1],g[4],e),R=470*z;PR.rotate([-lo,-la]).scale(R);c2.save();c2.globalAlpha=al;let G=c2.createRadialGradient(960,480,100,960,520,1150);G.addColorStop(0,'#14202b');G.addColorStop(1,'#05070c');c2.fillStyle=G;c2.fillRect(0,0,1920,1080);
 const dk=s.o.dog?(s.o.dog==1?1:1-ss(.05,.8,u)):0;eg.uniform1f(EU.R,R);eg.uniform1f(EU.lo,lo*Math.PI/180);eg.uniform1f(EU.la,la*Math.PI/180);eg.uniform1f(EU.dog,dk);eg.uniform1f(EU.t,t);eg.drawArrays(eg.TRIANGLES,0,3);c2.drawImage(EC,0,0);
 const pa=d3.geoPath(PR);let p=new Path2D(pa(grat));c2.strokeStyle='rgba(243,207,122,.12)';c2.lineWidth=1.3;c2.stroke(p);if(R<1050){c2.beginPath();c2.arc(960,520,R,0,7);c2.strokeStyle='rgba(243,207,122,.6)';c2.lineWidth=3;c2.stroke()}
 c2.lineCap='round';for(const h of TH){let k;const only=s.o.th;if(only){if(!only.includes(h.n))continue}else if(h.a>t&&!s.o.fast)continue;k=s.o.fast?ss(0,1,(t-s.a-.12*TH.indexOf(h))/1.1):eo((t-h.a)/(h.d||1.8));if(k<=0)continue;const hot=(t-h.a)<9||s.o.fast||s.o.hot,lift=cl(h.len*.42,.02,.24),pts=[],n=46;for(let i=0;i<=n;i++){const v=i/n*k,q=h.f(v);if(d3.geoDistance(q,[lo,la])>1.5){pts.push(null);continue}const [x,y]=PR(q),f=1+lift*Math.sin(Math.PI*v)*(h.flat?.0:1);pts.push([960+(x-960)*f,520+(y-520)*f-lift*R*.10*Math.sin(Math.PI*v)])}
  const col='196,40,22';for(const [w,a,c] of hot?[[20,.16,'255,120,60'],[10.5,.95,'255,240,205'],[6,1,col]]:[[6,.6,'255,240,205'],[3,.8,col]]){c2.strokeStyle=`rgba(${c},${a})`;c2.lineWidth=w;c2.beginPath();let on=0;for(const q of pts){if(!q){on=0;continue}on?c2.lineTo(...q):c2.moveTo(...q);on=1}c2.stroke()}
  const dot=(q,r,a)=>{if(!q)return;const g=c2.createRadialGradient(q[0],q[1],0,q[0],q[1],r);g.addColorStop(0,`rgba(255,245,215,${a})`);g.addColorStop(.3,`rgba(255,120,50,${a*.85})`);g.addColorStop(1,`rgba(${col},0)`);c2.fillStyle=g;c2.beginPath();c2.arc(q[0],q[1],r,0,7);c2.fill()};dot(pts[0],hot?22:10,1);if(k<1||hot)dot(pts[n],k<1?34:20,1);
  if(h.l&&pts[0]&&(only||s.o.lab||(t-h.a)<9)&&!s.o.nolab){c2.globalAlpha=al*ss(0,.5,k);c2.font='700 34px Cinzel';c2.textAlign=h.al||'left';c2.lineWidth=9;c2.strokeStyle='rgba(6,10,16,.85)';const X=pts[0][0]+(h.al=='right'?-26:26),Yy=pts[0][1]+(h.dy??12);c2.strokeText(h.l,X,Yy);c2.fillStyle='#fff0c9';c2.fillText(h.l,X,Yy);c2.globalAlpha=al}}
 c2.restore()}
// ---------- people grid
function person(x,y,h,col,a){c2.globalAlpha=a;c2.fillStyle=col;c2.beginPath();c2.arc(x,y-h*.80,h*.155,0,7);c2.fill();c2.beginPath();c2.roundRect(x-h*.2,y-h*.60,h*.4,h*.34,h*.12);c2.fill();c2.beginPath();c2.roundRect(x-h*.135,y-h*.42,h*.27,h*.42,h*.05);c2.fill();c2.globalAlpha=1}
function people(o,t){const [n,cols,h,x0,y0]=o.g,a=ss(0,.5,t-o.a)*(1-ss(-.5,0,t-o.b)),tc=o.tc;c2.save();for(let i=0;i<n;i++){const x=x0+(i%cols)*h*.56,y=y0+((i/cols)|0)*h*1.12+h,r=((i*37)%n)/n,q=r<o.f?ss(0,.6,t-tc-r*1.3):0;if(h<200){c2.shadowColor='rgba(0,0,0,.8)';c2.shadowBlur=8}if(o.gone)person(x,y,h,'#f3cf7a',a*(1-q*.86));else{person(x,y,h,o.c0||'#f3cf7a',a*(1-q));if(q>0)person(x,y,h,o.c1||'#6fb4c9',a*q)}}c2.restore()}
// ---------- weather
function wx(k,t,al){c2.save();const R=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};
 if(k=='ember')for(let i=0;i<70;i++){const v=.03+.06*R(i,1),y=1-((t*v+R(i,2))%1),x=R(i,3)+.02*Math.sin(t*1.3+i);c2.globalAlpha=al*(.25+.7*R(i,4))*Math.sin(Math.PI*y);c2.fillStyle=i%3?'#ffb45a':'#ffe2a0';c2.beginPath();c2.arc(x*1920,y*1080,1.4+3*R(i,5),0,7);c2.fill()}
 if(k=='dust')for(let i=0;i<60;i++){const x=(R(i,1)+t*.008*(R(i,2)-.3))%1,y=(R(i,3)+t*.01*R(i,4)+.02*Math.sin(t*.5+i))%1;c2.globalAlpha=al*.4*R(i,5)*(.6+.4*Math.sin(t+i));c2.fillStyle='#ffe7b8';c2.beginPath();c2.arc(x*1920,y*1080,1+2.6*R(i,6),0,7);c2.fill()}
 if(k=='snow')for(let i=0;i<170;i++){const d=.4+.6*R(i,1),y=(R(i,2)+t*.10*d)%1,x=(R(i,3)+t*.025*d+.012*Math.sin(t*.9+i))%1;c2.globalAlpha=al*.75*d;c2.fillStyle='#fff';c2.beginPath();c2.arc(x*1920,y*1080,1.2+3.4*d*R(i,5),0,7);c2.fill()}
 if(k=='rain'){c2.strokeStyle='#cfe0ea';for(let i=0;i<150;i++){const y=(R(i,2)+t*(1.5+R(i,4)))%1.1,x=(R(i,3)-y*.08+1)%1;c2.globalAlpha=al*.28*R(i,5);c2.lineWidth=1.5;c2.beginPath();c2.moveTo(x*1920,y*1080);c2.lineTo(x*1920-7,y*1080+44);c2.stroke()}}
 if(k=='gulls'){c2.strokeStyle='rgba(240,244,248,.9)';c2.lineCap='round';for(let i=0;i<7;i++){const x=((R(i,1)+t*(.018+.02*R(i,2)))%1.2-.1)*1920,y=(.12+.26*R(i,3)+.02*Math.sin(t*.7+i))*1080,s=10+16*R(i,4),f=Math.sin(t*5.5+i*2)*.5;c2.globalAlpha=al*.8;c2.lineWidth=2.6;c2.beginPath();c2.moveTo(x-s,y-s*f);c2.quadraticCurveTo(x-s*.4,y-s*.5,x,y);c2.quadraticCurveTo(x+s*.4,y-s*.5,x+s,y-s*f);c2.stroke()}}
 c2.restore()}
// ---------- text layers
const FT={Thames:['Metam',.86],street:['Cinzel',.86,700],Thursday:['Uncial',.86],they:['Rune',1.02],beef:['Frak',1.12],refugee:['Fell',1,400,'italic'],curry:['Yatra',.94]};
const SEN=[['On ','Thursday',', ','they',' shared ','beef',' ','curry'],['with a ','refugee',', in a ','street',' by the ','Thames','.']];
const sty=(w)=>{const f=FT[w];return `font-family:${f[0]};font-size:${f[1]}em;font-weight:${f[2]||400};font-style:${f[3]||'normal'}`};
$('#sent').innerHTML=SEN.map(r=>'<div>'+r.map(w=>FT[w]?`<s data-w="${w}"><span class=gold style="${sty(w)}">${w}</span></s>`:w).join('')+'</div>').join('');
WD.forEach(w=>{w.a=at(w.l,w.q);w.el=$(`#sent s[data-w="${w.w}"] span`)});
const DV=O.map(o=>{o.a=at(...o.t);o.b=o.u?at(...o.u):o.a+(o.d||4);if(o.k=='lab'&&!o.u){const q=o.q;if(q){if(o.a<q.a+.1||o.a-q.a0<.45)o.a=q.a+.1;o.b=o.a+(o.d||4);if(o.b>q.b-.05||q.b-o.a<4)o.b=q.b+.02;o.len=o.b-o.a}}if(o.g){o.tc=at(...o.at);return null}const e=document.createElement('div');e.className=o.k;e.innerHTML=o.h;$('#ovs').append(e);if(o.at)o.ts=o.at.map(q=>at(...q));if(o.top!=null)e.style.top=o.top+'px';return e});
// a card never fades out over the first picture of the next line
window.CL=[];O.forEach(o=>{if(!['pair','q','num','num c'].includes(o.k)||!o.b)return;const s=S.find(x=>x[1]==null&&x.a>o.a+.8&&o.b>x.a-.3&&o.b<x.a+1.3);if(s){CL.push([o.k,+s.a.toFixed(1),+(o.b-s.a).toFixed(2),(o.h||'').replace(/<[^>]+>/g,' ').slice(0,30)]);o.b=s.a-.32}});
Y.forEach((y,i)=>{y.a=at(y[0],y[1])-.1;y.b=i+1<Y.length?at(Y[i+1][0],Y[i+1][1])-.1:1e9});SV.forEach(v=>{v.a=at(...v.t);v.b=at(...v.u)});
let lastSent='';
window.seek=t=>{t=Math.min(t,TL.dur);let i=0;while(i+1<S.length&&S[i+1].a<=t)i++;const s=S[i],pr=S[i-1],D=s.o.tr??.55,m=pr?cl((t-s.a)/D):1;c2.clearRect(0,0,1920,1080);
 const gA=pr&&m<1&&pr.o.globe,gB=s.o.globe;$('#gl').style.opacity=1;
 if(!gB){const X=T(s.o.i);if(X){if(pr&&m<1&&!gA&&T(pr.o.i))glDraw(pr,s,m,t,s.o.edge??.75);else glDraw(s,null,0,t,0)}}else if(pr&&!pr.o.globe&&m<1&&T(pr.o.i))glDraw(pr,null,0,t,0);
 if(gA&&!gB)globe(pr,t,1-m);if(gB){if(gA)globe(pr,t,1);globe(s,t,pr?m:1)}
 if(s.o.w)wx(s.o.w,t,m);if(pr&&m<1&&pr.o.w)wx(pr.o.w,t,1-m);
 $('#vig').style.opacity=1;let dim=0;
 O.forEach((o,k)=>{const e=DV[k],on=t>o.a-.05&&t<o.b+.4;if(o.g){if(on){if(o.dim)dim=Math.max(dim,o.dim*ss(0,.5,t-o.a)*(1-ss(0,.4,t-o.b)));people(o,t)}return}if(!on){e.style.display='none';return}e.style.display=o.k.startsWith('pair')?'flex':'block';const a=ss(0,.45,t-o.a)*(1-ss(0,.35,t-o.b));if(o.dim)dim=Math.max(dim,o.dim*a);
  if(o.ts){[...e.children].forEach((x,j)=>{const p=t-o.ts[j];x.style.opacity=ss(0,.35,p)*(1-ss(0,.35,t-o.b));x.style.transform=`translateY(${(1-eo(p/.6))*40}px)`})}else{e.style.opacity=a;e.style.transform=`translateX(${(o.k=='lab'?1:o.k=='num'?-1:0)*(1-eo((t-o.a)/.7))*50}px)`}});
 // year
 const y=Y.filter(q=>q.a<=t).pop(),E=$('#yr');if(y){const p=t-y.a,k=ss(y[4]||3.4,(y[4]||3.4)+.8,p),z=lp(1,.42,k);E.firstChild.textContent=y[2];E.children[1].textContent=y[3];E.style.opacity=!y[2]?0:(k>.99&&s.o.fit?0:1)*ss(0,.6,p)*(1-ss(0,.3,t-y.b+.35))*(y[5]?1-k:1);E.style.transform=`translate(${(1-eo(p/.9))*-60}px,${lp(130,-22,k)}px) scale(${z})`}else E.style.opacity=0;
 // word + sentence
 const Z=$('#sent'),big=$('#big'),bs=$('#bs');let so=0,sy=360,w=null;for(const q of WD)if(t>=q.a-.1&&t<q.a+HOLD+.5)w=q;const v=SV.find(q=>t>=q.a-.1&&t<=q.b+.4);
 if(v){so=ss(0,.6,t-v.a)*(1-ss(0,.4,t-v.b));sy=v.y??330;dim=Math.max(dim,(v.dim??.5)*so)}
 if(w){const p=t-w.a,HOLD=Math.max(2.95,TL.lines[w.l+1].start-w.a-.6);so=Math.max(so,ss(1.62,2.05,p)*(1-ss(HOLD,HOLD+.5,p)));sy=560;dim=Math.max(dim,.55*ss(0,.4,p)*(1-ss(HOLD,HOLD+.5,p)))}
 Z.style.opacity=so;Z.style.transform=`translateY(${sy}px)`;WD.forEach(q=>q.el.style.opacity=t>=q.a+2.75?1:0);if(v&&v.all)WD.forEach(q=>{const a=v.fl!=null?at(v.fl,q.w):1e9;q.el.style.opacity=1;q.el.style.transform=`scale(${1+.16*Math.exp(-Math.pow((t-a-.18)/.16,2))})`});else WD.forEach(q=>q.el.style.transform='');
 if(w){const p=t-w.a,f=FT[w.w];if(big.dataset.w!=w.w){big.dataset.w=w.w;big.className='gold';big.style.cssText=`font-family:${f[0]};font-weight:${f[2]||400};font-style:${f[3]||'normal'};font-size:${f[1]*330}px`;big.textContent=w.w;bs.textContent=w.s}const bw=big.offsetWidth,bh=big.offsetHeight,r=w.el.getBoundingClientRect(),k=ss(1.85,2.75,p),z0=(1.12-.12*eo(p/.7))*Math.min(1,1500/bw),z1=r.width/bw,z=lp(z0,z1,k);big.style.opacity=p<2.75?ss(-.05,.3,p):0;big.style.transform=`translate(${lp(960-bw*z0/2,r.left,k)}px,${lp(395-bh*z0/2,r.top,k)-90*Math.sin(Math.PI*k)}px) scale(${z})`;bs.style.opacity=ss(.35,.8,p)*(1-ss(1.3,1.6,p))}else{big.style.opacity=0;bs.style.opacity=0}
 if(t<.5&&false)dim=1;const fo=Math.max(1-ss(0,.25,t)*1,ss(TL.dur-1.2,TL.dur-.1,t));$('#dim').style.opacity=Math.max(dim,fo>.001?fo:0);
 const c=TL.caps.find(q=>t>=q[0]&&t<q[1]);$('#cap').textContent=(c&&!(v&&v.nocap))?c[2]:'';const M=!gB&&META[s.o.i];$('#cr').textContent=M||'';
 return S.length};
window.need=(a,b)=>[...new Set(S.filter(s=>s.o.i&&s.a<b+1&&s.b>a-1).map(s=>s.o.i))];
