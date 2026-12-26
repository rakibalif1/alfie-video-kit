const $=id=>document.getElementById(id),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,
 E=k=>{k=clamp(k);return k*k*(3-2*k)},EO=k=>1-Math.pow(1-clamp(k),3),BK=k=>{k=clamp(k);return 1+2.1*Math.pow(k-1,3)+1.1*Math.pow(k-1,2)},P=(t,a,d)=>clamp((t-a)/d);
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const rr=(a,b)=>a+(b-a)*rnd();
const VT=location.hash=='#v',CW=VT?1080:1920,CH=VT?1920:1080;if(VT)document.body.classList.add('v');
const T3=THREE,R=new T3.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true});R.setSize(CW,CH,false);R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new T3.Scene();S.fog=new T3.Fog('#c9d9c4',60,230);const sky=document.createElement('canvas');sky.width=4;sky.height=512;{const x=sky.getContext('2d'),q=x.createLinearGradient(0,0,0,512);[[0,'#2f86b0'],[.36,'#4fa6c4'],[.42,'#86c6cf'],[.462,'#cfdcc0'],[.485,'#ffdfa6'],[.5,'#ffd294'],[1,'#ffd294']].forEach(a=>q.addColorStop(...a));x.fillStyle=q;x.fillRect(0,0,4,512)}const skt=new T3.CanvasTexture(sky);skt.colorSpace=T3.SRGBColorSpace;const dome=new T3.Mesh(new T3.SphereGeometry(330,24,48),new T3.MeshBasicMaterial({map:skt,side:T3.BackSide,fog:false,toneMapped:false}));S.add(dome);const cam=new T3.PerspectiveCamera(34,16/9,.5,400);
const hemi=new T3.HemisphereLight('#e6f4ff','#6c8a5a',1.5);S.add(hemi);const sun=new T3.DirectionalLight('#ffe2ae',3.3);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const GY=.34; // land height
// ---------- sea: distance-to-coast texture drives shallow water and moving foam
const W0=-46,W1=46,Z0=-94,Z1=62;{}
const cv=document.createElement('canvas');cv.width=1206;cv.height=2048;const g=cv.getContext('2d'),px=x=>(x-W0)/(W1-W0)*1206,py=y=>(-y-Z0)/(Z1-Z0)*2048;
const trace=r=>{g.beginPath();r.forEach((p,i)=>g[i?'lineTo':'moveTo'](px(p[0]),py(p[1])));g.closePath()};
g.fillStyle='#000';g.fillRect(0,0,1206,2048);const all=[...LAND.map(l=>l[1]),...OTHER];
for(let i=26;i>0;i--){const v=Math.round(255*Math.pow(1-i/27,1));g.strokeStyle=g.fillStyle=`rgb(${v},${v},${v})`;g.lineWidth=i*3.2;g.lineJoin='round';all.forEach(r=>{trace(r);g.stroke()})}
const ct=new T3.CanvasTexture(cv);ct.flipY=true;
const sea=new T3.Mesh(new T3.PlaneGeometry(600,600),new T3.ShaderMaterial({uniforms:{m:{value:ct},t:{value:0},hz:{value:new T3.Color(.93,.83,.66)},mu:{value:new T3.Color(1,1,1)}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
fragmentShader:`uniform sampler2D m;uniform float t;uniform vec3 hz;uniform vec3 mu;varying vec3 w;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((w.x-(${W0}.))/${W1-W0}.,1.-(w.z-(${Z0}.))/${Z1-Z0}.);float d=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)d=texture2D(m,u).r;
float a=n(w.xz*.9+t*.25),b=n(w.xz*2.3-t*.33);vec3 c=mix(vec3(.035,.25,.36),vec3(.07,.44,.52),smoothstep(0.,.75,d+(a-.5)*.12));c=mix(c,vec3(.36,.76,.72),smoothstep(.62,1.,d));
float f=sin(d*34.-t*1.7+a*3.)*.5+.5;c+=vec3(.75,.85,.8)*smoothstep(.86,1.,f)*smoothstep(.5,.96,d)*.38;c+=vec3(1.,.9,.7)*smoothstep(.80,.93,a*.5+b*.55)*.20;
float D=distance(w,cameraPosition);c*=mu;c=mix(c,hz,smoothstep(55.,190.,D));gl_FragColor=vec4(pow(c,vec3(1./1.05)),1.);}`}));sea.rotation.x=-Math.PI/2;S.add(sea);
// ---------- land: every council area is one field in a patchwork
function merged(list,mat,shadow=true){let n=0;list.forEach(o=>n+=o.p.length);const p=new Float32Array(n),q=new Float32Array(n),c=new Float32Array(n);let k=0;list.forEach(o=>{p.set(o.p,k);q.set(o.n,k);c.set(o.c,k);k+=o.p.length});
 const b=new T3.BufferGeometry();b.setAttribute('position',new T3.BufferAttribute(p,3));b.setAttribute('normal',new T3.BufferAttribute(q,3));b.setAttribute('color',new T3.BufferAttribute(c,3));const m=new T3.Mesh(b,mat);m.castShadow=m.receiveShadow=shadow;return m}
const pal=['#9dbb68','#b3c675','#87ab5f','#c7c980','#a4bd74','#7ea35d','#d3cd8c','#94b56b'].map(c=>new T3.Color(c)),cliff=new T3.Color('#d9b988'),tmp=new T3.Color();
function land(rings,h,colf){return rings.map(([id,r])=>{const s=new T3.Shape(r.map(p=>new T3.Vector2(p[0],p[1])));let b=new T3.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});b.rotateX(-Math.PI/2);if(b.index)b=b.toNonIndexed();const p=b.attributes.position.array,n=b.attributes.normal.array,c=new Float32Array(p.length);const col=colf(id);for(let i=0;i<p.length;i+=3){tmp.copy(n[i+1]>.5?col:cliff);c[i]=tmp.r;c[i+1]=tmp.g;c[i+2]=tmp.b}return{p,n,c}})}
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7);const LM=new T3.MeshLambertMaterial({vertexColors:true});
S.add(merged(land(LAND,GY,id=>id.startsWith('E09')?new T3.Color('#c3bfa6').offsetHSL(0,0,(hash(id)%7-3)*.012):pal[hash(id)%8].clone().offsetHSL(0,id[0]=='S'?-.05:0,id[0]=='S'?-.05:0)),LM));
S.add(merged(land(OTHER.map(r=>['x',r]),.12,()=>new T3.Color('#9db59a')),LM));
// point in land test (coarse, from a filled canvas)
const c2=document.createElement('canvas');c2.width=1206;c2.height=2048;const g2=c2.getContext('2d',{willReadFrequently:true});g2.fillStyle='#fff';LAND.forEach(l=>{g2.beginPath();l[1].forEach((p,i)=>g2[i?'lineTo':'moveTo'](px(p[0]),py(p[1])));g2.fill()});const im=g2.getImageData(0,0,1206,2048).data,isL=(x,y)=>{const i=(Math.round(py(y))*1206+Math.round(px(x)))*4;return im[i]>128};
// ---------- instancing helper
const M=new T3.Matrix4(),Q=new T3.Quaternion(),V=new T3.Vector3(),SC=new T3.Vector3(),EU=new T3.Euler();
const put=(m,i,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{Q.setFromEuler(EU.set(rx,ry,rz));m.setMatrixAt(i,M.compose(V.set(x,y,z),Q,SC.set(sx,sy,sz)))};
const inst=(geo,mat,n)=>{const m=new T3.InstancedMesh(geo,mat,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m};
const HN='Bath|Canterbury|Brighton|St Albans|Southend|Bristol|Oxford|Cambridge|Manchester|Glasgow|Hull|Worcester|Preston|Milton Keynes|Coventry|Dundee|Aberdeen'.split('|');const L=n=>CITY.find(c=>c.n==n),LON=L('London'),DER=L('Derby');LON.x=13;LON.y=-22;const nearCity=(x,y,r)=>CITY.some(c=>Math.hypot(c.x-x,c.y-y)<r);
const HER=HN.map(L);
// hills and trees
{const H=[[-15,40,9,10,60],[-8,46,8,7,40],[-9,32,8,5,34],[-1,9,2.4,9,30],[-1,-1,2,4,14],[-7.5,11,2.6,2.6,20],[-13.5,-4.5,2.8,3.4,22],[-11,-17.5,4.5,1.8,16],[-7,18,6,3,20],[-18,-31.5,2,1.6,6]],P0=[];H.forEach(([x,y,a,b,n])=>{for(let i=0;i<n;i++){const X=x+rr(-a,a),Y=y+rr(-b,b);if(isL(X,Y)&&!nearCity(X,Y,1.6)&&!HER.some(c=>Math.hypot(c.x-X,c.y-Y)<3.6))P0.push([X,Y,rr(.45,1.15)*(y>25?1.25:.8)])}});
 const m=inst(new T3.ConeGeometry(1,1,7),new T3.MeshLambertMaterial({color:'#fff',flatShading:true}),P0.length);P0.forEach(([x,y,s],i)=>{put(m,i,x,GY+s*.38,-y,s*1.25,s*.9,s*1.05,0,rr(0,6),0);m.setColorAt(i,new T3.Color(y>25?'#8d9a72':'#8fae68').offsetHSL(rr(-.02,.02),0,rr(-.05,.05)))});
 const tr=[];while(tr.length<2600){const x=rr(-26,26),y=rr(-38,60);if(isL(x,y)&&!nearCity(x,y,.8)&&Math.hypot(x-LON.x,y-LON.y)>3.6&&Math.hypot(x-DER.x,y-DER.y)>2.6&&!HER.some(c=>Math.hypot(c.x-x,c.y-y)<3.1))tr.push([x,y])}
 const t=inst(new T3.IcosahedronGeometry(1,0),new T3.MeshLambertMaterial({color:'#fff',flatShading:true}),tr.length);tr.forEach(([x,y],i)=>{const s=rr(.07,.17);put(t,i,x,GY+s*.8,-y,s,s*1.25,s);t.setColorAt(i,new T3.Color('#5c9150').offsetHSL(rr(-.03,.03),0,rr(-.05,.06)))})}
// town buildings
const wt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);for(let a=0;a<4;a++)for(let b=0;b<5;b++){x.fillStyle=(a*3+b*5)%4?'#5d7484':'#ffdf8d';x.fillRect(6+a*15,6+b*12,8,7)}const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t})();
const wl=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,64,64);for(let a=0;a<4;a++)for(let b=0;b<5;b++)if((a*3+b*5)%4!=1&&(a+b*3)%5){x.fillStyle='#ffd27a';x.fillRect(6+a*15,6+b*12,8,7)}return new T3.CanvasTexture(c)})();
const BM=new T3.MeshLambertMaterial({map:wt,emissive:'#ffffff',emissiveMap:wl,emissiveIntensity:0}),RM=new T3.MeshLambertMaterial({color:'#a9503c',flatShading:true}),BGm=new T3.BoxGeometry(1,1,1),RG=new T3.CylinderGeometry(.62,.62,1,3);RG.rotateX(Math.PI/2);
/* town: n houses in radius rad round a city. clear(dx,dy) = keep this spot empty */
function town(c,n,rad,tall,house,clear,h0=0,par=S){const boxes=[],roofs=[];for(let i=0;i<n;i++){const a=rr(0,6.283),d=Math.sqrt(rr(.02,1))*rad,dx=Math.cos(a)*d,dy=Math.sin(a)*d,x=c.x+dx,y=c.y+dy;if(!h0&&!isL(x,y))continue;if(clear&&clear(dx,dy))continue;
 const w=rr(.16,.32),h=(rr(.14,.4)+tall*Math.pow(rnd(),3)*(1.15-d/rad)),isH=rnd()<house,q=isH?rr(.12,.2):h;boxes.push([x,y,w,q,w*rr(.8,1.4),rr(-.2,.2),isH?['#d98f6c','#e6c79c','#c9785a','#f0e0c0'][i%4]:['#e9e4d6','#cfd8dc','#d9c7a8','#b7c7cf','#f2ead8'][i%5]]);if(isH)roofs.push([x,y,w,q,boxes.at(-1)[4],boxes.at(-1)[5]])}
 const g=new T3.Group();par.add(g);const m=new T3.InstancedMesh(BGm,BM,Math.max(1,boxes.length));boxes.forEach((b,i)=>{put(m,i,b[0],GY+h0+b[3]/2,-b[1],b[2],b[3],b[4],0,b[5],0);m.setColorAt(i,new T3.Color(b[6]))});m.count=boxes.length;const r=new T3.InstancedMesh(RG,RM,Math.max(1,roofs.length));roofs.forEach((b,i)=>put(r,i,b[0],GY+h0+b[3]+.045,-b[1],b[2]*1.02,b[2]*.5,b[4]*1.05,0,b[5],0));r.count=roofs.length;[m,r].forEach(o=>{o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o)});return g}
const clr=(dx,dy)=>Math.hypot(dx,dy)<1.35||(Math.abs(dx)<4.4&&dy<.9&&dy>-3.4);
CITY.forEach(c=>c.tg=c==LON?town(c,330,4.3,1.5,.25,clr):c==DER?town(c,190,2.9,.35,.75,clr):town(c,26,.85,.4,.5));
const mat=(c,o={})=>new T3.MeshLambertMaterial({color:c,...o}),mesh=(g,m,x,y,z,p=S)=>{const o=new T3.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},bx=(w,h,d)=>new T3.BoxGeometry(w,h,d),cy=(a,b,h,n=20)=>new T3.CylinderGeometry(a,b,h,n);
// London landmarks: clock tower, wheel, glass spire
{const G=new T3.Group();LON.hg=G;G.position.set(LON.x,GY,-LON.y);S.add(G);const st=mat('#d8b77a');mesh(bx(.34,2.1,.34),st,-2.9,1.05,-1.6,G);mesh(bx(.42,.42,.42),mat('#e8cf95'),-2.9,2.3,-1.6,G);mesh(new T3.ConeGeometry(.33,.7,4),mat('#4d6b62'),-2.9,2.85,-1.6,G).rotation.y=.785;const f=mesh(new T3.CircleGeometry(.16,24),mat('#fffbe8',{emissive:'#fff3c8',emissiveIntensity:.5}),-2.9,2.3,-1.385,G);
 const w=new T3.Group();w.position.set(3.1,1.05,-1.9);G.add(w);window.wheel=w;mesh(new T3.TorusGeometry(.85,.035,8,48),mat('#ffffff'),0,0,0,w);for(let i=0;i<8;i++){const s=mesh(bx(.015,1.7,.015),mat('#ffffff'),0,0,0,w);s.rotation.z=i*Math.PI/8}for(let i=0;i<16;i++)mesh(new T3.SphereGeometry(.06,8,6),mat('#e2573f'),Math.cos(i*.3927)*.9,Math.sin(i*.3927)*.9,0,w);
 mesh(new T3.ConeGeometry(.42,3.3,4),mat('#9fc6d3'),1.9,1.65,-2.8,G).rotation.y=.4;mesh(cy(.3,.24,1.5,16),mat('#8fb3bd'),-1.5,.75,-3,G);mesh(new T3.SphereGeometry(.3,16,10),mat('#8fb3bd'),-1.5,1.5,-3,G)}
// Derby: church tower and works with chimneys
{const G=new T3.Group();DER.hg=G;G.position.set(DER.x,GY,-DER.y);S.add(G);mesh(bx(.36,1.35,.36),mat('#cfae80'),-1.9,.67,-1.5,G);[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]].forEach(p=>mesh(new T3.ConeGeometry(.05,.24,4),mat('#cfae80'),-1.9+p[0],1.45,-1.5+p[1],G));mesh(bx(.4,.4,.8),mat('#cfae80'),-1.9,.2,-2,G);
 mesh(bx(1.5,.4,.7),mat('#b8c4c8'),2.4,.2,-1.7,G);for(let i=0;i<4;i++)mesh(cy(.2,.2,.68,3),mat('#7f97a3'),1.86+i*.36,.42,-1.7,G).rotation.x=Math.PI/2;mesh(cy(.07,.1,1.3),mat('#c46a4c'),2,.65,-2.3,G);mesh(cy(.07,.1,1.1),mat('#c46a4c'),2.5,.55,-2.3,G)}
// tax office (columns) and block of flats, one pair per hero city
const FM=[];function pair(c){const G=new T3.Group();G.position.set(c.x,GY,-c.y);S.add(G);const A=new T3.Group();A.position.set(-2.35,0,.55);G.add(A);const w=mat('#f3eee0');mesh(bx(1.7,.14,1.1),w,0,.07,0,A);mesh(bx(1.35,.75,.75),mat('#dcd5c2'),0,.5,-.05,A);for(let i=0;i<5;i++)mesh(cy(.07,.07,.75,10),w,-.6+i*.3,.5,.42,A);mesh(bx(1.6,.14,1.05),w,0,.94,0,A);const p=mesh(cy(.86,.86,1.0,3),mat('#5f7583'),0,1.2,0,A);p.rotation.set(Math.PI/2,0,0);p.scale.set(.95,1,.42);p.rotation.y=0;p.geometry.rotateY(Math.PI);
 const B=new T3.Group();B.position.set(2.3,0,.6);G.add(B);const fm=mat('#fff',{map:wt.clone()});fm.map.wrapS=fm.map.wrapT=T3.RepeatWrapping;fm.map.repeat.set(1,1.4);fm.emissive=new T3.Color('#fff');fm.emissiveMap=wl.clone();fm.emissiveMap.wrapS=fm.emissiveMap.wrapT=T3.RepeatWrapping;fm.emissiveMap.repeat.set(1,1.4);fm.emissiveIntensity=0;FM.push(fm);fm.color.set('#ef8a70');mesh(bx(1.05,2.1,1.05),fm,0,1.05,0,B);mesh(bx(1.18,.12,1.18),mat('#8f3b33'),0,2.14,0,B);mesh(bx(.3,.36,.06),mat('#5b2a26'),0,.18,.54,B);return{G,A,B}}
const PL=pair(LON),PD=pair(DER);
// ---------- coins: one coin = 100 pounds a month
const ct1=(()=>{const c=document.createElement('canvas');c.width=512;c.height=32;const x=c.getContext('2d');for(let i=0;i<64;i++){x.fillStyle=i%2?'#fff':'#c9c0a8';x.fillRect(i*8,0,8,32)}x.fillStyle='rgba(90,60,0,.55)';x.fillRect(0,0,512,3);x.fillRect(0,29,512,3);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t})(),
 ct2=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='#c8a84e';x.lineWidth=12;x.beginPath();x.arc(128,128,104,0,7);x.stroke();x.fillStyle='#b98f2c';x.font='900 150px Inter,Arial';x.textAlign='center';x.fillText('£',128,182);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t})();
const cg=new T3.CylinderGeometry(1,1,1,36);cg.rotateY(Math.PI/2);const cm=[new T3.MeshPhongMaterial({map:ct1,emissiveMap:ct1,emissive:'#000',shininess:70,specular:'#8a6a20'}),new T3.MeshPhongMaterial({map:ct2,emissiveMap:ct2,emissive:'#000',shininess:70,specular:'#8a6a20'}),new T3.MeshPhongMaterial({map:ct2})];
const hero=inst(cg,cm,420),mini=inst(cg,cm,1400);const TH=.2,GOLD=new T3.Color('#ffc53a'),SLATE=new T3.Color('#6f8794'),RED=new T3.Color('#e04a3f'),SIL=new T3.Color('#c9d6db'),col=new T3.Color();
function parts(c){const l=[];const seg=(a,b,k)=>{let y=a;while(y<b-1e-6){const n=Math.min(b,Math.floor(y+1e-6)+1);l.push([y,n-y,k]);y=n}};const g=c.g/1200,n=c.net/100,f=c.left/100;seg(0,f,0);seg(f,n,1);seg(n,g,2);return l}
LON.p=parts(LON);DER.p=parts(DER);
/* draw a hero stack. grow 0..1; tax/rent = start times of the coins leaving; r = radius */
function stack(i0,c,t,grow,tTax,tRent,r,pr,spread){let i=i0;const tot=c.g/1200,cnt=[0,0,0];c.p.forEach(([y,h,k],j)=>{const app=BK(clamp(grow*(tot+1.7)-y,0,1.6)/1.6);let X=c.x,Y=GY+(y+h/2)*TH,Z=-c.y,s=app,rx=0,ry=Math.sin(j*2.3)*.28,rz=0;X+=Math.sin(j*2.3)*.025*r;Z+=Math.cos(j*1.7)*.025*r;Y+=(1-app)*1.2;col.copy(GOLD).offsetHSL(0,0,(j%3-1)*.012);if(HK>0){const o=col.clone();col.copy(o.lerp(heat(lv(c)).clone(),HK))}
 if(k){const st=k==1?tRent:tTax,idx=c.p.filter(q=>q[2]==k).length,o=c.p.filter(q=>q[2]==k&&q[0]>y).length;const tint=E(P(t,st-.35,.3));col.lerp(k==1?RED:SLATE,tint);const q=clamp((t-st-o/idx*spread)/.62);if(q>0){const e=E(q),tx=c.x+(k==1?2.3:-2.35),tz=-c.y+.6,ty=GY+(k==1?2.2:1.35);X=mix(X,tx,e);Z=mix(Z,tz,e);Y=mix(Y,ty,e)+Math.sin(q*Math.PI)*1.6;rx=e*6.283+.0001;ry=mix(ry%6.283,0,E(q*4));s*=1-E(P(q,.78,.22));s=Math.max(s,0)*mix(1,.62,e)}cnt[k]+=clamp(q*1.05)*h}
 if(app<=0)s=0;put(hero,i,X,Y,Z,r*s+1e-5,TH*h*.94*Math.min(1,s*1.4)+1e-5,r*s+1e-5,rx,ry,rz);hero.setColorAt(i,col);i++});return[i,cnt]}
const bus=inst(new T3.BoxGeometry(1,1,1),mat('#d9261c'),7),busT=inst(new T3.BoxGeometry(1,1,1),mat('#ffe9b0'),7);
// clouds, plane, train, route
const cloudM=mat('#ffffff',{emissive:'#b9cdd4',emissiveIntensity:.35}),clouds=[];function cloud(x,y,z,s,v){const G=new T3.Group();for(let i=0;i<7;i++){const m=mesh(new T3.IcosahedronGeometry(rr(.5,1),2),cloudM,(i-3)*.62+rr(-.2,.2),rr(-.1,.35)-Math.abs(i-3)*.08,rr(-.4,.4),G);m.scale.y=.72}G.position.set(x,y,z);G.scale.setScalar(s);G.u={x,z,v};S.add(G);clouds.push(G);return G}
[[-14,8,14,1.1],[22,7.5,6,1.2],[-20,9,-8,1.5],[17,9,-16,1.4],[-24,8,26,1],[25,8,24,1.0],[-2,10,-40,1.8],[20,10,-44,1.6]].forEach((c,i)=>cloud(...c,.18+i*.015));
const veil=[];for(let i=0;i<12;i++)veil.push(cloud(-10+rr(-9,11),5+rr(-1,4),-44+rr(-9,9),rr(1.9,3),.05));
const plane=new T3.Group();{const w=mat('#ffffff');const b=mesh(cy(.09,.09,.95,10),w,0,0,0,plane);b.rotation.z=Math.PI/2;mesh(bx(.24,.025,1.1),w,0,0,0,plane);mesh(bx(.13,.26,.03),mat('#e2573f'),-.42,.14,0,plane);mesh(bx(.12,.02,.4),w,-.42,.03,0,plane);S.add(plane)}
const curve=new T3.CatmullRomCurve3([[LON.x,LON.y+.9],[11.5,-18],[9.2,-14.6],[7.4,-11],[5.4,-8.4],[DER.x+.2,DER.y-1.2]].map(p=>new T3.Vector3(p[0],GY+.05,-p[1])));
const rail=[],rN=150;for(let i=0;i<rN;i++)rail.push(curve.getPoint(i/(rN-1)));const dash=inst(bx(1,1,1),new T3.MeshBasicMaterial({color:'#fff4cf'}),rN);dash.castShadow=false;const train=inst(new T3.BoxGeometry(1,1,1),mat('#e2573f'),6);
// ---------- mini stacks for the big ranking picture
const minis=[];CITY.forEach(c=>{if(c==LON||c==DER)return;const n=c.left/100;for(let y=0;y<n;y++)minis.push([c,y,Math.min(1,n-y)])});const heat=k=>col.set('#d8433f').lerp(new T3.Color('#f59a3c'),clamp(k*2)).lerp(GOLD,clamp(k*2-1)),lv=c=>clamp((c.left-1540)/(2090-1540));
// ---------- labels
const lbs=$('lbs');function lab(c,cls,html){const d=document.createElement('div');d.className='lb '+cls;d.innerHTML=html;lbs.append(d);return{c,d}}
const names=CITY.filter(c=>!['London','Derby','Salford','Wakefield','Bradford','St Albans'].includes(c.n)).map(c=>lab(c,'pl',c.n));
const f$=x=>'£'+Math.round(x).toLocaleString('en-GB');const pins=['Bath','Brighton','Bristol','Oxford','London'].map(n=>{const c=L(n);return lab(c,'pin',`<b>${n}<small>${f$(c.left)}</small></b>`)}),gp=lab(DER,'pin g',`<b>Derby<small>No. 2</small></b>`),qm=lab({x:-6,y:43},'',`<div id=q>No. 1 = ?</div>`);
const pv=new T3.Vector3();function place(o,h,op,sc=1,ax=.5,ay=1){pv.set(o.c.x,GY+h,-o.c.y).project(cam);const v=op>.01&&pv.z<1&&Math.abs(pv.x)<1.15&&Math.abs(pv.y)<1.15;o.d.style.display=v?'block':'none';if(v){o.d.style.opacity=op;o.d.style.transform=`translate(${(pv.x*.5+.5)*CW}px,${(-pv.y*.5+.5)*CH}px) translate(${-ax*100}%,${-ay*100}%) scale(${sc})`}}
// ---------- time line
const L0=TL.lines.map(l=>l.start),D=TL.open,w=TL.cue;
/* camera keys: time, position, target */
const K=[[0,[LON.x+2.2,3.1,33],[LON.x-1.6,3.0,22]],[1.35,[LON.x+1.4,7.4,44],[LON.x-4.1,4.4,22]],[L0[1]+1,[LON.x+.2,6.6,43],[LON.x-4.5,4.3,22]],[L0[2],[LON.x-1.2,7.4,43],[LON.x-4.5,4.2,22]],[L0[3]+.3,[LON.x+2.6,6.2,39],[LON.x-3.3,3.8,22]],[L0[4]+.3,[LON.x-3.4,4.6,35.6],[LON.x-3.5,2.7,22]],[L0[5]-.1,[LON.x-.6,3.3,33],[LON.x-2.6,2.7,21.8]],
 [L0[5]+.75,[LON.x-2.5,12.5,30],[7,1,8]],[L0[5]+1.75,[DER.x-.6,7,23],[DER.x-3.8,3.7,6.4]],[L0[7]-.3,[DER.x+2.4,6.2,21.4],[DER.x-3.1,3.1,6.4]],[L0[8]-.2,[DER.x+.2,3.6,18.6],[DER.x-2.5,2.6,6.4]],[w.more+.9,[DER.x-3.4,4.6,19.4],[DER.x-3.4,2.6,6.4]],[L0[9]-.1,[DER.x+.2,4.9,19],[DER.x-2.8,2.5,6.4]],[L0[9]+1.3,[1.5,16,18],[-4,6,-30]],[L0[10]-.1,[1,17,17],[-4.4,6,-31]],[L0[10]+1.5,[2,47,50],[-6.5,0,2.5]],[w.famous-.2,[3,43,52],[-4,0,8]],[D,[4.2,35,54],[-1.6,0,15.8]]];
const herm=(a,b,c,d,ta,tb,tc,td,t)=>{const h=tc-tb,u=(t-tb)/h,m0=(c-a)/(tc-ta)*h*.55,m1=(d-b)/(td-tb)*h*.55,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c+(u3-u2)*m1};
function camAt(t){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)];const f=(s,j)=>herm(a[s][j],b[s][j],c[s][j],d[s][j],a==b?b[0]-1:a[0],b[0],c[0],d==c?c[0]+1:d[0],clamp(t,b[0],c[0]));cam.position.set(f(1,0),f(1,1),f(1,2));dome.position.set(cam.position.x,0,cam.position.z);cam.lookAt(f(2,0),f(2,1),f(2,2))}
const show=(id,o)=>{$(id).style.opacity=o};const HI=TL.hi=[L0[2]+.45,L0[3]+.55];
let HK=0;const seekOpen=t=>{HK=E(P(t,L0[10]+.2,1));sea.material.uniforms.t.value=t;camAt(t);const s2=L0[5]+.2,hD=L0[6]-.35,fin=L0[10]+.2,s3=L0[9];
 // sun follows the view so shadows stay sharp
 const cx=t<s2+.6?LON.x:t<s3?DER.x:0,cz=t<s2+.6?20:t<s3?4:-4,ex=t<s3+.2?15:62;sun.target.position.set(cx,0,cz);sun.position.set(cx-38,46,cz+26);Object.assign(sun.shadow.camera,{left:-ex,right:ex,top:ex,bottom:-ex,near:1,far:190});sun.shadow.camera.updateProjectionMatrix();
 const k=E(P(t,fin,1)),r=mix(.78,.42,k);let tr=w.tax,rn=w.rent;
 let[i,cl]=stack(0,LON,t,mix(.24,1,EO(P(t,0,1.9))),tr,rn,r,0,.7);
 let cd=[0,0,0];if(t>hD-.2){[i,cd]=stack(i,DER,t,E(P(t,hD,1.1)),w.dtax,w.drent,r,0,.35)}
 // silver copy of London's coins beside Derby
 const gh=P(t,L0[8]-.1,.9)*(1-E(P(t,L0[9]-.1,.35))),n=LON.left/100;if(gh>0)for(let y=0;y<n;y++){const h=Math.min(1,n-y),e=EO(clamp(gh*1.8-y/n*.8));put(hero,i,mix(DER.x+7,DER.x-1.75,e),GY+(y+h/2)*TH+Math.sin(e*3.14)*1.2,-DER.y+.5+(1-e)*3,.62*Math.min(1,e*3)+1e-5,TH*h*.94,.62*Math.min(1,e*3)+1e-5,0,Math.sin(y*2.3)*.28,0);hero.setColorAt(i,SIL);i++}
 hero.count=i;hero.instanceMatrix.needsUpdate=true;if(hero.instanceColor)hero.instanceColor.needsUpdate=true;
 const vis=1-E(P(t,fin-.3,.8));PL.A.scale.setScalar(Math.max(.001,vis*BK(P(t,w.tax-.75,.5))));PL.B.scale.setScalar(Math.max(.001,vis*BK(P(t,w.rent-.75,.5))));PD.A.scale.setScalar(Math.max(.001,vis*BK(P(t,hD+.2,.5))));PD.B.scale.setScalar(Math.max(.001,vis*BK(P(t,hD+.4,.5))));if(gh>0)PD.A.scale.setScalar(Math.max(.001,1-E(P(t,L0[8]-.3,.4))));
 let j=0;if(t>fin-.1)minis.forEach(([c,y,h])=>{const st=fin+.1+(c.y+36)/90*1.3+y*.022,q=BK(P(t,st,.4));if(t<st)return;put(mini,j,c.x,GY+(y+h/2)*TH+(1-q)*.8,-c.y,.42*q+1e-5,TH*h*.94*q+1e-5,.42*q+1e-5,0,Math.sin(y*2.3)*.28,0);mini.setColorAt(j,heat(lv(c)));j++});mini.count=j;mini.instanceMatrix.needsUpdate=true;if(mini.instanceColor)mini.instanceColor.needsUpdate=true;
 wheel.rotation.z=t*.25;clouds.forEach(c=>{c.position.x=c.u.x+c.u.v*t});const ve=E(P(t,L0[9]-.3,.7))*(1-E(P(t,fin-.1,1)));veil.forEach((c,q)=>{c.visible=ve>.01;c.scale.setScalar((2+q%3*.6)*Math.max(.01,ve))});
 for(let q=0;q<7;q++){const a=q*.898+t*(q%2?.22:-.19),rd=q%2?1.55:1.95,X=LON.x+Math.cos(a)*rd,Z=-LON.y+Math.sin(a)*rd*.9,ry=-a+Math.PI/2+(q%2?0:Math.PI),o=t<L0[5]+1?1:0;put(bus,q,X,GY+.12,Z,.34*o+1e-5,.22*o+1e-5,.12*o+1e-5,0,ry+Math.PI,0);put(busT,q,X,GY+.13,Z,.345*o+1e-5,.045,.125*o+1e-5,0,ry+Math.PI,0)}bus.instanceMatrix.needsUpdate=busT.instanceMatrix.needsUpdate=true;
 const pt=t*1.5;plane.position.set(-4+pt*.9,6.4,30-pt*.62);plane.rotation.y=.6;
 const rp=P(t,L0[5]-.05,1.5);for(let q=0;q<rN;q++){const p=rail[q],n2=rail[Math.min(rN-1,q+1)],on=(q/rN<rp*1.1&&q%2==0&&t<fin)?1:0;put(dash,q,p.x,p.y+.02,p.z,.07*on+1e-5,.02,.16*on+1e-5,0,Math.atan2(n2.x-p.x,n2.z-p.z),0)}dash.instanceMatrix.needsUpdate=true;
 for(let q=0;q<6;q++){const u=clamp(rp*1.02-.012*q-.02,0,1),p=curve.getPoint(u),a=curve.getTangent(u),on=rp>0&&rp<1&&u>0?1:0;put(train,q,p.x,p.y+.1,p.z,.13*on+1e-5,.17*on+1e-5,.21*on+1e-5,0,Math.atan2(a.x,a.z),0)}train.instanceMatrix.needsUpdate=true;
 vwin(t<L0[5]+.75?LON:t<L0[9]?DER:{x:0,y:0},t);R.render(S,cam);
 // ---- words on screen
 let nm='',sub='',num='',rows='',pc=0,nc='#ffd35a';const inL=t<L0[5]-.05,inD=t>=L0[5]+.95&&t<L0[9]-.1;
 if(inL||inD){const c=inL?LON:DER,cn=inL?cl:cd;nm=c.n;pc=inL?1-P(t,L0[5]-.3,.25):E(P(t,L0[5]+.95,.35))*(1-P(t,L0[9]-.35,.25));const yr=inL?P(t,L0[1]-.2,1.1):0;
  const tx=c.g/12-c.net,rt=c.rent,a=clamp(cn[2]*100/tx),b=clamp(cn[1]*100/rt);const mon=c.g/12-tx*a-rt*b;
  if(inL&&t<w.month){if(t<L0[1]-.1){sub='Highest wages in the UK';num=''}else{sub='Typical full-time pay, a year';num=f$(c.g*EO(yr))}}
  else if(inD&&t<w.dmonth){sub='Typical full-time pay, a year';num=t>hD?f$(c.g*EO(P(t,hD,1))):''}
  else{sub=b>=.995?'Left in your pocket, a month':a>=.995?'After tax, a month':'Pay, a month';num=f$(mon)}
  const row=(o,cc,tt)=>o>0?`<div class=row style="opacity:${o};transform:translateX(${(1-o)*-30}px)"><i style="background:${cc}"></i>${tt}</div>`:'';const ta=inL?w.tax:w.dtax,ra=inL?w.rent:w.drent;
  rows=row(E(P(t,ta-.2,.3)),'#6f8794',`Tax and National Insurance −${f$(tx)}`)+row(E(P(t,ra-.2,.3)),'#e04a3f',`Rent, one bedroom −${f$(rt)}`);if(inD&&t<w.dtax-.1&&t>w.ten-.1)rows=row(E(P(t,w.ten-.1,.3))*(1-P(t,w.dtax-.35,.2)),'#c9d6db',`${f$(LON.g-DER.g)} less than London`);if(gh>0&&t>w.more-.2)rows=row(1,'#c9d6db','London '+f$(LON.left))+row(E(P(t,w.more-.2,.3)),'#ffd35a',`<span style="font-size:62px;color:#ffd35a;font-weight:900">+${f$(DER.left-LON.left)} every month</span>`)}
 $('name').textContent=nm;$('sub').textContent=sub;$('num').textContent=num;$('rows').innerHTML=rows;show('panel',pc);$('panel').style.transform=`translateX(${(1-pc)*-60}px)`;
 $('vig').style.opacity=.35+.65*pc;$('ts1').style.opacity=E(P(t,L0[9]+.1,.5))+E(P(t,L0[5]+.1,.4))*(1-E(P(t,L0[5]+1,.4)));show('src',t<L0[9]?1:.0);show('leg',E(P(t,fin+.3,.5)));
 const nv=E(P(t,L0[5]+.1,.4))*(1-E(P(t,L0[5]+.75,.35)))*(1-E(P(t,fin-.2,.4)));names.forEach(o=>place(o,.95,t<L0[5]?0:nv*(o.c.y>25?0:1),1));
 pins.forEach((o,q)=>{const a=P(t,w.famous-.1+q*.24,.35);place(o,o.c.left/100*TH+.25,clamp(a*2),BK(a)*.98,o.c.n=='Bath'?.12:o.c.n=='Bristol'?.86:.5)});place(gp,DER.left/100*TH+.25,t>L0[9]-.1?(t<fin-.2?0:clamp(P(t,fin+1.3,.3))):0,1);
 place(qm,7.4,E(P(t,L0[9]+.75,.35))*(1-P(t,fin-.35,.2)),mix(.7,1,BK(P(t,L0[9]+.75,.45))),.5,.5);
};
