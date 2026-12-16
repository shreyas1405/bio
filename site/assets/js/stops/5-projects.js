// Stop 5: the project shop, eight objects in a window. Their order matches the list in index.html.
import {T,R,chunk,model,box,cyl,ball,beam,put,loft,glass,board,sign,fact,tell,scene,moving,calm} from '../kit.js';
import {win,lamp,tree,PINK} from '../pieces.js';
import {person} from '../people.js';
import {items,listen} from '../ui.js';
const X=48.5,c='brick#7f4152',w='wood#4a2733',st='concrete#d3c3b4',SIDE=[Math.PI/2,0,0],goods=[];
chunk(()=>{
  box(X,0,-3,11,7,6,c);box(X,0,.05,11.06,.3,.16,'concrete#6f6560');box(X,7,-3,11.5,.2,6.5,st);box(X,7.18,-.05,11.2,.55,.16,c);box(X,7.7,-.05,11.4,.08,.3,st);for(let i=0;i<18;i++)box(X-5.1+i*.6,6.78,.14,.16,.22,.26,st);
  for(let i=0;i<4;i++)win(X-3.9+i*2.6,5.05,1.2,1.35,'paint#e6d8c6');
  box(X-.8,.25,-.02,8.3,3.35,.1,'paint#cdb490');box(X-.8,1.9,.5,8,.07,1,w);box(X-.8,.25,.5,8.2,.2,1.1,w);for(const i of[0,4])box(X-4.8+i*2,.25,.5,.12,3.4,1.05,w);box(X-.8,3.5,.55,8.4,.12,1.2,w);for(let i=0;i<4;i++)for(const y of[3.46,1.87])cyl(X-3.76+i*1.975,y,.65,.07,.03,'glow#ffe6bd',.07,14);
  box(X+4.4,0,.08,1.45,2.85,.16,w);glass(X+4.4,1,.17,.95,1.45,true);cyl(X+4.95,1.2,.24,.03,.28,'steel#c9a24a',.03,10);box(X+4.4,.12,.5,1.8,.1,.9,'concrete#8d8478');
  box(X-.8,3.7,.6,6.5,.76,.1,w);for(const s of[-2.6,0,2.6]){beam([X-.8+s,4.75,.1],[X-.8+s,4.8,.95],.02,'steel#c9a24a');cyl(X-.8+s,4.68,.95,.1,.14,'steel#c9a24a',.04,14);cyl(X-.8+s,4.65,.95,.07,.03,'glow#ffdfa8',.07,12)}
  tree(X+6.7,-3.6,1.05,PINK,2.8)});
board(X-.8,4.08,.67,6.3,.68,sign('#4a2733','#f6e2cf','italic 400 .52px Newsreader','Things I made'));
const node=(a,b,q='rubber#2a211f',r=.015)=>beam([...a,0],[...b,0],r,q);
const G=[
  ()=>{const n=[[-.45,.75,'#d98e24'],[0,1,'#3f7a4e'],[0,.45,'#3f7a4e'],[.45,.75,'#a83a2c']];box(0,.16,-.1,1.25,.96,.04,'paint#eee7da');for(const s of[-.45,.45])for(const y of[1,.45])node([s,.75],[0,y]);n.forEach(([x,y,q])=>box(x,y-.11,0,.32,.22,.14,'gloss'+q))},
  ()=>{box(0,.08,0,1.2,1,.08,'wood#8a6238');box(0,.18,.04,.98,.8,.03,'paint#8cbfe0');put(new T.ConeGeometry(.34,.5,28).scale(1,1,.2),'paint#4f7a4e',-.16,.44,.06);put(new T.ConeGeometry(.24,.36,28).scale(1,1,.2),'paint#6b9460',.16,.37,.08);ball(.3,.8,.04,.09,'gloss#f3c05c')},
  ()=>{for(let i=0;i<10;i++)box(R(-.04,.04),.02+i*.075,0,.85,.05,.62,i===9?'paint#f0c463':'paint#f7f3e8',[0,R(-.15,.15),0]);beam([-.25,.8,.1],[.2,.84,.2],.018,'gloss#23354f')},
  ()=>{box(0,.08,0,1.15,.24,.55,'car#2c4f68');for(let i=0;i<6;i++){box(-.42+i*.14,.14,.28,.1,.09,.03,'rubber#0f1216');box(-.42+i*.14,.25,.285,.04,.02,.02,i<3?'glow#f3c05c':'glow#49c79a')}for(const s of[-1,1]){cyl(s*.4,.3,-.2,.022,.62,'rubber#17181a',.016,10);cyl(s*.4,.3,-.2,.035,.1,'rubber#17181a',.035,10)}},
  ()=>{box(0,.28,0,1.2,.78,.06,'rubber#15181c');box(0,.31,.033,1.12,.71,.01,'gloss#0d1a23');box(0,.02,0,.46,.03,.3,'steel#aeb3b8');beam([0,.04,-.02],[0,.3,-.02],.035,'steel#aeb3b8');const p=[[-.48,0],[-.3,0],[-.2,.14],[-.08,-.18],[.06,.22],[.18,-.06],[.28,0],[.48,0]];for(let i=1;i<p.length;i++)beam([p[i-1][0],.67+p[i-1][1],.05],[p[i][0],.67+p[i][1],.05],.014,'glow#49c79a')},
  ()=>{box(0,.05,0,.84,1.08,.05,'wood#8a5a34');box(0,.12,.035,.7,.88,.02,'paint#fbf8ee');box(0,1.02,.05,.32,.12,.06,'steel#b9bec3');for(let i=0;i<6;i++)box(-.25+i*.1,.28,.05,.075,.13,.015,'gloss#a83a2c');for(let i=0;i<4;i++)box(-.05+(i%2)*.04,.52+i*.11,.05,.46,.025,.01,'paint#a9a196')},
  ()=>{loft([[.05,.4,.16],[.09,.43,.19],[.66,.43,.19],[.7,.4,.16]],'car#d9a233',{sq:.4});put(new T.TorusGeometry(.27,.055,14,30,Math.PI),'steel#c3c7cc',0,.74,0);for(const s of[-1,1])cyl(s*.27,.68,0,.055,.08,'steel#c3c7cc',.055,14);cyl(0,.38,.19,.07,.02,'rubber#20150c',.07,18,SIDE);box(0,.2,.195,.05,.18,.02,'rubber#20150c')},
  ()=>{const L=[3,4,2].map((n,i)=>Array.from({length:n},(_,k)=>[-.42+i*.42,.6+(k-(n-1)/2)*.27]));L.forEach((l,i)=>l.forEach(([x,y])=>{ball(x,y,0,.075,'gloss'+['#d98e24','#a83a2c','#3f7a4e'][i]);if(L[i+1])for(const b of L[i+1])node([x,y],b,'steel#8b8e90',.008)}));cyl(0,.02,0,.3,.04,'rubber#15181c',.3,24);cyl(0,.05,-.1,.015,.4,'rubber#15181c',.015,8)}];
G.forEach((f,i)=>{const g=new T.Group();g.add(model(f));g.position.set(X-3.76+(i%4)*1.975,i<4?1.98:.46,.5);g.userData={home:g.position.clone(),up:0};scene.add(g);goods.push(g);const h=fact(0,0,0,1.5,1.3,.9,items[i].firstElementChild.textContent,'Click to take it off the shelf.',g);h.userData.open=i});
let pick=0;listen.open=i=>pick=i;
moving.push((t,dt)=>goods.forEach((g,i)=>{const u=g.userData,on=i===pick?1:0;u.up+=(on-u.up)*(calm.matches?1:1-Math.exp(-dt*6));const k=u.up;g.position.set(u.home.x,u.home.y+k*.12,u.home.z+k*1.15);g.scale.setScalar(1+k*.32);g.rotation.y=k*(calm.matches?.3:Math.sin(t*1.1)*.7)}));
tell(person(X+3.5,2.6,{top:'#c99a44',legs:'#4c5844',ry:2.9,bag:'#2f5a55'}),'Window shopper','Click anything in the window to open it.');
lamp(X-6);
