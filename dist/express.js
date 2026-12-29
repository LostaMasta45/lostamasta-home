(()=>{
const view=$('.panorama'),deck=$('.tickets'),pass=$('#ticket'),card=$('#postcard'),save=$('#save'),input=$('#recipient');
const notes=[
 ['Fokus','Sisakan yang penting.','Kalau satu kalimat sudah cukup, aku ingin berani menghapus paragrafnya.','#dfceff','05'],
 ['Ritme','Beri ruang untuk jeda.','Sebelum memotong bagian yang hening, aku ingin tahu rasanya kalau jeda itu tetap ada.','#ffcca5','09'],
 ['Empati','Lihat dari sisi lain.','Saat sebuah tombol terasa jelas bagiku, aku ingin tahu apakah orang baru juga bisa menemukannya.','#afe7d7','10']
];
const hours=[
 ['Pagi yang segar untuk memulai sesuatu.',['#6DAFE5','#FFCFA8','#709DA6','#457D88','#102E42']],
 ['Senja yang hangat untuk mengenang sesuatu.',['#594289','#D57799','#FFAF76','#673E76','#170F30']],
 ['Malam yang tenang untuk menyusun ide.',['#111139','#3F3E99','#C384DC','#534995','#0C0923']]
];
// Two copies per band, translated by half of their combined width.
let seed=14;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function landscape(){
 function layer(cls,content){
  const id=cls+'-view';
  $('.'+cls).innerHTML='<svg viewBox="0 0 2400 480" preserveAspectRatio="none"><g id="'+id+'">'+content+'</g><use href="#'+id+'" x="1200"/></svg>';
 }
 function ridge(y,amp,pts){
  let path='M0 480';
  for(let i=0;i<=240;i++){
   const x=i*5,a=2*Math.PI*x/1200,peak=pts.reduce((m,[c,w,h])=>Math.max(m,h*Math.pow(Math.max(0,1-Math.abs(x-c)/w),1.5)),0);
   const level=y-peak+amp*(Math.sin(a*2)+.4*Math.sin(a*5)+.15*Math.sin(a*13)+.075*Math.sin(a*23))+(i%240?random()*5:0);
   path+='L'+x+' '+Math.round(level);
  }
  return '<path d="'+path+'V480Z"/>';
 }
 layer('distant',ridge(305,23,[[310,310,159],[540,160,55],[1020,180,87]]));
 layer('ridges',ridge(340,37,[[712,198,64],[228,194,38]])+ridge(374,20,[]));
 function pines(y,count,height){
  let str='<path d="M0 '+y+'h1200V480H0Z"/><path d="';
  for(let i=0;i<count;i++){
   const x=Math.round((i+.5)*1200/count),h=Math.round(height*(.18+random()*.72+.1*Math.cos(x/54))),w=Math.ceil(h*.17);
   str+='M'+x+' '+(y-h)+'l'+w+' '+(h+5)+'h-'+(w*2)+'Z';
  }
  return str+'"/>';
 }
 layer('trees',pines(402,170,72)+pines(437,60,126));
 layer('closeup',pines(484,110,81));
 layer('wires','<path d="M195 120h10l3 360h-16zM172 138h56v6h-56zM180 125h4v15h-4zM216 125h4v15h-4z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M-1000 130q600 120 1200 0M200 130q600 120 1200 0 M-1000 155q600 137 1200 0M200 155q600 137 1200 0"/>');
 const lights=Array.from({length:85},()=>'<circle cx="'+Math.round(random()*1200)+'" cy="'+Math.round(random()*318)+'" r="'+(.55+random()*1.2)+'"/>').join('');
 $('.scene-stars').innerHTML='<svg viewBox="0 0 1200 480" style="color:#fff" preserveAspectRatio="xMidYMin slice">'+lights+'</svg>';
}
const day=[
 ['06.00','Mencatat ide pertama',0,'09-180'],
 ['09.00','Mencoba tampilan web di HP',0,'12-240'],
 ['13.00','Menata jadwal konten',0,'05-180'],
 ['16.00','Mencari ritme potongan video',1,'10-180'],
 ['20.00','Menguji alur kerja agen AI',2,'12-240'],
 ['23.00','Menyimpan ide untuk besok',2,'08-400']
];
const slider=$('#dayRange');
function setTime(i){
 const [time,caption,tone,pose]=day[i];
 slider.value=i;
 slider.setAttribute('aria-valuetext',time+' WIB · '+caption);
 view.dataset.step=i;
 $('.daycard time').textContent=time+' WIB';
 $('.daycard strong').textContent=caption;
 $('.daycard img').src='assets/komet/k'+pose+'.webp';
 if(!paused&&view.classList.contains('opening'))$('.daycard img').animate([{transform:'translateY(8px) rotate(-6deg)'},{transform:'none'}],{duration:380});
 daylight(tone);
}
slider.oninput=()=>{view.dataset.fixed='true';setTime(+slider.value)};
let hour=1,selected=0,choice=0,pinned=false,lightCard=false,editLight=false;
let ready=false,copyTimer;
function daylight(n){
 hour=n;view.dataset.hour=n;
 all('button[data-hour]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hour===n));
 $('#feeling').textContent=hours[n][0];
 $('.hueset').innerHTML=hours[n][1].map(color=>'<b style="background:'+color+'"></b>').join('');
}
all('button[data-hour]').forEach(b=>b.onclick=()=>{view.dataset.fixed='true';setTime([0,3,4][+b.dataset.hour])});
$('#copySky').onclick=async()=>{
 view.dataset.fixed='true';const hex=hours[hour][1].join(', ');
 try{
  await navigator.clipboard.writeText(hex);
  $('#copyLabel').textContent='Tersalin';
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copyLabel').textContent='Salin warna',1900);
 }catch{
  show('<h2 id="heading">Warna perjalanan</h2><p>Pilih dan salin lima kode HEX ini.</p><textarea rows="3" aria-label="Kode warna" readonly></textarea>');
  $('textarea',body).value=hex;$('textarea',body).select();
 }
};
function choose(n){
 choice=n;pinned=true;
 all('[data-gift]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.gift===n));
 if(ready)drawCard();
}
let flight;
function turn(n,direction=1,manual=false){
 if(manual){deck.dataset.fixed='true';choose(n)}
 if(selected===n&&$('#thought').textContent)return;
 selected=n;
 const [name,title,copy,color,pose]=notes[n];
 deck.style.setProperty('--paper',color);
 deck.style.setProperty('--second',notes[(n+1)%3][3]);
 deck.style.setProperty('--third',notes[(n+2)%3][3]);
 $('#ticketTopic').textContent=name;$('#thought').textContent=title;$('#reflection').textContent=copy;
 $('.pass-mark img').src='assets/komet/k'+pose+'-180.webp';
 pass.setAttribute('aria-label',name+'. '+title+' '+copy+' Ketuk untuk catatan berikutnya.');
 all('[data-note]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.note===n));
 if(direction&&!paused){
  flight?.cancel();
  flight=pass.animate([{transform:'translate3d('+(direction*12)+'%,-5%,-80px) rotateY('+(-direction*28)+'deg) rotateZ('+(10*direction)+'deg)',opacity:.55},{transform:'translate3d(0,0,0) rotate(-1deg)',opacity:1}],{duration:580,easing:'cubic-bezier(.16,.85,.28,1)'});
 }
}
all('[data-note]').forEach(b=>b.onclick=()=>turn(+b.dataset.note,selected>+b.dataset.note?-1:1,true));
all('[data-gift]').forEach(b=>b.onclick=()=>choose(+b.dataset.gift));
let start=null,swiped=false;
pass.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 start=e.clientX;swiped=false;pass.setPointerCapture(e.pointerId);pass.style.transition='none';flight?.cancel();
};
pass.onpointermove=e=>{
 if(start===null||paused)return;
 const x=Math.max(-90,Math.min(90,e.clientX-start));
 pass.style.transform='translateX('+x+'px) rotate('+x*.09+'deg) rotateY('+(-x*.16)+'deg)';
};
pass.onpointercancel=pass.onpointerup=e=>{
 if(start===null)return;
 const dx=e.clientX-start;
 start=null;pass.style.transition='';pass.style.transform='';
 if(e.type==='pointerup'&&Math.abs(dx)>28){swiped=true;turn((selected+(dx<0?1:2))%3,dx<0?1:-1,true)}
};
pass.onclick=e=>{if(!swiped||!e.detail)turn((selected+1)%3,1,true);swiped=false};
pass.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();const d=e.key==='ArrowRight'?1:-1;turn((selected+3+d)%3,d,true);
};
function cycle(target,ms,next){
 let onscreen=false,timer;
 function reset(){
  clearTimeout(timer);
  if(!onscreen||document.hidden||dialog.open||paused||target.dataset.fixed)return;
  timer=setTimeout(()=>{
   if(!target.dataset.fixed&&!target.matches(':focus-within')&&start===null)next();
   reset();
  },ms);
 }
 new IntersectionObserver(([e])=>{
  onscreen=e.isIntersecting&&e.intersectionRatio>=.25;
  if(e.isIntersecting&&target===view&&!view.classList.contains('opening')){
   landscape();view.classList.add('opening');
  }
  reset();
 },{threshold:[0,.05,.25]}).observe(target);
 document.addEventListener('motionchange',reset);
}
setTime(0);turn(0,0);
cycle(view,5100,()=>setTime((+slider.value+1)%day.length));
cycle(deck,9400,()=>turn((selected+1)%3,1));
// Local postcard. Discard stale images if the name, message or sky changes.
const images=new Map(),opener=$('#openCard');
let refresh=0,revision=0,fileURL,debounce;
function asset(src){
 if(!images.has(src)||images.get(src).complete&&!images.get(src).naturalWidth){const img=new Image();img.src=src;images.set(src,img)}
 return images.get(src);
}
function skyImage(){return asset('assets/train'+(lightCard?'-day':'')+'.webp')}
function disable(){
 ++revision;clearTimeout(debounce);opener.disabled=true;
 save.removeAttribute('href');save.setAttribute('aria-disabled','true');
}
function updateFile(){
 disable();
 const current=revision;
 debounce=setTimeout(()=>{
  try{
   card.toBlob(file=>{
    if(current!==revision)return;
    if(!file){$('#downloadStatus').textContent='Gagal membuat PNG. Coba lagi.';return}
    if(fileURL)URL.revokeObjectURL(fileURL);
    fileURL=URL.createObjectURL(file);
    save.href=fileURL;save.setAttribute('aria-disabled','false');opener.disabled=false;
   },'image/png');
  }catch{
   $('#downloadStatus').textContent='Gunakan server lokal atau hosting untuk mengunduh kartu.';
  }
 },130);
}
function drawCard(){
 const ctx=card.getContext('2d'),img=skyImage(),cat=asset('assets/komet/k08-400.webp');
 ctx.fillStyle='#fff6e5';ctx.fillRect(0,0,1500,1000);
 ctx.drawImage(img,36,36,1428,795);
 const who=input.value.trim()||'Teman perjalanan';
 ctx.fillStyle=lightCard?'#2d1a56':'#faf1ff';
 ctx.font='700 36px Jakarta,sans-serif';ctx.fillText('UNTUK',108,183);
 ctx.font='800 76px Jakarta,sans-serif';ctx.fillText(who,104,283,930);
 ctx.font='700 54px Jakarta,sans-serif';
 const line=notes[choice][1].split(' ');const last=line.pop();
 ctx.fillText(line.join(' '),110,488);ctx.fillText(last,110,556);
 ctx.fillStyle='#261541';ctx.font='700 42px Jakarta,sans-serif';ctx.fillText('Salam dari Jombang,',92,932);
 ctx.font='800 42px Jakarta,sans-serif';ctx.fillText('Losta Masta',549,932);
 ctx.save();ctx.translate(1300,811);ctx.rotate(.15);
 ctx.fillStyle='#faedd7';ctx.strokeStyle='#faedd7';ctx.lineWidth=19;ctx.setLineDash([12,9]);ctx.fillRect(-118,-116,236,232);ctx.strokeRect(-118,-116,236,232);
 ctx.fillStyle=notes[choice][3];ctx.fillRect(-109,-107,218,214);ctx.drawImage(cat,-106,-106,212,212);ctx.restore();
 card.ariaLabel='Untuk '+who+'. '+notes[choice][1]+' Salam dari Jombang, Losta Masta.';
 updateFile();
}
async function prepare(retry=true){
 const request=++refresh;
 ready=false;disable();
 try{
  await Promise.all([document.fonts.ready,skyImage().decode(),asset('assets/komet/k08-400.webp').decode()]);
  if(request!==refresh)return;
  ready=true;drawCard();
  $('#downloadStatus').textContent='Nama hanya diproses di perangkatmu.';
 }catch{
  if(request!==refresh)return;
  if(retry){images.delete(skyImage().getAttribute('src'));return prepare(false)}
  $('#downloadStatus').textContent='Gambar belum termuat. Coba ganti suasana kartu.';
 }
}
function switchLight(day){
 lightCard=day;
 const b=$('#changeLight');b.innerHTML=icon(day?'moon':'sun');
 b.ariaLabel=b.title=day?'Pakai suasana malam':'Pakai suasana pagi';
 prepare();
}
input.oninput=()=>{if(ready)drawCard()};
$('#changeLight').onclick=()=>{editLight=true;switchLight(!lightCard)};
const prefetch=new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)return;
 prefetch.disconnect();
 if(!pinned)choose(selected);
 switchLight(editLight?lightCard:root.dataset.theme==='light');
},{rootMargin:'400px'});
prefetch.observe(card);
new MutationObserver(()=>{
 if(refresh&&!editLight&&lightCard!==(root.dataset.theme==='light'))switchLight(root.dataset.theme==='light');
}).observe(root,{attributes:true,attributeFilter:['data-theme']});
save.onclick=()=>{$('#downloadStatus').textContent='Unduhan belum muncul? Pilih Buka gambar untuk menyimpan langsung.'};
opener.onclick=()=>{
 if(!fileURL)return;
 show('<h2 id="heading">Kartu posmu</h2><p>Tekan lama atau klik kanan pada gambar untuk menyimpannya.</p><img alt="" id="fullCard"><a class="btn main" download="Kartu-Pos-Losta-Masta.png">Simpan PNG</a>','postcardDialog');
 $('#fullCard').src=fileURL;$('#fullCard').alt=card.ariaLabel;$('a',body).href=fileURL;
};
})();
