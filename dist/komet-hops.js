// Reuse the chat button at rest. Only the decorative, non-interactive double
// travels, so a swipe never has to wait for a running animation to finish.
function kometHops(helper,button){
 const launch=document.querySelector('.pilot');
 let runner,flight,previous='initial',lastY=scrollY,nextAt=0,left=false;
 const now=()=>performance.now();
 // Check visible text and controls only after scroll settles, never in a frame loop.
 let settleTimer,rise=0;
 function settle(){
  if(previous!=='chat'||helper.hidden||document.hidden||helper.contains(document.activeElement))return;
  if(flight){scheduleSettle();return}
  const h=innerHeight,cap=Math.min(225,h*.32);
  const b=button.getBoundingClientRect();
  const floor=b.bottom+rise;
  const obstacles=[],range=document.createRange();
  function add(r,weight){
   if(r.width>0&&r.height>0&&r.bottom>floor-cap-90&&r.top<floor+4&&r.left<b.right+6&&r.right>b.left-6)
    obstacles.push({top:r.top-5,bottom:r.bottom+5,weight});
  }
  for(const section of document.querySelectorAll('main>section')){
   const r=section.getBoundingClientRect();
   if(r.top>floor+8||r.bottom<floor-cap-90)continue;
   for(const node of section.querySelectorAll('button,a,input,select,summary,label,h2,h3,h4,p,li,.eyebrow,.live,.q-total')){
    const rect=node.getBoundingClientRect();
    if(!rect.width||rect.bottom<floor-cap-90||rect.top>floor+5)continue;
    if(node.matches('button,a,input,select,summary,label'))add(rect,35);
    else{
     range.selectNodeContents(node);
     for(const line of range.getClientRects())add(line,node.matches('h2,h3,h4')?8:2);
    }
   }
  }
  let best=0,low=Infinity;
  for(let lift=0;lift<=cap;lift+=8){
   const bottom=floor-lift,top=bottom-b.height-16;
   let cost=lift*.05;
   for(const o of obstacles)cost+=o.weight*Math.max(0,Math.min(bottom,o.bottom)-Math.max(top,o.top));
   if(cost<low){low=cost;best=lift}
   if(cost===lift*.05)break;
  }
  helper.classList.toggle('crowded',low>18);
  if(best!==rise){
   const offset=best-rise;
   rise=best;
   helper.style.setProperty('--perch',rise+'px');
   if(!paused)helper.animate([{transform:'translateY('+offset+'px)'},{transform:'none'}],{duration:230,easing:'ease-out'});
  }
 }
 function scheduleSettle(){clearTimeout(settleTimer);settleTimer=setTimeout(settle,165)}
 addEventListener('scroll',()=>{if(previous==='chat')scheduleSettle()},{passive:true});
 function getRunner(){
  if(!runner){
   runner=document.createElement('div');
   runner.id='km-traveller';
   runner.setAttribute('aria-hidden','true');
   runner.innerHTML='<div class="km-facing">'+KometRig.bound()+'</div>';
   document.body.append(runner);
  }
  return runner;
 }
 function stop(){
  if(flight){flight.onfinish=null;flight.cancel();flight=null}
  if(runner)runner.hidden=true;
  helper.classList.remove('airborne');
  launch.classList.remove('km-returning');
 }
 function finish(){
  const home=previous==='home';
  stop();
  if(!home&&!helper.hidden&&!paused){
   scheduleSettle();
   button.animate([{transform:'translateY(-4px)'},{transform:'translateY(3px) rotate(-3deg)',offset:.32},
    {transform:'translateY(-1px)',offset:.72},{transform:'none'}],{duration:260,easing:'ease-out'});
  }
 }
 function point(rect){return {x:rect.left+rect.width/2,y:rect.top+rect.height*.49,w:rect.width}}
 function jump(from,to,transfer){
  stop();
  const el=getRunner();
  el.hidden=false;
  el.classList.toggle('east',to.x>from.x);
  helper.classList.add('airborne');
  if(previous==='home')launch.classList.add('km-returning');
  const h=innerHeight,dx=to.x-from.x,dy=to.y-from.y;
  const apex=transfer?Math.min(h*.135,110):Math.min(h*.17,150);
  // Sample a ballistic arc once. Compositing, including the pitch change,
  // is handled by the browser between take-off and landing.
  const frames=[];
  for(let i=0;i<=24;i++){
   const t=i/24,p=t*(1-t)*4;
   const x=from.x+dx*t,y=from.y+dy*t-apex*p;
   const width=from.w+(to.w-from.w)*t;
   const scale=transfer?(width*(1-.30*p))/128:(width+54*p)/128;
   const pitch=(to.x>from.x?1:-1)*(t-.5)*(transfer?32:51);
   frames.push({offset:t,opacity:Math.min(1,(1-t)*13,t*16+.25),transform:
    'translate3d('+(x-64)+'px,'+(y-36)+'px,0) rotate('+pitch+'deg) scale('+scale+')'});
  }
  const duration=transfer?720:665;
  if(Math.abs(scrollY-lastY)>innerHeight*.41||transfer){
   for(let i=0;i<7;i++){
    const dot=document.createElement('i'),k=3+i*3;
    dot.className='flightDust';document.body.append(dot);
    const fade=dot.animate([{opacity:1,transform:frames[k].transform+' translate(63px,34px)'},{opacity:0,transform:frames[k].transform+' translate(73px,55px)'}],{duration:450,delay:duration*k/24});
    fade.onfinish=()=>dot.remove();
   }
  }
  flight=el.animate(frames,{duration,easing:'linear',fill:'both'});
  flight.onfinish=finish;
  nextAt=now()+duration+420;
  lastY=scrollY;
 }
 function setSide(onLeft){
  left=onLeft;rise=0;helper.style.removeProperty('--perch');
  helper.getAnimations().forEach(anim=>{if(!anim.animationName)anim.cancel()});
  helper.classList.toggle('km-left',left);helper.classList.remove('crowded');
 }
 function homeRect(){
  if(!small.matches||paused||innerHeight<405||!Element.prototype.animate)return null;
  return launch.getBoundingClientRect();
 }
 function update(box,atHome,blocked){
  const before=previous;
  const state=!box||blocked||document.hidden?'off':atHome?'home':'chat';
  previous=state;
  launch.classList.toggle('km-away',state==='chat');
  if(state==='off'){
   if(before!=='off'){stop();setSide(false)}
   lastY=scrollY;
   return;
  }
  if(before!==state){
   stop();lastY=scrollY;
   if(state==='chat'){
    setSide(false);scheduleSettle();
    if(before==='home'){
     const dest=point(button.getBoundingClientRect());
     const origin=point(box);
     // A fast flick may have scrolled the launch pad completely out of view.
     if(origin.y<64){origin.x=innerWidth*.22;origin.y=innerHeight*.71;origin.w=92}
     jump(origin,dest,true);
    }
   }else if(before==='chat'&&box.y<innerHeight*.72){
    const x=left?54:innerWidth-54;
    jump({x,y:innerHeight-48-rise,w:75},point(box),true);
   }
   return;
  }
  if(state!=='chat'||flight||helper.contains(document.activeElement))return;
  if(now()<nextAt){lastY=scrollY;return}
  if(Math.abs(scrollY-lastY)<Math.max(210,innerHeight*.48))return;
  const from=point(button.getBoundingClientRect());
  setSide(!left);
  jump(from,point(button.getBoundingClientRect()),false);
 }
 function reset(){
  clearTimeout(settleTimer);stop();previous='initial';lastY=scrollY;
  setSide(false);launch.classList.remove('km-away');
 }
 document.addEventListener('visibilitychange',reset);
 reduce.addEventListener('change',reset);
 small.addEventListener('change',reset);
 helper.addEventListener('focusin',stop);
 return {homeRect,update,reset};
}
