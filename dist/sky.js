// Komet Express and independent character motion. No scroll listener.
(()=>{
const hero=$('#home'),pilot=$('.pilot'),sky=$('#stars'),ctx=sky.getContext('2d'),guide=$('.guide');
const rand=Math.random;
let bx=0,by=0,nap=0,time=0,w,h,dpr,stars=[],pointer=[-500,-500],burst=[],seen=true;
function resize(){
 w=hero.clientWidth;h=hero.clientHeight;dpr=Math.min(1.5,devicePixelRatio);
 sky.width=w*dpr;sky.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 stars=Array.from({length:small.matches?22:76},()=>[rand()*w,rand()*h*.8,.28+rand()**3*1.4,rand()*6]);
 backdrop();
}
function backdrop(){
 ctx.clearRect(0,0,w,h);
 const day=root.dataset.theme==='light';ctx.fillStyle=day?'#7852ce':'#f8f5ff';
 for(const [sx,sy,sr,st] of stars){
  let dx=sx-pointer[0],dy=sy-pointer[1],radius=Math.hypot(dx,dy);
  const p=Math.max(0,1-radius/144);
  let xx=sx+dx*p*.32,yy=sy+dy*p*.32;
  ctx.globalAlpha=.5+.32*Math.sin(time*.0017+st)+p*.16;
  ctx.beginPath();ctx.arc(xx,yy,sr+p*1.4,0,6.284);ctx.fill();
 }
 for(let j=0;j<3;j++){
  let a=((time+3200*j+800)%9600)/1550;if(a>1)continue;
  let b=w*[.91,.64,.45][j]-a*w*.33,c=14+j*51+a*w*.16;
  const line=ctx.createLinearGradient(b,c,b+125,c-61);line.addColorStop(0,day?'#6652ed':'white');line.addColorStop(1,'#bb9bff00');
  ctx.globalAlpha=Math.sin(a*Math.PI)*.85;ctx.strokeStyle=line;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(b,c);ctx.lineTo(b+125,c-61);ctx.stroke();
 }
 for(const dot of burst){
  const [bx,by,dx,dy,t]=dot,dt=(time-t)/1000;ctx.globalAlpha=Math.max(0,1-dt*.7);
  ctx.fillStyle=dx>0?'#ffe1a6':'#f4caff';ctx.beginPath();ctx.arc(bx+dx*dt,by+dy*dt+100*dt*dt,2,0,6.284);ctx.fill();
 }
 if(burst.length&&time-burst[0][4]>1600)burst=[];
 ctx.globalAlpha=1;
}
let score=0,blip;
pilot.onclick=()=>{
 wake();score++;clearTimeout(blip);const b=$('.bubble');b.hidden=false;
 b.textContent=['Hai, aku Komet!','Satu ketukan lagi…','Hujan bintang!'][(score-1)%3];
 blip=setTimeout(()=>b.hidden=true,2100);
 if(paused)return;
 const big=score%3===0;
 const r=pilot.getBoundingClientRect();
 burst=Array.from({length:big?(small.matches?38:125):20},()=>[big?rand()*w:r.left+r.width/2,big?rand()*h*.58:r.top+scrollY,(rand()-.5)*360,-rand()*240,time]);
 pilot.animate(big?[{transform:'rotate(0)'},{transform:'translateY(-60px) rotate(-160deg)'},{transform:'rotate(-360deg)'}]:[{translate:'0 0'},{translate:'0 -28px'},{translate:'0 0'}],{duration:big?960:490,easing:'ease-in-out'});
};
hero.addEventListener('pointermove',e=>{wake();if(!paused)pointer=[e.clientX,e.clientY+scrollY]},{passive:true});
hero.addEventListener('pointerleave',()=>pointer=[-500,-500]);
hero.addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointer=[-500,-500]});
pilot.addEventListener('pointerenter',()=>{if(!paused)pilot.classList.add('alert')});
pilot.addEventListener('pointerleave',()=>pilot.classList.remove('alert'));
pilot.addEventListener('click',()=>{
 if(paused)return;
 pilot.classList.add('purr');setTimeout(()=>pilot.classList.remove('purr'),630);
});
const trees=$('.needles');
const steer=$('.km-steer'),eyes=all('.km-pupil',pilot),land=$('.land');
let raf=0,x=0,y=0,last=0,drawn=0,trail=[];
hero.addEventListener('pointermove',e=>{
 if(!paused&&!small.matches&&trail.length<25)trail.push([e.clientX,e.clientY+scrollY,time]);
},{passive:true});
function tick(ms){
 raf=0;
 if(!seen||paused||document.hidden||dialog.open)return;
 time+=Math.min(60,ms-last);last=ms;
 const day=root.dataset.theme==='light';
 if(ms-drawn>(small.matches?40:29)){
  drawn=ms;
  const mx=pointer[0]===-500?0:pointer[0]/w-.5,my=pointer[1]===-500?0:pointer[1]/h-.5;
  x+=(mx-x)*.19;y+=(my-y)*.19;
  $('.km-rig',pilot).dataset.look=y*16+x*5;
  steer.style.transform='translate('+x*43+'%,'+y*55+'%) rotate('+y*26+'deg)';
  eyes.forEach(el=>el.style.transform='translate('+x*34+'px,'+y*18+'px)');
  pilot.style.translate=day?'0 '+(Math.sin(time/530)*9)+'px':'';
  const depth=Math.min(1,Math.max(0,scrollY/h));
  land.style.transform='translate3d(0,'+(depth*7)+'%,0) scale('+(1+depth*.078)+')';
  trees.style.transform='translate3d('+(-x*26)+'px,'+(-depth*26-y*6)+'px,0)';
  if(!pilot.matches('.sleep,.yawn')&&pointer[0]===-500){
   steer.style.transform='translate('+Math.sin(time/1300)*(day?3:9)+'%,'+Math.cos(time/930)*(day?2:5)+'%) rotate('+Math.sin(time/950)*6+'deg)';
  }
  land.style.translate=-x*16+'px '+(-y*10)+'px';
  if(day!==!!nap){nap=day?1:0;pilot.classList.toggle('basking',day)}
  if(!day&&!pilot.matches('.sleep,.yawn')&&pointer[0]===-500){
   const phase=time/1300,offset=Math.sin(phase);
   const targetX=w*(small.matches?.057:.505)+offset*(small.matches?13:33);
   const targetY=h*(small.matches?.603:.335)+Math.cos(time/930)*10;
   eyes.forEach(el=>el.style.transform='translate(-9px,'+Math.cos(time/930)*8+'px)');
   guide.style.translate=offset*(small.matches?4:8)+'px 0';
   bx=targetX;by=targetY;
  }else guide.style.translate='';
  if(day&&!burst.length){
   ctx.clearRect(0,0,w,h);
   ctx.strokeStyle='#27144599';ctx.lineWidth=1.7;
   for(let i=0;i<5;i++){
    let bx=((time*.035+i*34)%(w+220))-15,by=h*(small.matches?.53:.19)+Math.sin(time*.001+i)*18+i*7,tip=Math.sin(time*.009+i)*5;
    ctx.beginPath();ctx.moveTo(bx-8,by-tip);ctx.lineTo(bx,by);ctx.lineTo(bx+7,by-tip);ctx.stroke();
   }
  }else backdrop();
  if(!day&&!pilot.matches('.sleep,.yawn')&&pointer[0]===-500){

   ctx.save();ctx.fillStyle='#ffe093';ctx.translate(bx,by);ctx.rotate(time/1050);ctx.beginPath();
   for(let k=0;k<10;k++){const r=k%2?3:7;ctx.lineTo(Math.cos(k*Math.PI/5)*r,Math.sin(k*Math.PI/5)*r)}
   ctx.fill();ctx.restore();
  }
  trail=trail.filter(d=>time-d[2]<520);
  for(const [a,b,t] of trail){
   const f=1-(time-t)/520;ctx.fillStyle='rgba(188,128,255,'+f+')';ctx.beginPath();ctx.arc(a,b-15+15*f,3*f,0,Math.PI*2);ctx.fill();
  }
  if(!day){
   ctx.fillStyle='#ffdb87';
   for(let i=0;i<24;i++){
    const a=time*.001+i*12.4;ctx.globalAlpha=.5+.49*Math.sin(a*2+i);
    ctx.beginPath();ctx.arc(w*(.47+i*.022)+Math.sin(a)*13,h*(.54+.2*Math.sin(i*41)+(small.matches?.18:0))+Math.cos(a)*12,1.6,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=1;
  }
 }
 raf=requestAnimationFrame(tick);
}

let rest,yawn;
function wake(){
 pilot.classList.remove('sleep','yawn');
 clearTimeout(yawn);yawn=setTimeout(()=>{if(seen&&!paused)pilot.classList.add('yawn')},17200);
 clearTimeout(rest);
 rest=setTimeout(()=>{if(seen&&!paused){pilot.classList.remove('yawn');pilot.classList.add('sleep')}},21000);
}
function syncScene(){
 const running=seen&&!document.hidden&&!dialog.open;
 hero.classList.toggle('asleep',!running);
 if(running&&!paused&&!raf)raf=requestAnimationFrame(tick);
 document.dispatchEvent(new Event('scenechange'));
}
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake();syncScene()}).observe(hero);
document.addEventListener('motionchange',syncScene);
requestAnimationFrame(()=>setTimeout(()=>{resize();syncScene()},80));
})();
