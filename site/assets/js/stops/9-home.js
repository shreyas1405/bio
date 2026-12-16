// Stop 9: home
import {T,chunk,box,cyl,ball,beam,put,loft,glass,board,sign,fact} from '../kit.js';
import {tank,tree,palm,lamp,bush,pipe,FLAME} from '../pieces.js';
const X=105,c='plaster#c96f54',t='concrete#eaddc6',f='paint#f1e6d3',SIDE=[Math.PI/2,0,0];
chunk(()=>{
  box(X,0,-3,8.6,5.6,6,c);box(X,0,.04,8.66,.5,.14,'concrete#8d8478');box(X,5.6,-3,9,.2,6.5,t);box(X-2.3,5.8,-.05,4,.65,.14,c);box(X-2.3,6.42,-.05,4.1,.07,.24,t);box(X+2,5.8,-3.4,4,2.55,4.6,c);box(X+2,8.35,-3.4,4.5,.18,5.1,t);tank(X-2.6,5.8,-3);pipe(X+4.1,0,5.6);
  box(X-1.6,2.75,.6,4.9,.16,1.4,t);for(let i=0;i<19;i++)beam([X-3.95+i*.262,2.9,1.22],[X-3.95+i*.262,3.68,1.22],.016,'steel#2d3237');box(X-1.6,3.68,1.22,4.9,.06,.1,'wood#5b3a28');
  const W=(x,y,w,h,z=0)=>{const b=.09;box(x,y-b,z+.06,w+b*2,b,.18,f);box(x,y+h,z+.06,w+b*2,b,.18,f);for(const s of[-1,1])box(x+s*(w/2+b/2),y,z+.06,b,h,.18,f);glass(x,y,z+.03,w,h,true);box(x,y,z+.08,.05,h,.05,f);box(x,y+h+.14,z+.24,w+.4,.07,.5,t);box(x,y-.2,z+.16,w+.3,.09,.34,t)};
  W(X-2.6,3.2,1.2,1.7);W(X-.5,3.2,1.2,1.7);W(X+2.6,3.4,1.5,1.3);W(X-2.4,.9,1.6,1.3);W(X+2.7,.9,1.6,1.3);W(X+2,6.7,1.3,1.1,-1.1);
  box(X+.2,0,.08,1.4,2.45,.14,f);box(X+.2,.1,.15,1.15,2.3,.06,'wood#5d3322');for(const s of[-.27,.27])for(const y of[.35,1.35])box(X+.2+s,y,.19,.4,.8,.02,'wood#6f4030');cyl(X+.62,1.15,.24,.04,.05,'steel#c9a24a',.04,12,SIDE);box(X+.2,0,.65,1.9,.14,1.2,'concrete#b9ada0');box(X+1.15,2.1,.2,.14,.2,.16,'glow#ffdfa8');
  for(let i=0;i<7;i++)bush(X-3.7+i*.7,3.02,1.2,.24,i%2?['#c9506a']:undefined);for(const s of[-1.1,1.5]){cyl(X+s,.12,1,.16,.3,'tile#a84f34',.21,18);bush(X+s,.6,1,.3)}
  box(X+2.6,.1,3,.08,1.05,.08,'steel#2d3237');box(X+2.6,1.12,3,.42,.3,.62,'car#a33527');cyl(X+2.6,1.11,3,.21,.62,'car#a33527',.21,24,SIDE);box(X+2.6,1.36,3.32,.28,.03,.02,'rubber#14100f');
  // scooter
  const sx=X-2.7,z=2.95,q='car#2f5f80';for(const s of[-.55,.55]){put(new T.TorusGeometry(.19,.06,12,26),'rubber#17171a',sx+s,.37,z);cyl(sx+s,.34,z,.14,.06,'steel#b9bec3',.14,18,SIDE)}
  loft([[-.75,.06,.05,.66],[-.6,.17,.14,.62],[-.2,.19,.16,.6],[.02,.08,.15,.46],[.3,.05,.15,.4],[.38,.1,.15,.45]],q,{lie:1,x:sx,z});beam([sx+.36,.45,z],[sx+.55,1.02,z],.1,q,.07);loft([[-.68,.05,.1,.82],[-.3,.06,.13,.83],[.04,.04,.1,.82]],'rubber#2a1f1c',{lie:1,x:sx,z});beam([sx+.55,1.02,z],[sx+.53,1.12,z],.05,'rubber#1b1b1d');beam([sx+.5,1.12,z-.3],[sx+.5,1.12,z+.3],.018,'rubber#1b1b1d');ball(sx+.62,1.02,z,.075,'gloss#e6e3dc');for(const s of[-1,1]){beam([sx+.5,1.12,z+s*.2],[sx+.46,1.32,z+s*.26],.008,'steel#8b8e90');ball(sx+.46,1.34,z+s*.27,.045,'gloss#2a3238')}
  tree(X-5.3,1.2,.85,FLAME,2.6);tree(X+7.2,1.6,1);palm(X-7.6,-3,7.5)});
lamp(X+5.6);
board(X+.2,2.74,1.33,1.2,.4,sign('#23463f','#fff3dc','700 .26px "Noto Sans Kannada"','ಮನೆ'));
fact(X+2.6,0,3.1,.9,1.8,1,'Letterbox','Write to shreyas1405@gmail.com.');fact(X,0,-.5,4,5.4,1.6,'Home, for now','I’m happy to move cities for the right team.');
