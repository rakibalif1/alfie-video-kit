// shared by all looks: word times + small helpers. TL = {dur, lines:[{start,end,words:[[t,w]]}]}
const W=1920,H=1080,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,out=x=>1-(1-cl(x))**3,io=x=>{x=cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},back=(x,s=1.7)=>{x=cl(x)-1;return x*x*((s+1)*x+s)+1};
const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,''),L=()=>TL.lines;
function at(i,w,n=1){for(const q of L()[i].words)if(nz(q[1]).startsWith(w)&&!--n)return q[0];throw Error('no word '+i+' '+w)}
const pr=(t,a,d=.5)=>cl((t-a)/d),rnd=(i)=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
function el(p,cls='',css={},html=''){const e=document.createElement('div');e.className=cls;Object.assign(e.style,css);e.innerHTML=html;p.appendChild(e);return e}
const T=(e,x=0,y=0,r=0,s=1,o=1,ex='')=>{e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s}) ${ex}`;e.style.opacity=o;e.style.visibility=o<=.001?'hidden':'visible'};
const show=(e,on)=>{e.style.visibility=on?'visible':'hidden'};
// camera path: keys [t,x,y,zoom,rot], eased between; x,y = point of the world in the middle of the screen
function cam(t,K,e=io){let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1];const f=q=>q;if(t<K[0][0])return K[0].slice(1);let r=a.slice(1);const D=a[5]||0;return {a,b,i}}
function move(t,K){ // keys {t,d,x,y,z,r}: at t start moving (d seconds) to this place; slow drift in between
 let c={...K[0]};for(let i=1;i<K.length;i++){const k=K[i];if(t<k.t)break;const u=io((t-k.t)/(k.d||.8));c={x:mix(c.x,k.x,u),y:mix(c.y,k.y,u),z:Math.exp(mix(Math.log(c.z),Math.log(k.z),u)),r:mix(c.r||0,k.r||0,u)}}return c}
const setCam=(e,c,t,dr=1)=>{e.style.transformOrigin='0 0';const z=c.z*(1+.0022*dr*Math.sin(t*.7)),x=c.x+7*dr*Math.sin(t*.53),y=c.y+5*dr*Math.cos(t*.61),r=(c.r||0)+.12*dr*Math.sin(t*.4);e.style.transform=`translate(${W/2}px,${H/2}px) rotate(${r}deg) scale(${z}) translate(${-x}px,${-y}px)`};
