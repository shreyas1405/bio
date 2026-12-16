// Street furniture that several stops share: windows, trees, lamps, tanks.
import {T,R,box,cyl,ball,beam,put,loft,glass,halo,lamps,model,scene} from './kit.js';

export const win=(x,y,w,h,frame='paint#efe6d8',z=0,bars=1)=>{const t=.09;
  box(x,y-t,z+.05,w+t*2,t,.16,frame);box(x,y+h,z+.05,w+t*2,t,.16,frame);for(const s of[-1,1])box(x+s*(w/2+t/2),y,z+.05,t,h,.16,frame);
  glass(x,y,z+.01,w,h);if(bars){box(x,y,z+.07,.05,h,.05,frame);box(x,y+h*.62,z+.07,w,.04,.05,frame)}
  box(x,y-.2,z+.14,w+.36,.1,.34,'concrete#d8cfc2');box(x,y+h+.12,z+.16,w+.4,.07,.36,'concrete#d8cfc2')};
export const tank=(x,y,z)=>{cyl(x,y,z,.56,.12,'concrete#a9a39a');for(let i=0;i<4;i++)cyl(x,y+.12+i*.24,z,.53,.2,'rubber#23262b',.53,22),cyl(x,y+.3+i*.24,z,.55,.05,'rubber#2b2f35',.55,22);cyl(x,y+1.06,z,.53,.16,'rubber#23262b',.22,22);cyl(x,y+1.2,z,.2,.07,'rubber#2b2f35',.2,16)};
export const ac=(x,y,z=.22)=>{box(x,y,z,.78,.52,.34,'paint#dedcd5');cyl(x-.1,y+.06,z+.16,.2,.03,'rubber#3b3f45',.2,18,[Math.PI/2,0,0]);for(let i=0;i<3;i++)box(x+.28,y+.14+i*.1,z+.18,.12,.02,.02,'rubber#8b8e90');beam([x+.36,y+.1,z-.1],[x+.42,y-1.1,z-.17],.018,'rubber#d5d2ca')};
export const pipe=(x,y,h,z=.1)=>{cyl(x,y,z,.05,h,'paint#b9b2a6',.05,10);for(let i=.4;i<h;i+=1.6)cyl(x,y+i,z,.07,.06,'paint#a49d92',.07,10)};

const GREEN=['#4f7a35','#5f8a3c','#3f682f','#6d9645'];
export const PINK=['#e08fae','#ecabc2','#cf7498','#e59ab4'],FLAME=['#d24a26','#e2602f','#c13f22','#5b7d36'];
// Phones get fewer, larger leaves.
const MORE=innerWidth<=860?1:2.7,LEAF=innerWidth<=860?1:.58;
// A tree with a forked trunk and a crown of individual leaves.
export const tree=(x,z,s=1,tones=GREEN,h=2.4,dense=1)=>{const bark='wood#6f5a49',tips=[],lean=R(-.12,.12);
  cyl(x,-.05,z,.3*s,.2,bark,.2*s,10);const fork=[x+lean,h*.72*s,z];beam([x,0,z],fork,.19*s,bark,.13*s);
  for(let i=0;i<6;i++){const a=i/6*6.283+R(0,.7),l=R(.75,1.25)*s,e=[fork[0]+Math.cos(a)*l,fork[1]+R(.75,1.7)*s,z+Math.sin(a)*l*.85];beam(fork,e,.085*s,bark,.035*s);tips.push([...e,R(.62,.9)*s])}
  tips.push([fork[0],fork[1]+1.75*s,z,.95*s],[fork[0]-.3*s,fork[1]+1.2*s,z+.3*s,.85*s],[fork[0]+.4*s,fork[1]+1.35*s,z-.2*s,.85*s]);
  const cy=fork[1]+1.1*s,v=new T.Vector3(),n=new T.Vector3(),q=new T.Quaternion(),up=new T.Vector3(0,0,1),bags=tones.map(()=>({p:[],n:[]}));
  for(const[a,b,c,r]of tips){const g=new T.IcosahedronGeometry(r*.72,2);put(g,'leaf'+tones[2],a,b,c,[0,0,0],()=>.32);
    const count=Math.round(330*r*r*dense*MORE/(s*s*.6));for(let i=0;i<count;i++){n.set(R(-1,1),R(-1,1),R(-1,1));if(n.lengthSq()>1||n.lengthSq()<.01){i--;continue}n.normalize();const d=r*R(.7,1.12);v.set(a+n.x*d,b+n.y*d*.86,c+n.z*d);const bag=bags[Math.floor(R(0,3.99))%tones.length];
      q.setFromUnitVectors(up,n.clone().add(new T.Vector3(R(-.9,.9),R(-.5,.9),R(-.9,.9))).normalize());const w=R(.07,.12)*LEAF*Math.sqrt(s),l=w*2.1,o=R(0,6.28),co=Math.cos(o),si=Math.sin(o);
      const N=new T.Vector3(v.x-fork[0],(v.y-cy)*1.1+.35,v.z-z).normalize().lerp(n,.35).normalize();
      const P=[[-l,0],[0,-w],[l,0],[-l,0],[l,0],[0,w]].map(([e,f])=>new T.Vector3(e*co-f*si,e*si+f*co,Math.abs(e)*-.25).applyQuaternion(q).add(v));for(const t of[P,[P[0],P[2],P[1],P[3],P[5],P[4]]])for(const u of t){bag.p.push(u.x,u.y,u.z);bag.n.push(N.x,N.y,N.z)}}}
  bags.forEach((b,i)=>{if(!b.p.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
    put(g,'leaf'+tones[i],0,0,0,[0,0,0],(px,py)=>.5+.62*Math.min(1,Math.max(0,(py-fork[1])/(2.5*s))))});
  // petals on the ground under the flowering trees
  if(tones!==GREEN)for(let i=0;i<70;i++){const a=R(0,6.28),d=Math.sqrt(R(0,1))*2.1*s;if(z+Math.sin(a)*d<4.7&&z+Math.sin(a)*d>.2)box(x+Math.cos(a)*d,.121,z+Math.sin(a)*d,R(.04,.08),.006,R(.03,.06),'leaf'+tones[i%3],[0,a,0])}
  // soil bed
  box(x,.1,z,1.1,.1,1.1,'concrete#a89c8e');box(x,.16,z,.9,.06,.9,'dark#4a372a')};
export const palm=(x,z,h=6)=>{const n=10;let px=x;for(let i=0;i<n;i++){const nx=x+Math.sin((i+1)/n*1.4)*.6;beam([px,i*h/n,z],[nx,(i+1)*h/n+.04,z],.17-.006*i,'wood#8d7a63',.15-.006*i);cyl(nx,(i+1)*h/n-.03,z,.175-.006*i,.05,'wood#6d5b48');px=nx}
  for(let i=0;i<15;i++){const a=i/15*6.283+R(-.1,.1),drop=R(.5,1.25),len=R(2,2.5),dir=[Math.cos(a),Math.sin(a)],P=[],N=[];const at=t=>[px+dir[0]*len*t,h+.1+Math.sin(t*2.1)*.75-drop*t*t*1.6,z+dir[1]*len*t];
    for(let k=0;k<44;k++){const t=.1+k/48,c=at(t),w=.56*Math.sin(Math.min(1,t*1.25)*2.6)+.08;for(const s of[-1,1]){const e=[c[0]-dir[1]*s*w+dir[0]*.22,c[1]-.2*w-.06,c[2]+dir[0]*s*w+dir[1]*.22],f=at(t+.021);for(const T3 of[[c,f,e],[c,e,f]])for(const q of T3){P.push(...q);N.push(dir[0]*.3,.9,dir[1]*.3+.2)}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));put(g,'leaf'+(i%2?'#4f7d3a':'#3f6a33'))}
  for(let i=0;i<5;i++)ball(px+Math.cos(i*1.3)*.22,h-.12,z+Math.sin(i*1.3)*.22,.13,'paint#6f7a35',1.15)};
export const bush=(x,y,z,r,tones=GREEN)=>{const P=[],N=[];for(let i=0;i<130;i++){const a=R(0,6.28),b=R(-.2,1.4),d=r*R(.6,1.1),c=[x+Math.cos(a)*Math.cos(b)*d*1.2,y+Math.sin(b)*d,z+Math.sin(a)*Math.cos(b)*d],w=.05;const u=R(0,6.28),e=[Math.cos(u)*w,R(-.5,.9)*w,Math.sin(u)*w],f=[-e[2]*.5,w*.5,e[0]*.5];for(const k of[[-1,-1,1,-1,1,1],[-1,-1,1,1,1,-1]])for(let j=0;j<6;j+=2){P.push(c[0]+e[0]*k[j]+f[0]*k[j+1],c[1]+e[1]*k[j]+f[1]*k[j+1],c[2]+e[2]*k[j]+f[2]*k[j+1]);N.push(Math.cos(a)*.5,.7,.5)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));put(g,'leaf'+tones[Math.floor(R(0,tones.length-.01))])};

export const lamp=x=>{const z=4.4;scene.add(model(()=>{cyl(x,.1,z,.15,.3,'paint#2d3237',.12,14);cyl(x,.4,z,.075,4.6,'paint#2d3237',.05,12);for(let i=0;i<6;i++){const a=i/6*1.5,b=(i+1)/6*1.5;beam([x,5+Math.sin(a)*.5,z+(1-Math.cos(a))*.6],[x,5+Math.sin(b)*.5,z+(1-Math.cos(b))*.6],.045,'paint#2d3237')}
  box(x,5.42,z+.95,.2,.08,.8,'paint#2d3237');box(x,5.39,z+1,.14,.04,.6,'glow#ffe2b0')}));lamps.push([x,5.2,z+1]);halo(x,.14,4,7,4.6,0xffb25e,.5,undefined,1);halo(x,5.38,z+1.1,1.7,1.7,0xffcf90,.55)};
