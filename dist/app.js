'use strict';
const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const root=document.documentElement,small=matchMedia('(max-width:760px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const dialog=$('#dialog'),body=$('#content'),helper=$('#assistant'),header=$('header'),hops=kometHops(helper,$('.chatK'));
let paused=reduce.matches,menuOpen=false,dismissed=false;
const paths={
 medal:'M9 14 6 22l6-3 6 3-3-8M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M9 9l2 2 4-4',
 sunset:'M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M12 3v4M2 9l3 2M22 9l-3 2',
 copy:'M8 10q0-2 2-2h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2zM15 5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2',
 train:'M5 15V6Q5 2 12 2t7 4v9q0 3-3 3H8q-3 0-3-3ZM5 11h14M5 6h14M9 14h.1M15 14h.1M9 18l-4 4M15 18l4 4M7 21h10',
 download:'M12 3v12M6 10l6 5 6-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3',
 prev:'M5 5v14M19 5 9 12l10 7Z',next:'M19 5v14M5 5l10 7-10 7Z',
 hand:'M9 12V4a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v4-2a1.6 1.6 0 0 1 3.2 0v3-1a1.6 1.6 0 0 1 3.2 0v4a7 7 0 0 1-7 7h-1c-3 0-4.8-.9-6.5-3L3 14q-1.7-3 1-3l5 4z',
 leaf:'M4 20 15 9M6 18C-1 5 13 6 21 3c0 13-4 18-15 15Z',
 flask:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',

 search:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 moon:'M21 13A9.1 9.1 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',
 chat:'M21 11.5a9 9 0 0 1-13 8L3 21l1.4-5.2a9 9 0 1 1 16.6-4.3ZM8 12h.1m3.9 0h.1m3.9 0h.1',
 code:'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4.5 21a7.5 6 0 0 1 15 0',
 pause:'M9 6v12M15 6v12', play:'M7 4l12 8-12 8Z',
 route:'M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9',
 video:'M3 5h12v14H3zM15 10l6-4v12l-6-4',
 camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 box:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 4l9 5',
 terminal:'M4 6l6 6-6 6m9 0h7',
 mail:'M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2ZM3 6l9 7 9-7',
 instagram:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5h.1',
 wa:'M21.2 11.9a9.3 9.3 0 0 1-13.7 8.2L2.4 22l1.65-5.2A9.3 9.3 0 1 1 21.2 11.9ZM8.3 7.5c-2 2 .8 7.8 6 9 1.7.4 2.6-1 2.6-2l-2.7-1.3-1.1 1.1q-2.6-.9-3.6-3.5l1-1.1L9.4 7z',
 github:'M9 21v-3c0-1 .25-1.5.75-2C5 16 3 14 3 10c0-1.5.6-2.6 1.7-3.6C4 5 4.5 3 4.5 3s1.8-.4 4.2 1.2q3.3-1 6.6 0C17.7 2.6 19.5 3 19.5 3s.5 2-.2 3.4C20.4 7.4 21 8.5 21 10c0 4-2 6-6.75 6 .5.5.75 1 .75 2v3M9 19c-5 1-4-2-6-2.5',
 case:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0m-9 0v3',
 pin:'M20 10q0 6-8 12Q4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-6 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 aperture:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M8 3l6 9M3 8h10M4 18l6-10M16 21l-6-9M21 16H11m9-10-6 10',
 chart:'M4 20v-6M10 20V9M16 20V4M22 20H2',heart:'M12 21 3 12C-2 6 7 0 12 7 17 0 26 6 21 12Z',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4',
 branch:'M6 8a2.5 2.5 0 1 0-.1 0M6 8v8m0 5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18 8a2.5 2.5 0 1 0-.1 0M18 8q0 6-10 8'
};
const icon=k=>'<svg class="svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="'+(k==='pause'?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const wa='https://wa.me/'+profile.wa+'?text='+encodeURIComponent('Hai Losta, aku baru mampir ke halaman personalmu. Salam kenal!'),mail='mailto:'+profile.email;
$('.web').href=profile.website;$('.video').href=profile.video;
$('[data-wa]').href=wa;$('[data-email]').href=mail;
all('.social').forEach(el=>el.innerHTML=[['instagram','Instagram',profile.instagram],['github','GitHub',profile.github],['mail','Email',mail],['wa','WhatsApp',wa]].filter(v=>v[2]).map(([id,label,url])=>'<a href="'+url+'" title="'+label+'" aria-label="'+label+'">'+icon(id)+'</a>').join(''));
function clock(){
 $('#time').textContent=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'}).format(new Date())+' WIB';
}
clock();setInterval(clock,30000);
function theme(){
 const light=root.dataset.theme==='light',t=light?'Light':'Dark';
 const prefix='assets/brand/01-Soft-Outline/'+t+'/LM-Soft-';
 all('.logo img').forEach(img=>img.src=prefix+'Horizontal-'+t+'.svg');
 $('link[rel=icon]').href=prefix+'Favicon-'+t+'.svg';
 $('.theme').innerHTML=icon(light?'moon':'sun');$('.theme').ariaLabel=light?'Mode gelap':'Mode terang';
 $('meta[name=theme-color]').content=light?'#f7f4ff':'#08081c';
}
theme();function swapTheme(){root.dataset.theme=root.dataset.theme==='light'?'dark':'light';theme();try{localStorage['lm:sky']=root.dataset.theme}catch{}};
$('.theme').onclick=()=>{
 if(!paused&&document.startViewTransition)document.startViewTransition(swapTheme);
 else swapTheme();
};
function menu(open){menuOpen=open;header.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'close':'menu');queue()}
$('#menu').onclick=e=>{e.stopPropagation();menu(!menuOpen)};
document.addEventListener('click',e=>{if(menuOpen&&!e.target.closest('#menu'))menu(false)});
function show(html,kind=''){
 if(menuOpen)menu(false);
 body.innerHTML=html;dialog.className=kind;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;sync();motion();
}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{const b=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()});
dialog.addEventListener('close',()=>{if(dialog.open)return;body.replaceChildren();sync();motion()});
function kometChat(){
 show(`<div class="hello">${komet('wave')}<h2 id="heading">Hai, aku Komet!</h2>
 <p>Aku kucing kecil yang menemani Losta di sini. Mau tahu apa?</p></div>
 <div class="questions">
 <details name="ask"><summary>Siapa Losta?</summary><p>Losta itu editor video dan pengembang web dari Jombang. Dia juga mengelola konten digital dan bereksperimen dengan agen AI.</p></details>
 <details name="ask"><summary>Apa yang lagi Losta pelajari?</summary><p>Dia sedang mencoba cara memakai agen AI untuk menguji kode dan merapikan pekerjaan yang berulang.</p></details>
 <details name="ask"><summary>Komet punya rahasia?</summary><p>Ketuk aku tiga kali di atas kereta. Siap-siap lihat hujan bintang!</p><a href="#home">Kembali ke kereta</a></details>
 </div>
 <a class="btn main" href="#contact">${icon('chat')}Sapa Losta</a>`);
}
$('#meet').onclick=$('.chatK').onclick=kometChat;
$('#hideBot').onclick=()=>{dismissed=true;sync()};
const chapters=[['home','Beranda'],['about','Tentang aku'],['personal','Sisi lain'],['window','Sehari bersamaku'],['journey','Perjalananku'],['stack','Meja kerja'],['playground','Eksperimen'],['notes','Tiket cerita'],['souvenir','Kartu pos'],['contact','Kontak']];
function finder(){
 const links=chapters.map(([id,label])=>[label,'#'+id]).concat([['Portofolio website',profile.website],['Portofolio video',profile.video],['WhatsApp',wa],['Instagram',profile.instagram]]);
 show('<h2 id="heading">Navigasi cepat</h2><input id="query" type="search" placeholder="Cari halaman atau tautan…" aria-label="Cari halaman atau tautan"><div class="linkList"></div>');
 const field=$('#query'),list=$('.linkList');
 const update=()=>{
  const q=field.value.trim().toLowerCase(),has=s=>s.toLowerCase().includes(q);
  list.innerHTML=links.filter(([s])=>has(s)).map(([s,l])=>'<a href="'+l+'">'+s+'</a>').join('')||'<p>Tidak ada yang cocok.</p>';
 };
 field.oninput=update;field.focus();update();
 field.onkeydown=e=>{if(e.key==='Enter')$('a,button',list)?.click()};
 body.onkeydown=e=>{
  if(!list.isConnected||!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();const nodes=[field,...all('a,button',list)],i=nodes.indexOf(document.activeElement);
  nodes[(i+nodes.length+(e.key==='ArrowDown'?1:-1))%nodes.length].focus();
 };
}
all('.find').forEach(el=>el.onclick=finder);
addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open&&$('#query'))dialog.close();else finder()}
 if(e.key==='Escape'&&menuOpen)menu(false);
});
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(dialog.open&&a.closest('dialog'))dialog.close();
 if(![profile.website,profile.video].includes(a.href)||paused||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();const warp=$('#warp');
 warp.style.setProperty('--x',(e.clientX||innerWidth/2)+'px');warp.style.setProperty('--y',(e.clientY||innerHeight/2)+'px');warp.classList.add('open');
 setTimeout(()=>{location.assign(a.href);setTimeout(()=>warp.classList.remove('open'),1100)},460);
});
const orbit=$('#orbit'),wheel=$('.wheel',orbit);
stack.forEach(([name,type,detail,k,bg,fg],i)=>{
 const b=document.createElement('button');
 b.style.setProperty('--tile',bg);b.style.color=fg;
 b.innerHTML=k==='figma'?'<span class="figma"><b></b><b></b><b></b><b></b><b></b></span>':paths[k]?icon(k):k;
 b.ariaLabel=b.title=name;
 b.onclick=()=>{
  all('button',orbit).forEach(el=>el.setAttribute('aria-pressed',el===b));
  $('#details').innerHTML='<strong>'+name+'</strong><span>'+type+'</span><p>'+detail+'</p>';
 };
 wheel.append(b);
});
$('button',orbit).click();
function point(e){
 if(e.pointerType!=='mouse'||paused)return;
 const g=$('#glow');g.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';g.style.opacity=1;
}
addEventListener('pointermove',point,{passive:true});root.onpointerleave=()=>$('#glow').style.opacity=0;
all('.magnet,.tiltcard').forEach(el=>{
 const tilt=el.classList.contains('tiltcard');
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||paused)return;
  const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  el.style.transform=tilt?'perspective(850px) rotateY('+x*14+'deg) rotateX('+(-y*14)+'deg)':'translate('+x*12+'px,'+y*10+'px)';
 });
 el.onpointerleave=()=>el.style.transform='';
});
const items=all('nav a').map(a=>[a,$(a.hash)]),timeline=$('.timeline');
let pending=false;
function sync(){
 pending=false;
 header.classList.toggle('solid',scrollY>20);
 const here=items.filter(([,s])=>(s.id==='home'||s.getBoundingClientRect().top<innerHeight*.4)).pop();
 items.forEach(p=>p===here?p[0].setAttribute('aria-current','location'):p[0].removeAttribute('aria-current'));
 const r=timeline.getBoundingClientRect(),progress=Math.max(0,Math.min(1,(innerHeight*.58-r.top)/r.height));
 if(r.bottom>0&&r.top<innerHeight){
  timeline.style.setProperty('--progress',progress);
  const stop=Math.max(0,Math.min(r.height-38,innerHeight*.58-r.top-19));
  $('.locomotive').style.transform='translateY('+stop+'px)';
  all('article',timeline).forEach(a=>a.classList.toggle('lit',a.getBoundingClientRect().top<innerHeight*.58));
 }
 const box=hops.homeRect(),home=$('#home').getBoundingClientRect().bottom>165;
 const blocked=(small.matches&&$('#souvenir').getBoundingClientRect().top<innerHeight*.95)||dismissed||menuOpen||dialog.open||$('#contact').getBoundingClientRect().top<innerHeight*.78;
 if(helper.hidden!==!!(home||blocked))helper.hidden=home||blocked;
 hops.update(box,home,blocked);
}
function queue(){if(!pending){pending=true;requestAnimationFrame(sync)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(innerWidth>1000&&menuOpen)menu(false);queue()});
window.addEventListener('pageshow',()=>{$('#warp').classList.remove('open');queue()});
function motion(){
 root.classList.toggle('paused',paused);root.classList.toggle('covered',dialog.open||document.hidden);
 $('#freeze').innerHTML=icon(paused?'play':'pause');$('#freeze').ariaLabel=paused?'Lanjutkan animasi':'Jeda animasi';
 if(paused)$('#glow').style.opacity=0;
 document.dispatchEvent(new Event('motionchange'));
}
$('#freeze').onclick=()=>{paused=!paused;hops.reset();queue();motion()};
reduce.addEventListener('change',()=>{paused=reduce.matches;motion();queue()});
document.addEventListener('visibilitychange',()=>{motion();queue()});
const reveal=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){if(!paused)e.target.classList.add('entered');reveal.unobserve(e.target)}
},{threshold:.1});
all('#planetLab,.timeline article,#stack .split').forEach(el=>reveal.observe(el));
const view=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('asleep',!e.isIntersecting)});
all('#stack,#notes,#window,#souvenir,#personal,#contact').forEach(el=>view.observe(el));
root.classList.toggle('lite',small.matches||navigator.connection?.saveData===true);
sync();motion();
