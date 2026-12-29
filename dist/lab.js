// All experiments run in this tab. No prompts are submitted to outside services.
(()=>{
const el=s=>$(s,body);
async function copy(text){
 let done=false;
 try{await navigator.clipboard.writeText(text);done=true}catch{
  const t=el('#result');t.focus();t.select();
  if(t.value===text)try{done=document.execCommand('copy')}catch{}
 }
 if(el('#feedback'))el('#feedback').textContent=done?'Berhasil disalin.':'Pilih teks di atas dan salin secara manual.';
}
function render(name,contents,btn){
 show('<h2 id="heading">'+name+'</h2>'+contents+'<label>Hasil<textarea readonly id="result" rows="4"></textarea></label><button class="btn main" id="copy">'+btn+'</button><div id="feedback" role="status"></div>');
 el('#copy').onclick=()=>copy(el('#result').value);
}
function result(text){el('#result').value=text;el('#feedback').textContent=''}
function palette(){
 render('Palet warna','<p>Pilih warna utama. Ketuk salah satu warna untuk menyalin kode HEX.</p><div class="landscapeArt" aria-hidden="true"><i></i></div><label>Warna utama<input id="picker" type="color" value="#915bff"></label><div class="swatches"></div>','Salin CSS');
 const input=el('#picker'),row=el('.swatches');
 function redraw(){
  const rgb=input.value.slice(1).match(/../g).map(s=>parseInt(s,16));
  const values=[.82,.45,0,-.29,-.62].map(f=>rgb.map(v=>Math.round(v+(f>0?255-v:v)*f)));
  const hex=values.map(c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''));
  hex.forEach((color,i)=>el('.landscapeArt').style.setProperty('--c'+i,color));
  row.innerHTML=hex.map((s,i)=>'<button style="--col:'+s+';color:'+([.299,.587,.114].reduce((a,v,j)=>a+v*values[i][j],0)>146?'#101024':'#fff')+'">'+s+'</button>').join('');
  result(':root {\n'+hex.map((s,i)=>'  --brand-'+(i+1)*100+': '+s+';').join('\n')+'\n}');
 }
 row.onclick=e=>{if(e.target.closest('button'))copy(e.target.textContent)};
 input.oninput=redraw;redraw();
}
function motionLab(){
 render('Studio animasi','<div class="live"><strong></strong></div><label>Teks pratinjau<input id="words" value="Losta Masta" maxlength="24"></label><div class="choices"><button>Apung</button><button>Denyut</button><button>Ayun</button><button>Smooth</button><button>Elastic</button><button>Spring</button><button>Bounce</button><button>Magnetic</button></div><label>Durasi <output></output><input type="range" min="0.6" step="0.1" max="5" value="2.5"></label>','Salin CSS animasi');
 el('#copy').insertAdjacentHTML('afterend','<button id="export" class="btn glass">Unduh komponen HTML</button>');
 const sample=el('.live strong'),range=el('[type=range]'),words=el('#words'),options=all('.choices button',body);
 let selected=0,anim;
 function draw(){
  const dur=Number(range.value),tr=[
   ['translateY(-12px)'],['scale(1.12)'],['rotate(-7deg)'],['translateX(26px)','translateX(-26px)'],
   ['scaleX(1.22) scaleY(.76)','scaleX(.87) scaleY(1.1)','scaleX(1.08)','scaleX(.97)'],
   ['translateY(-27px)','translateY(8px)','translateY(-8px)','translateY(3px)'],
   ['translateY(-26px)','translateY(0)','translateY(-14px)','translateY(0)','translateY(-5px)'],
   ['translate(18px,-12px)','translate(-18px,12px)']
  ][selected];
  const frames=['none',...tr,'none'].map(transform=>({transform}));
  el('output').textContent=dur.toFixed(1)+' detik';
  sample.textContent=words.value||'Losta Masta';
  anim?.cancel();
  anim=sample.animate(frames,{duration:dur*1000,easing:'ease-in-out',iterations:Infinity});
  if(paused){anim.currentTime=dur*500;anim.pause()}
  options.forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
  result('.motion { display:inline-block; animation: lm-motion '+dur+'s ease-in-out infinite; }\n@keyframes lm-motion { '+tr.map((v,i)=>Math.round(100*(i+1)/(tr.length+1))+'% {transform:'+v+'}').join(' ')+' }\n@media(prefers-reduced-motion:reduce){ .motion { animation:none } }');
 }
 el('.live').onpointermove=e=>{
  if(selected!==7||paused)return;
  const r=el('.live').getBoundingClientRect();
  sample.style.translate=((e.clientX-r.left-r.width/2)*.38)+'px '+((e.clientY-r.top-r.height/2)*.4)+'px';
 };
 el('.live').onpointerleave=()=>sample.style.translate='';
 el('#export').onclick=()=>{
  const code='<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Motion · Losta Masta</title><!-- Contoh komponen terbuka · Losta Masta --><style>body{display:grid;place-items:center;min-height:100svh;margin:0;background:#15152c;color:#e1ceff;font:700 2rem system-ui;text-align:center;overflow-wrap:anywhere}'+el('#result').value+'</style><strong class="motion">'+sample.innerHTML+'</strong></html>';
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([code],{type:'text/html'}));link.download='motion-losta-masta.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
 };
 options.forEach((b,i)=>b.onclick=()=>{selected=i;draw()});range.oninput=words.oninput=draw;draw();
}
function prompts(){
 render('Peracik prompt AI','<p>Susun arahan visual, lalu salin ke alat AI pilihanmu.</p><label>Objek utama<input id="subject" value="Kucing penjelajah antariksa" maxlength="150"></label><label>Suasana<input id="mood" value="Malam ungu, tenang dan magis" maxlength="120"></label><div class="choices"><button>Ilustrasi</button><button>Foto</button><button>3D</button></div><div class="choices ratio"><button>16:9</button><button>9:16</button><button>1:1</button></div>','Salin prompt');
 const groups=all('.choices',body),options=[0,0];
 function draw(){
  groups.forEach((group,k)=>all('button',group).forEach((b,i)=>b.setAttribute('aria-pressed',i===options[k])));
  const format=['16:9, objek di kanan dan ruang kosong di kiri','9:16, ruang aman atas dan bawah','1:1, komposisi terpusat'][options[1]];
  const style=['Ilustrasi digital dengan sapuan halus dan siluet jelas','Foto editorial, lensa 50 mm, latar dengan kedalaman alami','Render 3D dengan material bertekstur dan cahaya tepi halus'][options[0]];
  result([style+'.','Subjek utama — '+(el('#subject').value.trim()||'objek pilihan')+'.','Suasana — '+(el('#mood').value.trim()||'natural')+'.','Format '+format+'.','Pisahkan subjek dari latar dengan pencahayaan terarah. Tanpa teks, logo, atau watermark.'].join(' '));
 }
 groups.forEach((g,k)=>all('button',g).forEach((b,i)=>b.onclick=()=>{options[k]=i;draw()}));
 all('input',body).forEach(b=>b.oninput=draw);draw();
}
function agent(){
 const flows=[
  ['Cek website','Buka halaman di layar kecil.','Cari tombol utama dan periksa batas layar.','Bandingkan lebar halaman dengan layar 360 piksel.','Tandai elemen yang keluar dari layar.','Contoh laporan · Tombol kontak perlu dipersempit.'],
  ['Rapikan konten','Kelompokkan materi minggu ini.','Pisahkan gambar, video, dan naskah.','Urutkan nama file berdasarkan tanggal.','Tandai naskah yang belum punya visual.','Contoh laporan · Dua unggahan menunggu ilustrasi.']
 ];
 const steps=['Input','Plan','Action','Review','Result'];
 show('<span class="eyebrow">Simulasi lokal</span><h2 id="heading">Cara kerja agen AI</h2><p>Pilih contoh tugas. Ketuk satu langkah untuk memeriksa prosesnya.</p><div class="choices task">'+flows.map(f=>'<button>'+f[0]+'</button>').join('')+'</div><div class="pipeline">'+steps.map((s,i)=>'<button>'+icon(['file','calendar','terminal','search','book'][i])+s+'</button>').join('')+'</div><p class="explain"></p><button class="btn main repeat">Ulangi simulasi</button>');
 const pane=el('.pipeline'),tasks=all('.task button',body),buttons=all('button',pane);
 let timer,track=0;
 function go(i,auto=true){
  clearTimeout(timer);
  if(!pane.isConnected||!dialog.open)return;
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.classList.toggle('past',j<i)});
  tasks.forEach((b,j)=>b.setAttribute('aria-pressed',track===j));
  el('.explain').textContent=flows[track][i+1];
  if(auto&&!paused&&i<4)timer=setTimeout(()=>go(i+1),1700);
 }
 buttons.forEach((b,i)=>b.onclick=()=>go(i,false));
 tasks.forEach((b,i)=>b.onclick=()=>{track=i;go(0)});
 el('.repeat').onclick=()=>go(0);
 dialog.addEventListener('close',()=>clearTimeout(timer),{once:true});go(0);
}
all('[data-lab]').forEach(b=>b.onclick=({paint:palette,motion:motionLab,prompt:prompts,agent})[b.dataset.lab]);
})();
