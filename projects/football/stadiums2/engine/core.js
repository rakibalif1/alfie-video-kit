// chalk on real photos: helpers for the lost stadiums film
const USED=[];const use=(...a)=>USED.push(...a);
const LN=TL.lines,CLEAN=w=>w.toLowerCase().replace(/[^a-z0-9]/g,''),BAD=[];
const at=r=>{if(typeof r=='number')return r;const m=/^(s\d+)\.(\d+)(?::([A-Za-z0-9]+)(?:\/(\d))?)?([+-][\d.]+)?$/.exec(r);if(!m)throw Error('bad ref '+r);const l=LN.filter(q=>q.scene==m[1])[+m[2]];let t=l.start;if(m[3]){let n=+(m[4]||1),f=null;for(const w of l.words)if(CLEAN(w[1]).startsWith(m[3].toLowerCase())&&!--n){f=w;break}if(!f){BAD.push(r);f=[l.start]}t=f[0]}return t+(+(m[5]||0))};
const pr=(t,r,d)=>cl((t-at(r))/d);
let PH=null,GD=null;
// ground of a photo: h = horizon (0..1 of the picture), f = lens, k = camera height in "metres", c = middle
const GM={ayresnow:{h:.545,f:.94,k:1.6}};
const ground=(n,o={})=>{const I=IM[n],g={h:.55,f:.94,k:1.6,c:.5,...(GM[n]||{}),...o},as=I.width/I.height;GD=(x,z,y=0)=>PH(g.c+g.f*x/z,g.h+g.f*as*(g.k-y)/z);return GD};
const G=(x,z,y=0)=>GD(x,z,y),MM=z=>Math.abs(G(0,z,1)[1]-G(0,z,0)[1]);
const pic=(n,v,o={},g={})=>{const I=IM[n],q=H/W*I.width/I.height;let z=Math.max(v[2],1.005,1.005*q),hx=.5/z,hy=.5/z*q;v=[cl(v[0],hx,1-hx),cl(v[1],hy,1-hy),z];PH=photo(n,v,o);ground(n,g);return PH};
const gl=(a,b,n=8)=>[...Array(n+1).keys()].map(i=>G(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)));
// a goal that looks at us, with the box in front of it. zg = how far away
function box(p,{x=0,zg=13,s=1,w=1}={}){const q=(P,a,b,W=9,k=1)=>line(P,{p:cl((p-a)/(b-a)),w:W*w,s:k}),X=u=>x+u*s,Z=u=>zg-u*s;
 q(gl([X(-9),Z(0)],[X(9),Z(0)]),0,.3,7,1);q([...gl([X(-4.2),Z(0)],[X(-4.2),Z(4.4)]),...gl([X(-4.2),Z(4.4)],[X(4.2),Z(4.4)]),...gl([X(4.2),Z(4.4)],[X(4.2),Z(0)])],.25,.65,9,2);
 q([...gl([X(-2.5),Z(0)],[X(-2.5),Z(1.7)]),...gl([X(-2.5),Z(1.7)],[X(2.5),Z(1.7)]),...gl([X(2.5),Z(1.7)],[X(2.5),Z(0)])],.5,.8,7,3);
 q([...Array(15).keys()].map(i=>{const a=Math.PI*(i/14);return G(X(1.7*Math.cos(a)),Z(4.4+1.2*Math.sin(a)))}),.7,.9,8,4);if(p>.85)fill(circ(...G(X(0),Z(3.1)),9,4),WH)}
function fgoal(p,{x=0,zg=13,s=1,hit=null,b=0}={}){const hw=1.75*s,h=1.45*s,zb=zg+1.1*s,B=(u,v)=>{let k=0;if(hit)k=b*Math.exp(-(((u-hit[0])/(.55*s))**2+((v-hit[1])/(.5*s))**2))*1.3;return G(x+u,zb+k,v)},P=(u,v)=>G(x+u,zg,v);
 if(p>.45){const a=cl((p-.45)/.55)*.72;for(let i=0;i<=12;i++){const u=mix(-hw,hw,i/12);line([P(u,h),B(u*.96,h*.96),...[.72,.48,.24,0].map(v=>B(u*.96,h*v))],{w:2.6,a,s:i,j:.8})}for(let k=0;k<=5;k++)line([...Array(11).keys()].map(i=>B(mix(-hw,hw,i/10)*.96,h*k/5*.97)),{w:2.6,a,s:k+30,j:.8});for(const u of[-hw,hw])for(let k=1;k<4;k++)line([P(u,h*k/4),B(u*.96,h*k/4)],{w:2.4,a,s:k,j:.8})}
 line([P(-hw,0),P(-hw,h),P(hw,h),P(hw,0)],{w:14*Math.max(.7,s),p:cl(p/.6),j:1.2})}
const who=(x,z,d,pose,u,o={},up=0)=>{const e=G(x,z,up);man(e[0],e[1],MM(z)*(o.k||1),d,pose,u,o)};
const kid=(u,o)=>({...o});
// shot on this goal: ball path from (x0,z0) to (gx,gy) at goal zg; f = 0..1
const shot=(f,x0,z0,gx,gy,zg,arc=.25)=>[mix(x0,gx,f),mix(z0,zg,f),mix(.1,gy,f)+arc*Math.sin(Math.PI*f)];
const ballAt=(q,r=0)=>{const e=G(q[0],q[1],q[2]);ball(e[0],e[1],Math.max(8,MM(q[1])*.13),r)};
POSE.dig=u=>{const k=.5+.5*Math.sin(u);return{l:mix(.25,.62,k),A:[.35,.25],B:[-.2,.1],a:[mix(.9,.65,k),.4],b:[mix(1.2,.95,k),.2],y:-.04*k}};
POSE.sit=u=>({l:.06+.03*Math.sin(u),A:[1.45,1.4],B:[1.38,1.3],a:[.9+.25*Math.sin(u),.5],b:[.6-.25*Math.sin(u),.6],y:0});
POSE.walk=u=>({l:.04,A:[.42*Math.sin(u),.1+.5*Math.max(0,Math.cos(u))],B:[-.42*Math.sin(u),.1+.5*Math.max(0,-Math.cos(u))],a:[-.4*Math.sin(u),.3],b:[.4*Math.sin(u),.3],y:.02*Math.abs(Math.cos(u))});
POSE.point=u=>({l:.02,A:[.1,.05],B:[-.12,.05],a:[1.35+.05*Math.sin(u*4),.05],b:[-.2,.3],y:0});
POSE.think=u=>({l:.02,A:[.08,.05],B:[-.1,.05],a:[.5,2.35],b:[.35,1.3],y:0});
POSE.keep=u=>({l:.12,A:[.35,.5],B:[-.3,.5],a:[1.7,.5],b:[-1.7,-.5],y:-.08+.03*Math.sin(u*6)});
const digger=(x,y,m,d,u,o)=>{man(x,y,m,d,'dig',u,o);const k=.5+.5*Math.sin(u),a=[x+d*m*mix(.42,.5,k),y-m*mix(.95,.72,k)],b=[x+d*m*mix(.78,.7,k),y-m*mix(.12,-.06,k)];line([a,b],{w:m*.045,c:'#c9995e'});const q=[[-.07,0],[.07,0],[.07,.14],[0,.22],[-.07,.14]].map(([e,f])=>[b[0]+e*m,b[1]+f*m]);fill(q,'#c4cad2');line(q,{w:4,close:1})};
// chalk stamp: big number in a ring + name
const num=(t,r,n,name,sub,{x=300,y=330,c=YE,ny=930}={})=>{const a=at(r),p=cl((t-a)/.35),k=t-a;if(p<=0)return;line(circ(x,y,190,185,34,-1.4,5.1),{w:13,p:cl(k/.5)});text(String(n),x,y+105,300,{c,p:p});if(name)text(name,960,ny,170,{p:pr(t,r,.8),rot:-.012});if(sub)text(sub,960,ny+92,70,{p:cl((t-a-.35)/.7),c:YE})};
const arrow=(P,o={})=>{line(P,{w:12,...o});if((o.p??1)>=1){const[a,b]=[P[P.length-2],P[P.length-1]],q=Math.atan2(b[1]-a[1],b[0]-a[0]),r=o.r||46;line([[b[0]-r*Math.cos(q-.5),b[1]-r*Math.sin(q-.5)],b,[b[0]-r*Math.cos(q+.5),b[1]-r*Math.sin(q+.5)]],{w:o.w||12,c:o.c||WH})}};
const curve=(a,b,h,n=18)=>[...Array(n+1).keys()].map(i=>{const f=i/n;return[mix(a[0],b[0],f),mix(a[1],b[1],f)-h*4*f*(1-f)]});
const sign=(s,x,y,z,p,{c='#f4f1e6',ic='#1d2430',rot=0,post=1}={})=>{if(p<=0)return;const k=out(cl(p)),f=`${z}px Gochi`;L.font=f;const w=L.measureText(s).width/2+z*.42,h=z*.78,R=(a,b)=>[x+k*(a*Math.cos(rot)-b*Math.sin(rot)),y+k*(a*Math.sin(rot)+b*Math.cos(rot))];if(post){shade([[x-w*.7,y+h],[x-w*.7,y+h+z*1.4*k]],20,.4);line([[x-w*.7,y+h*.9],[x-w*.7,y+h+z*1.4*k]],{w:14});line([[x+w*.7,y+h*.9],[x+w*.7,y+h+z*1.4*k]],{w:14})}const B=[R(-w,-h),R(w,-h),R(w,h),R(-w,h)];shade([...B,B[0]],30,.5);fill(B,c,{a:.97});line(B,{close:1,w:8,c:ic,j:1});if(k>.6){L.save();L.translate(x,y+z*.33);L.rotate(rot);L.scale(k,k);L.font=f;L.textAlign='center';L.fillStyle=ic;L.fillText(s,0,0);L.restore()}};
const wipe=(p,a,b)=>{ // chalk duster wipes picture a away: b appears in bands
 a();if(p<=0)return;flush();X.save();X.beginPath();for(let i=0;i<6;i++){const f=cl(p*6-i);if(f>0)X.rect(i%2?W*(1-f)-40:-40,i*180,W*f+80,181)}X.clip();b();flush();X.restore();
 if(p<1){const i=Math.min(5,Math.floor(p*6)),f=p*6-i;X.save();X.translate(i%2?W*(1-f):W*f,i*180+90);X.rotate(.06);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=20;X.fillStyle='#d8b27a';X.fillRect(-90,-80,180,70);X.fillStyle='#4a5160';X.fillRect(-90,-10,180,80);X.restore()}};
const wob=(x,y,r)=>[x+(rnd(BO+x)-.5)*r,y+(rnd(BO*3+y)-.5)*r];
const crowdC=['#7d8aa0','#a06a5a','#59708f','#8f8a66','#5d7f73'],SK=['#f1cfae','#e2b48c','#f4d8bd','#c89066'],HR=['#2b2622','#4a3626','#1d1a1a','#8a6a45'];
const fan=(x,y,k,i,t,{up=0,c}={})=>{const sk=SK[i%4],cc=c||crowdC[i%5],b=Math.abs(Math.sin(t*5+i*1.7))*8*k*up;y-=b;fill([[x-50*k,y+260*k],[x-42*k,y+72*k],[x+42*k,y+72*k],[x+50*k,y+260*k]],cc,{a:.97});line([[x-50*k,y+260*k],[x-42*k,y+72*k],[x+42*k,y+72*k],[x+50*k,y+260*k]],{w:5,c:cc});fill(circ(x,y+8*k,40*k,45*k),sk,{a:.98});line(circ(x,y+2*k,41*k,45*k,18,-3.3,.16),{w:17*k,c:HR[i%4]});for(const q of[-14,14])fill(circ(x+q*k,y+8*k,5*k),'#1b1d24');if(up)fill(circ(x,y+27*k,10*k,8*k),'#5a2320');else line([[x-9*k,y+27*k],[x+9*k,y+27*k]],{w:4*k,c:'#5a2320',j:.4});if(up)for(const d of[-1,1])line([[x+d*42*k,y+82*k],[x+d*62*k,y+20*k],[x+d*52*k,y-48*k+Math.sin(t*7+i)*8*k]],{w:15*k,c:sk})};
const SC=[];const scene=(r,f)=>SC.push([at(r),f,r]);const K=(t,r,d)=>cl((t-at(r))/d);
