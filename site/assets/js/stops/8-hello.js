// Stop 8: the bus stop, where people greet you in five languages
import {chunk,box,cyl,beam,board,sign,tell,moving,lerp,calm,R} from '../kit.js';
import {tree,palm,lamp,PINK} from '../pieces.js';
import {person} from '../people.js';
import {listen} from '../ui.js';
const X=92,greeters=[];
chunk(()=>{for(const a of[-5.5,-2,1.6,5])tree(X+a,-3.2-R(0,2),1.3,a===1.6?PINK:undefined,2.6,.8);palm(X+3.6,-4,7.5);palm(X-4,-5,8.5);box(X,0,-1.5,15,.75,.2,'brick#9a5a44');box(X,.75,-1.5,15.1,.1,.32,'concrete#b9ada0');
  box(X,2.85,.6,8.8,.09,2.5,'car#a33527',[.05,0,0]);box(X,2.76,.6,8.6,.05,2.3,'paint#d8d5cd',[.05,0,0]);for(const s of[-4,0,4]){cyl(X+s,.1,-.3,.06,2.75,'steel#767b80',.06,14);beam([X+s,2.4,-.28],[X+s,2.78,.7],.035,'steel#767b80')}for(const s of[-2,2]){box(X+s,.75,-.36,3.7,1.85,.03,'gloss#7d98a2');for(const y of[.72,2.58])box(X+s,y,-.35,3.8,.05,.06,'steel#767b80')}
  for(let i=0;i<4;i++)box(X,.56,-.12+i*.13,6.4,.04,.1,'wood#8a5a3a');for(const s of[-2.8,0,2.8])box(X+s,.1,.07,.07,.46,.46,'steel#4b5058');for(const s of[-2.4,0,2.4])box(X+s,2.7,.7,1.4,.03,.12,'glow#fff1d4');
  box(X,2.9,1.78,3.8,.68,.08,'paint#1d3263')});
board(X,3.24,1.84,3.65,.58,sign('#243f78','#fffaf0','700 .34px "Noto Sans Kannada"','ಬಸ್ ನಿಲ್ದಾಣ'));
const say=[['Hello','Figtree'],['ನಮಸ್ಕಾರ','Noto Sans Kannada'],['नमस्ते','Noto Sans Devanagari'],['Bonjour','Figtree'],['こんにちは','Noto Sans JP']];
const who=[{top:'#34627f',legs:'#34373f'},{top:'#c9922f',skirt:'#8a3444',long:1},{top:'#e6e0d2',legs:'#cfc4b0',hair:'#8b8783'},{top:'#26232f',legs:'#575064',cap:'#a83a2c'},{top:'#7aa374',legs:'#34425a',bag:'#c9506a',long:1}];
const lv=['Native level','Native level','Native level','Intermediate, after two years of study','Beginner, still learning'],nm=['English','Kannada','Hindi','French','Japanese'];
say.forEach(([s,f],i)=>{const g=person(X+[-4.4,-2.5,1.3,3.1,4.9][i],2.4+(i%2)*.35,{...who[i],ry:(i-2)*-.12});tell(g,nm[i],lv[i]);
  const b=board(0,2.42,.1,1.62,.78,(c,w,h)=>{c.shadowColor='rgba(20,14,12,.3)';c.shadowBlur=10;c.shadowOffsetY=4;c.fillStyle='#fffaf6';c.beginPath();c.roundRect(.06,.04,w-.12,.5,.14);c.moveTo(w/2-.1,.53);c.lineTo(w/2,.7);c.lineTo(w/2+.1,.53);c.fill();c.shadowColor='transparent';c.fillStyle='#2a211f';let z=.32;c.font=`700 ${z}px "${f}"`;z=Math.min(z,z*(w-.4)/c.measureText(s).width);c.font=`700 ${z}px "${f}"`;c.fillText(s,w/2,.31)},{glow:1,px:240,parent:g});g.userData.bubble=b;greeters.push(g)});
moving.push(t=>greeters.forEach((g,i)=>{const b=g.userData.bubble,k=1+(g.userData.wave>0?.45:0);b.scale.setScalar(lerp(b.scale.x,k,.15));b.position.y=2.3+(calm.matches?0:Math.sin(t*1.8+i)*.02)+(b.scale.x-1)*.4}));
listen.greet=i=>greeters[i].userData.wave=2.2;lamp(X-6.6);lamp(X+6.2);
