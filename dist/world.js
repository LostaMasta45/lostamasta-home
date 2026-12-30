// V5 — locally drawn keepsakes and the Komet Express travel pass
(()=>{

const svg=(v,inner)=>'<svg aria-hidden="true" viewBox="0 0 '+v+'" fill="none" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
const miniCity=svg('400 240',
 '<defs><pattern id="district" width="55" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)"><rect width="52" height="39" rx="6" fill="#4a387c"/><rect x="4" y="4" width="22" height="18" fill="#57438e" rx="4"/><path d="M31 0V42M0 27H55" stroke="#372762" stroke-width="2"/></pattern></defs><path fill="url(#district)" d="M0 0h400v240H0z"/><path d="M10-20Q210 40 168 120T420 210" stroke="#3d93be" stroke-width="16"/><path stroke="#b89bd7" stroke-width="4" d="M-20 193L166 117L286 81L420 25 M220 -20L242 41L276 68L325 250 M175 -20L289 250 M0 47L120 87L200 280"/><path stroke="#ffce82" stroke-width="4" stroke-dasharray="8 5" class="routeLine" d="M-10 203L168 126L235 106L214 51L296 18L400 47"/><circle cx="235" cy="106" r="6" fill="#ffce82"/>');
$('.streets').innerHTML=miniCity;
$('.hometown').onclick=()=>show('<h2 id="heading">Jombang, Jawa Timur</h2><div class="mapArt">'+miniCity.replaceAll('district','districtZoom')+'</div><p>Dari kota ini aku mengerjakan video, menulis kode, dan mencoba hal-hal baru. Kalau kita sedang berjauhan, jam di kartu tadi menunjukkan waktu di tempatku.</p><small>Ilustrasi kota · WIB, UTC+7</small><p><a class="btn main" href="https://www.openstreetmap.org/search?query=Jombang%2C%20Jawa%20Timur" target="_blank" rel="noopener">Lihat peta Jombang</a></p>');
const clock=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function local(){if(!document.hidden)$('#localClock').textContent=clock.format(new Date())+' WIB'}
local();setInterval(local,1000);
const desk=$('.desk');
$('.workspace').innerHTML=svg('390 202',
 '<defs><linearGradient id="wall" x2=".2" y2="1"><stop stop-color="#442074"/><stop offset=".65" stop-color="#bf83ff"/><stop offset="1" stop-color="#ffce96"/></linearGradient></defs>'+
 '<path fill="#362143" d="M10 165h368l20 32H-10z"/><path fill="#bf8bbf" d="M0 164h390v4H0z"/><path fill="#644485" d="M175 125h42v43h-42z"/><rect x="140" y="166" width="110" height="6" rx="3" fill="#cbb5ef"/><rect x="76" y="17" width="241" height="131" rx="11" fill="#1b1237" stroke="#c5a2ff" stroke-width="3"/><rect x="83" y="24" width="227" height="115" rx="6" fill="url(#wall)"/><circle cx="238" cy="75" r="27" fill="#ffe0bc"/><path d="M83 105l38-31 20 12 40-35 28 23 5-4 39 32 26-23 31 21v38H83Z" fill="#573685"/><path d="M83 90l37 14 26-11 74 25 32-11 8 5 50-19v46H83z" fill="#261545"/>'+
 '<g class="codePane"><rect x="97" y="37" width="115" height="90" rx="6" fill="#110f2cea"/><circle cx="107" cy="44" r="2" fill="#ff9999"/><circle cx="114" cy="44" r="2" fill="#ffcf71"/><circle cx="121" cy="44" r="2" fill="#8ee1ba"/>'+Array.from({length:8},(_,i)=>'<rect x="'+(105+i%3*7)+'" y="'+(54+i*9)+'" rx="2" width="'+[55,68,51,40,59,38,79,44][i]+'" height="4" fill="'+['#bb9cff','#ffcb9d','#9debe1'][i%3]+'"/>').join('')+'</g>'+
 '<path d="M130 177h125l13 16H119Z" fill="#a18acd"/><path d="M130 183h126m-129 5h133" stroke="#574685" stroke-width="3" stroke-dasharray="6 2"/><ellipse cx="298" cy="182" rx="12" ry="7" fill="#ceb4fd"/><path fill="#e7c4ef" d="M324 134h30v20q-1 14-15 14t-15-14Z"/><circle cx="353" cy="148" r="9" stroke="#e7c4ef" stroke-width="5"/><path d="M334 126q8-7 0-14t0-13M345 130q8-9 0-15" stroke="#fff9" stroke-width="3"/><path d="M36 116q-7-28-23-33-5 28 23 33M45 131q8-37 24-38 1 33-24 38M40 130q-8-38 2-64 19 28-2 64" fill="#89d9ba"/><path fill="#edac89" d="M20 124h46l-6 42H26z"/>');
desk.onpointermove=e=>{
 if(paused||e.pointerType!=='mouse')return;
 const r=desk.getBoundingClientRect(),x=(e.clientX-r.x)/r.width-.5,y=(e.clientY-r.y)/r.height-.5;
 $('.workspace').style.transform='perspective(420px) rotateY('+x*22+'deg) rotateX('+(-y*18)+'deg) translateX('+x*10+'px)';
};
desk.onpointerleave=()=>$('.workspace').style.transform='';
desk.onclick=()=>{const on=desk.classList.toggle('sunlit');$('strong',desk).textContent=on?'Rehat sebentar':'Mode fokus';desk.setAttribute('aria-pressed',on);$('i',desk).innerHTML=icon(on?'moon':'sun')};
let pose=0;
$('.pet').onclick=()=>{
 const [file,caption]=[['05-180','Hai, Komet!'],['10-180','Tos dulu!'],['12-240','Lagi fokus'],['09-180','Penasaran?']][pose=(pose+1)%4];
 const img=$('.pet img');img.src='assets/komet/k'+file+'.webp';img.alt='Komet';$('.pet strong').textContent=caption;
 if(!paused)img.animate([{transform:'translateY(0)'},{transform:'translateY(-16px) rotate(5deg)'},{transform:'none'}],{duration:520});
};
const net=svg('280 112','<path d="M28 53L96 20L174 57L252 25 M28 53L96 91L174 57L252 88 M96 20V91" stroke="#89f8eb" stroke-width="2" stroke-dasharray="4 5" class="routeLine"/>'+[[28,53],[96,20],[96,91],[174,57],[252,25],[252,88]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===3?18:12)+'" fill="#63d7e133"/><circle cx="'+x+'" cy="'+y+'" r="'+(i===3?11:7)+'" fill="#16354c" stroke="#9cffe7" stroke-width="3"/>').join(''));
$('.neural').innerHTML=net;
$('.principle').onclick=e=>{
 const b=e.currentTarget,on=b.classList.toggle('flipped');b.setAttribute('aria-pressed',on);
 $('strong',b).textContent=on?'Satu ide kecil bisa langsung diuji.':'Coba dulu. Rapikan lagi.';
 if(!paused)b.animate([{transform:'perspective(480px) rotateY(-85deg)'},{transform:'none'}],{duration:440,easing:'ease-out'});
};
function swipe(el,step){
 let x=null,prevent=false;
 el.onpointerdown=e=>{x=e.clientX;prevent=false};
 el.onpointercancel=()=>x=null;
 el.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>23){prevent=true;step(e.clientX<x?1:-1)}x=null};
 el.onclick=e=>{if(!prevent||!e.detail)step(1);prevent=false};
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};
}
let fact=0;
const facts=['Di web, aku juga mengedit. Yang kupotong biasanya satu kalimat.','Komet punya ekor berbintang. Ketuk dia tiga kali di beranda.','Warna langit di jendela bisa kamu salin jadi palet sendiri.'];
function trivia(n){
 fact=(fact+n+facts.length)%facts.length;
 $('.trivia strong').textContent=facts[fact];$('.trivia b').textContent=(fact+1)+' / 3';
 $('.trivia span').innerHTML=facts.map((_,i)=>'<i class="'+(i===fact?'lit':'')+'"></i>').join('');
}
trivia(0);swipe($('.trivia'),trivia);
$('.film').innerHTML='<span></span><span></span><span></span><i></i>';
let cut=0;
swipe($('.cut'),n=>{cut=(cut+n+3)%3;$('.cut strong').textContent=['Buka dengan suasana','Masuk ke detail','Tutup dengan jeda'][cut];$('.film i').style.cssText='animation:none;left:'+(cut*33+16)+'%'});
// Small side-on locomotive, animated on the final viaduct.
$('.lastRail').innerHTML=svg('380 66','<path fill="#211638" stroke="#d6b8ff" stroke-width="2" d="M2 55V18Q2 8 12 8H301Q345 8 375 49V55Z"/><path d="M2 44H367" stroke="#b491ff" stroke-width="6"/>'+Array.from({length:13},(_,i)=>'<rect x="'+(i*25+9)+'" y="17" rx="3" width="16" height="15" fill="#ffcb86"/>').join('')+'<path d="M113 8v49M230 8v49" stroke="#745783" stroke-width="6"/>'+[25,85,145,197,260,314,337].map(x=>'<circle cx="'+x+'" cy="59" r="7" fill="#18122a"/>').join(''));
// Passport state is private to this browser.
const stamps=[
 ['First Explorer','Buka halaman Losta.','pin'],['Cat Whisperer','Sapa atau ajak Komet bermain.','heart'],
 ['Planet Explorer','Kunjungi kelima planet.','aperture'],['Night Owl','Nikmati suasana malam.','moon'],
 ['Creative Mind','Coba keempat eksperimen.','flask'],['Cosmic Traveler','Sampai di pemberhentian terakhir.','train']];
const valid=['earth','mars','saturn','neptune','cosmic'],labs=['paint','motion','agent','prompt'];
let saved=[];
try{const v=JSON.parse(localStorage['lm:pass5']);if(Array.isArray(v))saved=v.filter(x=>typeof x==='string')}catch{}
const collected=new Set(saved),badge=$('.collection');
function score(key){
 if(collected.has(key)&&badge.dataset.count)return;
 collected.add(key);
 if(valid.every(k=>collected.has(k)))collected.add('2');
 if(labs.every(k=>collected.has(k)))collected.add('4');
 try{localStorage['lm:pass5']=JSON.stringify([...collected])}catch{}
 const n=stamps.filter((_,i)=>collected.has(String(i))).length;
 if(badge.dataset.count!=n&&!paused)badge.animate([{scale:'1'},{scale:'1.18'},{scale:'1'}],{duration:550});
 badge.dataset.count=n;badge.ariaLabel='Paspor perjalanan, '+n+' dari 6 lencana';
}
score('0');
function night(){if(root.dataset.theme!=='light')score('3')}
night();new MutationObserver(night).observe(root,{attributes:true,attributeFilter:['data-theme']});
all('.pet,.pilot,.chatK,#meet').forEach(el=>el.addEventListener('click',()=>score('1')));
all('[data-lab]').forEach(el=>el.addEventListener('click',()=>score(el.dataset.lab)));
const planet=$('#planetLab');
let inView=false;
new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)score(planet.dataset.world)}).observe(planet);
new MutationObserver(()=>{if(inView)score(planet.dataset.world)}).observe(planet,{attributes:true,attributeFilter:['data-world']});
new IntersectionObserver(([e])=>{if(e.isIntersecting)score('5')}).observe($('#work')||$('#contact .backHome')||$('#contact'));
badge.onclick=()=>show('<span class="eyebrow">Komet Express</span><h2 id="heading">Paspor perjalanan</h2><p>'+badge.dataset.count+' dari 6 lencana terkumpul di perangkat ini.</p><ul class="stampList">'+stamps.map(([name,desc,symbol],i)=>'<li class="'+(collected.has(String(i))?'won':'')+'">'+icon(symbol)+'<div><strong>'+name+'</strong><p>'+desc+'</p></div><span>'+(collected.has(String(i))?'Diraih':'Terkunci')+'</span></li>').join('')+'</ul>');
})();


// Desktop jumps stay beside the text. Mobile flights are handled by komet-hops.
(()=>{
 let section='',lastScroll=0;
 const onSection=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!e.isIntersecting||e.target.id===section)continue;
   section=e.target.id;
   if(paused||dialog.open||small.matches||helper.hidden||document.hidden||performance.now()-lastScroll<900)continue;
   lastScroll=performance.now();
   $('.chatK').animate([{transform:'none'},{transform:'translate(-12px,-36px) rotate(-8deg)'},{transform:'translateY(1px) scaleY(.96)'},{transform:'none'}],{duration:630,easing:'ease-in-out'});
  }
 },{rootMargin:'-24% 0px -30% 0px'});
 all('main>section').forEach(el=>onSection.observe(el));
 document.addEventListener('pointerdown',e=>{
  if(paused||e.pointerType!=='touch'||!e.target.closest('button,a'))return;
  const ring=document.createElement('span');ring.className='touchRing';ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';ring.ariaHidden='true';document.body.append(ring);
  const pulse=ring.animate([{scale:.3,opacity:.9},{scale:1.6,opacity:0}],{duration:460,easing:'ease-out'});
  pulse.onfinish=()=>ring.remove();
 },{passive:true});
})();
// The wheel has one animation clock. Drag by angle and release with inertia.
(()=>{
const nodes=all('button',wheel),beam=$('.beam'),filters=all('.filters button');
const groups=[nodes.map((_,i)=>i),[0,5,6,7],[1,2,3],[4,0],[4,5,1]];
const tau=2*Math.PI,angleDiff=a=>Math.atan2(Math.sin(a),Math.cos(a));
let positions=nodes.map((_,i)=>i*tau/nodes.length),aim=[...positions],turn=0,speed=0,selected=0;
let view=false,frame=0,last=0,radius=0,held=null,skip=false,focus=false,cursor=null;
const magnets=nodes.map(()=>[0,0]);
function run(){
 if(!frame&&view&&!paused&&!dialog.open&&!document.hidden&&!focus)frame=requestAnimationFrame(tick);
}
function draw(blend=1){
 let beamAngle,reach;
 for(let i=0;i<nodes.length;i++){
  const b=nodes[i];if(b.hidden)continue;
  positions[i]+=angleDiff(aim[i]-positions[i])*blend;
  const a=turn+positions[i];
  let x=radius*Math.sin(a),y=-radius*Math.cos(a),m=magnets[i];
  const dx=cursor?cursor.x-x:0,dy=cursor?cursor.y-y:0;
  const f=cursor&&!held ? .23*Math.max(0,1-Math.hypot(dx,dy)/112):0;
  m[0]+=(dx*f-m[0])*blend;m[1]+=(dy*f-m[1])*blend;
  x+=m[0];y+=m[1];
  b.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
  if(selected===i){beamAngle=Math.atan2(y,x);reach=Math.hypot(x,y)}
 }
 beam.style.transform='rotate('+beamAngle+'rad) scaleX('+reach/100+')';
}
function tick(t){
 frame=0;if(!view||paused||dialog.open||document.hidden||focus)return;
 const elapsed=last?Math.min(250,Math.max(0,t-last)):0;
 const dt=Math.min(66,elapsed);last=t;
 if(!held){turn=(turn+elapsed*tau/24000+dt*speed)%tau;speed*=Math.exp(-dt/420)}
 draw(1-Math.exp(-dt/97));run();
}
new ResizeObserver(()=>{radius=orbit.clientWidth*.4;draw()}).observe(orbit);
new IntersectionObserver(([e])=>{view=e.isIntersecting;last=0;run()}).observe(orbit);
document.addEventListener('motionchange',()=>{last=0;speed=0;cursor=null;if(paused)draw();run()});
nodes.forEach((b,i)=>{
 b.addEventListener('click',()=>{selected=i;draw()});
 b.addEventListener('focus',()=>{focus=b.matches(':focus-visible');run()});
 b.addEventListener('blur',()=>{focus=false;run()});
});
filters.forEach((f,k)=>f.onclick=()=>{
 filters.forEach(el=>el.setAttribute('aria-pressed',el===f));
 nodes.forEach((b,i)=>{
  const index=groups[k].indexOf(i);b.hidden=index<0;
  if(!b.hidden)aim[i]=index*tau/groups[k].length;
 });
 speed=0;
 const index=groups[k][0];selected=index;
 nodes[index].onclick();
 if(paused)draw();else run();
});
function point(e){
 const r=orbit.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2;
 return {x,y,a:Math.atan2(y,x)};
}
orbit.addEventListener('pointerdown',e=>{
 if(e.button||!e.isPrimary)return;
 const p=point(e);skip=false;speed=0;focus=false;cursor=null;
 held={...p,t:e.timeStamp,id:e.pointerId};run();
});
orbit.addEventListener('pointermove',e=>{
 const p=point(e);
 if(!held){if(e.pointerType==='mouse'&&!paused)cursor=p;return}
 if(held.id!==e.pointerId)return;
 if(!skip&&Math.hypot(p.x-held.x,p.y-held.y)<5)return;
 if(!skip){skip=true;try{orbit.setPointerCapture(e.pointerId)}catch{ /* pointer already released */ }}
 const delta=angleDiff(p.a-held.a);
 if(Math.hypot(p.x,p.y)>radius*.24){
  turn+=delta;
  speed=Math.max(-.004,Math.min(.004,delta/Math.max(10,e.timeStamp-held.t)));
 }
 held.a=p.a;held.t=e.timeStamp;draw();
});
function release(e){
 if(!held||held.id!==e.pointerId)return;
 if(e.type==='pointercancel'||e.timeStamp-held.t>90||paused)speed=0;
 held=null;run();
}
orbit.addEventListener('pointerup',release);
orbit.addEventListener('lostpointercapture',release);
orbit.addEventListener('pointercancel',release);
orbit.onpointerleave=e=>{cursor=null;if(!skip)release(e)};
orbit.addEventListener('click',e=>{if(skip&&e.detail){e.stopPropagation();skip=false}},true);
})();
