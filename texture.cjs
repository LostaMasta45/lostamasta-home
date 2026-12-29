// Build the original equirectangular gas giant texture. Node + ImageMagick, optional.
const {execFileSync}=require('node:child_process');
const path=require('node:path');
let seed=1801234;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const field=Float32Array.from({length:65536},()=>rand()*2-1);
const lerp=(a,b,t)=>a+(b-a)*t, sm=t=>t*t*(3-2*t);
function noise(x,y,wrap=256){
 const i=Math.floor(x),j=Math.floor(y),xf=sm(x-i),yf=sm(y-j);
 const at=(a,b)=>field[(a&(wrap-1)&255)+((b&255)<<8)];
 return lerp(lerp(at(i,j),at(i+1,j),xf),lerp(at(i,j+1),at(i+1,j+1),xf),yf);
}
function fb(x,y,w,s=6){
 let n=0,a=.55;
 for(let i=0;i<s;i++,a*=.54,x*=2.08,y*=2,w*=2){n+=noise(x,y,w)*a;x/=1.04}
 return n;
}
const W=1536,H=768,pixels=Buffer.alloc(W*H*3);
for(let i=0;i<W*H;i++){
 const x=(i%W)/W,y=Math.floor(i/W)/H;
 let q=fb(x*8,y*6,8),r=fb(x*16+3*q,y*17+4*q,16);
 const a=x+q*.11+r*.037,b=y+q*.077+r*.023;
 let n=fb(a*16,b*26,16,7),lat=b+n*.026;
 const streak=fb(a*8,lat*145,8,4);
 let v=.54+.25*Math.sin(lat*33+.65*q)+.125*Math.sin(lat*94)+.125*Math.sin(lat*182)+.11*Math.sin(lat*316)+.26*streak+.1*n+.12*q+.062*(rand()-.5);
 v=Math.max(0,Math.min(1,v));
 [91+164*v,58+160*v,201+54*v].forEach((t,k)=>pixels[i*3+k]=Math.round(t));
}
execFileSync('convert',['-size',W+'x'+H,'-depth','8','rgb:-','-quality','88',path.join(__dirname,'dist/assets/marble.webp')],{input:pixels});
