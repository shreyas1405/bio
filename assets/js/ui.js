// The page itself: panels, buttons, the menu, and turning scroll position into a place on the street.
// All of this works even if the 3D street can't run.
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),root=document.documentElement.style;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t);
export const listen={open(){},greet(){}};   // the 3D street hooks in here

export const items=$$('.shop details');
items.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)items.forEach(o=>{if(o!==d)o.open=false});listen.open(items.findIndex(o=>o.open))}));
const tongues=$$('.tongues button');
tongues.forEach((b,i)=>b.addEventListener('click',()=>{tongues.forEach(o=>o.setAttribute('aria-pressed',o===b));listen.greet(i)}));
$('#copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('shreyas1405@gmail.com');b.textContent='Copied'}catch{b.textContent='Select the address above'}setTimeout(()=>b.textContent='Copy email',2200)});
if(matchMedia('(hover:none)').matches)$('#cue').textContent='Tap anyone, or scroll to walk';

const stops=$$('[data-x]').map(el=>({el,x:+el.dataset.x,day:+el.dataset.day,me:+(el.dataset.me||-.4),wide:el.classList.contains('open')?1:0}));
const links=$$('nav a');
export const measure=()=>{const W=innerWidth,H=innerHeight;for(const s of stops){const c=$('.panel',s.el),r=(c||s.el).getBoundingClientRect(),top=r.top+scrollY,end=r.bottom+scrollY;
  const low=c&&W<=860,rest=low?H*.56:Math.max(76,(H-r.height)/2),pad=c?H*.5-rest:H*.5;s.a=top+pad-2;s.b=Math.max(s.a,end-(low?H*.3:pad));
  if(c)s.el.style.scrollMarginTop=rest-(r.top-s.el.getBoundingClientRect().top)+'px'}};
export const place=()=>{const p=scrollY+innerHeight*.5;let i=0;while(i<stops.length-1&&p>stops[i].b)i++;
  const s=stops[i],q=stops[i-1];if(!q||p>=s.a)return{x:s.x,day:s.day,me:s.me,wide:s.wide,i};
  const t=clamp((p-q.b)/(s.a-q.b),0,1),u=ease(clamp((t-.08)/.84,0,1));return{x:lerp(q.x,s.x,u),day:lerp(q.day,s.day,t),me:lerp(q.me,s.me,u),wide:lerp(q.wide,s.wide,u),i:t>.5?i:i-1}};

const mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);let o=0;for(const s of[16,8,0])o|=Math.round(lerp(A>>s&255,B>>s&255,t))<<s;return'#'+o.toString(16).padStart(6,'0')};
// time, sky top, sky near the horizon, sunlight colour, sun strength, sky light strength, window glow
const DAY=[[0,'#5fa8e6','#d3e6f0','#fff1d8',3.3,.95,0],[.34,'#5a9fe0','#d5e6ee','#fff3e0',3.5,.95,0],[.58,'#7da9d4','#f3dcbd','#ffd9a0',3.4,.85,.08],[.72,'#7f8cc0','#f6b487','#ffa860',3.1,.75,.42],[.82,'#5a5796','#e98a70','#ff8552',1.9,.72,.8],[.91,'#262a5c','#94587c','#b48ad0',.8,1.05,1],[1,'#0c0f2e','#343263','#8fa2ee',.6,.85,1]];
export const daylight=t=>{let i=1;while(i<DAY.length-1&&t>DAY[i][0])i++;const a=DAY[i-1],b=DAY[i],u=clamp((t-a[0])/(b[0]-a[0]),0,1);return a.map((v,k)=>typeof v==='string'?mix(v,b[k],u):lerp(v,b[k],u))};
let painted='',here=-1;
export const paint=d=>{const k=d[1]+d[2];if(k===painted)return;painted=k;root.setProperty('--sky-top',d[1]);root.setProperty('--sky-low',d[2]);$('meta[name=theme-color]').content=d[1]};
export const mark=(i,day)=>{root.setProperty('--over',day>.8?'var(--white)':'var(--ink)');if(i===here)return;here=i;const id=stops[i].el.id==='fraud'?'now':stops[i].el.id;links.forEach(l=>{const on=l.hash==='#'+id;on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current');
  if(on){const n=l.parentNode;n.scrollTo({left:l.offsetLeft-n.clientWidth/2+l.clientWidth/2,behavior:calm.matches?'auto':'smooth'})}})};
measure();addEventListener('load',measure);new ResizeObserver(measure).observe($('main'));

// Without WebGL: just the sky, changing with the scroll.
const flat=()=>{const s=place();paint(daylight(s.day));mark(s.i,s.day)};
export const goFlat=()=>{$('#street').style.display='none';$('#cue').textContent='Start with my work';addEventListener('scroll',flat,{passive:true});flat()};
flat();
