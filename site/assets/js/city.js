// Everything behind and under the stops: pavement, road, skyline, the metro line, filler houses, overhead cables.
import {T,R,chunk,model,box,cyl,beam,loft,scene,halo,cruise} from './kit.js';
import {win,tank,ac,pipe,tree} from './pieces.js';

/* ---------- ground: cut into lengths so only the visible part is drawn ---------- */
for(let s=-60;s<170;s+=23)chunk(()=>{const m=s+11.5;
  box(m,-.4,2.1,23.2,.52,5.4,'paving#b7aa9d');box(m,-.4,4.95,23.2,.5,.3,'concrete#c9c0b4');for(let i=0;i<10;i++)box(s+1.15+i*2.3,-.02,5.115,1.14,.13,.03,i%2?'paint#26272b':'paint#e3b53a');
  box(m,-.5,30,23.2,.5,50,'asphalt#55535a');box(m,-.6,-24,23.2,.6,48,'concrete#8f8a74');box(m,-.1,5.4,23.2,.105,.5,'concrete#7d7a78');
  for(let i=0;i<5;i++)box(s+2+i*4.6,-.005,9.2,2.2,.012,.15,'paint#ddd6c8');box(m,-.005,5.95,23,.012,.1,'paint#d6cfc0');
  cyl(m-4,-.005,7.6,.42,.014,'steel#4a4a4e',.42,24);for(let i=0;i<5;i++)box(m+4,0,5.3+i*.07,.5,.012,.03,'dark#1a1a1c')});
chunk(()=>{for(let i=0;i<9;i++)box(19.3,-.004,6.4+i*.85,2.6,.013,.45,'paint#e6e0d3')});

/* ---------- skyline ---------- */
for(let part=0;part<4;part++)chunk(()=>{for(let i=part*17;i<part*17+17;i++){const x=-64+i*3.7,clear=Math.abs(x-12)<15||Math.abs(x-105)<17,tall=i%9===4&&Math.abs(x-12)>32&&Math.abs(x-105)>40,h=clear?R(6,9):tall?R(19,25):R(7,15),z=tall?R(-52,-46):R(-40,-24),w=R(3,5.4),c='facade#'+['b9a9a6','a7a4b2','c4b09f','a3adb8','bcae9a','9aa5a0'][i%6];box(x,0,z,w,h,4,c);box(x,h,z,w+.25,.35,4.2,'concrete#b0a69e');
  if(tall){box(x,h,z,w*.5,1.6,2,'concrete#a39a94');cyl(x,h+1.6,z,.05,3,'steel#8b8e90',.03,6)}else{box(x+R(-1,1),h+.3,z,1.2,1.1,1.4,'plaster#c2b6aa');cyl(x-w/4,h+.3,z,.5,.95,'rubber#23262b',.45,12)}}});
chunk(()=>{for(let x=-40;x<140;x+=9.5)tree(x+R(-2,2),-17-R(0,3),1.9,undefined,2.6,.28)});

// Trees on our side of the road. You never see them, only the shade their leaves throw on the street.
const unseen=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
for(const x of[-5.5,20,35,52,74,100]){const m=model(()=>tree(x,10.5,2.5,undefined,2.6,.45));m.material=unseen;m.receiveShadow=false;m.userData.ghost=1;scene.add(m)}

/* ---------- metro line ---------- */
const DECK=9.1;
for(let s=-78;s<182;s+=26)chunk(()=>{const m=s+13;box(m,DECK-.75,-12,26.2,.5,4.4,'concrete#b9b2aa');box(m,DECK-1.5,-12,26.2,.8,2.4,'concrete#aea79f');for(const z of[-9.8,-14.2])box(m,DECK-.5,z,26.2,.95,.16,'concrete#c9c2b9');
  box(m,DECK-.4,-9.7,26,.1,.05,'paint#7b4fa0');for(const z of[-10.5,-11.7,-12.4,-13.6])box(m,DECK-.25,z,26,.1,.07,'steel#9a9a9c');
  for(let i=0;i<2;i++){const x=s+6.5+i*13;loft([[0,.85,.75],[DECK-3,.8,.7],[DECK-2,1,1.3],[DECK-1.45,1.05,2]],'concrete#b3aca3',{x,z:-12,sq:.5});cyl(x,DECK+.4,-9.75,.04,2.6,'steel#8b8e90',.03,6);box(x,DECK+2.95,-9.95,.1,.07,.5,'glow#ffe2b0')}});

// A six-coach train: ribbed silver sides, purple band, lit windows, tapered cab at both ends
const L=8.4,train=()=>{const g=new T.Group();for(let i=0;i<6;i++){const nose=i===0?-1:i===5?1:0,c=model(()=>{const a=-L/2+.12,b=L/2-.12,ring=(x,k=1,q=0)=>[x,1.28*k,1.25*(1-(1-k)*.5),1.75-q];
    loft([...(nose<0?[ring(a-.9,.62,.42),ring(a-.55,.82,.2),ring(a+.2,.97,.03),ring(a+.9)]:[ring(a)]),...(nose>0?[ring(b-.9),ring(b-.2,.97,.03),ring(b+.55,.82,.2),ring(b+.9,.62,.42)]:[ring(b)])],'paint#c9ccd1',{lie:1,sq:.42,seg:28});box(0,.2,0,L-1,.5,1.9,'rubber#26282c');
    for(const s of[-1,1]){box(0,.95,s*1.235,L-.4,.34,.05,'paint#6f3f9a');box(0,1.34,s*1.24,L-.4,.05,.05,'paint#e6e3ea');box(0,2.62,s*1.16,L-.6,.1,.1,'paint#6f3f9a');
      for(const[x,w]of[[-3.78,.62],[-1.35,1.3],[1.35,1.3],[3.78,.62]]){box(x,1.5,s*1.245,w,.92,.05,'rubber#15181c');box(x,1.56,s*1.262,w-.12,.8,.03,'cabin#ffe9c4')}
      for(let k=0;k<3;k++){const x=-2.7+k*2.7;box(x,.6,s*1.235,1.3,2.04,.05,'rubber#3a3f46');for(const d of[-.305,.305]){box(x+d,.64,s*1.25,.57,1.94,.05,'paint#b9bdc4');box(x+d,1.5,s*1.278,.34,.86,.02,'cabin#ffe9c4');box(x+d,.95,s*1.277,.57,.34,.01,'paint#6f3f9a')}}}
    for(const x of[-2.7,2.7])for(const d of[-.5,.5])for(const s of[-1,1])cyl(x+d,.16,s*.72,.3,.12,'steel#55585c',.3,16,[Math.PI/2,0,0]);
    for(let k=0;k<2;k++)box(-1.9+k*3.8,3,0,2.1,.28,1.5,'paint#a9adb2');
    if(nose){const x=nose*(L/2+.5);box(x,1.75,0,.5,.8,1.65,'gloss#12161b',[0,0,nose*.3]);for(const s of[-1,1])box(nose*(L/2+.6),1.02,s*.72,.3,.14,.3,nose>0?'glow#fff3dc':'glow#e0301e')}
    else box(-L/2,.7,0,.3,2.1,1.7,'rubber#1d1f23')});c.position.x=(i-2.5)*L;g.add(c)}
  halo(3*L+1.4,1.1,.8,3.2,3.2,0xfff0d0,.8,g);scene.add(g);return g};
// Two trains, one each way. They loop just out of sight, so one is always on its way.
[[-11.1,13,-14],[-13,-11,52]].forEach(([z,v,x0])=>{const g=train();g.position.set(x0,DECK-.12,z);if(v<0)g.rotation.y=Math.PI;cruise(g,v,x0,130)});

/* ---------- houses in between ---------- */
const house=(x,w,h,c,trim='concrete#e6dccb',shop,kind=0)=>chunk(()=>{box(x,0,-3,w,h,6,c);box(x,0,.04,w+.06,.5,.12,'concrete#8d857c');box(x,h,-3,w+.4,.22,6.4,trim);box(x,h+.2,-.05,w+.2,.75,.16,c);box(x,h+.92,-.05,w+.3,.08,.26,trim);
  const n=Math.max(2,Math.round(w/2.6));for(let f=shop?1:0;f*2.7+2.4<h;f++){for(let i=0;i<n;i++)win(x-w/2+w/n*(i+.5),f*2.7+.95,1.15,1.4,'paint#efe6d8');if(f)box(x,f*2.7+.3,.1,w+.1,.14,.2,trim)}
  tank(x-w/4,h+.2,-2.6);ac(x+w/4+.9,h-1.5);pipe(x+w/2-.2,0,h);
  if(kind)for(let i=0;i<n;i++){const a=x-w/2+w/n*(i+.5);box(a,3.1,.55,1.9,.12,1.1,trim);for(let k=0;k<9;k++)cyl(a-.88+k*.22,3.2,1.04,.02,.8,'steel#3a3f45',.02,6);box(a,4,1.04,1.9,.05,.06,'steel#3a3f45')}
  if(shop){box(x,.1,.08,w-1,2.35,.1,'shutter#8a8f94');box(x,2.45,.16,w-.8,.5,.3,'paint#3c5f74')}});
house(-13.2,9,8.2,'plaster#d39a6a','concrete#eadfcc',1,1);house(-23.4,9,5.8,'plaster#93ab98',undefined,0,1);house(-33,8,8.2,'plaster#b97768');house(118,10,7.5,'plaster#8089ab',undefined,1);house(129,9,8.4,'plaster#b68674',undefined,0,1);house(139,9,5.8,'plaster#9786a0');

/* ---------- poles and sagging cables ---------- */
chunk(()=>{const P=[-29,-18.2,-7.9,6.6,19.6,30.6,42.4,55.1,69,86.4,99.6,112.4,124];P.forEach((x,i)=>{cyl(x,0,-7.4,.12,8.9,'concrete#9d968c',.09,10);box(x,8.3,-7.4,1.1,.09,.09,'steel#5a5d60');for(const k of[-.45,0,.45])cyl(x+k,8.39,-7.4,.035,.14,'gloss#7a4632',.035,8);if(i%4===2)cyl(x+.32,6.5,-7.4,.26,.85,'steel#767b80',.26,14);
  const q=P[i+1];if(q)for(const[k,h,d]of[[-.45,8.5,.5],[0,8.5,.62],[.45,8.5,.55],[0,7.5,.9]]){let a=[x+k,h,-7.4];for(let j=1;j<=10;j++){const t=j/10,b=[x+k+(q-x)*t,h-d*4*t*(1-t),-7.4];beam(a,b,.013,'rubber#17181a');a=b}}})});
