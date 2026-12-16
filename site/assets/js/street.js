// Puts the street together: renderer, sky, light, camera, pointer and the frame loop.
import {T,U,scene,moving,hot,lamps,signs,glowMats,matter,paneMat,calm,lerp,clamp,tell,fact} from './kit.js';
import {$,items,measure,place,daylight,paint,mark,goFlat} from './ui.js';
import {person} from './people.js';
import './city.js';
import './traffic.js';
import './stops/1-synod.js';
import './stops/2-cafe.js';
import './stops/3-sensorspine.js';
import './stops/4-safesoc.js';
import './stops/5-projects.js';
import './stops/6-skills.js';
import './stops/7-college.js';
import './stops/8-hello.js';
import './stops/9-home.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const canvas=$('#street'),gl=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(32,1,1,260);
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.NeutralToneMapping;gl.toneMappingExposure=1.02;
scene.fog=new T.Fog(0xffffff,34,105);

/* ---------- light ---------- */
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-27,right:27,top:24,bottom:-16,near:1,far:90});sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;sun.shadow.radius=2.2;
scene.add(sun,sun.target);
// Four real lights that always sit under the nearest street lamps
const bulbs=Array.from({length:4},()=>{const l=new T.PointLight(0xffb467,0,13,1.7);scene.add(l);return l});

/* ---------- sky: colour, clouds, sunset, stars. It also lights the scene and shows up in every window. ---------- */
const skyU={top:U.top,low:U.low,sunny:{value:new T.Color()},night:U.glow,time:U.time,grain:U.grain,at:{value:0},dusk:{value:0},dark:{value:0}};
const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 top,low,sunny;uniform float time,at,dusk,dark;uniform sampler2D grain;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float puff(vec2 u){return texture2D(grain,u).g*.52+texture2D(grain,u*2.3+.31).g*.27+texture2D(grain,u*5.1+.17).g*.14+texture2D(grain,u*11.+.6).g*.07;}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.46,y),.75));
    c+=sunny*dusk*.55*exp(-length(vec2(v.x+.22,(v.y-.06)*1.9))*4.2)*step(v.z,0.);
    // clouds: soft heaps, bright on top and grey underneath
    vec2 u=vec2(atan(v.x,-v.z)*.34+time*.0011+at*.0014,y*.95);u+=(texture2D(grain,u*1.7+.2).g-.5)*.05;
    float n=puff(u),up=puff(u+vec2(-.012,.03)),cl=smoothstep(.5,.74,n)*smoothstep(.02,.16,y);
    vec3 cc=mix(mix(low,top,.35)*.96+.05,mix(vec3(1.),sunny,.2+.55*dusk)*1.04,clamp(.55+(n-up)*3.2,0.,1.));c=mix(c,mix(cc,top*1.9+.02,dark),cl*(.86-.5*dark));
    vec2 g=vec2(atan(v.x,-v.z),v.y)*95.,id=floor(g);float s=h(id);c+=dark*step(.965,s)*smoothstep(.16,.0,length(fract(g)-.5-.3*vec2(h(id+3.)-.5,h(id+7.)-.5)))*(.35+.9*h(id+1.))*(1.-cl)*smoothstep(.02,.2,y);
    vec2 m=v.xy/max(-v.z,.01)-vec2(.40,.285);float r=length(m);   // measured on the picture plane, so the moon stays round
    c+=dark*(vec3(1.,.96,.86)*(.75+.25*texture2D(grain,m*5.).g)*smoothstep(.0205,.0192,r)+vec3(.3,.34,.55)*.5*exp(-r*13.));
    if(v.y<0.)c=mix(low,vec3(.2,.18,.17)*(1.-dark*.8),smoothstep(0.,-.12,v.y));
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});
const dome=new T.Mesh(new T.SphereGeometry(200,48,32),skyMat);dome.frustumCulled=false;dome.renderOrder=-1;scene.add(dome);
const pm=new T.PMREMGenerator(gl),envScene=new T.Scene(),envDome=new T.Mesh(new T.SphereGeometry(50,32,24),skyMat);envScene.add(envDome);let env=null,envDay=-9;
const relight=day=>{if(Math.abs(day-envDay)<.025)return;envDay=day;const o=env;const a=U.top.value.clone(),b=U.low.value.clone(),pale=c=>{const g=c.r*.3+c.g*.55+c.b*.15;c.lerp(new T.Color(g*1.04,g,g*.95),.55)};pale(U.top.value);pale(U.low.value);env=pm.fromScene(envScene,.01,1,100);U.top.value.copy(a);U.low.value.copy(b);scene.environment=env.texture;if(o)o.dispose()};

/* ---------- me ---------- */
const me=tell(person(12,3.75,{top:'#c8452a',legs:'#2b3550',skin:'#a9714c',bag:'#2f5f6b',s:1.06}),'That’s me','Scroll and I’ll walk with you.');
const people=[...new Set(hot.map(h=>h.userData.obj).filter(o=>o&&o.idle))].filter(o=>o!==me);

/* ---------- quality: starts high on a computer, and steps down by itself if frames get slow ---------- */
let W=innerWidth,H=innerHeight,small=W<=860,quality=small?0:3,composer=null,ao=null,bloom=null;
const forced=new URLSearchParams(location.search).get('quality');if(forced!==null)quality=clamp(+forced||0,0,3);
const hush=f=>(...a)=>{const off=[];scene.traverseVisible(o=>{if(o.userData.ghost)off.push(o)});off.forEach(o=>o.visible=false);f(...a);off.forEach(o=>o.visible=true)};
const fit=()=>{measure();W=innerWidth;H=innerHeight;small=W<=860;const dpr=devicePixelRatio||1,pr=quality>2?clamp(dpr*1.35,1.35,2):Math.min(dpr,quality>1?1.75:quality?1.4:small?1.6:1.25);   // 3 draws extra pixels and shrinks them, for crisper detail
  gl.setPixelRatio(pr);gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  if(quality&&!composer){composer=new EffectComposer(gl,new T.WebGLRenderTarget(W*pr,H*pr,{type:T.HalfFloatType,samples:4}));composer.addPass(new RenderPass(scene,cam));
    ao=new GTAOPass(scene,cam,W,H);ao.updateGtaoMaterial({radius:.75,distanceExponent:1.6,thickness:1.2,scale:1.2,samples:16});ao.updatePdMaterial({radius:5,samples:16,rings:2,depthPhi:2,normalPhi:3,lumaPhi:10});ao.blendIntensity=.95;
    // Glows, smoke and speech bubbles must not cast contact shadows
    ao._renderOverride=hush(ao._renderOverride.bind(ao));
    const size=ao.setSize.bind(ao);ao.setSize=(w,h)=>size(W,H);composer.addPass(ao);
    bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.3,.55,1);composer.addPass(bloom);composer.addPass(new OutputPass())}
  if(composer){composer.setPixelRatio(pr);composer.setSize(W,H);ao.enabled=quality>1}};
addEventListener('resize',fit);fit();
let slow=0,seen=0;
const pace=ms=>{if(forced!==null||!quality||ms>250||(seen+=ms)<1500)return;slow=ms>(quality>2?24:42)?slow+ms:Math.max(0,slow-ms);if(slow>900){slow=0;seen=700;quality=Math.max(0,quality-(ms>80?2:1));if(!quality)composer=null;fit()}};

if(forced!==null)window.street={gl,scene,cam,composer};   // for checking by hand

/* ---------- pointer ---------- */
const ray=new T.Raycaster(),ptr=new T.Vector2(9,9),tip=$('#tip'),mouse={x:0,y:0,in:false,px:0,py:0},start=place(),V={...start,mx:0,my:0},tmp=new T.Vector3();
let over=null,held=0,last=performance.now(),clock=0,stride=0,wasOver=null;
const busy=t=>t&&t.closest&&t.closest('.panel,nav,a,button'),canHover=matchMedia('(hover:hover)');
addEventListener('pointermove',e=>{mouse.px=e.clientX/W-.5;mouse.py=e.clientY/H-.5;if(e.pointerType==='mouse'){mouse.x=e.clientX;mouse.y=e.clientY;mouse.in=!busy(e.target)}});
addEventListener('scroll',()=>{mouse.in=!!mouse.x&&!busy(document.elementFromPoint(mouse.x,mouse.y))},{passive:true});
document.addEventListener('pointerleave',()=>mouse.in=false);
hot.forEach(h=>h.layers.set(1));ray.layers.set(1);
const look=(x,y,click)=>{ptr.set(x/W*2-1,1-y/H*2);ray.setFromCamera(ptr,cam);const h=ray.intersectObjects(hot).map(i=>i.object);return click&&h.find(o=>o.userData.open!=null)||h[0]||null};   // a click reaches the shop shelf through passing traffic
canvas.addEventListener('click',e=>{const touch=!canHover.matches||e.pointerType!=='mouse';let h=null;for(const[a,b]of touch?[[0,0],[14,0],[-14,0],[0,14],[0,-14]]:[[0,0]])if(h=look(e.clientX+a,e.clientY+b,1))break;if(touch){over=h;held=h?3.2:0}if(h&&h.userData.open!=null)items[h.userData.open].open=true});

/* ---------- the loop ---------- */
let begun=false,alive=true;
function frame(now){requestAnimationFrame(frame);if(document.hidden||!alive)return;const ms=now-last,dt=Math.min(.05,ms/1000);last=now;pace(ms);const still=calm.matches;if(!still)clock+=dt;U.time.value=clock;
  const s=place(),k=still||!begun?1:1-Math.exp(-dt*5);for(const p of['x','day','wide','me'])V[p]+=(s[p]-V[p])*k;V.mx+=(mouse.px-V.mx)*(still?0:.06);V.my+=(mouse.py-V.my)*(still?0:.06);
  const[,top,low,sc,si,ei,glow]=daylight(V.day),d=V.day;paint([0,top,low]);mark(s.i,d);U.glow.value=glow;
  skyU.top.value.set(top);skyU.low.value.set(low);skyU.sunny.value.set(sc);skyU.at.value=V.x;skyU.dusk.value=clamp(1-Math.abs(d-.76)*6,0,1);skyU.dark.value=clamp((d-.84)*9,0,1);relight(d);scene.environmentIntensity=ei;
  scene.fog.color.set(low);sun.color.set(sc);sun.intensity=si;signs.forEach(m=>m.emissiveIntensity=glow*.75);glowMats.forEach(([m,q])=>m.opacity=Math.max(0,glow-.25)*q);
  const h=lerp(-13,16,d);sun.position.set(V.x+h,22-Math.abs(h)*.6,20);sun.target.position.set(V.x,0,0);
  const near=lamps.map(l=>[Math.abs(l[0]-V.x),l]).sort((a,b)=>a[0]-b[0]);bulbs.forEach((b,i)=>{const[q,l]=near[i];b.position.set(...l);b.intensity=Math.max(0,glow-.2)*85*clamp((30-q)/8,0,1)});
  // Camera: far back for the opening and closing views, close at each stop. Wide, short windows step further back so the train stays below the opening words
  const tan=Math.tan(16*Math.PI/180),need=small?lerp(Math.max(10.8,23*cam.aspect),Math.max(15,27*cam.aspect),V.wide):lerp(21,Math.max(34,20.6*cam.aspect),V.wide),dist=clamp(need/(2*tan*cam.aspect),small?20:17.5,64);
  const yaw=(small?-1.2:lerp(-3.6,0,V.wide))+V.mx*lerp(5,7,V.wide),fx=small?0:lerp(.17,0,V.wide),fy=small?lerp(-.2,.29,V.wide):lerp(.06,.255,V.wide)+.045*d*V.wide;
  scene.fog.near=dist+16;scene.fog.far=dist+95;cam.position.set(V.x+yaw,4.6-V.my*2.2,dist);cam.lookAt(V.x,3.5,0);cam.setViewOffset(W,H,-fx*W,-fy*H,W,H);dome.position.copy(cam.position);
  // Me, walking along
  const gx=V.x+clamp(V.me,-4.2,small?4.2:9),step=gx-me.position.x;me.position.x=gx;me.position.z=3.95;stride+=Math.abs(step)*2.9;me.go=lerp(me.go||0,!still&&Math.abs(step)>.004?1:0,.14);const face=Math.abs(step)>.004?Math.sign(step)*1.45:.15;me.rotation.y+=(face-me.rotation.y)*(still?1:.14);me.idle(clock,dt);if(me.go>.01||!begun)me.walk(stride,me.go);
  moving.forEach(f=>f(clock,still?0:dt,V.x));people.forEach(p=>p.idle(clock,dt));
  if(quality&&composer){bloom.strength=.1+glow*.32;composer.render()}else gl.render(scene,cam);
  if(!begun){begun=true;canvas.classList.add('on')}
  // Hover card. People wave when you point at them.
  if(held>0){held-=dt;if(held<=0)over=null}else if(canHover.matches)over=mouse.in?look(mouse.x,mouse.y):null;
  document.body.style.cursor=over?'pointer':'';
  if(over){const u=over.userData;if(wasOver!==over){tip.children[0].textContent=u.title;tip.children[1].textContent=u.text;if(u.obj&&u.obj.idle)u.obj.userData.wave=1.7}over.getWorldPosition(tmp);tmp.y+=u.top;tmp.project(cam);const w=tip.offsetWidth,q=tip.offsetHeight;
    tip.style.transform=`translate(${clamp((tmp.x+1)/2*W-w/2,12,W-w-12)}px,${clamp((1-tmp.y)/2*H-q-10,74,H-q-12)}px)`;tip.style.opacity=1}else tip.style.opacity=0;
  wasOver=over}
requestAnimationFrame(frame);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();alive=false;goFlat()});
