// Independent joint playback in SVG space (lazy zero-regex plume cache).
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width:760px)'),pi=2*Math.PI,s=Math.sin,c=Math.cos;
 const dialog=document.querySelector('#dialog'),helper=document.querySelector('#assistant'),hero=document.querySelector('.pilot');
 function plume(svg){
  const tail=svg.querySelector('.kr-plume'),tip=tail.querySelector('.kr-tip');
  const bands=[...tail.children].slice(0,4);
  const templates=bands.map(el=>{
   const d=el.getAttribute('d'),parts=[],xs=[],ys=[],re=/(\d+) (\d+)/g;
   let last=0,m;
   while((m=re.exec(d))){parts.push(d.slice(last,m.index));xs.push(+m[1]);ys.push(+m[2]);last=re.lastIndex}
   parts.push(d.slice(last));
   return {parts,xs,ys};
  });
  const count=144;
  let frames=[],amount=-1,previous=-1;
  function makeFrame(i,scale){
   const a=i*pi/count;
   const bend=x=>{const k=Math.max(0,Math.min(1,(x-310)/358));return scale*k*(58*s(a-2.05*k+2.05)+7*s(a*2-3*k+.6))};
   const curves=templates.map(({parts,xs,ys})=>{
    let out=parts[0];
    for(let j=0;j<xs.length;j++)out+=xs[j]+' '+(ys[j]+bend(xs[j])).toFixed(1)+parts[j+1];
    return out;
   });
   return {curves,tip:'translate(0 '+bend(668).toFixed(1)+')'};
  }
  return (t,scale)=>{
   if(scale!==amount){amount=scale;frames=new Array(count);previous=-1}
   const index=Math.floor(t*count/2.62)%count;
   if(index===previous)return;
   previous=index;
   const frame=frames[index]||(frames[index]=makeFrame(index,scale));
   for(let i=0;i<4;i++)bands[i].setAttribute('d',frame.curves[i]);
   tip.setAttribute('transform',frame.tip);
  };
 }
 function bind(svg){
  const fly=!!svg.querySelector('.kr-plume'),tail=fly?plume(svg):null;
  function pin(name){
   const el=svg.querySelector('.kr-'+name);
   if(!el)return ()=>{};
   const pivot=el.dataset.pivot;
   el.style.transformOrigin='0px 0px';
   el.style.setProperty('animation','none','important');
   return (a,x=0,y=0)=>el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+') rotate('+a.toFixed(2)+' '+pivot+')');
  }
  const l=pin('ear-a'),r=pin('ear-b'),head=pin(fly?'head':'look'),star=pin('star');
  const front=pin('front-a'),paw=pin('front-b'),rear=pin('rear-a'),kick=pin('rear-b');
  const curl=pin('tail'),wave=pin('wave'),side=pin('side'),tap=pin('tap-a'),tap2=pin('tap-b');
  const twitch=x=>Math.max(0,c(x))**8;
  let t=0;
  return dt=>{
   const sleep=hero.classList.contains('sleep')&&fly;
   const a=sleep?.14:reduced.matches ? .27 : 1;
   t+=dt*(reduced.matches ? .55 : 1);
   const p=t*pi/2.14,f=t*pi/3.24;
   const alert=fly&&hero.classList.contains('alert')?1:0;
   l(12*alert+a*(-5*s(p+.15)-9*twitch(f-1.24)+3*twitch(f-1.94)));
   r(-12*alert+a*(5*s(p-.45)+10*twitch(f-1.83)-3*twitch(f-2.5)));
   head(a*2.4*s(t*1.84)+(sleep?-13:0)+Number(svg.dataset.look||0),0,a*2*s(p-.5)+(sleep?24:0));
   star(a*12*s(p-.7));
   if(fly){
    tail(t,a);
    const v=a*s(p),u=a*s(p-.92);
    front(10*v,-a*6*c(p),2*v);paw(-10*v,a*7*c(p),-2*v);
    rear(-14*u,a*4*c(p-.92),-4*u);kick(14*u,-a*4*c(p-.92),5*u);
   }else{
    curl(a*(12*s(p-.6)+2*s(2*p)));wave(a*(6+16*s(t*6.7)*(.6+.4*c(t*1.9))));
    side(a*7*s(p));tap(a*7*s(p),0,-a*16*Math.max(0,s(p)));tap2(-a*7*s(p),0,-a*16*Math.max(0,-s(p)));
   }
  };
 }
 const list=new Map();
 let raf=0,last=0,visible=[];
 function tick(now){
  raf=0;
  if(document.hidden||!visible.length)return;
  const step=small.matches?1000/24:(reduced.matches||document.documentElement.classList.contains('lite')?1000/30:1000/60);
  if(now-last>=step-.85){
   const dt=Math.min(now-last,70)/1000;last=now;
   for(const move of visible)move(dt);
  }
  raf=requestAnimationFrame(tick);
 }
 function sync(){
  visible=[];
  if(!document.hidden&&!document.documentElement.classList.contains('paused'))for(const [svg,item] of list){
   if(!item.seen||!svg.isConnected||svg.closest('[inert],.asleep'))continue;
   if(dialog&&dialog.open!==dialog.contains(svg))continue;
   if(hero.contains(svg)&&hero.classList.contains('km-away'))continue;
   if(helper.contains(svg)&&(helper.hidden||helper.classList.contains('airborne')))continue;
   visible.push(item.move);
  }
  if(visible.length&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}
  if(!visible.length&&raf){cancelAnimationFrame(raf);raf=0}
 }
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const e of entries){const item=list.get(e.target);if(item)item.seen=e.isIntersecting}
  sync();
 }):null;
 function register(svg){
  if(list.has(svg))return;
  list.set(svg,{move:bind(svg),seen:!observer||hero.contains(svg)||dialog.contains(svg)});
  observer?.observe(svg);
 }
 function refresh(){
  for(const svg of list.keys())if(!svg.isConnected){observer?.unobserve(svg);list.delete(svg)}
  dialog.querySelectorAll('.km-rig').forEach(register);sync();
 }
 function init(){
  document.querySelectorAll('[data-komet] .km-rig').forEach(register);
  const changes=new MutationObserver(sync);
  changes.observe(helper,{attributes:true,attributeFilter:['hidden','class']});
  changes.observe(hero,{attributes:true,attributeFilter:['class']});
  changes.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(refresh).observe(dialog,{attributes:true,attributeFilter:['open'],childList:true,subtree:true});
  document.addEventListener('scenechange',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pageshow',sync);
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);raf=0});
  sync();
 }
 requestAnimationFrame(()=>setTimeout(init,80));
})();
