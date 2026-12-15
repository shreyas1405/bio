// Stop 6: the skills mural
import {chunk,box,cyl,beam,board,fact,tell,R} from '../kit.js';
import {tree,palm,bush} from '../pieces.js';
import {person} from '../people.js';
const X=61.8;
chunk(()=>{box(X,0,-.3,12.6,5,.5,'plaster#d9cbb8');box(X,5,-.3,12.9,.16,.8,'concrete#b0a596');box(X,0,-.02,12.66,.22,.12,'concrete#8d8478');for(const s of[-6.3,6.3]){box(X+s,0,-.3,.5,5.3,.72,'concrete#c3b6a4');box(X+s,5.3,-.3,.66,.12,.9,'concrete#b0a596')}
  for(const s of[-.24,.24])beam([X+5.6+s,.12,1.15],[X+5.6+s,3.1,.35],.03,'wood#b08a56');for(let i=0;i<8;i++)beam([X+5.36,.4+i*.36,1.08-i*.097],[X+5.84,.4+i*.36,1.08-i*.097],.022,'wood#b08a56');
  for(const[a,q]of[[3.7,'#d9774c'],[4.1,'#e6b64c'],[3.3,'#2f5f6b']]){cyl(X+a,.12,1.5,.14,.28,'steel#aeb3b8',.145,22);cyl(X+a,.385,1.5,.125,.02,'gloss'+q,.125,22)}
  for(let i=0;i<24;i++)bush(X-6+i*.52,.2,.22,.17);for(const a of[-5,-1.5,2.4,5.8])tree(X+a,-3.4,1.45,undefined,2.8,.7);palm(X-3.2,-4.5,8)});
board(X,2.6,-.035,12.05,4.7,(g,w,h)=>{g.fillStyle='#2b5864';g.fillRect(0,0,w,h);g.fillStyle='#d97b50';g.beginPath();g.arc(2.1,h,2.15,0,7);g.fill();g.fillStyle='#e8b852';g.beginPath();g.arc(10.9,.6,1.5,0,7);g.fill();g.fillStyle='#47755a';g.beginPath();g.moveTo(3.6,h);g.quadraticCurveTo(7,1.2,w,h-.6);g.lineTo(w,h);g.fill();
  g.textAlign='left';const S=[['Python',.5,.95,1.15,'#fff6e6'],['Security',4.4,.8,.95,'#fff6e6'],['Docker',.5,2.05,.8,'#f0c463'],['FastAPI',3.75,1.85,.62,'#f3b7a0'],['React',6.5,1.85,.75,'#fff6e6'],['Redis',9.85,.95,.68,'#2a3f48'],['PostgreSQL',.4,3.05,.72,'#fff6e6'],['Networks',4.6,2.85,.8,'#fff6e6'],['Java',8.9,2.5,.85,'#f0c463'],['Linux',.5,4.05,.8,'#2a211f'],['Planning',2.75,4,.66,'#fff6e6'],['Sales',6.6,3.95,.7,'#f0c463'],['Branding',8.15,3.4,.68,'#fff6e6'],['PLCs',9.1,4.2,.62,'#f3b7a0']];
  for(const[s,x,y,z,q]of S){g.fillStyle=q;g.font=`700 ${z}px Figtree`;g.fillText(s,x,y)}
  // weathered paint: roller streaks, and chips that show the plaster
  for(let i=0;i<260;i++){g.fillStyle=`rgba(${R()>.5?'255,250,240':'20,24,28'},${R(.01,.045)})`;g.fillRect(R(0,w),0,R(.01,.07),h)}for(let i=0;i<170;i++){g.fillStyle=`rgba(217,203,184,${R(.2,.7)})`;g.beginPath();g.ellipse(R(0,w),h-R(0,1)*R(0,1)*h,R(.005,.035),R(.005,.025),R(0,3),0,7);g.fill()}},{px:150});
fact(X,0,-.1,12.4,5,.3,'Skills wall','Everything up here is something I’ve used on this street.');
const p=person(X+5.6,.92,{top:'#ece7dc',legs:'#45607c',ry:3.14,cap:'#a83a2c',pose:{4:[-2.5,0,.1],6:[-.3,0,0],7:[-.5,0,0],9:[.7,0,0]}});p.position.y=1.28;
tell(p,'Still painting','Next up: AWS, Kubernetes, Terraform and SIEM tools.');
