// Articulated drawings based on Komet masters 07, 08 and 11. All measurements
// use the viewBox of the matching master. No bitmap masks or external dependencies.
(()=>{
 const dark='#371046',cream='#fdf0dc',edge='#d0a8f8',violet='#9650ee',gold='#ffce00';
 const group=(cls,pivot,body)=>'<g class="'+cls+'" data-pivot="'+pivot.join(' ')+'" style="transform-origin:'+pivot[0]+'px '+pivot[1]+'px">'+body+'</g>';
 const path=(d,color=dark,stroke='none',weight=0)=>'<path d="'+d+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+weight+'"/>';
 const outline=(d,w=7)=>path(d,dark,edge,w);
 const line=(d,w=6,c=cream)=>path(d,'none',c,w);
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const svg=(w,h,body)=>'<svg class="km-rig" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" fill="'+dark+'" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+body+'</svg>';
 function star(x,y,size){
  const d='M-5-43Q0-54 6-42L16-19Q17-16 22-14L46-5Q58 0 46 6L21 15Q17 17 15 22L6 43Q0 55-6 43L-16 20Q-17 17-21 15L-46 6Q-58 0-46-5L-20-15Q-17-16-15-21Z';
  return '<g transform="translate('+x+' '+y+') scale('+size+')">'+group('kr-star',[0,0],
   path(d,edge,edge,22)+path(d,gold,dark,8)+group('kr-spark',[0,0],path('M0-30L5-5L27 0L5 5L0 29L-5 5L-27 0L-5-5Z','#fffbd2')))+'</g>';
 }
 // A travelling bend along the tail. All three bands and the star share the
 // same phase samples. See komet-motion.js.
 function plume(){
  const outlineD='M292 290 C343 201 424 283 486 190 C542 108 610 185 661 143 L677 177 C616 205 596 195 573 258 C548 321 474 348 397 326 C362 316 331 321 298 330 Z';
  const stripe='M311 290 C355 216 433 286 494 197 C544 126 599 183 653 159 L658 177 C591 203 578 202 559 254 C537 306 472 328 398 310 C365 302 333 302 311 313 Z';
  const mid='M322 294 C365 251 445 297 507 225 C562 162 600 187 654 165 L658 177 C591 203 578 202 559 254 C537 306 472 328 398 310 C365 302 333 302 322 310 Z';
  const ivory='M340 303 C391 265 461 333 562 223 Q578 207 593 203 Q572 214 559 254 C538 310 464 328 398 310 Q362 301 340 303 Z';
  return '<g class="kr-plume">'+outline(outlineD)+path(stripe,violet)+path(mid,edge)+path(ivory,cream)+
   '<g class="kr-tip">'+star(668,143,1)+'</g></g>';
 }
 function fly(eyes,runner){
  const hindA=group('kr-rear-a',[324,327],
   outline('M309 300C342 312 382 313 401 333C424 364 386 392 345 357L315 350Z')+
   path('M359 326C386 318 415 341 396 359Q395 347 384 345Q395 355 390 362L382 364Q382 353 371 350Q378 357 376 364L353 354Z',cream));
  const hindB=group('kr-rear-b',[268,338],
   outline('M237 334Q260 369 303 390C340 410 373 371 335 345L276 320Z')+
   path('M289 365L328 352Q355 361 342 380Q340 370 330 367Q340 377 337 384L329 387Q327 378 316 375Q323 382 323 388Q308 387 289 365Z',cream));
  const belly=outline('M134 303C196 267 313 255 357 298C400 344 362 371 290 378Q207 384 138 336Z');
  const foreA=group('kr-front-a',[152,303],
   outline('M166 285Q144 340 86 350C33 357 21 304 69 296Q102 294 133 273Z')+
   path('M104 333Q99 352 71 345Q70 330 81 321Q67 326 66 343L57 339Q55 322 67 316Q52 320 52 335C27 309 81 286 100 314Q106 322 104 333',cream));
  const foreB=group('kr-front-b',[236,328],
    line('M224 352Q190 369 160 373C103 382 91 327 139 318Q186 311 218 313',7,edge)+path('M258 319Q224 359 160 373C103 382 91 327 139 318Q186 311 218 313L246 314Z')+
    path('M178 356Q171 367 148 367Q147 355 155 344Q143 350 142 366L131 363Q128 350 137 340Q123 347 125 360C98 338 149 307 173 332Q184 344 178 356',cream));
  const earA=group('kr-ear-a',[128,157],
    outline('M75 201Q61 123 104 55Q123 24 149 55Q182 88 205 151L150 189Z')+
    path('M84 170Q84 108 117 68Q121 62 125 69Q141 96 145 137L84 170Z',cream));
  const earB=group('kr-ear-b',[286,172],
    outline('M209 150Q268 77 320 56C380 32 369 168 322 234Z')+
    path('M251 147Q290 94 328 82Q335 79 336 89Q345 147 317 204Z',cream));
  const face=line('M76 172Q10 252 84 293C147 329 273 334 317 284Q342 255 322 207 M165 124Q205 115 254 133',7,edge)+
    path('M76 172C103 132 158 110 226 124C311 138 357 246 317 284C273 334 147 329 84 293Q10 252 76 172Z')+
    path('M135 234Q131 227 157 232Q162 233 152 241Q145 248 142 243Z',edge)+
    '<g class="kr-mouth">'+path('M123 251Q146 262 175 252C167 315 129 311 123 251Z',gold)+'</g>'+
    line('M68 225Q81 226 92 234 M67 246Q79 243 89 246 M229 256Q255 248 274 255 M229 268Q247 268 263 278')+eyes;
  const head=group('kr-head',[188,257],earA+earB+face);
  return svg(768,432,(runner?group('kr-tail',[327,284],outline('M292 290C343 201 424 283 486 190C542 108 610 185 661 143L677 177C616 205 596 195 573 258C548 321 474 348 397 326C362 316 331 321 298 330Z')+path('M311 290C355 216 433 286 494 197C544 126 599 183 653 159L658 177C591 203 578 202 559 254C537 306 472 328 398 310Q355 300 311 313Z',edge)+path('M338 300Q460 295 561 238Q545 329 399 309Z',cream)+star(668,143,1)):plume())+
    hindA+hindB+belly+foreA+head+foreB+path('M193 320Q249 317 274 310L266 353Q223 368 186 362Q204 351 193 320Z'));
 }
 function curled(){
  return group('kr-tail',[196,285],
   outline('M169 278Q294 252 263 193Q257 155 341 145C304 180 321 186 325 222C339 302 232 337 165 315Z',6)+
   path('M181 281Q292 257 271 198Q260 171 320 156C287 208 341 294 180 308Z',violet)+
   path('M183 289C293 272 267 199 316 163C288 226 356 296 180 311Z',edge)+
   path('M185 292Q285 290 311 204C347 288 248 329 183 309Z',cream)+star(336,141,.63));
 }
 function ears(){
  return group('kr-ear-a',[105,128],outline('M69 157Q44 97 78 42Q91 17 114 43Q142 72 157 111L108 143Z',6)+
    path('M75 126Q70 84 87 52Q90 46 96 52Q114 76 120 104Z',cream))+
   group('kr-ear-b',[211,131],outline('M160 111C189 67 235 12 255 52Q277 94 249 159Z',6)+
    path('M202 111Q216 76 237 58Q244 51 247 65Q258 108 244 142Z',cream));
 }
 function hello(chat){
  const wink=chat?path('M177 171Q194 142 226 141C232 169 208 198 187 181Q181 178 177 171Z',cream)+
    '<ellipse cx="196" cy="164" rx="10" ry="17"/>'+dot(193,155,4,'white'):
    path('M175 173C185 143 222 142 228 166Q230 170 225 168Q204 151 179 175Q174 178 175 173Z',cream);
  const head=group('kr-look',[159,204],ears()+
   line('M248 135C287 196 231 246 161 245C75 246 29 203 65 138 M132 94Q157 88 185 94',6,edge)+path('M65 138C93 81 208 72 248 135C287 196 231 246 161 245C75 246 29 203 65 138Z')+
   group('kr-blink',[158,160],
    path('M92 132Q128 134 147 169C133 198 87 182 92 132Z',cream)+
    '<ellipse cx="125" cy="161" rx="10" ry="20"/>'+dot(126,152,4.5,'white')+wink)+
   path('M150 177Q149 174 167 176Q171 177 161 184Q158 188 150 177Z',edge)+
   path('M138 190Q158 197 179 190C172 228 144 230 138 190Z',gold)+
   line('M80 181Q94 180 103 185 M85 197Q95 193 103 194 M209 188Q222 181 236 184 M210 197Q224 197 230 202',5));
  const pad=dot(58,211,24,cream)+dot(62,215,9,violet)+dot(45,211,4,violet)+dot(53,201,4,violet)+dot(64,200,4,violet);
  const raise=group('kr-wave',[110,253],outline('M111 270Q62 257 36 229C13 200 50 169 76 193Q97 227 126 232Z',6)+pad);
  const paw=path('M0 0C2-34 55-31 58 1Q56 13 32 12Q0 13 0 0Z',edge,edge,13)+path('M0 0C2-34 55-31 58 1Q56 13 32 12Q0 13 0 0Z',cream,dark,5)+line('M13 9Q11 0 18-6M26 10Q24 1 30-4',4,dark);
  if(chat){
   const perch=(x,flip,cls)=>'<g transform="translate('+x+' 247) scale('+flip+' 1)">'+group(cls,[29,-13],
    paw)+'</g>';
   return svg(216,144,'<g transform="translate(-4 -1) scale(.55)"><g transform="translate(13 3) scale(.96 .81)">'+curled()+'</g>'+head+perch(77,1,'kr-tap-a')+perch(244,-1,'kr-tap-b')+'</g>');
  }
  const legs=outline('M108 220C91 240 75 290 99 336L86 361Q111 381 132 360L142 326H149L157 364Q194 384 203 357L189 334Q219 273 182 224Z',6)+
   '<g transform="translate(76 363)">'+paw+'</g><g transform="translate(210 363) scale(-1 1)">'+paw+'</g>';
  const arm=group('kr-side',[171,242],outline('M165 231Q220 253 224 298C224 327 183 325 184 305Q187 269 155 255Z',6)+
   path('M189 309C181 286 209 272 218 291Q227 298 216 310Q216 301 210 297Q216 314 204 315Q204 307 200 303Q201 320 189 309Z',cream));
  return svg(400,400,curled()+legs+arm+head+raise+path('M103 226Q146 237 185 233Q197 245 201 261L174 284H113L90 246Z')+path('M101 286Q103 265 117 252Q106 269 101 286M177 252Q192 267 189 289Q185 267 177 252',edge));
 }
 const runnerEyes=path('M97 167Q130 173 138 216C111 266 75 210 97 167 M168 224Q187 179 265 180C264 247 176 277 168 224',cream)+
 '<ellipse cx="110" cy="202" rx="12" ry="24"/><ellipse cx="194" cy="218" rx="17" ry="27"/>'+dot(108,192,5,'white')+dot(193,204,7,'white');
 globalThis.KometRig={fly,hello,bound:()=>fly(runnerEyes,true)};
})();
