// Match the animated drawing or lightweight preview to the original pose ID.
(()=>{
 const path='assets/komet/';
 const poses={fly:['07',768,432],chat:['11',216,144],ask:['09',180,180],sit:['05',180,180],
  win:['10',180,180],work:['12',240,240],wave:['08',400,400]};
  // Match the eye contours of pose 07 in the same coordinates as the blink layer.
 // Only the pupils translate. Clip them to the two original eye shapes.
 const gaze='<g class="km-gaze">'+
  '<defs><clipPath id="km-eyes"><path d="M97 167C114 171 133 191 138 216Q135 229 120 236C97 242 78 197 97 167Z M168 224C175 198 221 170 265 180C265 213 233 253 201 250Q172 247 168 224Z"/></clipPath></defs>'+
  '<g clip-path="url(#km-eyes)" fill="#371046"><path fill="#fcf0dd" d="M80 162h188v93H80z"/>'+
  '<g class="km-pupil"><ellipse cx="115" cy="207" rx="12" ry="27" transform="rotate(12 115 207)"/><ellipse cx="118" cy="195" rx="4.6" ry="8.6" fill="#fff" transform="rotate(15 118 195)"/></g>'+
  '<g class="km-pupil"><ellipse cx="203" cy="216" rx="17" ry="31" transform="rotate(18 203 216)"/><ellipse cx="201" cy="202" rx="5.5" ry="10" fill="#fff" transform="rotate(26 201 202)"/></g></g></g>';
 const lids='<g class="km-lids">'+
  '<path fill="#371046" d="M95 162Q133 171 143 215Q141 249 107 238Q75 218 95 162 M163 227Q177 170 271 174Q256 253 202 253Q166 252 163 227"/>'+
  '<path stroke="#fff2dc" stroke-width="6" stroke-linecap="round" fill="none" d="M96 209Q113 188 134 218 M181 224Q211 194 244 217"/></g>';
 function draw(pose){
  const [id,w,h]=poses[pose];
  const hero=pose==='fly';
  const content=hero?KometRig.fly(gaze+lids):pose==='chat'||pose==='wave'?KometRig.hello(pose==='chat'):
   '<img alt="" draggable="false" decoding="async" width="'+w+'" height="'+h+'" src="'+path+'k'+id+'-'+w+'.webp">';
  const art='<b class="komet km-'+pose+'-pose" data-pose="'+id+'" aria-hidden="true"><b class="km-air">'+content+'</b></b>';
  return hero?'<b class="km-steer">'+art+'</b>':art;
 }
 globalThis.komet=draw;
 if(typeof document!=='undefined')document.querySelectorAll('[data-komet]').forEach(el=>{
  el.insertAdjacentHTML('afterbegin',draw(el.dataset.komet));
 });
})();
