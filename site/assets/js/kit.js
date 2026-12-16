// The modelling kit: materials, shapes, signs and people-proof helpers that every stop uses.
import * as T from 'three';
export {T};
export const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const scene=new T.Scene();
export const moving=[];              // functions called every frame: (time, dt, streetX)
export const hot=[];                 // invisible boxes you can hover over
export const lamps=[];               // [x, y, z] of every street lamp
export const signs=[];               // sign materials that light up at dusk
export const calm=matchMedia('(prefers-reduced-motion:reduce)');
// Shared by every shader. glow is 0 by day and 1 at night.
export const U={glow:{value:0},time:{value:0},grain:{value:null},top:{value:new T.Color()},low:{value:new T.Color()}};

let seed=7;
export const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(seed/2147483647)*(b-a)};

/* ---------- one tiling noise texture: red is fine grain, green is soft blotches ---------- */
U.grain.value=(()=>{const N=256,d=new Uint8Array(N*N*4),grids={};
  const val=(p,x,y)=>{const g=grids[p]||(grids[p]=Float32Array.from({length:p*p},()=>R())),fx=x*p/N,fy=y*p/N,ix=fx|0,iy=fy|0,u=fx-ix,v=fy-iy,s=u*u*(3-2*u),t=v*v*(3-2*v),i1=(ix+1)%p,j1=(iy+1)%p;
    return lerp(lerp(g[iy*p+ix],g[iy*p+i1],s),lerp(g[j1*p+ix],g[j1*p+i1],s),t)};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;d[i]=255*(val(128,x,y)*.4+val(64,x,y)*.3+val(32,x,y)*.2+val(16,x,y)*.1);d[i+1]=255*clamp((val(4,x,y)*.5+val(8,x,y)*.3+val(16,x,y)*.2-.2)*1.6,0,1);d[i+3]=255}
  const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();

/* ---------- materials ----------
   A colour is written "kind#rrggbb", for example "brick#b5553c". No kind means plaster.
   All kinds live in one shader, so a whole building is a single draw call. */
const KIND={plaster:0,brick:1,wood:2,paint:3,steel:4,concrete:5,paving:6,asphalt:7,cloth:8,skin:9,gloss:10,leaf:11,tile:12,rubber:13,facade:14,glow:15,shutter:16,car:17,dark:18,cabin:19};
const HEAD=`
varying vec3 vP;varying vec3 vNo;varying float vKind;uniform float uGlow;uniform sampler2D uGrain;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float pRough=.9,pMetal=0.,pBump=0.;vec3 pEmit=vec3(0.),pTilt=vec3(0.);
void surface(inout vec3 c){
  int k=int(vKind+.5);vec3 a=abs(vNo);bool up=a.y>.6;
  vec2 q=up?vP.xz:(a.x>a.z?vP.zy:vP.xy);
  float f1=texture2D(uGrain,q*.8).r,f2=texture2D(uGrain,q*.11+.37).g,st=texture2D(uGrain,vec2(q.x*.16,q.y*.035)).g,gr=texture2D(uGrain,vec2(q.x*2.6,q.y*.22)).r;
  vec2 w=fwidth(q);float aa=max(w.x,w.y),far=1.-smoothstep(.02,.09,aa);
  // fine roughness: the slope of the grain, turned into a tilt of the surface
  vec2 sl=(vec2(texture2D(uGrain,q*.8+vec2(.006,0.)).r,texture2D(uGrain,q*.8+vec2(0.,.006)).r)-f1)*133.*far;
  float fold=texture2D(uGrain,vec2(q.x*1.1+q.y*.35,q.y*.42)).g,amp=0.;
  // rain streaks and splashed feet, for anything that stands outside
  float wear=up?1.:mix(.9,1.03,smoothstep(.2,.7,st))*mix(.74,1.,smoothstep(-.1,1.,vP.y+f2*.5));
  if(k==0){c*=(.86+.24*f2)*wear*(.95+.1*f1);amp=.0035;pRough=.94;}
  else if(k==1){float bh=.1,bw=.31,row=floor(q.y/bh),xx=q.x/bw+.5*mod(row,2.);vec2 f=vec2(fract(xx)*bw,fract(q.y/bh)*bh);float e=min(min(f.x,bw-f.x),min(f.y,bh-f.y)),m=smoothstep(.002,.007+aa,e),h=hash(vec2(floor(xx),row));
    vec3 b=c*(.66+.5*h)*(.86+.28*f1)*mix(vec3(1.),vec3(.82,.8,.95),step(.86,h));c=mix(mix(c*.8,vec3(.36,.31,.27),.7),b,mix(.8,m,far))*(.82+.3*f2)*wear;pBump=m*.006*far;amp=.003;pRough=.9;}
  else if(k==2){c*=.7+.6*gr;pBump=gr*.004;pRough=.62;}
  else if(k==3){c*=(.92+.14*f2);pRough=.42+.2*f2;}
  else if(k==4){c*=(.85+.25*gr);pRough=.28+.3*f2;pMetal=.85;}
  else if(k==5){c*=(.78+.34*f2)*(.92+.16*f1)*wear;amp=.003;pRough=.96;}
  else if(k==6){vec2 s=vec2(.62,.62),t=q/s;vec2 g=abs(fract(t)-.5);float e=.5-max(g.x,g.y),m=smoothstep(.008,.026+aa,e),h=hash(floor(t));c*=mix(1.,m*.36+.64,far)*(.84+.2*h)*(.8+.36*f2)*(.95+.1*f1);pBump=m*.006*far;amp=.002;pRough=.82+.12*f1;}
  else if(k==7){float g=texture2D(uGrain,q*2.3).r;c*=(.74+.5*g)*(.72+.5*f2);float lane=abs(fract(vP.z/4.1+.22)-.5);c*=1.-.16*smoothstep(.28,.16,abs(lane-.22));amp=.005;pRough=.8+.16*g-.26*f2;}
  else if(k==8){c*=.74+.5*fold;pBump=fold*.03;pRough=.95;}
  else if(k==9){c*=.95+.1*f2;pRough=.55;}
  else if(k==10){pRough=.14;}
  else if(k==11){c*=.82+.36*f2;pRough=.62;}
  else if(k==12){float t=fract(q.x/.26),r=fract(q.y/.3);c*=(.7+.42*hash(floor(q/vec2(.26,.3))))*(.6+.4*smoothstep(0.,.3,r));pBump=(sin(t*3.1416)*.04+r*.03)*far;pRough=.85;}
  else if(k==13){pRough=.78;}
  else if(k==14){vec2 s=vec2(.95,1.15),t=q/s,f=fract(t),id=floor(t);float m=up?0.:step(.22,f.x)*step(f.x,.8)*step(.24,f.y)*step(f.y,.8),h=hash(id+floor(vP.z));
    vec3 wall=c*(.86+.2*f2);c=mix(wall,vec3(.13,.18,.24)+.25*h*vec3(.5,.6,.7),m);pRough=mix(.95,.2,m);pEmit=m*step(.52,h)*uGlow*mix(vec3(1.,.62,.28),vec3(.75,.85,1.),step(.9,h))*(.35+.9*fract(h*7.));}
  else if(k==15){pEmit=c*(.12+2.6*uGlow);pRough=.3;}
  else if(k==16){float s=fract(q.y/.16);c*=(.62+.5*smoothstep(0.,.5,s)*smoothstep(1.,.6,s))*(.85+.25*f2);pBump=sin(s*6.283)*.012*far;pRough=.5;pMetal=.35;}
  else if(k==17){pRough=.2+.05*f2;pMetal=.3;}
  else if(k==19){pEmit=c*uGlow*(.42+.3*f2);c=vec3(.025,.035,.045);pRough=.12;}
  else{pRough=.95;}
  pTilt=amp*(up?vec3(sl.x,0.,sl.y):a.x>a.z?vec3(0.,sl.y,sl.x):vec3(sl,0.));
}`;
const teach=(m,body,frag)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGlow:U.glow,uTime:U.time,uGrain:U.grain,uTop:U.top,uLow:U.low});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+body.head).replace('#include <begin_vertex>','#include <begin_vertex>\n'+body.main);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+frag.head);for(const[a,b]of frag.swap)s.fragmentShader=s.fragmentShader.replace(a,b)};return m};
export const matter=teach(new T.MeshStandardMaterial({vertexColors:true}),
  {head:'attribute float kind;varying vec3 vP;varying vec3 vNo;varying float vKind;uniform float uTime;',
   main:'vP=position;vNo=normal;vKind=kind;if(kind>10.5&&kind<11.5){float sw=sin(uTime*1.3+position.x*.8+position.y*.6)*.018*position.y;transformed.x+=sw*.35+sin(uTime*3.1+position.x*9.+position.z*7.)*.012;}'},
  {head:HEAD,swap:[['#include <color_fragment>','#include <color_fragment>\nsurface(diffuseColor.rgb);'],['#include <roughnessmap_fragment>','float roughnessFactor=pRough;'],['#include <metalnessmap_fragment>','float metalnessFactor=pMetal;'],
   ['#include <normal_fragment_maps>',`{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=clamp(dFdx(pBump),-.02,.02),hy=clamp(dFdy(pBump),-.02,.02);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2)*.7);normal=normalize(normal-mat3(viewMatrix)*pTilt);}`],
   ['#include <emissivemap_fragment>','totalEmissiveRadiance+=pEmit;']]});
// Window glass. Behind each pane the shader draws a small room with walls, a lamp and curtains, so you can look in.
export const paneMat=teach(new T.MeshStandardMaterial({color:0xffffff,roughness:.3,envMapIntensity:.6}),
  {head:'attribute vec4 room;attribute vec2 who;flat varying vec4 vRoom;flat varying vec2 vWho;varying vec3 vP;',main:'vRoom=room;vWho=who;vP=position;'},
  {head:`flat varying vec4 vRoom;flat varying vec2 vWho;varying vec3 vP;uniform float uGlow;uniform vec3 uTop,uLow;float h1(float n){return fract(sin(n*91.7)*4375.5);}`,
   swap:[['#include <color_fragment>',`
   vec3 rd=normalize(vP-cameraPosition);vec3 lo=vec3(vRoom.x-vRoom.z*.5-.5,vRoom.y-.75,vP.z-2.3),hi=vec3(vRoom.x+vRoom.z*.5+.5,vRoom.y+vRoom.w+.45,vP.z);
   vec3 t3=(mix(lo,hi,step(0.,rd))-vP)/rd;float tt=min(t3.x,min(t3.y,t3.z));vec3 hit=vP+rd*tt;float s=vWho.x;
   vec3 wall=mix(vec3(.78,.62,.45),mix(vec3(.55,.66,.62),vec3(.74,.5,.42),h1(s+3.)),h1(s));vec3 room=wall;
   if(t3.y<t3.x&&t3.y<t3.z)room=rd.y>0.?vec3(.82,.78,.7):vec3(.34,.22,.14);
   else if(t3.x<t3.z)room=wall*.72;
   else{vec2 p=(hit.xy-vec2(vRoom.x,lo.y))/vec2(1.,1.);float off=(h1(s+1.)-.5)*.8;if(abs(p.x-off)<.34&&abs(p.y-1.65)<.24)room=mix(vec3(.9,.86,.78),vec3(.25,.4,.48),step(abs(p.x-off),.28)*step(abs(p.y-1.65),.18));if(p.y<.95&&abs(p.x+off)<.75)room=mix(vec3(.3,.2,.18),vec3(.2,.3,.34),h1(s+2.));}
   vec3 bulb=vec3(vRoom.x,hi.y-.25,vP.z-1.2);float li=1.35/(1.+1.6*dot(hit-bulb,hit-bulb));room*=.25+li;
   float u=(vP.x-vRoom.x)/vRoom.z,cw=.5-(.1+.16*h1(s+5.));float cur=step(cw,abs(u))*step(vRoom.z,2.2)*step(.3,h1(s+7.));vec3 cloth=mix(vec3(.86,.8,.7),vec3(.7,.42,.34),step(.6,h1(s+8.)))*(.72+.28*sin(u*vRoom.z*46.));room=mix(room,cloth*(.45+li*.3),cur);
   vec3 pGlass=room*(.1+vWho.y*(.12+1.25*uGlow))*mix(vec3(1.),vec3(1.12,.86,.56),uGlow);
   // what the glass reflects: sky, and the roofs across the road
   vec3 rf=vec3(rd.x+(h1(s+9.)-.5)*.05,rd.y+(h1(s+11.)-.5)*.05,-rd.z);float az=rf.x/rf.z*7.+vP.x*.22,roof=.03+.1*h1(floor(az))+.05*h1(floor(az*2.3)+4.);
   vec3 seen=mix(mix(uLow,uTop,.35)*vec3(.34,.35,.38),mix(uLow,uTop,clamp(rf.y*2.4,0.,1.)),smoothstep(-.006,.006,rf.y-roof));
   pGlass=pGlass*.85+seen*(.2+.8*pow(1.-abs(rd.z),3.));diffuseColor.rgb=room*.12;`],['#include <emissivemap_fragment>','totalEmissiveRadiance+=pGlass;']]});

/* ---------- collecting shapes into meshes ---------- */
export const sack=()=>({p:[],n:[],c:[],k:[],i:[],b:[]});
let into=sack(),panes=null,bone=0;
export const onBone=b=>bone=b;
const col=new T.Color(),m4=new T.Matrix4(),eul=new T.Euler(),quat=new T.Quaternion(),pos=new T.Vector3(),one=new T.Vector3(1,1,1);
export const put=(g,c,x=0,y=0,z=0,r=[0,0,0],shade)=>{g.applyMatrix4(m4.compose(pos.set(x,y,z),quat.setFromEuler(eul.set(...r)),one));
  const P=g.attributes.position.array,N=g.attributes.normal.array,n=P.length/3,at=into.p.length/3,h=c.indexOf('#'),k=KIND[c.slice(0,h)||'plaster'];col.set(c.slice(h));
  for(let i=0;i<P.length;i++){into.p.push(P[i]);into.n.push(N[i])}
  for(let i=0;i<n;i++){const s=shade?shade(P[i*3],P[i*3+1],P[i*3+2]):1;into.c.push(col.r*s,col.g*s,col.b*s);into.k.push(k);into.b.push(bone)}
  if(g.index)for(const v of g.index.array)into.i.push(v+at);else for(let i=0;i<n;i++)into.i.push(i+at)};
const fill=(s,f)=>{const o=into,b=bone;into=s;bone=0;try{f()}finally{into=o;bone=b}return s};
const geometry=s=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(s.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(s.n,3));g.setAttribute('color',new T.Float32BufferAttribute(s.c,3));g.setAttribute('kind',new T.Float32BufferAttribute(s.k,1));g.setIndex(s.i);return g};
export const model=(f,bones)=>{const s=fill(sack(),f),g=geometry(s);let o;if(bones){const si=new Uint16Array(s.b.length*4),sw=new Float32Array(s.b.length*4);s.b.forEach((b,i)=>{si[i*4]=b;sw[i*4]=1});g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));o=new T.SkinnedMesh(g,matter)}else o=new T.Mesh(g,matter);o.castShadow=o.receiveShadow=true;return o};
// Everything that never moves at one stop. Kept apart per stop so off-screen stops are skipped.
export const chunk=f=>{panes={p:[],r:[],w:[]};scene.add(model(f));const a=panes;panes=null;if(!a.p.length)return;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.p.map((_,i)=>i%3===2?1:0),3));g.setAttribute('room',new T.Float32BufferAttribute(a.r,4));g.setAttribute('who',new T.Float32BufferAttribute(a.w,2));const m=new T.Mesh(g,paneMat);m.receiveShadow=true;scene.add(m)};

/* ---------- shapes: x and z are centres, y is the bottom edge ---------- */
// A box with softened edges. Flat boxes are what made the old street look like toys.
const softBox=(w,h,d)=>{const s=[w/2,h/2,d/2],b=Math.min(.045,Math.min(w,h,d)*.22),p=[],n=[],ix=[],id=(x,y,z,a)=>((x>0)*4+(y>0)*2+(z>0))*3+a;
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])for(let a=0;a<3;a++){const v=[x,y,z];p.push(...v.map((q,i)=>q*(s[i]-(i===a?0:b))));n.push(...v.map((q,i)=>i===a?q:0))}
  const tri=(a,b,c)=>{const A=p.slice(a*3,a*3+3),B=p.slice(b*3,b*3+3),C=p.slice(c*3,c*3+3),u=B.map((v,i)=>v-A[i]),v=C.map((q,i)=>q-A[i]),o=(u[1]*v[2]-u[2]*v[1])*(A[0]+B[0]+C[0])+(u[2]*v[0]-u[0]*v[2])*(A[1]+B[1]+C[1])+(u[0]*v[1]-u[1]*v[0])*(A[2]+B[2]+C[2]);o>0?ix.push(a,b,c):ix.push(a,c,b)},quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
  const at=(a,sa,o1,s1,o2,s2,f)=>{const v=[0,0,0];v[a]=sa;v[o1]=s1;v[o2]=s2;return id(...v,f)};
  for(let a=0;a<3;a++){const o=(a+1)%3,q=(a+2)%3;for(const s of[-1,1]){quad(at(a,s,o,-1,q,-1,a),at(a,s,o,1,q,-1,a),at(a,s,o,1,q,1,a),at(a,s,o,-1,q,1,a));for(const t of[-1,1])quad(at(a,s,o,t,q,-1,a),at(a,s,o,t,q,1,a),at(a,s,o,t,q,1,o),at(a,s,o,t,q,-1,o))}}
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])tri(id(x,y,z,0),id(x,y,z,1),id(x,y,z,2));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);return g};
export const box=(x,y,z,w,h,d,c,r)=>put(Math.min(w,h,d)<.07?new T.BoxGeometry(w,h,d):softBox(w,h,d),c,x,y+h/2,z,r);
export const cyl=(x,y,z,r1,h,c,r2=r1,seg=16,r)=>put(new T.CylinderGeometry(r2,r1,h,seg),c,x,y+h/2,z,r);
export const ball=(x,y,z,r,c,s=1)=>{const g=new T.SphereGeometry(r,16,12);if(s!==1)g.scale(1,s,1);put(g,c,x,y,z)};
export const beam=(a,b,r,c,r2=r)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),g=new T.CylinderGeometry(r2,r,l,8);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));put(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)};
// Smooth skin over a stack of rounded rings: [height, half width, half depth, shift x, shift z]. sq<1 makes the rings squarer.
export const loft=(rings,c,{seg=18,sq=1,x=0,y=0,z=0,r,shade,lie}={})=>{const p=[],ix=[],n=rings.length;const pw=v=>Math.sign(v)*Math.abs(v)**sq;
  for(const[h,a,b,ox=0,oz=0]of rings)for(let i=0;i<seg;i++){const t=i/seg*Math.PI*2;p.push(ox+pw(Math.cos(t))*a,h,oz+pw(Math.sin(t))*b)}
  for(let j=0;j<n-1;j++)for(let i=0;i<seg;i++){const a=j*seg+i,b=j*seg+(i+1)%seg;ix.push(a,a+seg,b,b,a+seg,b+seg)}
  for(const j of[0,n-1]){const q=rings[j],m=p.length/3;p.push(q[3]||0,q[0],q[4]||0);for(let i=0;i<seg;i++){const a=j*seg+i,b=j*seg+(i+1)%seg;j?ix.push(m,b,a):ix.push(m,a,b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);if(lie)g.applyMatrix4(new T.Matrix4().set(0,1,0,0, 1,0,0,0, 0,0,-1,0, 0,0,0,1));g.computeVertexNormals();put(g,c,x,y,z,r,shade)};
export const glass=(x,y,z,w,h,on=R()>.4)=>{const a=[x-w/2,y],b=[x+w/2,y+h],s=R(1,90);for(const[i,j]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){panes.p.push(i?b[0]:a[0],j?b[1]:a[1],z+.035);panes.r.push(x,y,w,h);panes.w.push(s,on?1:0)}};

// Drive something along the street for ever. It wraps round out of sight, and things sharing a loop length keep their spacing.
export const cruise=(o,v,x0,loop)=>moving.push((t,dt,at)=>{const x=x0+v*t-at+loop/2;o.position.x=at+x-Math.floor(x/loop)*loop-loop/2});

/* ---------- signs, hover facts ---------- */
export const board=(x,y,z,w,h,draw,{glow=0,px=160,ry=0,parent=scene}={})=>{const c=document.createElement('canvas');c.width=w*px;c.height=h*px;const g=c.getContext('2d');g.scale(px,px);g.textAlign='center';g.textBaseline='middle';draw(g,w,h);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const mt=glow?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0});if(!glow)signs.push(mt);
  const m=new T.Mesh(new T.PlaneGeometry(w,h),mt);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=!glow;parent.add(m);return m};
export const sign=(bg,ink,font,text)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=ink;g.font=font;g.fillText(text,w/2,h/2+.02)};
const unseen=new T.MeshBasicMaterial({visible:false});
export const fact=(x,y,z,w,h,d,title,text,obj)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),unseen);m.position.set(x,y+h/2,z);m.userData={title,text,obj,top:h/2};(obj||scene).add(m);hot.push(m);return m};
export const tell=(g,title,text,w=.9,h=1.95)=>{fact(0,0,0,w,h,.9,title,text,g);return g};
// A soft pool of light on the ground
const pool=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=16;i++){const q=i/16;r.addColorStop(q,`rgba(255,255,255,${(1-q)**3})`)}g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
export const glowMats=[];
export const halo=(x,y,z,w,h,color,k,parent=scene,flat)=>{const mt=new T.MeshBasicMaterial({map:pool,color:new T.Color(color).multiplyScalar(flat?1.1:2.6),transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,fog:false});glowMats.push([mt,k]);const m=new T.Mesh(new T.PlaneGeometry(w,h),mt);if(flat)m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.userData.ghost=1;parent.add(m);return m};
