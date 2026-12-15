// Stop 7: SJB Institute of Technology
import {T,chunk,box,cyl,ball,put,loft,glass,board,sign,fact,tell,scene,moving} from '../kit.js';
import {win,lamp,tree,bush,FLAME} from '../pieces.js';
import {person} from '../people.js';
const X=76.5,c='plaster#e0c9a6',k='plaster#eadbc0',t='tile#9c4d36',st='concrete#ece0cc',w='wood#6b3a28',SIDE=[Math.PI/2,0,0];
chunk(()=>{
  box(X,0,-3.2,16,6.8,6,c);box(X,0,-2.6,5.4,8.2,6.4,k);box(X,0,-.15,16.06,.55,.16,'concrete#a3907c');box(X,6.8,-3.2,16.5,.2,6.5,st);for(const s of[-1,1]){box(X+s*5.5,6.98,-.3,5,.5,.14,c);box(X+s*5.5,7.46,-.3,5.1,.07,.22,st);for(const y of[2.35,4.4])box(X+s*5.35,y,-.1,5.3,.1,.18,st);for(let i=0;i<4;i++)box(X+s*(2.87+i*1.7),.5,-.12,.18,6.3,.14,st)}
  const p=new T.Shape([new T.Vector2(-3.1,0),new T.Vector2(3.1,0),new T.Vector2(0,1.55)]);put(new T.ExtrudeGeometry(p,{depth:6.8,bevelEnabled:false}),k,X,8.2,-5.9);for(const s of[-1,1])put(new T.BoxGeometry(3.65,.14,7.2),t,X+s*1.58,9.04,-2.5,[0,0,-s*.464]);
  for(const s of[-1,1])for(let i=0;i<3;i++)for(let f=0;f<3;f++)win(X+s*(3.75+i*1.7),.8+f*2.05,.9,1.1,'paint#7d4a38',-.2);
  for(let i=0;i<4;i++){const x=X-1.95+i*1.3;loft([[.6,.26,.26],[.7,.26,.26],[.75,.21,.21],[2.6,.2,.2],[4.95,.165,.165],[5.02,.22,.22],[5.14,.25,.25],[5.2,.25,.25]],st,{x,z:1.2,seg:24});box(x,5.2,1.2,.52,.12,.52,st)}
  box(X,5.3,1,5.3,.62,1.5,st);box(X,5.9,1,5.5,.1,1.7,st);for(let i=0;i<4;i++)box(X,i*.15,2.1-i*.22,5.6-i*.1,.15,1.6,'concrete#c9baa4');
  box(X,.6,.62,1.8,2.8,.1,w);glass(X,.7,.66,1.45,2.5,true);box(X,.7,.72,.06,2.5,.04,w);for(const s of[-1.85,1.85])win(X+s,1.3,.7,1.5,w,.6,0);for(const s of[-1.3,0,1.3])win(X+s,6.4,.7,1.2,w,.6);
  cyl(X,8.72,.96,.42,.06,'steel#8a6a3a',.42,32,SIDE);cyl(X,8.72,.99,.37,.05,'paint#fbf7ea',.37,32,SIDE);box(X,8.74,1.03,.03,.28,.015,'rubber#14100f');box(X+.09,8.74,1.03,.2,.03,.015,'rubber#14100f');
  cyl(X+6.9,0,2.6,.24,.35,st,.2,18);cyl(X+6.9,.3,2.6,.05,6.6,'steel#d3d3cf',.035,12);ball(X+6.9,6.95,2.6,.07,'car#d9a233');
  for(const s of[-1,1])box(X-5.6+s*1.1,.1,2.1,.08,2.4,.08,'wood#5b3a28');box(X-5.6,.95,2.1,2.4,1.45,.08,'wood#5b3a28');box(X-5.6,2.48,2.15,2.6,.06,.4,'wood#5b3a28');
  for(const s of[-1,1])for(let i=0;i<9;i++)bush(X+s*(3.2+i*.55),.35,.35,.26);tree(X+9.3,1.6,1,FLAME)});
lamp(X-3.9);
board(X,5.62,1.77,5,.42,sign('#ece0cc','#7c3a28','700 .29px Figtree','SJB Institute of Technology'),{px:220});
// the flag, rippling
const fg=new T.PlaneGeometry(1.5,.96,16,1),fc=document.createElement('canvas');fc.width=150;fc.height=96;const f=fc.getContext('2d');['#e8862f','#fbf8f0','#2f8a4a'].forEach((q,i)=>{f.fillStyle=q;f.fillRect(0,i*32,150,32)});f.strokeStyle='#2a3a78';f.lineWidth=2;f.beginPath();f.arc(75,48,12,0,7);for(let i=0;i<24;i++){f.moveTo(75,48);f.lineTo(75+Math.cos(i*.2618)*12,48+Math.sin(i*.2618)*12)}f.stroke();
const ft=new T.CanvasTexture(fc);ft.colorSpace=T.SRGBColorSpace;const flag=new T.Mesh(fg,new T.MeshStandardMaterial({map:ft,side:T.DoubleSide,roughness:.9}));flag.position.set(X+7.68,6.35,2.6);flag.castShadow=true;scene.add(flag);const fp=fg.attributes.position;
moving.push(t=>{for(let i=0;i<fp.count;i++){const x=fp.getX(i)+.75;fp.setZ(i,Math.sin(x*4.2-t*4)*.1*x)}fp.needsUpdate=true;fg.computeVertexNormals()});
board(X-5.6,1.68,2.155,2.2,1.26,(g,w,h)=>{g.fillStyle='#b58a58';g.fillRect(0,0,w,h);[['AI-900','947',.08,.1,'#5aa3d8'],['Google Cloud','40+',.8,.16,'#e8b03c'],['Cisco','',1.5,.1,'#5f9a5a']].forEach(([a,b,x,y,q])=>{g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+.02,y+.025,.62,.9);g.fillStyle='#fffaf0';g.fillRect(x,y,.62,.9);g.fillStyle=q;g.fillRect(x,y,.62,.12);g.fillStyle='#2a211f';g.font='700 .1px Figtree';g.fillText(a,x+.31,y+.28);g.font='300 .28px Newsreader';g.fillText(b,x+.31,y+.58)})},{px:260});
fact(X-5.6,.1,2.2,2.5,2.4,.4,'Notice board','AI-900 at 947 out of 1,000, and over 40 Google Cloud badges.');
fact(X,5.3,1.5,5.2,1.7,.5,'Class of 2027','B.E. in Computer Science and Engineering, CGPA 7.8 so far.');
tell(person(X+3.3,2.5,{top:'#3f6a7a',legs:'#34373f',ry:.9,bag:'#a83a2c'}),'Cybersecurity club','I’m a member, and once topped the college Google Cloud group for a year.');
tell(person(X+4.2,2.7,{top:'#c98044',skirt:'#6a3549',ry:-1.1,long:1,pose:{3:[-.5,0,.1],5:[-1.3,0,.4]},extra:()=>box(-.05,1.08,.22,.24,.3,.05,'cloth#2f5a7a',[-.2,0,0])}),'Next exam','ISC2 Certified in Cybersecurity is in progress.');
