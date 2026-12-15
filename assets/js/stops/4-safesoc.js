// Stop 4: SafeSOC, the final-year project
import {T,chunk,model,box,cyl,beam,put,loft,board,sign,fact,tell,scene,moving} from '../kit.js';
import {lamp,tree,ac,pipe} from '../pieces.js';
import {person} from '../people.js';
const X=36,c='concrete#57536b',SIDE=[Math.PI/2,0,0],screens=[];
const mon=(x,y,w,h,f)=>{screens.push([x,y,w,h]);board(x,y+h/2+.06,.285,w,h,f,{glow:1,px:220})};
const bg=(g,w,h)=>{g.fillStyle='#0d1a23';g.fillRect(0,0,w,h)};
mon(X-2.9,2.8,2.1,1.4,(g,w,h)=>{bg(g,w,h);for(let i=0;i<9;i++){g.fillStyle=i%4===1?'#f08a6a':'#5f8f97';g.fillRect(.1,.13+i*.133,.06,.06);g.fillRect(.24,.145+i*.133,.4+((i*37)%9)/10,.03);g.fillStyle='#31505c';g.fillRect(1.55,.145+i*.133,.4,.03)}});
mon(X-2.9,1.15,2.1,1.4,(g,w,h)=>{bg(g,w,h);g.strokeStyle='#1d3846';g.lineWidth=.01;for(let i=1;i<5;i++){g.beginPath();g.moveTo(.1,i*.27);g.lineTo(2,i*.27);g.stroke()}g.beginPath();[.9,.7,.8,.5,.62,.3,.55,.42,.7].forEach((y,i)=>g[i?'lineTo':'moveTo'](.1+i*.237,y+.15));g.strokeStyle='#8fe0c8';g.lineWidth=.03;g.stroke();g.lineTo(2,h-.1);g.lineTo(.1,h-.1);g.fillStyle='rgba(143,224,200,.16)';g.fill()});
mon(X-.45,1.5,2.4,2.4,(g,w,h)=>{bg(g,w,h);g.fillStyle='#e9f5f0';g.font='700 .26px Figtree';g.fillText('3 incidents',w/2,.36);['Password guessing','New device','Data leaving'].forEach((s,i)=>{g.fillStyle='#1d3846';g.beginPath();g.roundRect(.16,.66+i*.54,w-.32,.44,.07);g.fill();g.fillStyle=i===1?'#f3c05c':'#f08a6a';g.beginPath();g.arc(.34,.88+i*.54,.05,0,7);g.fill();g.fillStyle='#e9f5f0';g.font='500 .19px Figtree';g.fillText(s,w/2+.08,.89+i*.54)})});
mon(X+1.55,2.8,1.2,1.4,(g,w,h)=>{bg(g,w,h);g.strokeStyle='#2b4a59';g.lineWidth=.13;g.beginPath();g.arc(w/2,h/2,.38,0,7);g.stroke();g.strokeStyle='#f3c05c';g.beginPath();g.arc(w/2,h/2,.38,-1.5,2.4);g.stroke()});
mon(X+1.55,1.15,1.2,1.4,(g,w,h)=>{bg(g,w,h);g.fillStyle='#8fe0c8';[.5,.8,.35,.95,.6].forEach((v,i)=>g.fillRect(.14+i*.2,h-.15-v,.12,v))});
chunk(()=>{
  box(X,0,-3,10,6.6,6,c);box(X,0,.05,10.06,.5,.16,'concrete#3f3c4c');for(const x of[-4.92,4.92])box(X+x,.4,.04,.16,6.2,.14,'concrete#6d6884');box(X,4.82,.06,10.04,.1,.16,'concrete#6d6884');
  box(X,6.6,-3,10.4,.18,6.4,'concrete#8a84a0');box(X,6.76,0,10.1,.5,.12,'gloss#1c2430');box(X,7.24,0,10.2,.05,.18,'steel#aeb3b8');
  box(X-.9,.98,.06,6.8,3.6,.2,'rubber#17171d');for(const[x,y,w,h]of screens)box(x,y,.2,w+.1,h+.12,.14,'rubber#0b0b0e');box(X-.9,4.62,.3,6.9,.07,.45,'steel#5a5f66');
  const sh=new T.Shape();sh.moveTo(0,-1.1);sh.bezierCurveTo(.75,-.7,1,0,.9,.85);sh.bezierCurveTo(.5,.9,.25,1,0,1.2);sh.bezierCurveTo(-.25,1,-.5,.9,-.9,.85);sh.bezierCurveTo(-1,0,-.75,-.7,0,-1.1);const shield=(s,d,q,z)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.04,bevelThickness:.05,bevelSegments:3,curveSegments:18});g.scale(s,s,1);put(g,q,X+2.8,8.55,z)};shield(1,.18,'steel#c3c7cc',-.6);shield(.88,.16,'car#2f7d68',-.5);
  beam([X+2.42,8.55,-.25],[X+2.7,8.2,-.25],.07,'gloss#fbf3ea');beam([X+2.7,8.2,-.25],[X+3.2,8.95,-.25],.07,'gloss#fbf3ea');for(const s of[-.3,.3])cyl(X+2.8+s,6.8,-.6,.05,1.1,'steel#767b80',.05,10);
  box(X-1.6,5.05,.1,4.4,.96,.1,'rubber#1c1a26');
  box(X+3.7,0,.06,1.35,2.6,.12,'steel#4b5058');box(X+3.7,.1,.14,1.15,2.4,.04,'paint#6b6684');box(X+4.1,1.15,.2,.05,.24,.06,'steel#c3c7cc');box(X+2.9,1.3,.16,.14,.22,.06,'rubber#1c1a26');box(X+2.9,1.42,.195,.06,.04,.01,'glow#35c07a');box(X+3.7,2.66,.4,1.7,.08,.8,'steel#5a5f66');
  box(X+3.7,2.95,.1,1.3,1,.07,'wood#9a713a');pipe(X-4.65,0,6.6);ac(X+4.2,5.3);tree(X+6.3,1.8,.85)});
lamp(X-5.6);
board(X-1.6,5.53,.17,4.2,.84,sign('#1c1a26','#f0c463','700 .62px Figtree','SafeSOC'));
board(X+3.7,3.45,.145,1.14,.84,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.strokeStyle='#c9b48a';g.lineWidth=.012;g.strokeRect(.05,.05,w-.1,h-.1);g.fillStyle='#2a211f';g.font='italic 400 .19px Newsreader';g.fillText('Patent filed',w/2,.3);g.fillStyle='#b23a22';g.beginPath();g.arc(w/2,.58,.09,0,7);g.fill()},{px:260});
fact(X+2.8,7,-.5,2,2.8,.6,'Small businesses','SafeSOC is for companies that can’t hire a full-time security team.');
fact(X-.9,1,.2,6.5,3.4,.4,'Thousands of alerts, three incidents','SafeSOC groups raw alerts into a short list you can act on.');
fact(X+3.7,2.8,.2,1.5,1.2,.3,'Patent filed','I’m a named inventor, and I handled most of the paperwork.');
const eye=new T.Group();eye.add(model(()=>{loft([[-.05,.09,.09],[0,.11,.11],[.5,.11,.11],[.56,.09,.09]],'paint#e6e3dc',{r:SIDE});box(0,.1,.3,.26,.025,.6,'paint#e6e3dc');cyl(0,-.01,.57,.075,.03,'gloss#0f1216',.075,18,SIDE)}));eye.position.set(X-4.5,5.3,.35);scene.add(eye);moving.push(t=>eye.rotation.set(.35,Math.sin(t*.6)*.9,0));
tell(person(X+4.5,1.8,{top:'#2f4a78',legs:'#1f273a',cap:'#1f273a',ry:-.2,pose:{3:[.25,0,-.3],4:[.25,0,.3],5:[-.5,0,.9],6:[-.5,0,-.9]}}),'On guard','I tested the platform against SQL injection, and fixed bugs along the way.');
