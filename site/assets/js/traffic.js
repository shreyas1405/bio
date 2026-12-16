// Cars, the auto, the bus, the cyclist and people walking by.
import {T,put,model,scene,moving,box,cyl,ball,beam,loft,fact,board,halo,cruise} from './kit.js';
import {person} from './people.js';
const SIDE=[Math.PI/2,0,0];

// A wheel that really turns: tyre, alloy rim, five spokes
const wheel=(parent,x,z,r,w=.22,rim='steel#c3c7cc')=>{const s=Math.sign(z)||1,m=model(()=>{const tyre=new T.TorusGeometry(r-.075,.085,12,28);tyre.scale(1,1,w/.17);put(tyre,'rubber#17171a');cyl(0,-w/2,0,r-.07,w,'rubber#1d1d20',r-.07,24,SIDE);const f=s*(w/2+.006);
    cyl(0,-.01,f,r*.7,.02,'rubber#2a2b2e',r*.7,24,SIDE);for(let i=0;i<5;i++)box(Math.sin(i*1.2566)*r*.34,Math.cos(i*1.2566)*r*.34-r*.31,f+s*.012,.075*r/.33,r*.62,.03,rim,[0,0,-i*1.2566]);cyl(0,-.02,f+s*.02,r*.16,.04,rim,r*.16,12,SIDE)});
  m.position.set(x,r,z);parent.add(m);m.userData.r=r;return m};

/* ---------- a car, lofted nose to tail ---------- */
const car=({paint,suv})=>{const g=new T.Group(),up=suv?.2:0,base=.2+up*.5,wr=suv?.37:.335,ax=1.36,belt=.94+up,roof=suv?1.72:1.43,S=(x,top,w)=>[x,(top-base)/2,w,(top+base)/2];
  g.add(model(()=>{const p='car'+paint;
    // lower body
    loft(suv?[S(-2.1,.72+up,.6),S(-2.06,.95+up,.8),S(-1.85,belt+.04,.885),S(-1,belt+.02,.91),S(.3,belt,.91),S(1,belt-.02,.905),S(1.7,belt-.1,.88),S(2,belt-.22,.8),S(2.1,belt-.4,.62)]
      :[S(-2.26,.66,.55),S(-2.21,.9,.76),S(-2,.985,.85),S(-1.45,.985,.895),S(-.5,belt+.01,.9),S(.45,belt,.9),S(1.05,.9,.89),S(1.7,.79,.86),S(2.1,.67,.77),S(2.24,.56,.6)],p,{lie:1,sq:.46,seg:40});
    // glasshouse, then the roof skin over it
    const G=suv?[[-1.98,.06,.76,belt],[-1.8,(roof-belt)*.42,.76,belt+(roof-belt)*.4],[-1.5,(roof-belt)/2,.74,(roof+belt)/2],[.1,(roof-belt)/2,.73,(roof+belt)/2],[.45,(roof-belt)*.44,.74,belt+(roof-belt)*.42],[1.2,.05,.76,belt-.02]]
      :[[-1.75,.05,.74,belt],[-1.2,(roof-belt)*.32,.73,belt+(roof-belt)*.3],[-.7,(roof-belt)*.47,.7,belt+(roof-belt)*.46],[-.15,(roof-belt)/2,.69,(roof+belt)/2],[.3,(roof-belt)*.45,.7,belt+(roof-belt)*.44],[1.2,.05,.76,belt-.03]];
    loft(G.map(([x,h,w,c])=>[x,h+.02,w,c]),'gloss#12171c',{lie:1,sq:.55,seg:36});
    loft(suv?[[-1.86,.03,.6,roof-.1],[-1.5,.05,.7,roof-.02],[.05,.05,.7,roof-.02],[.4,.03,.62,roof-.08]]:[[-1.02,.02,.56,roof-.12],[-.7,.035,.64,roof-.045],[-.15,.04,.655,roof-.012],[.22,.02,.6,roof-.065]],p,{lie:1,sq:.6,seg:30});
    for(const s of[-1,1]){
      if(suv){beam([.42,roof-.07,s*.67],[1.12,belt-.03,s*.79],.036,p);beam([-1.78,roof-.12,s*.67],[-1.98,belt,s*.78],.06,p);beam([-.35,roof-.05,s*.69],[-.35,belt-.03,s*.79],.045,'rubber#15171a');beam([-1.7,roof+.02,s*.6],[.2,roof+.02,s*.6],.025,'steel#aeb3b8')}
      else{beam([.25,roof-.07,s*.64],[1.1,belt-.03,s*.79],.034,p);beam([-1,roof-.13,s*.6],[-1.72,belt-.02,s*.76],.06,p);beam([-.32,roof-.04,s*.66],[-.36,belt-.03,s*.79],.035,'rubber#15171a')}
      // arches, sill, door lines, handles, mirrors, lights
      for(const x of[-ax,ax])cyl(x,wr-.02,s*(x<0?.872:.845),wr+.065,.05,'rubber#141518',wr+.065,30,SIDE);
      box(0,base-.01,s*.86,2*ax-.85,.1,.06,'rubber#1b1c1f');box(-.2,belt-.035,s*.885,suv?3.1:2.6,.022,.02,'steel#cfd3d7');
      for(const x of[.86,-.36,-1.2])box(x,base+.16,s*.9,.012,belt-base-.28,.01,'rubber#0f1012');for(const x of[-.16,-.98])box(x,belt-.16,s*.905,.2,.032,.03,'steel#cfd3d7');
      loft([[belt+.02,.06,.03],[belt+.07,.09,.07],[belt+.15,.08,.06],[belt+.17,.04,.03]],p,{x:.84,z:s*.93});
      box(suv?1.98:2.06,suv?belt-.3:.6,s*.56,.22,.11,.34,'glow#fff3da',[0,s*.35,0]);box(suv?-2.04:-2.19,suv?belt-.2:.76,s*.6,.1,suv?.26:.12,.3,'glow#b3150c',[0,s*-.2,0])}
    const n=suv?2.09:2.235;box(n-.02,base+.06,0,.08,.17,1.1,'rubber#101114');box(n-.02,base+.28,0,.06,.07,.72,'steel#b9bec3');box(n+.03,base+.1,0,.03,.12,.46,'paint#f0f0ea');box(-n-.01,base+.2,0,.03,.12,.46,'paint#f0f0ea')}));
  g.userData.wheels=[];for(const x of[-ax,ax])for(const s of[-1,1])g.userData.wheels.push(wheel(g,x,s*.78,wr));
  halo(4,.03,0,5,2.6,0xfff0cf,.6,g,1);halo(2.25,suv?.82:.65,.62,.9,.7,0xfff0cf,.8,g);halo(-2.3,.8,.65,.7,.5,0xff3a22,.6,g);return g};

const auto=()=>{const g=new T.Group();g.add(model(()=>{const gr='car#2e7d3f',yl='cloth#e2b22a';
    loft([[-1.12,.2,.5,.55],[-1.05,.3,.6,.6],[-.2,.31,.62,.6],[.1,.16,.6,.44],[.55,.15,.56,.43],[.72,.3,.5,.62],[1.05,.36,.4,.68],[1.22,.26,.22,.62]],gr,{lie:1,sq:.55,seg:30});
    loft([[-1.12,.3,.58,1.42],[-1,.42,.62,1.4],[-.75,.06,.64,1.8],[.2,.05,.64,1.82],[.62,.04,.6,1.78]],yl,{lie:1,sq:.5,seg:26});box(-1.05,.9,0,.1,.75,1.18,yl);
    for(const s of[-1,1]){beam([.62,1.76,s*.58],[1,.95,s*.46],.025,'rubber#17181a');beam([-.35,.9,s*.6],[-.35,1.78,s*.62],.025,'rubber#17181a');box(-.68,.92,s*.6,.6,.34,.03,yl)}
    box(.84,1.02,0,.02,.72,.98,'gloss#26323a',[0,0,.45]);box(-.72,.62,0,.5,.2,1,'rubber#3a2a26');box(-.95,.8,0,.14,.5,1,'rubber#3a2a26');
    cyl(1.22,.66,0,.1,.08,'glow#fff3da',.1,16,[0,0,-Math.PI/2]);box(1.02,.28,0,.5,.06,.26,gr);for(const s of[-1,1])box(-1.14,.5,s*.42,.04,.12,.12,'glow#b3150c')}));
  const d=person(0,0,{top:'#a98a52',legs:'#4b463c',ry:Math.PI/2,s:.9,pose:{3:[-1.1,0,0],4:[-1.1,0,0],5:[-.3,0,0],6:[-.3,0,0],7:[-1.5,0,0],8:[-1.5,0,0],9:[1.4,0,0],10:[1.4,0,0]}});d.position.set(.18,-.1,0);g.add(d);
  g.userData.wheels=[wheel(g,1.02,.02,.24,.12),wheel(g,-.68,.52,.24,.14),wheel(g,-.68,-.52,.24,.14)];halo(2.5,.03,0,3.2,1.8,0xfff0cf,.5,g,1);return g};

const bus=()=>{const g=new T.Group();g.add(model(()=>{loft([[-4.2,1.18,1.14,1.72],[-4.1,1.28,1.22,1.74],[3.95,1.28,1.22,1.74],[4.15,1.18,1.16,1.7]],'car#2a62a6',{lie:1,sq:.3,seg:40});
    for(const s of[-1,1]){box(0,1.5,s*1.2,7.7,.98,.06,'gloss#141a20');for(let i=0;i<7;i++)box(-3.6+i*1.2,1.5,s*1.225,.05,.98,.03,'rubber#0e1013');for(let i=0;i<6;i++)box(-3+i*1.2,1.6,s*1.232,1.02,.78,.015,'cabin#ffdcae');box(0,1.1,s*1.225,7.9,.1,.03,'paint#e8e6df');box(0,.78,s*1.225,7.9,.05,.03,'paint#e8e6df');
      for(const x of[-2.5,2.6])cyl(x,.47,s*1.2,.56,.06,'rubber#141518',.56,30,SIDE)}
    box(4.16,1.35,0,.06,1.15,2.05,'gloss#141a20');box(0,2.98,0,5,.24,1.6,'paint#c9cdd1');for(const s of[-1,1]){box(4.14,.72,s*.85,.1,.16,.34,'glow#fff3da');box(-4.2,1,s*.95,.06,.4,.16,'glow#b3150c');beam([4.15,2.5,s*1.1],[4.4,2.2,s*1.25],.03,'rubber#141518');box(4.42,1.95,s*1.27,.06,.36,.2,'rubber#141518')}}));
  for(const s of[-1,1])board(0,2.7,s*1.25,2.4,.3,(c,w,h)=>{c.fillStyle='#120d08';c.fillRect(0,0,w,h);c.fillStyle='#ffb02e';c.font='700 .2px "Noto Sans Kannada",Figtree';c.fillText('ಮೆಜೆಸ್ಟಿಕ್  Majestic',w/2,h/2+.02)},{glow:1,parent:g,ry:s>0?0:Math.PI});
  g.userData.wheels=[];for(const x of[-2.5,2.6])for(const s of[-1,1])g.userData.wheels.push(wheel(g,x,s*1.08,.47,.28));halo(6.3,.03,0,5.5,3,0xfff0cf,.6,g,1);return g};

const drive=(o,z,v,x0,loop)=>{scene.add(o);o.position.set(x0,0,z);if(v<0)o.rotation.y=Math.PI;cruise(o,v,x0,loop);const w=o.userData.wheels;if(w)moving.push((t,dt)=>w.forEach(q=>q.rotation.z-=Math.abs(v)*dt/q.userData.r));return o};
// Near lane. The bus is last in a long loop, so it comes by now and then instead of blocking a stop.
const red=drive(car({paint:'#8e1420'}),7.2,6.2,3,170),rick=drive(auto(),7.4,6.2,-13,170);drive(car({paint:'#1d2a3c'}),7.2,6.2,-42,170);drive(bus(),7.5,6.2,-82,340);
fact(0,0,0,4.6,1.7,1.9,'Anywhere is fine','I’m happy to relocate for the right job.',red);fact(0,0,0,2.4,2,1.4,'Night shift','Late hours are fine with me too.',rick);
// Far lane, coming the other way
drive(car({paint:'#e9e9e6',suv:1}),10.9,-6.8,24,100);drive(car({paint:'#5d6a70'}),10.9,-6.8,66,100);

/* ---------- cyclist ---------- */
{const g=new T.Group(),r=person(0,0,{top:'#2f7f72',legs:'#34373f',hat:'#e9e6df',ry:Math.PI/2,bag:'#3a3d46',pose:{1:[.5,0,0],3:[-1.35,0,0],4:[-1.35,0,0],5:[-.25,0,0],6:[-.25,0,0]}});r.position.set(-.3,.06,0);g.add(r);
g.add(model(()=>{const f='car#9c2b22',S=[-.2,.88,0],H=[.38,.86,0],B=[-.05,.34,0],A=[-.55,.36,0],F=[.55,.36,0];beam(S,H,.02,f);beam(S,B,.02,f);beam(B,H,.022,f);beam(B,A,.014,f);beam(S,A,.012,f);beam([.36,1.02,0],F,.018,f);beam([.36,1.02,-.24],[.36,1.02,.24],.016,'rubber#1b1b1d');box(-.24,.92,0,.26,.05,.14,'rubber#1b1b1d');cyl(-.05,.34,.03,.1,.02,'steel#9a9a9c',.1,16,SIDE)}));
g.userData.wheels=[-.55,.55].map(x=>{const w=model(()=>{put(new T.TorusGeometry(.33,.022,8,32),'rubber#17171a');for(let i=0;i<9;i++)beam([0,0,0],[Math.cos(i*.7)*.32,Math.sin(i*.7)*.32,0],.004,'steel#c3c7cc')});w.position.set(x,.36,0);w.userData.r=.35;g.add(w);return w});drive(g,5.75,3.6,9,76);
moving.push(t=>{const b=r.userData.bones;for(const k of[0,1]){const p=t*5+k*Math.PI;b[7+k].rotation.x=-1.12-Math.sin(p)*.36;b[9+k].rotation.x=1.3-Math.sin(p+1.1)*.45}})}

/* ---------- people walking by ---------- */
[[1.2,4.1,{top:'#6d7f54',legs:'#3b3640',bag:'#5a3d2c'},-12],[-1.05,3.55,{top:'#a65c78',skirt:'#d9c08c',long:1},20],[.95,4.25,{top:'#4d5d93',legs:'#2e3038'},29],[-1.25,4.2,{top:'#d8d2c4',legs:'#4a5568',long:1,bag:'#8c3b2e'},6]].forEach(([v,z,o,x0])=>{const g=person(0,0,{...o,ry:Math.PI/2}),h=new T.Group();h.add(g);drive(h,z,v,x0,66);moving.push(t=>g.walk(t*4.3*Math.abs(v)))});

/* ---------- a good dog ---------- */
{const d=new T.Group(),tail=new T.Group(),c='cloth#b98450',k='cloth#8a5c36';d.add(model(()=>{loft([[-.36,.06,.06,.42],[-.3,.12,.1,.42],[-.05,.11,.095,.42],[.18,.145,.11,.43],[.3,.11,.09,.47],[.38,.07,.07,.52]],c,{lie:1});loft([[.28,.07,.06,.56],[.36,.1,.085,.62],[.46,.09,.075,.63],[.54,.05,.045,.6],[.64,.04,.038,.58],[.67,.02,.02,.585]],c,{lie:1});ball(.665,.597,0,.02,'gloss#17110f');
  for(const s of[-1,1]){ball(.5,.655,s*.055,.013,'gloss#17110f');loft([[.64,.035,.012],[.7,.03,.012],[.78,.006,.006]],k,{x:.36,z:s*.065});for(const x of[-.25,.2]){beam([x-.02,.2,s*.07],[x,.4,s*.065],.028,c,.045);beam([x,.02,s*.07],[x-.02,.2,s*.07],.024,c,.026);ball(x+.02,.025,s*.07,.035,k,.7)}}}));
 tail.add(model(()=>{beam([0,0,0],[-.12,.14,0],.025,c,.02);beam([-.12,.14,0],[-.1,.28,0],.02,k,.01)}));tail.position.set(-.34,.48,0);d.add(tail);d.position.set(18.7,.12,3.7);d.rotation.y=-.5;scene.add(d);fact(0,0,0,1.2,1,.8,'Good dog','Nothing to do with my career. Just a good dog.',d);moving.push(t=>tail.rotation.x=Math.sin(t*10)*.5)}
