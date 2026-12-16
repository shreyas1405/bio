// People: real proportions, one skin over ten joints, so knees and elbows bend.
import {T,model,onBone,loft,box,cyl,ball,beam,scene,calm} from './kit.js';
const SKIN=['#8f5d3f','#a9714c','#bd8a62','#774a33'];let n=0;
// joints: 0 hips, 1 chest, 2 head, 3-4 upper arms, 5-6 forearms, 7-8 thighs, 9-10 shins
const J=[[0,.92,0],[0,1.02,0],[0,1.5,0],[-.185,1.4,0],[.185,1.4,0],[-.216,1.12,0],[.216,1.12,0],[-.088,.92,0],[.088,.92,0],[-.092,.5,0],[.092,.5,0]],UP=[-1,0,1,1,1,3,4,0,0,7,8];
export const person=(x,z,{top='#4f6d8a',legs='#3a3d4a',skin=SKIN[n++%4],hair='#1d1512',ry=0,s=1,skirt,hat,cap,bag,extra,long,pose={},vest}={})=>{
  const sk='skin'+skin,tp='cloth'+top,lg='cloth'+legs,hr='cloth'+hair,w=long?.9:1;
  const m=model(()=>{
    onBone(0);loft([[.8,.13*w,.1],[.9,.152,.115],[1,.14*w,.102],[1.04,.134*w,.098]],skirt?'cloth'+skirt:lg);
    if(skirt)loft([[.1,.25,.23],[.14,.26,.24],[.5,.215,.19],[.86,.162,.125],[1,.142,.105]],'cloth'+skirt,{sq:.94});
    onBone(1);loft([...(skirt?[]:[[.85,.168*w,.124]]),[.93,.16*w,.118],[1.04,.147*w,.107],[1.16,.156*w,.112],[1.28,.175*w,.12,0,.006],[1.36,.178*w,.112],[1.415,.152*w,.094],[1.455,.1*w,.072],[1.485,.062,.058]],tp,{seg:24});
    if(!long&&!hat){loft([[1.455,.075,.07,0,.004],[1.478,.073,.07,0,.008],[1.505,.06,.06,0,.006]],tp);for(let i=0;i<4;i++)ball(0,1.06+i*.09,.1135+(i>1?.008:0),.007,'gloss#e9e4da')}
    loft([[1.44,.056,.054],[1.5,.05,.05,0,.006],[1.57,.052,.054,0,.012]],sk);
    if(vest){loft([[.97,.163,.125],[1.16,.164,.122],[1.28,.187,.13],[1.36,.18,.118]],'cloth'+vest);for(const y of[1.06,1.22])loft([[y,.172,.129],[y+.045,.178,.131]],'paint#e9e6d6')}
    if(bag){loft([[.98,.13,.07],[1,.15,.09],[1.3,.145,.085],[1.38,.11,.06]],'cloth'+bag,{z:-.18,sq:.6});loft([[1.02,.1,.03],[1.18,.1,.03]],'cloth'+bag,{z:-.27,sq:.6});for(const k of[-1,1])beam([k*.1,1.08,.122],[k*.12,1.42,.07],.02,'cloth'+bag)}
    extra&&extra();
    onBone(2);loft([[1.528,.03,.03,0,.03],[1.545,.052,.058,0,.026],[1.585,.07,.082,0,.015],[1.64,.078,.094,0,.006],[1.7,.08,.098],[1.755,.07,.085,0,-.004],[1.785,.04,.05,0,-.006]],sk);
    ball(0,1.632,.104,.016,sk,1.4);for(const k of[-1,1]){ball(k*.081,1.645,-.002,.02,sk,1.4);ball(k*.031,1.662,.0865,.0125,'gloss#e8e0d4',.75);ball(k*.031,1.662,.0945,.0075,'gloss#1a110d');box(k*.031,1.682,.094,.036,.007,.01,hr)}ball(0,1.589,.0885,.017,'skin#7d4438',.42);ball(0,1.578,.087,.015,'skin#8a4d40',.45);
    loft([[1.6,.072,.05,0,-.05],[1.65,.087,.083,0,-.024],[1.7,.091,.1,0,-.012],[1.75,.083,.098,0,-.008],[1.79,.058,.066,0,-.012],[1.805,.02,.024,0,-.014]],hr);
    if(long){loft([[1.18,.07,.028,0,-.12],[1.3,.088,.036,0,-.12],[1.5,.088,.045,0,-.09],[1.68,.09,.07,0,-.035]],hr)}
    if(hat){loft([[1.715,.104,.118],[1.76,.1,.112],[1.81,.074,.084],[1.835,.03,.034]],'gloss'+hat);loft([[1.71,.112,.15,0,.02],[1.722,.112,.15,0,.02]],'gloss'+hat)}
    if(cap){loft([[1.7,.094,.107],[1.76,.092,.102],[1.8,.07,.078],[1.82,.02,.02]],'cloth'+cap);box(0,1.7,.125,.13,.016,.11,'cloth'+cap,[.15,0,0])}
    for(const k of[0,1]){const q=k?1:-1;
      onBone(3+k);loft([[1.1,.05,.052,q*.217],[1.13,.049,.051,q*.216],[1.26,.053,.057,q*.206],[1.35,.057,.064,q*.192],[1.405,.052,.06,q*.172],[1.435,.034,.044,q*.145]],tp);
      onBone(5+k);loft([[.885,.027,.029,q*.224],[1,.036,.038,q*.221],[1.12,.042,.043,q*.216],[1.15,.03,.03,q*.214]],sk);loft([[.755,.012,.02,q*.222,.014],[.79,.017,.03,q*.224,.012],[.83,.021,.036,q*.225,.008],[.87,.022,.03,q*.224,.004],[.9,.021,.025,q*.224]],sk);
      if(!skirt){onBone(7+k);loft([[.48,.054,.06,q*.092],[.66,.066,.074,q*.092],[.84,.078,.092,q*.086],[.92,.066,.085,q*.076]],lg);onBone(9+k);loft([[.09,.05,.055,q*.094],[.3,.052,.058,q*.094,-.006],[.5,.055,.061,q*.092]],lg)}else onBone(0);
      loft([[0,.048,.13,q*.094,.045],[.026,.049,.131,q*.094,.045]],'rubber#d9d3c6',{sq:.85});loft([[.026,.046,.126,q*.094,.043],[.055,.047,.118,q*.094,.036],[.085,.043,.076,q*.094,.01],[.115,.04,.048,q*.094,-.002]],'cloth'+(skirt?'#5a3a2c':'#2b2a2e'),{sq:.85})}
    onBone(0)},true);
  const bones=J.map(()=>new T.Bone());J.forEach((p,i)=>{const u=UP[i];bones[i].position.set(...p.map((v,k)=>v-(u<0?0:J[u][k])));u<0?m.add(bones[0]):bones[u].add(bones[i])});
  m.updateMatrixWorld(true);m.bind(new T.Skeleton(bones));m.frustumCulled=false;
  const g=new T.Group();g.add(m);g.position.set(x,.12,z);g.rotation.y=ry;g.scale.setScalar(s*1.06);scene.add(g);
  const rest={3:[0,0,-.02],4:[0,0,.02],5:[-.16,0,0],6:[-.16,0,0],...pose},set=()=>{for(const i in rest)bones[i].rotation.set(...rest[i])};set();
  const off=Math.random()*9,u=g.userData={bones,wave:0,base:.12,person:1};
  // swing is 0 standing still and 1 at a full walk
  g.walk=(a,swing=1)=>{for(const k of[0,1]){const p=a+(k?Math.PI:0);bones[7+k].rotation.x=-Math.sin(p)*.48*swing;bones[9+k].rotation.x=(.1+.75*Math.max(0,Math.cos(p)))*swing;if(!pose[3+k])bones[3+k].rotation.x=Math.sin(p)*.42*swing;if(!pose[5+k])bones[5+k].rotation.x=-.16-.3*swing}bones[0].position.y=.92+Math.abs(Math.cos(a))*.022*swing;bones[1].rotation.y=Math.sin(a)*.07*swing};
  // breathing, looking around, and a wave when you point at them
  g.idle=(t,dt)=>{if(u.wave>0)u.wave=Math.max(0,u.wave-dt);if(calm.matches)return;const a=t+off;bones[1].rotation.z=Math.sin(a*.7)*.015;bones[2].rotation.y=Math.sin(a*.37)*.35;bones[2].rotation.x=Math.sin(a*.53)*.06;
    const w=Math.min(1,u.wave*3,1),up=u.up=(u.up||0)+(w-(u.up||0))*Math.min(1,dt*9),r=rest[4],f=rest[6];if(up>.002||u.was){bones[4].rotation.set(r[0]*(1-up),0,r[2]+(2.35-r[2])*up);bones[6].rotation.set(f[0]*(1-up),0,(f[2]||0)*(1-up)+(.45+Math.sin(t*11)*.35)*up);u.was=up>.002}};
  return g};
