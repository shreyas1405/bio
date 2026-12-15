// Stop 1: Synod Group, an open workshop
import {T,chunk,model,box,cyl,ball,beam,put,board,sign,fact,tell,scene,moving} from '../kit.js';
import {win,tree,pipe,PINK} from '../pieces.js';
import {person} from '../people.js';
const X=0,c='brick#a9553b',t='concrete#8a7a6c',SIDE=[Math.PI/2,0,0];
chunk(()=>{
  box(X-4.9,0,-3,3.2,5.6,6,c);box(X+4.9,0,-3,3.2,5.6,6,c);box(X,4,-3,6.6,1.6,6,c);box(X,0,-5.8,6.6,4,.3,'plaster#cfc2b0');box(X,0,-3,6.6,.08,6,'concrete#a39a8e');box(X,5.6,-3,13.3,.26,6.3,t);box(X,5.84,-.02,13.1,.3,.2,c);
  for(const s of[-1,1])box(X+s*4.9,0,.05,3.26,.55,.14,t);
  // saw-tooth roof
  for(let i=0;i<4;i++){const g=new T.Shape([new T.Vector2(-1.5,0),new T.Vector2(1.5,0),new T.Vector2(-1.1,1.35)]);put(new T.ExtrudeGeometry(g,{depth:5.4,bevelEnabled:false}),'shutter#8d9296',X-4.8+i*3.2,5.86,-5.8)}
  for(const s of[-1,1]){win(X+s*4.9,2.9,1.6,1.4,'paint#39424a');win(X+s*4.9,.85,1.6,1.1,'paint#39424a',0,0);box(X+s*4.9,4.38,.06,2,.2,.1,t)}pipe(X+6.3,0,5.6);
  for(const s of[-1,1])for(let i=0;i<14;i++)box(X+s*3.22,.2+i*.28,.05,i%2?.2:.32,.16,.12,t);
  box(X,3.72,.1,6.7,.34,.34,'steel#5e6670');for(const s of[-1,1])box(X+s*3.2,.1,.2,.1,3.6,.12,'steel#5e6670');
  // the main control panel: breakers, wires and the PLC rack
  box(X-1.5,.1,-2.3,2.4,2.7,.7,'paint#c9cdcb');box(X-1.5,.22,-1.95,2.2,2.46,.05,'paint#e2e4e0');for(const s of[-1,1])box(X-1.5+s*1.4,.2,-1.7,.55,2.5,.04,'paint#c9cdcb',[0,s*-.9,0]);
  box(X-1.95,1.95,-1.9,.85,.55,.06,'rubber#20262c');box(X-1.95,2,-1.865,.74,.44,.02,'glow#3fa99b');
  for(const y of[1.72,1.02,.42])box(X-1.5,y,-1.9,1.9,.04,.06,'steel#aeb3b8');for(let i=0;i<9;i++)box(X-2.3+i*.17,1.42,-1.87,.13,.28,.12,i%4===3?'paint#d7d9d6':'rubber#2b2f35');for(let i=0;i<7;i++)box(X-2.25+i*.22,.72,-1.87,.18,.3,.14,i?'paint#6f7a84':'paint#2f6fa8');for(let i=0;i<12;i++)box(X-2.3+i*.145,.28,-1.88,.11,.14,.08,'paint#b9c24a');
  ['#e0301e','#e7a92f','#39b06a','#39b06a','#e7a92f'].forEach((q,i)=>cyl(X-1.2+i*.17,2.2,-1.88,.045,.05,'glow'+q,.045,12,SIDE));['#b3261c','#23354f','#d8b02c'].forEach((q,i)=>{for(let k=0;k<3;k++)beam([X-2.1+i*.5+k*.06,1.42,-1.82],[X-2.1+i*.46+k*.08,1.02,-1.82],.012,'rubber'+q)});
  for(let i=0;i<5;i++)cyl(X-2.3+i*.4,2.8,-2.3,.045,1.2,'steel#8b9096',.045,10);
  // robot arm
  cyl(X+1.6,.08,-2.7,.52,.16,'rubber#2b2f35',.48,24);cyl(X+1.6,.24,-2.7,.34,.5,'car#d9901f',.28,24);ball(X+1.6,.86,-2.7,.27,'car#d9901f');beam([X+1.6,.86,-2.7],[X+1.15,2.15,-2.6],.17,'car#d9901f',.14);ball(X+1.15,2.15,-2.6,.2,'rubber#2b2f35');beam([X+1.15,2.15,-2.6],[X+.35,1.85,-2.4],.12,'car#d9901f',.09);ball(X+.35,1.85,-2.4,.11,'rubber#2b2f35');beam([X+.35,1.85,-2.4],[X+.3,1.5,-2.35],.05,'steel#aeb3b8');for(const s of[-1,1])box(X+.3+s*.07,1.32,-2.35,.03,.2,.06,'steel#aeb3b8');
  // crates and a drum
  for(const[x,y,z,w,h]of[[2.45,.08,-1.2,1,.8],[2.4,.88,-1.25,.75,.6]]){box(X+x,y,z,w,h,w*.9,'wood#a77c4c');for(const s of[-1,1])box(X+x+s*w*.44,y,z+w*.46,.08,h,.03,'wood#8a6238')}cyl(X+2.9,.08,-3.2,.3,.95,'paint#2f5f8a',.3,20);
  for(const s of[-1.6,1.6])box(X+s,3.8,-2.6,1.5,.06,.2,'glow#fff1d4');
  // solar panels
  for(let i=0;i<3;i++){const x=X+2+i*1.6;box(x,6.15,.15,1.45,.05,1.1,'steel#b9bec3',[.6,0,0]);box(x,6.17,.17,1.37,.06,1.02,'gloss#15264a',[.6,0,0]);for(let k=0;k<3;k++)box(x-.34+k*.34,6.2,.18,.012,.06,1,'steel#8fa0b5',[.6,0,0])}
  box(X-4.9,4.72,.1,3.1,.7,.1,'paint#2b2f34');
  // scaffolding for the token
  for(const a of[-1.3,1.3])for(const b of[-.6,.6])cyl(X-4.2+a,5.9,-1+b,.035,3.7,'steel#9aa0a5',.035,10);for(const y of[6.6,9.4]){for(const b of[-.6,.6])beam([X-5.6,y,-1+b],[X-2.8,y,-1+b],.03,'steel#9aa0a5');for(const a of[-1.3,1.3])beam([X-4.2+a,y,-1.7],[X-4.2+a,y,-.3],.03,'steel#9aa0a5')}box(X-4.2,6.65,-1,2.8,.06,1.3,'wood#b08a56');
  tree(X-7.6,2.5,1.05,PINK)});
board(X-4.9,5.07,.16,3,.62,sign('#2b2f34','#f1e4d2','700 .4px Figtree','Synod Group'));
const coin=new T.Group();coin.add(model(()=>{cyl(0,-.11,0,1,.22,'car#d9a233',1,56);cyl(0,-.14,0,.82,.28,'car#eab84a',.82,56);for(let i=0;i<60;i++)box(Math.cos(i*.1047),-.1,Math.sin(i*.1047),.03,.2,.03,'car#b98522',[0,-i*.1047,0])}));
board(0,.15,0,1.2,1.2,(g,w)=>{g.fillStyle='#7c4f10';g.beginPath();g.moveTo(.6,.12);g.lineTo(.92,.62);g.lineTo(.6,.8);g.lineTo(.28,.62);g.fill();g.beginPath();g.moveTo(.6,.88);g.lineTo(.92,.7);g.lineTo(.6,1.1);g.lineTo(.28,.7);g.fill()},{parent:coin}).rotation.x=-Math.PI/2;
const spin=new T.Group();coin.rotation.x=Math.PI/2;spin.add(coin);spin.position.set(X-4.2,8.02,-1);scene.add(spin);moving.push(t=>spin.rotation.y=Math.sin(t*.7)*.7);
fact(X-4.2,6.8,-1,2.6,2.6,1.4,'ERC-20 token','Still under construction. I’m planning its design and the US company behind it.');
fact(X-1.5,0,-1.8,2.4,2.9,.8,'Control panel','I helped assemble the main one for an Amazon renewable-energy project.');
tell(person(X+.35,-.6,{top:'#2f4a63',legs:'#2e3d5a',hat:'#e8b62c',vest:'#e0761f',ry:-2.2,pose:{4:[-1,0,.1],6:[-.7,0,0]}}),'Delta PLC','The small computer that runs the machines. I programmed, tested and networked one.');
tell(person(X+4.4,1.6,{top:'#d8dde0',legs:'#4a4f5a',hat:'#f3f0ea',vest:'#d8d02c',ry:-.3,pose:{3:[-.55,0,.1],4:[-.55,0,-.1],5:[-1.1,0,.35],6:[-1.1,0,-.35]},extra:()=>{box(0,1.12,.36,.3,.4,.03,'wood#7a5636',[-.6,0,0]);box(0,1.13,.38,.26,.36,.02,'paint#fbfaf4',[-.6,0,0])}}),'Eight documents','Instrumentation, electrical and operator-screen papers for a Tata project.');
