// Original branch texture generator. Draw the central axis, opposite
// sprays and individual tapered needles at 3x resolution. R stores value,
// G/B the local normal field. Opacity is ordinary coverage for mipmapping.
import {writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {rng,pi,cos,sin,abs,sqrt,hypot,clamp,round} from '../src/palette.js'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const N=512,scale=3
const src=createCanvas(N*scale,N*scale),small=createCanvas(N,N)
const ctx=src.getContext('2d'),out=small.getContext('2d')
ctx.scale(scale,scale)
function pixel(v){return clamp(round(v),1,254)}
const clr=(b,x=0,y=0)=>'rgb('+pixel(b)+','+pixel(128+x*124)+','+pixel(128+y*124)+')'
function taper(x,y,X,Y,h,H,c,curve=0){
 const dx=X-x,dy=Y-y,d=1/(hypot(dx,dy)||1)
 const u=-dy*d,v=dx*d
 const mx=.5*(x+X)+curve*u,my=.5*(y+Y)+curve*v
 ctx.fillStyle=c
 ctx.beginPath();ctx.moveTo(x+h*u,y+h*v)
 ctx.quadraticCurveTo(mx+u*h,my+v*h,X+u*H,Y+v*H)
 ctx.lineTo(X-u*H,Y-v*H)
 ctx.quadraticCurveTo(mx-u*h,my-v*h,x-u*h,y-v*h)
 ctx.closePath();ctx.fill()
}
function point(a,x,y,l){return [x+l*cos(a),y+l*sin(a)]}
function redwood(x,y,a,len,w,brightness,R,minor){
 const arc=R.b(-.336,.409),ca=cos(a),sa=sin(a)
 const mid=t=>[x+len*t*(ca-sa*arc*t),y+len*t*(sa+ca*arc*t)]
 for(let i=0;i<9;i++)taper(...mid(i/9),...mid((i+1)/9),w*(1-i*.081),w*(1-(i+1)*.081),clr(.628*brightness))
 const n=round(len/(minor?3.17:4.56)),phase=R.b(-.143,.14)
 for(let side of [-1,1])for(let j=0;j<n;j++){
  const t=.03+.964*(j+R.b(.034,.841))/n
  const [u,v]=mid(t)
  const nn=a+2*t*arc+side*(1.387-t*.484+R.b(-.11,.13)+phase)
  let L=(minor?.216:.32)*len*R.b(.817,1.13)*(.66+.46*sin(pi*t*.915))*(1-t*t*.731)
  let B=brightness*(.842+R()*.153+t*.105)+R.b(-24,27)
  let roll=R.b(-.71,.58),tx=ca*roll,ty=sa*roll
  const [X,Y]=point(nn,u,v,L)
  let s=(minor?1.175:1.665)*R.b(.835,1.26)
  taper(u,v,X,Y,s,.113,clr(B,-side*sa*.41+tx,side*ca*.37+ty),-.054*L*side)
 }
}
function coast(layer,R,dense){
 const offset=R.b(-24,19),phase=R.b(-3,3)
 const point=t=>[256+offset*t+t*17*sin(phase+t*5.791),509-471*t]
 const n=dense?43:8+layer%3
 for(let i=0;i<24;i++)taper(...point(i/24),...point((i+1)/24),4.43-i*.162,4-i*.16,clr(126+i*2,.117,-.083))
 for(let s of [-1,1])for(let i=0;i<n;i++){
  const t=.096+(i+R.b(.016,.932))*.831/n
  const a=-pi*.5+s*(1.253-.708*t+R.b(-.25,.13))
  let l=(dense?158:181)*(1.259-.877*t)*R.b(.724,1.22)
  const [x,y]=point(t)
  l=Math.min(l,(s===1?459-x:x-53)/abs(cos(a)),(y-32)/abs(sin(a)))
  let value=R.b(142,205)+.107*l
  if(dense){
   taper(x,y,...[x+l*cos(a),y+l*sin(a)],1.46,.61,clr(value*.672))
   for(let j=0;j<8;j++){
    const u=(j+R.b(.134,.771))*.117
    const d=u*l
    redwood(x+d*cos(a),y+d*sin(a),a+(j%2?1:-1)*R.b(.547,1.234),R.b(.185,.566)*l*(1-u*.564),1.35,value*R.b(.746,1.104),R,true)
   }
  }
  redwood(x,y,a,l,dense?1.571:2.092,value,R,dense)
 }
 redwood(...point(.764),-pi*.5,134,2.201,224,R,true)
}
function bundle(x,y,a,l,r,n,R){
 let v=R.b(139,209)
 taper(x,y,...point(a,x,y,l*.827),l*.051,l*.02,clr(v*.72))
 for(let i=0;i<n;i++){
  let t=R.b(.045,.876)
  const [X,Y]=point(a,x,y,l*t)
  const s=i%2?1:-1
  const da=a+s*R.b(.274,1.304)*(1.119-.423*t)
  const L=Math.min(l*R.b(.264,.735),.951*r)*(.99-.37*t)
  const shine=R.b(-.676,.638)
  let b=v*R.b(.799,1.32)+t*26
  let [u,w]=point(da,X,Y,L)
  taper(X,Y,clamp(u,3,509),clamp(w,3,509),R.b(.834,1.634),.087,clr(b,cos(da)*.64+shine*sin(da),sin(da)*.64-shine*cos(da)),R.b(-.047,.18)*L*s)
 }
}
function stone(R,dense){
 const n=dense?33:9
 const a=R.b(-1.632,-1.455),p=t=>point(a,256,508,t*418)
 taper(...p(0),...p(1),5.22,2.48,clr(137))
 for(let j=0;j<n;j++){
  const t=.198+(j+R.b(.06,.964))*.711/n
  const side=j%2?1:-1
  const [x,y]=p(t)
  const u=a+R.b(.42,1.369)*side
  const L=R.b(78,177)*(1.33-.604*t)
  bundle(x,y,u,L,144,dense?95:85,R)
  if(dense)for(let k of [-1,1])bundle(...point(u,x,y,.57*L),u+k*.67,R.b(36,97),67,67,R)
 }
 bundle(...p(.694),a,173,116,108,R)
}
out.imageSmoothingEnabled=true;out.imageSmoothingQuality='high'
for(let i=16;i<25;i++){
 const R=rng(734+i*331)
 ctx.clearRect(0,0,N,N)
 if(i<=18||i===21||i===22)coast(i,R,i>20)
 else stone(R,i>20)
 out.clearRect(0,0,N,N)
 out.drawImage(src,0,0,N,N)
 const alpha=out.getImageData(0,0,N,N).data
 let occupancy=0
 for(let j=3;j<alpha.length;j+=4)occupancy+=alpha[j]
 console.log(i,'coverage',(occupancy/(255*N*N)).toFixed(3))
 writeFileSync('assets/m'+i+'.webp',small.toBuffer('image/webp',99))
}
