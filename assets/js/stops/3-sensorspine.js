// Stop 3: Sensorspine, the scam detection prototype
import {T,chunk,box,cyl,beam,put,glass,board,sign,fact,tell} from '../kit.js';
import {win,palm,bush} from '../pieces.js';
import {person} from '../people.js';
const X=24.5,c='plaster#557f88',f0='paint#dbe4e1',pale='concrete#d4d9d6';
chunk(()=>{
  box(X,0,-3,9,9,6,c);box(X,0,.04,9.06,.5,.14,'concrete#7d8284');box(X,9,-3,9.3,.18,6.3,pale);box(X,9.15,-.05,9.1,.6,.14,c);box(X,9.72,-.05,9.2,.07,.22,pale);
  for(let f=0;f<4;f++)for(let i=0;i<5;i++)if(!(f<3&&f>0&&i>2)&&!(f>2&&i<3)&&!(f===0&&i===2))win(X-3.4+i*1.7,f*2.1+(f?1.05:.6),1.32,f?1.2:1.6,f0,0,f>0?1:0);
  for(let f=1;f<5;f++)box(X,f*2.1+.42,.08,9.04,.14,.2,pale);for(const s of[-4.4,4.4])box(X+s,.5,.06,.22,8.5,.16,f0);
  box(X-.1,0,.1,1.7,2.65,.2,'steel#3a4a52');glass(X-.1,.1,.2,1.5,2.4,true);box(X-.1,.1,.26,.05,2.4,.05,'steel#3a4a52');for(const s of[-.1,.1])cyl(X-.1+s,.9,.32,.02,.6,'steel#c3c7cc',.02,8);
  box(X-.1,2.75,.8,2.7,.12,1.6,'steel#5a666c');for(const s of[-1.2,1.2])beam([X-.1+s,2.85,1.5],[X-.1+s,3.6,.1],.02,'steel#c3c7cc');box(X-.1,2.71,.8,1.6,.05,.5,'glow#fff1d4');
  box(X-1.7,7.4,.1,5,1.1,.1,'paint#22363f');box(X+2.5,2.95,.3,2.24,3.95,.24,'rubber#15181c');
  for(const s of[-3,1.6]){box(X+s,.12,.95,1.4,.42,.45,'concrete#9aa09f');for(let i=0;i<5;i++)bush(X+s-.5+i*.25,.6,.95,.24)}
  cyl(X-2.6,9.2,-2,.06,1.3,'steel#8b8e90',.05,10);for(const inner of[0,1]){const d=new T.SphereGeometry(.85-inner*.02,28,10,0,6.2832,0,1.05);if(inner){d.index.array.reverse();d.computeVertexNormals()}put(d,inner?'paint#cfd4d1':'paint#e3e6e3',X-2.6,10.25,-2.3,[-1.9,0,0])}beam([X-2.6,10.4,-2.9],[X-2.6,10.6,-1.9],.02,'steel#8b8e90');
  box(X+3,9.2,-3,1.6,1,1.4,'steel#a9aeb2');cyl(X+3,10.2,-3,.45,.06,'rubber#2b2f35',.45,20);palm(X+5.5,.9,8.6)});
board(X-1.7,7.95,.17,4.8,.95,sign('#22363f','#e6f3ee','700 .68px Figtree','Sensorspine'));
board(X+2.5,4.93,.44,2.05,3.75,(g,w,h)=>{g.fillStyle='#fbf3ea';g.fillRect(0,0,w,h);g.fillStyle='#22262e';g.font='700 .25px Figtree';g.fillText('Possible scam',w/2,.45);g.fillStyle=g.strokeStyle='#b23a22';g.lineJoin='round';g.lineWidth=.1;g.beginPath();g.moveTo(w/2,.9);g.lineTo(w/2+.46,1.68);g.lineTo(w/2-.46,1.68);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(w/2-.04,1.15,.08,.3);g.fillRect(w/2-.04,1.53,.08,.08);['Unknown call','Message','UPI transfer'].forEach((s,i)=>{g.fillStyle='#e6d9d5';g.beginPath();g.roundRect(.16,1.98+i*.56,w-.32,.45,.09);g.fill();g.fillStyle='#2a211f';g.font='600 .21px Figtree';g.fillText(s,w/2,2.22+i*.56)})},{px:200});
fact(X+2.5,3,.4,2.3,4,.4,'Scam alert','A call, a message and a payment, linked in under 5 milliseconds.');
tell(person(X-2.7,2.3,{top:'#34627f',legs:'#26262b',ry:.5,pose:{4:[-.35,0,.35],6:[-2.35,0,-.35]}}),'On a suspicious call','My prototype warns you before the money moves.');
tell(person(X-1.7,2.6,{top:'#b04c60',skirt:'#8f3a50',ry:-.9,long:1,pose:{4:[-.5,0,0],6:[-1.1,0,0]}}),'Plain language','Every alert explains itself without jargon.');
