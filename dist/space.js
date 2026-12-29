// Adapted planet switcher from Spaceedu by MotionSites.ai (Free Code).
// https://motionsites.ai/design/space-planet
// Fixed-order side slots and a featured world. A local sphere replaces the three clips.
(()=>{
const PLANETS={
 earth:{tab:'Web',name:'Web Developer',icon:'code',tint:0,lede:'Aku membayangkan orang yang membuka website dari HP dengan satu tangan. Bisakah ibu jarinya menjangkau tombol yang ia cari?'},
 mars:{tab:'Video',name:'Video Editor',icon:'video',tint:1,lede:'Aku suka memperhatikan jeda di antara dua kalimat. Kadang, tambahan setengah detik saja bisa membuat akhir sebuah cerita terasa berbeda.'},
 saturn:{tab:'Agentic AI',name:'Agentic AI Builder',icon:'terminal',tint:-1,lede:'Aku merancang langkah kerja untuk agen AI, mulai dari membaca kebutuhan sampai menguji hasilnya. Aku tetap meninjau perubahan sebelum memakainya.'},
 neptune:{tab:'Admin',name:'Digital Admin',icon:'calendar',tint:-2,lede:'Aku mengatur jadwal unggahan, menyiapkan materi, dan merapikan arsip. Buatku, tandanya sederhana. Tim bisa menemukan file yang tepat tanpa harus bertanya.'},
 cosmic:{tab:'Kreatif',name:'Creative Technologist',icon:'flask',tint:0.48,lede:'Aku suka menggabungkan gambar, gerak, dan kode. Komet, misalnya, bisa mengantuk kalau kamu diam sebentar dan bangun lagi saat kamu menyapanya.'}
};
const accents=['#9dcaff','#ffaf95','#e3bdff','#92f4df','#ffb7dc'];
const ORDER=Object.keys(PLANETS);
const neighbor=(key,delta)=>ORDER[(ORDER.indexOf(key)+delta+ORDER.length)%ORDER.length];
// Cycle the title only while the introduction is visible.
const line=$('#roleLine');
let job='earth',inView=false,jobTimer;
function scheduleTitle(){
 clearTimeout(jobTimer);
 if(!inView||paused||document.hidden||dialog.open)return;
 jobTimer=setTimeout(()=>{
  job=neighbor(job,1);
  const role=PLANETS[job];
  line.style.setProperty('--roleColor',accents[ORDER.indexOf(job)]);
  line.innerHTML=icon(role.icon)+role.name;
  line.animate([{transform:'translateY(40%) rotateX(-36deg)',opacity:0},{transform:'none',opacity:1}],{duration:430,easing:'cubic-bezier(.2,.76,.3,1)'});
  scheduleTitle();
 },3200);
}
new IntersectionObserver(([e])=>{inView=e.isIntersecting;scheduleTitle()}).observe(line);
document.addEventListener('motionchange',scheduleTitle);
$('.intro a[href="#about"]').addEventListener('click',()=>show(job));
const system=$('.system'),hero=$('#planetLab'),ball=$('.ball');
const slots={l:$('.planet-l'),r:$('.planet-r')};
let featured=null,lastSwitch=0,angle=0,active=true,frame=0,time=0,then=0,lastPaint=0,grabbing=null,velocity=0;
let hue=0,goal=0,paint=null,seen=false,scroll=0,w,h,dpr,stars=[],pointer=[-500,-500],x=0,y=0,burst=[];
const ledeBox=$('.lede');
ledeBox.replaceChildren();
for(const k of ORDER){
 const label=document.createElement('span');label.textContent=PLANETS[k].lede;label.dataset.copy=k;ledeBox.append(label);
}
const pager=$('.pager');
pager.innerHTML=ORDER.map(k=>'<button data-go="'+k+'" >'+PLANETS[k].tab+'</button>').join('');
function show(next,manual=false){
 lastSwitch=time;
 if(manual)hero.classList.add('reading');
 if(!PLANETS[next]||next===featured)return;
 const first=featured===null;
 featured=next;
 const i=ORDER.indexOf(next);
 hero.dataset.world=next;
 hero.style.setProperty('--accentWorld',accents[i]);
 $('.satellites').innerHTML=[['&lt;/&gt;','{ }','CSS'],['video','film','film'],['branch','nodes','nodes'],['file','calendar','file'],['flask','aperture','heart']][i].map(k=>'<span class="'+(k==='film'||k==='nodes'?k+'Art':'')+'">'+(paths[k]?icon(k):k==='film'||k==='nodes'?'':k)+'</span>').join('');
 const rest=[neighbor(next,-1),neighbor(next,1)];
 ['l','r'].forEach((side,i)=>{
  const key=rest[i],btn=slots[side];
  btn.dataset.planet=key;
  btn.setAttribute('aria-label','Tampilkan '+PLANETS[key].name);
  btn.title=PLANETS[key].name;
 });
 const title=$('#role'),lede=$('[data-copy='+next+']');
 title.textContent=PLANETS[next].name;
 all('[data-copy]').forEach(el=>el===lede?el.removeAttribute('aria-hidden'):el.setAttribute('aria-hidden','true'));
 all('[data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===next));
 goal=PLANETS[next].tint;
 if(!paint)ball.style.filter='hue-rotate('+goal*48+'deg)';
 if(!first&&!paused){
  for(const el of [title,lede])el.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
  $('.floating').animate([{scale:'1'},{scale:'.93',offset:.38},{scale:'1'}],{duration:670,easing:'ease-out'});
  velocity=.002;
 }
 if(paused){hue=goal;paint?.(angle,hue)}
}
Object.values(slots).forEach(btn=>btn.onclick=()=>show(btn.dataset.planet,true));
all('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go,true));
const next=(d=1,hand=true)=>show(neighbor(featured,d),hand);
show('earth');
// Planet rings in two passes, cut by the same equator as the sphere.
let seed=123;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let band='';
for(let j=0;j<105;j++){
 const r=292+j*1.74;
 if(j>44&&j<50||j>88&&j<98)continue;
 const b=rand();band+='<ellipse rx="'+r+'" ry="'+(r*.245)+'" stroke="'+(b>.74?'#fff4ef':j<47?'#b390ff':'#e9c8ff')+'" opacity="'+((j<9?.17:j<25?.38:j<45?.78:j<76?.58:.18)*(.45+b*.55))+'" stroke-width="'+(1+rand()*1.7)+'"/>';
}
for(const r of [266,274,347,371,381,435,483,502])band+='<ellipse rx="'+r+'" ry="'+r*.245+'" stroke="#f6dfff" stroke-width="'+(r===381?3:1.15)+'" opacity=".8"/>';
for(let i=0;i<270;i++){
 const t=rand()*2*Math.PI,r=454+rand()*52;
 band+='<circle cx="'+Math.cos(t)*r+'" cy="'+Math.sin(t)*r*.245+'" r="'+(rand()*1.85+.35)+'" fill="white" opacity="'+rand()+'"/>';
}
const svg='<svg viewBox="-510 -250 1020 500" fill="none" aria-hidden="true">'+band+'</svg>';
// Rasterize the static rings once instead of redrawing vector paths during scroll.
for(const layer of all('.rings'))layer.style.background='center / contain no-repeat url("data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))+'")';
// Software sphere for browsers without WebGL. Cache the mapping and light
// once, then sample a moving longitude from a power-of-two surface.
function software(cv){
 const g=cv.getContext('2d',{alpha:false});if(!g)return;
 const src=new Image();
 src.onload=()=>{
  const tex=document.createElement('canvas');tex.width=1024;tex.height=512;
  const grid=tex.getContext('2d');grid.drawImage(src,0,0,1024,512);
  const map=grid.getImageData(0,0,1024,512).data;
  const size=small.matches?284:448;
  cv.width=cv.height=size;
  const out=g.createImageData(size,size),rgb=out.data,n=size*size;
  const u=new Uint16Array(n),v=new Uint32Array(n),brightness=new Float32Array(n),glow=new Float32Array(n);
  for(let i=0;i<n;i++){
   const px=(i%size+.5)/size*2-1,py=1-((i/size|0)+.5)/size*2;
   const pz=Math.sqrt(Math.max(0,1-px*px-py*py));
   u[i]=512+Math.atan2(px,.24*py+.97*pz)*163;
   v[i]=Math.min(511,256-Math.asin(py*.97-pz*.24)*162.97)<<10;
   const light=-px*.81+py*.57+pz*.34;
   brightness[i]=.12+.91*Math.max(0,Math.min(1,(light+.35)*.87));
   glow[i]=(1-pz)**3*(42+112*Math.max(0,light));
   rgb[4*i+3]=255;
  }
  let lastOffset=-1,prev=0;
  paint=(turn,tint)=>{
   const offset=Math.floor(turn*1024);
   if(prev!==tint){prev=tint;ball.style.filter='hue-rotate('+tint*50+'deg)'}
   if(offset===lastOffset)return;lastOffset=offset;
   for(let i=0,k=0;i<n;i++,k+=4){
    const address=(v[i]+((u[i]+offset)&1023))<<2;
    const f=brightness[i],rim=glow[i];
    rgb[k]=map[address]*f+9+rim;
    rgb[k+1]=map[address+1]*f+1+rim;
    rgb[k+2]=map[address+2]*f+22+rim;
   }
   g.putImageData(out,0,0);
  };
  ball.classList.add('active');paint(angle,hue);
 };
 src.src='assets/marble.webp';
}

function engine(){
 const cv=$('#sphere'),g=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:true});
 if(!g)return software(cv);
 const prog=g.createProgram();
 function part(type,code){
  const s=g.createShader(type);g.shaderSource(s,code);g.compileShader(s);
  if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));
  g.attachShader(prog,s);
 }
 part(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p;gl_Position=vec4(p,0.,1.);}');
 part(g.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;
 uniform sampler2D tex;
 uniform float spin;
 uniform float tint;
 void main(){
  float rr=dot(uv,uv); if(rr>1.)discard;
  float z=sqrt(1.-rr);
  vec3 n=vec3(uv,z);
  float yy=.969*uv.y-.247*z;
  vec2 pos=vec2(fract(.5+atan(uv.x,.247*uv.y+.969*z)/6.283+spin),.5-asin(clamp(yy,-1.,1.))/3.14159);
  float val=texture2D(tex,pos).r;
  vec3 rock=mix(vec3(.27,.13,.65),vec3(1.,.77,1.),smoothstep(.32,1.,val));
  rock=mix(rock,vec3(.48+.59*val,.17+.60*val,.66+.22*val),max(0.,tint));
  rock=mix(rock,vec3(.17+.48*val,.33+.54*val,.74+.30*val),clamp(-tint,0.,1.));
  rock=mix(rock,vec3(.10+.46*val,.44+.56*val,.57+.37*val),clamp(-tint-1.,0.,1.));
  float l=dot(n,normalize(vec3(-.78,.61,.18)));
  vec3 base=vec3(.042,.025,.16)+vec3(.072,.025,.16)*val;
  vec3 col=mix(base,rock,.048+.95*smoothstep(-.32,.94,l));
  col*=1.-.24*smoothstep(-.05,-.02,yy)*(1.-smoothstep(.034,.12,yy))*smoothstep(0.,.75,uv.x);
  col+=vec3(.20,.11,.35)*max(0.,-uv.y)*pow(1.-z,1.7);
  col+=vec3(.48,.42,.85)*pow(1.-z,3.)*(.24+.90*max(l,0.));
  col+=vec3(.21,.17,.26)*pow(max(0.,l),3.);
  gl_FragColor=vec4(col,1.);
 }`);
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))return;g.useProgram(prog);
 const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const attr=g.getAttribLocation(prog,'p');g.enableVertexAttribArray(attr);g.vertexAttribPointer(attr,2,g.FLOAT,false,0,0);
 const a=g.getUniformLocation(prog,'spin'),b=g.getUniformLocation(prog,'tint');
 const texture=g.createTexture(),image=new Image();
 image.onload=()=>{
  g.bindTexture(g.TEXTURE_2D,texture);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,image);
  for(const p of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  cv.width=cv.height=Math.min(small.matches?450:760,Math.ceil(ball.offsetWidth*1.75));g.viewport(0,0,cv.width,cv.height);
  paint=(a0,b0)=>{g.uniform1f(a,a0);g.uniform1f(b,b0);g.drawArrays(g.TRIANGLES,0,3)};
  ball.classList.add('active');ball.style.filter='';paint(angle,hue);
 };
 image.src='assets/marble.webp';
 cv.addEventListener('webglcontextlost',()=>{paint=null;ball.classList.remove('active');cv.hidden=true});
}
let initiated=false;
ball.onpointerdown=e=>{
 if(!e.isPrimary||e.button)return;
 grabbing={x:e.clientX,start:e.clientX,dist:0};ball.setPointerCapture(e.pointerId);velocity=0;
};
ball.onpointermove=e=>{
 if(!grabbing)return;
 const delta=e.clientX-grabbing.x;grabbing.x=e.clientX;grabbing.dist+=Math.abs(delta);velocity=-delta/ball.offsetWidth*.052;
 angle+=velocity*12;paint?.(angle,hue);if(!paint){ball.style.animation='none';ball.style.backgroundPosition='0 0,'+(angle*300)+'% 0';}
};
let block=false;
ball.onpointerup=ball.onpointercancel=e=>{
 block=grabbing?.dist>5;
 if(e.type==='pointerup'&&grabbing&&Math.abs(e.clientX-grabbing.start)>28)next(e.clientX<grabbing.start?1:-1);
 grabbing=null;lastSwitch=time;setTimeout(()=>block=false,350);
};
ball.onclick=e=>{if(!block||!e.detail)next()};
ball.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();next(e.key==='ArrowLeft'?-1:1)}};
const mobile=()=>small.matches;
hero.addEventListener('pointermove',e=>{
 const b=hero.getBoundingClientRect();pointer=[e.clientX-b.left,e.clientY-b.top];w=b.width;h=b.height;
});
hero.addEventListener('pointerleave',()=>pointer=[-500,-500]);
function loop(stamp){
 frame=0;if(!active||paused)return;
 let dt=Math.min(48,stamp-then);then=stamp;time+=dt;
 if(!grabbing){angle+=dt*(.000026+velocity);velocity*=Math.exp(-dt*.0045)}
 hue=Math.abs(goal-hue)<.005?goal:hue+(goal-hue)*Math.min(1,dt*.004);
 if(time-lastSwitch>8500&&!grabbing&&!hero.querySelector(':focus-visible')&&!hero.matches('.reading'))next(1,false);
 if(stamp-lastPaint>(mobile()?41:32)){
  lastPaint=stamp;paint?.(angle,hue);
 }
 const mx=pointer[0]===-500?0:pointer[0]/w-.5,my=pointer[1]===-500?0:pointer[1]/h-.5;
 const ax=mx-x,ay=my-y;
 if(Math.abs(ax)+Math.abs(ay)>.001||false){
  x+=ax*.115;y+=ay*.115;
  system.style.transform='translate3d('+x*22+'px,'+(y*20)+'px,0)';
  $('.tilt').style.rotate=x*9+'deg';
 }
 frame=requestAnimationFrame(loop);
}
function syncSpace(){
 active=seen&&!document.hidden&&!$('#dialog').open;
 hero.classList.toggle('asleep',!active);
 if(active&&!initiated&&location.protocol!=='file:'){initiated=true;try{engine()}catch{}}
 if(active&&!paused&&!frame){then=performance.now();frame=requestAnimationFrame(loop)}
}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen){hero.classList.remove('reading');lastSwitch=time}syncSpace()}).observe(hero);
document.addEventListener('visibilitychange',syncSpace);document.addEventListener('motionchange',syncSpace);
syncSpace();
})();
