// Stop 2: Herbs n Olives, the reading café
import {T,R,chunk,box,cyl,ball,beam,put,loft,glass,board,sign,fact,tell,scene,moving} from '../kit.js';
import {win,tree,lamp,bush} from '../pieces.js';
import {person} from '../people.js';
const X=13,c='plaster#dba653',w='wood#5b3a28',SIDE=[Math.PI/2,0,0];
chunk(()=>{
  box(X,0,-3,10,6.2,6,c);box(X,0,.04,10.06,.45,.14,'concrete#8d8478');box(X,6.2,-3,10.5,.16,6.5,'concrete#d9cbb4');for(let i=0;i<16;i++)box(X-4.8+i*.64,5.95,.2,.14,.24,.36,w);
  // clay tiles, one by one
  for(let i=0;i<8;i++){box(X,6.3+i*.17,.02-i*.46,10.4,.05,.62,'plaster#7d3a26',[.35,0,0]);for(let k=0;k<43;k++)put(new T.CylinderGeometry(.135,.12,.56,8,1,true,-1.6,3.2).rotateX(-Math.PI/2),'plaster#'+['a84f34','9c452d','b3593b','93402b'][Math.floor(R(0,3.99))],X-5.04+k*.24,6.36+i*.17,.06-i*.46,[.35,0,0])}box(X,7.62,-3.7,10.4,.16,.3,'plaster#8d3f2a');
  for(let i=0;i<4;i++){const x=X-3.6+i*2.4;win(x,3.95,1.15,1.45,w);for(const s of[-1,1]){box(x+s*.86,3.9,.12,.46,1.55,.06,'wood#3f6a48');for(let k=0;k<9;k++)box(x+s*.86,3.98+k*.16,.16,.38,.05,.03,'wood#4f7d58',[.5,0,0])}
    box(x,3.5,.36,1.4,.24,.32,'wood#74482e');for(let k=0;k<5;k++)bush(x-.55+k*.27,3.8,.38,.2);for(let k=0;k<5;k++)ball(x-.5+k*.25,3.9+R(0,.1),.52,.035,k%2?'cloth#d8443c':'cloth#f0c040')}
  // shop window with real shelves of books
  box(X-1.7,.45,-.1,5.5,2.2,.2,'glow#4a3418');box(X-1.7,.2,.12,5.6,.3,.3,w);box(X-1.7,2.6,.12,5.6,.14,.3,w);for(const s of[-2.75,-.92,.92,2.75])box(X-1.7+s,.4,.14,.09,2.25,.28,w);for(let k=0;k<3;k++)box(X-1.7,.48+k*.7,.12,5.4,.05,.3,w);
  for(let k=0;k<3;k++){let x=X-4.35;while(x<X+.9){const t=R(.05,.11);if(R()>.07)box(x,.53+k*.7,.13,t,R(.36,.56),.22,'cloth#'+['8f2f24','2f5a58','d8c8a4','43507a','74492e','b98a2c','5d3a52'][Math.floor(R(0,6.99))],[0,0,R()>.9?.16:0]);x+=t+.008}}
  box(X+3,0,.06,1.5,2.75,.14,'wood#3f6a48');glass(X+3,1,.14,1,1.35,true);cyl(X+3.6,1.2,.22,.035,.3,'steel#c9a24a',.035,10);
  // awning
  for(let i=0;i<14;i++){const q=i%2?'cloth#ece3d0':'cloth#3f6a48',x=X-4.42+i*.68;put(new T.BoxGeometry(.68,.035,1.9),q,x,3.12,1,[.42,0,0]);cyl(x,2.565,1.87,.34,.03,q,.34,16,SIDE)}for(const s of[-4.6,4.5])beam([X+s,2.7,1.8],[X+s,2.5,.1],.025,'steel#3a3f45');
  box(X,3.42,2.02,5.6,.72,.08,'wood#4a2f20');for(const s of[-2.4,0,2.4]){beam([X+s,4.35,1.95],[X+s,4.2,2.35],.02,'steel#3a3f45');cyl(X+s,4.1,2.38,.12,.12,'steel#3a3f45',.04,14);cyl(X+s,4.07,2.38,.08,.03,'glow#ffdfa8',.08,14)}
  box(X+3.8,6.6,-3,.9,2.1,.8,'brick#a04f36');box(X+3.8,8.7,-3,1.1,.16,1,'concrete#8d8478');cyl(X+3.8,8.86,-3,.24,.4,'tile#a84f34',.2,16);
  // tables
  for(const[a,q]of[[-3.6,'#a83a2c'],[-.9,'#3f6a48']]){cyl(X+a,.12,2.5,.28,.04,'steel#2d3237',.26,20);cyl(X+a,.14,2.5,.035,.74,'steel#2d3237',.035,10);cyl(X+a,.87,2.5,.52,.05,'concrete#e6ddcd',.52,32);cyl(X+a+.12,.92,2.42,.06,.09,'gloss#f4efe4',.07,16);cyl(X+a+.12,.915,2.42,.11,.012,'gloss#f4efe4',.11,20);box(X+a-.14,.92,2.56,.26,.035,.19,'cloth'+q,[0,.3,0]);
    for(const s of[-1,1]){const x=X+a+s*.88;box(x,.56,2.5,.4,.045,.4,'wood#8a5a3a');for(let k=0;k<3;k++)box(x+s*.2,.72+k*.13,2.5,.03,.07,.4,'wood#8a5a3a');for(const u of[-.17,.17])for(const v of[-.17,.17])beam([x+u,.57,2.5+v],[x+u*1.15,.12,2.5+v*1.15],.016,'steel#2d3237');for(const v of[-.17,.17])beam([x+s*.19,.57,2.5+v],[x+s*.23,1.08,2.5+v],.016,'steel#2d3237')}}
  // ice cream cart
  const k=X+4.7;box(k,.5,2.8,1.75,.82,.95,'car#eab7c2');box(k,.62,3.29,1.5,.1,.02,'paint#fff6ee');box(k,1.32,2.8,1.9,.07,1.1,'gloss#f4efe4');for(let i=0;i<4;i++){cyl(k-.55+i*.36,1.38,2.75,.15,.06,'steel#c3c7cc',.15,18);ball(k-.55+i*.36,1.47,2.75,.13,'cloth#'+['f3e3c0','e08fa6','7a4c32','b9cf9a'][i],.8)}
  for(const s of[-1,1]){put(new T.TorusGeometry(.34,.03,8,30),'rubber#1b1b1d',k+s*.5,.47,3.36);for(let i=0;i<8;i++)beam([k+s*.5,.47,3.36],[k+s*.5+Math.cos(i*.785)*.33,.47+Math.sin(i*.785)*.33,3.36],.008,'steel#c3c7cc')}beam([k-.85,1,2.8],[k-1.25,1.2,2.8],.025,'steel#c3c7cc');
  cyl(k,1.35,2.5,.025,1.95,'steel#e0dccf',.025,10);for(let i=0;i<12;i++)for(const inner of[0,1]){const g=new T.ConeGeometry(1.3-inner*.01,.5,1,1,true,i*.5236,.5236);if(inner)g.index.array.reverse();g.computeVertexNormals();put(g,inner?'cloth#a85a60':i%2?'cloth#f5ead8':'cloth#cf4a5e',k,3.4-inner*.01,2.5)}
  box(X+1.95,.12,2.9,.62,.95,.05,'wood#4a2f20',[-.16,0,0]);tree(X+7,2.2,.85)});
lamp(X-6.2);
board(X,3.78,2.08,5.5,.66,sign('#4a2f20','#f8e6c4','italic 400 .54px Newsreader','Herbs n Olives'));
board(X+1.95,.64,2.94,.52,.74,(g,a,b)=>{g.fillStyle='#22282a';g.fillRect(0,0,a,b);g.fillStyle='#f3ead6';g.font='italic 400 .1px Newsreader';['Wood-fired','oven','& books'].forEach((s,i)=>g.fillText(s,a/2,.18+i*.18))},{px:300}).rotation.x=-.16;
const smoke=Array.from({length:7},()=>{const m=new T.Mesh(new T.SphereGeometry(.4,14,10),new T.MeshStandardMaterial({color:0xf0ece8,transparent:true,depthWrite:false,roughness:1}));m.userData.ghost=1;scene.add(m);return m});
moving.push(t=>smoke.forEach((m,i)=>{const u=(t*.09+i/7)%1;m.position.set(X+3.8+u*u*2.2+Math.sin(u*7+i)*.12,9.3+u*2.6,-3);m.scale.setScalar(.4+u*1.7);m.material.opacity=.2*(1-u)*Math.min(1,u*6)}));
const sit=person(X-4.48,2.5,{top:'#7d5a90',legs:'#34373f',ry:1.57,long:1,pose:{3:[-.5,0,.12],4:[-.5,0,-.12],5:[-1.25,0,.3],6:[-1.25,0,-.3],7:[-1.5,0,0],8:[-1.5,0,0],9:[1.5,0,0],10:[1.5,0,0]},extra:()=>{for(const s of[-1,1])box(s*.1,1.16,.36,.19,.26,.02,'paint#f4ecdc',[-.7,s*.25,0]);box(0,1.145,.35,.4,.28,.012,'cloth#a83a2c',[-.7,0,0])}});sit.position.y=-.27;
tell(sit,'Reading café','Herbs n Olives is a vegetarian café with books and a wood-fired oven.');
fact(X+4.6,.1,2.9,2,3.4,1.4,'House-made ice cream','I’ve sold it as well as promoted it.');
tell(person(X+1.1,1.8,{top:'#ece5d8',legs:'#26262b',ry:.3,extra:()=>{loft([[.62,.165,.04,0,.1],[.95,.16,.05,0,.095],[1.02,.15,.04,0,.095]],'cloth#3f6a48',{sq:.7});box(0,1.02,.11,.2,.3,.03,'cloth#3f6a48')}}),'Café news','I run the website and social media, and tell customers about new dishes.');
